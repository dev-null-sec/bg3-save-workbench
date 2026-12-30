param(
    [string]$SavePath,
    [switch]$ListSaves,
    [switch]$GenerateSnapshot,
    [switch]$Force
)

$ErrorActionPreference = 'Stop'
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$BinDir = if ($MyInvocation.MyCommand.Path) { Split-Path -Parent $MyInvocation.MyCommand.Path } else { $PSScriptRoot }
if (-not $BinDir) { $BinDir = Join-Path (Get-Location).Path "bin" }
$RootDir = Split-Path -Parent $BinDir
$DataDir = Join-Path $RootDir "data"
$CacheDir = Join-Path $RootDir "cache"
$SaveToolDll = Join-Path $BinDir "Bg3SaveTool.dll"
$SaveToolExe = Join-Path $BinDir "Bg3SaveTool.exe"
$DefaultSaveRoot = if ($env:BG3_SAVE_DIR) {
    $env:BG3_SAVE_DIR
} elseif ($env:LOCALAPPDATA) {
    Join-Path $env:LOCALAPPDATA "Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story"
} else {
    ""
}

function Get-SaveSearchRoots {
    param([string]$SaveRoot)
    $roots = @()
    if ($SaveRoot -and (Test-Path -LiteralPath $SaveRoot -PathType Container)) {
        $roots += $SaveRoot
    }
    if ((-not $env:BG3_SAVE_DIR) -and $env:LOCALAPPDATA -and (-not $PSBoundParameters.ContainsKey('SaveRoot') -or $SaveRoot -eq $DefaultSaveRoot)) {
        $profilesDir = Join-Path $env:LOCALAPPDATA "Larian Studios\Baldur's Gate 3\PlayerProfiles"
        if (Test-Path -LiteralPath $profilesDir -PathType Container) {
            Get-ChildItem -LiteralPath $profilesDir -Directory | ForEach-Object {
                $storyDir = Join-Path $_.FullName "Savegames\Story"
                if ((Test-Path -LiteralPath $storyDir -PathType Container) -and ($roots -notcontains $storyDir)) {
                    $roots += $storyDir
                }
            }
        }
    }
    return ,@($roots)
}

function Get-SavesList {
    param([string]$SaveRoot = $DefaultSaveRoot)
    $roots = Get-SaveSearchRoots -SaveRoot $SaveRoot
    if ($roots.Count -eq 0) { return ,@() }
    $items = @()
    foreach ($root in $roots) {
        Get-ChildItem -LiteralPath $root -Directory | ForEach-Object {
            $dir = $_
            $lsv = Get-ChildItem -LiteralPath $dir.FullName -Filter "*.lsv" -File | Select-Object -First 1
            if ($lsv) {
                $saveType = "手动/自动"
                if ($dir.Name -match "QuickSave") { $saveType = "快速存档" }
                elseif ($dir.Name -match "AutoSave") { $saveType = "自动存档" }
                elseif ($dir.Name -match "Honour") { $saveType = "荣誉存档" }
                $items += [pscustomobject]@{
                    id = $dir.Name
                    name = $lsv.BaseName
                    path = $lsv.FullName
                    size = [int64]$lsv.Length
                    mtime = $lsv.LastWriteTime.ToString("yyyy-MM-dd HH:mm:ss")
                    mtimeUtcTicks = [int64]$lsv.LastWriteTimeUtc.Ticks
                    fingerprint = "$($lsv.FullName)|$($lsv.Length)|$($lsv.LastWriteTimeUtc.Ticks)"
                    type = $saveType
                }
            }
        }
    }
    $sorted = @($items | Sort-Object -Property mtimeUtcTicks -Descending)
    return ,@($sorted)
}

function Get-CacheKey {
    param([System.IO.FileInfo]$fi)
    $sha = [System.Security.Cryptography.SHA256]::Create()
    $raw = "$($fi.FullName)|$($fi.Length)|$($fi.LastWriteTimeUtc.Ticks)"
    $bytes = $sha.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($raw))
    $sha.Dispose()
    return ([BitConverter]::ToString($bytes) -replace '-', '').Substring(0, 16)
}

