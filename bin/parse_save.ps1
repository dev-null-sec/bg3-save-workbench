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
$DefaultSaveRoot = if ($env:BG3_SAVE_DIR) { $env:BG3_SAVE_DIR } else { Join-Path $env:LOCALAPPDATA "Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story" }

function Get-SaveSearchRoots {
    param([string]$SaveRoot)
    $roots = @()
    if ($SaveRoot -and (Test-Path $SaveRoot)) {
        $roots += $SaveRoot
    }
    if ((-not $env:BG3_SAVE_DIR) -and (-not $PSBoundParameters.ContainsKey('SaveRoot') -or $SaveRoot -eq $DefaultSaveRoot)) {
        $profilesDir = Join-Path $env:LOCALAPPDATA "Larian Studios\Baldur's Gate 3\PlayerProfiles"
        if (Test-Path $profilesDir) {
            Get-ChildItem -Path $profilesDir -Directory | ForEach-Object {
                $storyDir = Join-Path $_.FullName "Savegames\Story"
                if ((Test-Path $storyDir) -and ($roots -notcontains $storyDir)) {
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
        Get-ChildItem -Path $root -Directory | ForEach-Object {
            $dir = $_
            $lsv = Get-ChildItem -Path $dir.FullName -Filter "*.lsv" | Select-Object -First 1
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

function Parse-Vec3 {
    param([string]$s)
    if (-not $s) { return $null }
    $parts = $s.Trim() -split '\s+'
    if ($parts.Count -lt 3) { return $null }
    try {
        return @([double]$parts[0], [double]$parts[1], [double]$parts[2])
    } catch { return $null }
}

function Get-Dist3 {
    param($a, $b)
    $dx = $a[0] - $b[0]
    $dy = $a[1] - $b[1]
    $dz = $a[2] - $b[2]
    return [Math]::Sqrt($dx*$dx + $dy*$dy + $dz*$dz)
}

function Get-CacheKey {
    param([System.IO.FileInfo]$fi)
    $sha = [System.Security.Cryptography.SHA256]::Create()
    $raw = "$($fi.FullName)|$($fi.Length)|$($fi.LastWriteTimeUtc.Ticks)"
    $bytes = $sha.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($raw))
    $sha.Dispose()
    return ([BitConverter]::ToString($bytes) -replace '-', '').Substring(0, 16)
}

$script:DictCache = $null
function Get-GameDict {
    if ($null -eq $script:DictCache) {
        $p = Join-Path $DataDir "game_dict.json"
        $raw = [System.IO.File]::ReadAllText($p, $Utf8NoBom)
        $script:DictCache = $raw | ConvertFrom-Json
    }
    return $script:DictCache
}

$script:ChecklistCache = $null
function Get-GuideChecklist {
    if ($null -eq $script:ChecklistCache) {
        $p = Join-Path $DataDir "guide_checklist.json"
        $raw = [System.IO.File]::ReadAllText($p, $Utf8NoBom)
        $script:ChecklistCache = $raw | ConvertFrom-Json
    }
    return $script:ChecklistCache
}

$script:StoryRomanceCache = $null
function Get-StoryRomanceData {
    if ($null -eq $script:StoryRomanceCache) {
        $p = Join-Path $DataDir "story_romance.json"
        if (Test-Path $p) {
            $raw = [System.IO.File]::ReadAllText($p, $Utf8NoBom)
            $script:StoryRomanceCache = $raw | ConvertFrom-Json
        }
    }
    return $script:StoryRomanceCache
}

function Strip-OsirisUuid {
    param([string]$Name)
    if (-not $Name) { return "" }
    return ($Name -replace '_[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$', '')
}

function Get-DbRows {
    param($DbsObj, [string]$DbName)
    if ($null -eq $DbsObj) { return ,@() }
    $prop = $DbsObj.PSObject.Properties[$DbName]
    if ($null -eq $prop -or $null -eq $prop.Value) { return ,@() }
    return ,@($prop.Value)
}

function Resolve-CampNightMeta {
    param([string]$RawId, $NightMetaByKey)
    $key = Strip-OsirisUuid $RawId
    if ($NightMetaByKey.ContainsKey($key)) { return $NightMetaByKey[$key] }
    $noPatch = ($key -replace 'Patch$', '')
    if ($NightMetaByKey.ContainsKey($noPatch)) { return $NightMetaByKey[$noPatch] }
    if ($key -match '^NIGHT_(.+)$') { $alt = "NIGHT_$($Matches[1] -replace '_Avatar$|_Fallback$', '')"; if ($NightMetaByKey.ContainsKey($alt)) { return $NightMetaByKey[$alt] } }
    $cleanTitle = ($key -replace '^(?:NIGHT|CAMP)_', '' -replace '_', ' ').Trim()
    $guessComp = "all"
    if ($key -match 'ShadowHeart|Shadowheart') { $guessComp = "shadowheart" }
    elseif ($key -match 'Astarion') { $guessComp = "astarion" }
    elseif ($key -match 'Gale') { $guessComp = "gale" }
    elseif ($key -match 'Laezel') { $guessComp = "laezel" }
    elseif ($key -match 'Wyll|Mizora') { $guessComp = "wyll" }
    elseif ($key -match 'Karlach|BurningUpForYou') { $guessComp = "karlach" }
    elseif ($key -match 'Halsin') { $guessComp = "halsin" }
    elseif ($key -match 'Minthara') { $guessComp = "minthara" }
    elseif ($key -match 'DarkUrge') { $guessComp = "durge" }
    return [pscustomobject]@{
        key = $key; title = "营地事件：$cleanTitle"; act = 0; category = "companion"
        companion = $guessComp; missable = $false; priority = 0; window = ""
    }
}

function Build-StoryRomanceSummary {
    param([string]$WorkDir, [string]$LevelId)
    $srData = Get-StoryRomanceData
    $storyPath = Join-Path $WorkDir "StorySave.json"
    if (-not (Test-Path $storyPath) -or $null -eq $srData) {
        return [ordered]@{
            available = $false
            reason = if (-not (Test-Path $storyPath)) { "存档未导出 StorySave.json（请确认使用最新版本重扫此存档）" } else { "缺少 story_romance.json 剧情数据库" }
            longRestCount = 0
            estimatedRestsNeeded = 0
            activeCamp = ""
            activeCampName = ""
            currentAct = 1
            isDarkUrge = $false
            doubleDatingCapped = $false
            datingCount = 0
            partneredCount = 0
            companions = @()
            queuedNights = @()
            completedNights = @()
            milestones = @()
            storyFlags = @()
        }
    }

    $storyRaw = [System.IO.File]::ReadAllText($storyPath, $Utf8NoBom)
    $storyObj = $storyRaw | ConvertFrom-Json
    $dbs = $storyObj.databases

    $globalFlags = @{}
    foreach ($r in (Get-DbRows $dbs "DB_GlobalFlag")) { if ($r -and $r[0]) { $globalFlags[[string]$r[0]] = $true } }
    $avatars = @{}; $avatarOrder = @()
    foreach ($r in (Get-DbRows $dbs "DB_Avatars")) { if ($r -and $r[0]) { $avatars[[string]$r[0]] = $true; $avatarOrder += [string]$r[0] } }
    $deadSet = @{}
    foreach ($r in (Get-DbRows $dbs "DB_Dead")) { if ($r -and $r[0]) { $deadSet[[string]$r[0]] = $true } }
    $inCampSet = @{}
    foreach ($r in (Get-DbRows $dbs "DB_InCamp")) { if ($r -and $r[0]) { $inCampSet[[string]$r[0]] = $true } }
    $partySet = @{}
    foreach ($r in (Get-DbRows $dbs "DB_PartyMembers")) { if ($r -and $r[0]) { $partySet[[string]$r[0]] = $true } }
    $partOfTeam = @{}
    foreach ($r in (Get-DbRows $dbs "DB_PartOfTheTeam")) { if ($r -and $r[0]) { $partOfTeam[[string]$r[0]] = $true } }

    $campTonight = @{}
    foreach ($k in $inCampSet.Keys) { if (-not $deadSet.ContainsKey($k)) { $campTonight[$k] = $true } }
    foreach ($k in $partySet.Keys) { if (-not $deadSet.ContainsKey($k)) { $campTonight[$k] = $true } }

    $activeCampRows = Get-DbRows $dbs "DB_ActiveCamp"
    $activeCamp = if ($activeCampRows.Count -gt 0 -and $activeCampRows[0].Count -gt 0) { [string]$activeCampRows[0][0] } else { "" }
    $activeCampName = $activeCamp
    $actFromLevel = switch -Regex ($LevelId) {
        '^CRE' { 1.5; break }
        '^SCL|^INT' { 2; break }
        '^BGO|^CTY|^IRN|^END' { 3; break }
        default { 1; break }
    }
    $currentAct = $actFromLevel
    if ($activeCamp -and $srData.camps.PSObject.Properties[$activeCamp]) {
        $cMeta = $srData.camps.PSObject.Properties[$activeCamp].Value
        $activeCampName = [string]$cMeta.name
        if ($null -ne $cMeta.act) { $currentAct = [double]$cMeta.act }
    }

    $isDarkUrge = $false
    foreach ($fk in $globalFlags.Keys) {
        if ($fk -match 'GLO_Origin_Avatar_DarkUrge|NIGHT_DarkUrge_') { $isDarkUrge = $true; break }
    }

    $nightMetaByKey = @{}
    foreach ($cn in @($srData.campNights)) { $nightMetaByKey[[string]$cn.key] = $cn }

    # Completed & Long Rest History
    $doneNights = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CampNight_Completed")) {
        if ($r -and $r[0]) { $doneNights[[string]$r[0]] = $true }
    }
    $metricRows = @()
    $maxRest = 0
    $doneByKey = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CAMP_METRIC_NIGHT")) {
        if ($r -and $r.Count -ge 2) {
            $rn = [int]$r[0]
            $nid = [string]$r[1]
            if ($rn -gt $maxRest) { $maxRest = $rn }
            $doneNights[$nid] = $true
            $meta = Resolve-CampNightMeta $nid $nightMetaByKey
            $doneByKey[$meta.key] = $rn
            $metricRows += [ordered]@{
                restNum = $rn
                nightId = $nid
                key = $meta.key
                title = $meta.title
                act = $meta.act
                category = $meta.category
                companion = $meta.companion
            }
        }
    }
    foreach ($nid in $doneNights.Keys) {
        $meta = Resolve-CampNightMeta $nid $nightMetaByKey
        if (-not $doneByKey.ContainsKey($meta.key)) {
            $doneByKey[$meta.key] = 0
            $metricRows += [ordered]@{
                restNum = 0
                nightId = $nid
                key = $meta.key
                title = $meta.title
                act = $meta.act
                category = $meta.category
                companion = $meta.companion
            }
        }
    }
    $completedNights = @($metricRows | Sort-Object -Property @{ Expression = { $_.restNum }; Descending = $true }, @{ Expression = { $_.title }; Descending = $false })

    # Approvals & Romance states
    $approvals = @{}
    foreach ($r in (Get-DbRows $dbs "DB_ApprovalRating")) {
        if ($r -and $r.Count -ge 3) {
            $compG = [string]$r[0]; $avG = [string]$r[1]; $sc = [int]$r[2]
            if ($avatars.Count -eq 0 -or $avatars.ContainsKey($avG)) {
                if (-not $approvals.ContainsKey($compG) -or $sc -gt $approvals[$compG]) {
                    $approvals[$compG] = $sc
                }
            }
        }
    }

    $datingMap = @{}; $datingByAvatar = @{}
    foreach ($r in (Get-DbRows $dbs "DB_ORI_Dating")) {
        if ($r -and $r.Count -ge 2) {
            $av = [string]$r[0]; $co = [string]$r[1]
            $datingMap[$co] = $av
            if (-not $datingByAvatar.ContainsKey($av)) { $datingByAvatar[$av] = 0 }
            $datingByAvatar[$av] = [int]$datingByAvatar[$av] + 1
        }
    }
    $partnerMap = @{}; $partneredAvatars = @{}
    foreach ($r in (Get-DbRows $dbs "DB_ORI_Partnered")) {
        if ($r -and $r.Count -ge 2) {
            $av = [string]$r[0]; $co = [string]$r[1]
            $partnerMap[$co] = $av
            $partneredAvatars[$av] = $co
        }
    }
    $wasDatingMap = @{}
    foreach ($r in (Get-DbRows $dbs "DB_ORI_WasDating")) {
        if ($r -and $r.Count -ge 2) { $wasDatingMap[[string]$r[1]] = [string]$r[0] }
    }

    $datingCount = $datingMap.Count
    $partneredCount = $partnerMap.Count
    $doubleDatingCapped = $false
    foreach ($av in $avatars.Keys) {
        if ($datingByAvatar.ContainsKey($av) -and [int]$datingByAvatar[$av] -ge 2) { $doubleDatingCapped = $true; break }
    }

    $companionsList = @()
    foreach ($c in @($srData.companions)) {
        $g = [string]$c.guid
        $isAv = $avatars.ContainsKey($g)
        $isDead = $deadSet.ContainsKey($g)
        $inParty = $partySet.ContainsKey($g)
        $inCamp = $inCampSet.ContainsKey($g)
        $recruited = $partOfTeam.ContainsKey($g) -or $campTonight.ContainsKey($g) -or $approvals.ContainsKey($g)
        $score = if ($approvals.ContainsKey($g)) { [int]$approvals[$g] } else { $null }

        $tierLabel = "未入队"; $tierColor = "#64748b"
        if ($null -ne $score) {
            foreach ($tr in @($srData.approvalTiers)) {
                if ($score -ge [int]$tr.min -and $score -le [int]$tr.max) {
                    $tierLabel = [string]$tr.label; $tierColor = [string]$tr.color; break
                }
            }
        }

        $romState = if (-not $c.romanceable) { "non_romance" }
                    elseif ($partnerMap.ContainsKey($g)) { "partnered" }
                    elseif ($datingMap.ContainsKey($g)) { "dating" }
                    elseif ($wasDatingMap.ContainsKey($g)) { "was_dating" }
                    else { "single" }
        $romLabel = switch ($romState) {
            "partnered"   { "挚爱锁定" }
            "dating"      { "暧昧中" }
            "was_dating"  { "已错失/分手" }
            "non_romance" { "纯战友" }
            default       { if ($isAv) { "当前主角" } elseif ($recruited) { "单身可追" } else { "尚未入队" } }
        }

        $nextThresh = $null
        if ($null -ne $score -and -not $isAv -and -not $isDead) {
            $candTs = @($c.thresholds | Sort-Object -Property @{ Expression = { [int]$_.min } }, @{ Expression = { [double]$_.act } })
            foreach ($t in $candTs) {
                $tMin = [int]$t.min
                $tAct = [double]$t.act
                if ($score -lt $tMin -and ($tAct -ge [Math]::Floor($currentAct) -or $romState -ne "was_dating")) {
                    $nextThresh = [ordered]@{
                        min = $tMin
                        pointsNeeded = ($tMin - $score)
                        act = $tAct
                        label = [string]$t.label
                        note = [string]$t.note
                        reached = $false
                    }
                    break
                }
            }
            if ($null -eq $nextThresh -and $candTs.Count -gt 0) {
                $lastT = $candTs[$candTs.Count - 1]
                $nextThresh = [ordered]@{
                    min = [int]$lastT.min
                    pointsNeeded = 0
                    act = [double]$lastT.act
                    label = [string]$lastT.label
                    note = [string]$lastT.note
                    reached = ($score -ge [int]$lastT.min)
                }
            }
        }

        $companionsList += [ordered]@{
            id = [string]$c.id
            guid = $g
            name = [string]$c.name
            enName = [string]$c.enName
            color = [string]$c.color
            romanceable = [bool]$c.romanceable
            isAvatar = $isAv
            isDead = $isDead
            inParty = $inParty
            inCamp = $inCamp
            recruited = $recruited
            approval = $score
            tierLabel = $tierLabel
            tierColor = $tierColor
            romanceState = $romState
            romanceLabel = $romLabel
            actWindow = [string]$c.actWindow
            doubleDatingNote = [string]$c.doubleDatingNote
            nextThreshold = $nextThresh
            thresholds = @($c.thresholds)
        }
    }

    # Build CampNight ruleset for live Queue Simulation (mirrors GLO_CampNights.txt)
    $campValid = @{}
    $campAnyDefined = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CampNight_Camp")) {
        if ($r -and $r.Count -ge 2) {
            $campAnyDefined[[string]$r[0]] = $true
            if ([string]$r[1] -eq $activeCamp) { $campValid[[string]$r[0]] = $true }
        }
    }
    $reqsByNight = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CampNight_Requirement")) {
        if ($r -and $r.Count -ge 2) {
            $nid = [string]$r[0]
            if (-not $reqsByNight.ContainsKey($nid)) { $reqsByNight[$nid] = @() }
            $flags = @()
            for ($ci = 1; $ci -lt $r.Count; $ci++) { if ($r[$ci]) { $flags += [string]$r[$ci] } }
            $reqsByNight[$nid] += ,$flags
        }
    }
    $cancelledByMap = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CampNight_CancelledBy")) {
        if ($r -and $r.Count -ge 2) {
            $nid = [string]$r[0]
            if (-not $cancelledByMap.ContainsKey($nid)) { $cancelledByMap[$nid] = @() }
            $cancelledByMap[$nid] += [string]$r[1]
        }
    }
    $cancelsMap = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CampNight_Cancels")) {
        if ($r -and $r.Count -ge 2) {
            $nid = [string]$r[0]
            if (-not $cancelsMap.ContainsKey($nid)) { $cancelsMap[$nid] = @() }
            $cancelsMap[$nid] += [string]$r[1]
        }
    }
    $appReqs = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CampNight_Requirement_Approval")) {
        if ($r -and $r.Count -ge 3) { $appReqs[[string]$r[0]] = @{ c = [string]$r[1]; min = [int]$r[2] } }
    }
    $datingReqs = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_Requirement_Dating")) { if ($r -and $r.Count -ge 2) { $datingReqs[[string]$r[0]] = [string]$r[1] } }
    $partnerReqs = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_Requirement_Partner")) { if ($r -and $r.Count -ge 2) { $partnerReqs[[string]$r[0]] = [string]$r[1] } }
    $canStartReqs = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_Requirement_CanStartDating")) { if ($r -and $r.Count -ge 2) { $canStartReqs[[string]$r[0]] = [string]$r[1] } }
    $sameUserReqs = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CampNight_Requirement_SameUser")) {
        if ($r -and $r.Count -ge 3) { $sameUserReqs[[string]$r[0]] = @([string]$r[1], [string]$r[2]) }
    }

    $exclSet = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_ExclusiveMoment")) { if ($r -and $r[0]) { $exclSet[[string]$r[0]] = $true } }
    $crdByNight = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_CRD")) { if ($r -and $r.Count -ge 2) { $n = [string]$r[0]; if (-not $crdByNight.ContainsKey($n)) { $crdByNight[$n] = @() }; $crdByNight[$n] += [string]$r[1] } }
    $romSpkByNight = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_RomanceNight")) { if ($r -and $r.Count -ge 2) { $n = [string]$r[0]; if (-not $romSpkByNight.ContainsKey($n)) { $romSpkByNight[$n] = @() }; $romSpkByNight[$n] += [string]$r[1] } }
    $sleepIndivByNight = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_SleepIndividualDialogs")) { if ($r -and $r.Count -ge 2) { $n = [string]$r[0]; if (-not $sleepIndivByNight.ContainsKey($n)) { $sleepIndivByNight[$n] = @() }; $sleepIndivByNight[$n] += [string]$r[1] } }
    $cfmSet = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_CFM")) { if ($r -and $r[0]) { $cfmSet[[string]$r[0]] = $true } }
    $ivbSet = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_IVB")) { if ($r -and $r[0]) { $ivbSet[[string]$r[0]] = $true } }
    $scoSet = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_SCO")) { if ($r -and $r[0]) { $scoSet[[string]$r[0]] = $true } }
    $cachedSleepExclSet = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_CachedSleepExclusiveDialogs")) { if ($r -and $r[0]) { $cachedSleepExclSet[[string]$r[0]] = $true } }
    $mCfmSet = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_MorningCFM")) { if ($r -and $r[0]) { $mCfmSet[[string]$r[0]] = $true } }
    $mIvbSet = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_MorningIVB")) { if ($r -and $r[0]) { $mIvbSet[[string]$r[0]] = $true } }
    $avDreamSet = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_AvatarDream")) { if ($r -and $r[0]) { $avDreamSet[[string]$r[0]] = $true } }
    $soloDreamMap = @{}; foreach ($r in (Get-DbRows $dbs "DB_CampNight_SoloDream")) { if ($r -and $r.Count -ge 2) { $soloDreamMap[[string]$r[0]] = [string]$r[1] } }

    # Dynamic Origin/Role pseudo-flags are populated lazily by GLO_CampNights when entering camp; evaluate from live state too
    $originGuidByPrefix = @{
        "SHADOWHEART" = "S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679"
        "LAEZEL"      = "S_Player_Laezel_58a69333-40bf-8358-1d17-fff240d7fb12"
        "ASTARION"    = "S_Player_Astarion_c7c13742-bacd-460a-8f65-f864fe41f255"
        "GALE"        = "S_Player_Gale_ad9af97d-75da-406a-ae13-7071c563f604"
        "WYLL"        = "S_Player_Wyll_c774d764-4a17-48dc-b470-32ace9ce447d"
        "KARLACH"     = "S_Player_Karlach_2c76687d-93a2-477b-8b18-8a14b549304c"
        "HALSIN"      = "S_GLO_Halsin_7628bc0e-52b8-42a7-856a-13a6fd413323"
        "MINTHARA"    = "S_GOB_DrowCommander_25721313-0c15-4935-8176-9f134385451b"
        "JAHEIRA"     = "S_Player_Jaheira_91b6b200-7d00-4d62-8dc9-99e8339dfa1a"
        "MINSC"       = "S_Player_Minsc_0de603c5-42e2-4811-9dad-f652de080eba"
    }
    $evalCampFlag = {
        param([string]$fl)
        if ($globalFlags.ContainsKey($fl)) { return $true }
        if ($fl -match '^DARKURGE_[0-9a-f-]+$') { return [bool]$isDarkUrge }
        if ($fl -match '^(SHADOWHEART|LAEZEL|ASTARION|GALE|WYLL|KARLACH|HALSIN|MINTHARA|JAHEIRA|MINSC)(COMPANION|AVATAR|CAMP|PARTY)?_[0-9a-f-]+$') {
            $og = $originGuidByPrefix[$Matches[1]]
            $sfx = if ($Matches[2]) { $Matches[2] } else { "" }
            switch ($sfx) {
                "COMPANION" { return ($campTonight.ContainsKey($og) -and (-not $avatars.ContainsKey($og))) }
                "AVATAR"    { return ($avatars.ContainsKey($og) -and (-not $deadSet.ContainsKey($og))) }
                "PARTY"     { return ($partySet.ContainsKey($og) -and (-not $deadSet.ContainsKey($og))) }
                "CAMP"      { return ($inCampSet.ContainsKey($og) -and (-not $partySet.ContainsKey($og)) -and (-not $deadSet.ContainsKey($og))) }
                default     { return $campTonight.ContainsKey($og) }
            }
        }
        return $false
    }

    # Deduplicate DB_CampNight keeping highest priority
    $candById = @{}
    foreach ($r in (Get-DbRows $dbs "DB_CampNight")) {
        if (-not $r -or $r.Count -lt 2) { continue }
        $nid = [string]$r[0]
        if (-not $nid -or $nid -match '^NULL_') { continue }
        $pri = [int]$r[1]
        if ($r.Count -ge 3 -and $r[2] -and $avatars.ContainsKey([string]$r[2])) { $pri += 1000 }
        if (-not $candById.ContainsKey($nid) -or $pri -gt [int]$candById[$nid].priority) {
            $candById[$nid] = [pscustomobject]@{ nightId = $nid; priority = [int]$pri }
        }
    }

    $readyPool = @()
    foreach ($entry in $candById.Values) {
        $nid = $entry.nightId
        if ($doneNights.ContainsKey($nid)) { continue }
        if ($campAnyDefined.ContainsKey($nid) -and $activeCamp -and (-not $campValid.ContainsKey($nid))) { continue }

        # CancelledBy
        $isCancelled = $false
        if ($cancelledByMap.ContainsKey($nid)) {
            foreach ($cf in $cancelledByMap[$nid]) {
                if ($globalFlags.ContainsKey($cf) -or $doneNights.ContainsKey($cf)) { $isCancelled = $true; break }
            }
        }
        if ($isCancelled) { continue }

        # Flags
        if ($reqsByNight.ContainsKey($nid)) {
            $anyRowOk = $false
            foreach ($flist in $reqsByNight[$nid]) {
                $rowOk = $true
                foreach ($fl in $flist) { if (-not (& $evalCampFlag $fl)) { $rowOk = $false; break } }
                if ($rowOk) { $anyRowOk = $true; break }
            }
            if (-not $anyRowOk) { continue }
        }

        # Speakers availability
        $hasFixedNonCrd = $cfmSet.ContainsKey($nid) -or $ivbSet.ContainsKey($nid) -or $scoSet.ContainsKey($nid) -or $mCfmSet.ContainsKey($nid) -or $mIvbSet.ContainsKey($nid) -or $avDreamSet.ContainsKey($nid)
        if ($soloDreamMap.ContainsKey($nid)) {
            $sdAv = $soloDreamMap[$nid]
            if (-not ($avatars.ContainsKey($sdAv) -and $campTonight.ContainsKey($sdAv))) { continue }
        } elseif (-not $hasFixedNonCrd) {
            $spkOk = $false
            foreach ($sp in (@($crdByNight[$nid]) + @($romSpkByNight[$nid]))) {
                if ($sp -and $campTonight.ContainsKey($sp)) { $spkOk = $true; break }
            }
            if (-not $spkOk) { continue }
        }

        # Approval / Romance / SameUser checks
        if ($appReqs.ContainsKey($nid)) {
            $ar = $appReqs[$nid]
            if (-not $campTonight.ContainsKey($ar.c)) { continue }
            $scVal = if ($approvals.ContainsKey($ar.c)) { [int]$approvals[$ar.c] } else { 0 }
            if ($scVal -lt $ar.min) { continue }
        }
        if ($datingReqs.ContainsKey($nid)) {
            $dc = $datingReqs[$nid]
            if (-not ($datingMap.ContainsKey($dc) -and $campTonight.ContainsKey($datingMap[$dc]) -and $campTonight.ContainsKey($dc))) { continue }
        }
        if ($partnerReqs.ContainsKey($nid)) {
            $pc = $partnerReqs[$nid]
            if (-not ($partnerMap.ContainsKey($pc) -and $campTonight.ContainsKey($partnerMap[$pc]) -and $campTonight.ContainsKey($pc))) { continue }
        }
        if ($canStartReqs.ContainsKey($nid)) {
            $cc = $canStartReqs[$nid]
            if ($datingMap.ContainsKey($cc) -or (-not $campTonight.ContainsKey($cc)) -or $avatars.ContainsKey($cc)) { continue }
            $anyAvailAv = $false
            foreach ($av in $avatars.Keys) {
                $avDatingCnt = if ($datingByAvatar.ContainsKey($av)) { [int]$datingByAvatar[$av] } else { 0 }
                if ($campTonight.ContainsKey($av) -and (-not $partneredAvatars.ContainsKey($av)) -and $avDatingCnt -lt 2) {
                    $anyAvailAv = $true; break
                }
            }
            if (-not $anyAvailAv) { continue }
        }
        if ($sameUserReqs.ContainsKey($nid)) {
            $pair = $sameUserReqs[$nid]
            if (-not ($campTonight.ContainsKey($pair[0]) -and $campTonight.ContainsKey($pair[1]))) { continue }
        }

        $readyPool += $entry
    }

    # Multi-night exclusivity batching (up to 8 rests)
    $remaining = @($readyPool | Sort-Object -Property @{ Expression = { [int]$_.priority }; Descending = $true }, @{ Expression = { [string]$_.nightId }; Descending = $false })
    $queuedNights = @()
    $queuedByKey = @{}
    $restNum = 0
    $simCancelled = @{}

    while ($remaining.Count -gt 0 -and $restNum -lt 8) {
        $restNum++
        $pickedAny = $false
        $hasExcl = $false
        $resEvening = @{}
        $resSleep = @{}
        $resMorning = @{}
        $nextRemaining = @()

        foreach ($cand in $remaining) {
            $nid = $cand.nightId
            if ($simCancelled.ContainsKey($nid)) { continue }

            $isExcl = $exclSet.ContainsKey($nid)
            if ($hasExcl -or ($isExcl -and $pickedAny)) {
                $nextRemaining += ,$cand
                continue
            }

            $needEvening = @(); $needSleep = @(); $needMorning = @()
            if ($crdByNight.ContainsKey($nid)) { foreach ($s in $crdByNight[$nid]) { if ($campTonight.ContainsKey($s)) { $needEvening += $s } } }
            if ($cfmSet.ContainsKey($nid) -or $ivbSet.ContainsKey($nid)) { $needEvening += "__CAMPFIRE__" }
            if ($romSpkByNight.ContainsKey($nid)) { foreach ($s in $romSpkByNight[$nid]) { if ($campTonight.ContainsKey($s)) { $needSleep += $s } } }
            if ($sleepIndivByNight.ContainsKey($nid)) { foreach ($s in $sleepIndivByNight[$nid]) { if ($campTonight.ContainsKey($s)) { $needSleep += $s } } }
            if ($soloDreamMap.ContainsKey($nid)) { $needSleep += $soloDreamMap[$nid] }
            $isSleepGlobalExcl = $scoSet.ContainsKey($nid) -or $avDreamSet.ContainsKey($nid) -or $cachedSleepExclSet.ContainsKey($nid)
            if ($isSleepGlobalExcl) { $needSleep += "__SLEEP_GLOBAL__" }
            if ($mCfmSet.ContainsKey($nid) -or $mIvbSet.ContainsKey($nid)) { $needMorning += "__MORNING_GLOBAL__" }

            $conflict = $false
            foreach ($s in $needEvening) { if ($resEvening.ContainsKey($s)) { $conflict = $true; break } }
            if (-not $conflict) {
                if ($isSleepGlobalExcl -and $resSleep.Count -gt 0) {
                    $conflict = $true
                } elseif ($needSleep.Count -gt 0 -and $resSleep.ContainsKey("__SLEEP_GLOBAL__")) {
                    $conflict = $true
                } else {
                    foreach ($s in $needSleep) { if ($resSleep.ContainsKey($s)) { $conflict = $true; break } }
                }
            }
            if (-not $conflict) { foreach ($s in $needMorning) { if ($resMorning.ContainsKey($s)) { $conflict = $true; break } } }

            if ($conflict) {
                $nextRemaining += ,$cand
                continue
            }

            $pickedAny = $true
            if ($isExcl) { $hasExcl = $true }
            foreach ($s in $needEvening) { $resEvening[$s] = $true }
            foreach ($s in $needSleep) { $resSleep[$s] = $true }
            foreach ($s in $needMorning) { $resMorning[$s] = $true }
            if ($cancelsMap.ContainsKey($nid)) {
                foreach ($cn in $cancelsMap[$nid]) { $simCancelled[$cn] = $true }
            }

            $slotLabel = if ($isExcl) { "独占夜" }
                         elseif ($needSleep.Count -gt 0 -and $needEvening.Count -eq 0) { "入睡梦境" }
                         elseif ($needMorning.Count -gt 0 -and $needEvening.Count -eq 0) { "清晨对话" }
                         elseif ($needSleep.Count -gt 0 -and $needEvening.Count -gt 0) { "傍晚+入睡" }
                         else { "营地傍晚" }

            $meta = Resolve-CampNightMeta $nid $nightMetaByKey
            $queuedByKey[$meta.key] = $restNum
            $queuedNights += [ordered]@{
                restIndex = $restNum
                slotLabel = $slotLabel
                exclusive = $isExcl
                priority = [int]$cand.priority
                nightId = $nid
                key = $meta.key
                title = $meta.title
                act = $meta.act
                category = $meta.category
                companion = $meta.companion
                missable = [bool]$meta.missable
                window = [string]$meta.window
            }
        }
        $remaining = $nextRemaining
        if (-not $pickedAny) { break }
    }

    if ($queuedNights.Count -gt 1) {
        $slotPhaseRank = @{
            "营地傍晚" = 1
            "独占夜"   = 1
            "傍晚+入睡" = 2
            "入睡梦境" = 3
            "清晨对话" = 4
        }
        $queuedNights = @($queuedNights | Sort-Object -Property `
            @{ Expression = { [int]$_.restIndex }; Descending = $false }, `
            @{ Expression = { $k = [string]$_.slotLabel; if ($slotPhaseRank.ContainsKey($k)) { [int]$slotPhaseRank[$k] } else { 9 } }; Descending = $false }, `
            @{ Expression = { [int]$_.priority }; Descending = $true })
    }

    $estimatedRestsNeeded = if ($queuedNights.Count -gt 0) { ($queuedNights | ForEach-Object { [int]$_.restIndex } | Measure-Object -Maximum).Maximum } else { 0 }

    # Evaluate Curated Milestones across Acts
    $compById = @{}
    foreach ($co in $companionsList) { $compById[$co.id] = $co }
    $milestones = @()
    foreach ($cn in @($srData.campNights)) {
        if ($cn.category -eq "durge" -and (-not $isDarkUrge)) { continue }
        $k = [string]$cn.key
        $cAct = [double]$cn.act
        $st = "upcoming"
        $restInfo = 0
        if ($doneByKey.ContainsKey($k)) {
            $st = "completed"
            $restInfo = [int]$doneByKey[$k]
        } elseif ($queuedByKey.ContainsKey($k)) {
            $st = "queued"
            $restInfo = [int]$queuedByKey[$k]
        } elseif ($cAct -lt [Math]::Floor($currentAct)) {
            $st = "missed_window"
        } elseif ($cn.companion -and $compById.ContainsKey([string]$cn.companion) -and $compById[[string]$cn.companion].isDead) {
            $st = "blocked_dead"
        }
        $milestones += [ordered]@{
            key = $k
            title = [string]$cn.title
            act = $cAct
            category = [string]$cn.category
            companion = [string]$cn.companion
            missable = [bool]$cn.missable
            priority = [int]$cn.priority
            window = [string]$cn.window
            status = $st
            restNum = $restInfo
        }
    }

    $strippedStoryFlags = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
    foreach ($fk in $globalFlags.Keys) {
        $sf = Strip-OsirisUuid $fk
        if ($sf) { [void]$strippedStoryFlags.Add($sf) }
    }

    return [ordered]@{
        available = $true
        reason = ""
        longRestCount = $maxRest
        estimatedRestsNeeded = $estimatedRestsNeeded
        activeCamp = $activeCamp
        activeCampName = $activeCampName
        currentAct = $currentAct
        isDarkUrge = $isDarkUrge
        doubleDatingCapped = $doubleDatingCapped
        datingCount = $datingCount
        partneredCount = $partneredCount
        companions = @($companionsList)
        queuedNights = @($queuedNights)
        completedNights = @($completedNights)
        milestones = @($milestones)
        storyFlags = @($strippedStoryFlags)
    }
}

$OriginZhMap = @{
    "DarkUrge" = "邪念 (主角)"
    "Astarion" = "阿斯代伦"
    "Laezel" = "莱埃泽尔"
    "Gale" = "盖尔"
    "Shadowheart" = "影心"
    "Wyll" = "威尔"
    "Karlach" = "卡菈克"
    "Halsin" = "哈尔辛"
    "Minthara" = "明萨拉"
    "Jaheira" = "贾希拉"
    "Minsc" = "明斯克"
    "Custom" = "自定义主角"
    "QUEST_FOR_QuasitSummon" = "夸塞魔「小趴铲」"
}
$OriginEnMap = @{
    "DarkUrge" = "The Dark Urge"
    "Astarion" = "Astarion"
    "Laezel" = "Lae'zel"
    "Gale" = "Gale"
    "Shadowheart" = "Shadowheart"
    "Wyll" = "Wyll"
    "Karlach" = "Karlach"
    "Halsin" = "Halsin"
    "Minthara" = "Minthara"
    "Jaheira" = "Jaheira"
    "Minsc" = "Minsc"
    "Custom" = "Custom Origin"
    "QUEST_FOR_QuasitSummon" = "Shovel (Quasit)"
}

$ClassZhMap = @{
    "Bard" = "吟游诗人"; "SwordsCollege" = "剑舞学院"; "LoreCollege" = "逸闻学院"; "ValorCollege" = "勇气学院"; "GlamourCollege" = "魅惑学院"
    "Paladin" = "圣武士"; "Vengeance" = "复仇之誓"; "Devotion" = "奉献之誓"; "Ancients" = "古贤之誓"; "Crown" = "王冠之誓"; "Oathbreaker" = "破誓者"
    "Warlock" = "邪术师"; "Hexblade" = "咒剑"; "Fiend" = "邪魔"; "GreatOldOne" = "旧日支配者"; "Archfey" = "至高妖精"
    "Sorcerer" = "术士"; "DraconicBloodline" = "龙族血脉"; "WildMagic" = "狂野魔法"; "StormSorcery" = "风暴术士"; "ShadowMagic" = "暗影魔法"
    "Barbarian" = "野蛮人"; "Berserker" = "狂战士"; "Wildheart" = "野兽之心"; "WildMagicBarbarian" = "狂野魔法"; "Giant" = "巨人道途"
    "Rogue" = "游荡者"; "Thief" = "盗贼"; "Assassin" = "刺客"; "ArcaneTrickster" = "诡术师"; "Swashbuckler" = "浪客"
    "Ranger" = "游侠"; "GloomStalker" = "幽域追踪者"; "Hunter" = "猎人"; "BeastMaster" = "驯兽师"; "Swarmkeeper" = "虫群守护者"
    "Fighter" = "战士"; "EldritchKnight" = "奥法骑士"; "BattleMaster" = "战斗大师"; "Champion" = "冠军勇士"; "ArcaneArcher" = "奥术射手"
    "Wizard" = "法师"; "EvocationSchool" = "塑能学派"; "AbjurationSchool" = "防护学派"; "DivinationSchool" = "预言学派"; "Bladesinging" = "剑咏学派"
    "Monk" = "武僧"; "OpenHand" = "散打宗"; "Shadow" = "暗影宗"; "FourElements" = "四象宗"; "DrunkenMaster" = "醉拳"
    "Cleric" = "牧师"; "LifeDomain" = "生命领域"; "LightDomain" = "光明领域"; "TempestDomain" = "风暴领域"; "WarDomain" = "战争领域"; "TrickeryDomain" = "诡术领域"; "DeathDomain" = "死亡领域"
    "Druid" = "德鲁伊"; "MoonCircle" = "月亮结社"; "LandCircle" = "大地结社"; "SporesCircle" = "孢子结社"; "StarsCircle" = "星辰结社"
}
$ClassEnMap = @{
    "Bard" = "Bard"; "SwordsCollege" = "College of Swords"; "LoreCollege" = "College of Lore"; "ValorCollege" = "College of Valour"; "GlamourCollege" = "College of Glamour"
    "Paladin" = "Paladin"; "Vengeance" = "Oath of Vengeance"; "Devotion" = "Oath of Devotion"; "Ancients" = "Oath of the Ancients"; "Crown" = "Oath of the Crown"; "Oathbreaker" = "Oathbreaker"
    "Warlock" = "Warlock"; "Hexblade" = "Hexblade"; "Fiend" = "The Fiend"; "GreatOldOne" = "Great Old One"; "Archfey" = "The Archfey"
    "Sorcerer" = "Sorcerer"; "DraconicBloodline" = "Draconic Bloodline"; "WildMagic" = "Wild Magic"; "StormSorcery" = "Storm Sorcery"; "ShadowMagic" = "Shadow Magic"
    "Barbarian" = "Barbarian"; "Berserker" = "Berserker"; "Wildheart" = "Wildheart"; "WildMagicBarbarian" = "Wild Magic"; "Giant" = "Path of Giants"
    "Rogue" = "Rogue"; "Thief" = "Thief"; "Assassin" = "Assassin"; "ArcaneTrickster" = "Arcane Trickster"; "Swashbuckler" = "Swashbuckler"
    "Ranger" = "Ranger"; "GloomStalker" = "Gloom Stalker"; "Hunter" = "Hunter"; "BeastMaster" = "Beast Master"; "Swarmkeeper" = "Swarmkeeper"
    "Fighter" = "Fighter"; "EldritchKnight" = "Eldritch Knight"; "BattleMaster" = "Battle Master"; "Champion" = "Champion"; "ArcaneArcher" = "Arcane Archer"
    "Wizard" = "Wizard"; "EvocationSchool" = "Evocation"; "AbjurationSchool" = "Abjuration"; "DivinationSchool" = "Divination"; "Bladesinging" = "Bladesinging"
    "Monk" = "Monk"; "OpenHand" = "Way of the Open Hand"; "Shadow" = "Way of Shadow"; "FourElements" = "Way of the Four Elements"; "DrunkenMaster" = "Way of the Drunken Master"
    "Cleric" = "Cleric"; "LifeDomain" = "Life Domain"; "LightDomain" = "Light Domain"; "TempestDomain" = "Tempest Domain"; "WarDomain" = "War Domain"; "TrickeryDomain" = "Trickery Domain"; "DeathDomain" = "Death Domain"
    "Druid" = "Druid"; "MoonCircle" = "Circle of the Moon"; "LandCircle" = "Circle of the Land"; "SporesCircle" = "Circle of Spores"; "StarsCircle" = "Circle of Stars"
}

$LevelZhMap = @{
    "TUT_Avernus_C" = "序章 · 鹦鹉螺"
    "WLD_Main_A" = "第一幕 · 荒野主地图 / 幽暗地域"
    "CRE_Main_A" = "第1.5幕 · 罗斯晨修道院 / 养育间"
    "SCL_Main_A" = "第二幕 · 幽影诅咒之地"
    "BGO_Main_A" = "第三幕 · 利文顿 / 飞龙关"
    "CTY_Main_A" = "第三幕 · 博德之门下城区"
    "IRN_Main_A" = "第三幕 · 钢铁王座"
    "END_Main" = "终章 · 至上真神"
}
$LevelEnMap = @{
    "TUT_Avernus_C" = "Prologue · Nautiloid"
    "WLD_Main_A" = "Act 1 · Wilderness / Underdark"
    "CRE_Main_A" = "Act 1.5 · Rosymorn Monastery / Crèche Y'llek"
    "SCL_Main_A" = "Act 2 · Shadow-Cursed Lands"
    "BGO_Main_A" = "Act 3 · Rivington / Wyrm's Crossing"
    "CTY_Main_A" = "Act 3 · Lower City"
    "IRN_Main_A" = "Act 3 · Iron Throne"
    "END_Main" = "Epilogue · High Hall / Endgame"
}

$SubregionZhMap = @{
    "CAMP_SUB" = "营地"
    "PLA_ZhentDungeon_SUB" = "散塔林会地下室"
    "PLA_Main_A" = "晋升之路"
    "DEN_Main_A" = "翠绿林地"
    "FOR_Main_A" = "染疫村落"
    "FOR_Cellar_SUB" = "染疫村落地下室"
    "GOB_Main_A" = "地精营地"
    "GOB_ThroneRoom_SUB" = "破碎圣所"
    "UND_Main_A" = "幽暗地域"
    "UND_AdamantineForge" = "复仇之炉"
    "HAG_Main_A" = "阳谷湿地"
    "WLD_HagLair_SUB" = "鬼婆巢穴"
    "SCL_LastLight_SUB" = "终焉光芒旅店"
    "SCL_Moonrise_SUB" = "月出之塔"
    "SCL_Gauntlet_SUB" = "莎尔的试炼场"
    "CTY_Sewers_SUB" = "下城区下水道"
}
$SubregionEnMap = @{
    "CAMP_SUB" = "Camp"
    "PLA_ZhentDungeon_SUB" = "Zhentarim Hideout"
    "PLA_Main_A" = "The Risen Road"
    "DEN_Main_A" = "Emerald Grove"
    "FOR_Main_A" = "Blighted Village"
    "FOR_Cellar_SUB" = "Blighted Village Cellar"
    "GOB_Main_A" = "Goblin Camp"
    "GOB_ThroneRoom_SUB" = "Shattered Sanctum"
    "UND_Main_A" = "The Underdark"
    "UND_AdamantineForge" = "Grymforge"
    "HAG_Main_A" = "Sunlit Wetlands"
    "WLD_HagLair_SUB" = "Auntie Ethel's Lair"
    "SCL_LastLight_SUB" = "Last Light Inn"
    "SCL_Moonrise_SUB" = "Moonrise Towers"
    "SCL_Gauntlet_SUB" = "Gauntlet of Shar"
    "CTY_Sewers_SUB" = "Lower City Sewers"
}

$WaypointZhMap = @{
    "WAYP_CHA_Top" = "螺壳舰坠毁海滩"
    "WAYP_CHA_Chapel" = "蔓生废墟"
    "WAYP_DEN_Camp" = "翠绿林地周边"
    "WAYP_FOR_Ruins" = "染疫村落"
    "WAYP_FOR_Bottomless" = "低语深处"
    "WAYP_GOB_Temple" = "地精营地"
    "WAYP_HAG_Swamp" = "阳谷湿地"
    "WAYP_PLA_Toll" = "晋升之路"
    "WAYP_PLA_Tavern" = "渥金的休眠地"
    "WAYP_PLA_ZhentDungeon" = "散塔林会地下室"
    "WAYP_UND_Fort" = "幽暗地域 · 塞伦涅哨站"
    "WAYP_UND_Beach" = "幽暗地域 · 幽暗海滩"
    "WAYP_UND_Myconid" = "幽暗地域 · 蕈人栖息地"
    "WAYP_UND_Sussur" = "幽暗地域 · 轻语树"
    "WAYP_UND_Duergar" = "幽暗地域 · 复仇之炉"
    "WAYP_UND_AdamantineForge" = "幽暗地域 · 古代熔炉"
    "WAYP_CRE_Exterior" = "山隘 · 索姆峡谷"
    "WAYP_CRE_Monastery" = "罗斯晨修道院小径"
    "WAYP_CRE_Creche" = "养育间 · 伊雷珂"
    "WAYP_SCL_Highroad" = "幽影战场"
    "WAYP_SCL_OliverHouse" = "幽影诅咒之地 · 破败广场"
    "WAYP_HAV_Outside" = "终焉光芒旅店"
    "WAYP_TWN_Center" = "雷斯文小镇"
    "WAYP_TWN_Mausoleum" = "大陵寝"
    "WAYP_MOO_TowerExterior" = "月出之塔"
    "WAYP_SHA_Temple" = "莎尔的试炼场"
    "WAYP_SHA_NightsongPrison_Entrance" = "暗影界入口"
    "WAYP_WYR_Rivington" = "利文顿"
    "WAYP_WYR_SharessCaress" = "南翼飞龙关"
    "WAYP_WYR_WyrmRock" = "飞龙岩要塞"
    "WAYP_LOW_StartingArea" = "石化蜥蜴之门"
    "WAYP_LOW_CentralWall" = "下城区中央城墙"
    "WAYP_LOW_CityBeach" = "下城区海滩"
    "WAYP_LOW_BaldursGateArea" = "博德之门广场"
    "WAYP_LOW_DocksArea" = "灰港码头"
    "WAYP_LOW_Cesspool" = "下城区下水道"
    "WAYP_LOW_UndercityRuins" = "底城废墟"
    "WAYP_LOW_BhaalTemple" = "巴尔神殿"
    "WAYP_LOW_CazadorsPalace" = "卡扎多尔宫殿"
    "WAYP_LOW_MorphicPoolDock" = "变形池码头"
}
$WaypointEnMap = @{
    "WAYP_CHA_Top" = "Overgrown Ruins / Beach"
    "WAYP_CHA_Chapel" = "Dank Crypt"
    "WAYP_DEN_Camp" = "Emerald Grove Environs"
    "WAYP_FOR_Ruins" = "Blighted Village"
    "WAYP_FOR_Bottomless" = "Whispering Depths"
    "WAYP_GOB_Temple" = "Goblin Camp"
    "WAYP_HAG_Swamp" = "Putrid Bog / Teahouse"
    "WAYP_PLA_Toll" = "The Risen Road"
    "WAYP_PLA_Tavern" = "Waukeen's Rest"
    "WAYP_PLA_ZhentDungeon" = "Zhentarim Hideout"
    "WAYP_UND_Fort" = "Underdark - Selûnite Outpost"
    "WAYP_UND_Beach" = "Underdark - Beach"
    "WAYP_UND_Myconid" = "Underdark - Myconid Colony"
    "WAYP_UND_Sussur" = "Underdark - Sussur Tree"
    "WAYP_UND_Duergar" = "Underdark - Grymforge"
    "WAYP_UND_AdamantineForge" = "Underdark - Ancient Forge"
    "WAYP_CRE_Exterior" = "Trielta Crags"
    "WAYP_CRE_Monastery" = "Rosymorn Monastery"
    "WAYP_CRE_Creche" = "Crèche Y'llek"
    "WAYP_SCL_Highroad" = "Shadowed Battlefield"
    "WAYP_SCL_OliverHouse" = "Shadow-Cursed Lands - Ruined Battlefield"
    "WAYP_HAV_Outside" = "Last Light Inn"
    "WAYP_TWN_Center" = "Reithwin Town"
    "WAYP_TWN_Mausoleum" = "Grand Mausoleum"
    "WAYP_MOO_TowerExterior" = "Moonrise Towers"
    "WAYP_SHA_Temple" = "Gauntlet of Shar"
    "WAYP_SHA_NightsongPrison_Entrance" = "Verge of the Shadows"
    "WAYP_WYR_Rivington" = "Rivington"
    "WAYP_WYR_SharessCaress" = "South Span of Wyrm's Crossing"
    "WAYP_WYR_WyrmRock" = "Wyrm's Rock Fortress"
    "WAYP_LOW_StartingArea" = "Basilisk Gate"
    "WAYP_LOW_CentralWall" = "Lower City Central Wall"
    "WAYP_LOW_CityBeach" = "Heapside Strand"
    "WAYP_LOW_BaldursGateArea" = "Baldur's Gate"
    "WAYP_LOW_DocksArea" = "Grey Harbour Docks"
    "WAYP_LOW_Cesspool" = "City Sewers"
    "WAYP_LOW_UndercityRuins" = "Undercity Ruins"
    "WAYP_LOW_BhaalTemple" = "Temple of Bhaal"
    "WAYP_LOW_CazadorsPalace" = "Cazador's Dungeon"
    "WAYP_LOW_MorphicPoolDock" = "Morphic Pool"
}

function Read-LsmfGuidStr {
    param([byte[]]$Bytes, [int]$Offset)
    if ($Offset -lt 0 -or ($Offset + 16) -gt $Bytes.Length) { return "" }
    $d = [byte[]]::new(16)
    [Array]::Copy($Bytes, $Offset, $d, 0, 8)
    for ($k = 8; $k -lt 16; $k += 2) {
        $d[$k] = $Bytes[$Offset + $k + 1]
        $d[$k + 1] = $Bytes[$Offset + $k]
    }
    return ([Guid]::new($d)).ToString()
}

function Get-NewAgeEquippedMap {
    param([string]$Base64NewAge)
    if (-not $Base64NewAge) { return $null }
    try {
        $b = [Convert]::FromBase64String($Base64NewAge)
        if ($b.Length -lt 64) { return $null }
        if ($b[0] -ne 0x4C -or $b[1] -ne 0x53 -or $b[2] -ne 0x4D -or $b[3] -ne 0x46) { return $null } # "LSMF"
        $BASE = 48
        $blockOff = [BitConverter]::ToUInt64($b, 16)
        $nameSz   = [BitConverter]::ToUInt32($b, 32)
        $cnt      = [int][BitConverter]::ToUInt16($b, 36)
        if ($cnt -le 0) { return $null }
        $nameBase = $BASE + [int]$blockOff
        $compBase = $nameBase + [int]$nameSz

        $wantedNames = @{
            "core.v0.Level" = $true
            "core.v0.EntityId" = $true
            "game.templates.v0.TemplateComponent" = $true
            "game.inventory.v0.WieldingComponent" = $true
            "game.inventory.v0.MemberComponent" = $true
        }
        $compByName = @{}
        $wantedIdxSet = @{}
        for ($i = 0; $i -lt $cnt; $i++) {
            $off = $compBase + $i * 48
            if (($off + 48) -gt $b.Length) { break }
            $nOff = [int][BitConverter]::ToUInt64($b, $off)
            $nLen = [int][BitConverter]::ToUInt32($b, $off + 8)
            if ($nLen -le 0 -or ($nameBase + $nOff + $nLen) -gt $b.Length) { continue }
            $name = [System.Text.Encoding]::ASCII.GetString($b, $nameBase + $nOff, [Math]::Min($nLen, 200))
            if ($wantedNames.ContainsKey($name)) {
                $esz  = [int][BitConverter]::ToUInt32($b, $off + 24)
                $ecnt = [int][BitConverter]::ToUInt64($b, $off + 32)
                $doff = [int][BitConverter]::ToUInt64($b, $off + 40)
                $compByName[$name] = [pscustomobject]@{ Idx = $i; ElementSize = $esz; Count = $ecnt; DataOff = ($BASE + $doff) }
                $wantedIdxSet[$i] = $true
            }
        }
        $lvl = $compByName["core.v0.Level"]
        $eidComp = $compByName["core.v0.EntityId"]
        $tc = $compByName["game.templates.v0.TemplateComponent"]
        $wgc = $compByName["game.inventory.v0.WieldingComponent"]
        $mc = $compByName["game.inventory.v0.MemberComponent"]
        if (-not $lvl -or -not $eidComp -or -not $tc -or -not $wgc -or -not $mc) { return $null }

        $omStart = $BASE + [int][BitConverter]::ToUInt64($b, $lvl.DataOff + 16)
        $omEnd   = $BASE + [int][BitConverter]::ToUInt64($b, $lvl.DataOff + 24)
        $omCount = [int](($omEnd - $omStart) / 32)
        $compEntities = @{}
        for ($j = 0; $j -lt $omCount; $j++) {
            $p = $omStart + $j * 32
            $idxStart = [BitConverter]::ToUInt64($b, $p)
            $cIdxU64 = [BitConverter]::ToUInt64($b, $p + 16)
            $eCntU64 = [BitConverter]::ToUInt64($b, $p + 24)
            if ($idxStart -ne [UInt64]::MaxValue -and $cIdxU64 -ne [UInt64]::MaxValue -and $eCntU64 -gt 0 -and $cIdxU64 -lt [UInt64]$cnt) {
                $cIdx = [int]$cIdxU64
                if ($wantedIdxSet.ContainsKey($cIdx)) {
                    $eCnt = [int]$eCntU64
                    $arr = [int[]]::new($eCnt)
                    $baseP = $BASE + [int]$idxStart
                    for ($k = 0; $k -lt $eCnt; $k++) { $arr[$k] = [BitConverter]::ToInt32($b, $baseP + $k * 4) }
                    $compEntities[$cIdx] = $arr
                }
            }
        }

        $tcOwners = $compEntities[$tc.Idx]
        if (-not $tcOwners) { return $null }
        $entToTpl = @{}
        for ($k = 0; $k -lt $tc.Count; $k++) {
            $eIdx = $tcOwners[$k]
            $p = $tc.DataOff + $k * $tc.ElementSize
            $strOff = $BASE + [int][BitConverter]::ToUInt64($b, $p)
            $strLen = [int][BitConverter]::ToUInt32($b, $p + 8)
            if ($strLen -gt 0 -and ($strOff + $strLen) -le $b.Length) {
                $entToTpl[$eIdx] = ([System.Text.Encoding]::ASCII.GetString($b, $strOff, $strLen)).ToLowerInvariant()
            }
        }

        $guidToEnt = @{}
        for ($k = 0; $k -lt $eidComp.Count; $k++) {
            $g = Read-LsmfGuidStr $b ($eidComp.DataOff + $k * 16)
            if ($g) {
                if (-not $guidToEnt.ContainsKey($g)) {
                    $guidToEnt[$g] = $k
                } elseif (-not $entToTpl.ContainsKey($guidToEnt[$g]) -and $entToTpl.ContainsKey($k)) {
                    $guidToEnt[$g] = $k
                }
            }
        }

        $mcOwners = $compEntities[$mc.Idx]
        $entToSlot = @{}
        if ($mcOwners) {
            for ($k = 0; $k -lt $mc.Count; $k++) {
                $eIdx = $mcOwners[$k]
                $mdRelOff = [int][BitConverter]::ToUInt64($b, $mc.DataOff + $k * 8)
                $mdAbs = $BASE + $mdRelOff
                if (($mdAbs + 10) -le $b.Length) {
                    $entToSlot[$eIdx] = [int][BitConverter]::ToInt16($b, $mdAbs + 8)
                }
            }
        }

        # Combat equipment slots (exclude 8=underwear, 13-15=wings/horns/overhead, 17-18=camp clothes)
        $slotMetaMap = @{
            0  = @{ zh = "头盔"; en = "Helmet"; key = "head"; order = 1 }
            2  = @{ zh = "披风"; en = "Cloak"; key = "cloak"; order = 2 }
            1  = @{ zh = "护甲"; en = "Armor"; key = "armor"; order = 3 }
            10 = @{ zh = "手套"; en = "Gloves"; key = "gloves"; order = 4 }
            9  = @{ zh = "鞋子"; en = "Boots"; key = "boots"; order = 5 }
            11 = @{ zh = "项链"; en = "Amulet"; key = "amulet"; order = 6 }
            7  = @{ zh = "戒指 1"; en = "Ring 1"; key = "ring1"; order = 7 }
            12 = @{ zh = "戒指 2"; en = "Ring 2"; key = "ring2"; order = 8 }
            3  = @{ zh = "主手"; en = "Main Hand"; key = "main"; order = 9 }
            4  = @{ zh = "副手"; en = "Off Hand"; key = "off"; order = 10 }
            5  = @{ zh = "远程"; en = "Ranged"; key = "ranged"; order = 11 }
            6  = @{ zh = "远程副手"; en = "Ranged Off-Hand"; key = "rangedOff"; order = 12 }
            16 = @{ zh = "乐器"; en = "Instrument"; key = "instrument"; order = 13 }
        }

        $wgcOwners = $compEntities[$wgc.Idx]
        if (-not $wgcOwners) { return $null }
        $byOwnerAndItemTpl = @{}
        for ($k = 0; $k -lt $wgc.Count; $k++) {
            $itemEnt = $wgcOwners[$k]
            $wRef = [int][BitConverter]::ToUInt64($b, $wgc.DataOff + $k * 8)
            $wGuid = Read-LsmfGuidStr $b ($BASE + $wRef)
            if (-not $wGuid -or -not $guidToEnt.ContainsKey($wGuid)) { continue }
            $wEnt = $guidToEnt[$wGuid]
            $wTpl = $entToTpl[$wEnt]
            $iTpl = $entToTpl[$itemEnt]
            if (-not $wTpl -or -not $iTpl) { continue }
            if (-not $entToSlot.ContainsKey($itemEnt)) { continue }
            $slotNum = $entToSlot[$itemEnt]
            if (-not $slotMetaMap.ContainsKey($slotNum)) { continue }
            $pairKey = "$wTpl|$iTpl"
            if (-not $byOwnerAndItemTpl.ContainsKey($pairKey)) {
                $byOwnerAndItemTpl[$pairKey] = New-Object System.Collections.Generic.Queue[object]
            }
            $byOwnerAndItemTpl[$pairKey].Enqueue($slotMetaMap[$slotNum])
        }
        return $byOwnerAndItemTpl
    } catch {
        return $null
    }
}

function Parse-SingleSave {
    param([string]$LsvFile, [switch]$ForceParse)
    if (-not (Test-Path $LsvFile)) { throw "Save file not found: $LsvFile" }
    $fi = Get-Item $LsvFile
    $key = Get-CacheKey $fi
    $workDir = Join-Path $CacheDir $key
    $parsedJsonPath = Join-Path $workDir "parsed.json"

    if ((-not $ForceParse) -and (Test-Path $parsedJsonPath)) {
        try {
            $cachedObj = [System.IO.File]::ReadAllText($parsedJsonPath, $Utf8NoBom) | ConvertFrom-Json
            if ($cachedObj -and $cachedObj.PSObject.Properties["schemaVersion"] -and [int]$cachedObj.schemaVersion -ge 26) {
                return $cachedObj
            }
        } catch {}
    }

    New-Item -ItemType Directory -Force -Path $workDir | Out-Null
    $toolOut = @()
    $toolExit = 0
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try {
        if (Test-Path $SaveToolExe) {
            $toolOut = & $SaveToolExe parse $LsvFile $workDir $DataDir 2>&1
            $toolExit = $LASTEXITCODE
        } else {
            $dotnetBin = $null
            $cmdDotnet = Get-Command dotnet -ErrorAction SilentlyContinue
            if ($cmdDotnet) {
                $dotnetBin = $cmdDotnet.Source
            } else {
                $fallbackDotnet = Join-Path $env:ProgramFiles "dotnet\dotnet.exe"
                if (Test-Path $fallbackDotnet) { $dotnetBin = $fallbackDotnet }
            }
            if (-not $dotnetBin) {
                throw "未检测到 .NET 8 运行时（未找到 dotnet 命令），请执行：winget install Microsoft.DotNet.Runtime.8 （或安装 .NET 8.0 Desktop Runtime x64），安装完成后关闭黑框并重新启动工作台。"
            }
            $toolOut = & $dotnetBin exec --roll-forward LatestMajor $SaveToolDll parse $LsvFile $workDir $DataDir 2>&1
            $toolExit = $LASTEXITCODE
        }
    } finally {
        $ErrorActionPreference = $prevEap
    }
    if ($toolExit -ne 0) {
        $toolText = ($toolOut | ForEach-Object { [string]$_ }) -join "`n"
        if ($toolExit -eq -2147450730 -or $toolExit -eq -2147450750 -or $toolText -match 'You must install or update \.NET|FrameworkMissingFailure|was not found') {
            throw "缺少 .NET 8 运行时 (错误码 $toolExit / 0x80008096)，请执行：winget install Microsoft.DotNet.Runtime.8 （或安装 .NET 8.0 Desktop Runtime x64；已安装的话请关闭旧窗口后重新运行 启动存档工作台.bat）。"
        }
        $detailTail = if ($toolText) { " — $toolText" } else { "" }
        throw "Bg3SaveTool 解析失败 (exit code $toolExit)$detailTail"
    }

    return ([System.IO.File]::ReadAllText($parsedJsonPath, $Utf8NoBom) | ConvertFrom-Json)
}

