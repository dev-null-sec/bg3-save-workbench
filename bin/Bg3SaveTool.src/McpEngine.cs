using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using Bg3SaveCore;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;

namespace Bg3SaveTool;

internal sealed class McpEngine
{
    private const string ServerName = "bg3-save-companion";
    private const string DefaultProtocolVersion = "2025-03-26";
    private static readonly string[] SupportedProtocols = ["2024-11-05", "2025-03-26", "2025-06-18"];
    private static readonly Encoding Utf8NoBom = new UTF8Encoding(false);
    private static readonly string[] LoadoutStages = ["Act 1", "Act 1.5", "Act 2", "Act 3"];
    private static readonly string[] StatKeys = ["str", "dex", "con", "int", "wis", "cha"];
    private static readonly Dictionary<string, string> StatKeyToZh = new(StringComparer.OrdinalIgnoreCase)
    {
        ["str"] = "力", ["strength"] = "力", ["力"] = "力", ["力量"] = "力",
        ["dex"] = "敏", ["dexterity"] = "敏", ["敏"] = "敏", ["敏捷"] = "敏",
        ["con"] = "体", ["constitution"] = "体", ["体"] = "体", ["体质"] = "体",
        ["int"] = "智", ["intelligence"] = "智", ["智"] = "智", ["智力"] = "智",
        ["wis"] = "感", ["wisdom"] = "感", ["感"] = "感", ["感知"] = "感",
        ["cha"] = "魅", ["charisma"] = "魅", ["魅"] = "魅", ["魅力"] = "魅"
    };
    private static readonly Dictionary<string, string> SlotAliases = new(StringComparer.OrdinalIgnoreCase)
    {
        ["head"] = "head", ["helmet"] = "head",
        ["cloak"] = "cloak",
        ["chest"] = "chest", ["armor"] = "chest", ["armour"] = "chest", ["body"] = "chest",
        ["gloves"] = "gloves", ["hands"] = "gloves",
        ["boots"] = "boots", ["feet"] = "boots",
        ["amulet"] = "amulet", ["neck"] = "amulet",
        ["ring1"] = "ring1", ["ring2"] = "ring2",
        ["main"] = "main", ["mainhand"] = "main", ["main_hand"] = "main",
        ["off"] = "off", ["offhand"] = "off", ["off_hand"] = "off", ["shield"] = "off",
        ["ranged"] = "ranged",
        ["rangedoff"] = "rangedOff", ["ranged_off"] = "rangedOff", ["rangedOff"] = "rangedOff"
    };

    private readonly string _rootDir;
    private readonly string _dataDir;
    private readonly string _cacheDir;
    private readonly string? _explicitSavesDir;
    private readonly PackEngine _packEngine;

    private JArray? _catalog;
    private Dictionary<string, JObject>? _catalogById;
    private JObject? _guideChecklist;
    private JObject? _buildsDb;
    private Dictionary<string, JObject>? _buildsById;
    private Dictionary<string, JObject>? _extraGearById;
    private JObject? _questGuides;
    private Dictionary<string, JObject>? _questGuidesById;
    private JObject? _storyRomance;
    private JObject? _achievements;
    private JObject? _gameDict;
    private string _appVersion = "3.6.0";

    public sealed record SaveEntry(
        string SaveId,
        string Name,
        string FullPath,
        string Type,
        long Size,
        string Mtime,
        long MtimeUtcTicks,
        string CacheKey,
        bool Cached);

    public McpEngine(string rootDir, string? explicitSavesDir = null)
    {
        _rootDir = Path.GetFullPath(rootDir);
        _dataDir = Path.Combine(_rootDir, "data");
        _cacheDir = Path.Combine(_rootDir, "cache");
        _explicitSavesDir = string.IsNullOrWhiteSpace(explicitSavesDir) ? null : explicitSavesDir.Trim();
        _packEngine = new PackEngine(_rootDir);
        TryLoadVersion();
    }

    private void TryLoadVersion()
    {
        try
        {
            string vp = Path.Combine(_rootDir, "version.json");
            if (File.Exists(vp))
            {
                var jo = JObject.Parse(File.ReadAllText(vp, Utf8NoBom));
                string? v = jo["version"]?.Value<string>();
                if (!string.IsNullOrWhiteSpace(v)) _appVersion = v.Trim();
            }
        }
        catch { }
    }

    private void EnsureStaticDataLoaded()
    {
        if (_catalog != null) return;
        _catalog = File.Exists(Path.Combine(_dataDir, "item_catalog.json"))
            ? JArray.Parse(File.ReadAllText(Path.Combine(_dataDir, "item_catalog.json"), Utf8NoBom))
            : new JArray();
        _catalogById = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        foreach (JToken tok in _catalog)
        {
            if (tok is JObject o && !string.IsNullOrEmpty(o["id"]?.Value<string>()))
                _catalogById[o["id"]!.Value<string>()!] = o;
        }

        _guideChecklist = ReadJsonObjOrEmpty(Path.Combine(_dataDir, "guide_checklist.json"));
        _buildsDb = ReadJsonObjOrEmpty(Path.Combine(_dataDir, "builds_db.json"));
        _buildsById = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        foreach (JToken tok in (_buildsDb["builds"] as JArray) ?? new JArray())
        {
            if (tok is JObject b && !string.IsNullOrEmpty(b["id"]?.Value<string>()))
                _buildsById[b["id"]!.Value<string>()!] = b;
        }
        _extraGearById = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        foreach (JToken tok in (_buildsDb["extraGear"] as JArray) ?? new JArray())
        {
            if (tok is JObject g && !string.IsNullOrEmpty(g["id"]?.Value<string>()))
                _extraGearById[g["id"]!.Value<string>()!] = g;
        }

        _questGuides = ReadJsonObjOrEmpty(Path.Combine(_dataDir, "quest_guides.json"));
        _questGuidesById = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        if (_questGuides["guides"] is JArray qArr)
        {
            foreach (JToken tok in qArr)
            {
                if (tok is JObject q && !string.IsNullOrEmpty(q["id"]?.Value<string>()))
                    _questGuidesById[q["id"]!.Value<string>()!] = q;
            }
        }
        else if (_questGuides["guides"] is JObject qObj)
        {
            foreach (JProperty prop in qObj.Properties())
            {
                if (prop.Value is JObject q)
                {
                    string qid = q["id"]?.Value<string>() ?? prop.Name;
                    _questGuidesById[qid] = q;
                }
            }
        }

        _storyRomance = ReadJsonObjOrEmpty(Path.Combine(_dataDir, "story_romance.json"));
        _achievements = ReadJsonObjOrEmpty(Path.Combine(_dataDir, "achievements.json"));
        _gameDict = ReadJsonObjOrEmpty(Path.Combine(_dataDir, "game_dict.json"));
    }

    private static JObject ReadJsonObjOrEmpty(string path)
    {
        try
        {
            if (File.Exists(path)) return JObject.Parse(File.ReadAllText(path, Utf8NoBom));
        }
        catch { }
        return new JObject();
    }

    private static void WriteUtf8Atomic(string targetPath, string content)
    {
        string? dir = Path.GetDirectoryName(targetPath);
        if (!string.IsNullOrEmpty(dir)) Directory.CreateDirectory(dir);
        string tmp = $"{targetPath}.tmp.{Guid.NewGuid():N}";
        try
        {
            File.WriteAllText(tmp, content, Utf8NoBom);
            File.Move(tmp, targetPath, overwrite: true);
        }
        finally
        {
            try { if (File.Exists(tmp)) File.Delete(tmp); } catch { }
        }
    }

    public List<SaveEntry> DiscoverSaves()
    {
        var roots = new List<string>();
        void AddRootIfExists(string? p)
        {
            if (string.IsNullOrWhiteSpace(p)) return;
            try
            {
                string full = Path.GetFullPath(p);
                if (Directory.Exists(full) && !roots.Contains(full, StringComparer.OrdinalIgnoreCase))
                    roots.Add(full);
            }
            catch { }
        }

        string? envDir = Environment.GetEnvironmentVariable("BG3_SAVE_DIR");
        if (!string.IsNullOrWhiteSpace(_explicitSavesDir))
        {
            AddRootIfExists(_explicitSavesDir);
        }
        else if (!string.IsNullOrWhiteSpace(envDir))
        {
            AddRootIfExists(envDir);
        }
        else
        {
            string? localApp = Environment.GetEnvironmentVariable("LOCALAPPDATA");
            if (!string.IsNullOrWhiteSpace(localApp))
            {
                string profilesDir = Path.Combine(localApp, "Larian Studios", "Baldur's Gate 3", "PlayerProfiles");
                AddRootIfExists(Path.Combine(profilesDir, "Public", "Savegames", "Story"));
                if (Directory.Exists(profilesDir))
                {
                    foreach (string pd in Directory.GetDirectories(profilesDir))
                        AddRootIfExists(Path.Combine(pd, "Savegames", "Story"));
                }
            }
            string home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            if (!string.IsNullOrWhiteSpace(home))
            {
                string macProfiles = Path.Combine(home, "Library", "Application Support", "Larian Studios", "Baldur's Gate 3", "PlayerProfiles");
                if (Directory.Exists(macProfiles))
                {
                    foreach (string pd in Directory.GetDirectories(macProfiles))
                        AddRootIfExists(Path.Combine(pd, "Savegames", "Story"));
                }
                string protonProfiles = Path.Combine(home, ".local", "share", "Steam", "steamapps", "compatdata", "1086940", "pfx", "drive_c", "users", "steamuser", "AppData", "Local", "Larian Studios", "Baldur's Gate 3", "PlayerProfiles");
                if (Directory.Exists(protonProfiles))
                {
                    foreach (string pd in Directory.GetDirectories(protonProfiles))
                        AddRootIfExists(Path.Combine(pd, "Savegames", "Story"));
                }
            }
        }

        var list = new List<SaveEntry>();
        var seenFiles = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        void TryAddLsv(string lsvPath, string idLabel)
        {
            if (string.IsNullOrEmpty(lsvPath) || !seenFiles.Add(lsvPath)) return;
            var fi = new FileInfo(lsvPath);
            string saveType = idLabel.Contains("QuickSave", StringComparison.OrdinalIgnoreCase) ? "快速存档"
                : idLabel.Contains("AutoSave", StringComparison.OrdinalIgnoreCase) ? "自动存档"
                : idLabel.Contains("Honour", StringComparison.OrdinalIgnoreCase) ? "荣誉存档"
                : "手动/自动";
            string key = ComputeCacheKey(fi);
            bool cached = IsCacheFresh(key);
            list.Add(new SaveEntry(
                SaveId: idLabel,
                Name: Path.GetFileNameWithoutExtension(fi.Name),
                FullPath: fi.FullName,
                Type: saveType,
                Size: fi.Length,
                Mtime: fi.LastWriteTime.ToString("yyyy-MM-dd HH:mm:ss", CultureInfo.InvariantCulture),
                MtimeUtcTicks: fi.LastWriteTimeUtc.Ticks,
                CacheKey: key,
                Cached: cached));
        }
        foreach (string root in roots)
        {
            try
            {
                foreach (string directLsv in Directory.GetFiles(root, "*.lsv"))
                    TryAddLsv(directLsv, Path.GetFileNameWithoutExtension(directLsv));
            }
            catch { }
            IEnumerable<string> dirs;
            try { dirs = Directory.GetDirectories(root); } catch { continue; }
            foreach (string dir in dirs)
            {
                string? lsv = null;
                try { lsv = Directory.GetFiles(dir, "*.lsv").FirstOrDefault(); } catch { }
                if (!string.IsNullOrEmpty(lsv))
                    TryAddLsv(lsv, Path.GetFileName(dir));
            }
        }
        list.Sort((a, b) => b.MtimeUtcTicks.CompareTo(a.MtimeUtcTicks));
        return list;
    }

    private static string ComputeCacheKey(FileInfo fi)
    {
        string raw = $"{fi.FullName}|{fi.Length}|{fi.LastWriteTimeUtc.Ticks}";
        byte[] hash = SHA256.HashData(Encoding.UTF8.GetBytes(raw));
        return Convert.ToHexString(hash)[..16];
    }

