$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$manifestPath = Join-Path (Join-Path $PSScriptRoot "datasets") "manifest.json"
if (-not (Test-Path $manifestPath)) { throw "Missing manifest: $manifestPath" }
$manifest = Get-Content -Raw -Encoding UTF8 $manifestPath | ConvertFrom-Json
$localDir = Join-Path $root ($manifest.localSavesDir -replace '[\\/]', [IO.Path]::DirectorySeparatorChar)
$toolDll = Join-Path (Join-Path $root "bin") "Bg3SaveTool.dll"
$dataDir = Join-Path $root "data"
$tmpRoot = Join-Path ([IO.Path]::GetTempPath()) ("bg3-ds-" + [Guid]::NewGuid().ToString("N").Substring(0, 8))
New-Item -ItemType Directory -Force -Path $tmpRoot | Out-Null

$checked = 0
$skipped = 0
try {
    foreach ($c in $manifest.cases) {
        $lsvPath = Join-Path $localDir $c.localFile
        $expPath = Join-Path (Join-Path $PSScriptRoot "datasets") $c.expectedFile
        if (-not (Test-Path $lsvPath)) {
            Write-Host "SKIP [$($c.id)]: local .lsv not found at $lsvPath"
            $skipped++
            continue
        }
        $exp = Get-Content -Raw -Encoding UTF8 $expPath | ConvertFrom-Json
        $outDir = Join-Path $tmpRoot $c.id
        New-Item -ItemType Directory -Force -Path $outDir | Out-Null
        $null = & dotnet exec --roll-forward LatestMajor $toolDll parse $lsvPath $outDir $dataDir
        if ($LASTEXITCODE -ne 0) { throw "Bg3SaveTool failed for $($c.id)" }
        $parsed = Get-Content -Raw -Encoding UTF8 (Join-Path $outDir "parsed.json") | ConvertFrom-Json

        $assert = {
            param([bool]$cond, [string]$msg)
            if (-not $cond) { throw "Dataset assertion failed [$($c.id)]: $msg" }
        }
        & $assert ([int]$parsed.schemaVersion -ge [int]$exp.schemaVersionMin) "schemaVersion=$($parsed.schemaVersion) < $($exp.schemaVersionMin)"
        & $assert ($parsed.level -eq $exp.level) "level=$($parsed.level) != $($exp.level)"
        & $assert ($parsed.levelZh -eq $exp.levelZh) "levelZh=$($parsed.levelZh) != $($exp.levelZh)"
        & $assert ($parsed.levelEn -eq $exp.levelEn) "levelEn=$($parsed.levelEn) != $($exp.levelEn)"
        & $assert (@($parsed.party).Count -eq [int]$exp.partyCount) "partyCount=$(@($parsed.party).Count) != $($exp.partyCount)"

        $p0 = $parsed.party[0]
        & $assert ($p0.name -eq $exp.hero.name) "hero.name=$($p0.name)"
        & $assert ([int]$p0.level -eq [int]$exp.hero.level) "hero.level=$($p0.level)"
        & $assert ($p0.mirrorStat -eq $exp.hero.mirrorStat) "mirrorStat=$($p0.mirrorStat)"
        & $assert ([bool]$p0.hasMinorChaBoon -eq [bool]$exp.hero.hasMinorChaBoon) "hasMinorChaBoon=$($p0.hasMinorChaBoon)"
        & $assert ($p0.hagHairStat -eq $exp.hero.hagHairStat) "hagHairStat=$($p0.hagHairStat)"

        $eqCount = @($parsed.ownedItems | Where-Object { $_.equipped -and $_.owner -eq $p0.name }).Count
        & $assert ($eqCount -eq [int]$exp.hero.equippedCount) "equippedCount=$eqCount != $($exp.hero.equippedCount)"

        $acq = @($parsed.permaBonuses | Where-Object { $_.acquired } | ForEach-Object { $_.id })
        foreach ($permaId in $exp.permaAcquiredIds) {
            & $assert ($acq -contains $permaId) "missing perma bonus $permaId"
        }
        & $assert ([double]$parsed.storyRomance.currentAct -eq [double]$exp.storyRomance.currentAct) "currentAct=$($parsed.storyRomance.currentAct)"
        & $assert (@($parsed.storyRomance.queuedNights).Count -eq [int]$exp.storyRomance.queuedNightsCount) "queuedNights=$(@($parsed.storyRomance.queuedNights).Count)"

        foreach ($prop in $exp.milestoneExpectations.PSObject.Properties) {
            $m = $parsed.milestones | Where-Object { $_.id -eq $prop.Name } | Select-Object -First 1
            & $assert ($null -ne $m -and $m.state -eq $prop.Value) "milestone $($prop.Name)=$($m.state) != $($prop.Value)"
        }
        Write-Host "PASS [$($c.id)]: level=$($parsed.levelZh), party=$($p0.name) Lv$($p0.level), eq=$eqCount, perma=$($acq.Count)"
        $checked++
    }
    Write-Host "Dataset summary: $checked passed, $skipped skipped."
} finally {
    Remove-Item -Recurse -Force $tmpRoot -ErrorAction SilentlyContinue
}
