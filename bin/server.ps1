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
Write-Host " BG3 荣誉模式 Web 可视化存档工作台 已启动" -ForegroundColor Green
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
            elseif ($path -eq "/api/saves") {
                $saves = Get-SavesList
                Send-Json -Ctx $ctx -Obj ([ordered]@{ ok = $true; saves = $saves })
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
                $parsed = Parse-SingleSave -LsvFile $lsv -ForceParse:$forceFlag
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
                        $progressed += [ordered]@{ id = $q.id; title = $q.title; type = "new_quest"; step = $q.currentStep; desc = $q.currentDesc }
                    } elseif ($prev.currentStep -ne $q.currentStep -or $prev.steps.Count -ne $q.steps.Count) {
                        $progressed += [ordered]@{ id = $q.id; title = $q.title; type = "updated"; prevStep = $prev.currentStep; step = $q.currentStep; desc = $q.currentDesc }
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
                    aName = $a.saveName; aTime = $a.saveTime
                    bName = $b.saveName; bTime = $b.saveTime
                    newCompletedQuests = $newCompleted
                    progressedQuests = $progressed
                    newItems = $newItems
                    newWaypoints = $newWaypoints
                })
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
