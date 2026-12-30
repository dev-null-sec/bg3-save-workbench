param(
    [int]$Port = 18333,
    [switch]$NoBrowser,
    [switch]$SelfTest
)

$ErrorActionPreference = 'Stop'
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$BinDir = if ($MyInvocation.MyCommand.Path) { Split-Path -Parent $MyInvocation.MyCommand.Path } else { $PSScriptRoot }
if (-not $BinDir) { $BinDir = Join-Path (Get-Location).Path "bin" }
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
    if (-not $FilePath -or -not (Test-Path -LiteralPath $FilePath -PathType Leaf)) { return "" }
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
    $cleanA = (([string]$A).Trim() -replace '^v', '') -replace '\+.*$', ''
    $cleanB = (([string]$B).Trim() -replace '^v', '') -replace '\+.*$', ''
    $splitA = $cleanA -split '-', 2
    $splitB = $cleanB -split '-', 2
    $pa = @($splitA[0] -split '\.' | ForEach-Object { $n = 0; [void][int]::TryParse($_, [ref]$n); $n })
    $pb = @($splitB[0] -split '\.' | ForEach-Object { $n = 0; [void][int]::TryParse($_, [ref]$n); $n })
    $maxCore = [Math]::Max(3, [Math]::Max($pa.Count, $pb.Count))
    for ($i = 0; $i -lt $maxCore; $i++) {
        $va = if ($i -lt $pa.Count) { $pa[$i] } else { 0 }
        $vb = if ($i -lt $pb.Count) { $pb[$i] } else { 0 }
        if ($va -gt $vb) { return 1 }
        if ($va -lt $vb) { return -1 }
    }
    $preA = if ($splitA.Count -gt 1) { $splitA[1] } else { "" }
    $preB = if ($splitB.Count -gt 1) { $splitB[1] } else { "" }
    if (-not $preA -and -not $preB) { return 0 }
    if (-not $preA -and $preB) { return 1 }
    if ($preA -and -not $preB) { return -1 }
    $ida = @($preA -split '\.')
    $idb = @($preB -split '\.')
    $maxPre = [Math]::Max($ida.Count, $idb.Count)
    for ($i = 0; $i -lt $maxPre; $i++) {
        if ($i -ge $ida.Count) { return -1 }
        if ($i -ge $idb.Count) { return 1 }
        $na = 0; $nb = 0
        $isNumA = [int]::TryParse($ida[$i], [ref]$na)
        $isNumB = [int]::TryParse($idb[$i], [ref]$nb)
        if ($isNumA -and $isNumB) {
            if ($na -gt $nb) { return 1 }
            if ($na -lt $nb) { return -1 }
        } elseif ($isNumA -and -not $isNumB) {
            return -1
        } elseif (-not $isNumA -and $isNumB) {
            return 1
        } else {
            $c = [string]::CompareOrdinal($ida[$i], $idb[$i])
            if ($c -gt 0) { return 1 }
            if ($c -lt 0) { return -1 }
        }
    }
    return 0
}

function Test-AllowedUpdateRelPath {
    param([string]$Rel)
    if (-not $Rel -or $Rel -ne $Rel.Trim()) { return $false }
    $norm = $Rel -replace '\\', '/'
    if (-not $norm -or $norm.Contains('..') -or $norm.StartsWith('/') -or $norm.Contains(':') -or $norm.Contains('//') -or $norm -match '(^|/)\.') { return $false }
    if ($norm -match '^(cache/|packs/|\.git/|\.agents/|\.github/|docs/)' -or $norm -match '^data/(user_profile\.json|user_tags\.json|snapshot\.js)$' -or $norm -match '\.lsv$') {
        return $false
    }
    if ($norm -match '^(index\.html|README(\.en)?\.md|version\.json|LICENSE|启动存档工作台\.bat|Launch_BG3_Save_Companion\.bat)$') {
        return $true
    }
    return (
        $norm -match '^bin/[A-Za-z0-9_./-]+\.(ps1|dll|exe|json|txt|md)$' -or
        $norm -match '^data/[A-Za-z0-9_./-]+\.(js|json|css|jpg|jpeg|png|webp|svg|woff2|txt|md)$' -or
        $norm -match '^vendor/[A-Za-z0-9_./-]+\.(js|css|woff2|svg|png|json|txt|md)$' -or
        $norm -match '^wasm/[A-Za-z0-9_./-]+\.(js|mjs|json|wasm)$'
    )
}