function Invoke-PruneSaveCache {
    param(
        [int]$MaxEntries = 60,
        [int64]$MaxTotalBytes = 209715200,
        [string]$KeepKey = "",
        [string]$TargetCacheDir = $CacheDir
    )
    if (-not $TargetCacheDir -or -not (Test-Path -LiteralPath $TargetCacheDir -PathType Container)) { return 0 }
    $entries = @()
    try {
        Get-ChildItem -LiteralPath $TargetCacheDir -Directory -ErrorAction SilentlyContinue | ForEach-Object {
            $d = $_
            if ($d.Name -notmatch '^[0-9A-Fa-f]{16}$') { return }
            $pJson = Join-Path $d.FullName "parsed.json"
            $sortUtc = if (Test-Path -LiteralPath $pJson -PathType Leaf) {
                (Get-Item -LiteralPath $pJson).LastWriteTimeUtc
            } else {
                $d.LastWriteTimeUtc
            }
            [int64]$sz = 0
            Get-ChildItem -LiteralPath $d.FullName -File -Recurse -ErrorAction SilentlyContinue | ForEach-Object {
                $sz += [int64]$_.Length
            }
            $entries += [pscustomobject]@{
                Name      = $d.Name
                FullName  = $d.FullName
                SortTicks = [int64]$sortUtc.Ticks
                Bytes     = $sz
            }
        }
    } catch { return 0 }
    if ($entries.Count -eq 0) { return 0 }
    $sorted = @($entries | Sort-Object -Property SortTicks -Descending)
    $keptCount = 0
    [int64]$keptBytes = 0
    $others = @()
    foreach ($ent in $sorted) {
        if ($KeepKey -and [string]::Equals($ent.Name, $KeepKey, [System.StringComparison]::OrdinalIgnoreCase)) {
            $keptCount++
            $keptBytes += $ent.Bytes
        } else {
            $others += $ent
        }
    }
    $removed = 0
    foreach ($ent in $others) {
        if (($keptCount -ge $MaxEntries) -or (($keptBytes + $ent.Bytes) -gt $MaxTotalBytes -and $keptCount -ge 1)) {
            try {
                Remove-Item -LiteralPath $ent.FullName -Recurse -Force -ErrorAction Stop
                $removed++
            } catch {}
        } else {
            $keptCount++
            $keptBytes += $ent.Bytes
        }
    }
    return $removed
}

function Parse-SingleSave {
    param([string]$LsvFile, [switch]$ForceParse)
    if (-not (Test-Path -LiteralPath $LsvFile -PathType Leaf)) { throw "Save file not found: $LsvFile" }
    $fi = Get-Item -LiteralPath $LsvFile
    $key = Get-CacheKey $fi
    $workDir = Join-Path $CacheDir $key
    $parsedJsonPath = Join-Path $workDir "parsed.json"

    if ((-not $ForceParse) -and (Test-Path -LiteralPath $parsedJsonPath -PathType Leaf)) {
        try {
            $cachedObj = [System.IO.File]::ReadAllText($parsedJsonPath, $Utf8NoBom) | ConvertFrom-Json
            if ($cachedObj -and $cachedObj.PSObject.Properties["schemaVersion"] -and [int]$cachedObj.schemaVersion -ge 31) {
                return $cachedObj
            }
        } catch {}
    }

    if (-not [System.IO.Directory]::Exists($workDir)) { [System.IO.Directory]::CreateDirectory($workDir) | Out-Null }
    $toolOut = @()
    $toolExit = 0
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try {
        if (Test-Path -LiteralPath $SaveToolExe -PathType Leaf) {
            $toolOut = & $SaveToolExe parse $LsvFile $workDir $DataDir $key 2>&1
            $toolExit = $LASTEXITCODE
        } else {
            $dotnetBin = $null
            $cmdDotnet = Get-Command dotnet -ErrorAction SilentlyContinue
            if ($cmdDotnet) {
                $dotnetBin = $cmdDotnet.Source
            } else {
                $fallbackDotnet = Join-Path $env:ProgramFiles "dotnet\dotnet.exe"
                if (Test-Path -LiteralPath $fallbackDotnet -PathType Leaf) { $dotnetBin = $fallbackDotnet }
            }
            if (-not $dotnetBin) {
                throw "未检测到 .NET 8 运行时（未找到 dotnet 命令），请直达下载微软官方安装包 https://aka.ms/dotnet/8.0/dotnet-runtime-win-x64.exe （或执行 winget install Microsoft.DotNet.Runtime.8），安装完成后关闭黑框并重新启动工作台。"
            }
            $toolOut = & $dotnetBin exec --roll-forward LatestMajor $SaveToolDll parse $LsvFile $workDir $DataDir $key 2>&1
            $toolExit = $LASTEXITCODE
        }
    } finally {
        $ErrorActionPreference = $prevEap
    }
    if ($toolExit -ne 0) {
        $toolText = ($toolOut | ForEach-Object { [string]$_ }) -join "`n"
        if ($toolExit -eq -2147450730 -or $toolExit -eq -2147450750 -or $toolText -match 'You must install or update \.NET|FrameworkMissingFailure|was not found') {
            throw "缺少 .NET 8 运行时 (错误码 $toolExit / 0x80008096)，请直达下载微软官方安装包 https://aka.ms/dotnet/8.0/dotnet-runtime-win-x64.exe （或执行 winget install Microsoft.DotNet.Runtime.8；已安装的话请关闭旧窗口后重新运行 启动存档工作台.bat）。"
        }
        $detailTail = if ($toolText) { " — $toolText" } else { "" }
        throw "Bg3SaveTool 解析失败 (exit code $toolExit)$detailTail"
    }

    try { $null = Invoke-PruneSaveCache -KeepKey $key } catch {}
    return ([System.IO.File]::ReadAllText($parsedJsonPath, $Utf8NoBom) | ConvertFrom-Json)
}

