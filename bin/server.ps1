param(
    [int]$Port = 18333,
    [switch]$NoBrowser,
    [switch]$SelfTest
)

$ErrorActionPreference = 'Stop'
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$BinDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RootDir = Split-Path -Parent $BinDir
$CacheDir = Join-Path $RootDir "cache"
$IsZhLocale = ([System.Globalization.CultureInfo]::CurrentUICulture.Name -match '^zh') -or ([System.Globalization.CultureInfo]::InstalledUICulture.Name -match '^zh')
$UpdateBaseUrls = if ($IsZhLocale) {
    @(
        "https://cnb.cool/dev-null-sec/bg3-save-workbench/-/git/raw/main",
        "https://dev-null-sec.github.io/bg3-save-workbench",
        "https://raw.githubusercontent.com/dev-null-sec/bg3-save-workbench/main"
    )
} else {
    @(
        "https://dev-null-sec.github.io/bg3-save-workbench",
        "https://raw.githubusercontent.com/dev-null-sec/bg3-save-workbench/main",
        "https://cnb.cool/dev-null-sec/bg3-save-workbench/-/git/raw/main"
    )
}
$UpdateBaseUrl = $UpdateBaseUrls[0]
$Script:RestartRequested = $false
try { Add-Type -AssemblyName System.IO.Compression.FileSystem } catch {}
try { [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072 } catch {}

function Get-FileSha256Hex {
    param([string]$FilePath)
    if (-not (Test-Path $FilePath)) { return "" }
    $sha = [System.Security.Cryptography.SHA256]::Create()
    try {
        $fs = [System.IO.File]::OpenRead($FilePath)
        try {
            $hash = $sha.ComputeHash($fs)
            return ([BitConverter]::ToString($hash) -replace '-', '').ToLowerInvariant()
        } finally { $fs.Dispose() }
    } finally { $sha.Dispose() }
}

function Compare-SemVer {
    param([string]$A, [string]$B)
    $pa = (($A -replace '^v','') -split '\.') | ForEach-Object { $n = 0; [void][int]::TryParse($_, [ref]$n); $n }
    $pb = (($B -replace '^v','') -split '\.') | ForEach-Object { $n = 0; [void][int]::TryParse($_, [ref]$n); $n }
    for ($i = 0; $i -lt 3; $i++) {
        $va = if ($i -lt $pa.Count) { $pa[$i] } else { 0 }
        $vb = if ($i -lt $pb.Count) { $pb[$i] } else { 0 }
        if ($va -gt $vb) { return 1 }
        if ($va -lt $vb) { return -1 }
    }
    return 0
}

function Test-AllowedUpdateRelPath {
    param([string]$Rel)
    if (-not $Rel) { return $false }
    $norm = ($Rel -replace '\\', '/').Trim()
    if (-not $norm -or $norm.Contains('..') -or $norm.StartsWith('/') -or $norm.Contains(':') -or $norm.Contains('//')) { return $false }
    if ($norm -match '^(cache/|\.git/|\.agents/|\.github/|docs/)' -or $norm -match '^data/(user_profile\.json|user_tags\.json|snapshot\.js)$' -or $norm -match '\.lsv$') {
        return $false
    }
    if ($norm -match '^(index\.html|README(\.en)?\.md|version\.json|LICENSE|启动存档工作台\.bat|Launch_BG3_Save_Companion\.bat)$') {
        return $true
    }
    return ($norm -match '^(bin|data|vendor)/[A-Za-z0-9_./-]+\.(ps1|js|json|css|jpg|jpeg|png|webp|svg|woff2|dll|exe|txt|md)$' -or $norm -match '^wasm/[A-Za-z0-9_./-]+\.(js|mjs|json|wasm)$')
}

function Invoke-HttpDownloadBytes {
    param(
        [string]$Url,
        [int]$TimeoutMs = 15000,
        [scriptblock]$OnProgress = $null
    )
    $req = [System.Net.HttpWebRequest]::Create($Url)
    $req.Method = "GET"
    $req.Timeout = $TimeoutMs
    $req.ReadWriteTimeout = $TimeoutMs
    $req.AllowAutoRedirect = $true
    $req.UserAgent = "BG3-Save-Workbench-Updater/2.4"
    # Respect HTTPS_PROXY / HTTP_PROXY env vars first, otherwise auto-use Windows system proxy (Clash/v2rayN/etc.)
    $envProxy = if ($env:HTTPS_PROXY) { $env:HTTPS_PROXY } elseif ($env:https_proxy) { $env:https_proxy } elseif ($env:HTTP_PROXY) { $env:HTTP_PROXY } elseif ($env:http_proxy) { $env:http_proxy } else { "" }
    if ($envProxy -and $envProxy -match '^https?://') {
        $req.Proxy = New-Object System.Net.WebProxy($envProxy, $true)
    } else {
        $sysProxy = [System.Net.WebRequest]::GetSystemWebProxy()
        $sysProxy.Credentials = [System.Net.CredentialCache]::DefaultNetworkCredentials
        $req.Proxy = $sysProxy
    }
    try {
        $resp = $req.GetResponse()
    } catch [System.Net.WebException] {
        $we = $_.Exception
        if ($we.Response) {
            $code = [int]$we.Response.StatusCode
            throw "HTTP $code ($($we.Response.StatusDescription))"
        }
        throw $we.Message
    }
    try {
        $totalLen = [int64]$resp.ContentLength
        $st = $resp.GetResponseStream()
        $ms = New-Object System.IO.MemoryStream
        try {
            if ($null -eq $OnProgress) {
                $st.CopyTo($ms)
            } else {
                $buf = New-Object byte[] 65536
                [int64]$loaded = 0
                $sw = [System.Diagnostics.Stopwatch]::StartNew()
                [int64]$lastEmitMs = -250
                while (($read = $st.Read($buf, 0, $buf.Length)) -gt 0) {
                    $ms.Write($buf, 0, $read)
                    $loaded += $read
                    if (($sw.ElapsedMilliseconds - $lastEmitMs) -ge 180) {
                        $lastEmitMs = $sw.ElapsedMilliseconds
                        try { & $OnProgress $loaded $totalLen } catch {}
                    }
                }
                try { & $OnProgress $loaded $totalLen } catch {}
            }
            return $ms.ToArray()
        } finally { $ms.Dispose(); $st.Dispose() }
    } finally { $resp.Close() }
}

function Get-BytesSha256Hex {
    param([byte[]]$Bytes)
    if ($null -eq $Bytes) { return "" }
    $sha = [System.Security.Cryptography.SHA256]::Create()
    try {
        return ([BitConverter]::ToString($sha.ComputeHash($Bytes)) -replace '-', '').ToLowerInvariant()
    } finally { $sha.Dispose() }
}

function Invoke-UpdateFetchWithFallback {
    param(
        [string]$RelPath,
        [string]$QuerySuffix = "",
        [int]$TimeoutMs = 15000,
        [string]$ExpectedSha256 = "",
        [scriptblock]$OnProgress = $null
    )
    $lastErr = $null
    $exp = ([string]$ExpectedSha256).Trim().ToLowerInvariant()
    foreach ($base in $UpdateBaseUrls) {
        $url = "$base/$RelPath$QuerySuffix"
        try {
            $bytes = Invoke-HttpDownloadBytes -Url $url -TimeoutMs $TimeoutMs -OnProgress $OnProgress
            if ($exp) {
                $actual = Get-BytesSha256Hex -Bytes $bytes
                if ($actual -ne $exp) {
                    throw "文件校验失败（SHA-256 不匹配）：$RelPath (source=$base)"
                }
            }
            return $bytes
        } catch {
            $lastErr = $_
        }
    }
    throw $lastErr
}

. (Join-Path $BinDir "parse_save.ps1")

function Write-Utf8Atomic {
    param([string]$TargetPath, [string]$Content)
    $dir = Split-Path -Parent $TargetPath
    if ($dir -and -not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
    $tmp = "$TargetPath.tmp.$([Guid]::NewGuid().ToString('N').Substring(0, 8))"
    try {
        [System.IO.File]::WriteAllText($tmp, $Content, $Utf8NoBom)
        if (Test-Path $TargetPath) {
            try {
                [System.IO.File]::Replace($tmp, $TargetPath, $null, $true)
            } catch {
                Move-Item -Path $tmp -Destination $TargetPath -Force
            }
        } else {
            Move-Item -Path $tmp -Destination $TargetPath -Force
        }
    } finally {
        if (Test-Path $tmp) { Remove-Item $tmp -Force -ErrorAction SilentlyContinue }
    }
}

function Test-LocalOriginAllowed {
    param([System.Net.HttpListenerRequest]$Req)
    $secSite = $Req.Headers["Sec-Fetch-Site"]
    if ($secSite -and $secSite -eq "cross-site") { return $false }
    $origin = $Req.Headers["Origin"]
    if ($origin) {
        return ($origin -match '^https?://(127\.0\.0\.1|localhost)(:\d+)?$')
    }
    return $true
}

function Resolve-AllowedSavePath {
    param([string]$RawPath)
    if ([string]::IsNullOrWhiteSpace($RawPath) -or $RawPath -notmatch '\.lsv$') { return $null }
    try {
        $targetFull = [System.IO.Path]::GetFullPath($RawPath)
    } catch { return $null }
    $saves = Get-SavesList
    foreach ($s in $saves) {
        try {
            if ([System.String]::Equals([System.IO.Path]::GetFullPath($s.path), $targetFull, [System.StringComparison]::OrdinalIgnoreCase)) {
                if (Test-Path $s.path -PathType Leaf) { return $s }
                return $null
            }
        } catch {}
    }
    return $null
}

function Get-LatestSaveWatchState {
    $saves = Get-SavesList
    if ($saves.Count -eq 0) {
        return [ordered]@{
            ok = $true
            saves = @()
            latest = $null
            fingerprint = ""
            ready = $false
            cached = $false
            reason = "no_saves"
        }
    }
    $latest = $saves[0]
    $fp = "$($latest.path)|$($latest.size)|$($latest.mtimeUtcTicks)"
    $ready = $false
    $cached = $false
    $reason = ""
    try {
        $fi = Get-Item $latest.path -ErrorAction Stop
        $ageMs = ([DateTime]::UtcNow.Ticks - $fi.LastWriteTimeUtc.Ticks) / 10000.0
        if ($ageMs -lt 1200) {
            $reason = "writing_debounce"
        } else {
            # Non-destructive shared open to ensure game finished flushing LSV file handle
            $fs = [System.IO.File]::Open($fi.FullName, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)
            $fs.Dispose()
            $ready = $true

            $key = Get-CacheKey $fi
            $pJson = Join-Path (Join-Path $CacheDir $key) "parsed.json"
            if (Test-Path $pJson) {
                try {
                    $sr = New-Object System.IO.StreamReader($pJson, $Utf8NoBom)
                    try {
                        $buf = New-Object char[] 512
                        $nRead = $sr.Read($buf, 0, 512)
                        $head = -join $buf[0..([Math]::Max(0, $nRead - 1))]
                        if ($head -match '"schemaVersion"\s*:\s*(\d+)' -and [int]$Matches[1] -ge 25) {
                            $cached = $true
                        }
                    } finally { $sr.Dispose() }
                } catch {}
            }
        }
    } catch {
        $reason = "file_locked"
    }
    return [ordered]@{
        ok = $true
        saves = $saves
        latest = $latest
        fingerprint = $fp
        ready = $ready
        cached = $cached
        reason = $reason
    }
}

if ($SelfTest) {
    $saves = Get-SavesList
    Write-Output "SelfTest OK: Server functions loaded cleanly. Saves count = $($saves.Count)"
    exit 0
}

$listener = $null
$prefix = ""
for ($tryPort = $Port; $tryPort -le ($Port + 12); $tryPort++) {
    $candPrefix = "http://127.0.0.1:$tryPort/"
    $candListener = New-Object System.Net.HttpListener
    $candListener.Prefixes.Add($candPrefix)
    try {
        $candListener.Start()
        $Port = $tryPort
        $prefix = $candPrefix
        $listener = $candListener
        break
    } catch {
        try { $candListener.Close() } catch {}
        Write-Host "端口 $tryPort 被占用，尝试下一端口..." -ForegroundColor Yellow
    }
}
if ($null -eq $listener) {
    throw "端口 $Port..$($Port + 12) 均被占用，无法启动本地工作台服务。"
}

Write-Host "============================================================" -ForegroundColor Yellow
Write-Host " BG3 读档查漏助手 / BG3 Save Companion 已启动" -ForegroundColor Green
Write-Host " 访问地址: $prefix" -ForegroundColor Cyan
Write-Host " 只读模式: 绝不修改任何游戏存档 (.lsv) 或游戏文件" -ForegroundColor Gray
Write-Host " 游戏内浮窗: 不想切屏可在游戏内按 Shift+Tab 打开 Steam 浏览器访问上述地址并点图钉 Pin" -ForegroundColor DarkGray
Write-Host " In-Game Pin: Press Shift+Tab in Steam, open the URL above, and click Pin (no Alt-Tab needed)" -ForegroundColor DarkGray
Write-Host " 按 Ctrl+C 或关闭此窗口即可停止服务" -ForegroundColor Gray
Write-Host "============================================================" -ForegroundColor Yellow

if (-not $NoBrowser -and $env:BG3_RESTART_QUIET -ne '1') {
    Start-Process $prefix
}

function Send-Response {
    param(
        [System.Net.HttpListenerContext]$Ctx,
        [int]$StatusCode = 200,
        [string]$ContentType = "application/json; charset=utf-8",
        [byte[]]$Bytes,
        [string]$CacheControl = "no-store",
        [hashtable]$ExtraHeaders = $null
    )
    if ($null -eq $Bytes) { $Bytes = [byte[]]@() }
    $resp = $Ctx.Response
    $resp.StatusCode = $StatusCode
    $resp.ContentType = $ContentType
    $resp.Headers.Add("Cache-Control", $CacheControl)
    if ($ExtraHeaders) {
        foreach ($hk in $ExtraHeaders.Keys) {
            $resp.Headers.Add($hk, [string]$ExtraHeaders[$hk])
        }
    }
    $resp.ContentLength64 = $Bytes.Length
    # HEAD requests must not carry a response body; writing to OutputStream throws ProtocolViolationException in HttpListener.
    if ($Ctx.Request.HttpMethod -ne "HEAD" -and $Bytes.Length -gt 0) {
        try { $resp.OutputStream.Write($Bytes, 0, $Bytes.Length) }
        catch [System.Net.ProtocolViolationException] { }
    }
    $resp.OutputStream.Close()
}

function Send-Json {
    param([System.Net.HttpListenerContext]$Ctx, $Obj, [int]$Code = 200)
    $json = $Obj | ConvertTo-Json -Depth 10 -Compress
    Send-Response -Ctx $Ctx -StatusCode $Code -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($json))
}

function Get-QueryParams {
    param([string]$RawUrl)
    $map = @{}
    $qIdx = $RawUrl.IndexOf('?')
    if ($qIdx -lt 0) { return $map }
    $qs = $RawUrl.Substring($qIdx + 1)
    foreach ($pair in ($qs -split '&')) {
        if (-not $pair) { continue }
        $kv = $pair -split '=', 2
        $k = [System.Uri]::UnescapeDataString(($kv[0] -replace '\+', '%20'))
        $v = if ($kv.Count -gt 1) { [System.Uri]::UnescapeDataString(($kv[1] -replace '\+', '%20')) } else { "" }
        $map[$k] = $v
    }
    return $map
}

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        try {
            $req = $ctx.Request
            $path = $req.Url.AbsolutePath
            $qp = Get-QueryParams -RawUrl $req.RawUrl

            if ($req.HttpMethod -eq "OPTIONS") {
                $resp = $ctx.Response
                if (-not (Test-LocalOriginAllowed $req)) {
                    $resp.StatusCode = 403
                    $resp.Close()
                    continue
                }
                $resp.StatusCode = 204
                $resp.Headers.Add("Access-Control-Allow-Methods", "GET, HEAD, POST, OPTIONS")
                $resp.Headers.Add("Access-Control-Allow-Headers", "Content-Type")
                $resp.Close()
                continue
            }

            if ($req.HttpMethod -eq "POST" -and -not (Test-LocalOriginAllowed $req)) {
                Send-Json -Ctx $ctx -Code 403 -Obj ([ordered]@{ ok = $false; error = "Forbidden cross-origin POST request" })
                continue
            }

            if ($path -eq "/" -or $path -eq "/index.html") {
                $htmlPath = Join-Path $RootDir "index.html"
                $bytes = [System.IO.File]::ReadAllBytes($htmlPath)
                Send-Response -Ctx $ctx -StatusCode 200 -ContentType "text/html; charset=utf-8" -Bytes $bytes
            }
            elseif ($path -eq "/data/snapshot.js") {
                $jsPath = Join-Path $RootDir "data\snapshot.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_SNAPSHOT__ = null;"))
                }
            }
            elseif ($path -eq "/data/demo_snapshot.js") {
                $jsPath = Join-Path $RootDir "data\demo_snapshot.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_DEMO_SNAPSHOT__ = null;"))
                }
            }
            elseif ($path -eq "/data/catalog.js") {
                $jsPath = Join-Path $RootDir "data\catalog.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_CATALOG__ = [];"))
                }
            }
            elseif ($path -eq "/data/guide_checklist.js") {
                $jsPath = Join-Path $RootDir "data\guide_checklist.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_CHECKLIST__ = null;"))
                }
            }
            elseif ($path -eq "/data/guide_checklist.json") {
                $gcPath = Join-Path $RootDir "data\guide_checklist.json"
                if (Test-Path $gcPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($gcPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/builds_db.js") {
                $jsPath = Join-Path $RootDir "data\builds_db.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_BUILDS_DB__ = null;"))
                }
            }
            elseif ($path -eq "/data/builds_db.json") {
                $jPath = Join-Path $RootDir "data\builds_db.json"
                if (Test-Path $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/quest_guides.js") {
                $jsPath = Join-Path $RootDir "data\quest_guides.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_QUEST_GUIDES__ = null;"))
                }
            }
            elseif ($path -eq "/data/quest_guides.json") {
                $jPath = Join-Path $RootDir "data\quest_guides.json"
                if (Test-Path $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/achievements.js") {
                $jsPath = Join-Path $RootDir "data\achievements.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_ACHIEVEMENTS__ = null;"))
                }
            }
            elseif ($path -eq "/data/achievements.json") {
                $jPath = Join-Path $RootDir "data\achievements.json"
                if (Test-Path $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/version.json") {
                $vPath = Join-Path $RootDir "version.json"
                if (Test-Path $vPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($vPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/version.js") {
                $vJsPath = Join-Path $RootDir "data\version.js"
                if (Test-Path $vJsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($vJsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_VERSION__ = null;"))
                }
            }
            elseif ($path -eq "/data/maps_meta.js") {
                $jsPath = Join-Path $RootDir "data\maps_meta.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_MAPS_META__ = [];"))
                }
            }
            elseif ($path -eq "/data/maps_meta.json") {
                $jPath = Join-Path $RootDir "data\maps_meta.json"
                if (Test-Path $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("[]"))
                }
            }
            elseif ($path -eq "/data/story_romance.js") {
                $jsPath = Join-Path $RootDir "data\story_romance.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_STORY_ROMANCE__ = null;"))
                }
            }
            elseif ($path -eq "/data/story_romance.json") {
                $jPath = Join-Path $RootDir "data\story_romance.json"
                if (Test-Path $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/i18n_en.js") {
                $jsPath = Join-Path $RootDir "data\i18n_en.js"
                if (Test-Path $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_I18N_EN__ = null;"))
                }
            }
            elseif ($path -eq "/data/i18n_en.json") {
                $jPath = Join-Path $RootDir "data\i18n_en.json"
                if (Test-Path $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -match '^/data/maps/([A-Za-z0-9_-]+\.jpg)$') {
                $mPath = Join-Path (Join-Path $RootDir "data\maps") $Matches[1]
                if (Test-Path $mPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($mPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "image/jpeg" -Bytes $bytes -CacheControl "public, max-age=86400"
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not Found"))
                }
            }
            elseif ($path -eq "/data/items_sprite.jpg") {
                $imgPath = Join-Path $RootDir "data\items_sprite.jpg"
                if (Test-Path $imgPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($imgPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "image/jpeg" -Bytes $bytes -CacheControl "public, max-age=86400"
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not Found"))
                }
            }
            elseif ($path -match '^/data/([A-Za-z0-9_./-]+\.(?:js|json|css|jpg|jpeg|png|webp|svg))$') {
                $relData = "data/$($Matches[1])"
                if (Test-AllowedUpdateRelPath $relData) {
                    $dFile = Join-Path $RootDir ($relData -replace '/', '\')
                    if (Test-Path $dFile) {
                        $ext = [System.IO.Path]::GetExtension($dFile).ToLowerInvariant()
                        $ct = switch ($ext) {
                            ".js" { "application/javascript; charset=utf-8" }
                            ".json" { "application/json; charset=utf-8" }
                            ".css" { "text/css; charset=utf-8" }
                            ".png" { "image/png" }
                            ".webp" { "image/webp" }
                            ".svg" { "image/svg+xml" }
                            default { "image/jpeg" }
                        }
                        $bytes = [System.IO.File]::ReadAllBytes($dFile)
                        Send-Response -Ctx $ctx -StatusCode 200 -ContentType $ct -Bytes $bytes
                    } else {
                        Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not found"))
                    }
                } else {
                    Send-Response -Ctx $ctx -StatusCode 403 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Forbidden"))
                }
            }
            elseif ($path -match '^/vendor/([A-Za-z0-9._-]+)$') {
                $vFile = Join-Path (Join-Path $RootDir "vendor") $Matches[1]
                if (Test-Path $vFile) {
                    $ext = [System.IO.Path]::GetExtension($vFile).ToLowerInvariant()
                    $ct = if ($ext -eq ".css") { "text/css; charset=utf-8" } elseif ($ext -eq ".js") { "application/javascript; charset=utf-8" } else { "application/octet-stream" }
                    $bytes = [System.IO.File]::ReadAllBytes($vFile)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType $ct -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not found"))
                }
            }
            elseif ($path -match '^/wasm/([A-Za-z0-9_./-]+)$') {
                $relWasm = ($Matches[1] -replace '/', '\')
                $relUrl = "wasm/" + $Matches[1]
                $wFile = Join-Path (Join-Path $RootDir "wasm") $relWasm
                if (-not $relWasm.Contains('..') -and (Test-AllowedUpdateRelPath $relUrl)) {
                    if (-not (Test-Path $wFile)) {
                        # Self-heal missing wasm assets when upgrading from <=2.10.1 via old updater
                        try {
                            $vPath = Join-Path $RootDir "version.json"
                            if (Test-Path $vPath) {
                                $vMeta = ([System.IO.File]::ReadAllText($vPath, $Utf8NoBom)) | ConvertFrom-Json
                                $mf = if ($vMeta -and $vMeta.files) { $vMeta.files | Where-Object { $_.path -eq $relUrl } | Select-Object -First 1 } else { $null }
                                if ($mf -and $mf.sha256) {
                                    $verQ = if ($vMeta.version) { "?v=$([Uri]::EscapeDataString([string]$vMeta.version))" } else { "" }
                                    $dlWasm = Invoke-UpdateFetchWithFallback -RelPath $relUrl -QuerySuffix $verQ -TimeoutMs 25000
                                    $wDir = Split-Path -Parent $wFile
                                    if (-not (Test-Path $wDir)) { New-Item -ItemType Directory -Force -Path $wDir | Out-Null }
                                    $tmpW = "$wFile.tmp.$([Guid]::NewGuid().ToString('N').Substring(0,8))"
                                    try {
                                        [System.IO.File]::WriteAllBytes($tmpW, $dlWasm)
                                        if ((Get-FileSha256Hex $tmpW) -eq ([string]$mf.sha256).ToLowerInvariant()) {
                                            Move-Item -Path $tmpW -Destination $wFile -Force
                                        }
                                    } finally {
                                        if (Test-Path $tmpW) { Remove-Item $tmpW -Force -ErrorAction SilentlyContinue }
                                    }
                                }
                            }
                        } catch {}
                    }
                    if (Test-Path $wFile) {
                        $ext = [System.IO.Path]::GetExtension($wFile).ToLowerInvariant()
                        $ct = switch ($ext) {
                            ".js"   { "application/javascript; charset=utf-8" }
                            ".mjs"  { "application/javascript; charset=utf-8" }
                            ".json" { "application/json; charset=utf-8" }
                            ".wasm" { "application/wasm" }
                            default { "application/octet-stream" }
                        }
                        $bytes = [System.IO.File]::ReadAllBytes($wFile)
                        Send-Response -Ctx $ctx -StatusCode 200 -ContentType $ct -Bytes $bytes
                        continue
                    }
                }
                Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not found"))
            }
            elseif ($path -eq "/api/catalog") {
                $catPath = Join-Path $RootDir "data\item_catalog.json"
                $tagPath = Join-Path $RootDir "data\user_tags.json"
                $catJson = if (Test-Path $catPath) { [System.IO.File]::ReadAllText($catPath, $Utf8NoBom) } else { "[]" }
                $tagJson = '{"items":{},"customTags":[]}'
                if (Test-Path $tagPath) {
                    try {
                        $tagRaw = [System.IO.File]::ReadAllText($tagPath, $Utf8NoBom)
                        if (-not [string]::IsNullOrWhiteSpace($tagRaw)) {
                            $parsedTag = $tagRaw | ConvertFrom-Json
                            if ($null -ne $parsedTag) {
                                $tagJson = ($parsedTag | ConvertTo-Json -Depth 6 -Compress)
                            }
                        }
                    } catch {
                        $tagJson = '{"items":{},"customTags":[]}'
                    }
                }
                $rawJson = '{"ok":true,"catalog":' + $catJson + ',"userTags":' + $tagJson + '}'
                Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($rawJson))
            }
            elseif ($path -eq "/api/tags") {
                $tagPath = Join-Path $RootDir "data\user_tags.json"
                if ($req.HttpMethod -eq "POST") {
                    $srBody = New-Object System.IO.StreamReader($req.InputStream, $Utf8NoBom)
                    $body = $srBody.ReadToEnd()
                    $srBody.Dispose()
                    # Validate valid JSON
                    $parsedTags = $body | ConvertFrom-Json
                    Write-Utf8Atomic -TargetPath $tagPath -Content ($parsedTags | ConvertTo-Json -Depth 6 -Compress)
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true })
                } else {
                    $tagData = if (Test-Path $tagPath) { [System.IO.File]::ReadAllText($tagPath, $Utf8NoBom) | ConvertFrom-Json } else { @{ items = @{}; customTags = @() } }
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; userTags = $tagData })
                }
            }
            elseif ($path -eq "/api/profile") {
                $profPath = Join-Path $RootDir "data\user_profile.json"
                if ($req.HttpMethod -eq "POST") {
                    $srBody = New-Object System.IO.StreamReader($req.InputStream, $Utf8NoBom)
                    $body = $srBody.ReadToEnd()
                    $srBody.Dispose()
                    $parsedProf = $body | ConvertFrom-Json
                    $profJson = ($parsedProf | ConvertTo-Json -Depth 10 -Compress) -replace "`r`n", "`n"
                    Write-Utf8Atomic -TargetPath $profPath -Content $profJson
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true })
                } else {
                    $profData = if (Test-Path $profPath) { [System.IO.File]::ReadAllText($profPath, $Utf8NoBom) | ConvertFrom-Json } else { $null }
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; profile = $profData })
                }
            }
            elseif ($path -eq "/api/saves") {
                $saves = Get-SavesList
                Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; saves = $saves })
            }
            elseif ($path -eq "/api/watch") {
                $ws = Get-LatestSaveWatchState
                $includeSaves = ($qp["withSaves"] -eq "1")
                $payload = [ordered]@{
                    ok = $true
                    latest = $ws.latest
                    fingerprint = $ws.fingerprint
                    ready = $ws.ready
                    cached = $ws.cached
                    reason = $ws.reason
                }
                if ($includeSaves) { $payload["saves"] = $ws.saves }
                Send-Json -Ctx $ctx -Obj $payload
            }
            elseif ($path -eq "/api/parse") {
                $lsv = $qp["path"]
                $forceFlag = ($qp["force"] -eq "1")
                if (-not $lsv) {
                    $saves = Get-SavesList
                    if ($saves.Count -eq 0) { throw "未找到任何存档" }
                    $lsv = $saves[0].path
                }
                $allowedEntry = Resolve-AllowedSavePath $lsv
                if (-not $allowedEntry) {
                    Send-Json -Ctx $ctx -Code 403 -Obj ([ordered]@{ ok = $false; error = "仅允许解析已知存档目录内的 .lsv 存档文件" })
                    continue
                }
                $lsv = $allowedEntry.path
                $parsed = $null
                $lastErr = $null
                for ($attempt = 0; $attempt -lt 4; $attempt++) {
                    try {
                        $parsed = Parse-SingleSave -LsvFile $lsv -ForceParse:$forceFlag
                        $lastErr = $null
                        break
                    } catch {
                        $lastErr = $_
                        if ($_.Exception.Message -match '缺少 \.NET|未检测到 \.NET|You must install or update \.NET') { break }
                        Start-Sleep -Milliseconds 500
                    }
                }
                if ($null -ne $lastErr) { throw $lastErr }
                Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; data = $parsed })
            }
            elseif ($path -eq "/api/save-bytes") {
                $lsv = $qp["path"]
                if (-not $lsv) {
                    $saves = Get-SavesList
                    if ($saves.Count -gt 0) { $lsv = $saves[0].path }
                }
                $allowedEntry = Resolve-AllowedSavePath $lsv
                if (-not $allowedEntry) {
                    $status = if (-not $lsv -or $lsv -notmatch '\.lsv$') { 400 } else { 403 }
                    Send-Response -Ctx $ctx -StatusCode $status -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Save path not allowed or not found"))
                    continue
                }
                $bytes = [System.IO.File]::ReadAllBytes($allowedEntry.path)
                $safeName = [Uri]::EscapeDataString([System.IO.Path]::GetFileName($allowedEntry.path))
                Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/octet-stream" -Bytes $bytes -ExtraHeaders @{ "X-Save-Name" = $safeName }
            }
            elseif ($path -eq "/api/thumb") {
                $key = $qp["key"]
                if ($key -and $key -match '^[A-Za-z0-9]+$') {
                    $tp = Join-Path (Join-Path $CacheDir $key) "thumb.webp"
                    if (Test-Path $tp) {
                        $bytes = [System.IO.File]::ReadAllBytes($tp)
                        Send-Response -Ctx $ctx -StatusCode 200 -ContentType "image/webp" -Bytes $bytes
                        continue
                    }
                }
                Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not found"))
            }
            elseif ($path -eq "/api/diff") {
                $pathA = $qp["a"]
                $pathB = $qp["b"]
                if (-not $pathA -or -not $pathB) { throw "Missing a or b save path" }
                $entryA = Resolve-AllowedSavePath $pathA
                $entryB = Resolve-AllowedSavePath $pathB
                if (-not $entryA -or -not $entryB) {
                    Send-Json -Ctx $ctx -Code 403 -Obj ([ordered]@{ ok = $false; error = "仅允许对比已知存档目录内的 .lsv 存档文件" })
                    continue
                }
                $a = Parse-SingleSave -LsvFile $entryA.path
                $b = Parse-SingleSave -LsvFile $entryB.path

                $aComp = @{}
                foreach ($q in $a.quests) { if ($q.status -eq "completed") { $aComp[$q.id] = $true } }
                $newCompleted = @($b.quests | Where-Object { $_.status -eq "completed" -and -not $aComp.ContainsKey($_.id) })

                $aQMap = @{}
                foreach ($q in $a.quests) { $aQMap[$q.id] = $q }
                $progressed = @()
                foreach ($q in $b.quests) {
                    $prev = $aQMap[$q.id]
                    if (-not $prev) {
                        $progressed += [ordered]@{ id = $q.id; title = $q.title; titleEn = $q.titleEn; type = "new_quest"; step = $q.currentStep; desc = $q.currentDesc; descEn = $q.currentDescEn }
                    } elseif ($prev.currentStep -ne $q.currentStep -or $prev.steps.Count -ne $q.steps.Count) {
                        $progressed += [ordered]@{ id = $q.id; title = $q.title; titleEn = $q.titleEn; type = "updated"; prevStep = $prev.currentStep; step = $q.currentStep; desc = $q.currentDesc; descEn = $q.currentDescEn }
                    }
                }

                $aItemKeys = @{}
                foreach ($it in $a.ownedItems) { $aItemKeys[$it.stats] = ($aItemKeys[$it.stats] + 1) }
                $bItemCounts = @{}
                $newItems = @()
                foreach ($it in $b.ownedItems) {
                    $bItemCounts[$it.stats] = ($bItemCounts[$it.stats] + 1)
                    $prevCnt = if ($aItemKeys.ContainsKey($it.stats)) { $aItemKeys[$it.stats] } else { 0 }
                    if ($bItemCounts[$it.stats] -gt $prevCnt) {
                        $newItems += $it
                    }
                }

                $aWps = @{}
                foreach ($w in $a.waypoints) { $aWps[$w] = $true }
                $newWaypoints = @($b.waypoints | Where-Object { -not $aWps.ContainsKey($_) })

                Send-Json -Ctx $ctx -Obj ([ordered]@{
                    ok = $true
                    aName = $a.saveName; aNameEn = $a.saveNameEn; aTime = $a.saveTime
                    bName = $b.saveName; bNameEn = $b.saveNameEn; bTime = $b.saveTime
                    newCompletedQuests = $newCompleted
                    progressedQuests = $progressed
                    newItems = $newItems
                    newWaypoints = $newWaypoints
                })
            }
            elseif ($path -eq "/api/update/check") {
                $localPath = Join-Path $RootDir "version.json"
                $localMeta = if (Test-Path $localPath) { [System.IO.File]::ReadAllText($localPath, $Utf8NoBom) | ConvertFrom-Json } else { $null }
                $localVer = if ($localMeta -and $localMeta.version) { [string]$localMeta.version } else { "2.1.0" }
                try {
                    $ticks = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
                    $rawBytes = Invoke-UpdateFetchWithFallback -RelPath "version.json" -QuerySuffix "?t=$ticks" -TimeoutMs 6000
                    $remoteMeta = ($Utf8NoBom.GetString($rawBytes)) | ConvertFrom-Json
                    $remoteVer = if ($remoteMeta -and $remoteMeta.version) { [string]$remoteMeta.version } else { $localVer }
                    $cmp = Compare-SemVer -A $remoteVer -B $localVer
                    $changedFiles = @()
                    $changedBytes = 0
                    if ($remoteMeta.files) {
                        foreach ($f in $remoteMeta.files) {
                            if (-not (Test-AllowedUpdateRelPath $f.path)) { continue }
                            $localFile = Join-Path $RootDir ($f.path -replace '/', '\')
                            $localHash = Get-FileSha256Hex $localFile
                            if ($localHash -ne ([string]$f.sha256).ToLowerInvariant()) {
                                $changedFiles += $f.path
                                if ($f.size) { $changedBytes += [int64]$f.size }
                            }
                        }
                    }
                    $minOnlineVer = if ($remoteMeta.minOnlineUpdateVersion) { [string]$remoteMeta.minOnlineUpdateVersion } else { "" }
                    $mustFullZip = [bool]$remoteMeta.requiresFullZip -or ($minOnlineVer -and (Compare-SemVer -A $localVer -B $minOnlineVer) -lt 0)
                    $canAutoZip = [bool]([string]$remoteMeta.zipUrl)
                    $hasMissingLocalFiles = [bool]($changedFiles | Where-Object { -not (Test-Path (Join-Path $RootDir ($_ -replace '/', '\'))) })
                    Send-Json -Ctx $ctx -Obj ([ordered]@{
                        ok = $true
                        offline = $false
                        localVersion = $localVer
                        remoteVersion = $remoteVer
                        hasUpdate = ($cmp -gt 0) -or $hasMissingLocalFiles
                        requiresFullZip = $mustFullZip
                        supportsZipSelfUpdate = $canAutoZip
                        autoRestartCapable = ($env:BG3_MANAGED_BY_BAT -eq '1')
                        changedCount = $changedFiles.Count
                        changedBytes = $changedBytes
                        changedFiles = $changedFiles
                        remote = $remoteMeta
                        local = $localMeta
                    })
                } catch {
                    Send-Json -Ctx $ctx -Obj ([ordered]@{
                        ok = $false
                        offline = $true
                        localVersion = $localVer
                        local = $localMeta
                        error = "无法连接更新源（离线模式下可正常使用全部本地功能）：$($_.Exception.Message)"
                    })
                }
            }
            elseif ($path -eq "/api/update/apply" -and $req.HttpMethod -eq "POST") {
                $streamMode = ($qp["stream"] -eq "1")
                $outStream = $null
                if ($streamMode) {
                    $resp = $ctx.Response
                    $resp.StatusCode = 200
                    $resp.ContentType = "application/x-ndjson; charset=utf-8"
                    $resp.SendChunked = $true
                    $resp.Headers.Add("Cache-Control", "no-store")
                    $outStream = $resp.OutputStream
                }
                $emitEvent = {
                    param($evObj)
                    if (-not $streamMode -or $null -eq $outStream) { return }
                    $line = ($evObj | ConvertTo-Json -Depth 10 -Compress) + "`n"
                    $b = $Utf8NoBom.GetBytes($line)
                    $outStream.Write($b, 0, $b.Length)
                    $outStream.Flush()
                }
                $stageDir = Join-Path $CacheDir "_update_stage"
                try {
                    & $emitEvent ([ordered]@{ type = "progress"; percent = 2; stage = "checking"; file = "version.json"; loadedBytes = 0; totalBytes = 0 })
                    $localPath = Join-Path $RootDir "version.json"
                    $localMeta = if (Test-Path $localPath) { [System.IO.File]::ReadAllText($localPath, $Utf8NoBom) | ConvertFrom-Json } else { $null }
                    $localVer = if ($localMeta -and $localMeta.version) { [string]$localMeta.version } else { "2.1.2" }
                    $ticks = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
                    $rawBytes = Invoke-UpdateFetchWithFallback -RelPath "version.json" -QuerySuffix "?t=$ticks" -TimeoutMs 8000
                    $remoteText = $Utf8NoBom.GetString($rawBytes)
                    $remoteMeta = $remoteText | ConvertFrom-Json
                    if (-not $remoteMeta -or -not $remoteMeta.version -or -not $remoteMeta.files) {
                        throw "远程版本清单格式无效"
                    }
                    $minOnlineVer = if ($remoteMeta.minOnlineUpdateVersion) { [string]$remoteMeta.minOnlineUpdateVersion } else { "" }
                    $mustFullZip = [bool]$remoteMeta.requiresFullZip -or ($minOnlineVer -and (Compare-SemVer -A $localVer -B $minOnlineVer) -lt 0)
                    if (Test-Path $stageDir) { Remove-Item $stageDir -Recurse -Force }
                    New-Item -ItemType Directory -Force -Path $stageDir | Out-Null
                    $updatedRels = @()
                    $updateMode = "incremental"
                    if ($mustFullZip) {
                        $zipUrl = [string]$remoteMeta.zipUrl
                        if (-not $zipUrl) {
                            throw "该版本需要重新下载完整整合包，请前往 GitHub Releases 获取。"
                        }
                        $updateMode = "zip"
                        $zipPath = Join-Path $stageDir "release.zip"
                        $extractDir = Join-Path $stageDir "unzipped"
                        $zipName = [System.IO.Path]::GetFileName(($zipUrl -split '\?')[0])
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 5; stage = "downloading"; file = $zipName; loadedBytes = 0; totalBytes = 0 })
                        $zipCandidates = @()
                        if ($zipUrl -match '^https://github\.com/dev-null-sec/bg3-save-workbench/releases/download/([^/]+)/(.+)$') {
                            $cnbZipUrl = "https://cnb.cool/dev-null-sec/bg3-save-workbench/-/releases/download/$($Matches[1])/$($Matches[2])"
                            $zipCandidates = if ($IsZhLocale) { @($cnbZipUrl, $zipUrl) } else { @($zipUrl, $cnbZipUrl) }
                        } else {
                            $zipCandidates = @($zipUrl)
                        }
                        $zipBytes = $null
                        $zipLastErr = $null
                        foreach ($zCand in $zipCandidates) {
                            try {
                                $zipBytes = Invoke-HttpDownloadBytes -Url $zCand -TimeoutMs 90000 -OnProgress {
                                    param($loaded, $total)
                                    $pct = if ($total -gt 0) { [Math]::Min(82, [Math]::Max(5, [int](($loaded * 82) / $total))) } else { 35 }
                                    & $emitEvent ([ordered]@{ type = "progress"; percent = $pct; stage = "downloading"; file = $zipName; loadedBytes = $loaded; totalBytes = $total })
                                }
                                break
                            } catch {
                                $zipLastErr = $_
                            }
                        }
                        if ($null -eq $zipBytes) {
                            throw "自动下载完整更新包失败：$($zipLastErr.Exception.Message)"
                        }
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 85; stage = "verifying"; file = $zipName; loadedBytes = $zipBytes.Length; totalBytes = $zipBytes.Length })
                        [System.IO.File]::WriteAllBytes($zipPath, $zipBytes)
                        [System.IO.Compression.ZipFile]::ExtractToDirectory($zipPath, $extractDir)
                        $pkgRoot = $extractDir
                        if (-not (Test-Path (Join-Path $pkgRoot "version.json"))) {
                            $subDir = Get-ChildItem -Path $extractDir -Directory | Where-Object { Test-Path (Join-Path $_.FullName "version.json") } | Select-Object -First 1
                            if ($subDir) { $pkgRoot = $subDir.FullName }
                        }
                        $zipVerPath = Join-Path $pkgRoot "version.json"
                        if (-not (Test-Path $zipVerPath) -or -not (Test-Path (Join-Path $pkgRoot "index.html"))) {
                            throw "更新包校验失败：缺少核心文件 (version.json / index.html)"
                        }
                        $zipMeta = ([System.IO.File]::ReadAllText($zipVerPath, $Utf8NoBom)) | ConvertFrom-Json
                        if ([string]$zipMeta.version -ne [string]$remoteMeta.version) {
                            throw "更新包版本校验失败（包内为 $($zipMeta.version)，清单为 $($remoteMeta.version)）"
                        }
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 90; stage = "verifying"; file = "SHA-256"; loadedBytes = $zipBytes.Length; totalBytes = $zipBytes.Length })
                        if ($remoteMeta.files) {
                            foreach ($f in $remoteMeta.files) {
                                $rel = [string]$f.path
                                if (-not (Test-AllowedUpdateRelPath $rel)) { continue }
                                $pkgFile = Join-Path $pkgRoot ($rel -replace '/', '\')
                                if (-not (Test-Path $pkgFile)) {
                                    throw "更新包完整性校验失败：缺少 $rel"
                                }
                                if ((Get-FileSha256Hex $pkgFile) -ne ([string]$f.sha256).ToLowerInvariant()) {
                                    throw "更新包文件校验失败（SHA-256 不匹配）：$rel"
                                }
                            }
                        }
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 95; stage = "applying"; file = $zipName; loadedBytes = $zipBytes.Length; totalBytes = $zipBytes.Length })
                        $srcFiles = Get-ChildItem -Path $pkgRoot -Recurse -File
                        foreach ($sf in $srcFiles) {
                            $rel = $sf.FullName.Substring($pkgRoot.Length).TrimStart('\', '/') -replace '\\', '/'
                            if (-not (Test-AllowedUpdateRelPath $rel)) { continue }
                            if ($rel -eq "version.json" -or $rel -eq "data/version.js") { continue }
                            $dstFile = Join-Path $RootDir ($rel -replace '/', '\')
                            $srcHash = Get-FileSha256Hex $sf.FullName
                            $dstHash = Get-FileSha256Hex $dstFile
                            if ($srcHash -eq $dstHash) { continue }
                            $dstParent = Split-Path -Parent $dstFile
                            if (-not (Test-Path $dstParent)) { New-Item -ItemType Directory -Force -Path $dstParent | Out-Null }
                            Copy-Item -Path $sf.FullName -Destination $dstFile -Force
                            $updatedRels += $rel
                        }
                    } else {
                        $todoFiles = @()
                        [int64]$totalBytes = 0
                        foreach ($f in $remoteMeta.files) {
                            $rel = [string]$f.path
                            if (-not (Test-AllowedUpdateRelPath $rel)) { continue }
                            $expectedHash = ([string]$f.sha256).ToLowerInvariant()
                            $dstFile = Join-Path $RootDir ($rel -replace '/', '\')
                            if ((Get-FileSha256Hex $dstFile) -eq $expectedHash) { continue }
                            $sz = if ($f.size) { [int64]$f.size } else { 4096 }
                            $totalBytes += $sz
                            $todoFiles += [ordered]@{ rel = $rel; expectedHash = $expectedHash; dstFile = $dstFile; size = $sz }
                        }
                        if ($totalBytes -le 0) { $totalBytes = [Math]::Max(1, $todoFiles.Count) * 4096 }
                        $staged = @()
                        [int64]$doneBytes = 0
                        $fileTotal = $todoFiles.Count
                        $verParam = [Uri]::EscapeDataString([string]$remoteMeta.version)
                        for ($fi = 0; $fi -lt $fileTotal; $fi++) {
                            $tf = $todoFiles[$fi]
                            $rel = $tf.rel
                            $fileIdx = $fi + 1
                            $pctBase = [Math]::Min(90, [Math]::Max(5, [int](($doneBytes * 90) / $totalBytes)))
                            & $emitEvent ([ordered]@{ type = "progress"; percent = $pctBase; stage = "downloading"; file = $rel; fileIndex = $fileIdx; fileTotal = $fileTotal; loadedBytes = $doneBytes; totalBytes = $totalBytes })
                            try {
                                $dlBytes = Invoke-UpdateFetchWithFallback -RelPath $rel -QuerySuffix "?v=$verParam&t=$ticks" -TimeoutMs 25000 -ExpectedSha256 $tf.expectedHash -OnProgress {
                                    param($loaded, $len)
                                    $curLoaded = $doneBytes + $loaded
                                    $curPct = [Math]::Min(90, [Math]::Max(5, [int](($curLoaded * 90) / $totalBytes)))
                                    & $emitEvent ([ordered]@{ type = "progress"; percent = $curPct; stage = "downloading"; file = $rel; fileIndex = $fileIdx; fileTotal = $fileTotal; loadedBytes = $curLoaded; totalBytes = $totalBytes })
                                }
                            } catch {
                                throw "下载 $rel 失败：$($_.Exception.Message)"
                            }
                            $doneBytes += $tf.size
                            $stageFile = Join-Path $stageDir ($rel -replace '/', '\')
                            $stageParent = Split-Path -Parent $stageFile
                            if (-not (Test-Path $stageParent)) { New-Item -ItemType Directory -Force -Path $stageParent | Out-Null }
                            [System.IO.File]::WriteAllBytes($stageFile, $dlBytes)
                            $actualHash = Get-FileSha256Hex $stageFile
                            if ($actualHash -ne $tf.expectedHash) {
                                throw "文件校验失败（SHA-256 不匹配）：$rel"
                            }
                            $staged += @{ rel = $rel; src = $stageFile; dst = $tf.dstFile }
                        }
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 95; stage = "applying"; file = "files"; fileIndex = $fileTotal; fileTotal = $fileTotal; loadedBytes = $totalBytes; totalBytes = $totalBytes })
                        # All downloads passed SHA-256 verification -> commit atomically
                        foreach ($st in $staged) {
                            $dstParent = Split-Path -Parent $st.dst
                            if (-not (Test-Path $dstParent)) { New-Item -ItemType Directory -Force -Path $dstParent | Out-Null }
                            Copy-Item -Path $st.src -Destination $st.dst -Force
                            $updatedRels += $st.rel
                        }
                    }
                    # Write updated version.json and data/version.js last
                    Write-Utf8Atomic -TargetPath (Join-Path $RootDir "version.json") -Content $remoteText
                    $vJs = "window.__BG3_VERSION__ = " + ($remoteMeta | ConvertTo-Json -Depth 10 -Compress) + ";"
                    Write-Utf8Atomic -TargetPath (Join-Path $RootDir "data\version.js") -Content $vJs
                    $needsRestart = ($updateMode -eq "zip") -or ($updatedRels -contains "bin/server.ps1") -or ($updatedRels -contains "bin/parse_save.ps1") -or [bool]($updatedRels | Where-Object { $_ -match '^bin/.*\.(dll|exe|ps1)$' })
                    $canAutoRestart = $needsRestart -and ($env:BG3_MANAGED_BY_BAT -eq '1')
                    if ($canAutoRestart) { $Script:RestartRequested = $true }
                    $donePayload = [ordered]@{
                        type = "done"
                        ok = $true
                        updatedVersion = [string]$remoteMeta.version
                        updatedCount = $updatedRels.Count
                        updatedFiles = $updatedRels
                        updateMode = $updateMode
                        needsRestart = $needsRestart
                        autoRestarting = $canAutoRestart
                    }
                    if ($streamMode) {
                        & $emitEvent $donePayload
                        $outStream.Close()
                    } else {
                        Send-Json -Ctx $ctx -Obj $donePayload
                    }
                } catch {
                    $errMsg = $_.Exception.Message
                    if (-not $errMsg) { $errMsg = $_.ToString() }
                    if ($streamMode) {
                        try {
                            & $emitEvent ([ordered]@{ type = "error"; ok = $false; error = $errMsg })
                            $outStream.Close()
                        } catch {
                            try { $ctx.Response.Abort() } catch {}
                        }
                    } else {
                        throw
                    }
                } finally {
                    if (Test-Path $stageDir) { Remove-Item $stageDir -Recurse -Force -ErrorAction SilentlyContinue }
                }
            }
            else {
                Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("404 Not Found"))
            }
        } catch {
            Write-Host "Request error: $_" -ForegroundColor Red
            try {
                Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $false; error = $_.ToString() }) -Code 500
            } catch {
                try { $ctx.Response.Abort() } catch {}
            }
        }
        if ($Script:RestartRequested) {
            Start-Sleep -Milliseconds 350
            break
        }
    }
} finally {
    $listener.Stop()
}
if ($Script:RestartRequested) {
    exit 42
}