function Resolve-SafeRootUpdatePath {
    param([string]$Rel)
    if (-not (Test-AllowedUpdateRelPath $Rel)) { return $null }
    $rootFull = [System.IO.Path]::GetFullPath($RootDir)
    if (-not $rootFull.EndsWith([System.IO.Path]::DirectorySeparatorChar)) {
        $rootFull += [System.IO.Path]::DirectorySeparatorChar
    }
    $targetFull = [System.IO.Path]::GetFullPath((Join-Path $rootFull ($Rel -replace '/', '\')))
    if (-not $targetFull.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) { return $null }
    $canonRel = $targetFull.Substring($rootFull.Length) -replace '\\', '/'
    if (-not (Test-AllowedUpdateRelPath $canonRel)) { return $null }
    return $targetFull
}

function Invoke-HttpDownloadBytes {
    param(
        [string]$Url,
        [int]$TimeoutMs = 15000,
        [scriptblock]$OnProgress = $null,
        [int64]$MaxBytes = 33554432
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
            try {
                $code = [int]$we.Response.StatusCode
                $desc = $we.Response.StatusDescription
            } finally {
                try { $we.Response.Close() } catch {}
            }
            throw "HTTP $code ($desc)"
        }
        throw $we.Message
    }
    try {
        $totalLen = [int64]$resp.ContentLength
        if ($MaxBytes -gt 0 -and $totalLen -gt $MaxBytes) {
            throw "下载文件超出安全大小限制 ($totalLen > $MaxBytes bytes)"
        }
        $st = $resp.GetResponseStream()
        $ms = New-Object System.IO.MemoryStream
        try {
            $buf = New-Object byte[] 65536
            [int64]$loaded = 0
            $sw = [System.Diagnostics.Stopwatch]::StartNew()
            [int64]$lastEmitMs = -250
            while (($read = $st.Read($buf, 0, $buf.Length)) -gt 0) {
                $loaded += $read
                if ($MaxBytes -gt 0 -and $loaded -gt $MaxBytes) {
                    throw "下载响应超出安全大小限制 ($MaxBytes bytes)"
                }
                $ms.Write($buf, 0, $read)
                if ($null -ne $OnProgress -and ($sw.ElapsedMilliseconds - $lastEmitMs) -ge 180) {
                    $lastEmitMs = $sw.ElapsedMilliseconds
                    try { & $OnProgress $loaded $totalLen } catch {}
                }
            }
            if ($null -ne $OnProgress) {
                try { & $OnProgress $loaded $totalLen } catch {}
            }
            return ,$ms.ToArray()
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
            return ,$bytes
        } catch {
            $lastErr = $_
        }
    }
    throw $lastErr
}

. (Join-Path $BinDir "parse_save.ps1")

function Write-BytesAtomic {
    param([string]$TargetPath, [byte[]]$Bytes)
    if ([System.IO.Directory]::Exists($TargetPath)) {
        throw "拒绝写入：目标路径是已存在目录 ($TargetPath)"
    }
    $dir = Split-Path -Parent $TargetPath
    if ($dir -and -not [System.IO.Directory]::Exists($dir)) { [System.IO.Directory]::CreateDirectory($dir) | Out-Null }
    $tmp = "$TargetPath.tmp.$([Guid]::NewGuid().ToString('N').Substring(0, 8))"
    try {
        [System.IO.File]::WriteAllBytes($tmp, $Bytes)
        if ([System.IO.File]::Exists($TargetPath)) {
            try {
                [System.IO.File]::Replace($tmp, $TargetPath, $null, $true)
            } catch {
                Move-Item -LiteralPath $tmp -Destination $TargetPath -Force
            }
        } else {
            Move-Item -LiteralPath $tmp -Destination $TargetPath -Force
        }
    } finally {
        if ([System.IO.File]::Exists($tmp)) { Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue }
    }
}

function Expand-ZipArchiveSafe {
    param(
        [string]$ZipPath,
        [string]$DestDir,
        [int]$MaxEntries = 2000,
        [int64]$MaxEntryBytes = 67108864,
        [int64]$MaxTotalBytes = 268435456
    )
    if (-not [System.IO.Directory]::Exists($DestDir)) { [System.IO.Directory]::CreateDirectory($DestDir) | Out-Null }
    $destFull = [System.IO.Path]::GetFullPath($DestDir)
    if (-not $destFull.EndsWith([System.IO.Path]::DirectorySeparatorChar)) {
        $destFull += [System.IO.Path]::DirectorySeparatorChar
    }
    $zip = [System.IO.Compression.ZipFile]::OpenRead($ZipPath)
    try {
        if ($zip.Entries.Count -gt $MaxEntries) {
            throw "更新包条目数过多 ($($zip.Entries.Count) > $MaxEntries)，已拒绝解压"
        }
        [int64]$totalExtracted = 0
        $buf = New-Object byte[] 65536
        foreach ($entry in $zip.Entries) {
            $relEntry = $entry.FullName -replace '/', '\'
            $targetPath = [System.IO.Path]::GetFullPath((Join-Path $destFull $relEntry))
            if (-not $targetPath.StartsWith($destFull, [System.StringComparison]::OrdinalIgnoreCase)) {
                throw "更新包包含非法路径穿越条目: $($entry.FullName)"
            }
            if ([string]::IsNullOrEmpty($entry.Name)) {
                if (-not [System.IO.Directory]::Exists($targetPath)) { [System.IO.Directory]::CreateDirectory($targetPath) | Out-Null }
                continue
            }
            if ($entry.Length -gt $MaxEntryBytes) {
                throw "更新包单文件超出解压上限 ($($entry.FullName): $($entry.Length) > $MaxEntryBytes bytes)"
            }
            $parentDir = Split-Path -Parent $targetPath
            if ($parentDir -and -not [System.IO.Directory]::Exists($parentDir)) { [System.IO.Directory]::CreateDirectory($parentDir) | Out-Null }
            $inStream = $entry.Open()
            $outStream = [System.IO.File]::Open($targetPath, [System.IO.FileMode]::Create, [System.IO.FileAccess]::Write, [System.IO.FileShare]::None)
            try {
                [int64]$entryWritten = 0
                while (($read = $inStream.Read($buf, 0, $buf.Length)) -gt 0) {
                    $entryWritten += $read
                    $totalExtracted += $read
                    if ($entryWritten -gt $MaxEntryBytes) {
                        throw "更新包单文件实际解压超出上限 ($($entry.FullName) > $MaxEntryBytes bytes)"
                    }
                    if ($totalExtracted -gt $MaxTotalBytes) {
                        throw "更新包累计解压体积超出上限 ($MaxTotalBytes bytes)"
                    }
                    $outStream.Write($buf, 0, $read)
                }
            } finally {
                $outStream.Dispose()
                $inStream.Dispose()
            }
        }
    } finally {
        $zip.Dispose()
    }
}

function Read-RequestBodyUtf8Limited {
    param([System.IO.Stream]$InputStream, [int]$MaxBytes = 4194304)
    $ms = New-Object System.IO.MemoryStream
    $buf = New-Object byte[] 16384
    try {
        [int]$total = 0
        while (($n = $InputStream.Read($buf, 0, $buf.Length)) -gt 0) {
            $total += $n
            if ($total -gt $MaxBytes) { throw (New-Object System.InvalidOperationException("PAYLOAD_TOO_LARGE: 请求体超过大小限制 ($MaxBytes bytes)")) }
            $ms.Write($buf, 0, $n)
        }
        return $Utf8NoBom.GetString($ms.ToArray())
    } finally {
        $ms.Dispose()
    }
}

function Write-Utf8Atomic {
    param([string]$TargetPath, [string]$Content)
    if ([System.IO.Directory]::Exists($TargetPath)) {
        throw "拒绝写入：目标路径是已存在目录 ($TargetPath)"
    }
    $dir = Split-Path -Parent $TargetPath
    if ($dir -and -not [System.IO.Directory]::Exists($dir)) { [System.IO.Directory]::CreateDirectory($dir) | Out-Null }
    $tmp = "$TargetPath.tmp.$([Guid]::NewGuid().ToString('N').Substring(0, 8))"
    try {
        [System.IO.File]::WriteAllText($tmp, $Content, $Utf8NoBom)
        if ([System.IO.File]::Exists($TargetPath)) {
            try {
                [System.IO.File]::Replace($tmp, $TargetPath, $null, $true)
            } catch {
                Move-Item -LiteralPath $tmp -Destination $TargetPath -Force
            }
        } else {
            Move-Item -LiteralPath $tmp -Destination $TargetPath -Force
        }
    } finally {
        if ([System.IO.File]::Exists($tmp)) { Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue }
    }
}

function Test-LocalOriginAllowed {
    param([System.Net.HttpListenerRequest]$Req)
    $secSite = $Req.Headers["Sec-Fetch-Site"]
    if ($secSite -and $secSite -eq "cross-site") { return $false }
    $origin = $Req.Headers["Origin"]
    if ($origin) {
        return ($origin -match ("^https?://(127\.0\.0\.1|localhost|\[::1\]):" + [int]$Port + "$"))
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
                if (Test-Path -LiteralPath $s.path -PathType Leaf) { return $s }
                return $null
            }
        } catch {}
    }
    return $null
}

function Resolve-Bg3SaveToolCommand {
    $exe = Join-Path $BinDir "Bg3SaveTool.exe"
    $dll = Join-Path $BinDir "Bg3SaveTool.dll"
    if (Test-Path -LiteralPath $exe -PathType Leaf) {
        return @{ FileName = $exe; PrefixArgs = @() }
    }
    $dotnetBin = $null
    $cmdDotnet = Get-Command dotnet -ErrorAction SilentlyContinue
    if ($cmdDotnet) {
        $dotnetBin = $cmdDotnet.Source
    } else {
        $fallbackDotnet = Join-Path $env:ProgramFiles "dotnet\dotnet.exe"
        if (Test-Path -LiteralPath $fallbackDotnet -PathType Leaf) { $dotnetBin = $fallbackDotnet }
    }
    if (-not $dotnetBin) {
        throw "未检测到 .NET 8 运行时（未找到 dotnet 命令），请直达下载微软官方安装包 https://aka.ms/dotnet/8.0/dotnet-runtime-win-x64.exe （或运行 winget install Microsoft.DotNet.Runtime.8）后重启工作台。"
    }
    return @{ FileName = $dotnetBin; PrefixArgs = @("exec", "--roll-forward", "LatestMajor", $dll) }
}

function Format-WinProcessArg {
    param([string]$Arg)
    if ($null -eq $Arg) { return '""' }
    if ($Arg.Length -eq 0) { return '""' }
    if ($Arg -notmatch '[\s"]') { return $Arg }
    $escaped = [System.Text.RegularExpressions.Regex]::Replace($Arg, '(\\*)"', '$1$1\"')
    $escaped = [System.Text.RegularExpressions.Regex]::Replace($escaped, '(\\+)$', '$1$1')
    return '"' + $escaped + '"'
}

function Invoke-Bg3SaveToolUtf8 {
    param(
        [string[]]$ToolArgs,
        [string]$StdinText = $null,
        [int]$TimeoutMs = 35000
    )
    $cmd = Resolve-Bg3SaveToolCommand
    $allArgs = @($cmd.PrefixArgs) + @($ToolArgs)
    $argLine = ($allArgs | ForEach-Object { Format-WinProcessArg ([string]$_) }) -join ' '

    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $cmd.FileName
    $psi.Arguments = $argLine
    $psi.WorkingDirectory = $RootDir
    $psi.UseShellExecute = $false
    $psi.CreateNoWindow = $true
    $psi.RedirectStandardInput = $true
    $psi.RedirectStandardOutput = $true
    $psi.RedirectStandardError = $true
    $psi.StandardOutputEncoding = $Utf8NoBom
    $psi.StandardErrorEncoding = $Utf8NoBom

    $proc = New-Object System.Diagnostics.Process
    $proc.StartInfo = $psi
    try {
        $null = $proc.Start()
        if ($null -ne $StdinText) {
            $inBytes = $Utf8NoBom.GetBytes($StdinText)
            if ($inBytes.Length -gt 0) {
                $proc.StandardInput.BaseStream.Write($inBytes, 0, $inBytes.Length)
                $proc.StandardInput.BaseStream.Flush()
            }
            $proc.StandardInput.Close()
        } else {
            $proc.StandardInput.Close()
        }
        $outTask = $proc.StandardOutput.ReadToEndAsync()
        $errTask = $proc.StandardError.ReadToEndAsync()
        if (-not $proc.WaitForExit($TimeoutMs)) {
            try { $proc.Kill() } catch {}
            throw "Bg3SaveTool 执行超时 (${TimeoutMs}ms)"
        }
        $proc.WaitForExit()
        $stdout = if ($outTask.Wait(3000)) { $outTask.Result } else { "" }
        $stderr = if ($errTask.Wait(3000)) { $errTask.Result } else { "" }
        return @{ ExitCode = $proc.ExitCode; StdOut = $stdout; StdErr = $stderr }
    } finally {
        $proc.Dispose()
    }
}