function Parse-SingleSaveLegacyFallback {
    param([string]$LsvFile)
    $fi = Get-Item $LsvFile
    $key = Get-CacheKey $fi
    $workDir = Join-Path $CacheDir $key

    $dict = Get-GameDict
    $guide = Get-GuideChecklist

    # 1. Read SaveInfo.json
    $saveInfoPath = Join-Path $workDir "SaveInfo.json"
    $saveInfo = [System.IO.File]::ReadAllText($saveInfoPath, $Utf8NoBom) | ConvertFrom-Json

    # 2. Read meta.lsx
    $metaPath = Join-Path $workDir "meta.lsx"
    [xml]$metaXml = [System.IO.File]::ReadAllText($metaPath, $Utf8NoBom)
    $metaNode = $metaXml.save.region.node.children.node
    $metaAttrs = @{}
    foreach ($a in $metaNode.attribute) { $metaAttrs[$a.id] = $a.value }

    $saveTimeStr = $fi.LastWriteTime.ToString("yyyy-MM-dd HH:mm:ss")
    if ($metaAttrs.ContainsKey("SaveTime") -and [int64]$metaAttrs["SaveTime"] -gt 0) {
        $epoch = [DateTimeOffset]::FromUnixTimeSeconds([int64]$metaAttrs["SaveTime"]).ToLocalTime()
        $saveTimeStr = $epoch.ToString("yyyy-MM-dd HH:mm:ss")
    }
    $playSec = 0
    if ($metaAttrs.ContainsKey("TimeStamp")) { $playSec = [int]$metaAttrs["TimeStamp"] }
    $hrs = [int][Math]::Floor($playSec / 3600)
    $mins = [int][Math]::Floor(($playSec % 3600) / 60)
    $playStr = "{0}时{1:D2}分" -f $hrs, $mins
    $playStrEn = "{0}h {1:D2}m" -f $hrs, $mins

    $mods = @()
    $modDescs = $metaNode.SelectNodes(".//node[@id='ModuleShortDesc']")
    foreach ($md in $modDescs) {
        $mName = ""; $mFolder = ""; $mUuid = ""
        foreach ($a in $md.attribute) {
            if ($a.id -eq "Name") { $mName = $a.value }
            elseif ($a.id -eq "Folder") { $mFolder = $a.value }
            elseif ($a.id -eq "UUID") { $mUuid = $a.value }
        }
        if ($mName -and $mName -notin @("GustavX", "HonourX", "Gustav", "GustavDev", "Shared", "SharedDev")) {
            $mods += [ordered]@{ name = $mName; folder = $mFolder; uuid = $mUuid }
        }
    }

    # Build active party list from SaveInfo.json (exclude summoned familiars/companions like Shovel so they never crowd out 4 heroes)
    $party = @()
    $partySummons = @()
    $partyAnchors = @()
    $quasitSummoned = $false
    $idx = 0
    foreach ($ch in $saveInfo."Active Party".Characters) {
        $orig = $ch.Origin
        if ($orig -eq "QUEST_FOR_QuasitSummon") { $quasitSummoned = $true }
        $clsRaw = @($ch.Classes | Where-Object { $_ -and $_.Main })
        $isSummon = ($orig -eq "QUEST_FOR_QuasitSummon") -or ($clsRaw.Count -eq 0) -or ($orig -match '^(QUEST_|SUMMON_|CAMP_Scratch|TUT_Devourer)')
        $pos = @([double]$ch.Position[0], [double]$ch.Position[1], [double]$ch.Position[2])
        if ($isSummon) {
            $sName = if ($OriginZhMap.ContainsKey($orig)) { $OriginZhMap[$orig] } else { $orig }
            $sNameEn = if ($OriginEnMap.ContainsKey($orig)) { $OriginEnMap[$orig] } else { $orig }
            $partySummons += [ordered]@{ origin = $orig; name = $sName; nameEn = $sNameEn; level = [int]$ch.Level; pos = $pos }
            $partyAnchors += @{ label = $sName; labelEn = $sNameEn; kind = "party_summon"; pos = $pos }
            continue
        }
        $zhName = if ($idx -eq 0 -and $metaAttrs["LeaderName"]) { $metaAttrs["LeaderName"] } elseif ($OriginZhMap.ContainsKey($orig)) { $OriginZhMap[$orig] } else { $orig }
        $enName = if ($idx -eq 0 -and $metaAttrs["LeaderName"]) { $metaAttrs["LeaderName"] } elseif ($OriginEnMap.ContainsKey($orig)) { $OriginEnMap[$orig] } else { $orig }
        $clsList = @()
        $clsEnList = @()
        $baseClsList = @()
        foreach ($cl in $clsRaw) {
            $mZh = if ($ClassZhMap.ContainsKey($cl.Main)) { $ClassZhMap[$cl.Main] } else { $cl.Main }
            $mEn = if ($ClassEnMap.ContainsKey($cl.Main)) { $ClassEnMap[$cl.Main] } else { $cl.Main }
            $sZh = if ($cl.Sub -and $ClassZhMap.ContainsKey($cl.Sub)) { $ClassZhMap[$cl.Sub] } elseif ($cl.Sub) { $cl.Sub } else { "" }
            $sEn = if ($cl.Sub -and $ClassEnMap.ContainsKey($cl.Sub)) { $ClassEnMap[$cl.Sub] } elseif ($cl.Sub) { $cl.Sub } else { "" }
            if ($sZh) { $clsList += "$mZh($sZh)" } else { $clsList += $mZh }
            if ($sEn) { $clsEnList += "$mEn ($sEn)" } else { $clsEnList += $mEn }
            if ($mZh -and ($baseClsList -notcontains $mZh)) { $baseClsList += $mZh }
        }
        $party += [ordered]@{
            index = $idx
            origin = $orig
            name = $zhName
            nameEn = $enName
            race = $ch.Race
            level = [int]$ch.Level
            xpLevel = [int]$ch."Experience Points (Current level)"
            xpTotal = [int]$ch."Experience Points (Total)"
            subregion = $ch.Subregion
            subregionZh = if ($SubregionZhMap.ContainsKey($ch.Subregion)) { $SubregionZhMap[$ch.Subregion] } else { $ch.Subregion }
            subregionEn = if ($SubregionEnMap.ContainsKey($ch.Subregion)) { $SubregionEnMap[$ch.Subregion] } else { $ch.Subregion }
            classes = ($clsList -join " / ")
            classesEn = ($clsEnList -join " / ")
            baseClasses = @($baseClsList)
            pos = $pos
        }
        $partyAnchors += @{ label = $zhName; labelEn = $enName; kind = "party"; pos = $pos }
        $idx++
    }

    # 3. Stream-parse Globals.lsx for Characters (camp companions), Items, RegisteredWaypoints, Journal
    $globalsPath = Join-Path $workDir "Globals.lsx"
    $sr = New-Object System.IO.StreamReader($globalsPath, $Utf8NoBom)

    $region = ""
    $rawChars = New-Object System.Collections.ArrayList
    $rawItems = New-Object System.Collections.ArrayList
    $waypoints = New-Object System.Collections.ArrayList
    $wpByGuid = @{}
    $wpTreeInit = @{}
    $jLines = New-Object System.Collections.Generic.List[string]

    # State variables for fast single-pass parsing
    $inCharNode = $false; $charDepth = 0; $cPos = ""; $cTpl = ""; $cLvl = ""; $cFlags = ""; $cStatuses = New-Object System.Collections.ArrayList; $statusMetaDepth = 0
    $inItemNode = $false; $itemDepth = 0; $iPos = ""; $iStats = ""; $iTpl = ""; $iType = ""; $iLvl = ""; $iAmt = 1
    $inRegWp = $false; $rwName = ""; $rwGuid = ""
    $anubisTreeIdx = -1; $inWpState = $false; $inAnubisComp = $false; $acHandle = ""; $acTree = -1; $acCfg = ""
    $capJournal = $false
    $newAgeB64 = ""

    while ($null -ne ($line = $sr.ReadLine())) {
        $t = $line.Trim()
        if ($t.StartsWith('<region id="')) {
            if ($t -match '<region id="([^"]+)"') {
                $region = $Matches[1]
                if ($region -eq "Journal") {
                    $capJournal = $true
                    $jLines.Add('<?xml version="1.0" encoding="utf-8"?>')
                    $jLines.Add($line)
                }
            }
            continue
        }
        if ($t -eq "</region>") {
            if ($capJournal) { $jLines.Add($line); $capJournal = $false }
            $region = ""
            continue
        }

        if ($capJournal) {
            $jLines.Add($line)
            continue
        }
        if ($region -eq "NewAge") {
            if (-not $newAgeB64 -and $t -match 'id="NewAge"[^>]*value="([^"]+)"') {
                $newAgeB64 = $Matches[1]
            }
            continue
        }

        if ($region -eq "Characters") {
            # Match <node id="Character">
            if (-not $inCharNode) {
                if ($t -eq '<node id="Character">') {
                    $inCharNode = $true; $charDepth = 1; $cPos = ""; $cTpl = ""; $cLvl = ""; $cFlags = ""; $cStatuses.Clear(); $statusMetaDepth = 0
                }
            } else {
                if ($t.StartsWith("<node ") -and -not $t.EndsWith("/>")) {
                    $charDepth++
                    if ($statusMetaDepth -gt 0) { $statusMetaDepth++ }
                    elseif ($t -eq '<node id="StatusMeta">') { $statusMetaDepth = 1 }
                }
                elseif ($t -eq "</node>") {
                    if ($statusMetaDepth -gt 0) { $statusMetaDepth-- }
                    $charDepth--
                    if ($charDepth -eq 0) {
                        $inCharNode = $false
                        if ($cPos -and $cTpl) {
                            $v = Parse-Vec3 $cPos
                            if ($v) {
                                [void]$rawChars.Add([pscustomobject]@{ tpl = $cTpl; pos = $v; lvl = $cLvl; flags = $cFlags; statuses = @($cStatuses | Select-Object -Unique) })
                            }
                        }
                    }
                } elseif ($charDepth -eq 1 -and $t.StartsWith("<attribute ")) {
                    if ($t -match 'id="Translate"[^>]*value="([^"]+)"') { $cPos = $Matches[1] }
                    elseif ($t -match 'id="CurrentTemplate"[^>]*value="([^"]+)"') { $cTpl = $Matches[1] }
                    elseif ($t -match 'id="Level"[^>]*value="([^"]*)"') { $cLvl = $Matches[1] }
                    elseif ($t -match 'id="Flags"[^>]*value="([^"]*)"') { $cFlags = $Matches[1] }
                } elseif ($statusMetaDepth -eq 1 -and $t -match 'id="ID"[^>]*value="([^"]+)"') {
                    [void]$cStatuses.Add($Matches[1])
                }
            }
        }
        elseif ($region -eq "Items") {
            if (-not $inItemNode) {
                if ($t -eq '<node id="Item">') {
                    $inItemNode = $true; $itemDepth = 1; $iPos = ""; $iStats = ""; $iTpl = ""; $iType = ""; $iLvl = ""; $iAmt = 1
                }
            } else {
                if ($t.StartsWith("<node ") -and -not $t.EndsWith("/>")) { $itemDepth++ }
                elseif ($t -eq "</node>") {
                    $itemDepth--
                    if ($itemDepth -eq 0) {
                        $inItemNode = $false
                        if ($iStats -or $iTpl) {
                            $v = Parse-Vec3 $iPos
                            [void]$rawItems.Add([pscustomobject]@{ stats = $iStats; tpl = $iTpl; type = $iType; lvl = $iLvl; pos = $v; amount = $iAmt })
                        }
                    }
                } elseif ($itemDepth -eq 1 -and $t.StartsWith("<attribute ")) {
                    if ($t -match 'id="Translate"[^>]*value="([^"]+)"') { $iPos = $Matches[1] }
                    elseif ($t -match 'id="Stats"[^>]*value="([^"]*)"') { $iStats = $Matches[1] }
                    elseif ($t -match 'id="CurrentTemplate"[^>]*value="([^"]*)"') { $iTpl = $Matches[1] }
                    elseif ($t -match 'id="ItemType"[^>]*value="([^"]*)"') { $iType = $Matches[1] }
                    elseif ($t -match 'id="Level"[^>]*value="([^"]*)"') { $iLvl = $Matches[1] }
                    elseif ($t -match 'id="Amount"[^>]*value="(\d+)"') { $iAmt = [Math]::Max(1, [int]$Matches[1]) }
                }
            }
        }
        elseif ($region -eq "RegisteredWaypoints") {
            if ($t -eq '<node id="RegisteredWaypoint">') { $inRegWp = $true; $rwName = ""; $rwGuid = "" }
            elseif ($inRegWp) {
                if ($t -eq "</node>") {
                    $inRegWp = $false
                    if ($rwGuid -and $rwName) { $wpByGuid[$rwGuid] = $rwName }
                } elseif ($t -match 'id="WaypointName"[^>]*value="([^"]+)"') { $rwName = $Matches[1] }
                elseif ($t -match 'id="WaypointObject"[^>]*value="([^"]+)"') { $rwGuid = $Matches[1] }
            }
        }
        elseif ($region -eq "AnubisFramework") {
            if ($t -eq '<node id="Tree">') { $anubisTreeIdx++; $inWpState = $false }
            elseif ($t -match 'id="Path"[^>]*value="DefaultItem\.nodes\.Idle\.WaypointShrine"') { $inWpState = $true }
            elseif ($inWpState -and $t -match 'id="Initialized"[^>]*value="([^"]+)"') {
                if ($Matches[1] -eq "True") { $wpTreeInit[$anubisTreeIdx] = $true }
                $inWpState = $false
            }
            elseif ($t -eq '<node id="Component">') { $inAnubisComp = $true; $acHandle = ""; $acTree = -1; $acCfg = "" }
            elseif ($inAnubisComp) {
                if ($t -eq "</node>") {
                    $inAnubisComp = $false
                    if ($acCfg -eq "WaypointShrine" -and $wpTreeInit.ContainsKey($acTree) -and $wpByGuid.ContainsKey($acHandle)) {
                        [void]$waypoints.Add($wpByGuid[$acHandle])
                    }
                } elseif ($t -match 'id="Handle"[^>]*value="([^"]+)"') { $acHandle = $Matches[1] }
                elseif ($t -match 'id="TreeIndex"[^>]*value="([^"]+)"') { $acTree = [int]$Matches[1] }
                elseif ($t -match 'id="ConfigName"[^>]*value="([^"]+)"') { $acCfg = $Matches[1] }
            }
        }
    }
    $sr.Dispose()

    # Parse captured Journal XML snippet cleanly in single pass (no second file read!)
    $questCategories = @{}
    $questsList = @()
    if ($jLines.Count -gt 2) {
        [xml]$jXml = ($jLines -join "`n")
        foreach ($qc in $jXml.SelectNodes("//node[@id='QuestCategory']")) {
            $qid = ($qc.attribute | Where-Object { $_.id -eq "QuestID" }).value
            $cid = ($qc.attribute | Where-Object { $_.id -eq "CategoryID" }).value
            if ($qid) { $questCategories[$qid] = $cid }
        }
        foreach ($qp in $jXml.SelectNodes("//node[@id='QuestsProgress']")) {
            $qid = ($qp.attribute | Where-Object { $_.id -eq "MapKey" }).value
            $qNode = $qp.SelectSingleNode(".//node[@id='Quest']")
            if (-not $qid -or -not $qNode) { continue }
            $unlocked = (($qNode.attribute | Where-Object { $_.id -eq "QuestUnlocked" }).value -eq "True")
            $disabled = (($qNode.attribute | Where-Object { $_.id -eq "QuestDisabled" }).value -eq "True")
            $objId = ($qNode.attribute | Where-Object { $_.id -eq "ObjectiveID" }).value
            $stepId = ($qNode.attribute | Where-Object { $_.id -eq "UnlockedByStepID" }).value
            $steps = @()
            foreach ($stNode in $qNode.SelectNodes(".//node[@id='QuestUnlockedSteps']")) {
                $sv = ($stNode.attribute | Where-Object { $_.id -eq "QuestUnlockedSteps" }).value
                if ($sv) { $steps += $sv }
            }
            $cat = if ($questCategories.ContainsKey($qid)) { $questCategories[$qid] } else { "" }
            $qMeta = $dict.quests.$qid
            $qTitle = if ($qMeta -and $qMeta.title) { $qMeta.title } else { $qid }
            $qTitleEn = if ($qMeta -and $qMeta.titleEn) { $qMeta.titleEn } else { $qid }
            $stepDetails = @()
            foreach ($sKey in $steps) {
                $sDesc = ""
                $sDescEn = ""
                if ($qMeta -and $qMeta.steps -and $qMeta.steps.$sKey) {
                    $sDesc = $qMeta.steps.$sKey.desc
                    if ($qMeta.steps.$sKey.descEn) { $sDescEn = $qMeta.steps.$sKey.descEn }
                }
                $stepDetails += [ordered]@{ id = $sKey; desc = $sDesc; descEn = $sDescEn }
            }
            $curDesc = ""
            $curDescEn = ""
            if ($stepId -and $qMeta -and $qMeta.steps -and $qMeta.steps.$stepId) {
                $curDesc = $qMeta.steps.$stepId.desc
                if ($qMeta.steps.$stepId.descEn) { $curDescEn = $qMeta.steps.$stepId.descEn }
            }
            $status = if ($cat -eq "CompletedQuests") { "completed" } elseif ($disabled) { "disabled" } elseif ($unlocked) { "active" } else { "hidden" }
            $questsList += [ordered]@{
                id = $qid
                title = $qTitle
                titleEn = $qTitleEn
                category = $cat
                protoCat = if ($qMeta) { $qMeta.cat } else { "" }
                status = $status
                unlocked = $unlocked
                disabled = $disabled
                objectiveId = $objId
                currentStep = $stepId
                currentDesc = $curDesc
                currentDescEn = $curDescEn
                steps = $steps
                stepDetails = $stepDetails
            }
        }
    }

    # Find Camp Chests (OBJ_ImmutableContainer) & Camp Companions
    $campChests = @($rawItems | Where-Object { $_.stats -eq "OBJ_ImmutableContainer" -and $null -ne $_.pos })
    $knownCompTpls = @{
        "3ed74f06-3c60-42dc-83f6-f034cb47c679" = "影心 (营地)"
        "2ac51f22-e357-4639-b81d-022d462c8c6a" = "影心 (营地)"
        "2c76687d-93a2-477b-8b18-8a14b549304c" = "卡菈克 (营地)"
        "3ab0a797-0904-47cb-955d-cdc3ec32409c" = "卡菈克 (营地)"
        "c7c13742-bacd-460a-8f65-f864fe41f255" = "阿斯代伦 (营地)"
        "5614c25e-0213-479f-864c-e95895adb30f" = "阿斯代伦 (营地)"
        "ad9af97d-75da-406a-ae13-7071c563f604" = "盖尔 (营地)"
        "7d427a86-81f0-418d-a32a-3b5676c86bfa" = "盖尔 (营地)"
        "58a69333-40bf-8358-1d17-fff240d7fb12" = "莱埃泽尔 (营地)"
        "3a0351bd-0b2f-4fbf-84a6-30ad80bb3100" = "莱埃泽尔 (营地)"
        "159cdf9e-6665-4450-9375-8494e233b0e4" = "威尔 (营地)"
        "7ea87604-e604-4a6d-a7ac-b7b2f293c000" = "威尔 (营地)"
        "c774d764-4a17-48dc-b470-32ace9ce447d" = "威尔 (营地)"
        "7628bc0e-52b8-42a7-856a-13a6fd413323" = "哈尔辛 (营地)"
        "25721313-0c15-4935-8176-9f134385451b" = "明萨拉 (营地)"
        "91b6b200-7d00-4d62-8dc9-99e8339dfa1a" = "贾希拉 (营地)"
        "0de603c5-42e2-4811-9dad-f652de080eba" = "明斯克 (营地)"
        # 12 Withers Hirelings (Entity & Stats Template UUIDs)
        "7bed07ee-d1db-498d-bbfd-600ddf04676e" = "埃尔德拉·卢斯琳 (雇佣兵)"
        "aa621720-3722-43e2-98ca-4feb12c238fc" = "埃尔德拉·卢斯琳 (雇佣兵)"
        "4d3c9cb3-ca34-46ba-9c81-44081270bfde" = "布里安娜·亮脊 (雇佣兵)"
        "85b629ca-bcb9-4729-8400-615dc97e7a76" = "布里安娜·亮脊 (雇佣兵)"
        "12e541ac-1eb3-4b8c-a8b8-95263e30b217" = "泽努斯·菲尔塞尔 (雇佣兵)"
        "49f522f8-9ac9-431e-ab39-a45e38e222c2" = "达丹 (雇佣兵)"
        "d61d12ad-dc80-4805-8c6e-fb876da196cd" = "瓦兰娜·繁日 (雇佣兵)"
        "d9401d40-453b-4512-84ee-d1c6ab29afea" = "瓦兰娜·繁日 (雇佣兵)"
        "0b149cab-4438-467a-953d-8697535b953d" = "辛娜·吉斯 (雇佣兵)"
        "481bdfb0-104b-4f30-9ec0-dbc09d8bc502" = "辛娜·吉斯 (雇佣兵)"
        "244e782b-a99c-444a-bd8d-d356c26c2902" = "科兹 (雇佣兵)"
        "0488a406-402c-4bd1-ba38-63b28c112d8d" = "维里尔·文基尔 (雇佣兵)"
        "15e83382-c44d-447d-874e-5426e8ed7694" = "维里尔·文基尔 (雇佣兵)"
        "e4818484-7ee4-466b-82b3-60bbd7b2ff8f" = "玛达拉·死眼 (雇佣兵)"
        "6df14611-1da5-4f2a-9300-ff74778d49b4" = "玛达拉·死眼 (雇佣兵)"
        "097aa418-eda5-47f9-867f-29a4339be03e" = "杰斯林 (雇佣兵)"
        "1215e534-4fe5-4ea1-a449-8f2307e1939c" = "杰斯林 (雇佣兵)"
        "ee3f1f8d-f2d1-43f2-aba0-72cacafce03c" = "克莉·德里克 (雇佣兵)"
        "8864a654-b9fa-4513-8a77-7fc50e2b3647" = "克莉·德里克 (雇佣兵)"
        "2c8c93f0-898b-42d6-b2ca-cf4922852632" = "福泽朗普爵士 (雇佣兵)"
        "3d24f5eb-7220-4e00-bc02-3e6ac819ac26" = "福泽朗普爵士 (雇佣兵)"
    }

    $knownCompEnTpls = @{
        "3ed74f06-3c60-42dc-83f6-f034cb47c679" = "Shadowheart (Camp)"; "2ac51f22-e357-4639-b81d-022d462c8c6a" = "Shadowheart (Camp)"
        "2c76687d-93a2-477b-8b18-8a14b549304c" = "Karlach (Camp)"; "3ab0a797-0904-47cb-955d-cdc3ec32409c" = "Karlach (Camp)"
        "c7c13742-bacd-460a-8f65-f864fe41f255" = "Astarion (Camp)"; "5614c25e-0213-479f-864c-e95895adb30f" = "Astarion (Camp)"
        "ad9af97d-75da-406a-ae13-7071c563f604" = "Gale (Camp)"; "7d427a86-81f0-418d-a32a-3b5676c86bfa" = "Gale (Camp)"
        "58a69333-40bf-8358-1d17-fff240d7fb12" = "Lae'zel (Camp)"; "3a0351bd-0b2f-4fbf-84a6-30ad80bb3100" = "Lae'zel (Camp)"
        "159cdf9e-6665-4450-9375-8494e233b0e4" = "Wyll (Camp)"; "7ea87604-e604-4a6d-a7ac-b7b2f293c000" = "Wyll (Camp)"; "c774d764-4a17-48dc-b470-32ace9ce447d" = "Wyll (Camp)"
        "7628bc0e-52b8-42a7-856a-13a6fd413323" = "Halsin (Camp)"
        "25721313-0c15-4935-8176-9f134385451b" = "Minthara (Camp)"
        "91b6b200-7d00-4d62-8dc9-99e8339dfa1a" = "Jaheira (Camp)"
        "0de603c5-42e2-4811-9dad-f652de080eba" = "Minsc (Camp)"
        "7bed07ee-d1db-498d-bbfd-600ddf04676e" = "Eldra Luthrinn (Hireling)"; "aa621720-3722-43e2-98ca-4feb12c238fc" = "Eldra Luthrinn (Hireling)"
        "4d3c9cb3-ca34-46ba-9c81-44081270bfde" = "Brinna Brightsong (Hireling)"; "85b629ca-bcb9-4729-8400-615dc97e7a76" = "Brinna Brightsong (Hireling)"
        "12e541ac-1eb3-4b8c-a8b8-95263e30b217" = "Zenith Feur'sel (Hireling)"
        "49f522f8-9ac9-431e-ab39-a45e38e222c2" = "Danton (Hireling)"
        "d61d12ad-dc80-4805-8c6e-fb876da196cd" = "Varanna Sunblossom (Hireling)"; "d9401d40-453b-4512-84ee-d1c6ab29afea" = "Varanna Sunblossom (Hireling)"
        "0b149cab-4438-467a-953d-8697535b953d" = "Sina'zith (Hireling)"; "481bdfb0-104b-4f30-9ec0-dbc09d8bc502" = "Sina'zith (Hireling)"
        "244e782b-a99c-444a-bd8d-d356c26c2902" = "Kree Derryck (Hireling)"
        "0488a406-402c-4bd1-ba38-63b28c112d8d" = "Verill Wenckier (Hireling)"; "15e83382-c44d-447d-874e-5426e8ed7694" = "Verill Wenckier (Hireling)"
        "e4818484-7ee4-466b-82b3-60bbd7b2ff8f" = "Maddala Deadeye (Hireling)"; "6df14611-1da5-4f2a-9300-ff74778d49b4" = "Maddala Deadeye (Hireling)"
        "097aa418-eda5-47f9-867f-29a4339be03e" = "Jacelyn (Hireling)"; "1215e534-4fe5-4ea1-a449-8f2307e1939c" = "Jacelyn (Hireling)"
        "ee3f1f8d-f2d1-43f2-aba0-72cacafce03c" = "Kerz (Hireling)"; "8864a654-b9fa-4513-8a77-7fc50e2b3647" = "Kerz (Hireling)"
        "2c8c93f0-898b-42d6-b2ca-cf4922852632" = "Sir Fuzzalump (Hireling)"; "3d24f5eb-7220-4e00-bc02-3e6ac819ac26" = "Sir Fuzzalump (Hireling)"
    }

    $anchors = New-Object System.Collections.ArrayList
    foreach ($pa in $partyAnchors) {
        $paTpl = ""
        foreach ($rc in $rawChars) {
            if ((Get-Dist3 $rc.pos $pa.pos) -lt 0.2 -and $rc.tpl) { $paTpl = ([string]$rc.tpl).ToLowerInvariant(); break }
        }
        $pa["tpl"] = $paTpl
        [void]$anchors.Add($pa)
    }
    $ccIdx = 1
    foreach ($cc in $campChests) {
        [void]$anchors.Add(@{ label = "营地旅人箱"; labelEn = "Traveller's Chest (Camp)"; kind = "camp_chest"; pos = $cc.pos; tpl = "" })
        $ccIdx++
    }
    foreach ($rc in $rawChars) {
        if ($rc.lvl -eq "SYS_Hirelings") { continue }
        $isActive = $false
        foreach ($pa in $partyAnchors) {
            if ((Get-Dist3 $rc.pos $pa.pos) -lt 0.2) { $isActive = $true; break }
        }
        if ($isActive) { continue }
        $nearCamp = $false
        foreach ($cc in $campChests) {
            if ((Get-Dist3 $rc.pos $cc.pos) -lt 90.0) { $nearCamp = $true; break }
        }
        if ($nearCamp) {
            $lbl = $null
            $lblEn = $null
            if ($knownCompTpls.ContainsKey($rc.tpl)) {
                $lbl = $knownCompTpls[$rc.tpl]
                $lblEn = if ($knownCompEnTpls.ContainsKey($rc.tpl)) { $knownCompEnTpls[$rc.tpl] } else { $lbl }
            } elseif ($dict.charsByTpl.($rc.tpl)) {
                $lbl = "$($dict.charsByTpl.($rc.tpl).zh) (营地)"
                $enBase = if ($dict.charsByTpl.($rc.tpl).en) { $dict.charsByTpl.($rc.tpl).en } else { $dict.charsByTpl.($rc.tpl).zh }
                $lblEn = "$enBase (Camp)"
            }
            if ($lbl) {
                [void]$anchors.Add(@{ label = $lbl; labelEn = $lblEn; kind = "camp_companion"; pos = $rc.pos; tpl = ([string]$rc.tpl).ToLowerInvariant() })
            }
        }
    }

    $newAgeEquippedMap = Get-NewAgeEquippedMap -Base64NewAge $newAgeB64
    $hasEquippedDetection = ($null -ne $newAgeEquippedMap)

    # Attribute items to Party / Camp vs World
    $ownedItems = New-Object System.Collections.ArrayList
    $ownedByStats = @{}   # stats -> list of owners
    $worldByStats = @{}   # stats -> list of world locations
    $infernalIronOwned = 0
    $mithralOreOwned = 0
    $quasitScrollOwned = 0

    foreach ($it in $rawItems) {
        if (-not $it.stats) { continue }
        $ownerLabel = $null
        $ownerLabelEn = $null
        $ownerKind = "world"
        $ownerTpl = ""
        if ($null -ne $it.pos) {
            $bestDist = 0.25
            foreach ($anc in $anchors) {
                $d = Get-Dist3 $it.pos $anc.pos
                if ($d -lt $bestDist) {
                    $bestDist = $d
                    $ownerLabel = $anc.label
                    $ownerLabelEn = if ($anc.labelEn) { $anc.labelEn } else { $anc.label }
                    $ownerKind = $anc.kind
                    $ownerTpl = if ($anc.tpl) { $anc.tpl } else { "" }
                }
            }
        }

        $sMeta = $dict.itemsByStats.($it.stats)
        $tMeta = if ($it.tpl) { $dict.itemsByTpl.($it.tpl) } else { $null }
        $zhName = if ($sMeta -and $sMeta.zh) { $sMeta.zh } elseif ($tMeta -and $tMeta.zh) { $tMeta.zh } else { $it.stats }
        $enName = if ($sMeta -and $sMeta.en) { $sMeta.en } elseif ($tMeta -and $tMeta.en) { $tMeta.en } else { $it.stats }
        $rarity = if ($sMeta -and $sMeta.rarity) { $sMeta.rarity } else { "" }

        if ($ownerKind -ne "world") {
            if (-not $ownedByStats.ContainsKey($it.stats)) { $ownedByStats[$it.stats] = New-Object System.Collections.ArrayList }
            [void]$ownedByStats[$it.stats].Add($ownerLabel)
            # Upgraded / quest-evolved item aliases so upgraded items still count as owned
            if ($it.stats -in @("WYR_MonkAmulet_Amulet_AfterCombat","WYR_MonkAmulet_Amulet_NoGhost")) {
                if (-not $ownedByStats.ContainsKey("UND_MonkAmulet_Amulet")) { $ownedByStats["UND_MonkAmulet_Amulet"] = New-Object System.Collections.ArrayList }
                [void]$ownedByStats["UND_MonkAmulet_Amulet"].Add($ownerLabel)
            }
            $amt = if ($it.amount -gt 0) { [int]$it.amount } else { 1 }
            if ($it.stats -in @("OBJ_InfernalPlate","OBJ_InfernalPlate_B","OBJ_InfernalPlate_C")) { $infernalIronOwned += $amt }
            elseif ($it.stats -eq "UNI_PUZ_MithralOre") { $mithralOreOwned += $amt }
            elseif ($it.stats -eq "OBJ_Scroll_SummonQuasit") { $quasitScrollOwned += $amt }
            # Filter out clutter like generic keys/junk unless magic/unique/notable
            $isNotable = ($it.type -eq "Unique") -or ($rarity -in @("Uncommon","Rare","VeryRare","Legendary")) -or ($it.stats -match "^(MAG_|UNI_|ORI_|DEN_|GOB_|PLA_|FOR_|UND_|CRE_|SHA_|WYR_|LOW_|SCL_|TWN_|HAV_|MOO_|ACT1_|QUEST_|HAG_)")
            if ($isNotable -and $it.stats -notmatch "^(OBJ_|CONS_|FOOD_|ALCH_|LOOT_|ARM_Camp_|ARM_Underwear_)") {
                $isEq = $false
                $eqSlot = ""
                $eqSlotEn = ""
                $eqKey = ""
                $eqOrder = 99
                if ($hasEquippedDetection -and $ownerTpl -and $it.tpl) {
                    $pairKey = "$ownerTpl|$(([string]$it.tpl).ToLowerInvariant())"
                    if ($newAgeEquippedMap.ContainsKey($pairKey) -and $newAgeEquippedMap[$pairKey].Count -gt 0) {
                        $sm = $newAgeEquippedMap[$pairKey].Dequeue()
                        $isEq = $true
                        $eqSlot = $sm.zh
                        $eqSlotEn = $sm.en
                        $eqKey = $sm.key
                        $eqOrder = $sm.order
                    }
                }
                $containerKind = if ($isEq) { "equipped" } elseif ($ownerKind -eq "camp_chest") { "camp_chest" } elseif ($ownerKind -eq "camp_companion") { "camp_companion" } else { "bag" }
                [void]$ownedItems.Add([ordered]@{
                    stats = $it.stats
                    zh = $zhName
                    en = $enName
                    rarity = $rarity
                    owner = $ownerLabel
                    ownerEn = $ownerLabelEn
                    ownerKind = $ownerKind
                    tpl = $it.tpl
                    equipped = $isEq
                    equipSlot = $eqSlot
                    equipSlotEn = $eqSlotEn
                    equipSlotKey = $eqKey
                    equipOrder = $eqOrder
                    container = $containerKind
                })
            }
        } else {
            if (-not $worldByStats.ContainsKey($it.stats)) { $worldByStats[$it.stats] = New-Object System.Collections.ArrayList }
            $wLoc = if ($it.lvl) { $it.lvl } else { "WLD/未拾取" }
            [void]$worldByStats[$it.stats].Add($wLoc)
        }
    }

    # Quest quick lookup map
    $qMap = @{}
    foreach ($q in $questsList) { $qMap[$q.id] = $q }

    $storyRomanceSummary = Build-StoryRomanceSummary -WorkDir $workDir -LevelId $lvlId
    $storyFlagsSet = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
    if ($storyRomanceSummary -and $storyRomanceSummary.storyFlags) {
        foreach ($sf in $storyRomanceSummary.storyFlags) { if ($sf) { [void]$storyFlagsSet.Add([string]$sf) } }
    }

    # 4. Evaluate Guide Checklists (PermaBonuses, Milestones, 4 Builds Gear)
    $evalPerma = @()
    foreach ($pb in $guide.permaBonuses) {
        $acquired = $false
        $evidence = @()
        if ($pb.detectQuest -and $pb.detectQuest.questId) {
            $dq = $qMap[$pb.detectQuest.questId]
            if ($dq) {
                if ($pb.detectQuest.steps -and $pb.detectQuest.steps.Count -gt 0) {
                    foreach ($st in $pb.detectQuest.steps) {
                        if ($dq.steps -contains $st) { $acquired = $true; $evidence += "任务节点:$st" }
                    }
                } elseif ($pb.id -eq "thay_book") {
                    if ($dq.status -eq "completed") { $acquired = $true; $evidence += "任务完成:$($dq.id)" }
                } elseif ($dq.status -eq "completed" -or $dq.unlocked) {
                    $acquired = $true; $evidence += "任务:$($dq.id)"
                }
            }
        }
        if ($pb.detectStats) {
            foreach ($ds in $pb.detectStats) {
                if ($ownedByStats.ContainsKey($ds)) {
                    if ($pb.id -ne "thay_book") { $acquired = $true }
                    $evidence += "持有:$($ownedByStats[$ds] -join ',')"
                }
            }
        }
        $evalPerma += [ordered]@{
            id = $pb.id; act = $pb.act; name = $pb.name; target = $pb.target
            detail = $pb.detail; warning = $pb.warning
            acquired = $acquired; evidence = @($evidence | Select-Object -Unique)
        }
    }

    $evalMilestones = @()
    foreach ($ms in $guide.milestones) {
        $state = "pending"
        $evidence = @()
        if ($ms.questId) {
            $mq = $qMap[$ms.questId]
            if ($mq) {
                $hitDone = $false
                if ($ms.completeOnCategory -and $mq.category -eq $ms.completeOnCategory) { $hitDone = $true }
                if ($ms.doneSteps) {
                    foreach ($ds in $ms.doneSteps) { if ($mq.steps -contains $ds) { $hitDone = $true; $evidence += $ds } }
                }
                if ($hitDone) {
                    $state = "completed"
                    if ($evidence.Count -eq 0) { $evidence += "任务已完成 ($($mq.title))" }
                } else {
                    $state = "active"
                    $evidence += "进行中 ($($mq.currentStep))"
                }
            }
        }
        if ($ms.okFlags) {
            foreach ($of in $ms.okFlags) {
                if ($storyFlagsSet.Contains([string]$of)) {
                    $state = "completed"
                    $evidence += "Flag:$of"
                }
            }
        }
        if ($ms.extraQuests) {
            foreach ($eq in $ms.extraQuests) {
                if ($eq -and $eq.questId -and $qMap.ContainsKey($eq.questId)) {
                    $emq = $qMap[$eq.questId]
                    if ($eq.doneSteps -and $eq.doneSteps.Count -gt 0) {
                        foreach ($eds in $eq.doneSteps) {
                            if ($emq.steps -contains $eds) { $state = "completed"; $evidence += "$($eq.questId):$eds" }
                        }
                    } else {
                        $state = "completed"; $evidence += "任务:$($eq.questId)"
                    }
                }
            }
        }
        if ($ms.itemStats) {
            $hits = @()
            foreach ($is in $ms.itemStats) {
                if ($ownedByStats.ContainsKey($is)) {
                    $sZh = if ($dict.itemsByStats.$is) { $dict.itemsByStats.$is.zh } else { $is }
                    $hits += "$sZh ($($ownedByStats[$is][0]))"
                }
            }
            if ($hits.Count -gt 0) {
                if ($hits.Count -ge $ms.itemStats.Count) { $state = "completed" }
                elseif ($state -eq "pending") { $state = "active" }
                $evidence += $hits
            }
        }
        $evalMilestones += [ordered]@{
            id = $ms.id; act = $ms.act; name = $ms.name; where = $ms.where
            reward = $ms.reward; warn = $ms.warn
            state = $state; evidence = $evidence
        }
    }

    $evalBuilds = @()
    foreach ($b in $guide.builds) {
        $actResults = [ordered]@{}
        $totalItems = 0; $ownedCount = 0; $coreTotal = 0; $coreOwned = 0
        foreach ($actProp in $b.acts.PSObject.Properties) {
            $actName = $actProp.Name
            $arr = @()
            foreach ($gi in $actProp.Value) {
                $totalItems++
                if ($gi.core) { $coreTotal++ }
                $isOwned = $false
                $owners = @()
                $matchedNames = @()
                foreach ($stId in $gi.stats) {
                    if ($ownedByStats.ContainsKey($stId)) {
                        $isOwned = $true
                        $sZh = if ($dict.itemsByStats.$stId) { $dict.itemsByStats.$stId.zh } else { $stId }
                        $owners += $ownedByStats[$stId]
                        $matchedNames += $sZh
                    }
                }
                if ($isOwned) {
                    $ownedCount++
                    if ($gi.core) { $coreOwned++ }
                }
                $arr += [ordered]@{
                    slot = $gi.slot; name = $gi.name; where = $gi.where; next = $gi.next
                    core = [bool]$gi.core; stats = $gi.stats
                    owned = $isOwned
                    owners = ($owners | Select-Object -Unique)
                    matchedNames = ($matchedNames | Select-Object -Unique)
                }
            }
            $actResults[$actName] = $arr
        }
        $evalBuilds += [ordered]@{
            id = $b.id; name = $b.name; role = $b.role
            progression = $b.progression; statsPre = $b.statsPre; statsPost = $b.statsPost
            tips = $b.tips; acts = $actResults
            summary = [ordered]@{ total = $totalItems; owned = $ownedCount; coreTotal = $coreTotal; coreOwned = $coreOwned }
        }
    }

    $lvlId = $saveInfo."Current Level"
    $lvlZh = if ($LevelZhMap.ContainsKey($lvlId)) { $LevelZhMap[$lvlId] } else { $lvlId }
    $lvlEn = if ($LevelEnMap.ContainsKey($lvlId)) { $LevelEnMap[$lvlId] } else { $lvlId }

    $ownedOwnersMap = [ordered]@{}
    foreach ($kv in $ownedByStats.GetEnumerator()) {
        $ownedOwnersMap[$kv.Key] = @($kv.Value | Select-Object -Unique)
    }
    $worldMap = [ordered]@{}
    foreach ($kv in $worldByStats.GetEnumerator()) {
        $worldMap[$kv.Key] = @($kv.Value | Select-Object -Unique)
    }

    # Deep Party Inspection: verified StatusMeta buffs/elixirs, camp companions, tadpole jars
    $ElixirMap = [ordered]@{
        "POTION_OF_STRENGTH_HILL_GIANT" = "山丘巨人药水 (21力)"
        "POTION_OF_STRENGTH_CLOUD_GIANT" = "云巨人药水 (27力)"
        "ALCH_ELIXIR_BLOODLUST" = "嗜血灵药"
        "ELIXIR_BLOODLUST" = "嗜血灵药"
        "ALCH_ELIXIR_CRITICALS" = "凶蛮灵药 (降暴击门槛)"
        "ELIXIR_VICIOUSNESS" = "凶蛮灵药 (降暴击门槛)"
        "ALCH_ELIXIR_CONCENTRATION" = "无双专注灵药"
        "ELIXIR_PEERLESS_FOCUS" = "无双专注灵药"
        "ALCH_ELIXIR_ALERTNESS" = "警觉灵药 (+5先攻)"
        "ELIXIR_ALERTNESS" = "警觉灵药 (+5先攻)"
        "ALCH_ELIXIR_ARCANE_ACUITY" = "战斗法师力量灵药 (+3奥术敏锐)"
        "ALCH_ELIXIR_UNIVERSAL_RESISTANCE" = "全抗灵药"
        "ELIXIR_BATTLEMENT_RESISTANCE" = "壁垒灵药"
        "ALCH_ELIXIR_ENLARGE" = "巨像灵药"
        "ELIXIR_COLOSSUS" = "巨像灵药"
        "ALCH_ELIXIR_BARKSKIN" = "树肤灵药"
        "ALCH_ELIXIR_DARKVISION" = "黑暗视觉灵药"
        "ALCH_ELIXIR_SEE_INVISIBILITY" = "识破隐形灵药"
    }
    $ElixirEnMap = [ordered]@{
        "POTION_OF_STRENGTH_HILL_GIANT" = "Elixir of Hill Giant Strength (21 STR)"
        "POTION_OF_STRENGTH_CLOUD_GIANT" = "Elixir of Cloud Giant Strength (27 STR)"
        "ALCH_ELIXIR_BLOODLUST" = "Elixir of Bloodlust"
        "ELIXIR_BLOODLUST" = "Elixir of Bloodlust"
        "ALCH_ELIXIR_CRITICALS" = "Elixir of Viciousness"
        "ELIXIR_VICIOUSNESS" = "Elixir of Viciousness"
        "ALCH_ELIXIR_CONCENTRATION" = "Elixir of Peerless Focus"
        "ELIXIR_PEERLESS_FOCUS" = "Elixir of Peerless Focus"
        "ALCH_ELIXIR_ALERTNESS" = "Elixir of Vigilance (+5 Init)"
        "ELIXIR_ALERTNESS" = "Elixir of Vigilance (+5 Init)"
        "ALCH_ELIXIR_ARCANE_ACUITY" = "Elixir of Battlemage's Power (+3 Acuity)"
        "ALCH_ELIXIR_UNIVERSAL_RESISTANCE" = "Elixir of Universal Resistance"
        "ELIXIR_BATTLEMENT_RESISTANCE" = "Elixir of Universal Resistance"
        "ALCH_ELIXIR_ENLARGE" = "Elixir of the Colossus"
        "ELIXIR_COLOSSUS" = "Elixir of the Colossus"
        "ALCH_ELIXIR_BARKSKIN" = "Elixir of Barkskin"
        "ALCH_ELIXIR_DARKVISION" = "Elixir of Darkvision"
        "ALCH_ELIXIR_SEE_INVISIBILITY" = "Elixir of See Invisibility"
    }
    $PermaStatusMap = [ordered]@{
        "VOLO_ERSATZ_EYE" = "瓦罗魔眼 (永久反隐)"
        "DEN_VOLO_ERSATZEYE" = "瓦罗魔眼 (永久反隐)"
        "LOVIATARS_LOVE" = "洛维塔之爱 (半血+2攻/豁)"
        "BOOOAL_BENEDICTION" = "布阿尔祝福"
        "HAG_HAIR" = "鬼婆头皮 (+1)"
        "FOR_THAY_TOME_BUFF" = "塞尔死灵之语"
        "AWAKENED_BUFF" = "觉醒 (夺心魔技能转附赠)"
        "COL_GITHZERAI_MIND_TECHNIQUE" = "吉斯泽莱精神屏障 (智豁优势)"
        "WYR_CIRCUS_STATUEBLESS" = "马戏团雕塑常驻祝福 (+1d4)"
        "LOW_STORMSHORETABERNACLE_GODBLESSED" = "风暴海岸荣誉受膏 (全豁免+2)"
    }
    $PermaStatusEnMap = [ordered]@{
        "VOLO_ERSATZ_EYE" = "Volo's Ersatz Eye (See Invisibility)"
        "DEN_VOLO_ERSATZEYE" = "Volo's Ersatz Eye (See Invisibility)"
        "LOVIATARS_LOVE" = "Loviatar's Love (+2 Atk/Save <30% HP)"
        "BOOOAL_BENEDICTION" = "BOOOAL's Benediction"
        "HAG_HAIR" = "Auntie Ethel's Hair (+1)"
        "FOR_THAY_TOME_BUFF" = "Forbidden Knowledge"
        "AWAKENED_BUFF" = "Awakened (Illithid Bonus Action)"
        "COL_GITHZERAI_MIND_TECHNIQUE" = "Githzerai Mind Barrier (INT Save Adv)"
        "WYR_CIRCUS_STATUEBLESS" = "Sweet Stone Features (Permanent Bless)"
        "LOW_STORMSHORETABERNACLE_GODBLESSED" = "Anointed in Splendour (+2 All Saves)"
    }
    $missingLongstrider = @()
    $missingAid = @()
    $missingElixir = @()
    foreach ($pm in $party) {
        $matchedChar = $null
        $bestD = 0.45
        foreach ($rc in $rawChars) {
            $d = Get-Dist3 $pm.pos $rc.pos
            if ($d -lt $bestD) { $bestD = $d; $matchedChar = $rc }
        }
        $stList = if ($matchedChar -and $matchedChar.statuses) { @($matchedChar.statuses) } else { @() }
        $elixirName = ""
        $elixirNameEn = ""
        foreach ($ek in $ElixirMap.Keys) {
            if ($stList -contains $ek) {
                $elixirName = $ElixirMap[$ek]
                $elixirNameEn = if ($ElixirEnMap.Contains($ek)) { $ElixirEnMap[$ek] } else { $ek }
                break
            }
        }
        if (-not $elixirName) {
            $elMatch = $stList | Where-Object { $_ -match '^(ALCH_ELIXIR_|ELIXIR_|POTION_OF_)' -and $_ -notmatch 'SYR_CAMPCASTING' } | Select-Object -First 1
            if ($elMatch) { $elixirName = $elMatch; $elixirNameEn = $elMatch }
        }
        $hasLongstrider = ($stList -contains "LONGSTRIDER")
        $hasAid = [bool]($stList | Where-Object { $_ -match '^AID(_\d+)?$' } | Select-Object -First 1)
        $hasSeeInvis = ($stList -contains "SEE_INVISIBILITY") -or ($stList -contains "ALCH_ELIXIR_SEE_INVISIBILITY")
        $hasHexBind = ($stList -contains "HEXBLADE_BIND_TECHNICAL") -or ($stList -contains "HEXBLADE_BIND")
        $hasSpeakAnimals = ($stList -contains "PETPAL") -or ($stList -contains "SPEAK_WITH_ANIMALS")
        $hasHeroesFeast = ($stList -contains "HEROES_FEAST")
        $hasDeathWard = ($stList -contains "DEATH_WARD")
        $hasFreedom = ($stList -contains "FREEDOM_OF_MOVEMENT")
        $hasWardingBond = ($stList -contains "WARDING_BOND")
        $permaHit = @()
        $permaHitEn = @()
        foreach ($pk in $PermaStatusMap.Keys) {
            if ($stList -contains $pk) {
                $permaHit += $PermaStatusMap[$pk]
                if ($PermaStatusEnMap.Contains($pk)) { $permaHitEn += $PermaStatusEnMap[$pk] }
            }
        }
        $pm["elixir"] = $elixirName
        $pm["elixirEn"] = $elixirNameEn
        $pm["campBuffs"] = [ordered]@{
            longstrider = $hasLongstrider
            aid = $hasAid
            seeInvis = $hasSeeInvis
            hexBind = $hasHexBind
            speakAnimals = $hasSpeakAnimals
            heroesFeast = $hasHeroesFeast
            deathWard = $hasDeathWard
            freedom = $hasFreedom
            wardingBond = $hasWardingBond
        }
        $pm["permaStatuses"] = @($permaHit | Select-Object -Unique)
        $pm["permaStatusesEn"] = @($permaHitEn | Select-Object -Unique)
        $pm["rawStatuses"] = @($stList | Where-Object { $_ -notmatch '^OUT_OF_COMBAT' })
        if (-not $hasLongstrider) { $missingLongstrider += $pm.name }
        if (-not $hasAid) { $missingAid += $pm.name }
        if (-not $elixirName) { $missingElixir += $pm.name }
    }

    foreach ($ep in $evalPerma) {
        $pb = $guide.permaBonuses | Where-Object { $_.id -eq $ep.id } | Select-Object -First 1
        if ($pb -and $pb.detectStatuses) {
            $hitNames = @()
            foreach ($pm in $party) {
                foreach ($ds in $pb.detectStatuses) {
                    if ($pm.rawStatuses -contains $ds) { $hitNames += $pm.name }
                }
            }
            if ($hitNames.Count -gt 0) {
                $ep.acquired = $true
                $ep.evidence = @($ep.evidence + ("全队增益:" + (($hitNames | Select-Object -Unique) -join ',')) | Select-Object -Unique)
            }
        }
    }

    $campCompanions = @($anchors | Where-Object { $_.kind -eq "camp_companion" } | ForEach-Object { ($_.label -replace '\s*\(营地\)$', '') } | Select-Object -Unique)
    $campCompanionsEn = @($anchors | Where-Object { $_.kind -eq "camp_companion" } | ForEach-Object { ($_.labelEn -replace '\s*\(Camp\)$', '') } | Select-Object -Unique)

    # Tadpole jars unconsumed in party / camp chest / world
    $tadpolePartyOwners = @()
    $tadpolePartyTotal = 0
    $tadpoleCampCount = 0
    $tadpoleWorldCount = 0
    $tadpoleWorldPositions = @()
    foreach ($it in $rawItems) {
        if ($it.stats -ne "OBJ_TadpolePowerJar") { continue }
        $amt = if ($it.amount -gt 0) { [int]$it.amount } else { 1 }
        $ownerLbl = $null; $ownerK = "world"
        if ($null -ne $it.pos) {
            $bd = 0.25
            foreach ($anc in $anchors) {
                $d = Get-Dist3 $it.pos $anc.pos
                if ($d -lt $bd) { $bd = $d; $ownerLbl = $anc.label; $ownerK = $anc.kind }
            }
        }
        if ($ownerK -eq "party" -or $ownerK -eq "camp_companion") {
            $tadpolePartyOwners += $ownerLbl
            $tadpolePartyTotal += $amt
        }
        elseif ($ownerK -eq "camp_chest") { $tadpoleCampCount += $amt }
        else {
            $tadpoleWorldCount += $amt
            if ($null -ne $it.pos) {
                $tadpoleWorldPositions += [ordered]@{
                    x = [Math]::Round($it.pos[0], 1)
                    y = [Math]::Round($it.pos[2], 1)
                    lvl = $it.lvl
                    amount = $amt
                }
            }
        }
    }
    $tadpoleQuest = $qMap["GLO_UnleashPowers"]

    # Monitor the exact 15 Tieflings tracked by BG3_Quest24 ("Leave No One Behind")
    $charByTpl = @{}
    $deadBitMask = [uint64]0x0800000000000000
    foreach ($rc in $rawChars) {
        if (-not $rc.tpl) { continue }
        $tKey = ([string]$rc.tpl).ToLowerInvariant()
        $isDeadEntry = $false
        if ($rc.flags) {
            try { if (([uint64]$rc.flags -band $deadBitMask) -ne 0) { $isDeadEntry = $true } } catch {}
        }
        if (-not $isDeadEntry -and $rc.statuses) {
            foreach ($stId in $rc.statuses) {
                if ($stId -in @("DYING", "DEAD", "DEAD_TECHNICAL")) { $isDeadEntry = $true; break }
            }
        }
        if (-not $charByTpl.ContainsKey($tKey) -or $isDeadEntry) {
            $charByTpl[$tKey] = $rc
        }
    }

    $hasQuestStep = {
        param([string[]]$Qids, [string[]]$Steps)
        foreach ($qid in $Qids) {
            $qObj = $qMap[$qid]
            if (-not $qObj) { continue }
            $stAll = @($qObj.steps) + @($qObj.stepIds) + @($qObj.currentStep)
            foreach ($s in $Steps) {
                if ($stAll -contains $s) { return "$($qid):$s" }
            }
        }
        return $null
    }

    $quest24Tieflings = @(
        @{ key = "alfira";   zh = "阿尔菲拉"; en = "Alfira";   tpl = "4a405fba-3000-4c63-97e5-a8001ebb883c"; note = "Act 1 林地高台；邪念长休前需非致命敲晕"; noteEn = "Act 1 Grove overlook; Dark Urge must toggle Non-Lethal KO before the camp night"; qFail = @(@(), @()) }
        @{ key = "arabella"; zh = "阿拉贝尔"; en = "Arabella"; tpl = "02257c1c-bbec-4ae3-9bcb-31c75a0a982f"; note = "Act 1 卡哈毒蛇；Act 2 墓园门外对话"; noteEn = "Act 1 Kagha's snake trial; Act 2 speak outside the Graveyard gates"; qFail = @(@("DEN_SnakeCourt"), @("KidDied", "KidDiedFirst", "ParentMovedOn", "ParentDevastated")) }
        @{ key = "bex";      zh = "贝克斯";   en = "Bex";      tpl = "dcf597c0-36c5-4c81-957a-6fe9fca50a68"; note = "Act 1 林地；Act 2 旅店（丹尼斯恋人）"; noteEn = "Act 1 Grove; Act 2 Last Light Inn (Danis's partner)"; qFail = @(@(), @()) }
        @{ key = "cal";      zh = "卡尔";     en = "Cal";      tpl = "d0187724-c0e2-4019-a01d-a03ee8153f1b"; note = "Act 1 劝留；Act 2 进水池前月出地牢救出"; noteEn = "Act 1 persuade to stay; Act 2 rescue from Moonrise Prison before Shadowfell"; qFail = @(@("HAV_SaveTieflingPrisoners"), @("CalPermaDefeated")) }
        @{ key = "cerys";    zh = "塞尔里斯"; en = "Cerys";    tpl = "b304e07d-019c-4ec6-b5ea-c4ccb29ed892"; note = "备用首领；Act 2 旅店保卫战极易阵亡"; noteEn = "Backup leader; vulnerable during Act 2 Isobel ambush at Last Light Inn"; qFail = @(@(), @()) }
        @{ key = "dammon";   zh = "戴摩";     en = "Dammon";   tpl = "e2ad06ec-8034-479a-9f69-b86faea6dc79"; note = "铁匠；Act 1/2/3 三幕均有剧情与商人位置"; noteEn = "Smith & trader; appears in Act 1, Act 2, and Act 3 (Forge of the Nine)"; qFail = @(@("ORI_COM_Karlach_SUB_ForgingOfTheHeart","ORI_Avatar_Karlach_SUB_ForgingOfTheHeart"), @("DammonPermadefeated")) }
        @{ key = "danis";    zh = "丹尼斯";   en = "Danis";    tpl = "dd9178e7-1e3f-43bc-8a38-666dfcac7d0c"; note = "Act 2 进水池前月出地牢救出（贝克斯恋人）"; noteEn = "Act 2 rescue from Moonrise Prison before Shadowfell (Bex's partner)"; qFail = @(@(), @()) }
        @{ key = "ide";      zh = "伊德";     en = "Ide";      tpl = "bd7f31a6-98e8-46cd-97be-4347fa45d387"; note = "提夫林小孩；依赖 Act 1 劝罗兰留下"; noteEn = "Tiefling child; requires persuading Rolan to stay in Act 1"; qFail = @(@(), @()) }
        @{ key = "lakrissa"; zh = "拉克里萨"; en = "Lakrissa"; tpl = "23129d6c-8d39-4a4c-a4f6-cfc6637b597c"; note = "Act 1 山顶；Act 2 进水池前月出地牢救出"; noteEn = "Act 1 Grove overlook; Act 2 rescue from Moonrise Prison before Shadowfell"; qFail = @(@(), @()) }
        @{ key = "lia";      zh = "莉娅";     en = "Lia";      tpl = "44d09b0b-0568-456c-b18d-559a0a3f981d"; note = "罗兰姐姐；Act 2 进水池前月出地牢救出"; noteEn = "Rolan's sister; Act 2 rescue from Moonrise Prison before Shadowfell"; qFail = @(@("HAV_SaveTieflingPrisoners"), @("LiaPermaDefeated")) }
        @{ key = "mol";      zh = "摩尔";     en = "Mol";      tpl = "c8ab1ca6-96bb-467e-91c9-af87bc4d3925"; note = "小孩首领；Act 2 旅店；Act 3 公会大厅"; noteEn = "Kids' leader; Act 2 Last Light Inn; Act 3 Guildhall"; qFail = @(@(), @()) }
        @{ key = "rolan";    zh = "罗兰";     en = "Rolan";    tpl = "b6a3a9e9-b6eb-4c19-ab3f-4c431178fe1b"; note = "Act 1 劝留；Act 2 河边救；Act 3 巫师塔"; noteEn = "Act 1 persuade to stay; Act 2 rescue by the river; Act 3 Sorcerous Sundries"; qFail = @(@("HAV_FindRolan"), @("RolanPermaDefeated")) }
        @{ key = "umi";      zh = "乌米";     en = "Umi";      tpl = "1f839ad2-2bcb-47d2-8de9-db7a1fb5d67f"; note = "提夫林小孩；依赖 Act 1 劝罗兰留下"; noteEn = "Tiefling child; requires persuading Rolan to stay in Act 1"; qFail = @(@(), @()) }
        @{ key = "zevlor";   zh = "赛夫洛";   en = "Zevlor";   tpl = "475200ee-cc3c-4dbe-84b1-1820c02ea26a"; note = "首领；Act 2 殖民地勿点净化/决战勿送死"; noteEn = "Leader; in Act 2 Mind Flayer Colony, rescue from pod (never purge) and keep alive"; qFail = @(@("COL_FindZevlor","DEN_Conflict_SUB_AoD"), @("ZevlorPurged","ZevlorPermaDefeated","ZevlorDied")) }
        @{ key = "zorru";    zh = "苏洛";     en = "Zorru";    tpl = "77439e86-3f60-4456-bd55-931e2f45654f"; note = "Act 1 养鸡妹审问；Act 3 利文顿难民营"; noteEn = "Act 1 Lae'zel interrogation; Act 3 Rivington refugee camp"; qFail = @(@(), @()) }
    )

    $tfRows = @()
    $tfAlive = 0; $tfKnocked = 0; $tfDead = 0; $tfUnspawned = 0
    foreach ($tf in $quest24Tieflings) {
        $rc = $charByTpl[$tf.tpl]
        $deadFlag = $false
        $deadStatus = $false
        $knockedOut = $false
        $questHit = $null
        if ($tf.qFail[0].Count -gt 0) {
            $questHit = & $hasQuestStep $tf.qFail[0] $tf.qFail[1]
        }
        $npcLvl = ""
        $npcLvlZh = ""
        $npcLvlEn = ""
        if ($null -ne $rc) {
            $npcLvl = [string]$rc.lvl
            $npcLvlZh = if ($npcLvl -and $LevelZhMap.ContainsKey($npcLvl)) { $LevelZhMap[$npcLvl] } else { $npcLvl }
            $npcLvlEn = if ($npcLvl -and $LevelEnMap.ContainsKey($npcLvl)) { $LevelEnMap[$npcLvl] } else { $npcLvl }
            if ($rc.flags) {
                try { if (([uint64]$rc.flags -band $deadBitMask) -ne 0) { $deadFlag = $true } } catch {}
            }
            if ($rc.statuses) {
                foreach ($stId in $rc.statuses) {
                    if ($stId -in @("DYING", "DEAD", "DEAD_TECHNICAL")) { $deadStatus = $true }
                    if ($stId -in @("FORCE_KNOCKED_OUT_TEMPORARILY", "FORCE_KNOCKED_OUT_PERMANENTLY", "KNOCKED_OUT")) { $knockedOut = $true }
                }
            }
        }
        $st = "alive"; $stLabel = "存活"; $stLabelEn = "Alive"; $evidence = ""; $evidenceEn = ""
        if ($deadFlag -or $deadStatus -or $questHit) {
            $st = "dead"; $stLabel = "已阵亡"; $stLabelEn = "Deceased"
            $evParts = @(); $evPartsEn = @()
            if ($deadFlag) { $evParts += "角色已标记死亡"; $evPartsEn += "Dead bit flagged on save character" }
            if ($deadStatus) { $evParts += "角色处于濒死/死亡状态"; $evPartsEn += "Character has DYING/DEAD status" }
            if ($questHit) { $evParts += "任务状态已记录阵亡($questHit)"; $evPartsEn += "Quest step recorded death ($questHit)" }
            $evidence = $evParts -join " + "
            $evidenceEn = $evPartsEn -join " + "
            $tfDead++
        } elseif ($null -eq $rc) {
            $st = "unspawned"; $stLabel = "未入场"; $stLabelEn = "Not Yet Spawned"
            $evidence = "尚未进入对应地图（默认未阵亡）"
            $evidenceEn = "Area not visited yet (presumed alive)"
            $tfUnspawned++
        } elseif ($knockedOut) {
            $st = "knocked_out"; $stLabel = "已击晕(未死)"; $stLabelEn = "Knocked Out (Alive)"
            $evidence = "非致命击晕状态，未阵亡"
            $evidenceEn = "Non-lethal Knocked Out status (counts as alive)"
            $tfKnocked++
        } else {
            $tfAlive++
            $evidence = "存档角色存活"
            $evidenceEn = "Character alive in save data"
        }
        $tfRows += [ordered]@{
            key = $tf.key
            zh = $tf.zh
            en = $tf.en
            tpl = $tf.tpl
            status = $st
            statusLabel = $stLabel
            statusLabelEn = $stLabelEn
            level = $npcLvl
            levelZh = $npcLvlZh
            levelEn = $npcLvlEn
            note = $tf.note
            noteEn = $tf.noteEn
            evidence = $evidence
            evidenceEn = $evidenceEn
        }
    }
    $tieflingMonitor = [ordered]@{
        total = 15
        aliveCount = $tfAlive
        knockedOutCount = $tfKnocked
        deadCount = $tfDead
        unspawnedCount = $tfUnspawned
        rows = $tfRows
    }

    # Evaluate Missable Point-of-No-Return Gates
    $stageByLevel = @{
        "TUT_Avernus_C" = 0; "WLD_Main_A" = 1; "CRE_Main_A" = 2; "SCL_Main_A" = 3
        "BGO_Main_A" = 4; "CTY_Main_A" = 4; "IRN_Main_A" = 4; "END_Main" = 5
    }
    $curStage = if ($stageByLevel.ContainsKey($lvlId)) { $stageByLevel[$lvlId] } else { 1 }
    $permaMap = @{}
    foreach ($ep in $evalPerma) { $permaMap[$ep.id] = $ep }

    $evalGates = @()
    if ($guide.missableGates) {
        foreach ($g in $guide.missableGates) {
            $gState = if ($g.levels -contains $lvlId) { "active_gate" } elseif ($g.stageOrder -gt $curStage) { "upcoming" } else { "passed" }
            $itemChecks = @()
            $missingCount = 0
            foreach ($stId in $g.checkItems) {
                $isOwned = $ownedByStats.ContainsKey($stId)
                if (-not $isOwned) { $missingCount++ }
                $sZh = if ($dict.itemsByStats.$stId) { $dict.itemsByStats.$stId.zh } else { $stId }
                $itemChecks += [ordered]@{
                    stats = $stId
                    zh = $sZh
                    owned = $isOwned
                    owners = if ($isOwned) { @($ownedByStats[$stId] | Select-Object -Unique) } else { @() }
                }
            }
            $permaChecks = @()
            foreach ($permaId in $g.checkPerma) {
                if ($permaMap.ContainsKey($permaId)) {
                    $ep = $permaMap[$permaId]
                    if (-not $ep.acquired) { $missingCount++ }
                    $permaChecks += [ordered]@{ id = $permaId; name = $ep.name; acquired = $ep.acquired }
                }
            }
            $evalGates += [ordered]@{
                id = $g.id; act = $g.act; stageOrder = $g.stageOrder
                title = $g.title; severity = $g.severity; warning = $g.warning
                state = $gState; missingCount = $missingCount
                items = $itemChecks; perma = $permaChecks
            }
        }
    }

    $uniqueWaypoints = @($waypoints | Select-Object -Unique)
    $waypointsZh = @($uniqueWaypoints | ForEach-Object { if ($WaypointZhMap.ContainsKey($_)) { $WaypointZhMap[$_] } else { $_ } })
    $waypointsEn = @($uniqueWaypoints | ForEach-Object { if ($WaypointEnMap.ContainsKey($_)) { $WaypointEnMap[$_] } else { $_ } })

    $disabledSingleSave = ($metaAttrs["DisabledSingleSave"] -eq "True")
    $dishonorDiff = if ($metaAttrs.ContainsKey("DishonorDifficultySelection")) { [string]$metaAttrs["DishonorDifficultySelection"] } else { "" }
    $hasDishonor = ($dishonorDiff -and $dishonorDiff -ne "00000000-0000-0000-0000-000000000000")
    $isHonourRule = ($saveInfo.Difficulty -contains "RulesetHonour")
    $honourIntact = $isHonourRule -and (-not $disabledSingleSave) -and (-not $hasDishonor)

    $result = [ordered]@{
        schemaVersion = 26
        hasEquippedDetection = $hasEquippedDetection
        cacheKey = $key
        saveName = $saveInfo."Save Name"
        folderName = $fi.Directory.Name
        lsvPath = $fi.FullName
        saveTime = $saveTimeStr
        playTime = $playStr
        playTimeEn = $playStrEn
        playSeconds = $playSec
        gameVersion = $saveInfo."Game Version"
        level = $lvlId
        levelZh = $lvlZh
        levelEn = $lvlEn
        difficulty = $saveInfo.Difficulty
        isHonour = $isHonourRule
        disabledSingleSave = $disabledSingleSave
        dishonorDifficulty = $dishonorDiff
        honourIntact = $honourIntact
        modded = ($metaAttrs["Modded"] -eq "True")
        hasUnofficialMods = ($metaAttrs["HasUnofficialMods"] -eq "True")
        leaderName = $metaAttrs["LeaderName"]
        mods = $mods
        party = $party
        partySummons = $partySummons
        campCompanions = $campCompanions
        campCompanionsEn = $campCompanionsEn
        partyInspection = [ordered]@{
            missingLongstrider = $missingLongstrider
            missingAid = $missingAid
            missingElixir = $missingElixir
            tadpoleUnconsumedParty = $tadpolePartyTotal
            tadpolePartyOwners = @($tadpolePartyOwners | Select-Object -Unique)
            tadpoleUnconsumedCamp = $tadpoleCampCount
            tadpoleWorldRemaining = $tadpoleWorldCount
            tadpoleWorldPositions = @($tadpoleWorldPositions)
            tadpoleAwakenedStep = if ($tadpoleQuest) { $tadpoleQuest.currentStep } else { "" }
        }
        waypoints = $uniqueWaypoints
        waypointsZh = $waypointsZh
        waypointsEn = $waypointsEn
        waypointsTotal = [Math]::Max($wpByGuid.Count, 40)
        quests = $questsList
        questStats = [ordered]@{
            total = @($questsList | Where-Object { $_.id -notlike "HIDDEN_*" }).Count
            completed = @($questsList | Where-Object { $_.id -notlike "HIDDEN_*" -and $_.status -eq "completed" }).Count
            active = @($questsList | Where-Object { $_.id -notlike "HIDDEN_*" -and $_.status -eq "active" }).Count
        }
        ownedItems = @($ownedItems)
        ownedOwnersMap = $ownedOwnersMap
        worldMap = $worldMap
        keyMaterials = [ordered]@{
            infernalIronOwned = $infernalIronOwned
            mithralOreOwned = $mithralOreOwned
            quasitScrollOwned = $quasitScrollOwned
            quasitSummoned = $quasitSummoned
            tadpolePartyOwned = $tadpolePartyTotal
            tadpoleCampOwned = $tadpoleCampCount
            tadpoleWorldRemaining = $tadpoleWorldCount
            tadpoleWorldPositions = @($tadpoleWorldPositions)
        }
        permaBonuses = $evalPerma
        milestones = $evalMilestones
        missableGates = $evalGates
        tieflingMonitor = $tieflingMonitor
        storyRomance = $storyRomanceSummary
        builds = $evalBuilds
        bossTips = $guide.bossTips
        fatalChoices = $guide.fatalChoices
    }

    $jsonOut = $result | ConvertTo-Json -Depth 10
    [System.IO.File]::WriteAllText($parsedJsonPath, $jsonOut, $Utf8NoBom)
    return $result
}