if ($MyInvocation.InvocationName -ne '.') {
    if ($ListSaves) {
        $list = Get-SavesList
        Write-Output (ConvertTo-Json -InputObject @($list) -Depth 4)
        exit 0
    }

    if ($GenerateSnapshot) {
        $list = Get-SavesList
        if ($list.Count -eq 0) { throw "No saves found in $DefaultSaveRoot" }
        $latest = Parse-SingleSave -LsvFile $list[0].path -ForceParse:$Force
        $thumbFile = Join-Path (Join-Path $CacheDir $latest.cacheKey) "thumb.webp"
        $thumbB64 = ""
        if (Test-Path -LiteralPath $thumbFile -PathType Leaf) {
            $thumbB64 = "data:image/webp;base64," + [Convert]::ToBase64String([System.IO.File]::ReadAllBytes($thumbFile))
        }
        $snapObj = [ordered]@{
            generatedAt = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
            saves = $list
            current = $latest
            thumbDataUrl = $thumbB64
        }
        $js = "window.__BG3_SNAPSHOT__ = " + ($snapObj | ConvertTo-Json -Depth 32 -Compress) + ";"
        $snapPath = Join-Path $DataDir "snapshot.js"
        $snapTmp = "$snapPath.tmp.$([Guid]::NewGuid().ToString('N').Substring(0, 8))"
        try {
            [System.IO.File]::WriteAllText($snapTmp, $js, $Utf8NoBom)
            Move-Item -LiteralPath $snapTmp -Destination $snapPath -Force
        } finally {
            if ([System.IO.File]::Exists($snapTmp)) { Remove-Item -LiteralPath $snapTmp -Force -ErrorAction SilentlyContinue }
        }
        $catPath = Join-Path $DataDir "item_catalog.json"
        if (Test-Path -LiteralPath $catPath -PathType Leaf) {
            $catRaw = [System.IO.File]::ReadAllText($catPath, $Utf8NoBom)
            $catJsPath = Join-Path $DataDir "catalog.js"
            $catTmp = "$catJsPath.tmp.$([Guid]::NewGuid().ToString('N').Substring(0, 8))"
            try {
                [System.IO.File]::WriteAllText($catTmp, "window.__BG3_CATALOG__ = $catRaw;", $Utf8NoBom)
                Move-Item -LiteralPath $catTmp -Destination $catJsPath -Force
            } finally {
                if ([System.IO.File]::Exists($catTmp)) { Remove-Item -LiteralPath $catTmp -Force -ErrorAction SilentlyContinue }
            }
        }
        Write-Output "Snapshot written for: $($latest.saveName) (Party=$($latest.party.Count), Quests=$($latest.questStats.total), OwnedNotable=$($latest.ownedItems.Count))"
        exit 0
    }

    if ($SavePath) {
        $res = Parse-SingleSave -LsvFile $SavePath -ForceParse:$Force
        Write-Output ($res | ConvertTo-Json -Depth 10)
    }
}