function Get-ProfileSyncMeta {
    $profPath = Join-Path $RootDir "data\user_profile.json"
    $meta = [ordered]@{
        profileRev = ""
        profileUpdatedBy = ""
        aiUpdateNote = ""
        hasAiUndo = $false
    }
    if (-not (Test-Path -LiteralPath $profPath -PathType Leaf)) { return $meta }
    try {
        $raw = [System.IO.File]::ReadAllText($profPath, $Utf8NoBom)
        if ([string]::IsNullOrWhiteSpace($raw)) { return $meta }
        $p = $raw | ConvertFrom-Json
        if ($null -eq $p) { return $meta }
        if ($p.PSObject.Properties["profileRev"]) { $meta.profileRev = [string]$p.profileRev }
        if ($p.PSObject.Properties["updatedBy"]) { $meta.profileUpdatedBy = [string]$p.updatedBy }
        if ($p.PSObject.Properties["aiUpdateNote"]) { $meta.aiUpdateNote = [string]$p.aiUpdateNote }
        if ($p.PSObject.Properties["_aiUndoSnapshot"] -and $null -ne $p._aiUndoSnapshot) { $meta.hasAiUndo = $true }
    } catch {}
    return $meta
}

function Get-PacksSyncRev {
    $stPath = Join-Path $RootDir "packs\_state.json"
    if (-not (Test-Path -LiteralPath $stPath -PathType Leaf)) { return "" }
    try {
        $raw = [System.IO.File]::ReadAllText($stPath, $Utf8NoBom)
        if ([string]::IsNullOrWhiteSpace($raw)) { return "" }
        $st = $raw | ConvertFrom-Json
        if ($st -and $st.PSObject.Properties["revision"]) { return [string]$st.revision }
    } catch {}
    return ""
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
        $fi = Get-Item -LiteralPath $latest.path -ErrorAction Stop
        $ageMs = ([DateTime]::UtcNow.Ticks - $fi.LastWriteTimeUtc.Ticks) / 10000.0
        if ($ageMs -lt 1200) {
            $reason = "writing_debounce"
        } else {
            # Non-destructive read-only share check so active game write handles return file_locked
            $fs = [System.IO.File]::Open($fi.FullName, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::Read)
            $fs.Dispose()
            $ready = $true

            $key = Get-CacheKey $fi
            $pJson = Join-Path (Join-Path $CacheDir $key) "parsed.json"
            if (Test-Path -LiteralPath $pJson -PathType Leaf) {
                try {
                    $sr = New-Object System.IO.StreamReader($pJson, $Utf8NoBom)
                    try {
                        $buf = New-Object char[] 512
                        $nRead = $sr.Read($buf, 0, 512)
                        $head = -join $buf[0..([Math]::Max(0, $nRead - 1))]
                        if ($head -match '"schemaVersion"\s*:\s*(\d+)' -and [int]$Matches[1] -ge 31) {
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

try { $null = Invoke-PruneSaveCache } catch {}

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
Write-Host " AI / MCP 接口: ${prefix}mcp (支持 Codex / Claude Code / Cursor)" -ForegroundColor DarkCyan
Write-Host " 扩展 API v1: ${prefix}api/v1/info (支持本地只读读取与社区资料包)" -ForegroundColor DarkCyan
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
    $resp.Headers.Add("Cross-Origin-Resource-Policy", "same-origin")
    $resp.Headers.Add("X-Frame-Options", "DENY")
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
    $json = $Obj | ConvertTo-Json -Depth 32 -Compress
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
        try { $k = [System.Uri]::UnescapeDataString(($kv[0] -replace '\+', '%20')) } catch { $k = $kv[0] }
        try { $v = if ($kv.Count -gt 1) { [System.Uri]::UnescapeDataString(($kv[1] -replace '\+', '%20')) } else { "" } } catch { $v = if ($kv.Count -gt 1) { $kv[1] } else { "" } }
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
            $pathLower = $path.ToLowerInvariant()
            $qp = Get-QueryParams -RawUrl $req.RawUrl

            if ($req.HttpMethod -eq "OPTIONS") {
                $resp = $ctx.Response
                if (-not (Test-LocalOriginAllowed $req)) {
                    $resp.StatusCode = 403
                    $resp.Close()
                    continue
                }
                $resp.StatusCode = 204
                $resp.Headers.Add("Access-Control-Allow-Methods", "GET, HEAD, POST, DELETE, OPTIONS")
                $resp.Headers.Add("Access-Control-Allow-Headers", "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version")
                $resp.Close()
                continue
            }

            if (($req.HttpMethod -eq "POST" -or $req.HttpMethod -eq "DELETE" -or $pathLower.StartsWith("/api/") -or $pathLower -eq "/mcp" -or $pathLower -eq "/data/snapshot.js") -and -not (Test-LocalOriginAllowed $req)) {
                Send-Json -Ctx $ctx -Code 403 -Obj ([ordered]@{ ok = $false; error = "Forbidden cross-origin API request" })
                continue
            }
            if ($req.HttpMethod -eq "POST") {
                $reqCt = [string]$req.ContentType
                if ($reqCt -match '^\s*(text/plain|application/x-www-form-urlencoded|multipart/form-data)\b') {
                    Send-Json -Ctx $ctx -Code 415 -Obj ([ordered]@{ ok = $false; error = "Unsupported Content-Type for POST request" })
                    continue
                }
            }

            if ($path -eq "/" -or $path -eq "/index.html") {
                $htmlPath = Join-Path $RootDir "index.html"
                $bytes = [System.IO.File]::ReadAllBytes($htmlPath)
                Send-Response -Ctx $ctx -StatusCode 200 -ContentType "text/html; charset=utf-8" -Bytes $bytes
            }
            elseif ($path -eq "/data/snapshot.js") {
                $jsPath = Join-Path $RootDir "data\snapshot.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_SNAPSHOT__ = null;"))
                }
            }
            elseif ($path -eq "/data/demo_snapshot.js") {
                $jsPath = Join-Path $RootDir "data\demo_snapshot.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_DEMO_SNAPSHOT__ = null;"))
                }
            }
            elseif ($path -eq "/data/catalog.js") {
                $jsPath = Join-Path $RootDir "data\catalog.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_CATALOG__ = [];"))
                }
            }
            elseif ($path -eq "/data/guide_checklist.js") {
                $jsPath = Join-Path $RootDir "data\guide_checklist.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_GUIDE_CHECKLIST__ = null;"))
                }
            }
            elseif ($path -eq "/data/guide_checklist.json") {
                $gcPath = Join-Path $RootDir "data\guide_checklist.json"
                if (Test-Path -LiteralPath $gcPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($gcPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/builds_db.js") {
                $jsPath = Join-Path $RootDir "data\builds_db.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_BUILDS_DB__ = null;"))
                }
            }
            elseif ($path -eq "/data/builds_db.json") {
                $jPath = Join-Path $RootDir "data\builds_db.json"
                if (Test-Path -LiteralPath $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/quest_guides.js") {
                $jsPath = Join-Path $RootDir "data\quest_guides.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_QUEST_GUIDES__ = null;"))
                }
            }
            elseif ($path -eq "/data/quest_guides.json") {
                $jPath = Join-Path $RootDir "data\quest_guides.json"
                if (Test-Path -LiteralPath $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/achievements.js") {
                $jsPath = Join-Path $RootDir "data\achievements.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_ACHIEVEMENTS__ = null;"))
                }
            }
            elseif ($path -eq "/data/achievements.json") {
                $jPath = Join-Path $RootDir "data\achievements.json"
                if (Test-Path -LiteralPath $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/version.json") {
                $vPath = Join-Path $RootDir "version.json"
                if (Test-Path -LiteralPath $vPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($vPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/version.js") {
                $vJsPath = Join-Path $RootDir "data\version.js"
                if (Test-Path -LiteralPath $vJsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($vJsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_VERSION__ = null;"))
                }
            }
            elseif ($path -eq "/data/maps_meta.js") {
                $jsPath = Join-Path $RootDir "data\maps_meta.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_MAPS_META__ = [];"))
                }
            }
            elseif ($path -eq "/data/maps_meta.json") {
                $jPath = Join-Path $RootDir "data\maps_meta.json"
                if (Test-Path -LiteralPath $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("[]"))
                }
            }
            elseif ($path -eq "/data/story_romance.js") {
                $jsPath = Join-Path $RootDir "data\story_romance.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_STORY_ROMANCE__ = null;"))
                }
            }
            elseif ($path -eq "/data/story_romance.json") {
                $jPath = Join-Path $RootDir "data\story_romance.json"
                if (Test-Path -LiteralPath $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -eq "/data/i18n_en.js") {
                $jsPath = Join-Path $RootDir "data\i18n_en.js"
                if (Test-Path -LiteralPath $jsPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jsPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/javascript; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("window.__BG3_I18N_EN__ = null;"))
                }
            }
            elseif ($path -eq "/data/i18n_en.json") {
                $jPath = Join-Path $RootDir "data\i18n_en.json"
                if (Test-Path -LiteralPath $jPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($jPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes $bytes
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes("{}"))
                }
            }
            elseif ($path -match '^/data/maps/([A-Za-z0-9_-]+\.jpg)$') {
                $mPath = Join-Path (Join-Path $RootDir "data\maps") $Matches[1]
                if (Test-Path -LiteralPath $mPath) {
                    $bytes = [System.IO.File]::ReadAllBytes($mPath)
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "image/jpeg" -Bytes $bytes -CacheControl "public, max-age=86400"
                } else {
                    Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("Not Found"))
                }
            }
            elseif ($path -eq "/data/items_sprite.jpg") {
                $imgPath = Join-Path $RootDir "data\items_sprite.jpg"
                if (Test-Path -LiteralPath $imgPath) {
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
                    if (Test-Path -LiteralPath $dFile) {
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
                $vName = $Matches[1]
                $vFile = Join-Path (Join-Path $RootDir "vendor") $vName
                if ($vName -ne '.' -and $vName -ne '..' -and -not $vName.StartsWith('.') -and (Test-Path -LiteralPath $vFile -PathType Leaf)) {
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
                    if (-not (Test-Path -LiteralPath $wFile)) {
                        # Self-heal missing wasm assets when upgrading from <=2.10.1 via old updater
                        try {
                            $vPath = Join-Path $RootDir "version.json"
                            if (Test-Path -LiteralPath $vPath) {
                                $vMeta = ([System.IO.File]::ReadAllText($vPath, $Utf8NoBom)) | ConvertFrom-Json
                                $mf = if ($vMeta -and $vMeta.files) { $vMeta.files | Where-Object { $_.path -eq $relUrl } | Select-Object -First 1 } else { $null }
                                if ($mf -and $mf.sha256) {
                                    $verQ = if ($vMeta.version) { "?v=$([Uri]::EscapeDataString([string]$vMeta.version))" } else { "" }
                                    $dlWasm = Invoke-UpdateFetchWithFallback -RelPath $relUrl -QuerySuffix $verQ -TimeoutMs 25000 -ExpectedSha256 ([string]$mf.sha256)
                                    $wDir = Split-Path -Parent $wFile
                                    if (-not (Test-Path -LiteralPath $wDir)) { [System.IO.Directory]::CreateDirectory($wDir) | Out-Null }
                                    $tmpW = "$wFile.tmp.$([Guid]::NewGuid().ToString('N').Substring(0,8))"
                                    try {
                                        [System.IO.File]::WriteAllBytes($tmpW, $dlWasm)
                                        if ((Get-FileSha256Hex $tmpW) -eq ([string]$mf.sha256).ToLowerInvariant()) {
                                            Move-Item -LiteralPath $tmpW -Destination $wFile -Force
                                        }
                                    } finally {
                                        if (Test-Path -LiteralPath $tmpW) { Remove-Item -LiteralPath $tmpW -Force -ErrorAction SilentlyContinue }
                                    }
                                }
                            }
                        } catch {}
                    }
                    if (Test-Path -LiteralPath $wFile) {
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
                $catJson = "[]"
                if (Test-Path -LiteralPath $catPath -PathType Leaf) {
                    $catRaw = [System.IO.File]::ReadAllText($catPath, $Utf8NoBom)
                    if ([string]::IsNullOrWhiteSpace($catRaw)) {
                        Send-Json -Ctx $ctx -Code 500 -Obj ([ordered]@{ ok = $false; error = "Catalog data file is empty" })
                        continue
                    }
                    try {
                        $null = ($catRaw | ConvertFrom-Json)
                        $catJson = $catRaw.Trim()
                    } catch {
                        Send-Json -Ctx $ctx -Code 500 -Obj ([ordered]@{ ok = $false; error = "Catalog data file is corrupted" })
                        continue
                    }
                }
                $tagJson = '{"items":{},"customTags":[]}'
                if (Test-Path -LiteralPath $tagPath) {
                    try {
                        $tagRaw = [System.IO.File]::ReadAllText($tagPath, $Utf8NoBom)
                        if (-not [string]::IsNullOrWhiteSpace($tagRaw)) {
                            $parsedTag = $tagRaw | ConvertFrom-Json
                            if ($null -ne $parsedTag) {
                                $tagJson = ($parsedTag | ConvertTo-Json -Depth 32 -Compress)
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
                    try {
                        $body = Read-RequestBodyUtf8Limited -InputStream $req.InputStream -MaxBytes 4194304
                    } catch {
                        if ($_.Exception.Message -like "PAYLOAD_TOO_LARGE:*") {
                            Send-Json -Ctx $ctx -Code 413 -Obj ([ordered]@{ ok = $false; error = "Request body too large" })
                            continue
                        }
                        throw
                    }
                    if ([string]::IsNullOrWhiteSpace($body)) {
                        Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ ok = $false; error = "Empty body" })
                        continue
                    }
                    # Validate valid JSON object
                    try {
                        $parsedTags = $body | ConvertFrom-Json
                    } catch {
                        Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ ok = $false; error = "Invalid JSON body" })
                        continue
                    }
                    if ($null -eq $parsedTags -or -not ($parsedTags -is [System.Management.Automation.PSCustomObject])) {
                        Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ ok = $false; error = "Body must be a JSON object" })
                        continue
                    }
                    Write-Utf8Atomic -TargetPath $tagPath -Content (ConvertTo-Json -InputObject $parsedTags -Depth 32 -Compress)
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true })
                } else {
                    $tagData = @{ items = @{}; customTags = @() }
                    if (Test-Path -LiteralPath $tagPath -PathType Leaf) {
                        try {
                            $tagRaw = [System.IO.File]::ReadAllText($tagPath, $Utf8NoBom)
                            if (-not [string]::IsNullOrWhiteSpace($tagRaw)) {
                                $parsedTag = $tagRaw | ConvertFrom-Json
                                if ($null -ne $parsedTag) { $tagData = $parsedTag }
                            }
                        } catch {}
                    }
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; userTags = $tagData })
                }
            }
            elseif ($path -eq "/api/profile") {
                $profPath = Join-Path $RootDir "data\user_profile.json"
                if ($req.HttpMethod -eq "POST") {
                    try {
                        $body = Read-RequestBodyUtf8Limited -InputStream $req.InputStream -MaxBytes 8388608
                    } catch {
                        if ($_.Exception.Message -like "PAYLOAD_TOO_LARGE:*") {
                            Send-Json -Ctx $ctx -Code 413 -Obj ([ordered]@{ ok = $false; error = "Request body too large" })
                            continue
                        }
                        throw
                    }
                    if ([string]::IsNullOrWhiteSpace($body)) {
                        Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ ok = $false; error = "Empty body" })
                        continue
                    }
                    try {
                        $parsedProf = $body | ConvertFrom-Json
                    } catch {
                        Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ ok = $false; error = "Invalid JSON body" })
                        continue
                    }
                    if ($null -eq $parsedProf -or -not ($parsedProf -is [System.Management.Automation.PSCustomObject])) {
                        Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ ok = $false; error = "Body must be a JSON object" })
                        continue
                    }
                    # Preserve server-managed AI undo snapshot when web UI saves profile changes
                    $hasAiUndo = $false
                    if (-not $parsedProf.PSObject.Properties["_aiUndoSnapshot"] -and (Test-Path -LiteralPath $profPath -PathType Leaf)) {
                        try {
                            $prevRaw = [System.IO.File]::ReadAllText($profPath, $Utf8NoBom)
                            if (-not [string]::IsNullOrWhiteSpace($prevRaw)) {
                                $prevProf = $prevRaw | ConvertFrom-Json
                                if ($prevProf -and $prevProf.PSObject.Properties["_aiUndoSnapshot"] -and $null -ne $prevProf._aiUndoSnapshot) {
                                    $parsedProf | Add-Member -NotePropertyName "_aiUndoSnapshot" -NotePropertyValue $prevProf._aiUndoSnapshot -Force
                                    $hasAiUndo = $true
                                }
                            }
                        } catch {}
                    } elseif ($parsedProf.PSObject.Properties["_aiUndoSnapshot"] -and $null -ne $parsedProf._aiUndoSnapshot) {
                        $hasAiUndo = $true
                    }
                    $newRev = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds().ToString([System.Globalization.CultureInfo]::InvariantCulture)
                    $parsedProf | Add-Member -NotePropertyName "profileRev" -NotePropertyValue $newRev -Force
                    $parsedProf | Add-Member -NotePropertyName "updatedBy" -NotePropertyValue "web_ui" -Force
                    $profJson = (ConvertTo-Json -InputObject $parsedProf -Depth 32 -Compress) -replace "`r`n", "`n"
                    Write-Utf8Atomic -TargetPath $profPath -Content $profJson
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; profileRev = $newRev; hasAiUndo = $hasAiUndo })
                } else {
                    $profData = $null
                    if (Test-Path -LiteralPath $profPath -PathType Leaf) {
                        try {
                            $profRaw = [System.IO.File]::ReadAllText($profPath, $Utf8NoBom)
                            if (-not [string]::IsNullOrWhiteSpace($profRaw)) {
                                $profData = $profRaw | ConvertFrom-Json
                            }
                        } catch {}
                    }
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; profile = $profData })
                }
            }
            elseif ($pathLower -eq "/mcp") {
                if ($req.HttpMethod -eq "DELETE") {
                    Send-Response -Ctx $ctx -StatusCode 204 -ContentType "application/json; charset=utf-8" -Bytes ([byte[]]@())
                    continue
                }
                if ($req.HttpMethod -ne "POST") {
                    Send-Response -Ctx $ctx -StatusCode 405 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes('{"ok":false,"error":"Method Not Allowed: use POST /mcp with JSON-RPC 2.0"}')) -ExtraHeaders @{ "Allow" = "POST, DELETE, OPTIONS" }
                    continue
                }
                try {
                    $mcpBody = Read-RequestBodyUtf8Limited -InputStream $req.InputStream -MaxBytes 2097152
                } catch {
                    if ($_.Exception.Message -like "PAYLOAD_TOO_LARGE:*") {
                        Send-Json -Ctx $ctx -Code 413 -Obj ([ordered]@{ ok = $false; error = "MCP request body too large" })
                        continue
                    }
                    throw
                }
                if ([string]::IsNullOrWhiteSpace($mcpBody)) {
                    Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ jsonrpc = "2.0"; id = $null; error = [ordered]@{ code = -32700; message = "Empty JSON-RPC body" } })
                    continue
                }
                $mcpArgs = @("mcp-once", "--root", $RootDir)
                if ($env:BG3_SAVE_DIR) { $mcpArgs += @("--saves-dir", $env:BG3_SAVE_DIR) }
                $res = Invoke-Bg3SaveToolUtf8 -ToolArgs $mcpArgs -StdinText $mcpBody -TimeoutMs 35000
                if ($res.ExitCode -ne 0) {
                    $errDetail = if (-not [string]::IsNullOrWhiteSpace($res.StdErr)) { $res.StdErr.Trim() } else { "MCP tool exited with code $($res.ExitCode)" }
                    Send-Json -Ctx $ctx -Code 500 -Obj ([ordered]@{ jsonrpc = "2.0"; id = $null; error = [ordered]@{ code = -32603; message = $errDetail } })
                    continue
                }
                $outText = ([string]$res.StdOut).Trim()
                if ([string]::IsNullOrEmpty($outText)) {
                    Send-Response -Ctx $ctx -StatusCode 202 -ContentType "application/json; charset=utf-8" -Bytes ([byte[]]@())
                } else {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($outText))
                }
            }
            elseif ($pathLower -eq "/api/ai/brief") {
                $briefLang = if ($qp["lang"] -eq "en") { "en" } else { "zh" }
                $briefSave = [string]$qp["save"]
                $briefSpoiler = ($qp["spoilerSafe"] -eq "1" -or $qp["spoilerSafe"] -eq "true")
                $briefFmt = [string]$qp["format"]
                $briefArgs = @("ai-brief", "--root", $RootDir, "--lang", $briefLang)
                if ($env:BG3_SAVE_DIR) { $briefArgs += @("--saves-dir", $env:BG3_SAVE_DIR) }
                if (-not [string]::IsNullOrWhiteSpace($briefSave)) { $briefArgs += @("--save", $briefSave) }
                if ($briefSpoiler) { $briefArgs += "--spoiler-safe" }
                $res = Invoke-Bg3SaveToolUtf8 -ToolArgs $briefArgs -TimeoutMs 35000
                if ($res.ExitCode -ne 0) {
                    $errMsg = if (-not [string]::IsNullOrWhiteSpace($res.StdErr)) { $res.StdErr.Trim() } else { "Failed to generate AI save briefing" }
                    Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ ok = $false; error = $errMsg })
                    continue
                }
                if ($briefFmt -eq "md" -or $briefFmt -eq "markdown" -or $briefFmt -eq "text") {
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "text/markdown; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($res.StdOut))
                } else {
                    Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; lang = $briefLang; spoilerSafe = $briefSpoiler; markdown = $res.StdOut })
                }
            }
            elseif ($pathLower -eq "/api/v1/info") {
                $appVer = "3.6.0"
                try {
                    $vp = Join-Path $RootDir "version.json"
                    if (Test-Path -LiteralPath $vp -PathType Leaf) {
                        $vj = ([System.IO.File]::ReadAllText($vp, $Utf8NoBom)) | ConvertFrom-Json
                        if ($vj -and $vj.version) { $appVer = [string]$vj.version }
                    }
                } catch {}
                Send-Json -Ctx $ctx -Obj ([ordered]@{
                    ok = $true
                    apiVersion = 1
                    appVersion = $appVer
                    schemaVersion = 31
                    readOnlySaves = $true
                    endpoints = [ordered]@{
                        info = "/api/v1/info"
                        saves = "/api/v1/saves"
                        saveDump = "/api/v1/saves/{saveId}"
                        packs = "/api/v1/packs"
                        mcp = "/mcp"
                        aiBrief = "/api/ai/brief"
                    }
                    capabilities = [ordered]@{
                        communityPacks = $true
                        packSchemaVersion = 1
                        mcpTools = 11
                        mcpResources = 3
                        mcpPrompts = 4
                    }
                })
            }
            elseif ($pathLower -eq "/api/v1/saves") {
                $slArgs = @("saves-list", "--root", $RootDir)
                if ($env:BG3_SAVE_DIR) { $slArgs += @("--saves-dir", $env:BG3_SAVE_DIR) }
                if ($qp["limit"] -and $qp["limit"] -match '^\d+$') { $slArgs += @("--limit", [string]$qp["limit"]) }
                $res = Invoke-Bg3SaveToolUtf8 -ToolArgs $slArgs -TimeoutMs 25000
                if ($res.ExitCode -ne 0) {
                    $errMsg = if (-not [string]::IsNullOrWhiteSpace($res.StdErr)) { $res.StdErr.Trim() } else { "Failed to list saves" }
                    Send-Json -Ctx $ctx -Code 500 -Obj ([ordered]@{ ok = $false; error = $errMsg })
                    continue
                }
                Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($res.StdOut))
            }
            elseif ($path -match '^/api/v1/saves/([^/]+)$') {
                $reqSaveId = [System.Uri]::UnescapeDataString($Matches[1])
                $dumpArgs = @("dump", "--root", $RootDir, "--save", $reqSaveId)
                if ($env:BG3_SAVE_DIR) { $dumpArgs += @("--saves-dir", $env:BG3_SAVE_DIR) }
                if ($qp["includeRawStatuses"] -eq "1" -or $qp["includeRawStatuses"] -eq "true") { $dumpArgs += "--include-raw-statuses" }
                if ($qp["includeModItems"] -eq "1" -or $qp["includeModItems"] -eq "true") { $dumpArgs += "--include-mod-items" }
                if ($qp["spoilerSafe"] -eq "1" -or $qp["spoilerSafe"] -eq "true") { $dumpArgs += "--spoiler-safe" }
                if ($qp["force"] -eq "1" -or $qp["force"] -eq "true") { $dumpArgs += "--force-reparse" }
                $res = Invoke-Bg3SaveToolUtf8 -ToolArgs $dumpArgs -TimeoutMs 40000
                if ($res.ExitCode -ne 0) {
                    $errMsg = if (-not [string]::IsNullOrWhiteSpace($res.StdErr)) { $res.StdErr.Trim() } else { "Failed to dump save" }
                    $code = if ($errMsg -match '未找到匹配|未在本地') { 404 } else { 400 }
                    Send-Json -Ctx $ctx -Code $code -Obj ([ordered]@{ ok = $false; error = $errMsg })
                    continue
                }
                Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($res.StdOut))
            }
            elseif ($pathLower -eq "/api/v1/packs") {
                if ($req.HttpMethod -eq "POST") {
                    try {
                        $packBody = Read-RequestBodyUtf8Limited -InputStream $req.InputStream -MaxBytes 2621440
                    } catch {
                        if ($_.Exception.Message -like "PAYLOAD_TOO_LARGE:*") {
                            Send-Json -Ctx $ctx -Code 413 -Obj ([ordered]@{ ok = $false; error = "Pack payload too large (max 2.5 MiB)" })
                            continue
                        }
                        throw
                    }
                    if ([string]::IsNullOrWhiteSpace($packBody)) {
                        Send-Json -Ctx $ctx -Code 400 -Obj ([ordered]@{ ok = $false; error = "Empty body" })
                        continue
                    }
                    $pmArgs = @("packs-mutate", "--root", $RootDir)
                    $res = Invoke-Bg3SaveToolUtf8 -ToolArgs $pmArgs -StdinText $packBody -TimeoutMs 25000
                    $outTxt = ([string]$res.StdOut).Trim()
                    if ($res.ExitCode -ne 0) {
                        $code = if ($outTxt -match '已存在') { 409 } else { 400 }
                        if (-not [string]::IsNullOrEmpty($outTxt) -and $outTxt.StartsWith('{')) {
                            Send-Response -Ctx $ctx -StatusCode $code -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($outTxt))
                        } else {
                            $errMsg = if (-not [string]::IsNullOrWhiteSpace($res.StdErr)) { $res.StdErr.Trim() } else { "Pack mutation failed" }
                            Send-Json -Ctx $ctx -Code $code -Obj ([ordered]@{ ok = $false; error = $errMsg })
                        }
                        continue
                    }
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($outTxt))
                } else {
                    $plArgs = @("packs-list", "--root", $RootDir)
                    $res = Invoke-Bg3SaveToolUtf8 -ToolArgs $plArgs -TimeoutMs 20000
                    if ($res.ExitCode -ne 0) {
                        $errMsg = if (-not [string]::IsNullOrWhiteSpace($res.StdErr)) { $res.StdErr.Trim() } else { "Failed to load packs" }
                        Send-Json -Ctx $ctx -Code 500 -Obj ([ordered]@{ ok = $false; error = $errMsg })
                        continue
                    }
                    Send-Response -Ctx $ctx -StatusCode 200 -ContentType "application/json; charset=utf-8" -Bytes ($Utf8NoBom.GetBytes($res.StdOut))
                }
            }
            elseif ($path -eq "/api/saves") {
                $saves = Get-SavesList
                Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; saves = $saves })
            }
            elseif ($path -eq "/api/watch") {
                $ws = Get-LatestSaveWatchState
                $pMeta = Get-ProfileSyncMeta
                $packsRev = Get-PacksSyncRev
                $includeSaves = ($qp["withSaves"] -eq "1")
                $payload = [ordered]@{
                    ok = $true
                    latest = $ws.latest
                    fingerprint = $ws.fingerprint
                    ready = $ws.ready
                    cached = $ws.cached
                    reason = $ws.reason
                    profileRev = $pMeta.profileRev
                    profileUpdatedBy = $pMeta.profileUpdatedBy
                    aiUpdateNote = $pMeta.aiUpdateNote
                    hasAiUndo = $pMeta.hasAiUndo
                    packsRev = $packsRev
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
                        if ($_.Exception.Message -match '缺少 \.NET|未检测到 \.NET|You must install or update \.NET|Save file not found|文件头无效|文件过小|暂不支持|声明长度异常|超出安全上限') { break }
                        if ($attempt -lt 3) { Start-Sleep -Milliseconds 500 }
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
                if ($key -and $key -match '^[A-Za-z0-9_-]+$') {
                    $tp = Join-Path (Join-Path $CacheDir $key) "thumb.webp"
                    if (Test-Path -LiteralPath $tp -PathType Leaf) {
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

                $aQuests = if ($a.quests) { @($a.quests) } else { @() }
                $bQuests = if ($b.quests) { @($b.quests) } else { @() }
                $aOwned = if ($a.ownedItems) { @($a.ownedItems) } else { @() }
                $bOwned = if ($b.ownedItems) { @($b.ownedItems) } else { @() }
                $aWaypoints = if ($a.waypoints) { @($a.waypoints) } else { @() }
                $bWaypoints = if ($b.waypoints) { @($b.waypoints) } else { @() }

                $aComp = @{}
                foreach ($q in $aQuests) { if ($q -and $q.id -and $q.status -eq "completed") { $aComp[$q.id] = $true } }
                $newCompleted = @($bQuests | Where-Object { $_ -and $_.id -and $_.status -eq "completed" -and -not $aComp.ContainsKey($_.id) })

                $aQMap = @{}
                foreach ($q in $aQuests) { if ($q -and $q.id) { $aQMap[$q.id] = $q } }
                $progressed = @()
                foreach ($q in $bQuests) {
                    if (-not $q -or -not $q.id) { continue }
                    $prev = $aQMap[$q.id]
                    if (-not $prev) {
                        $progressed += [ordered]@{ id = $q.id; title = $q.title; titleEn = $q.titleEn; type = "new_quest"; step = $q.currentStep; desc = $q.currentDesc; descEn = $q.currentDescEn }
                    } else {
                        $prevStepCnt = if ($prev.steps) { @($prev.steps).Count } else { 0 }
                        $curStepCnt = if ($q.steps) { @($q.steps).Count } else { 0 }
                        if ($prev.currentStep -ne $q.currentStep -or $prevStepCnt -ne $curStepCnt) {
                            $progressed += [ordered]@{ id = $q.id; title = $q.title; titleEn = $q.titleEn; type = "updated"; prevStep = $prev.currentStep; step = $q.currentStep; desc = $q.currentDesc; descEn = $q.currentDescEn }
                        }
                    }
                }

                $aItemKeys = @{}
                foreach ($it in $aOwned) {
                    if (-not $it) { continue }
                    $ik = if ($it.stats) { [string]$it.stats } elseif ($it.tpl) { [string]$it.tpl } else { continue }
                    $aItemKeys[$ik] = ($aItemKeys[$ik] + 1)
                }
                $bItemCounts = @{}
                $newItems = @()
                foreach ($it in $bOwned) {
                    if (-not $it) { continue }
                    $ik = if ($it.stats) { [string]$it.stats } elseif ($it.tpl) { [string]$it.tpl } else { continue }
                    $bItemCounts[$ik] = ($bItemCounts[$ik] + 1)
                    $prevCnt = if ($aItemKeys.ContainsKey($ik)) { $aItemKeys[$ik] } else { 0 }
                    if ($bItemCounts[$ik] -gt $prevCnt) {
                        $newItems += $it
                    }
                }

                $aWps = @{}
                foreach ($w in $aWaypoints) { if ($w) { $aWps[[string]$w] = $true } }
                $newWaypoints = @($bWaypoints | Where-Object { $_ -and -not $aWps.ContainsKey([string]$_) })

                Send-Json -Ctx $ctx -Obj ([ordered]@{
                    ok = $true
                    aName = $a.saveName; aTime = $a.saveTime
                    bName = $b.saveName; bTime = $b.saveTime
                    newCompletedQuests = $newCompleted
                    progressedQuests = $progressed
                    newItems = $newItems
                    newWaypoints = $newWaypoints
                })
            }
            elseif ($path -eq "/api/update/check") {
                $localPath = Join-Path $RootDir "version.json"
                $localMeta = $null
                if (Test-Path -LiteralPath $localPath -PathType Leaf) {
                    try { $localMeta = [System.IO.File]::ReadAllText($localPath, $Utf8NoBom) | ConvertFrom-Json } catch { $localMeta = $null }
                }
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
                    $hasMissingLocalFiles = [bool]($changedFiles | Where-Object { -not (Test-Path -LiteralPath (Join-Path $RootDir ($_ -replace '/', '\'))) })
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
                $lockFilePath = Join-Path $CacheDir "_update.lock"
                $updateLockStream = $null
                try {
                    if (-not [System.IO.Directory]::Exists($CacheDir)) { [System.IO.Directory]::CreateDirectory($CacheDir) | Out-Null }
                    $updateLockStream = [System.IO.File]::Open($lockFilePath, [System.IO.FileMode]::OpenOrCreate, [System.IO.FileAccess]::ReadWrite, [System.IO.FileShare]::None)
                } catch {
                    Send-Json -Ctx $ctx -Code 409 -Obj ([ordered]@{ ok = $false; error = "已有在线更新任务正在进行中，请稍候重试" })
                    continue
                }
                $streamMode = ($qp["stream"] -eq "1")
                $repairMode = ($qp["repair"] -eq "1")
                $outStream = $null
                $streamState = @{ broken = $false }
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
                    if (-not $streamMode -or $null -eq $outStream -or $streamState.broken) { return }
                    try {
                        $line = ($evObj | ConvertTo-Json -Depth 32 -Compress) + "`n"
                        $b = $Utf8NoBom.GetBytes($line)
                        $outStream.Write($b, 0, $b.Length)
                        $outStream.Flush()
                    } catch {
                        $streamState.broken = $true
                    }
                }
                $stageDir = Join-Path $CacheDir ("_update_stage_" + [Guid]::NewGuid().ToString("N").Substring(0, 8))
                try {
                    & $emitEvent ([ordered]@{ type = "progress"; percent = 2; stage = "checking"; file = "version.json"; loadedBytes = 0; totalBytes = 0 })
                    $localPath = Join-Path $RootDir "version.json"
                    $localMeta = $null
                    if (Test-Path -LiteralPath $localPath -PathType Leaf) {
                        try { $localMeta = [System.IO.File]::ReadAllText($localPath, $Utf8NoBom) | ConvertFrom-Json } catch { $localMeta = $null }
                    }
                    $localVer = if ($localMeta -and $localMeta.version) { [string]$localMeta.version } else { "2.1.2" }
                    $ticks = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
                    $rawBytes = Invoke-UpdateFetchWithFallback -RelPath "version.json" -QuerySuffix "?t=$ticks" -TimeoutMs 8000
                    $remoteText = $Utf8NoBom.GetString($rawBytes)
                    $remoteMeta = $remoteText | ConvertFrom-Json
                    if (-not $remoteMeta -or -not $remoteMeta.version -or -not $remoteMeta.files) {
                        throw "远程版本清单格式无效"
                    }
                    if ((Compare-SemVer -A ([string]$remoteMeta.version) -B $localVer) -lt 0) {
                        throw "拒绝降级更新：远程版本 ($($remoteMeta.version)) 低于当前版本 ($localVer)"
                    }
                    $minOnlineVer = if ($remoteMeta.minOnlineUpdateVersion) { [string]$remoteMeta.minOnlineUpdateVersion } else { "" }
                    $belowMinOnline = $minOnlineVer -and (Compare-SemVer -A $localVer -B $minOnlineVer) -lt 0
                    $mustFullZip = $belowMinOnline -or ((-not $repairMode) -and [bool]$remoteMeta.requiresFullZip)
                    $checkedCount = @($remoteMeta.files).Count
                    if ([System.IO.Directory]::Exists($stageDir)) { Remove-Item -LiteralPath $stageDir -Recurse -Force }
                    [System.IO.Directory]::CreateDirectory($stageDir) | Out-Null
                    $backupDir = Join-Path $stageDir "backup"
                    [System.IO.Directory]::CreateDirectory($backupDir) | Out-Null
                    $appliedBackups = New-Object 'System.Collections.Generic.List[object]'
                    $commitFileSafe = {
                        param([string]$DstFile, [byte[]]$NewBytes)
                        $existed = [System.IO.File]::Exists($DstFile)
                        $bkPath = ""
                        if ($existed) {
                            $bkPath = Join-Path $backupDir ("bk_" + $appliedBackups.Count + ".bin")
                            [System.IO.File]::Copy($DstFile, $bkPath, $true)
                        }
                        $dstParent = Split-Path -Parent $DstFile
                        if ($dstParent -and -not [System.IO.Directory]::Exists($dstParent)) {
                            [System.IO.Directory]::CreateDirectory($dstParent) | Out-Null
                        }
                        Write-BytesAtomic -TargetPath $DstFile -Bytes $NewBytes
                        $null = $appliedBackups.Add(@{ dst = $DstFile; existed = $existed; backup = $bkPath })
                    }
                    $updatedRels = @()
                    $updateMode = "incremental"
                    try {
                    if ($mustFullZip) {
                        $zipUrl = [string]$remoteMeta.zipUrl
                        if (-not $zipUrl) {
                            throw "该版本需要重新下载完整整合包，请前往 GitHub Releases 获取。"
                        }
                        if ($zipUrl -notmatch '^https://(github\.com/dev-null-sec/bg3-save-workbench/releases/download/|cnb\.cool/dev-null-sec/bg3-save-workbench/-/releases/download/)') {
                            throw "拒绝从非信任更新源下载完整更新包：$zipUrl"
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
                                $zipBytes = Invoke-HttpDownloadBytes -Url $zCand -TimeoutMs 90000 -MaxBytes 268435456 -OnProgress {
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
                        $expectedZipSha = if ($remoteMeta.PSObject.Properties["zipSha256"]) { ([string]$remoteMeta.zipSha256).Trim().ToLowerInvariant() } else { "" }
                        if ($expectedZipSha -and (Get-BytesSha256Hex -Bytes $zipBytes) -ne $expectedZipSha) {
                            throw "完整更新包整包校验失败（SHA-256 不匹配）"
                        }
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 85; stage = "verifying"; file = $zipName; loadedBytes = $zipBytes.Length; totalBytes = $zipBytes.Length })
                        [System.IO.File]::WriteAllBytes($zipPath, $zipBytes)
                        Expand-ZipArchiveSafe -ZipPath $zipPath -DestDir $extractDir
                        $pkgRoot = $extractDir
                        if (-not [System.IO.File]::Exists((Join-Path $pkgRoot "version.json"))) {
                            $subDir = Get-ChildItem -LiteralPath $extractDir -Directory | Where-Object { [System.IO.File]::Exists((Join-Path $_.FullName "version.json")) } | Select-Object -First 1
                            if ($subDir) { $pkgRoot = $subDir.FullName }
                        }
                        $zipVerPath = Join-Path $pkgRoot "version.json"
                        if (-not [System.IO.File]::Exists($zipVerPath) -or -not [System.IO.File]::Exists((Join-Path $pkgRoot "index.html"))) {
                            throw "更新包校验失败：缺少核心文件 (version.json / index.html)"
                        }
                        $zipMeta = ([System.IO.File]::ReadAllText($zipVerPath, $Utf8NoBom)) | ConvertFrom-Json
                        if ([string]$zipMeta.version -ne [string]$remoteMeta.version) {
                            throw "更新包版本校验失败（包内为 $($zipMeta.version)，清单为 $($remoteMeta.version)）"
                        }
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 90; stage = "verifying"; file = "SHA-256"; loadedBytes = $zipBytes.Length; totalBytes = $zipBytes.Length })
                        $manifestRelSet = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
                        if ($remoteMeta.files) {
                            foreach ($f in $remoteMeta.files) {
                                $rel = ([string]$f.path -replace '\\', '/').Trim()
                                if (-not (Test-AllowedUpdateRelPath $rel)) { continue }
                                $null = $manifestRelSet.Add($rel)
                                $pkgFile = Join-Path $pkgRoot ($rel -replace '/', '\')
                                if (-not [System.IO.File]::Exists($pkgFile)) {
                                    throw "更新包完整性校验失败：缺少 $rel"
                                }
                                if ((Get-FileSha256Hex $pkgFile) -ne ([string]$f.sha256).ToLowerInvariant()) {
                                    throw "更新包文件校验失败（SHA-256 不匹配）：$rel"
                                }
                            }
                        }
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 95; stage = "applying"; file = $zipName; loadedBytes = $zipBytes.Length; totalBytes = $zipBytes.Length })
                        $srcFiles = Get-ChildItem -LiteralPath $pkgRoot -Recurse -File
                        foreach ($sf in $srcFiles) {
                            $rel = $sf.FullName.Substring($pkgRoot.Length).TrimStart('\', '/') -replace '\\', '/'
                            $dstFile = Resolve-SafeRootUpdatePath $rel
                            if (-not $dstFile) { continue }
                            if ($rel -eq "version.json" -or $rel -eq "data/version.js") { continue }
                            $srcHash = Get-FileSha256Hex $sf.FullName
                            $dstHash = Get-FileSha256Hex $dstFile
                            if ($srcHash -eq $dstHash) { continue }
                            # Reject unverified new/modified executable/script payloads absent from remote manifest unless whole-zip SHA-256 was verified
                            if (-not $expectedZipSha -and -not $manifestRelSet.Contains($rel) -and $rel -match '\.(exe|ps1|psm1|psd1|bat|cmd|vbs|vbe|js|jse|mjs|wsf|hta|scr|com|pif)$') {
                                throw "拒绝安装未在版本清单中校验的可执行/脚本文件：$rel"
                            }
                            & $commitFileSafe $dstFile ([System.IO.File]::ReadAllBytes($sf.FullName))
                            $updatedRels += $rel
                        }
                    } else {
                        if ($repairMode) {
                            $updateMode = "repair"
                            & $emitEvent ([ordered]@{ type = "progress"; percent = 8; stage = "verifying"; file = "local files"; fileIndex = 0; fileTotal = $checkedCount; loadedBytes = 0; totalBytes = 0 })
                        }
                        $todoFiles = @()
                        [int64]$totalBytes = 0
                        foreach ($f in $remoteMeta.files) {
                            $rel = [string]$f.path
                            $dstFile = Resolve-SafeRootUpdatePath $rel
                            if (-not $dstFile) { continue }
                            $expectedHash = ([string]$f.sha256).ToLowerInvariant()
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
                            if (-not [System.IO.Directory]::Exists($stageParent)) { [System.IO.Directory]::CreateDirectory($stageParent) | Out-Null }
                            [System.IO.File]::WriteAllBytes($stageFile, $dlBytes)
                            $actualHash = Get-FileSha256Hex $stageFile
                            if ($actualHash -ne $tf.expectedHash) {
                                throw "文件校验失败（SHA-256 不匹配）：$rel"
                            }
                            $staged += @{ rel = $rel; src = $stageFile; dst = $tf.dstFile }
                        }
                        & $emitEvent ([ordered]@{ type = "progress"; percent = 95; stage = "applying"; file = "files"; fileIndex = $fileTotal; fileTotal = $fileTotal; loadedBytes = $totalBytes; totalBytes = $totalBytes })
                        # All downloads passed SHA-256 verification -> commit with rollback guard
                        foreach ($st in $staged) {
                            & $commitFileSafe $st.dst ([System.IO.File]::ReadAllBytes($st.src))
                            $updatedRels += $st.rel
                        }
                    }
                    # Write updated version.json and data/version.js last (participate in rollback guard; skip if repair found zero diffs and manifest matches)
                    $remoteBytesUtf8 = $Utf8NoBom.GetBytes($remoteText)
                    $verPath = Join-Path $RootDir "version.json"
                    $needWriteManifest = (-not $repairMode) -or ($updatedRels.Count -gt 0) -or ((Get-FileSha256Hex $verPath) -ne (Get-BytesSha256Hex -Bytes $remoteBytesUtf8))
                    if ($needWriteManifest) {
                        & $commitFileSafe $verPath $remoteBytesUtf8
                        $vJs = "window.__BG3_VERSION__ = " + (ConvertTo-Json -InputObject $remoteMeta -Depth 10 -Compress) + ";"
                        & $commitFileSafe (Join-Path $RootDir "data\version.js") ($Utf8NoBom.GetBytes($vJs))
                    }
                    } catch {
                        # Roll back partially applied files in reverse order to prevent half-updated broken install
                        for ($ri = $appliedBackups.Count - 1; $ri -ge 0; $ri--) {
                            $rec = $appliedBackups[$ri]
                            try {
                                if ($rec.existed -and $rec.backup -and [System.IO.File]::Exists($rec.backup)) {
                                    Write-BytesAtomic -TargetPath $rec.dst -Bytes ([System.IO.File]::ReadAllBytes($rec.backup))
                                } elseif (-not $rec.existed -and [System.IO.File]::Exists($rec.dst)) {
                                    Remove-Item -LiteralPath $rec.dst -Force -ErrorAction SilentlyContinue
                                }
                            } catch {}
                        }
                        throw
                    }
                    $batUpdated = [bool]($updatedRels | Where-Object { $_ -match '\.bat$' })
                    $needsRestart = ($updateMode -eq "zip") -or $batUpdated -or ($updatedRels -contains "bin/server.ps1") -or ($updatedRels -contains "bin/parse_save.ps1") -or [bool]($updatedRels | Where-Object { $_ -match '^bin/.*\.(dll|exe|ps1)$' })
                    $canAutoRestart = $needsRestart -and (-not $batUpdated) -and ($env:BG3_MANAGED_BY_BAT -eq '1')
                    if ($canAutoRestart) { $Script:RestartRequested = $true }
                    $donePayload = [ordered]@{
                        type = "done"
                        ok = $true
                        repairMode = $repairMode
                        checkedCount = $checkedCount
                        updatedVersion = [string]$remoteMeta.version
                        updatedCount = $updatedRels.Count
                        updatedFiles = $updatedRels
                        updateMode = $updateMode
                        needsRestart = $needsRestart
                        autoRestarting = $canAutoRestart
                    }
                    if ($streamMode) {
                        & $emitEvent $donePayload
                        if (-not $streamState.broken) {
                            try { $outStream.Close() } catch {}
                        }
                    } else {
                        Send-Json -Ctx $ctx -Obj $donePayload
                    }
                } catch {
                    $errMsg = $_.Exception.Message
                    if (-not $errMsg) { $errMsg = "更新失败，请查看控制台日志" }
                    if ($streamMode) {
                        try {
                            & $emitEvent ([ordered]@{ type = "error"; ok = $false; error = $errMsg })
                            if (-not $streamState.broken) { $outStream.Close() }
                        } catch {
                            try { $ctx.Response.Abort() } catch {}
                        }
                    } else {
                        throw
                    }
                } finally {
                    if (Test-Path -LiteralPath $stageDir) { Remove-Item -LiteralPath $stageDir -Recurse -Force -ErrorAction SilentlyContinue }
                    if ($null -ne $updateLockStream) {
                        try { $updateLockStream.Dispose() } catch {}
                    }
                }
            }
            else {
                Send-Response -Ctx $ctx -StatusCode 404 -ContentType "text/plain" -Bytes ($Utf8NoBom.GetBytes("404 Not Found"))
            }
        } catch {
            Write-Host "Request error: $_" -ForegroundColor Red
            try {
                $safeErr = if ($_.Exception -and $_.Exception.Message) { [string]$_.Exception.Message } else { "Internal server error" }
                Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $false; error = $safeErr }) -Code 500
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