if ($ListSaves) {
    $list = Get-SavesList
    Write-Output ($list | ConvertTo-Json -Depth 4)
    exit 0
}

if ($GenerateSnapshot) {
    $list = Get-SavesList
    if ($list.Count -eq 0) { throw "No saves found in $DefaultSaveRoot" }
    $latest = Parse-SingleSave -LsvFile $list[0].path -ForceParse:$Force
    $thumbFile = Join-Path (Join-Path $CacheDir $latest.cacheKey) "thumb.webp"
    $thumbB64 = ""
    if (Test-Path $thumbFile) {
        $thumbB64 = "data:image/webp;base64," + [Convert]::ToBase64String([System.IO.File]::ReadAllBytes($thumbFile))
    }
    $snapObj = [ordered]@{
        generatedAt = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        saves = $list
        current = $latest
        thumbDataUrl = $thumbB64
    }
    $js = "window.__BG3_SNAPSHOT__ = " + ($snapObj | ConvertTo-Json -Depth 10 -Compress) + ";"
    [System.IO.File]::WriteAllText((Join-Path $DataDir "snapshot.js"), $js, $Utf8NoBom)
    $catPath = Join-Path $DataDir "item_catalog.json"
    if (Test-Path $catPath) {
        $catRaw = [System.IO.File]::ReadAllText($catPath, $Utf8NoBom)
        [System.IO.File]::WriteAllText((Join-Path $DataDir "catalog.js"), "window.__BG3_CATALOG__ = $catRaw;", $Utf8NoBom)
    }
    Write-Output "Snapshot written for: $($latest.saveName) (Party=$($latest.party.Count), Quests=$($latest.questStats.total), OwnedNotable=$($latest.ownedItems.Count))"
    exit 0
}

if ($SavePath) {
    $res = Parse-SingleSave -LsvFile $SavePath -ForceParse:$Force
    Write-Output ($res | ConvertTo-Json -Depth 10)
}