    private bool IsCacheFresh(string cacheKey)
    {
        try
        {
            string pJson = Path.Combine(_cacheDir, cacheKey, "parsed.json");
            if (!File.Exists(pJson)) return false;
            using var sr = new StreamReader(pJson, Utf8NoBom);
            char[] buf = new char[512];
            int n = sr.Read(buf, 0, buf.Length);
            string head = new string(buf, 0, n);
            var m = System.Text.RegularExpressions.Regex.Match(head, @"""schemaVersion""\s*:\s*(\d+)");
            return m.Success && int.TryParse(m.Groups[1].Value, out int sv) && sv >= 31;
        }
        catch { return false; }
    }

    private (SaveEntry Entry, JObject Parsed) ResolveAndLoadSave(string? saveId, bool forceReparse = false)
    {
        EnsureStaticDataLoaded();
        var saves = DiscoverSaves();
        if (saves.Count == 0)
            throw new InvalidOperationException("未在本地博德之门3存档目录中找到任何 .lsv 存档文件（可通过环境变量 BG3_SAVE_DIR 或 --saves-dir 指定存档目录）。");

        SaveEntry? hit = null;
        string want = (saveId ?? "").Trim();
        if (string.IsNullOrEmpty(want) || want.Equals("latest", StringComparison.OrdinalIgnoreCase))
        {
            hit = saves[0];
        }
        else if (int.TryParse(want, out int idx) && idx >= 0 && idx < saves.Count)
        {
            hit = saves[idx];
        }
        else
        {
            hit = saves.FirstOrDefault(s => s.SaveId.Equals(want, StringComparison.OrdinalIgnoreCase))
               ?? saves.FirstOrDefault(s => s.Name.Equals(want, StringComparison.OrdinalIgnoreCase))
               ?? saves.FirstOrDefault(s => s.CacheKey.Equals(want, StringComparison.OrdinalIgnoreCase))
               ?? saves.FirstOrDefault(s => s.SaveId.Contains(want, StringComparison.OrdinalIgnoreCase) || s.Name.Contains(want, StringComparison.OrdinalIgnoreCase));
        }

        if (hit == null)
            throw new InvalidOperationException($"未找到匹配 '{want}' 的存档，请先调用 list_saves 查看可用 saveId。");

        string pJson = Path.Combine(_cacheDir, hit.CacheKey, "parsed.json");
        if (!forceReparse && File.Exists(pJson))
        {
            try
            {
                var cached = JObject.Parse(File.ReadAllText(pJson, Utf8NoBom));
                if ((cached["schemaVersion"]?.Value<int>() ?? 0) >= 31)
                    return (hit, cached);
            }
            catch { }
        }

        // Parse live .lsv with retry if BG3 is mid-save
        Exception? lastErr = null;
        for (int attempt = 0; attempt < 3; attempt++)
        {
            try
            {
                var refs = new SaveRefData(_gameDict!, _guideChecklist!, _storyRomance!);
                var fi = new FileInfo(hit.FullPath);
                using var fs = new FileStream(hit.FullPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
                var output = SaveAnalyzer.Analyze(fs, refs, fi.Name, fi.Directory?.Name ?? "", fi.FullName, hit.CacheKey, fi.LastWriteTime);
                string workDir = Path.Combine(_cacheDir, hit.CacheKey);
                Directory.CreateDirectory(workDir);
                WriteUtf8Atomic(Path.Combine(workDir, "parsed.json"), output.Parsed.ToString(Formatting.Indented));
                if (output.ThumbWebp != null && output.ThumbWebp.Length > 0)
                {
                    string thumbPath = Path.Combine(workDir, "thumb.webp");
                    string tmp = $"{thumbPath}.tmp.{Guid.NewGuid():N}";
                    try { File.WriteAllBytes(tmp, output.ThumbWebp); File.Move(tmp, thumbPath, overwrite: true); }
                    finally { try { if (File.Exists(tmp)) File.Delete(tmp); } catch { } }
                }
                return (hit, output.Parsed);
            }
            catch (IOException ex)
            {
                lastErr = ex;
                if (attempt < 2) Thread.Sleep(350);
            }
        }
        throw lastErr ?? new IOException("无法读取存档文件");
    }

    private static bool IsPlayableHero(JObject? p)
    {
        if (p == null) return false;
        string cls = (p["classes"]?.Value<string>() ?? "").Trim();
        string orig = (p["origin"]?.Value<string>() ?? "").Trim();
        if (orig.Equals("QUEST_FOR_QuasitSummon", StringComparison.OrdinalIgnoreCase)) return false;
        if (string.IsNullOrEmpty(cls) || cls == "未知") return false;
        return true;
    }

    private static double InferCurrentActNum(JObject parsed)
    {
        double storyAct = parsed["storyRomance"]?["currentAct"]?.Value<double>() ?? 0;
        if (storyAct >= 1) return storyAct;
        string level = (parsed["level"]?.Value<string>() ?? "").ToUpperInvariant();
        if (level.StartsWith("CTY_") || level.StartsWith("BGO_") || level.StartsWith("END_") || level.StartsWith("EPI_") || level.StartsWith("INT_")) return 3;
        if (level.StartsWith("SCL_")) return 2;
        if (level.StartsWith("CRE_")) return 1.5;
        return 1;
    }

    private static double ActStringToNum(string? act)
    {
        string a = (act ?? "").Trim();
        if (a.Contains("序章") || a.Equals("Prologue", StringComparison.OrdinalIgnoreCase) || a == "0") return 0;
        if (a.Contains("1.5") || a.Contains("养育间") || a.Contains("山隘")) return 1.5;
        if (a.Contains("第二幕") || a.Contains("Act 2", StringComparison.OrdinalIgnoreCase) || a == "2") return 2;
        if (a.Contains("第三幕") || a.Contains("Act 3", StringComparison.OrdinalIgnoreCase) || a == "3") return 3;
        if (a.Contains("第一幕") || a.Contains("Act 1", StringComparison.OrdinalIgnoreCase) || a == "1") return 1;
        return 1;
    }

    private static string InferStageFromAct(double actNum) =>
        actNum >= 3 ? "Act 3" : (actNum >= 2 ? "Act 2" : (actNum >= 1.5 ? "Act 1.5" : "Act 1"));

    private static HashSet<string> GetOwnedItemIdSet(JObject parsed, JObject? profile = null)
    {
        var set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        if (parsed["ownedOwnersMap"] is JObject om)
        {
            foreach (var prop in om.Properties())
                if (prop.Value is JArray arr && arr.Count > 0) set.Add(prop.Name);
        }
        if (parsed["ownedItems"] is JArray oi)
        {
            foreach (JToken tok in oi)
            {
                string? sid = tok?["stats"]?.Value<string>();
                if (!string.IsNullOrEmpty(sid)) set.Add(sid);
            }
        }
        if (profile?["manualChecks"] is JObject mc)
        {
            foreach (var prop in mc.Properties())
            {
                if (prop.Name.StartsWith("cat:", StringComparison.Ordinal) && prop.Value.Value<bool>())
                    set.Add(prop.Name[4..]);
            }
        }
        return set;
    }

    private static HashSet<string> GetWorldItemIdSet(JObject parsed)
    {
        var set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        if (parsed["worldItemsMap"] is JObject wm)
        {
            foreach (var prop in wm.Properties())
                if (prop.Value is JArray arr && arr.Count > 0) set.Add(prop.Name);
        }
        return set;
    }

    private JObject LoadUserProfile() => ReadJsonObjOrEmpty(Path.Combine(_dataDir, "user_profile.json"));

    private static string NormalizeOriginAlias(string? raw)
    {
        string s = (raw ?? "").Trim().ToLowerInvariant();
        return s switch
        {
            "laezel" or "lae'zel" or "莱埃泽尔" => "laezel",
            "shadowheart" or "影心" => "shadowheart",
            "astarion" or "阿斯代伦" => "astarion",
            "gale" or "盖尔" => "gale",
            "wyll" or "威尔" => "wyll",
            "karlach" or "卡菈克" => "karlach",
            "halsin" or "哈尔辛" => "halsin",
            "minthara" or "明萨拉" => "minthara",
            "jaheira" or "贾希拉" => "jaheira",
            "minsc" or "明斯克" => "minsc",
            "darkurge" or "dark_urge" or "邪念" => "darkurge",
            "custom" => "custom",
            _ => ""
        };
    }

    private static string ComputeMemberPrimaryIdKey(JObject? pm)
    {
        if (pm == null) return "";
        string guid = (pm["entityGuid"]?.Value<string>() ?? pm["memberGuid"]?.Value<string>() ?? "").Trim();
        if (!string.IsNullOrEmpty(guid)) return "guid:" + guid.ToLowerInvariant();
        string orig = NormalizeOriginAlias(pm["origin"]?.Value<string>() ?? pm["memberOrigin"]?.Value<string>());
        if (!string.IsNullOrEmpty(orig) && orig != "custom" && orig != "darkurge") return "origin:" + orig;
        string nm = (pm["name"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
        return !string.IsNullOrEmpty(nm) ? "name:" + nm : "";
    }

    private static string ComputeStableWorkspaceKey(JObject parsed)
    {
        var heroes = ((parsed["party"] as JArray) ?? new JArray()).OfType<JObject>().Where(IsPlayableHero).ToList();
        if (heroes.Count == 0)
        {
            string fldPrefix = (parsed["folderName"]?.Value<string>() ?? "").Split("__")[0].Trim();
            string ldr = (parsed["leaderName"]?.Value<string>() ?? "").Trim();
            return "camp:" + (!string.IsNullOrEmpty(ldr) ? ldr : (!string.IsNullOrEmpty(fldPrefix) ? fldPrefix : "save")) + ":Custom";
        }

        JObject? anchor = null;
        var customAvatars = heroes.Where(h =>
        {
            string o = (h["origin"]?.Value<string>() ?? "").Trim();
            return o.Equals("Custom", StringComparison.OrdinalIgnoreCase) || o.Equals("DarkUrge", StringComparison.OrdinalIgnoreCase);
        }).ToList();
        if (customAvatars.Count > 0)
        {
            customAvatars.Sort((a, b) => string.Compare(
                (a["entityGuid"]?.Value<string>() ?? a["name"]?.Value<string>() ?? "").ToLowerInvariant(),
                (b["entityGuid"]?.Value<string>() ?? b["name"]?.Value<string>() ?? "").ToLowerInvariant(),
                StringComparison.Ordinal));
            anchor = customAvatars[0];
        }
        if (anchor == null)
        {
            string ldrLow = (parsed["leaderName"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
            if (!string.IsNullOrEmpty(ldrLow))
            {
                anchor = heroes.FirstOrDefault(h =>
                    (h["name"]?.Value<string>() ?? "").Trim().ToLowerInvariant() == ldrLow ||
                    (h["nameEn"]?.Value<string>() ?? "").Trim().ToLowerInvariant() == ldrLow);
            }
        }
        if (anchor == null && parsed["storyRomance"]?["companions"] is JArray comps)
        {
            var av = comps.OfType<JObject>().FirstOrDefault(c => c["isAvatar"]?.Value<bool>() == true);
            if (av != null)
            {
                string avOrig = NormalizeOriginAlias(av["id"]?.Value<string>() ?? av["name"]?.Value<string>());
                if (!string.IsNullOrEmpty(avOrig))
                    anchor = heroes.FirstOrDefault(h => NormalizeOriginAlias(h["origin"]?.Value<string>() ?? h["name"]?.Value<string>()) == avOrig);
            }
        }
        anchor ??= heroes[0];

        string guid = (anchor["entityGuid"]?.Value<string>() ?? "").Trim();
        if (!string.IsNullOrEmpty(guid)) return "guid:" + guid;
        string lName = (parsed["leaderName"]?.Value<string>() ?? anchor["name"]?.Value<string>() ?? "").Trim();
        string fPref = (parsed["folderName"]?.Value<string>() ?? "").Split("__")[0].Trim();
        return "camp:" + (!string.IsNullOrEmpty(lName) ? lName : (!string.IsNullOrEmpty(fPref) ? fPref : "save")) + ":" + (anchor["origin"]?.Value<string>() ?? "Custom");
    }

    private PackEngine.ResolvedLibrary ResolvePacks(JObject? sv, HashSet<string>? ownedSet, bool spoilerSafe)
    {
        EnsureStaticDataLoaded();
        var vanillaCatIds = new HashSet<string>(_catalogById!.Keys, StringComparer.OrdinalIgnoreCase);
        var vanillaBuildIds = new HashSet<string>(_buildsById!.Keys, StringComparer.OrdinalIgnoreCase);
        double curAct = sv != null ? InferCurrentActNum(sv) : 99;
        return _packEngine.ResolveForSave(sv, curAct, vanillaCatIds, vanillaBuildIds, ownedSet, spoilerSafe);
    }

    private static JObject BuildPacksCoverageSummary(PackEngine.ResolvedLibrary res)
    {
        int active = 0, exact = 0, uuidOnly = 0, mismatch = 0, notInSave = 0, standalone = 0, disabled = 0, ruleCount = 0, statusHits = 0;
        foreach (var pv in res.PackViews)
        {
            switch (pv.MatchStatus)
            {
                case "version_exact": exact++; break;
                case "uuid_only": uuidOnly++; break;
                case "version_mismatch": mismatch++; break;
                case "not_in_save": notInSave++; break;
                case "standalone": standalone++; break;
                case "disabled": disabled++; break;
            }
            if (pv.Active)
            {
                active++;
                ruleCount += pv.VisibleRules.Count;
                statusHits += pv.MatchedStatuses.Count;
            }
        }
        return new JObject
        {
            ["totalPacks"] = res.PackViews.Count,
            ["activePacks"] = active,
            ["versionExact"] = exact,
            ["uuidOnly"] = uuidOnly,
            ["versionMismatch"] = mismatch,
            ["notInSave"] = notInSave,
            ["standalone"] = standalone,
            ["disabled"] = disabled,
            ["missingModCount"] = res.MissingMods.Count,
            ["activePackItems"] = res.ActiveItemsById.Count,
            ["activePackBuilds"] = res.ActiveBuildsById.Count,
            ["activePackRules"] = ruleCount,
            ["liveStatusHits"] = statusHits,
            ["conflictCount"] = res.CatalogConflicts.Count,
            ["sharedRuleGroupCount"] = res.SharedRuleGroups.Count,
            ["errorCount"] = res.Errors.Count
        };
    }

    // ==================== JSON-RPC 2.0 / MCP Protocol Handler ====================

    public string? HandleJsonRpcLine(string rawJson)
    {
        if (string.IsNullOrWhiteSpace(rawJson)) return null;
        string cleanJson = rawJson.Trim().TrimStart('\uFEFF');
        if (string.IsNullOrEmpty(cleanJson)) return null;
        JObject req;
        try
        {
            req = JObject.Parse(cleanJson);
        }
        catch (Exception ex)
        {
            return MakeError(null, -32700, "Parse error: " + ex.Message).ToString(Formatting.None);
        }

        JToken? id = req["id"];
        string method = req["method"]?.Value<string>() ?? "";
        JObject @params = req["params"] as JObject ?? new JObject();

        // Notifications have no id -> return null (HTTP 202 / stdio no output)
        if (id == null || id.Type == JTokenType.Null)
        {
            return null;
        }

        try
        {
            JToken result = method switch
            {
                "initialize" => HandleInitialize(@params),
                "ping" => new JObject(),
                "tools/list" => HandleToolsList(),
                "tools/call" => HandleToolsCall(@params),
                "resources/list" => HandleResourcesList(),
                "resources/read" => HandleResourcesRead(@params),
                "prompts/list" => HandlePromptsList(),
                "prompts/get" => HandlePromptsGet(@params),
                _ => throw new KeyNotFoundException($"Method not found: {method}")
            };

            return new JObject
            {
                ["jsonrpc"] = "2.0",
                ["id"] = id,
                ["result"] = result
            }.ToString(Formatting.None);
        }
        catch (KeyNotFoundException ex)
        {
            return MakeError(id, -32601, ex.Message).ToString(Formatting.None);
        }
        catch (ArgumentException ex)
        {
            return MakeError(id, -32602, ex.Message).ToString(Formatting.None);
        }
        catch (Exception ex)
        {
            return MakeError(id, -32603, ex.Message).ToString(Formatting.None);
        }
    }

    private static JObject MakeError(JToken? id, int code, string message) => new()
    {
        ["jsonrpc"] = "2.0",
        ["id"] = id ?? JValue.CreateNull(),
        ["error"] = new JObject { ["code"] = code, ["message"] = message }
    };

    private JObject HandleInitialize(JObject @params)
    {
        string clientVer = @params["protocolVersion"]?.Value<string>() ?? "";
        string negotiated = SupportedProtocols.Contains(clientVer, StringComparer.Ordinal) ? clientVer : DefaultProtocolVersion;
        return new JObject
        {
            ["protocolVersion"] = negotiated,
            ["capabilities"] = new JObject
            {
                ["tools"] = new JObject { ["listChanged"] = false },
                ["resources"] = new JObject { ["subscribe"] = false, ["listChanged"] = false },
                ["prompts"] = new JObject { ["listChanged"] = false }
            },
            ["serverInfo"] = new JObject
            {
                ["name"] = ServerName,
                ["version"] = _appVersion
            },
            ["instructions"] = "Baldur's Gate 3 Save Companion MCP Server (read-only on game .lsv saves; can read/write the Workbench BD Planner workspace in user_profile.json with automatic undo backup). Always call get_save_overview first to understand the player's current Act, party builds, active mods, and progress. If mods or Community Packs are present, call get_mod_reference to read verified Mod items, custom rules/status hits, builds, and XP curves instead of guessing. Call search_catalog before recommending or assigning item IDs so every item ID is verified against the 564-item vanilla database and active Community Packs."
        };
    }

    private static JObject HandleToolsList()
    {
        JObject Tool(string name, string desc, JObject props, string[]? required = null, bool readOnly = true) => new()
        {
            ["name"] = name,
            ["description"] = desc,
            ["inputSchema"] = new JObject
            {
                ["type"] = "object",
                ["properties"] = props,
                ["required"] = new JArray(required ?? Array.Empty<string>())
            },
            ["annotations"] = new JObject
            {
                ["readOnlyHint"] = readOnly,
                ["destructiveHint"] = false,
                ["idempotentHint"] = readOnly
            }
        };

        return new JObject
        {
            ["tools"] = new JArray(
                Tool("list_saves",
                    "List discovered local Baldur's Gate 3 (.lsv) saves sorted newest-first, returning opaque saveIds (no local paths exposed), save names, types, timestamps, and cache status.",
                    new JObject
                    {
                        ["limit"] = new JObject { ["type"] = "integer", ["description"] = "Max saves to return (1-50, default 15)." }
                    }),
                Tool("get_save_overview",
                    "Get a compact, AI-ready overview of a BG3 save (defaults to newest save after F5): Act, location, Honour integrity, active mods[] (with UUID & exact version64) and Community Pack coverage summary, active party members (level, class splits, base & live stats, feats, elixir, camp buffs, permanent buffs, optional rawStatuses, 12-slot equipped gear), camp reserves, materials/tadpoles, missable gate counts, and camp-night queue summary.",
                    new JObject
                    {
                        ["saveId"] = new JObject { ["type"] = "string", ["description"] = "Save ID from list_saves or 'latest' (default)." },
                        ["spoilerSafe"] = new JObject { ["type"] = "boolean", ["description"] = "If true, masks future-Act hints beyond current Act." },
                        ["includeRawStatuses"] = new JObject { ["type"] = "boolean", ["description"] = "If true, include each active party member's rawStatuses list for Mod status verification." },
                        ["forceReparse"] = new JObject { ["type"] = "boolean", ["description"] = "Force fresh parse ignoring disk cache." }
                    }),
                Tool("get_missable_and_route_plan",
                    "Get actionable route-planning data: upcoming point-of-no-return missable gates, missing Core BiS gear grouped by region/vendor with (X, Y) coordinates, unacquired permanent bonuses, and uncollected key materials/tadpoles.",
                    new JObject
                    {
                        ["saveId"] = new JObject { ["type"] = "string", ["description"] = "Save ID or 'latest'." },
                        ["act"] = new JObject { ["type"] = "string", ["description"] = "Filter Act: 'CURRENT' (default), 'ALL', 'Act 1', 'Act 1.5', 'Act 2', or 'Act 3'." },
                        ["spoilerSafe"] = new JObject { ["type"] = "boolean", ["description"] = "Cap output at current save Act." },
                        ["onlyCoreGear"] = new JObject { ["type"] = "boolean", ["description"] = "If true (default), list Core BiS missing items; false includes all missing items up to 80." }
                    }),
                Tool("get_inventory_and_loadout",
                    "Inspect all owned notable magical equipment across party equipped slots, party bags, Camp Traveller's Chest, and camp companions (grouped by slot), PLUS optional non-vanilla custom Mod items, the current Workbench BD Planner workspace, and unique-item conflict report.",
                    new JObject
                    {
                        ["saveId"] = new JObject { ["type"] = "string", ["description"] = "Save ID or 'latest'." },
                        ["onlyIdle"] = new JObject { ["type"] = "boolean", ["description"] = "If true, return only unequipped items in bags/camp chest/camp companions." },
                        ["slot"] = new JObject { ["type"] = "string", ["description"] = "Optional slot filter (e.g. '头盔/饰环', 'Helmet', '护甲/服装', '近战武器', '戒指', '项链')." },
                        ["includeModItems"] = new JObject { ["type"] = "boolean", ["description"] = "If true, also return non-vanilla custom Mod items detected in inventory, enriched with active Community Pack metadata." }
                    }),
                Tool("search_catalog",
                    "Search the verified 564-item vanilla BG3 equipment database AND active Community Mod Pack items with live owned/world status in the selected save. Use this to verify exact item IDs before calling update_bd_loadout.",
                    new JObject
                    {
                        ["query"] = new JObject { ["type"] = "string", ["description"] = "Keyword matching ZH/EN item name, effect, source, vendor, or item ID." },
                        ["act"] = new JObject { ["type"] = "string", ["description"] = "Act filter: 'ALL', '序章', 'Act 1', 'Act 1.5', 'Act 2', 'Act 3'." },
                        ["slot"] = new JObject { ["type"] = "string", ["description"] = "Slot filter (ZH or EN, e.g. 'Gloves', '手套', 'Ring', '戒指', 'Ranged', '远程武器')." },
                        ["vendor"] = new JObject { ["type"] = "string", ["description"] = "Vendor name substring (e.g. 'Dammon', '戴摩', 'Araj', '阿拉吉', 'Roah')." },
                        ["coreOnly"] = new JObject { ["type"] = "boolean", ["description"] = "Only return Core BiS items." },
                        ["ownedStatus"] = new JObject { ["type"] = "string", ["description"] = "'ALL' (default), 'OWNED', or 'MISSING'." },
                        ["saveId"] = new JObject { ["type"] = "string", ["description"] = "Save ID or 'latest' for owned/world lookup." },
                        ["spoilerSafe"] = new JObject { ["type"] = "boolean", ["description"] = "Hide items from Acts beyond current save Act." },
                        ["limit"] = new JObject { ["type"] = "integer", ["description"] = "Max results (1-60, default 25)." }
                    }),
                Tool("get_quests_and_story",
                    "Get active/completed/unstarted high-value quests (with next hints and cutoff warnings), queued camp long-rest scenes, and companion approval/romance thresholds.",
                    new JObject
                    {
                        ["saveId"] = new JObject { ["type"] = "string", ["description"] = "Save ID or 'latest'." },
                        ["status"] = new JObject { ["type"] = "string", ["description"] = "'active' (default), 'missed_high_value', 'completed', or 'all'." },
                        ["act"] = new JObject { ["type"] = "string", ["description"] = "Optional Act filter." },
                        ["spoilerSafe"] = new JObject { ["type"] = "boolean", ["description"] = "Mask future Acts and future companions/thresholds." }
                    }),
                Tool("get_build_templates",
                    "Browse or inspect the 24 curated Patch 8 Honour Mode build templates plus any active Community Pack builds (27-point-buy stats, Lv1-12 leveling plan, combat loop, and 4-stage gear matrix).",
                    new JObject
                    {
                        ["query"] = new JObject { ["type"] = "string", ["description"] = "Optional search keyword (class, role, build name)." },
                        ["buildId"] = new JObject { ["type"] = "string", ["description"] = "Exact build ID to fetch full Lv1-12 leveling steps and 4-stage gear matrix." }
                    }),
                Tool("get_mod_reference",
                    "Inspect player-installed Community Mod/BD Data Packs (packs/*.json) matched against the save's mods[] by UUID and version64. Returns pack coverage, missing save mods, Mod catalog items, Mod rules with live party rawStatuses verification, community builds, XP curves, shared multi-source rule groups, and vanilla/multi-pack conflicts.",
                    new JObject
                    {
                        ["saveId"] = new JObject { ["type"] = "string", ["description"] = "Save ID or 'latest' (default)." },
                        ["view"] = new JObject { ["type"] = "string", ["description"] = "View slice: 'summary' (default), 'mods', 'catalog', 'rules', 'builds', 'xp', 'pack', or 'all'." },
                        ["uuid"] = new JObject { ["type"] = "string", ["description"] = "Optional Mod UUID or packKey filter (required for view='pack')." },
                        ["query"] = new JObject { ["type"] = "string", ["description"] = "Optional keyword filter across pack items, rules, and builds." },
                        ["spoilerSafe"] = new JObject { ["type"] = "boolean", ["description"] = "Default true: hides spoiler-marked and future-Act pack entries beyond the save's current Act." },
                        ["limit"] = new JObject { ["type"] = "integer", ["description"] = "Pagination limit (1-100, default 40)." },
                        ["offset"] = new JObject { ["type"] = "integer", ["description"] = "Pagination offset (>=0, default 0)." }
                    }),
                Tool("compare_saves",
                    "Compare two saves (defaults to previous save vs latest save) to see newly completed quests, progressed quests, newly acquired items, and newly unlocked waypoints.",
                    new JObject
                    {
                        ["saveIdA"] = new JObject { ["type"] = "string", ["description"] = "Older save ID (defaults to index '1', the save before latest)." },
                        ["saveIdB"] = new JObject { ["type"] = "string", ["description"] = "Newer save ID (defaults to 'latest')." }
                    }),
                Tool("update_bd_loadout",
                    "Write a planned party BD loadout (build templates, custom stats/feats/elixirs, equipment slots across Act 1/1.5/2/3, and permanent bonus assignments) directly into the Workbench BD Planner workspace (data/user_profile.json). Never modifies any game .lsv save. Validates all item/build IDs, saves an automatic Undo snapshot, and live-syncs to the open web UI.",
                    new JObject
                    {
                        ["saveId"] = new JObject { ["type"] = "string", ["description"] = "Save ID or 'latest' to bind to the right campaign workspace." },
                        ["stage"] = new JObject { ["type"] = "string", ["description"] = "Target stage: 'Act 1', 'Act 1.5', 'Act 2', or 'Act 3'." },
                        ["note"] = new JObject { ["type"] = "string", ["description"] = "Short summary of this AI plan (shown in Workbench toast notification)." },
                        ["replaceMissingSlots"] = new JObject { ["type"] = "boolean", ["description"] = "If true, clears unspecified slots on patched members; default false merges." },
                        ["members"] = new JObject
                        {
                            ["type"] = "array",
                            ["description"] = "List of member updates matched by memberIndex (0-based) or name/origin.",
                            ["items"] = new JObject
                            {
                                ["type"] = "object",
                                ["properties"] = new JObject
                                {
                                    ["memberIndex"] = new JObject { ["type"] = "integer", ["description"] = "0-based active party index." },
                                    ["name"] = new JObject { ["type"] = "string", ["description"] = "Character name or origin to match (e.g. 'Lae\\'zel', '莱埃泽尔', 'Gale')." },
                                    ["buildId"] = new JObject { ["type"] = "string", ["description"] = "Template ID from get_build_templates, '__custom__', or '' to clear." },
                                    ["autoFillFromBuild"] = new JObject { ["type"] = "boolean", ["description"] = "Auto-fill gear slots from buildId's stage matrix if slots not explicitly provided." },
                                    ["role"] = new JObject { ["type"] = "string" },
                                    ["custom"] = new JObject
                                    {
                                        ["type"] = "object",
                                        ["properties"] = new JObject
                                        {
                                            ["classSplit"] = new JObject { ["type"] = "string" },
                                            ["primaryStat"] = new JObject { ["type"] = "string", ["description"] = "str/dex/con/int/wis/cha or 力/敏/体/智/感/魅" },
                                            ["stats"] = new JObject { ["type"] = "object", ["description"] = "{str, dex, con, int, wis, cha} (8-17 base point-buy)" },
                                            ["asiBonus"] = new JObject { ["type"] = "integer" },
                                            ["feats"] = new JObject { ["type"] = "string" },
                                            ["elixir"] = new JObject { ["type"] = "string" },
                                            ["skills"] = new JObject { ["type"] = "array", ["items"] = new JObject { ["type"] = "string" } }
                                        }
                                    },
                                    ["slots"] = new JObject { ["type"] = "object", ["description"] = "Map of slot key (head, cloak, chest, gloves, boots, amulet, ring1, ring2, main/mainhand, off/offhand, ranged, rangedOff) -> verified item ID (or '' to clear)." },
                                    ["stageSlots"] = new JObject { ["type"] = "object", ["description"] = "Optional multi-stage slots map: { 'Act 1': {...}, 'Act 1.5': {...}, 'Act 2': {...}, 'Act 3': {...} }." }
                                }
                            }
                        },
                        ["permaPlan"] = new JObject
                        {
                            ["type"] = "object",
                            ["properties"] = new JObject
                            {
                                ["mode"] = new JObject { ["type"] = "string", ["description"] = "'linked' | 'none' | 'full'" },
                                ["hagHairOwner"] = new JObject { ["description"] = "Member index (0..3), member name, -1 (skip), or null (auto)." },
                                ["arajOwner"] = new JObject { ["description"] = "Member index (0..3), member name, -1 (skip), or null (auto)." },
                                ["thayOwner"] = new JObject { ["description"] = "Member index (0..3), member name, -1 (skip), or null (auto)." },
                                ["mirrors"] = new JObject { ["type"] = "array", ["items"] = new JObject { ["type"] = "boolean" } },
                                ["mirrorMinorCha"] = new JObject { ["type"] = "array", ["items"] = new JObject { ["type"] = "boolean" } },
                                ["boooal"] = new JObject { ["type"] = "boolean" }
                            }
                        }
                    },
                    readOnly: false),
                Tool("undo_last_bd_loadout",
                    "Revert the most recent update_bd_loadout change back to the automatically saved pre-AI backup snapshot (live-synced to the open Workbench).",
                    new JObject(),
                    readOnly: false)
            )
        };
    }

    private JObject HandleToolsCall(JObject @params)
    {
        string name = @params["name"]?.Value<string>() ?? "";
        JObject args = @params["arguments"] as JObject ?? new JObject();
        try
        {
            JToken payload = name switch
            {
                "list_saves" => ToolListSaves(args),
                "get_save_overview" => ToolGetSaveOverview(args),
                "get_missable_and_route_plan" => ToolGetMissableAndRoutePlan(args),
                "get_inventory_and_loadout" => ToolGetInventoryAndLoadout(args),
                "search_catalog" => ToolSearchCatalog(args),
                "get_quests_and_story" => ToolGetQuestsAndStory(args),
                "get_build_templates" => ToolGetBuildTemplates(args),
                "get_mod_reference" => ToolGetModReference(args),
                "compare_saves" => ToolCompareSaves(args),
                "update_bd_loadout" => ToolUpdateBdLoadout(args),
                "undo_last_bd_loadout" => ToolUndoLastBdLoadout(),
                _ => throw new ArgumentException($"Unknown tool: {name}")
            };

            return new JObject
            {
                ["content"] = new JArray(new JObject
                {
                    ["type"] = "text",
                    ["text"] = payload.ToString(Formatting.Indented)
                }),
                ["isError"] = false
            };
        }
        catch (Exception ex)
        {
            return new JObject
            {
                ["content"] = new JArray(new JObject
                {
                    ["type"] = "text",
                    ["text"] = new JObject { ["error"] = ex.Message }.ToString(Formatting.None)
                }),
                ["isError"] = true
            };
        }
    }

    private static JObject HandleResourcesList() => new()
    {
        ["resources"] = new JArray(
            new JObject
            {
                ["uri"] = "bg3://save/latest/brief",
                ["name"] = "Latest BG3 Save Briefing (Markdown)",
                ["description"] = "Compact privacy-scrubbed Markdown briefing of the latest BG3 save for instant route & build planning.",
                ["mimeType"] = "text/markdown"
            },
            new JObject
            {
                ["uri"] = "bg3://workbench/loadout/current",
                ["name"] = "Current Workbench BD Planner Workspace",
                ["description"] = "Active campaign BD planner workspace JSON (stage, 4-hero builds/slots, permanent bonus plan).",
                ["mimeType"] = "application/json"
            },
            new JObject
            {
                ["uri"] = "bg3://packs/active",
                ["name"] = "Active Community Mod & BD Data Packs",
                ["description"] = "Matched Community Pack coverage, active Mod items/rules/builds/XP curves, and missing save mods.",
                ["mimeType"] = "application/json"
            })
    };

    private JObject HandleResourcesRead(JObject @params)
    {
        string uri = @params["uri"]?.Value<string>() ?? "";
        if (uri == "bg3://save/latest/brief")
        {
            string md = BuildMarkdownBriefing(null, "zh", false);
            return new JObject
            {
                ["contents"] = new JArray(new JObject
                {
                    ["uri"] = uri,
                    ["mimeType"] = "text/markdown",
                    ["text"] = md
                })
            };
        }
        if (uri == "bg3://workbench/loadout/current")
        {
            var prof = LoadUserProfile();
            var outObj = new JObject
            {
                ["loadoutStage"] = prof["loadoutStage"] ?? "Act 1",
                ["loadoutParty"] = prof["loadoutParty"] ?? new JArray(),
                ["permaPlan"] = prof["permaPlan"] ?? new JObject(),
                ["updatedAt"] = prof["updatedAt"] ?? "",
                ["updatedBy"] = prof["updatedBy"] ?? ""
            };
            return new JObject
            {
                ["contents"] = new JArray(new JObject
                {
                    ["uri"] = uri,
                    ["mimeType"] = "application/json",
                    ["text"] = outObj.ToString(Formatting.Indented)
                })
            };
        }
        if (uri == "bg3://packs/active")
        {
            var refData = ToolGetModReference(new JObject { ["view"] = "summary", ["spoilerSafe"] = true });
            return new JObject
            {
                ["contents"] = new JArray(new JObject
                {
                    ["uri"] = uri,
                    ["mimeType"] = "application/json",
                    ["text"] = refData.ToString(Formatting.Indented)
                })
            };
        }
        throw new ArgumentException($"Unknown resource URI: {uri}");
    }

    private static JObject HandlePromptsList() => new()
    {
        ["prompts"] = new JArray(
            new JObject
            {
                ["name"] = "plan_route",
                ["description"] = "Plan an optimal missable-safe route for the player's current Act before crossing the next point of no return.",
                ["arguments"] = new JArray(
                    new JObject { ["name"] = "spoilerSafe", ["description"] = "true to avoid spoiling future Acts", ["required"] = false })
            },
            new JObject
            {
                ["name"] = "optimize_party_builds",
                ["description"] = "Design conflict-free builds, leveling/feat steps, and equipment loadouts from the player's current save & inventory, then write them into the Workbench BD Planner.",
                ["arguments"] = new JArray(
                    new JObject { ["name"] = "goal", ["description"] = "Optional preference (e.g. Honour Mode meta, no elixirs, keep current classes)", ["required"] = false })
            },
            new JObject
            {
                ["name"] = "camp_and_respec_audit",
                ["description"] = "Audit active party stat/feat efficiency, missing camp buffs, and queued long-rest camp scenes."
            },
            new JObject
            {
                ["name"] = "audit_modded_save",
                ["description"] = "Audit a modded BG3 save using active Community Packs: verify Mod version coverage, active status/rule hits, custom gear/builds, and missing packs.",
                ["arguments"] = new JArray(
                    new JObject { ["name"] = "spoilerSafe", ["description"] = "true (default) to hide future-Act or spoiler-marked Mod entries", ["required"] = false })
            })
    };

    private static JObject HandlePromptsGet(JObject @params)
    {
        string name = @params["name"]?.Value<string>() ?? "";
        JObject args = @params["arguments"] as JObject ?? new JObject();
        string text = name switch
        {
            "plan_route" => $"Call get_save_overview(spoilerSafe={(args["spoilerSafe"]?.Value<string>() == "true" ? "true" : "false")}), get_missable_and_route_plan, and get_quests_and_story. Then give a clear, step-by-step route order before the next point-of-no-return gate, listing exact coordinates for missing Core gear, permanent bonuses, and urgent quests.",
            "optimize_party_builds" => $"Call get_save_overview, get_inventory_and_loadout, and get_build_templates. {(string.IsNullOrWhiteSpace(args["goal"]?.Value<string>()) ? "" : "Player preference: " + args["goal"]!.Value<string>() + ". ")}Verify every item ID via search_catalog, design a zero-conflict 4-hero loadout + next-level stat/feat roadmap, and apply it directly to the Workbench with update_bd_loadout.",
            "camp_and_respec_audit" => "Call get_save_overview and get_quests_and_story. Check whether the party should Long Rest now (queued camp scenes), flag missing Longstrider/Aid/Elixirs, and point out any odd-stat waste or suboptimal feats.",
            "audit_modded_save" => $"Call get_save_overview(includeRawStatuses=true), get_inventory_and_loadout(includeModItems=true), and get_mod_reference(view='all', spoilerSafe={(args["spoilerSafe"]?.Value<string>() == "false" ? "false" : "true")}). Summarize matched Mod rules/statuses actually active on the party, list owned/missing Mod gear, highlight any version_mismatch or missing Mod packs (without fabricating rules for uncovered mods), and recommend next steps.",
            _ => throw new ArgumentException($"Unknown prompt: {name}")
        };
        return new JObject
        {
            ["messages"] = new JArray(new JObject
            {
                ["role"] = "user",
                ["content"] = new JObject { ["type"] = "text", ["text"] = text }
            })
        };
    }

    // ==================== Tool Implementations ====================

    private JObject ToolListSaves(JObject args)
    {
        int limit = Math.Clamp(args["limit"]?.Value<int>() ?? 15, 1, 50);
        var saves = DiscoverSaves();
        var arr = new JArray();
        for (int i = 0; i < Math.Min(limit, saves.Count); i++)
        {
            var s = saves[i];
            arr.Add(new JObject
            {
                ["index"] = i,
                ["saveId"] = s.SaveId,
                ["name"] = s.Name,
                ["type"] = s.Type,
                ["mtime"] = s.Mtime,
                ["sizeMB"] = Math.Round(s.Size / 1048576.0, 2),
                ["cached"] = s.Cached
            });
        }
        return new JObject
        {
            ["totalDiscovered"] = saves.Count,
            ["saves"] = arr
        };
    }

    private JObject ToolGetSaveOverview(JObject args)
    {
        bool spoilerSafe = args["spoilerSafe"]?.Value<bool>() ?? false;
        bool includeRawStatuses = args["includeRawStatuses"]?.Value<bool>() ?? false;
        bool force = args["forceReparse"]?.Value<bool>() ?? false;
        var (entry, sv) = ResolveAndLoadSave(args["saveId"]?.Value<string>(), force);
        var profile = LoadUserProfile();
        double curAct = InferCurrentActNum(sv);
        var ownedSet = GetOwnedItemIdSet(sv, profile);
        var resolvedPacks = ResolvePacks(sv, ownedSet, spoilerSafe);

        // Index equipped items from sv["ownedItems"] by ownerGuid and owner name (matches SaveAnalyzer schema)
        var eqByGuid = new Dictionary<string, List<JObject>>(StringComparer.OrdinalIgnoreCase);
        var eqByName = new Dictionary<string, List<JObject>>(StringComparer.OrdinalIgnoreCase);
        foreach (JObject oi in ((sv["ownedItems"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            if (oi["equipped"]?.Value<bool>() != true) continue;
            string og = (oi["ownerGuid"]?.Value<string>() ?? "").Trim();
            string on = (oi["owner"]?.Value<string>() ?? "").Trim();
            if (!string.IsNullOrEmpty(og))
            {
                if (!eqByGuid.TryGetValue(og, out var gl)) { gl = new List<JObject>(); eqByGuid[og] = gl; }
                gl.Add(oi);
            }
            if (!string.IsNullOrEmpty(on))
            {
                if (!eqByName.TryGetValue(on, out var nl)) { nl = new List<JObject>(); eqByName[on] = nl; }
                nl.Add(oi);
            }
        }

        var partyArr = new JArray();
        var heroes = ((sv["party"] as JArray) ?? new JArray()).OfType<JObject>().Where(IsPlayableHero).ToList();
        foreach (var p in heroes)
        {
            var eqCompact = new JObject();
            string pGuid = (p["entityGuid"]?.Value<string>() ?? "").Trim();
            string pName = (p["name"]?.Value<string>() ?? "").Trim();
            List<JObject>? heroEq = (!string.IsNullOrEmpty(pGuid) && eqByGuid.TryGetValue(pGuid, out var byG)) ? byG
                : (!string.IsNullOrEmpty(pName) && eqByName.TryGetValue(pName, out var byN)) ? byN : null;
            if (heroEq != null)
            {
                foreach (JObject eq in heroEq.OrderBy(x => x["equipOrder"]?.Value<int>() ?? 99))
                {
                    string rawSlot = (eq["equipSlotKey"]?.Value<string>() ?? eq["equipSlot"]?.Value<string>() ?? "other").Trim();
                    string slot = SlotAliases.TryGetValue(rawSlot, out var canon) ? canon : rawSlot;
                    string statsId = eq["stats"]?.Value<string>() ?? "";
                    bool fromPack = false;
                    JObject? cat = !string.IsNullOrEmpty(statsId) && _catalogById!.TryGetValue(statsId, out var cObj) ? cObj : null;
                    if (cat == null && !string.IsNullOrEmpty(statsId) && resolvedPacks.ActiveItemsById.TryGetValue(statsId, out var pObj))
                    {
                        cat = pObj;
                        fromPack = true;
                    }
                    var eqNode = new JObject
                    {
                        ["id"] = statsId,
                        ["zh"] = cat?["zh"] ?? eq["zh"] ?? statsId,
                        ["en"] = cat?["en"] ?? eq["en"] ?? "",
                        ["rarity"] = cat?["rarity"] ?? eq["rarity"] ?? "Common",
                        ["slotZh"] = eq["equipSlot"] ?? slot,
                        ["slotEn"] = eq["equipSlotEn"] ?? slot
                    };
                    if (fromPack) eqNode["fromPack"] = true;
                    if (eq["isModItem"]?.Value<bool>() == true) eqNode["isModItem"] = true;
                    eqCompact[slot] = eqNode;
                }
            }
            var heroNode = new JObject
            {
                ["name"] = p["name"] ?? "",
                ["nameEn"] = p["nameEn"] ?? "",
                ["origin"] = p["origin"] ?? "",
                ["level"] = p["level"] ?? 1,
                ["xp"] = p["xpTotal"] ?? p["xp"] ?? 0,
                ["classes"] = p["classes"] ?? "",
                ["classesEn"] = p["classesEn"] ?? "",
                ["classSplits"] = p["classSplits"] ?? new JArray(),
                ["baseAbilities"] = p["baseAbilities"] ?? new JObject(),
                ["abilities"] = p["abilities"] ?? new JObject(),
                ["saveFeats"] = p["saveFeats"] ?? new JArray(),
                ["elixir"] = p["elixir"] ?? "",
                ["elixirEn"] = p["elixirEn"] ?? "",
                ["campBuffs"] = p["campBuffs"] ?? new JObject(),
                ["hagHairStat"] = p["hagHairStat"] ?? "",
                ["mirrorStat"] = p["mirrorStat"] ?? "",
                ["hasMinorChaBoon"] = p["hasMinorChaBoon"] ?? false,
                ["hasBoooal"] = p["hasBoooal"] ?? false,
                ["permaStatuses"] = p["permaStatuses"] ?? new JArray(),
                ["permaStatusesEn"] = p["permaStatusesEn"] ?? new JArray(),
                ["equipped"] = eqCompact
            };
            if (includeRawStatuses)
                heroNode["rawStatuses"] = p["rawStatuses"] ?? new JArray();
            partyArr.Add(heroNode);
        }

        int coreTotal = 0, coreOwned = 0, actOwned = 0, actTotal = 0;
        foreach (JObject it in _catalog!.OfType<JObject>())
        {
            double itAct = ActStringToNum(it["act"]?.Value<string>());
            if (spoilerSafe && itAct > curAct) continue;
            bool isCore = it["isCore"]?.Value<bool>() == true;
            bool owned = ownedSet.Contains(it["id"]?.Value<string>() ?? "");
            if (isCore) { coreTotal++; if (owned) coreOwned++; }
            if (Math.Abs(itAct - curAct) < 0.01) { actTotal++; if (owned) actOwned++; }
        }

        int queuedNights = ((sv["storyRomance"]?["queuedNights"] as JArray) ?? new JArray()).Count;
        var quests = ((sv["quests"] as JArray) ?? new JArray()).OfType<JObject>().ToList();
        int activeQuests = quests.Count(q => (q["status"]?.Value<string>() ?? "") == "active");
        int completedQuests = quests.Count(q => (q["status"]?.Value<string>() ?? "") == "completed");

        var modsOut = new JArray();
        foreach (JObject m in ((sv["mods"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            modsOut.Add(new JObject
            {
                ["name"] = m["name"] ?? "",
                ["folder"] = m["folder"] ?? "",
                ["uuid"] = m["uuid"] ?? "",
                ["version64"] = m["version64"] ?? ""
            });
        }

        return new JObject
        {
            ["saveId"] = entry.SaveId,
            ["saveName"] = sv["saveName"] ?? entry.Name,
            ["saveTime"] = sv["saveTime"] ?? entry.Mtime,
            ["gameVersion"] = sv["gameVersion"] ?? "",
            ["playTime"] = sv["playTime"] ?? "",
            ["currentAct"] = curAct,
            ["level"] = sv["level"] ?? "",
            ["levelZh"] = sv["levelZh"] ?? "",
            ["isHonour"] = sv["isHonour"] ?? false,
            ["disabledSingleSave"] = sv["disabledSingleSave"] ?? false,
            ["difficulty"] = sv["difficulty"] ?? new JArray(),
            ["modded"] = sv["modded"] ?? false,
            ["modCount"] = modsOut.Count,
            ["mods"] = modsOut,
            ["packsSummary"] = BuildPacksCoverageSummary(resolvedPacks),
            ["waypointsUnlocked"] = ((sv["waypoints"] as JArray) ?? new JArray()).Count,
            ["workspaceKey"] = ComputeStableWorkspaceKey(sv),
            ["party"] = partyArr,
            ["campCompanions"] = sv["campCompanions"] ?? new JArray(),
            ["partyInspection"] = sv["partyInspection"] ?? new JObject(),
            ["keyMaterials"] = sv["keyMaterials"] ?? new JObject(),
            ["progressSummary"] = new JObject
            {
                ["catalogOwnedTotal"] = ownedSet.Count(id => _catalogById!.ContainsKey(id)),
                ["catalogTotal"] = _catalog!.Count,
                ["coreOwned"] = coreOwned,
                ["coreTotal"] = coreTotal,
                ["currentActOwned"] = actOwned,
                ["currentActTotal"] = actTotal,
                ["activeQuests"] = activeQuests,
                ["completedQuests"] = completedQuests,
                ["queuedCampNights"] = queuedNights
            }
        };
    }

    private JObject ToolGetMissableAndRoutePlan(JObject args)
    {
        bool spoilerSafe = args["spoilerSafe"]?.Value<bool>() ?? false;
        bool onlyCore = args["onlyCoreGear"]?.Value<bool>() ?? true;
        string actFilter = (args["act"]?.Value<string>() ?? "CURRENT").Trim();
        var (entry, sv) = ResolveAndLoadSave(args["saveId"]?.Value<string>());
        var profile = LoadUserProfile();
        double curAct = InferCurrentActNum(sv);
        var ownedSet = GetOwnedItemIdSet(sv, profile);
        var worldSet = GetWorldItemIdSet(sv);

        var permaById = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        foreach (JObject pb in ((sv["permaBonuses"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            string? pid = pb["id"]?.Value<string>();
            if (!string.IsNullOrEmpty(pid)) permaById[pid] = pb;
        }

        // 1. Evaluate missable gates
        var gatesArr = new JArray();
        foreach (JObject g in ((_guideChecklist!["missableGates"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            double gAct = ActStringToNum(g["act"]?.Value<string>());
            if (spoilerSafe && gAct > curAct) continue;
            var missingItems = new JArray();
            foreach (JToken cidTok in (g["checkItems"] as JArray) ?? new JArray())
            {
                string cid = cidTok.Value<string>() ?? "";
                if (string.IsNullOrEmpty(cid) || ownedSet.Contains(cid)) continue;
                var cat = _catalogById!.TryGetValue(cid, out var co) ? co : null;
                missingItems.Add(new JObject
                {
                    ["id"] = cid,
                    ["zh"] = cat?["zh"] ?? cid,
                    ["en"] = cat?["en"] ?? "",
                    ["coords"] = cat?["coords"] ?? "",
                    ["source"] = cat?["source"] ?? "",
                    ["inWorld"] = worldSet.Contains(cid)
                });
            }
            var missingPerma = new JArray();
            foreach (JToken pidTok in (g["checkPerma"] as JArray) ?? new JArray())
            {
                string pid = pidTok.Value<string>() ?? "";
                if (string.IsNullOrEmpty(pid)) continue;
                bool acq = permaById.TryGetValue(pid, out var pObj) && pObj["acquired"]?.Value<bool>() == true;
                if (acq) continue;
                missingPerma.Add(new JObject
                {
                    ["id"] = pid,
                    ["name"] = pObj?["name"] ?? pid
                });
            }
            gatesArr.Add(new JObject
            {
                ["id"] = g["id"] ?? "",
                ["act"] = g["act"] ?? "",
                ["title"] = g["title"] ?? "",
                ["severity"] = g["severity"] ?? "high",
                ["warning"] = g["warning"] ?? "",
                ["missingItemCount"] = missingItems.Count,
                ["missingPermaCount"] = missingPerma.Count,
                ["missingItems"] = missingItems,
                ["missingPerma"] = missingPerma
            });
        }

        // 2. Missing items in target act(s)
        double targetAct = actFilter.Equals("CURRENT", StringComparison.OrdinalIgnoreCase)
            ? curAct
            : (actFilter.Equals("ALL", StringComparison.OrdinalIgnoreCase) ? -1 : ActStringToNum(actFilter));
        var missingGear = new JArray();
        foreach (JObject it in _catalog!.OfType<JObject>())
        {
            string id = it["id"]?.Value<string>() ?? "";
            if (ownedSet.Contains(id)) continue;
            if (onlyCore && it["isCore"]?.Value<bool>() != true) continue;
            double itAct = ActStringToNum(it["act"]?.Value<string>());
            if (spoilerSafe && itAct > curAct) continue;
            if (targetAct >= 0 && Math.Abs(itAct - targetAct) > 0.01) continue;
            missingGear.Add(new JObject
            {
                ["id"] = id,
                ["zh"] = it["zh"] ?? "",
                ["en"] = it["en"] ?? "",
                ["act"] = it["act"] ?? "",
                ["region"] = it["region"] ?? "",
                ["slot"] = it["slot"] ?? "",
                ["rarity"] = it["rarity"] ?? "",
                ["isCore"] = it["isCore"] ?? false,
                ["coords"] = it["coords"] ?? "",
                ["source"] = it["source"] ?? "",
                ["vendors"] = new JArray(((it["vendors"] as JArray) ?? new JArray()).Select(v => v["vendor"]?.Value<string>() ?? "").Where(s => !string.IsNullOrEmpty(s)).Distinct()),
                ["inWorld"] = worldSet.Contains(id)
            });
            if (missingGear.Count >= 80) break;
        }

        // 3. Unacquired permanent bonuses
        var todoPerma = new JArray();
        foreach (JObject pb in ((_guideChecklist["permaBonuses"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            double pAct = ActStringToNum(pb["act"]?.Value<string>());
            if (spoilerSafe && pAct > curAct) continue;
            if (targetAct >= 0 && Math.Abs(pAct - targetAct) > 0.01) continue;
            string pid = pb["id"]?.Value<string>() ?? "";
            bool acq = permaById.TryGetValue(pid, out var livePb) && livePb["acquired"]?.Value<bool>() == true;
            if (acq) continue;
            todoPerma.Add(new JObject
            {
                ["id"] = pid,
                ["act"] = pb["act"] ?? "",
                ["name"] = pb["name"] ?? "",
                ["target"] = pb["target"] ?? "",
                ["detail"] = pb["detail"] ?? "",
                ["warning"] = pb["warning"] ?? ""
            });
        }

        return new JObject
        {
            ["saveId"] = entry.SaveId,
            ["currentAct"] = curAct,
            ["actFilter"] = actFilter,
            ["missableGates"] = gatesArr,
            ["missingGearCount"] = missingGear.Count,
            ["missingGear"] = missingGear,
            ["missingPermanentBonuses"] = todoPerma
        };
    }

    private JObject ToolGetInventoryAndLoadout(JObject args)
    {
        bool onlyIdle = args["onlyIdle"]?.Value<bool>() ?? false;
        bool includeModItems = args["includeModItems"]?.Value<bool>() ?? false;
        string slotFilter = (args["slot"]?.Value<string>() ?? "").Trim();
        var (entry, sv) = ResolveAndLoadSave(args["saveId"]?.Value<string>());
        var profile = LoadUserProfile();
        string wsKey = ComputeStableWorkspaceKey(sv);
        var resolvedPacks = ResolvePacks(sv, GetOwnedItemIdSet(sv, profile), false);

        var ownedBySlot = new JObject();
        var modItemsOut = new JArray();
        int totalOwnedNotable = 0;
        var seenKey = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var seenModKey = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (JObject it in ((sv["ownedItems"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            string stats = it["stats"]?.Value<string>() ?? "";
            if (string.IsNullOrEmpty(stats)) continue;
            bool isEquipped = it["equipped"]?.Value<bool>() == true;
            if (onlyIdle && isEquipped) continue;

            bool fromPack = false;
            JObject? cat = _catalogById!.TryGetValue(stats, out var vCat) ? vCat : null;
            if (cat == null && resolvedPacks.ActiveItemsById.TryGetValue(stats, out var pCat))
            {
                cat = pCat;
                fromPack = true;
            }

            string owner = it["owner"]?.Value<string>() ?? it["container"]?.Value<string>() ?? "";

            if (includeModItems && (it["isModItem"]?.Value<bool>() == true || fromPack))
            {
                string mKey = $"{stats}|{owner}|{isEquipped}";
                if (seenModKey.Add(mKey))
                {
                    var mEntry = new JObject
                    {
                        ["id"] = stats,
                        ["zh"] = cat?["zh"] ?? it["zh"] ?? stats,
                        ["en"] = cat?["en"] ?? it["en"] ?? "",
                        ["rarity"] = cat?["rarity"] ?? it["rarity"] ?? "Common",
                        ["owner"] = owner,
                        ["equipped"] = isEquipped,
                        ["equipSlot"] = it["equipSlot"] ?? "",
                        ["fromPack"] = fromPack
                    };
                    if (fromPack && cat != null)
                    {
                        mEntry["packName"] = cat["_packName"] ?? "";
                        mEntry["slot"] = cat["slot"] ?? "";
                        mEntry["effect"] = Truncate(cat["effect"]?.Value<string>(), 160);
                    }
                    modItemsOut.Add(mEntry);
                }
            }

            if (cat == null) continue;

            string slotZh = cat["slot"]?.Value<string>() ?? "其他";
            if (!string.IsNullOrEmpty(slotFilter) &&
                !slotZh.Contains(slotFilter, StringComparison.OrdinalIgnoreCase) &&
                !SlotMatchesEn(slotZh, slotFilter))
            {
                continue;
            }

            string dedup = $"{stats}|{owner}|{isEquipped}";
            if (!seenKey.Add(dedup)) continue;

            if (ownedBySlot[slotZh] is not JArray bucket)
            {
                bucket = new JArray();
                ownedBySlot[slotZh] = bucket;
            }
            var itemEntry = new JObject
            {
                ["id"] = stats,
                ["zh"] = cat["zh"] ?? "",
                ["en"] = cat["en"] ?? "",
                ["rarity"] = cat["rarity"] ?? "",
                ["isCore"] = cat["isCore"] ?? false,
                ["owner"] = owner,
                ["equipped"] = isEquipped,
                ["effect"] = Truncate(cat["effect"]?.Value<string>(), 120)
            };
            if (fromPack)
            {
                itemEntry["fromPack"] = true;
                itemEntry["packName"] = cat["_packName"] ?? "";
            }
            bucket.Add(itemEntry);
            totalOwnedNotable++;
        }

        // Load current BD planner workspace for this campaign
        JObject? activeWs = (profile["bdWorkspaces"] as JObject)?[wsKey] as JObject;
        JArray currentParty = (activeWs?["party"] as JArray) ?? (profile["loadoutParty"] as JArray) ?? new JArray();
        string currentStage = activeWs?["stage"]?.Value<string>() ?? profile["loadoutStage"]?.Value<string>() ?? InferStageFromAct(InferCurrentActNum(sv));
        JObject currentPerma = (activeWs?["permaPlan"] as JObject) ?? (profile["permaPlan"] as JObject) ?? new JObject();
        var conflicts = DetectUniqueConflicts(currentParty, resolvedPacks.ActiveItemsById);

        var resp = new JObject
        {
            ["saveId"] = entry.SaveId,
            ["workspaceKey"] = wsKey,
            ["totalOwnedNotableItems"] = totalOwnedNotable,
            ["ownedBySlot"] = ownedBySlot,
            ["workbenchLoadout"] = new JObject
            {
                ["stage"] = currentStage,
                ["party"] = currentParty,
                ["permaPlan"] = currentPerma,
                ["uniqueConflicts"] = conflicts
            }
        };
        if (includeModItems)
        {
            resp["modItemsCount"] = modItemsOut.Count;
            resp["modItems"] = modItemsOut;
        }
        return resp;
    }

    private JObject ToolSearchCatalog(JObject args)
    {
        EnsureStaticDataLoaded();
        string q = (args["query"]?.Value<string>() ?? "").Trim();
        string act = (args["act"]?.Value<string>() ?? "ALL").Trim();
        string slot = (args["slot"]?.Value<string>() ?? "").Trim();
        string vendor = (args["vendor"]?.Value<string>() ?? "").Trim();
        bool coreOnly = args["coreOnly"]?.Value<bool>() ?? false;
        string ownedStatus = (args["ownedStatus"]?.Value<string>() ?? "ALL").Trim().ToUpperInvariant();
        bool spoilerSafe = args["spoilerSafe"]?.Value<bool>() ?? false;
        int limit = Math.Clamp(args["limit"]?.Value<int>() ?? 25, 1, 60);

        JObject? loadedSv = null;
        HashSet<string>? ownedSet = null;
        HashSet<string>? worldSet = null;
        double curAct = 99;
        try
        {
            var (_, sv) = ResolveAndLoadSave(args["saveId"]?.Value<string>());
            loadedSv = sv;
            ownedSet = GetOwnedItemIdSet(sv, LoadUserProfile());
            worldSet = GetWorldItemIdSet(sv);
            curAct = InferCurrentActNum(sv);
        }
        catch { }

        var resolvedPacks = ResolvePacks(loadedSv, ownedSet, spoilerSafe);
        double targetAct = act.Equals("ALL", StringComparison.OrdinalIgnoreCase) ? -1 : ActStringToNum(act);
        var results = new JArray();

        void TryAddCatalogItem(JObject it, bool fromPack)
        {
            if (results.Count >= limit) return;
            string id = it["id"]?.Value<string>() ?? "";
            double itAct = ActStringToNum(it["act"]?.Value<string>());
            if (spoilerSafe && itAct > curAct) return;
            if (targetAct >= 0)
            {
                bool mainMatch = Math.Abs(itAct - targetAct) < 0.01;
                bool altMatch = ((it["alsoIn"] as JArray) ?? new JArray()).Any(a => Math.Abs(ActStringToNum(a["act"]?.Value<string>()) - targetAct) < 0.01);
                if (!mainMatch && !altMatch) return;
            }
            if (coreOnly && it["isCore"]?.Value<bool>() != true) return;

            string slotZh = it["slot"]?.Value<string>() ?? "";
            if (!string.IsNullOrEmpty(slot) && !slotZh.Contains(slot, StringComparison.OrdinalIgnoreCase) && !SlotMatchesEn(slotZh, slot))
                return;

            var vendors = ((it["vendors"] as JArray) ?? new JArray()).Select(v => v["vendor"]?.Value<string>() ?? "").Where(s => !string.IsNullOrEmpty(s)).Distinct().ToList();
            if (!string.IsNullOrEmpty(vendor) && !vendors.Any(v => v.Contains(vendor, StringComparison.OrdinalIgnoreCase)))
                return;

            bool isOwned = ownedSet?.Contains(id) ?? false;
            if (ownedStatus == "OWNED" && !isOwned) return;
            if (ownedStatus == "MISSING" && isOwned) return;

            if (!string.IsNullOrEmpty(q))
            {
                string hay = $"{id} {it["zh"]} {it["en"]} {it["aka"]} {it["effect"]} {it["source"]} {it["_packName"]} {string.Join(" ", vendors)} {string.Join(" ", ((it["tags"] as JArray) ?? new JArray()).Select(t => t.Value<string>()))}";
                if (!hay.Contains(q, StringComparison.OrdinalIgnoreCase)) return;
            }

            var row = new JObject
            {
                ["id"] = id,
                ["zh"] = it["zh"] ?? "",
                ["en"] = it["en"] ?? "",
                ["rarity"] = it["rarity"] ?? "",
                ["isCore"] = it["isCore"] ?? false,
                ["act"] = it["act"] ?? "",
                ["region"] = it["region"] ?? "",
                ["slot"] = slotZh,
                ["gp"] = it["gp"] ?? 0,
                ["coords"] = it["coords"] ?? "",
                ["source"] = it["source"] ?? "",
                ["vendors"] = new JArray(vendors),
                ["effect"] = it["effect"] ?? "",
                ["tags"] = it["tags"] ?? new JArray(),
                ["owned"] = isOwned,
                ["inWorld"] = worldSet?.Contains(id) ?? false
            };
            if (fromPack)
            {
                row["fromPack"] = true;
                row["packKey"] = it["_packKey"] ?? "";
                row["packName"] = it["_packName"] ?? "";
            }
            results.Add(row);
        }

        foreach (JObject it in _catalog!.OfType<JObject>())
        {
            TryAddCatalogItem(it, false);
            if (results.Count >= limit) break;
        }
        foreach (JObject pit in resolvedPacks.ActiveItemsById.Values)
        {
            TryAddCatalogItem(pit, true);
            if (results.Count >= limit) break;
        }

        // Also include matching extraGear (e.g. WPN_ShadowBlade, generic +1/+2) when searching by query
        if (!string.IsNullOrEmpty(q) && results.Count < limit)
        {
            foreach (var eg in _extraGearById!.Values)
            {
                string hay = $"{eg["id"]} {eg["zh"]} {eg["en"]} {eg["effect"]} {eg["source"]}";
                if (!hay.Contains(q, StringComparison.OrdinalIgnoreCase)) continue;
                results.Add(new JObject
                {
                    ["id"] = eg["id"] ?? "",
                    ["zh"] = eg["zh"] ?? "",
                    ["en"] = eg["en"] ?? "",
                    ["rarity"] = eg["rarity"] ?? "",
                    ["isNonUnique"] = true,
                    ["gearKind"] = eg["gearKind"] ?? "generic",
                    ["act"] = eg["act"] ?? "",
                    ["slot"] = eg["slot"] ?? "",
                    ["source"] = eg["source"] ?? "",
                    ["effect"] = eg["effect"] ?? ""
                });
                if (results.Count >= limit) break;
            }
        }

        return new JObject
        {
            ["count"] = results.Count,
            ["items"] = results
        };
    }

    private JObject ToolGetQuestsAndStory(JObject args)
    {
        bool spoilerSafe = args["spoilerSafe"]?.Value<bool>() ?? false;
        string statusFilter = (args["status"]?.Value<string>() ?? "active").Trim().ToLowerInvariant();
        string actFilter = (args["act"]?.Value<string>() ?? "ALL").Trim();
        var (entry, sv) = ResolveAndLoadSave(args["saveId"]?.Value<string>());
        double curAct = InferCurrentActNum(sv);
        double targetAct = actFilter.Equals("ALL", StringComparison.OrdinalIgnoreCase) ? -1 : ActStringToNum(actFilter);

        var saveQuests = ((sv["quests"] as JArray) ?? new JArray()).OfType<JObject>().ToList();
        var seenQuestIds = new HashSet<string>(saveQuests.Select(q => q["id"]?.Value<string>() ?? ""), StringComparer.OrdinalIgnoreCase);

        var questsOut = new JArray();
        if (statusFilter is "active" or "completed" or "all")
        {
            foreach (var q in saveQuests)
            {
                string st = q["status"]?.Value<string>() ?? "";
                if (statusFilter != "all" && !st.Equals(statusFilter, StringComparison.OrdinalIgnoreCase)) continue;
                string qid = q["id"]?.Value<string>() ?? "";
                if (qid.StartsWith("HIDDEN_TUT_", StringComparison.OrdinalIgnoreCase) || qid.StartsWith("TUT_", StringComparison.OrdinalIgnoreCase)) continue;
                var guide = _questGuidesById!.TryGetValue(qid, out var gObj) ? gObj : null;
                double qAct = ActStringToNum(guide?["act"]?.Value<string>() ?? q["actZh"]?.Value<string>());
                if (spoilerSafe && qAct > curAct) continue;
                if (targetAct >= 0 && Math.Abs(qAct - targetAct) > 0.01) continue;
                questsOut.Add(new JObject
                {
                    ["id"] = qid,
                    ["title"] = q["title"] ?? qid,
                    ["titleEn"] = q["titleEn"] ?? "",
                    ["status"] = st,
                    ["act"] = guide?["act"] ?? q["actZh"] ?? "",
                    ["currentStep"] = q["currentStep"] ?? "",
                    ["currentDesc"] = Truncate(q["currentDesc"]?.Value<string>(), 160),
                    ["nextHint"] = guide?["nextHint"] ?? "",
                    ["cutoff"] = guide?["cutoff"] ?? "",
                    ["tip"] = guide?["tip"] ?? "",
                    ["rewards"] = guide?["rewards"] ?? new JArray()
                });
                if (questsOut.Count >= 50) break;
            }
        }
        if (statusFilter is "missed_high_value" or "all")
        {
            foreach (var (qid, g) in _questGuidesById!)
            {
                if (seenQuestIds.Contains(qid)) continue;
                double qAct = ActStringToNum(g["act"]?.Value<string>());
                if (spoilerSafe && qAct > curAct) continue;
                if (targetAct >= 0 && Math.Abs(qAct - targetAct) > 0.01) continue;
                if (targetAct < 0 && statusFilter == "missed_high_value" && qAct > curAct) continue;
                string prio = g["priority"]?.Value<string>() ?? "";
                if (statusFilter == "missed_high_value" && prio != "core" && prio != "high") continue;
                questsOut.Add(new JObject
                {
                    ["id"] = qid,
                    ["title"] = g["title"] ?? qid,
                    ["status"] = "unstarted",
                    ["priority"] = prio,
                    ["act"] = g["act"] ?? "",
                    ["region"] = g["region"] ?? "",
                    ["trigger"] = g["trigger"] ?? "",
                    ["cutoff"] = g["cutoff"] ?? "",
                    ["rewards"] = g["rewards"] ?? new JArray()
                });
                if (questsOut.Count >= 60) break;
            }
        }

        // Camp long-rest queue & companions
        var sr = sv["storyRomance"] as JObject ?? new JObject();
        var queued = new JArray();
        foreach (JObject qn in ((sr["queuedNights"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            if (spoilerSafe)
            {
                queued.Add(new JObject
                {
                    ["companion"] = qn["companion"] ?? "camp",
                    ["category"] = qn["category"] ?? "camp",
                    ["slot"] = qn["slot"] ?? ""
                });
            }
            else
            {
                queued.Add(new JObject
                {
                    ["key"] = qn["key"] ?? "",
                    ["title"] = qn["title"] ?? "",
                    ["companion"] = qn["companion"] ?? "",
                    ["category"] = qn["category"] ?? "",
                    ["slot"] = qn["slot"] ?? ""
                });
            }
        }

        var compsOut = new JArray();
        foreach (JObject c in ((sr["companions"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            string cid = c["id"]?.Value<string>() ?? "";
            if (spoilerSafe && curAct < 2 && (cid == "halsin" || cid == "minthara" || cid == "jaheira" || cid == "minsc")) continue;
            if (spoilerSafe && curAct < 3 && cid == "minsc") continue;
            var nt = c["nextThreshold"] as JObject;
            if (spoilerSafe && (c["isAvatar"]?.Value<bool>() == true || c["isDead"]?.Value<bool>() == true || (c["romanceState"]?.Value<string>() ?? "") == "was_dating"))
                nt = null;
            if (spoilerSafe && nt != null && (nt["act"]?.Value<double>() ?? 1) > curAct)
                nt = null;
            compsOut.Add(new JObject
            {
                ["id"] = cid,
                ["name"] = c["name"] ?? cid,
                ["recruited"] = c["recruited"] ?? false,
                ["inParty"] = c["inParty"] ?? false,
                ["isDead"] = c["isDead"] ?? false,
                ["approval"] = c["approval"],
                ["tierLabel"] = c["tierLabel"] ?? "",
                ["romanceState"] = c["romanceState"] ?? "",
                ["romanceLabel"] = c["romanceLabel"] ?? "",
                ["nextThreshold"] = nt ?? (JToken)JValue.CreateNull()
            });
        }

        return new JObject
        {
            ["saveId"] = entry.SaveId,
            ["currentAct"] = curAct,
            ["questsCount"] = questsOut.Count,
            ["quests"] = questsOut,
            ["queuedCampNightsCount"] = queued.Count,
            ["queuedCampNights"] = queued,
            ["companions"] = compsOut
        };
    }

    private JObject ToolGetBuildTemplates(JObject args)
    {
        EnsureStaticDataLoaded();
        string buildId = (args["buildId"]?.Value<string>() ?? "").Trim();
        string query = (args["query"]?.Value<string>() ?? "").Trim();

        JObject? loadedSv = null;
        try { (_, loadedSv) = ResolveAndLoadSave(args["saveId"]?.Value<string>()); } catch { }
        var resolvedPacks = ResolvePacks(loadedSv, null, false);

        if (!string.IsNullOrEmpty(buildId))
        {
            if (_buildsById!.TryGetValue(buildId, out var b))
                return new JObject { ["build"] = b };
            if (resolvedPacks.ActiveBuildsById.TryGetValue(buildId, out var pb))
            {
                var clone = (JObject)pb.DeepClone();
                clone["fromPack"] = true;
                return new JObject { ["build"] = clone };
            }
            throw new ArgumentException($"Build template '{buildId}' not found. Call get_build_templates without buildId to list all available build IDs.");
        }

        var list = new JArray();
        void AddBuildRow(JObject b, bool fromPack)
        {
            if (!string.IsNullOrEmpty(query))
            {
                string hay = $"{b["id"]} {b["name"]} {b["role"]} {b["category"]} {b["_packName"]} {string.Join(" ", ((b["classHints"] as JArray) ?? new JArray()).Select(x => x.Value<string>()))}";
                if (!hay.Contains(query, StringComparison.OrdinalIgnoreCase)) return;
            }
            var row = new JObject
            {
                ["id"] = b["id"] ?? "",
                ["tier"] = b["tier"] ?? "",
                ["name"] = b["name"] ?? "",
                ["role"] = b["role"] ?? "",
                ["abilityStats"] = b["abilityStats"] ?? "",
                ["feats"] = b["feats"] ?? "",
                ["elixir"] = b["elixir"] ?? "",
                ["classHints"] = b["classHints"] ?? new JArray()
            };
            if (fromPack)
            {
                row["fromPack"] = true;
                row["packKey"] = b["_packKey"] ?? "";
                row["packName"] = b["_packName"] ?? "";
            }
            list.Add(row);
        }

        foreach (JObject b in ((_buildsDb!["builds"] as JArray) ?? new JArray()).OfType<JObject>())
            AddBuildRow(b, false);
        foreach (JObject pb in resolvedPacks.ActiveBuildsById.Values)
            AddBuildRow(pb, true);

        return new JObject
        {
            ["count"] = list.Count,
            ["builds"] = list
        };
    }

    private JObject ToolGetModReference(JObject args)
    {
        EnsureStaticDataLoaded();
        string view = (args["view"]?.Value<string>() ?? "summary").Trim().ToLowerInvariant();
        string uuidFilter = (args["uuid"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
        string query = (args["query"]?.Value<string>() ?? "").Trim();
        bool spoilerSafe = args["spoilerSafe"]?.Value<bool>() ?? true;
        int limit = Math.Clamp(args["limit"]?.Value<int>() ?? 40, 1, 100);
        int offset = Math.Max(0, args["offset"]?.Value<int>() ?? 0);

        JObject? sv = null;
        string resolvedSaveId = "";
        HashSet<string>? ownedSet = null;
        try
        {
            var (entry, parsed) = ResolveAndLoadSave(args["saveId"]?.Value<string>());
            sv = parsed;
            resolvedSaveId = entry.SaveId;
            ownedSet = GetOwnedItemIdSet(parsed, LoadUserProfile());
        }
        catch
        {
            if (!string.IsNullOrWhiteSpace(args["saveId"]?.Value<string>()))
                throw;
        }

        var res = ResolvePacks(sv, ownedSet, spoilerSafe);
        var filteredViews = res.PackViews
            .Where(pv => string.IsNullOrEmpty(uuidFilter) ||
                         pv.Pack.PackKey.Equals(uuidFilter, StringComparison.OrdinalIgnoreCase) ||
                         ((pv.Pack.Data["mod"]?["uuid"]?.Value<string>() ?? "").Trim().Equals(uuidFilter, StringComparison.OrdinalIgnoreCase)))
            .ToList();

        var packsSummaryArr = new JArray();
        foreach (var pv in filteredViews)
        {
            var mod = (JObject)pv.Pack.Data["mod"]!;
            packsSummaryArr.Add(new JObject
            {
                ["packKey"] = pv.Pack.PackKey,
                ["uuid"] = mod["uuid"] ?? "",
                ["name"] = mod["name"] ?? "",
                ["version"] = mod["version"] ?? "",
                ["version64"] = pv.PackVersion64,
                ["saveModName"] = pv.SaveModName,
                ["saveVersion64"] = pv.SaveVersion64,
                ["revision"] = pv.Pack.Data["revision"] ?? 1,
                ["author"] = mod["author"] ?? "",
                ["source"] = mod["source"] ?? "",
                ["isStandalone"] = pv.Pack.IsStandalone,
                ["disabled"] = pv.Pack.Disabled,
                ["matchStatus"] = pv.MatchStatus,
                ["active"] = pv.Active,
                ["itemCount"] = pv.VisibleItems.Count,
                ["ruleCount"] = pv.VisibleRules.Count,
                ["buildCount"] = pv.VisibleBuilds.Count,
                ["hasXpCurve"] = pv.Xp != null,
                ["matchedStatuses"] = new JArray(pv.MatchedStatuses.OrderBy(x => x)),
                ["matchedHeroes"] = new JArray(pv.MatchedHeroes.OrderBy(x => x))
            });
        }

        var outObj = new JObject
        {
            ["saveId"] = resolvedSaveId,
            ["view"] = view,
            ["spoilerSafe"] = spoilerSafe,
            ["coverage"] = BuildPacksCoverageSummary(res),
            ["packs"] = packsSummaryArr,
            ["missingMods"] = new JArray(res.MissingMods),
            ["conflicts"] = new JArray(res.CatalogConflicts),
            ["sharedRuleGroups"] = new JArray(res.SharedRuleGroups),
            ["errors"] = new JArray(res.Errors)
        };

        bool MatchQuery(JObject obj)
        {
            if (string.IsNullOrEmpty(query)) return true;
            string hay = $"{obj["id"]} {obj["zh"]} {obj["en"]} {obj["name"]} {obj["effect"]} {obj["source"]} {obj["className"]} {obj["_packName"]}";
            return hay.Contains(query, StringComparison.OrdinalIgnoreCase);
        }

        if (view is "mods" or "all")
        {
            var saveMods = new JArray();
            foreach (JObject m in ((sv?["mods"] as JArray) ?? new JArray()).OfType<JObject>())
            {
                saveMods.Add(new JObject
                {
                    ["name"] = m["name"] ?? "",
                    ["folder"] = m["folder"] ?? "",
                    ["uuid"] = m["uuid"] ?? "",
                    ["version64"] = m["version64"] ?? ""
                });
            }
            outObj["saveMods"] = saveMods;
        }

        if (view is "catalog" or "pack" or "all")
        {
            var allItems = filteredViews
                .Where(pv => pv.Active || view == "pack")
                .SelectMany(pv => pv.VisibleItems)
                .Where(MatchQuery)
                .ToList();
            outObj["itemsTotal"] = allItems.Count;
            outObj["items"] = new JArray(allItems.Skip(offset).Take(limit));
        }

        if (view is "rules" or "pack" or "all")
        {
            var allRules = filteredViews
                .Where(pv => pv.Active || view == "pack")
                .SelectMany(pv => pv.VisibleRules)
                .Where(MatchQuery)
                .ToList();
            outObj["rulesTotal"] = allRules.Count;
            outObj["rules"] = new JArray(allRules.Skip(offset).Take(limit));
        }

        if (view is "builds" or "pack" or "all")
        {
            var allBuilds = filteredViews
                .Where(pv => pv.Active || view == "pack")
                .SelectMany(pv => pv.VisibleBuilds)
                .Where(MatchQuery)
                .ToList();
            outObj["buildsTotal"] = allBuilds.Count;
            outObj["builds"] = new JArray(allBuilds.Skip(offset).Take(limit));
        }

        if (view is "xp" or "pack" or "all")
        {
            var xpArr = new JArray();
            foreach (var pv in filteredViews.Where(pv => (pv.Active || view == "pack") && pv.Xp != null))
            {
                var xObj = (JObject)pv.Xp!.DeepClone();
                xObj["packKey"] = pv.Pack.PackKey;
                xObj["packName"] = pv.Pack.Data["mod"]?["name"] ?? pv.Pack.PackKey;
                xObj["matchStatus"] = pv.MatchStatus;
                xpArr.Add(xObj);
            }
            outObj["xpCurves"] = xpArr;
        }

        if (view is "catalog" or "rules" or "builds" or "pack" or "all")
        {
            outObj["pagination"] = new JObject { ["offset"] = offset, ["limit"] = limit };
        }

        return outObj;
    }

    private JObject ToolCompareSaves(JObject args)
    {
        var saves = DiscoverSaves();
        if (saves.Count < 2 && string.IsNullOrWhiteSpace(args["saveIdA"]?.Value<string>()))
            throw new InvalidOperationException("至少需要 2 个存档才能进行对比。");

        string idA = args["saveIdA"]?.Value<string>() ?? "1";
        string idB = args["saveIdB"]?.Value<string>() ?? "latest";
        var (entA, a) = ResolveAndLoadSave(idA);
        var (entB, b) = ResolveAndLoadSave(idB);

        var aComp = new HashSet<string>(((a["quests"] as JArray) ?? new JArray()).OfType<JObject>()
            .Where(q => q["status"]?.Value<string>() == "completed")
            .Select(q => q["id"]?.Value<string>() ?? ""), StringComparer.OrdinalIgnoreCase);

        var newCompleted = new JArray();
        var aQMap = ((a["quests"] as JArray) ?? new JArray()).OfType<JObject>()
            .Where(q => !string.IsNullOrEmpty(q["id"]?.Value<string>()))
            .GroupBy(q => q["id"]!.Value<string>()!, StringComparer.OrdinalIgnoreCase)
            .ToDictionary(g => g.Key, g => g.First(), StringComparer.OrdinalIgnoreCase);
        var progressed = new JArray();
        foreach (JObject q in ((b["quests"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            string qid = q["id"]?.Value<string>() ?? "";
            if (string.IsNullOrEmpty(qid)) continue;
            if (q["status"]?.Value<string>() == "completed" && !aComp.Contains(qid))
                newCompleted.Add(new JObject { ["id"] = qid, ["title"] = q["title"] ?? qid });
            if (!aQMap.TryGetValue(qid, out var prev))
            {
                progressed.Add(new JObject { ["id"] = qid, ["title"] = q["title"] ?? qid, ["type"] = "new_quest", ["step"] = q["currentStep"] ?? "" });
            }
            else if ((prev["currentStep"]?.Value<string>() ?? "") != (q["currentStep"]?.Value<string>() ?? "") ||
                     ((prev["steps"] as JArray)?.Count ?? 0) != ((q["steps"] as JArray)?.Count ?? 0))
            {
                progressed.Add(new JObject { ["id"] = qid, ["title"] = q["title"] ?? qid, ["type"] = "updated", ["step"] = q["currentStep"] ?? "" });
            }
        }

        var aCounts = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
        foreach (JObject it in ((a["ownedItems"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            string ik = it["stats"]?.Value<string>() ?? "";
            if (!string.IsNullOrEmpty(ik) && _catalogById!.ContainsKey(ik))
                aCounts[ik] = aCounts.GetValueOrDefault(ik) + 1;
        }
        var bCounts = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
        var newItems = new JArray();
        foreach (JObject it in ((b["ownedItems"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            string ik = it["stats"]?.Value<string>() ?? "";
            if (string.IsNullOrEmpty(ik) || !_catalogById!.TryGetValue(ik, out var cat)) continue;
            bCounts[ik] = bCounts.GetValueOrDefault(ik) + 1;
            if (bCounts[ik] > aCounts.GetValueOrDefault(ik))
            {
                newItems.Add(new JObject
                {
                    ["id"] = ik,
                    ["zh"] = cat["zh"] ?? "",
                    ["en"] = cat["en"] ?? "",
                    ["rarity"] = cat["rarity"] ?? "",
                    ["owner"] = it["owner"] ?? ""
                });
            }
        }

        var aWps = new HashSet<string>(((a["waypoints"] as JArray) ?? new JArray()).Select(x => x.Value<string>() ?? ""), StringComparer.OrdinalIgnoreCase);
        var newWps = new JArray(((b["waypoints"] as JArray) ?? new JArray()).Select(x => x.Value<string>() ?? "").Where(w => !string.IsNullOrEmpty(w) && !aWps.Contains(w)));

        return new JObject
        {
            ["fromSave"] = new JObject { ["saveId"] = entA.SaveId, ["name"] = a["saveName"] ?? entA.Name, ["time"] = a["saveTime"] ?? entA.Mtime },
            ["toSave"] = new JObject { ["saveId"] = entB.SaveId, ["name"] = b["saveName"] ?? entB.Name, ["time"] = b["saveTime"] ?? entB.Mtime },
            ["newCompletedQuests"] = newCompleted,
            ["progressedQuests"] = progressed,
            ["newNotableItems"] = newItems,
            ["newWaypoints"] = newWps
        };
    }

    private JObject ToolUpdateBdLoadout(JObject args)
    {
        EnsureStaticDataLoaded();
        JObject? sv = null;
        string wsKey = "__default__";
        var saveHeroes = new List<JObject>();
        try
        {
            var (_, parsed) = ResolveAndLoadSave(args["saveId"]?.Value<string>());
            sv = parsed;
            wsKey = ComputeStableWorkspaceKey(parsed);
            saveHeroes = ((parsed["party"] as JArray) ?? new JArray()).OfType<JObject>().Where(IsPlayableHero).ToList();
        }
        catch
        {
            if (!string.IsNullOrWhiteSpace(args["saveId"]?.Value<string>()))
                throw;
        }

        var profile = LoadUserProfile();
        if (profile["schema"] == null) profile["schema"] = 1;
        if (profile["bdWorkspaces"] is not JObject workspaces)
        {
            workspaces = new JObject();
            profile["bdWorkspaces"] = workspaces;
        }

        // Snapshot previous state for 1-click Undo!
        var undoSnap = new JObject
        {
            ["savedAt"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture),
            ["workspaceKey"] = wsKey,
            ["loadoutStage"] = profile["loadoutStage"]?.DeepClone() ?? "Act 1",
            ["loadoutParty"] = profile["loadoutParty"]?.DeepClone() ?? new JArray(),
            ["permaPlan"] = profile["permaPlan"]?.DeepClone() ?? new JObject(),
            ["workspace"] = workspaces[wsKey]?.DeepClone() ?? (JToken)JValue.CreateNull()
        };

        var curWs = workspaces[wsKey] as JObject;
        string stage = (args["stage"]?.Value<string>() ?? "").Trim();
        if (!LoadoutStages.Contains(stage, StringComparer.Ordinal))
        {
            stage = curWs?["stage"]?.Value<string>()
                 ?? profile["loadoutStage"]?.Value<string>()
                 ?? (sv != null ? InferStageFromAct(InferCurrentActNum(sv)) : "Act 1");
            if (!LoadoutStages.Contains(stage, StringComparer.Ordinal)) stage = "Act 1";
        }

        // Initialize party cards:
        // - If this campaign already has a workspace, preserve its party cards.
        // - If this is a brand-new save campaign workspace (curWs == null && saveHeroes.Count > 0), initialize cleanly from the save's real heroes (supports solo/duo/4-hero/modded parties without leaking another campaign's preset!).
        // - Otherwise (no save loaded), fall back to top-level loadoutParty or 4 empty slots.
        JArray existingParty;
        int partyLen;
        if (curWs?["party"] is JArray wsParty && wsParty.Count > 0)
        {
            existingParty = (JArray)wsParty.DeepClone();
            partyLen = Math.Max(wsParty.Count, saveHeroes.Count);
        }
        else if (saveHeroes.Count > 0)
        {
            existingParty = new JArray();
            partyLen = saveHeroes.Count;
        }
        else
        {
            existingParty = (profile["loadoutParty"] as JArray)?.DeepClone() as JArray ?? new JArray();
            partyLen = Math.Max(4, existingParty.Count);
        }
        var party = new List<JObject>();
        for (int i = 0; i < Math.Max(partyLen, existingParty.Count); i++)
        {
            JObject card = (i < existingParty.Count && existingParty[i] is JObject ec)
                ? ec
                : MakeEmptyCard(i, i < saveHeroes.Count ? saveHeroes[i] : null);
            if (i < saveHeroes.Count)
            {
                var pm = saveHeroes[i];
                if (card["customName"]?.Value<bool>() != true && (string.IsNullOrWhiteSpace(card["name"]?.Value<string>()) || IsPlaceholderName(card["name"]?.Value<string>())))
                    card["name"] = pm["name"]?.Value<string>() ?? $"队员 {i + 1}";
                if (string.IsNullOrWhiteSpace(card["role"]?.Value<string>()))
                    card["role"] = pm["classes"]?.Value<string>() ?? "";
                card["memberGuid"] = pm["entityGuid"]?.Value<string>() ?? card["memberGuid"]?.Value<string>() ?? "";
                card["memberOrigin"] = pm["origin"]?.Value<string>() ?? card["memberOrigin"]?.Value<string>() ?? "";
                card["memberIdKey"] = ComputeMemberPrimaryIdKey(pm);
            }
            if (card["slots"] is not JObject) card["slots"] = new JObject();
            if (card["stageSlots"] is not JObject) card["stageSlots"] = new JObject();
            if (card["customStages"] is not JObject) card["customStages"] = new JObject();
            party.Add(card);
        }

        var resolvedPacks = ResolvePacks(sv, null, false);
        bool replaceMissing = args["replaceMissingSlots"]?.Value<bool>() ?? false;
        var invalidItems = new List<string>();
        var invalidBuilds = new List<string>();
        var updatedMembers = new List<string>();

        if (args["members"] is JArray memberPatches)
        {
            foreach (JObject mp in memberPatches.OfType<JObject>())
            {
                int idx = ResolveMemberIndex(mp, party, saveHeroes);
                if (idx < 0 || idx >= party.Count)
                    throw new ArgumentException($"无法匹配目标队员：{mp.ToString(Formatting.None)}（当前队伍人数 {party.Count}）。");

                var card = party[idx];
                if (mp["role"] != null) card["role"] = mp["role"]!.Value<string>() ?? "";

                if (mp["buildId"] != null)
                {
                    string bid = (mp["buildId"]!.Value<string>() ?? "").Trim();
                    JObject? matchedBuild = null;
                    if (!string.IsNullOrEmpty(bid) && bid != "__custom__")
                    {
                        if (!_buildsById!.TryGetValue(bid, out matchedBuild))
                            resolvedPacks.ActiveBuildsById.TryGetValue(bid, out matchedBuild);
                        if (matchedBuild == null)
                        {
                            invalidBuilds.Add(bid);
                            continue;
                        }
                    }
                    card["buildId"] = bid;
                    if (matchedBuild != null)
                    {
                        if (mp["role"] == null) card["role"] = matchedBuild["role"]?.Value<string>() ?? card["role"] ?? "";
                        if (mp["autoFillFromBuild"]?.Value<bool>() == true && mp["slots"] == null && mp["stageSlots"] == null)
                        {
                            var filled = ExtractPresetStageSlots(matchedBuild, stage);
                            card["slots"] = filled;
                            ((JObject)card["stageSlots"]!)[stage] = filled.DeepClone();
                            ((JObject)card["customStages"]!)[stage] = false;
                        }
                    }
                }

                if (mp["custom"] is JObject custIn)
                {
                    JObject cust = (card["custom"] as JObject)?.DeepClone() as JObject ?? new JObject();
                    if (custIn["classSplit"] != null) cust["classSplit"] = custIn["classSplit"]!.Value<string>() ?? "";
                    if (custIn["primaryStat"] != null)
                    {
                        string psRaw = (custIn["primaryStat"]!.Value<string>() ?? "").Trim();
                        cust["primaryStat"] = StatKeyToZh.TryGetValue(psRaw, out string? zh) ? zh : "敏";
                    }
                    if (custIn["stats"] is JObject stIn)
                    {
                        var st = (cust["stats"] as JObject) ?? new JObject { ["str"] = 8, ["dex"] = 16, ["con"] = 14, ["int"] = 8, ["wis"] = 12, ["cha"] = 14 };
                        foreach (string sk in StatKeys)
                        {
                            if (stIn[sk] != null && int.TryParse(stIn[sk]!.ToString(), out int v))
                                st[sk] = Math.Clamp(v, 8, 17);
                        }
                        cust["stats"] = st;
                    }
                    if (custIn["asiBonus"] != null && int.TryParse(custIn["asiBonus"]!.ToString(), out int asi))
                        cust["asiBonus"] = Math.Clamp(asi, 0, 4);
                    if (custIn["feats"] != null) cust["feats"] = custIn["feats"]!.Value<string>() ?? "";
                    if (custIn["elixir"] != null) cust["elixir"] = custIn["elixir"]!.Value<string>() ?? "";
                    if (custIn["skills"] is JArray skArr) cust["skills"] = skArr.DeepClone();
                    card["custom"] = cust;
                    if (string.IsNullOrEmpty(card["buildId"]?.Value<string>()))
                        card["buildId"] = "__custom__";
                }

                if (mp["stageSlots"] is JObject stageSlotsIn)
                {
                    var cardStageSlots = (JObject)card["stageSlots"]!;
                    var cardCustomStages = (JObject)card["customStages"]!;
                    foreach (var stProp in stageSlotsIn.Properties())
                    {
                        if (!LoadoutStages.Contains(stProp.Name, StringComparer.Ordinal) || stProp.Value is not JObject sMapIn) continue;
                        var normalized = ValidateAndNormalizeSlots(sMapIn, invalidItems, resolvedPacks.ActiveItemsById);
                        cardStageSlots[stProp.Name] = normalized;
                        cardCustomStages[stProp.Name] = true;
                        if (stProp.Name == stage) card["slots"] = normalized.DeepClone();
                    }
                }

                if (mp["slots"] is JObject slotsIn)
                {
                    var normalized = ValidateAndNormalizeSlots(slotsIn, invalidItems, resolvedPacks.ActiveItemsById);
                    JObject targetSlots = replaceMissing ? new JObject() : (((card["slots"] as JObject)?.DeepClone() as JObject) ?? new JObject());
                    foreach (var sp in normalized.Properties())
                    {
                        string val = sp.Value.Value<string>() ?? "";
                        if (string.IsNullOrEmpty(val)) targetSlots.Remove(sp.Name);
                        else targetSlots[sp.Name] = val;
                    }
                    card["slots"] = targetSlots;
                    ((JObject)card["stageSlots"]!)[stage] = targetSlots.DeepClone();
                    ((JObject)card["customStages"]!)[stage] = true;
                }

                updatedMembers.Add(card["name"]?.Value<string>() ?? $"队员 {idx + 1}");
            }
        }

        if (invalidBuilds.Count > 0 || invalidItems.Count > 0)
        {
            throw new ArgumentException(
                (invalidBuilds.Count > 0 ? $"无效的 buildId: {string.Join(", ", invalidBuilds)}（请调用 get_build_templates 查询有效 ID）。" : "") +
                (invalidItems.Count > 0 ? $"无效的装备 itemId: {string.Join(", ", invalidItems)}（请先调用 search_catalog 确认 564 件图鉴、extraGear 或已启用社区资料包内的准确 ID）。" : ""));
        }

        // Permanent bonus plan update
        JObject permaPlan = (curWs?["permaPlan"] as JObject)?.DeepClone() as JObject
                         ?? (profile["permaPlan"] as JObject)?.DeepClone() as JObject
                         ?? new JObject
                         {
                             ["mode"] = "linked",
                             ["owners"] = new JObject { ["hag_hair"] = JValue.CreateNull(), ["astarion_str"] = JValue.CreateNull(), ["necromancy_thay"] = JValue.CreateNull() },
                             ["mirrors"] = new JArray(Enumerable.Repeat(true, party.Count)),
                             ["mirrorMinorCha"] = new JArray(Enumerable.Repeat(false, party.Count)),
                             ["boooal"] = true
                         };
        if (permaPlan["owners"] is not JObject pOwners)
        {
            pOwners = new JObject { ["hag_hair"] = JValue.CreateNull(), ["astarion_str"] = JValue.CreateNull(), ["necromancy_thay"] = JValue.CreateNull() };
            permaPlan["owners"] = pOwners;
        }
        if (args["permaPlan"] is JObject ppIn)
        {
            string? m = ppIn["mode"]?.Value<string>();
            if (m is "linked" or "none" or "full") permaPlan["mode"] = m;
            if (ppIn["hagHairOwner"] != null) pOwners["hag_hair"] = ResolveOwnerToken(ppIn["hagHairOwner"]!, party, saveHeroes);
            if (ppIn["arajOwner"] != null) pOwners["astarion_str"] = ResolveOwnerToken(ppIn["arajOwner"]!, party, saveHeroes);
            if (ppIn["thayOwner"] != null) pOwners["necromancy_thay"] = ResolveOwnerToken(ppIn["thayOwner"]!, party, saveHeroes);
            if (ppIn["mirrors"] is JArray mirArr) permaPlan["mirrors"] = mirArr.DeepClone();
            if (ppIn["mirrorMinorCha"] is JArray chaArr) permaPlan["mirrorMinorCha"] = chaArr.DeepClone();
            if (ppIn["boooal"] != null) permaPlan["boooal"] = ppIn["boooal"]!.Value<bool>();
        }
        EnsureBoolArrayLength(permaPlan, "mirrors", party.Count, true);
        EnsureBoolArrayLength(permaPlan, "mirrorMinorCha", party.Count, false);

        // Refresh rosterMap & permaByIdentity so identity binding stays intact!
        var rosterMap = (curWs?["rosterMap"] as JObject)?.DeepClone() as JObject ?? new JObject();
        var permaById = (curWs?["permaByIdentity"] as JObject)?.DeepClone() as JObject ?? new JObject
        {
            ["owners"] = new JObject { ["hag_hair"] = JValue.CreateNull(), ["astarion_str"] = JValue.CreateNull(), ["necromancy_thay"] = JValue.CreateNull() },
            ["mirrors"] = new JObject(),
            ["mirrorMinorCha"] = new JObject()
        };
        var pbiOwners = (permaById["owners"] as JObject) ?? new JObject();
        var pbiMirrors = (permaById["mirrors"] as JObject) ?? new JObject();
        var pbiMinor = (permaById["mirrorMinorCha"] as JObject) ?? new JObject();
        permaById["owners"] = pbiOwners;
        permaById["mirrors"] = pbiMirrors;
        permaById["mirrorMinorCha"] = pbiMinor;

        var mirrorsArr = (JArray)permaPlan["mirrors"]!;
        var minorArr = (JArray)permaPlan["mirrorMinorCha"]!;
        for (int i = 0; i < party.Count; i++)
        {
            string pk = party[i]["memberIdKey"]?.Value<string>() ?? ComputeMemberPrimaryIdKey(party[i]);
            if (string.IsNullOrEmpty(pk)) continue;
            rosterMap[pk] = party[i].DeepClone();
            if (i < mirrorsArr.Count) pbiMirrors[pk] = mirrorsArr[i].Value<bool>();
            if (i < minorArr.Count) pbiMinor[pk] = minorArr[i].Value<bool>();
        }
        foreach (string ok in new[] { "hag_hair", "astarion_str", "necromancy_thay" })
        {
            var ov = pOwners[ok];
            if (ov != null && ov.Type == JTokenType.Integer)
            {
                int oi = ov.Value<int>();
                if (oi >= 0 && oi < party.Count)
                {
                    string pk = party[oi]["memberIdKey"]?.Value<string>() ?? ComputeMemberPrimaryIdKey(party[oi]);
                    if (!string.IsNullOrEmpty(pk)) pbiOwners[ok] = pk;
                }
                else if (oi == -1) pbiOwners[ok] = -1;
            }
            else if (ov == null || ov.Type == JTokenType.Null)
            {
                pbiOwners[ok] = JValue.CreateNull();
            }
        }

        var finalPartyArr = new JArray(party);
        string rev = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds().ToString(CultureInfo.InvariantCulture);
        string note = (args["note"]?.Value<string>() ?? "").Trim();
        if (string.IsNullOrEmpty(note))
            note = updatedMembers.Count > 0 ? $"AI 更新配装（{string.Join("、", updatedMembers.Distinct())} · {stage}）" : $"AI 更新配装方案（{stage}）";

        var nextWs = new JObject
        {
            ["stage"] = stage,
            ["party"] = finalPartyArr.DeepClone(),
            ["rosterMap"] = rosterMap,
            ["permaByIdentity"] = permaById,
            ["permaPlan"] = permaPlan.DeepClone()
        };
        workspaces[wsKey] = nextWs;

        profile["loadoutStage"] = stage;
        profile["loadoutParty"] = finalPartyArr;
        profile["permaPlan"] = permaPlan;
        profile["updatedAt"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
        profile["profileRev"] = rev;
        profile["updatedBy"] = "ai_mcp";
        profile["aiUpdateNote"] = note;
        profile["_aiUndoSnapshot"] = undoSnap;

        WriteUtf8Atomic(Path.Combine(_dataDir, "user_profile.json"), profile.ToString(Formatting.None));

        var conflicts = DetectUniqueConflicts(finalPartyArr, resolvedPacks.ActiveItemsById);
        return new JObject
        {
            ["ok"] = true,
            ["profileRev"] = rev,
            ["workspaceKey"] = wsKey,
            ["stage"] = stage,
            ["note"] = note,
            ["updatedMembers"] = new JArray(updatedMembers.Distinct()),
            ["uniqueConflicts"] = conflicts,
            ["undoAvailable"] = true,
            ["message"] = conflicts.Count > 0
                ? $"已写入工作台 BD 沙盘（检测到 {conflicts.Count} 处唯一装备冲突，建议复查或调整）。"
                : "已成功写入工作台 BD 沙盘，打开的浏览器页面将在 2.5 秒内自动同步（支持一键撤销）。"
        };
    }

    private JObject ToolUndoLastBdLoadout()
    {
        var profile = LoadUserProfile();
        if (profile["_aiUndoSnapshot"] is not JObject snap)
            throw new InvalidOperationException("当前没有可撤销的 AI 配装修改记录。");

        string wsKey = snap["workspaceKey"]?.Value<string>() ?? "__default__";
        if (profile["bdWorkspaces"] is not JObject workspaces)
        {
            workspaces = new JObject();
            profile["bdWorkspaces"] = workspaces;
        }
        if (snap["workspace"] is JObject prevWs)
            workspaces[wsKey] = prevWs.DeepClone();
        else
            workspaces.Remove(wsKey);

        profile["loadoutStage"] = snap["loadoutStage"]?.DeepClone() ?? "Act 1";
        profile["loadoutParty"] = snap["loadoutParty"]?.DeepClone() ?? new JArray();
        profile["permaPlan"] = snap["permaPlan"]?.DeepClone() ?? new JObject();
        profile.Remove("_aiUndoSnapshot");
        string rev = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds().ToString(CultureInfo.InvariantCulture);
        profile["updatedAt"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
        profile["profileRev"] = rev;
        profile["updatedBy"] = "ai_mcp_undo";
        profile["aiUpdateNote"] = "已撤销上一次 AI 配装修改";

        WriteUtf8Atomic(Path.Combine(_dataDir, "user_profile.json"), profile.ToString(Formatting.None));
        return new JObject
        {
            ["ok"] = true,
            ["profileRev"] = rev,
            ["workspaceKey"] = wsKey,
            ["message"] = "已撤销上一次 AI 配装修改并恢复原配置。"
        };
    }

    // ==================== Markdown AI Briefing Generator ====================

    public string BuildMarkdownBriefing(string? saveId, string lang = "zh", bool spoilerSafe = false)
    {
        bool isEn = lang.Equals("en", StringComparison.OrdinalIgnoreCase);
        var ov = ToolGetSaveOverview(new JObject { ["saveId"] = saveId ?? "latest", ["spoilerSafe"] = spoilerSafe });
        var route = ToolGetMissableAndRoutePlan(new JObject { ["saveId"] = saveId ?? "latest", ["act"] = "CURRENT", ["spoilerSafe"] = spoilerSafe, ["onlyCoreGear"] = true });
        var inv = ToolGetInventoryAndLoadout(new JObject { ["saveId"] = saveId ?? "latest", ["onlyIdle"] = true });
        var qs = ToolGetQuestsAndStory(new JObject { ["saveId"] = saveId ?? "latest", ["status"] = "active", ["spoilerSafe"] = spoilerSafe });

        var sb = new StringBuilder();
        sb.AppendLine(isEn ? $"# BG3 Save Briefing — {ov["saveName"]} (Act {ov["currentAct"]})" : $"# 博德之门3 存档简报 — {ov["saveName"]}（第 {ov["currentAct"]} 幕）");
        sb.AppendLine(isEn
            ? $"- **Region**: {ov["levelZh"]} ({ov["level"]}) | **Time**: {ov["playTime"]} | **Honour**: {ov["isHonour"]} | **Modded**: {ov["modded"]} ({ov["modCount"]})"
            : $"- **当前位置**：{ov["levelZh"]} | **游戏时长**：{ov["playTime"]} | **荣誉模式**：{((ov["isHonour"]?.Value<bool>() == true) ? "是" : "否")} | **Mod**：{ov["modCount"]} 个");
        var ps = ov["progressSummary"] as JObject;
        sb.AppendLine(isEn
            ? $"- **Collection**: Core BiS {ps?["coreOwned"]}/{ps?["coreTotal"]} | Catalog {ps?["catalogOwnedTotal"]}/{ps?["catalogTotal"]} | Queued Camp Nights: {ps?["queuedCampNights"]}"
            : $"- **收集进度**：核心装 {ps?["coreOwned"]}/{ps?["coreTotal"]} | 全图鉴 {ps?["catalogOwnedTotal"]}/{ps?["catalogTotal"]} | 待播营地长休事件：{ps?["queuedCampNights"]} 个");
        sb.AppendLine();

        sb.AppendLine(isEn ? "## Active Party" : "## 出战小队实况");
        foreach (JObject p in ((ov["party"] as JArray) ?? new JArray()).OfType<JObject>())
        {
            string nm = isEn && !string.IsNullOrWhiteSpace(p["nameEn"]?.Value<string>()) ? p["nameEn"]!.Value<string>()! : (p["name"]?.Value<string>() ?? "");
            var ab = p["abilities"] as JObject ?? new JObject();
            var bab = p["baseAbilities"] as JObject ?? new JObject();
            string statStr = $"STR {ab["str"]} DEX {ab["dex"]} CON {ab["con"]} INT {ab["int"]} WIS {ab["wis"]} CHA {ab["cha"]}";
            string baseStr = bab.Count > 0 ? $" (Base: {bab["str"]}/{bab["dex"]}/{bab["con"]}/{bab["int"]}/{bab["wis"]}/{bab["cha"]})" : "";
            var feats = ((p["saveFeats"] as JArray) ?? new JArray()).Select(f =>
            {
                string fn = isEn
                    ? (f["en"]?.Value<string>() ?? f["nameEn"]?.Value<string>() ?? f["key"]?.Value<string>() ?? f["zh"]?.Value<string>() ?? "")
                    : (f["zh"]?.Value<string>() ?? f["en"]?.Value<string>() ?? f["key"]?.Value<string>() ?? "");
                return $"Lv{f["level"]} {fn}";
            }).ToList();
            var eqList = new List<string>();
            if (p["equipped"] is JObject eqObj)
            {
                foreach (var prop in eqObj.Properties())
                {
                    string sLbl = isEn ? (prop.Value["slotEn"]?.Value<string>() ?? prop.Name) : (prop.Value["slotZh"]?.Value<string>() ?? prop.Name);
                    string iNm = isEn && !string.IsNullOrEmpty(prop.Value["en"]?.Value<string>()) ? prop.Value["en"]!.Value<string>()! : (prop.Value["zh"]?.Value<string>() ?? prop.Value["id"]?.Value<string>() ?? "");
                    eqList.Add($"{sLbl}: {iNm}");
                }
            }
            string clsTxt = isEn && !string.IsNullOrWhiteSpace(p["classesEn"]?.Value<string>()) ? p["classesEn"]!.Value<string>()! : (p["classes"]?.Value<string>() ?? "");
            string elixTxt = isEn && !string.IsNullOrWhiteSpace(p["elixirEn"]?.Value<string>()) ? p["elixirEn"]!.Value<string>()! : (p["elixir"]?.Value<string>() ?? "");
            var permaArr = isEn && ((p["permaStatusesEn"] as JArray)?.Count ?? 0) > 0 ? (JArray)p["permaStatusesEn"]! : (p["permaStatuses"] as JArray ?? new JArray());
            sb.AppendLine($"### {nm} — Lv{p["level"]} {clsTxt}");
            sb.AppendLine($"- Stats: {statStr}{baseStr}");
            if (feats.Count > 0) sb.AppendLine($"- Feats: {string.Join(" -> ", feats)}");
            if (!string.IsNullOrWhiteSpace(elixTxt)) sb.AppendLine($"- Elixir: {elixTxt}");
            if (permaArr.Count > 0) sb.AppendLine($"- Perma: {string.Join(", ", permaArr.Select(x => x.Value<string>()))}");
            if (eqList.Count > 0) sb.AppendLine($"- Equipped: {string.Join(" | ", eqList)}");
        }
        sb.AppendLine();

        double curActNum = ov["currentAct"]?.Value<double>() ?? 1;
        var gates = ((route["missableGates"] as JArray) ?? new JArray()).OfType<JObject>()
            .Where(g => ActStringToNum(g["act"]?.Value<string>()) <= curActNum && ((g["missingItemCount"]?.Value<int>() ?? 0) + (g["missingPermaCount"]?.Value<int>() ?? 0) > 0))
            .ToList();
        if (gates.Count > 0)
        {
            sb.AppendLine(isEn ? "## Upcoming Missable Gates" : "## 绝版关口待查漏");
            foreach (var g in gates)
            {
                var missNames = ((g["missingItems"] as JArray) ?? new JArray()).Select(x => $"{(isEn && !string.IsNullOrEmpty(x["en"]?.Value<string>()) ? x["en"] : x["zh"])}({x["coords"]})").ToList();
                var missP = ((g["missingPerma"] as JArray) ?? new JArray()).Select(x => x["name"]?.Value<string>() ?? "").ToList();
                sb.AppendLine($"- **{g["title"]}**: {(missP.Count > 0 ? "Perma[" + string.Join(", ", missP) + "] " : "")}{string.Join("、", missNames)}");
            }
            sb.AppendLine();
        }

        var missGear = ((route["missingGear"] as JArray) ?? new JArray()).OfType<JObject>().Take(18).ToList();
        if (missGear.Count > 0)
        {
            sb.AppendLine(isEn ? "## Missing Core Gear (Current Act)" : "## 当前幕未拿核心装备");
            foreach (var mg in missGear)
                sb.AppendLine($"- {(isEn && !string.IsNullOrEmpty(mg["en"]?.Value<string>()) ? mg["en"] : mg["zh"])} [{mg["slot"]}] — {mg["region"]} ({mg["coords"]}): {mg["source"]}");
            sb.AppendLine();
        }

        if (inv["ownedBySlot"] is JObject idleObj && idleObj.Count > 0)
        {
            sb.AppendLine(isEn ? "## Unequipped Notable Gear (Bags / Camp Chest)" : "## 背包与旅人箱闲置魔法装");
            foreach (var prop in idleObj.Properties())
            {
                var names = ((prop.Value as JArray) ?? new JArray()).Take(12).Select(x => (isEn && !string.IsNullOrEmpty(x["en"]?.Value<string>()) ? x["en"]?.Value<string>() : x["zh"]?.Value<string>()) ?? "").ToList();
                sb.AppendLine($"- **{prop.Name}**: {string.Join("、", names)}");
            }
            sb.AppendLine();
        }

        var activeQs = ((qs["quests"] as JArray) ?? new JArray()).OfType<JObject>().Take(15).ToList();
        if (activeQs.Count > 0)
        {
            sb.AppendLine(isEn ? "## Active Quests" : "## 当前进行中任务");
            foreach (var q in activeQs)
                sb.AppendLine($"- {q["title"]}{(string.IsNullOrWhiteSpace(q["nextHint"]?.Value<string>()) ? "" : " — " + q["nextHint"])}");
            sb.AppendLine();
        }

        var modsArr = (ov["mods"] as JArray) ?? new JArray();
        var packSum = ov["packsSummary"] as JObject;
        int activePacks = packSum?["activePacks"]?.Value<int>() ?? 0;
        if (modsArr.Count > 0 || activePacks > 0)
        {
            var modRef = ToolGetModReference(new JObject { ["saveId"] = saveId ?? "latest", ["view"] = "summary", ["spoilerSafe"] = spoilerSafe });
            sb.AppendLine(isEn ? "## Active Mods & Community Packs" : "## 已启用 Mod 与社区资料包");
            sb.AppendLine(isEn
                ? $"- Save Mods: {modsArr.Count} | Active Packs: {activePacks} (Items: {packSum?["activePackItems"]}, Rules: {packSum?["activePackRules"]}, Builds: {packSum?["activePackBuilds"]}, Live Status Hits: {packSum?["liveStatusHits"]})"
                : $"- 存档 Mod：{modsArr.Count} 个 | 生效资料包：{activePacks} 个（装备 {packSum?["activePackItems"]}、规则 {packSum?["activePackRules"]}、流派 {packSum?["activePackBuilds"]}、角色状态实测命中 {packSum?["liveStatusHits"]}）");
            foreach (JObject pk in ((modRef["packs"] as JArray) ?? new JArray()).OfType<JObject>().Where(x => x["active"]?.Value<bool>() == true).Take(10))
            {
                sb.AppendLine($"- [Pack:{pk["matchStatus"]}] {pk["name"]} (items:{pk["itemCount"]}, rules:{pk["ruleCount"]}, builds:{pk["buildCount"]})");
            }
            var missMods = ((modRef["missingMods"] as JArray) ?? new JArray()).OfType<JObject>().Take(12).ToList();
            if (missMods.Count > 0)
            {
                string listTxt = string.Join(", ", missMods.Select(m => $"{m["name"]}({m["uuid"]})"));
                sb.AppendLine(isEn ? $"- Mods without packs: {listTxt}" : $"- 暂无资料包的 Mod：{listTxt}");
            }
        }
        return sb.ToString();
    }

    // ==================== Public Ecosystem API (CLI dump & Local HTTP v1) ====================

    public JObject BuildPublicSavesList(int limit = 50)
    {
        var baseObj = ToolListSaves(new JObject { ["limit"] = Math.Clamp(limit, 1, 50) });
        baseObj["apiVersion"] = 1;
        baseObj["schemaVersion"] = 31;
        baseObj["appVersion"] = _appVersion;
        return baseObj;
    }

    public JObject BuildPublicDump(string? saveId, bool includeRawStatuses, bool includeModItems, bool spoilerSafe, bool forceReparse = false)
    {
        string sid = string.IsNullOrWhiteSpace(saveId) ? "latest" : saveId.Trim();
        var overview = ToolGetSaveOverview(new JObject
        {
            ["saveId"] = sid,
            ["spoilerSafe"] = spoilerSafe,
            ["includeRawStatuses"] = includeRawStatuses,
            ["forceReparse"] = forceReparse
        });
        var inventory = ToolGetInventoryAndLoadout(new JObject
        {
            ["saveId"] = sid,
            ["onlyIdle"] = false,
            ["includeModItems"] = includeModItems
        });
        var missables = ToolGetMissableAndRoutePlan(new JObject
        {
            ["saveId"] = sid,
            ["act"] = "CURRENT",
            ["spoilerSafe"] = spoilerSafe,
            ["onlyCoreGear"] = true
        });
        var questsAndStory = ToolGetQuestsAndStory(new JObject
        {
            ["saveId"] = sid,
            ["status"] = "active",
            ["spoilerSafe"] = spoilerSafe
        });
        var packs = ToolGetModReference(new JObject
        {
            ["saveId"] = sid,
            ["view"] = "all",
            ["spoilerSafe"] = spoilerSafe,
            ["limit"] = 100
        });
        return new JObject
        {
            ["apiVersion"] = 1,
            ["schemaVersion"] = 31,
            ["appVersion"] = _appVersion,
            ["exportedAt"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture),
            ["spoilerSafe"] = spoilerSafe,
            ["save"] = overview,
            ["inventory"] = inventory,
            ["missables"] = missables,
            ["questsAndStory"] = questsAndStory,
            ["packs"] = packs
        };
    }

    public JObject GetPacksLibraryJson() => _packEngine.GetLibraryApiResponse();

    public JObject MutatePacksLibraryJson(JObject req) => _packEngine.HandleMutationRequest(req);

    // ==================== Helper Methods ====================

    private static JObject MakeEmptyCard(int idx, JObject? pm) => new()
    {
        ["name"] = pm?["name"]?.Value<string>() ?? $"队员 {idx + 1}",
        ["role"] = pm?["classes"]?.Value<string>() ?? "",
        ["buildId"] = "",
        ["custom"] = JValue.CreateNull(),
        ["slots"] = new JObject(),
        ["stageSlots"] = new JObject(),
        ["customStages"] = new JObject(),
        ["memberGuid"] = pm?["entityGuid"]?.Value<string>() ?? "",
        ["memberOrigin"] = pm?["origin"]?.Value<string>() ?? "",
        ["memberIdKey"] = ComputeMemberPrimaryIdKey(pm),
        ["customName"] = false
    };

    private static bool IsPlaceholderName(string? nm)
    {
        string s = (nm ?? "").Trim();
        return string.IsNullOrEmpty(s) || s.StartsWith("队员") || s.StartsWith("队友") || s.StartsWith("主角") || s.StartsWith("Member ", StringComparison.OrdinalIgnoreCase);
    }

    private static int ResolveMemberIndex(JObject mp, List<JObject> party, List<JObject> saveHeroes)
    {
        if (mp["memberIndex"] != null && int.TryParse(mp["memberIndex"]!.ToString(), out int idx))
            return idx;
        string want = (mp["name"]?.Value<string>() ?? "").Trim();
        if (string.IsNullOrEmpty(want)) return -1;
        string wantOrig = NormalizeOriginAlias(want);
        for (int i = 0; i < party.Count; i++)
        {
            string pName = (party[i]["name"]?.Value<string>() ?? "").Trim();
            string pOrig = NormalizeOriginAlias(party[i]["memberOrigin"]?.Value<string>() ?? pName);
            string sNameEn = i < saveHeroes.Count ? (saveHeroes[i]["nameEn"]?.Value<string>() ?? "").Trim() : "";
            if (pName.Equals(want, StringComparison.OrdinalIgnoreCase) ||
                sNameEn.Equals(want, StringComparison.OrdinalIgnoreCase) ||
                (!string.IsNullOrEmpty(wantOrig) && pOrig == wantOrig))
            {
                return i;
            }
        }
        return -1;
    }

    private static JToken ResolveOwnerToken(JToken tok, List<JObject> party, List<JObject> saveHeroes)
    {
        if (tok.Type == JTokenType.Null) return JValue.CreateNull();
        if (tok.Type == JTokenType.Integer)
        {
            int n = tok.Value<int>();
            return (n >= -1 && n < party.Count) ? new JValue(n) : JValue.CreateNull();
        }
        string s = (tok.Value<string>() ?? "").Trim();
        if (string.IsNullOrEmpty(s) || s.Equals("auto", StringComparison.OrdinalIgnoreCase)) return JValue.CreateNull();
        if (s.Equals("none", StringComparison.OrdinalIgnoreCase) || s.Equals("skip", StringComparison.OrdinalIgnoreCase)) return new JValue(-1);
        int idx = ResolveMemberIndex(new JObject { ["name"] = s }, party, saveHeroes);
        return idx >= 0 ? new JValue(idx) : JValue.CreateNull();
    }

    private static void EnsureBoolArrayLength(JObject parent, string key, int len, bool defVal)
    {
        if (parent[key] is not JArray arr) { arr = new JArray(); parent[key] = arr; }
        while (arr.Count < len) arr.Add(defVal);
        while (arr.Count > len) arr.RemoveAt(arr.Count - 1);
    }

    private JObject ValidateAndNormalizeSlots(JObject slotsIn, List<string> invalidItems, Dictionary<string, JObject>? activePackItems = null)
    {
        var outSlots = new JObject();
        foreach (var prop in slotsIn.Properties())
        {
            if (!SlotAliases.TryGetValue(prop.Name.Trim(), out string? canonSlot)) continue;
            string val = (prop.Value.Value<string>() ?? "").Trim();
            if (string.IsNullOrEmpty(val))
            {
                outSlots[canonSlot] = "";
                continue;
            }
            if (_catalogById!.TryGetValue(val, out var cat))
            {
                outSlots[canonSlot] = cat["id"]!.Value<string>()!;
            }
            else if (_extraGearById!.TryGetValue(val, out var eg))
            {
                outSlots[canonSlot] = eg["id"]!.Value<string>()!;
            }
            else if (activePackItems != null && activePackItems.TryGetValue(val, out var pit))
            {
                outSlots[canonSlot] = pit["id"]!.Value<string>()!;
            }
            else
            {
                invalidItems.Add(val);
            }
        }
        return outSlots;
    }

    private JObject ExtractPresetStageSlots(JObject buildObj, string stage)
    {
        var outSlots = new JObject();
        var stages = buildObj["stages"] as JObject;
        var stObj = stages?[stage] as JObject ?? stages?["Act 3"] as JObject ?? stages?["Act 1"] as JObject;
        if (stObj == null) return outSlots;
        foreach (var prop in stObj.Properties())
        {
            if (!SlotAliases.TryGetValue(prop.Name, out string? canon)) continue;
            string? firstId = prop.Value is JArray arr && arr.Count > 0 ? arr[0]?.Value<string>() : prop.Value?.Value<string>();
            if (!string.IsNullOrEmpty(firstId)) outSlots[canon] = firstId;
        }
        return outSlots;
    }

    private JArray DetectUniqueConflicts(JArray party, Dictionary<string, JObject>? activePackItems = null)
    {
        var holders = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);
        for (int i = 0; i < party.Count; i++)
        {
            if (party[i] is not JObject m || m["slots"] is not JObject slots) continue;
            string mName = m["name"]?.Value<string>() ?? $"队员 {i + 1}";
            foreach (var sp in slots.Properties())
            {
                string id = sp.Value.Value<string>() ?? "";
                if (string.IsNullOrEmpty(id)) continue;
                if (_extraGearById != null && _extraGearById.TryGetValue(id, out var eg) && eg["isNonUnique"]?.Value<bool>() == true)
                    continue;
                if (activePackItems != null && activePackItems.TryGetValue(id, out var pit) && pit["isNonUnique"]?.Value<bool>() == true)
                    continue;
                if (!holders.TryGetValue(id, out var list)) { list = new List<string>(); holders[id] = list; }
                list.Add(mName);
            }
        }
        var conflicts = new JArray();
        foreach (var (id, list) in holders)
        {
            if (list.Count < 2) continue;
            var cat = (_catalogById != null && _catalogById.TryGetValue(id, out var co))
                ? co
                : (activePackItems != null && activePackItems.TryGetValue(id, out var po) ? po : null);
            conflicts.Add(new JObject
            {
                ["id"] = id,
                ["zh"] = cat?["zh"] ?? id,
                ["en"] = cat?["en"] ?? "",
                ["holders"] = new JArray(list)
            });
        }
        return conflicts;
    }

    private static bool SlotMatchesEn(string slotZh, string filter) => filter.ToLowerInvariant() switch
    {
        "helmet" or "head" => slotZh.Contains("头盔"),
        "cloak" => slotZh.Contains("披风"),
        "armor" or "armour" or "chest" or "clothing" => slotZh.Contains("护甲"),
        "gloves" => slotZh.Contains("手套"),
        "boots" => slotZh.Contains("鞋子"),
        "amulet" => slotZh.Contains("项链"),
        "ring" => slotZh.Contains("戒指"),
        "shield" => slotZh.Contains("盾牌"),
        "melee" or "weapon" => slotZh.Contains("近战"),
        "ranged" or "bow" or "crossbow" => slotZh.Contains("远程"),
        _ => false
    };

    private static string Truncate(string? s, int maxLen)
    {
        if (string.IsNullOrEmpty(s)) return "";
        return s.Length <= maxLen ? s : s[..maxLen] + "...";
    }
}
