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
$UpdateBaseUrl = "https://dev-null-sec.github.io/bg3-save-workbench"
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
    if (-not $Rel -or $Rel.Contains('..') -or $Rel.StartsWith('/') -or $Rel.StartsWith('\') -or $Rel.Contains(':')) { return $false }
    return ($Rel -match '^(index\.html|README(\.en)?\.md|version\.json|bin/(parse_save|server)\.ps1|data/(achievements|builds_db|catalog|demo_snapshot|game_dict|guide_checklist|i18n_en|item_catalog|items_sprite|maps_meta|quest_guides|story_romance|version)\.(js|json|jpg)|data/maps/[a-z0-9_-]+\.jpg)$')
}

function Invoke-HttpDownloadBytes {
    param([string]$Url, [int]$TimeoutMs = 15000)
    $req = [System.Net.HttpWebRequest]::Create($Url)
    $req.Method = "GET"
    $req.Timeout = $TimeoutMs
    $req.ReadWriteTimeout = $TimeoutMs
    $req.UserAgent = "BG3-Save-Workbench-Updater/2.1"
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
        $st = $resp.GetResponseStream()
        $ms = New-Object System.IO.MemoryStream
        try {
            $st.CopyTo($ms)
            return $ms.ToArray()
        } finally { $ms.Dispose(); $st.Dispose() }
    } finally { $resp.Close() }
}

# Dot-source parse_save functions by wrapping or importing? Wait: parse_save.ps1 has param() + script body, so let's import its functions cleanly via scriptblock or invoke helper.
# Better: source functions cleanly if $NoRun isn't needed - let's load parse_save functions in-memory or call via helper!
# Actually, let's check: in-process is 10x faster because $DictCache & $ChecklistCache stay warm in RAM!
$parseScript = Get-Content (Join-Path $BinDir "parse_save.ps1") -Raw -Encoding UTF8
# Strip the top param(...) and bottom CLI dispatch so we can dot-source functions in-memory cleanly!
$funcOnly = $parseScript -replace '(?s)^param\(.*?\)\s*', ''
$funcOnly = $funcOnly -replace '(?s)if \(\$ListSaves\) \{.*', ''
Invoke-Expression $funcOnly

