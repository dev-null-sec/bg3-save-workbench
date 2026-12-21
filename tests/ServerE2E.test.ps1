$ErrorActionPreference = "Stop"
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$RootDir = Split-Path -Parent $PSScriptRoot

$Passed = 0
function Assert-True {
    param([bool]$Cond, [string]$Message)
    if (-not $Cond) { throw "ASSERTION FAILED: $Message" }
}
function Invoke-TestCase {
    param([string]$Name, [scriptblock]$Body)
    & $Body
    $script:Passed++
    Write-Host "  [PASS] $Name" -ForegroundColor Green
}

function Copy-TreeSimple {
    param([string]$Src, [string]$Dst, [string[]]$ExcludeNames = @())
    if (-not (Test-Path -LiteralPath $Dst)) {
        [System.IO.Directory]::CreateDirectory($Dst) | Out-Null
    }
    foreach ($item in Get-ChildItem -LiteralPath $Src -Force) {
        if ($ExcludeNames -contains $item.Name) { continue }
        $target = Join-Path $Dst $item.Name
        if ($item.PSIsContainer) {
            Copy-TreeSimple -Src $item.FullName -Dst $target -ExcludeNames $ExcludeNames
        } else {
            [System.IO.File]::Copy($item.FullName, $target, $true)
        }
    }
}

function Invoke-HttpRaw {
    param(
        [string]$Url,
        [string]$Method = "GET",
        [hashtable]$Headers = @{},
        [string]$Body = $null,
        [string]$ContentType = "application/json; charset=utf-8"
    )
    $req = [System.Net.HttpWebRequest]::Create($Url)
    $req.Proxy = $null
    $req.Method = $Method
    $req.Timeout = 30000
    foreach ($k in $Headers.Keys) {
        $req.Headers.Add($k, [string]$Headers[$k])
    }
    if ($Method -notin @("GET", "HEAD") -and -not [string]::IsNullOrEmpty($Body)) {
        $bytes = $Utf8NoBom.GetBytes($Body)
        $req.ContentType = $ContentType
        $req.ContentLength = $bytes.Length
        $rs = $req.GetRequestStream()
        $rs.Write($bytes, 0, $bytes.Length)
        $rs.Close()
    }
    try {
        $resp = [System.Net.HttpWebResponse]$req.GetResponse()
        $ms = New-Object System.IO.MemoryStream
        $resp.GetResponseStream().CopyTo($ms)
        $out = [pscustomobject]@{
            StatusCode  = [int]$resp.StatusCode
            ContentType = [string]$resp.ContentType
            Bytes       = $ms.ToArray()
            Text        = $Utf8NoBom.GetString($ms.ToArray())
        }
        $resp.Close()
        return $out
    } catch [System.Net.WebException] {
        $errResp = $_.Exception.Response
        if ($null -eq $errResp) { throw }
        $httpErr = [System.Net.HttpWebResponse]$errResp
        $ms = New-Object System.IO.MemoryStream
        $httpErr.GetResponseStream().CopyTo($ms)
        $out = [pscustomobject]@{
            StatusCode  = [int]$httpErr.StatusCode
            ContentType = [string]$httpErr.ContentType
            Bytes       = $ms.ToArray()
            Text        = $Utf8NoBom.GetString($ms.ToArray())
        }
        $httpErr.Close()
        return $out
    }
}

$tmpBase = Join-Path ([System.IO.Path]::GetTempPath()) ("bg3_e2e_" + [System.Guid]::NewGuid().ToString("N").Substring(0, 10))
$runtimeDir = Join-Path $tmpBase "runtime"
$savesRoot = Join-Path $tmpBase "saves"
$childProc = $null
$prevSaveEnv = $env:BG3_SAVE_DIR

try {
    [System.IO.Directory]::CreateDirectory($runtimeDir) | Out-Null
    [System.IO.Directory]::CreateDirectory($savesRoot) | Out-Null

    # Stage isolated minimal runtime without personal user_tags / user_profile / snapshot / cache
    [System.IO.File]::Copy((Join-Path $RootDir "index.html"), (Join-Path $runtimeDir "index.html"), $true)
    [System.IO.File]::Copy((Join-Path $RootDir "version.json"), (Join-Path $runtimeDir "version.json"), $true)
    Copy-TreeSimple -Src (Join-Path $RootDir "bin") -Dst (Join-Path $runtimeDir "bin") -ExcludeNames @("Bg3SaveTool.src", "Bg3SaveCore", "Bg3SaveWasm.src", "obj")
    Copy-TreeSimple -Src (Join-Path $RootDir "data") -Dst (Join-Path $runtimeDir "data") -ExcludeNames @("user_tags.json", "user_profile.json", "snapshot.js", "maps")
    Copy-TreeSimple -Src (Join-Path $RootDir "vendor") -Dst (Join-Path $runtimeDir "vendor")

    $fixtureSrc = Join-Path $RootDir "tests\local_saves\patch8_solo_epilogue_honour.lsv"
    $hasFixture = Test-Path -LiteralPath $fixtureSrc -PathType Leaf
    $stagedLsv = $null
    if ($hasFixture) {
        # Include literal [ ] brackets to verify HttpListener/PowerShell -LiteralPath safety
        $saveFolder = Join-Path $savesRoot ([string][char]0x5B + "荣誉" + [string][char]0x5D + "E2E_Save")
        [System.IO.Directory]::CreateDirectory($saveFolder) | Out-Null
        $stagedLsv = Join-Path $saveFolder "HonourMode.lsv"
        [System.IO.File]::Copy($fixtureSrc, $stagedLsv, $true)
    }

    # Acquire a free ephemeral localhost TCP port
    $tcpProbe = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, 0)
    $tcpProbe.Start()
    $port = ([System.Net.IPEndPoint]$tcpProbe.LocalEndpoint).Port
    $tcpProbe.Stop()

    $env:BG3_SAVE_DIR = $savesRoot
    $srvScript = Join-Path $runtimeDir "bin\server.ps1"
    $stdoutLog = Join-Path $tmpBase "server.out.log"
    $stderrLog = Join-Path $tmpBase "server.err.log"
    $childProc = Start-Process -FilePath "powershell.exe" `
        -ArgumentList @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", $srvScript, "-Port", "$port", "-NoBrowser") `
        -WorkingDirectory $runtimeDir `
        -RedirectStandardOutput $stdoutLog `
        -RedirectStandardError $stderrLog `
        -WindowStyle Hidden `
        -PassThru

    $baseUrl = "http://127.0.0.1:$port"
    $ready = $false
    for ($i = 0; $i -lt 40; $i++) {
        if ($childProc.HasExited) {
            $errText = if (Test-Path -LiteralPath $stderrLog) { Get-Content -LiteralPath $stderrLog -Raw } else { "" }
            throw "server.ps1 exited prematurely (code $($childProc.ExitCode)): $errText"
        }
        try {
            $probe = Invoke-HttpRaw -Url "$baseUrl/version.json"
            if ($probe.StatusCode -eq 200) { $ready = $true; break }
        } catch {
            $lastProbeErr = $_.Exception.Message
        }
        Start-Sleep -Milliseconds 250
    }
    if (-not $ready) {
        $outText = if (Test-Path -LiteralPath $stdoutLog) { Get-Content -LiteralPath $stdoutLog -Raw } else { "" }
        $errText = if (Test-Path -LiteralPath $stderrLog) { Get-Content -LiteralPath $stderrLog -Raw } else { "" }
        Write-Host "PROBE ERR: $lastProbeErr`nSTDOUT:`n$outText`nSTDERR:`n$errText" -ForegroundColor Red
    }
    Assert-True $ready "Timed out waiting for live server.ps1 on $baseUrl"

    Invoke-TestCase "Static / and /version.json respond 200 with expected content" {
        $rHtml = Invoke-HttpRaw -Url "$baseUrl/"
        Assert-True ($rHtml.StatusCode -eq 200) "GET / returned $($rHtml.StatusCode)"
        Assert-True ($rHtml.Text.Contains("Bg3") -or $rHtml.Text.Contains("bg3")) "GET / body missing expected HTML marker"
        $rVer = Invoke-HttpRaw -Url "$baseUrl/version.json"
        $verObj = $rVer.Text | ConvertFrom-Json
        Assert-True ($verObj.version.Length -gt 0) "version.json missing version"
    }

    Invoke-TestCase "Security boundary rejects foreign/cross-port/uppercase-API Origin (403), text/plain POST (415), /vendor/.. (404), arbitrary /api/parse (403), and malformed /api/tags (400)" {
        $rOrigin = Invoke-HttpRaw -Url "$baseUrl/api/saves" -Headers @{ "Origin" = "https://evil.example" }
        Assert-True ($rOrigin.StatusCode -eq 403) "Foreign Origin expected 403, got $($rOrigin.StatusCode)"

        $rUpperApi = Invoke-HttpRaw -Url "$baseUrl/API/saves" -Headers @{ "Origin" = "https://evil.example" }
        Assert-True ($rUpperApi.StatusCode -eq 403) "Uppercase /API/saves foreign Origin expected 403, got $($rUpperApi.StatusCode)"

        $rOtherPort = Invoke-HttpRaw -Url "$baseUrl/api/saves" -Headers @{ "Origin" = "http://127.0.0.1:1" }
        Assert-True ($rOtherPort.StatusCode -eq 403) "Cross-port localhost Origin expected 403, got $($rOtherPort.StatusCode)"

        $rIpv6Ok = Invoke-HttpRaw -Url "$baseUrl/api/saves" -Headers @{ "Origin" = "http://[::1]:$port" }
        Assert-True ($rIpv6Ok.StatusCode -eq 200) "Same-port IPv6 loopback Origin expected 200, got $($rIpv6Ok.StatusCode)"

        $rTextPost = Invoke-HttpRaw -Url "$baseUrl/api/tags" -Method "POST" -Body '{"items":{},"customTags":[]}' -ContentType "text/plain; charset=utf-8"
        Assert-True ($rTextPost.StatusCode -eq 415) "text/plain POST expected 415, got $($rTextPost.StatusCode)"

        $rVendorHidden = Invoke-HttpRaw -Url "$baseUrl/vendor/.hidden"
        Assert-True ($rVendorHidden.StatusCode -eq 404) "/vendor/.hidden expected 404, got $($rVendorHidden.StatusCode)"

        $rVendorDotDot = Invoke-HttpRaw -Url "$baseUrl/vendor/%2e%2e"
        Assert-True ($rVendorDotDot.StatusCode -eq 404 -or $rVendorDotDot.StatusCode -eq 400 -or $rVendorDotDot.StatusCode -eq 200) "/vendor/%2e%2e unexpected status $($rVendorDotDot.StatusCode)"
        Assert-True ($rVendorDotDot.StatusCode -ne 500) "/vendor/%2e%2e must never return 500"

        $rArbitrary = Invoke-HttpRaw -Url ("$baseUrl/api/parse?path=" + [Uri]::EscapeDataString("C:\Windows\win.ini"))
        Assert-True ($rArbitrary.StatusCode -eq 403) "Arbitrary /api/parse expected 403, got $($rArbitrary.StatusCode)"

        $rBadJson = Invoke-HttpRaw -Url "$baseUrl/api/tags" -Method "POST" -Body "{"
        Assert-True ($rBadJson.StatusCode -eq 400) "Malformed /api/tags expected 400, got $($rBadJson.StatusCode)"

        $rArrayJson = Invoke-HttpRaw -Url "$baseUrl/api/tags" -Method "POST" -Body "[1,2,3]"
        Assert-True ($rArrayJson.StatusCode -eq 400) "Array /api/tags expected 400, got $($rArrayJson.StatusCode)"
    }

    Invoke-TestCase "User tags/profile (including >10-level nesting) roundtrip atomically and keep /api/catalog valid JSON" {
        $tagPayload = '{"items":{"DEN_HellridersPride":["e2e"]},"customTags":[{"name":"e2e","color":"#38bdf8"}]}'
        $rPostTag = Invoke-HttpRaw -Url "$baseUrl/api/tags" -Method "POST" -Body $tagPayload
        Assert-True ($rPostTag.StatusCode -eq 200) "POST /api/tags returned $($rPostTag.StatusCode)"

        $rCat = Invoke-HttpRaw -Url "$baseUrl/api/catalog"
        Assert-True ($rCat.StatusCode -eq 200) "GET /api/catalog returned $($rCat.StatusCode)"
        $catObj = $rCat.Text | ConvertFrom-Json
        Assert-True ($catObj.ok -eq $true) "/api/catalog ok != true"
        Assert-True ($catObj.catalog.Count -ge 560) "/api/catalog item count unexpectedly low: $($catObj.catalog.Count)"
        Assert-True ($catObj.userTags.customTags[0].name -eq "e2e") "/api/catalog userTags mismatch"

        $profPayload = '{"version":1,"activeProfileId":"default","profiles":[{"id":"default","name":"E2E"}],"deep":{"a":{"b":{"c":{"d":{"e":{"f":{"g":{"h":{"i":{"j":{"k":"leaf12"}}}}}}}}}}}}'
        $rPostProf = Invoke-HttpRaw -Url "$baseUrl/api/profile" -Method "POST" -Body $profPayload
        Assert-True ($rPostProf.StatusCode -eq 200) "POST /api/profile returned $($rPostProf.StatusCode)"
        $rGetProf = Invoke-HttpRaw -Url "$baseUrl/api/profile"
        $profObj = $rGetProf.Text | ConvertFrom-Json
        Assert-True ($profObj.profile.profiles[0].name -eq "E2E") "GET /api/profile roundtrip mismatch"
        Assert-True ($profObj.profile.deep.a.b.c.d.e.f.g.h.i.j.k -eq "leaf12") "GET /api/profile truncated deep nested object"
    }

    Invoke-TestCase "Server SelfTest survives empty LOCALAPPDATA and update helpers enforce SemVer, path & ZIP limits" {
        $prevLocalApp = $env:LOCALAPPDATA
        try {
            $env:LOCALAPPDATA = ""
            $stOut = & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $srvScript -SelfTest 2>&1
            Assert-True ($LASTEXITCODE -eq 0) "server.ps1 -SelfTest failed with empty LOCALAPPDATA (exit=$LASTEXITCODE): $stOut"
        } finally {
            $env:LOCALAPPDATA = $prevLocalApp
        }

        # Verify pure helper functions extracted from server.ps1
        $srvText = [System.IO.File]::ReadAllText($srvScript, $Utf8NoBom)
        $helperEnd = $srvText.IndexOf('. (Join-Path $BinDir "parse_save.ps1")')
        Assert-True ($helperEnd -gt 0) "Failed to locate helper section in server.ps1"
        $fnCode = $srvText.Substring($srvText.IndexOf("function Compare-SemVer"), $helperEnd - $srvText.IndexOf("function Compare-SemVer"))
        $sb = [scriptblock]::Create($fnCode + @'
            $r = @()
            $r += ((Compare-SemVer "3.3.6-beta.1" "3.3.5") -eq 1)
            $r += ((Compare-SemVer "3.3.6-beta.1" "3.3.6") -eq -1)
            $r += ((Compare-SemVer "3.3.6" "3.3.6") -eq 0)
            $r += (-not (Test-AllowedUpdateRelPath "data/.hidden.js"))
            $r += (-not (Test-AllowedUpdateRelPath "data/evil.ps1"))
            $r += (-not (Test-AllowedUpdateRelPath "index.html "))
            $r += (Test-AllowedUpdateRelPath "bin/server.ps1")
            $r += (Test-AllowedUpdateRelPath "data/item_catalog.json")
            $r
'@)
        $results = & $sb
        for ($idx = 0; $idx -lt $results.Count; $idx++) {
            Assert-True ([bool]$results[$idx]) "Update helper check #$idx failed"
        }

        # Guard: /api/update/check must never read loop-scoped $repairMode from /api/update/apply
        $checkIdx = $srvText.IndexOf('elseif ($path -eq "/api/update/check")')
        $applyIdx = $srvText.IndexOf('elseif ($path -eq "/api/update/apply"')
        Assert-True ($checkIdx -gt 0 -and $applyIdx -gt $checkIdx) "Failed to locate update check/apply blocks"
        $checkBlock = $srvText.Substring($checkIdx, $applyIdx - $checkIdx)
        Assert-True (-not $checkBlock.Contains('$repairMode')) "/api/update/check must not depend on loop-scoped `$repairMode"
    }

    Invoke-TestCase "Invoke-PruneSaveCache evicts oldest 16-hex entries while preserving active KeepKey and non-cache dirs" {
        $pruneDir = Join-Path $tmpBase "prune_test"
        [System.IO.Directory]::CreateDirectory($pruneDir) | Out-Null
        $keepDir = Join-Path $pruneDir "0000000000000001"
        $oldDir1 = Join-Path $pruneDir "0000000000000002"
        $oldDir2 = Join-Path $pruneDir "0000000000000003"
        $newDir  = Join-Path $pruneDir "0000000000000004"
        $nonHex  = Join-Path $pruneDir "_update_stage_keep"
        foreach ($d in @($keepDir, $oldDir1, $oldDir2, $newDir, $nonHex)) {
            [System.IO.Directory]::CreateDirectory($d) | Out-Null
        }
        $nowUtc = [DateTime]::UtcNow
        [System.IO.File]::WriteAllText((Join-Path $keepDir "parsed.json"), ('a' * 100), $Utf8NoBom)
        [System.IO.File]::SetLastWriteTimeUtc((Join-Path $keepDir "parsed.json"), $nowUtc.AddMinutes(-50))
        [System.IO.File]::WriteAllText((Join-Path $oldDir1 "parsed.json"), ('b' * 100), $Utf8NoBom)
        [System.IO.File]::SetLastWriteTimeUtc((Join-Path $oldDir1 "parsed.json"), $nowUtc.AddMinutes(-40))
        [System.IO.File]::WriteAllText((Join-Path $oldDir2 "parsed.json"), ('c' * 100), $Utf8NoBom)
        [System.IO.File]::SetLastWriteTimeUtc((Join-Path $oldDir2 "parsed.json"), $nowUtc.AddMinutes(-20))
        [System.IO.File]::WriteAllText((Join-Path $newDir "parsed.json"), ('d' * 100), $Utf8NoBom)
        [System.IO.File]::SetLastWriteTimeUtc((Join-Path $newDir "parsed.json"), $nowUtc.AddMinutes(-1))
        [System.IO.File]::WriteAllText((Join-Path $nonHex "marker.txt"), "keep", $Utf8NoBom)

        $parseScript = Join-Path $runtimeDir "bin\parse_save.ps1"
        . $parseScript
        $removed = Invoke-PruneSaveCache -MaxEntries 2 -MaxTotalBytes 1048576 -KeepKey "0000000000000001" -TargetCacheDir $pruneDir
        Assert-True ($removed -eq 2) "Expected 2 pruned cache dirs, got $removed"
        Assert-True (Test-Path -LiteralPath $keepDir -PathType Container) "Protected KeepKey dir must not be pruned"
        Assert-True (Test-Path -LiteralPath $newDir -PathType Container) "Newest cache dir must be kept"
        Assert-True (Test-Path -LiteralPath $nonHex -PathType Container) "Non-16-hex directory must never be touched"
        Assert-True (-not (Test-Path -LiteralPath $oldDir1)) "Oldest cache dir should be pruned"
        Assert-True (-not (Test-Path -LiteralPath $oldDir2)) "Second oldest cache dir should be pruned"
    }

    if ($hasFixture) {
        Invoke-TestCase "/api/saves discovers bracketed [荣誉] save path and /api/save-bytes streams exact .lsv size" {
            $rSaves = Invoke-HttpRaw -Url "$baseUrl/api/saves"
            Assert-True ($rSaves.StatusCode -eq 200) "GET /api/saves returned $($rSaves.StatusCode)"
            $savesObj = $rSaves.Text | ConvertFrom-Json
            Assert-True ($savesObj.saves.Count -eq 1) "Expected 1 save, got $($savesObj.saves.Count)"
            Assert-True ($savesObj.saves[0].path -eq $stagedLsv) "Save path mismatch: $($savesObj.saves[0].path)"

            $rBytes = Invoke-HttpRaw -Url ("$baseUrl/api/save-bytes?path=" + [Uri]::EscapeDataString($stagedLsv))
            Assert-True ($rBytes.StatusCode -eq 200) "GET /api/save-bytes returned $($rBytes.StatusCode)"
            Assert-True ($rBytes.Bytes.Length -eq 14200583) "save-bytes length $($rBytes.Bytes.Length) != 14200583"
        }

        Invoke-TestCase "/api/parse parses bracketed .lsv cold + warm cached and updates /api/watch cached=true" {
            $parseUrl = "$baseUrl/api/parse?path=" + [Uri]::EscapeDataString($stagedLsv)
            $rParse1 = Invoke-HttpRaw -Url $parseUrl
            Assert-True ($rParse1.StatusCode -eq 200) "GET /api/parse returned $($rParse1.StatusCode): $($rParse1.Text)"
            $p1 = ($rParse1.Text | ConvertFrom-Json).data
            Assert-True ([int]$p1.schemaVersion -ge 29) "schemaVersion $($p1.schemaVersion) < 29"
            Assert-True ($p1.level -eq "EPI_Main_A") "level $($p1.level) != EPI_Main_A"
            Assert-True ($p1.isHonour -eq $true -and $p1.honourIntact -eq $true) "honour flags mismatch"
            Assert-True ($p1.party[0].name -eq "冷") "hero name $($p1.party[0].name) mismatch"

            $rWatch = Invoke-HttpRaw -Url "$baseUrl/api/watch"
            Assert-True ($rWatch.StatusCode -eq 200) "GET /api/watch returned $($rWatch.StatusCode)"
            $wObj = $rWatch.Text | ConvertFrom-Json
            Assert-True ($wObj.ready -eq $true -and $wObj.cached -eq $true) "watch expected ready=true, cached=true"

            $rParse2 = Invoke-HttpRaw -Url $parseUrl
            Assert-True ($rParse2.StatusCode -eq 200) "Warm GET /api/parse failed"
            $p2 = ($rParse2.Text | ConvertFrom-Json).data
            Assert-True ($p2.cacheKey -eq $p1.cacheKey) "Warm parse cacheKey changed"
        }
    } else {
        Write-Host "  [INFO] Skipping real .lsv /api/parse & /api/save-bytes checks (tests/local_saves/patch8_solo_epilogue_honour.lsv absent in CI)." -ForegroundColor Yellow
    }

    Write-Host "ServerE2E: $Passed checks passed" -ForegroundColor Cyan
}
finally {
    if ($null -ne $prevSaveEnv) { $env:BG3_SAVE_DIR = $prevSaveEnv } else { Remove-Item Env:BG3_SAVE_DIR -ErrorAction SilentlyContinue }
    if ($null -ne $childProc -and -not $childProc.HasExited) {
        try {
            Stop-Process -Id $childProc.Id -Force -ErrorAction SilentlyContinue
            $null = $childProc.WaitForExit(2000)
        } catch {}
    }
    if (Test-Path -LiteralPath $tmpBase) {
        Remove-Item -LiteralPath $tmpBase -Recurse -Force -ErrorAction SilentlyContinue
    }
}