# Warm up dictionaries once at server start
$null = Get-GameDict
$null = Get-GuideChecklist
$null = Get-StoryRomanceData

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
                        if ($head -match '"schemaVersion"\s*:\s*(\d+)' -and [int]$Matches[1] -ge 19) {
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
Write-Host " 按 Ctrl+C 或关闭此窗口即可停止服务" -ForegroundColor Gray
Write-Host "============================================================" -ForegroundColor Yellow

if (-not $NoBrowser) {
    Start-Process $prefix
}

function Send-Response {
    param(
        [System.Net.HttpListenerContext]$Ctx,
        [int]$StatusCode = 200,
        [string]$ContentType = "application/json; charset=utf-8",
        [byte[]]$Bytes
    )
    $resp = $Ctx.Response
    $resp.StatusCode = $StatusCode
    $resp.ContentType = $ContentType
    $resp.Headers.Add("Cache-Control", "no-store")
    $resp.Headers.Add("Access-Control-Allow-Origin", "*")
    $resp.ContentLength64 = $Bytes.Length
    $resp.OutputStream.Write($Bytes, 0, $Bytes.Length)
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
                $resp.StatusCode = 204
                $resp.Headers.Add("Access-Control-Allow-Origin", "*")
                $resp.Headers.Add("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
                $resp.Headers.Add("Access-Control-Allow-Headers", "Content-Type")
                $resp.Close()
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
                    $resp = $ctx.Response
                    $resp.StatusCode = 200
                    $resp.ContentType = "image/jpeg"
                    $resp.Headers.Add("Cache-Control", "public, max-age=86400")
                    $resp.Headers.Add("Access-Control-Allow-Origin", "*")
                    $resp.ContentLength64 = $bytes.Length
                    $resp.OutputStream.Write($bytes, 0, $bytes.Length)
                    $resp.OutputStream.Close()
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not Found"))
                }
            }
            elseif ($path -eq "/data/items_sprite.jpg") {
                $imgPath = Join-Path $RootDir "data\items_sprite.jpg"
                if (Test-Path $imgPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($imgPath)
                    $resp = $ctx.Response
                    $resp.StatusCode = 200
                    $resp.ContentType = "image/jpeg"
                    $resp.Headers.Add("Cache-Control", "public, max-age=86400")
                    $resp.Headers.Add("Access-Control-Allow-Origin", "*")
                    $resp.ContentLength64 = $bytes.Length
                    $resp.OutputStream.Write($bytes, 0, $bytes.Length)
                    $resp.OutputStream.Close()
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not Found"))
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
            elseif ($path -eq "/api/catalog") {
                $catPath = Join-Path $RootDir "data\item_catalog.json"
                $tagPath = Join-Path $RootDir "data\user_tags.json"
                $catJson = if (Test-Path $catPath) { [System.IO.File]::ReadAllText($catPath, $Utf8NoBom) } else { "[]" }
                $tagJson = if (Test-Path $tagPath) { [System.IO.File]::ReadAllText($tagPath, $Utf8NoBom) } else { '{"items":{},"customTags":[]}' }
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
                    [System.IO.File]::WriteAllText($tagPath, ($parsedTags | ConvertTo-Json -Depth 6 -Compress), $Utf8NoBom)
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
                    [System.IO.File]::WriteAllText($profPath, $profJson, $Utf8NoBom)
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
                if ($lsv -notmatch '\.lsv$') { throw "仅允许解析 .lsv 存档文件" }
                $parsed = $null
                $lastErr = $null
                for ($attempt = 0; $attempt -lt 4; $attempt++) {
                    try {
                        $parsed = Parse-SingleSave -LsvFile $lsv -ForceParse:$forceFlag
                        $lastErr = $null
                        break
                    } catch {
                        $lastErr = $_
                        Start-Sleep -Milliseconds 500
                    }
                }
                if ($null -ne $lastErr) { throw $lastErr }
                Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; data = $parsed })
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
                if ($pathA -notmatch '\.lsv$' -or $pathB -notmatch '\.lsv$') { throw "仅允许对比 .lsv 存档文件" }
                $a = Parse-SingleSave -LsvFile $pathA
                $b = Parse-SingleSave -LsvFile $pathB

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
                    $rawBytes = Invoke-HttpDownloadBytes -Url "$UpdateBaseUrl/version.json?t=$ticks" -TimeoutMs 6000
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
                    Send-Json -Ctx $ctx -Obj ([ordered]@{
                        ok = $true
                        offline = $false
                        localVersion = $localVer
                        remoteVersion = $remoteVer
                        hasUpdate = ($cmp -gt 0)
                        requiresFullZip = $mustFullZip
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
                $localPath = Join-Path $RootDir "version.json"
                $localMeta = if (Test-Path $localPath) { [System.IO.File]::ReadAllText($localPath, $Utf8NoBom) | ConvertFrom-Json } else { $null }
                $localVer = if ($localMeta -and $localMeta.version) { [string]$localMeta.version } else { "2.1.2" }
                $ticks = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
                $rawBytes = Invoke-HttpDownloadBytes -Url "$UpdateBaseUrl/version.json?t=$ticks" -TimeoutMs 8000
                $remoteText = $Utf8NoBom.GetString($rawBytes)
                $remoteMeta = $remoteText | ConvertFrom-Json
                if (-not $remoteMeta -or -not $remoteMeta.version -or -not $remoteMeta.files) {
                    throw "远程版本清单格式无效"
                }
                $minOnlineVer = if ($remoteMeta.minOnlineUpdateVersion) { [string]$remoteMeta.minOnlineUpdateVersion } else { "" }
                $mustFullZip = [bool]$remoteMeta.requiresFullZip -or ($minOnlineVer -and (Compare-SemVer -A $localVer -B $minOnlineVer) -lt 0)
                if ($mustFullZip) {
                    throw "该版本需要重新下载完整整合包，请前往 GitHub Releases 获取。"
                }
                $stageDir = Join-Path $CacheDir "_update_stage"
                if (Test-Path $stageDir) { Remove-Item $stageDir -Recurse -Force }
                New-Item -ItemType Directory -Force -Path $stageDir | Out-Null
                $staged = @()
                try {
                    foreach ($f in $remoteMeta.files) {
                        $rel = [string]$f.path
                        if (-not (Test-AllowedUpdateRelPath $rel)) { continue }
                        $expectedHash = ([string]$f.sha256).ToLowerInvariant()
                        $dstFile = Join-Path $RootDir ($rel -replace '/', '\')
                        if ((Get-FileSha256Hex $dstFile) -eq $expectedHash) { continue }
                        $verParam = [Uri]::EscapeDataString([string]$remoteMeta.version)
                        $dlUrl = "$UpdateBaseUrl/${rel}?v=$verParam&t=$ticks"
                        try {
                            $dlBytes = Invoke-HttpDownloadBytes -Url $dlUrl -TimeoutMs 25000
                        } catch {
                            throw "下载 $rel 失败：$($_.Exception.Message)"
                        }
                        $stageFile = Join-Path $stageDir ($rel -replace '/', '\')
                        $stageParent = Split-Path -Parent $stageFile
                        if (-not (Test-Path $stageParent)) { New-Item -ItemType Directory -Force -Path $stageParent | Out-Null }
                        [System.IO.File]::WriteAllBytes($stageFile, $dlBytes)
                        $actualHash = Get-FileSha256Hex $stageFile
                        if ($actualHash -ne $expectedHash) {
                            throw "文件校验失败（SHA-256 不匹配）：$rel"
                        }
                        $staged += @{ rel = $rel; src = $stageFile; dst = $dstFile }
                    }
                    # All downloads passed SHA-256 verification -> commit atomically
                    $updatedRels = @()
                    foreach ($st in $staged) {
                        $dstParent = Split-Path -Parent $st.dst
                        if (-not (Test-Path $dstParent)) { New-Item -ItemType Directory -Force -Path $dstParent | Out-Null }
                        Copy-Item -Path $st.src -Destination $st.dst -Force
                        $updatedRels += $st.rel
                    }
                    # Write updated version.json and data/version.js last
                    [System.IO.File]::WriteAllText((Join-Path $RootDir "version.json"), $remoteText, $Utf8NoBom)
                    $vJs = "window.__BG3_VERSION__ = " + ($remoteMeta | ConvertTo-Json -Depth 10 -Compress) + ";"
                    [System.IO.File]::WriteAllText((Join-Path $RootDir "data\version.js"), $vJs, $Utf8NoBom)
                    $needsRestart = ($updatedRels -contains "bin/server.ps1") -or ($updatedRels -contains "bin/parse_save.ps1")
                    Send-Json -Ctx $ctx -Obj ([ordered]@{
                        ok = $true
                        updatedVersion = [string]$remoteMeta.version
                        updatedCount = $updatedRels.Count
                        updatedFiles = $updatedRels
                        needsRestart = $needsRestart
                    })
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
    }
} finally {
    $listener.Stop()
}
