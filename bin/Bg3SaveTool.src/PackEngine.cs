using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;

namespace Bg3SaveTool;

internal sealed class PackEngine
{
    private const int MaxPackBytes = 2 * 1024 * 1024;
    private const int MaxLibraryBytes = 16 * 1024 * 1024;
    private const int MaxPackFiles = 512;
    private const int MaxItemsPerPack = 1200;
    private const int MaxRulesPerPack = 2000;
    private const int MaxBuildsPerPack = 50;

    private static readonly Encoding Utf8NoBom = new UTF8Encoding(false);
    private static readonly Regex UuidRegex = new(@"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", RegexOptions.Compiled | RegexOptions.IgnoreCase);
    private static readonly Regex SafePackSlugRegex = new(@"^[A-Za-z0-9._-]{3,64}$", RegexOptions.Compiled);
    private static readonly Regex SafeItemIdRegex = new(@"^[A-Za-z0-9_.:+-]{1,128}$", RegexOptions.Compiled);
    private static readonly Regex SafeBuildIdRegex = new(@"^[A-Za-z0-9_.-]{2,64}$", RegexOptions.Compiled);
    private static readonly Regex Version64Regex = new(@"^\d{1,24}$", RegexOptions.Compiled);
    private static readonly HashSet<string> AllowedSlots = new(StringComparer.Ordinal)
    {
        "近战武器", "远程武器", "头盔/饰环", "护甲/服装", "手套", "鞋子", "披风", "戒指", "项链", "盾牌", "乐器", "特殊/永久道具"
    };
    private static readonly HashSet<string> AllowedActs = new(StringComparer.Ordinal)
    {
        "序章", "第一幕", "第1.5幕", "第二幕", "第三幕"
    };
    private static readonly HashSet<string> AllowedRuleKinds = new(StringComparer.OrdinalIgnoreCase)
    {
        "status", "passive", "spell", "feat", "class", "resource", "mechanic", "quest", "bonus", "note"
    };
    private static readonly HashSet<string> AllowedRarities = new(StringComparer.Ordinal)
    {
        "Common", "Uncommon", "Rare", "VeryRare", "Legendary"
    };

    private readonly string _packsDir;
    private readonly string _statePath;
    private readonly string _revisionsDir;

    public PackEngine(string rootDir)
    {
        _packsDir = Path.Combine(Path.GetFullPath(rootDir), "packs");
        _statePath = Path.Combine(_packsDir, "_state.json");
        _revisionsDir = Path.Combine(_packsDir, "_revisions");
    }

    public sealed record LoadedPack(
        string PackKey,
        string FileName,
        bool IsStandalone,
        bool Disabled,
        JObject Data);

    public sealed record LibrarySnapshot(
        List<LoadedPack> Packs,
        HashSet<string> DisabledKeys,
        List<JObject> Errors,
        string Revision);

    public static string NormalizePackKey(JObject modObj)
    {
        string uuid = (modObj["uuid"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
        if (UuidRegex.IsMatch(uuid)) return uuid;
        if (uuid == "__community__")
        {
            string slug = (modObj["packId"]?.Value<string>() ?? modObj["id"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
            if (SafePackSlugRegex.IsMatch(slug)) return "community_" + slug;
        }
        string pid = (modObj["packId"]?.Value<string>() ?? modObj["id"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
        if (SafePackSlugRegex.IsMatch(pid)) return "community_" + pid;
        return "";
    }

    public static (bool Ok, List<string> Errors, string PackKey, bool IsStandalone) ValidatePack(JObject? pack, int rawByteLength = 0)
    {
        var errs = new List<string>();
        if (pack == null)
        {
            errs.Add("Pack must be a JSON object.");
            return (false, errs, "", false);
        }
        if (rawByteLength > MaxPackBytes)
            errs.Add($"Pack exceeds 2 MiB size limit ({rawByteLength} bytes).");

        if (pack["schemaVersion"]?.Type != JTokenType.Integer || pack["schemaVersion"]!.Value<int>() != 1)
            errs.Add("schemaVersion must be integer 1.");

        if (pack["revision"]?.Type != JTokenType.Integer || pack["revision"]!.Value<int>() < 1)
            errs.Add("revision must be a positive integer (>= 1).");

        if (pack["mod"] is not JObject mod)
        {
            errs.Add("mod object is required.");
            return (false, errs, "", false);
        }

        string uuidRaw = (mod["uuid"]?.Value<string>() ?? "").Trim();
        bool isUuid = UuidRegex.IsMatch(uuidRaw);
        bool isStandalone = !isUuid && (uuidRaw.Equals("__community__", StringComparison.OrdinalIgnoreCase) || string.IsNullOrEmpty(uuidRaw));
        string packKey = NormalizePackKey(mod);
        if (string.IsNullOrEmpty(packKey))
            errs.Add("mod.uuid must be a valid BG3 Mod UUID (or set mod.uuid='__community__' with a valid mod.packId for standalone build/guide packs).");

        if (string.IsNullOrWhiteSpace(mod["name"]?.Value<string>()))
            errs.Add("mod.name is required.");
        if (string.IsNullOrWhiteSpace(mod["source"]?.Value<string>()))
            errs.Add("mod.source is required (document where pack facts came from).");

        if (mod["version64"] != null && mod["version64"]!.Type != JTokenType.Null)
        {
            if (mod["version64"]!.Type != JTokenType.String || !Version64Regex.IsMatch(mod["version64"]!.Value<string>() ?? ""))
                errs.Add("mod.version64 must be a decimal string (e.g. \"72057594037927942\"), never a JS number.");
        }

        var catArr = pack["catalog"] as JArray;
        var rulesArr = pack["rules"] as JArray;
        var buildsArr = pack["builds"] as JArray;
        var xpObj = pack["xp"] as JObject;

        int catCount = catArr?.Count ?? 0;
        int ruleCount = rulesArr?.Count ?? 0;
        int buildCount = buildsArr?.Count ?? 0;
        bool hasXp = xpObj != null && xpObj["thresholds"] is JArray xa && xa.Count >= 2;
        if (catCount == 0 && ruleCount == 0 && buildCount == 0 && !hasXp)
            errs.Add("Pack must provide at least one item in catalog, rule in rules, build in builds, or xp.thresholds.");

        if (catCount > MaxItemsPerPack) errs.Add($"catalog exceeds max {MaxItemsPerPack} items.");
        if (ruleCount > MaxRulesPerPack) errs.Add($"rules exceeds max {MaxRulesPerPack} entries.");
        if (buildCount > MaxBuildsPerPack) errs.Add($"builds exceeds max {MaxBuildsPerPack} entries.");

        if (catArr != null)
        {
            var seenIds = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            for (int i = 0; i < catArr.Count && errs.Count < 15; i++)
            {
                if (catArr[i] is not JObject it) { errs.Add($"catalog[{i}] must be an object."); continue; }
                string id = (it["id"]?.Value<string>() ?? "").Trim();
                if (!SafeItemIdRegex.IsMatch(id)) errs.Add($"catalog[{i}].id invalid: '{id}'.");
                else if (!seenIds.Add(id)) errs.Add($"Duplicate catalog item id '{id}' within pack.");
                if (string.IsNullOrWhiteSpace(it["zh"]?.Value<string>())) errs.Add($"catalog[{i}].zh is required.");
                string slot = (it["slot"]?.Value<string>() ?? "").Trim();
                if (!AllowedSlots.Contains(slot)) errs.Add($"catalog[{i}].slot unsupported: '{slot}'.");
                string act = (it["act"]?.Value<string>() ?? "").Trim();
                if (!AllowedActs.Contains(act)) errs.Add($"catalog[{i}].act unsupported: '{act}'.");
                if (string.IsNullOrWhiteSpace(it["effect"]?.Value<string>())) errs.Add($"catalog[{i}].effect is required.");
                if (string.IsNullOrWhiteSpace(it["source"]?.Value<string>())) errs.Add($"catalog[{i}].source is required.");
                string rar = (it["rarity"]?.Value<string>() ?? "").Trim();
                if (!string.IsNullOrEmpty(rar) && !AllowedRarities.Contains(rar)) errs.Add($"catalog[{i}].rarity invalid: '{rar}'.");
            }
        }

        if (rulesArr != null)
        {
            var seenRuleKeys = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            for (int i = 0; i < rulesArr.Count && errs.Count < 15; i++)
            {
                if (rulesArr[i] is not JObject r) { errs.Add($"rules[{i}] must be an object."); continue; }
                string kind = (r["kind"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
                if (!AllowedRuleKinds.Contains(kind)) errs.Add($"rules[{i}].kind invalid: '{kind}'.");
                string rid = (r["id"]?.Value<string>() ?? "").Trim();
                if (!SafeItemIdRegex.IsMatch(rid)) errs.Add($"rules[{i}].id invalid: '{rid}'.");
                else if (!seenRuleKeys.Add($"{kind}:{rid}")) errs.Add($"Duplicate rule ({kind}, {rid}) within pack.");
                if (string.IsNullOrWhiteSpace(r["zh"]?.Value<string>())) errs.Add($"rules[{i}].zh is required.");
                if (string.IsNullOrWhiteSpace(r["effect"]?.Value<string>())) errs.Add($"rules[{i}].effect is required.");
                if (string.IsNullOrWhiteSpace(r["source"]?.Value<string>())) errs.Add($"rules[{i}].source is required.");
                if (kind == "class")
                {
                    if (string.IsNullOrWhiteSpace(r["className"]?.Value<string>())) errs.Add($"rules[{i}].className is required for kind=class.");
                    if (r["level"]?.Type != JTokenType.Integer || r["level"]!.Value<int>() < 1 || r["level"]!.Value<int>() > 40)
                        errs.Add($"rules[{i}].level must be 1..40 for kind=class.");
                }
            }
        }

        if (buildsArr != null)
        {
            var seenBuilds = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            for (int i = 0; i < buildsArr.Count && errs.Count < 15; i++)
            {
                if (buildsArr[i] is not JObject b) { errs.Add($"builds[{i}] must be an object."); continue; }
                string bid = (b["id"]?.Value<string>() ?? "").Trim();
                if (!SafeBuildIdRegex.IsMatch(bid)) errs.Add($"builds[{i}].id invalid: '{bid}'.");
                else if (!seenBuilds.Add(bid)) errs.Add($"Duplicate build id '{bid}' within pack.");
                if (string.IsNullOrWhiteSpace(b["name"]?.Value<string>())) errs.Add($"builds[{i}].name is required.");
                if (b["stages"] is not JObject) errs.Add($"builds[{i}].stages object is required.");
            }
        }

        if (xpObj != null)
        {
            if (xpObj["thresholds"] is not JArray arr || arr.Count < 2 || arr.Count > 30)
            {
                errs.Add("xp.thresholds must be an array of 2..30 non-negative integers.");
            }
            else
            {
                long prev = -1;
                for (int i = 0; i < arr.Count; i++)
                {
                    if (arr[i].Type != JTokenType.Integer) { errs.Add($"xp.thresholds[{i}] must be an integer."); break; }
                    long val = arr[i].Value<long>();
                    if (i == 0 && val != 0) { errs.Add("xp.thresholds[0] (Lv 1) must be 0."); break; }
                    if (val < prev) { errs.Add($"xp.thresholds[{i}] must be monotonically non-decreasing."); break; }
                    prev = val;
                }
            }
        }

        return (errs.Count == 0, errs, packKey, isStandalone);
    }

    public LibrarySnapshot LoadLibrary()
    {
        var disabled = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        string rev = "0";
        if (File.Exists(_statePath))
        {
            try
            {
                var st = JObject.Parse(File.ReadAllText(_statePath, Utf8NoBom));
                rev = st["revision"]?.Value<string>() ?? "0";
                foreach (JToken t in (st["disabled"] as JArray) ?? new JArray())
                {
                    string dk = (t.Value<string>() ?? "").Trim().ToLowerInvariant();
                    if (!string.IsNullOrEmpty(dk)) disabled.Add(dk);
                }
            }
            catch { }
        }

        var rawPacks = new List<LoadedPack>();
        var errors = new List<JObject>();
        if (!Directory.Exists(_packsDir))
            return new LibrarySnapshot(rawPacks, disabled, errors, rev);

        var files = Directory.GetFiles(_packsDir, "*.json")
            .Where(p =>
            {
                string fn = Path.GetFileName(p);
                return !fn.StartsWith("_") && !fn.StartsWith(".");
            })
            .OrderBy(p => p, StringComparer.OrdinalIgnoreCase)
            .ToList();

        if (files.Count > MaxPackFiles)
        {
            errors.Add(new JObject { ["file"] = "*", ["error"] = $"Too many pack files ({files.Count} > {MaxPackFiles}); extra files skipped." });
            files = files.Take(MaxPackFiles).ToList();
        }

        long totalBytes = 0;
        var countsByKey = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
        var tempLoaded = new List<LoadedPack>();

        foreach (string fp in files)
        {
            string fn = Path.GetFileName(fp);
            try
            {
                var fi = new FileInfo(fp);
                if (fi.Length > MaxPackBytes)
                {
                    errors.Add(new JObject { ["file"] = fn, ["error"] = $"File exceeds 2 MiB limit ({fi.Length} bytes)." });
                    continue;
                }
                if (totalBytes + fi.Length > MaxLibraryBytes)
                {
                    errors.Add(new JObject { ["file"] = fn, ["error"] = "Total pack library exceeds 16 MiB limit." });
                    break;
                }
                totalBytes += fi.Length;
                string txt = File.ReadAllText(fp, Utf8NoBom).TrimStart('\uFEFF');
                var jo = JObject.Parse(txt);
                var (ok, vErrs, key, isStandalone) = ValidatePack(jo, (int)fi.Length);
                if (!ok)
                {
                    errors.Add(new JObject { ["file"] = fn, ["error"] = string.Join(" ", vErrs) });
                    continue;
                }
                countsByKey[key] = countsByKey.GetValueOrDefault(key) + 1;
                tempLoaded.Add(new LoadedPack(key, fn, isStandalone, disabled.Contains(key), jo));
            }
            catch (Exception ex)
            {
                errors.Add(new JObject { ["file"] = fn, ["error"] = ex.Message });
            }
        }

        // Duplicate packKey across multiple files: skip the colliding group cleanly (never rely on file order)
        foreach (var lp in tempLoaded)
        {
            if (countsByKey[lp.PackKey] > 1)
            {
                errors.Add(new JObject
                {
                    ["file"] = lp.FileName,
                    ["packKey"] = lp.PackKey,
                    ["error"] = $"Duplicate pack key '{lp.PackKey}' across multiple files; skipped to avoid ambiguous precedence."
                });
                continue;
            }
            rawPacks.Add(lp);
        }

        return new LibrarySnapshot(rawPacks, disabled, errors, rev);
    }

    public JObject GetLibraryApiResponse()
    {
        var lib = LoadLibrary();
        var packsOut = new JArray();
        foreach (var lp in lib.Packs)
        {
            packsOut.Add(new JObject
            {
                ["packKey"] = lp.PackKey,
                ["fileName"] = lp.FileName,
                ["isStandalone"] = lp.IsStandalone,
                ["disabled"] = lp.Disabled,
                ["pack"] = lp.Data
            });
        }
        return new JObject
        {
            ["ok"] = true,
            ["schemaVersion"] = 1,
            ["revision"] = lib.Revision,
            ["disabled"] = new JArray(lib.DisabledKeys.OrderBy(x => x)),
            ["packs"] = packsOut,
            ["errors"] = new JArray(lib.Errors)
        };
    }

    public JObject HandleMutationRequest(JObject req)
    {
        string action = (req["action"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
        Directory.CreateDirectory(_packsDir);

        if (action == "put")
        {
            if (req["pack"] is not JObject packObj)
                throw new ArgumentException("Missing 'pack' JSON object.");
            string serialized = packObj.ToString(Formatting.Indented).Replace("\r\n", "\n") + "\n";
            int byteLen = Utf8NoBom.GetByteCount(serialized);
            var (ok, errs, packKey, isStandalone) = ValidatePack(packObj, byteLen);
            if (!ok)
                throw new ArgumentException("Pack validation failed: " + string.Join(" ", errs));

            bool replace = req["replace"]?.Value<bool>() ?? false;
            var lib = LoadLibrary();
            var existing = lib.Packs.FirstOrDefault(p => p.PackKey.Equals(packKey, StringComparison.OrdinalIgnoreCase));
            string targetFile = Path.Combine(_packsDir, SafeFileNameForKey(packKey));

            if (existing != null)
            {
                int oldRev = existing.Data["revision"]?.Value<int>() ?? 0;
                int newRev = packObj["revision"]?.Value<int>() ?? 0;
                if (!replace)
                    throw new InvalidOperationException($"资料包 '{packKey}' 已存在（r{oldRev}），请启用覆盖更新并提高 revision。");
                if (newRev <= oldRev)
                    throw new ArgumentException($"更新资料包需要更高的 revision（当前 r{oldRev}，提交为 r{newRev}）。");

                Directory.CreateDirectory(_revisionsDir);
                string bkFile = Path.Combine(_revisionsDir, $"{SafeFileNameStem(packKey)}_r{oldRev}.json");
                WriteUtf8Atomic(bkFile, existing.Data.ToString(Formatting.Indented).Replace("\r\n", "\n") + "\n");
                // Remove old filename if different from canonical target
                string oldPath = Path.Combine(_packsDir, existing.FileName);
                if (!string.Equals(oldPath, targetFile, StringComparison.OrdinalIgnoreCase) && File.Exists(oldPath))
                    File.Delete(oldPath);
            }

            WriteUtf8Atomic(targetFile, serialized);
            string newStateRev = SaveState(lib.DisabledKeys);
            return new JObject
            {
                ["ok"] = true,
                ["action"] = "put",
                ["packKey"] = packKey,
                ["isStandalone"] = isStandalone,
                ["revision"] = newStateRev
            };
        }

        string targetKey = (req["packKey"]?.Value<string>() ?? req["uuid"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
        if (string.IsNullOrEmpty(targetKey))
            throw new ArgumentException("Missing 'packKey' or 'uuid'.");

        var curLib = LoadLibrary();
        if (action is "enable" or "disable")
        {
            if (action == "disable") curLib.DisabledKeys.Add(targetKey);
            else curLib.DisabledKeys.Remove(targetKey);
            string rev = SaveState(curLib.DisabledKeys);
            return new JObject
            {
                ["ok"] = true,
                ["action"] = action,
                ["packKey"] = targetKey,
                ["disabled"] = action == "disable",
                ["revision"] = rev
            };
        }

        if (action == "delete")
        {
            var hit = curLib.Packs.FirstOrDefault(p => p.PackKey.Equals(targetKey, StringComparison.OrdinalIgnoreCase));
            if (hit == null)
                throw new ArgumentException($"Pack not found: {targetKey}");
            string fp = Path.Combine(_packsDir, hit.FileName);
            if (File.Exists(fp)) File.Delete(fp);
            curLib.DisabledKeys.Remove(targetKey);
            string rev = SaveState(curLib.DisabledKeys);
            return new JObject
            {
                ["ok"] = true,
                ["action"] = "delete",
                ["packKey"] = targetKey,
                ["revision"] = rev
            };
        }

        throw new ArgumentException($"Unknown packs action: '{action}'. Expected put, enable, disable, or delete.");
    }

    private string SaveState(HashSet<string> disabled)
    {
        Directory.CreateDirectory(_packsDir);
        string rev = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds().ToString(CultureInfo.InvariantCulture);
        var st = new JObject
        {
            ["schemaVersion"] = 1,
            ["revision"] = rev,
            ["updatedAt"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture),
            ["disabled"] = new JArray(disabled.OrderBy(x => x))
        };
        WriteUtf8Atomic(_statePath, st.ToString(Formatting.Indented).Replace("\r\n", "\n") + "\n");
        return rev;
    }

    private static string SafeFileNameStem(string packKey)
    {
        string clean = Regex.Replace(packKey.ToLowerInvariant(), @"[^a-z0-9._-]", "_");
        return string.IsNullOrEmpty(clean) ? "pack" : clean;
    }

    private static string SafeFileNameForKey(string packKey) => SafeFileNameStem(packKey) + ".json";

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

    // ==================== Resolution Against a Parsed Save ====================

    public sealed record ResolvedPackView(
        LoadedPack Pack,
        string MatchStatus,
        bool Active,
        string SaveModName,
        string SaveVersion64,
        string PackVersion64,
        List<JObject> VisibleItems,
        List<JObject> VisibleRules,
        List<JObject> VisibleBuilds,
        JObject? Xp,
        HashSet<string> MatchedStatuses,
        HashSet<string> MatchedHeroes);

    public sealed record ResolvedLibrary(
        List<ResolvedPackView> PackViews,
        List<JObject> MissingMods,
        Dictionary<string, JObject> ActiveItemsById,
        Dictionary<string, JObject> ActiveBuildsById,
        List<JObject> CatalogConflicts,
        List<JObject> SharedRuleGroups,
        List<JObject> Errors);

    public ResolvedLibrary ResolveForSave(
        JObject? sv,
        double currentActNum,
        HashSet<string> vanillaCatalogIds,
        HashSet<string> vanillaBuildIds,
        HashSet<string>? ownedItemIds,
        bool spoilerSafe)
    {
        var lib = LoadLibrary();

        // Index save mods by lowercase UUID
        var saveModsByUuid = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        if (sv?["mods"] is JArray modsArr)
        {
            foreach (JObject m in modsArr.OfType<JObject>())
            {
                string u = (m["uuid"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
                if (!string.IsNullOrEmpty(u)) saveModsByUuid[u] = m;
            }
        }

        // Index active party rawStatuses per hero for exact live status verification
        var heroStatuses = new List<(string HeroName, HashSet<string> Statuses)>();
        if (sv?["party"] is JArray partyArr)
        {
            foreach (JObject p in partyArr.OfType<JObject>())
            {
                string nm = p["name"]?.Value<string>() ?? "";
                var set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                if (p["rawStatuses"] is JArray rs)
                {
                    foreach (JToken s in rs)
                    {
                        string svStr = (s.Value<string>() ?? "").Trim();
                        if (!string.IsNullOrEmpty(svStr)) set.Add(svStr);
                    }
                }
                if (!string.IsNullOrEmpty(nm)) heroStatuses.Add((nm, set));
            }
        }

        // Evaluate each pack
        var packViews = new List<ResolvedPackView>();
        var coveredModUuids = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var activeItemOwners = new Dictionary<string, List<(string PackKey, string PackName, JObject Item)>>(StringComparer.OrdinalIgnoreCase);
        var activeBuildOwners = new Dictionary<string, List<(string PackKey, string PackName, JObject Build)>>(StringComparer.OrdinalIgnoreCase);
        var ruleSources = new Dictionary<string, List<JObject>>(StringComparer.OrdinalIgnoreCase);

        foreach (var lp in lib.Packs)
        {
            var mod = (JObject)lp.Data["mod"]!;
            string packName = mod["name"]?.Value<string>() ?? lp.PackKey;
            string packVer = (mod["version64"]?.Value<string>() ?? "").Trim();
            string saveModName = "";
            string saveVer = "";
            string matchStatus;
            bool active;

            if (lp.Disabled)
            {
                matchStatus = "disabled";
                active = false;
                if (!lp.IsStandalone && saveModsByUuid.TryGetValue(lp.PackKey, out var smd))
                {
                    coveredModUuids.Add(lp.PackKey);
                    saveModName = smd["name"]?.Value<string>() ?? "";
                    saveVer = (smd["version64"]?.Value<string>() ?? "").Trim();
                }
            }
            else if (lp.IsStandalone)
            {
                matchStatus = "standalone";
                active = true;
            }
            else if (sv == null)
            {
                matchStatus = "no_save";
                active = true;
            }
            else if (!saveModsByUuid.TryGetValue(lp.PackKey, out var sm))
            {
                matchStatus = "not_in_save";
                active = false;
            }
            else
            {
                coveredModUuids.Add(lp.PackKey);
                saveModName = sm["name"]?.Value<string>() ?? "";
                saveVer = (sm["version64"]?.Value<string>() ?? "").Trim();
                if (!string.IsNullOrEmpty(saveVer) && !string.IsNullOrEmpty(packVer))
                {
                    if (saveVer == packVer) { matchStatus = "version_exact"; active = true; }
                    else { matchStatus = "version_mismatch"; active = false; }
                }
                else
                {
                    matchStatus = "uuid_only";
                    active = true;
                }
            }

            // Filter visible items / rules / builds with spoilerSafe
            var visItems = new List<JObject>();
            foreach (JObject rawIt in ((lp.Data["catalog"] as JArray) ?? new JArray()).OfType<JObject>())
            {
                if (spoilerSafe && rawIt["spoiler"]?.Value<bool>() == true) continue;
                double itAct = ActStrToNum(rawIt["act"]?.Value<string>());
                if (spoilerSafe && sv != null && itAct > currentActNum) continue;
                var clone = (JObject)rawIt.DeepClone();
                clone["_packKey"] = lp.PackKey;
                clone["_packName"] = packName;
                string iid = clone["id"]?.Value<string>() ?? "";
                if (active && ownedItemIds != null)
                    clone["owned"] = ownedItemIds.Contains(iid);
                visItems.Add(clone);
                if (active && !string.IsNullOrEmpty(iid))
                {
                    if (!activeItemOwners.TryGetValue(iid, out var list)) { list = []; activeItemOwners[iid] = list; }
                    list.Add((lp.PackKey, packName, clone));
                }
            }

            var visRules = new List<JObject>();
            var matchedStatuses = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            var matchedHeroes = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (JObject rawR in ((lp.Data["rules"] as JArray) ?? new JArray()).OfType<JObject>())
            {
                if (spoilerSafe && rawR["spoiler"]?.Value<bool>() == true) continue;
                string rActStr = rawR["act"]?.Value<string>() ?? "";
                if (spoilerSafe && sv != null && !string.IsNullOrEmpty(rActStr) && ActStrToNum(rActStr) > currentActNum) continue;
                var clone = (JObject)rawR.DeepClone();
                clone["_packKey"] = lp.PackKey;
                clone["_packName"] = packName;
                string kind = (clone["kind"]?.Value<string>() ?? "").Trim().ToLowerInvariant();
                string rid = (clone["id"]?.Value<string>() ?? "").Trim();
                string statusKey = kind == "status" ? rid : (clone["matchStatus"]?.Value<string>() ?? "").Trim();

                if (active && !string.IsNullOrEmpty(statusKey) && heroStatuses.Count > 0)
                {
                    var holders = new JArray();
                    foreach (var (hn, stSet) in heroStatuses)
                    {
                        if (stSet.Contains(statusKey))
                        {
                            holders.Add(hn);
                            matchedStatuses.Add(statusKey);
                            matchedHeroes.Add(hn);
                        }
                    }
                    if (holders.Count > 0) clone["holders"] = holders;
                }
                visRules.Add(clone);

                if (active && kind != "note" && !string.IsNullOrEmpty(rid))
                {
                    string rk = $"{kind}:{rid}";
                    if (!ruleSources.TryGetValue(rk, out var rsList)) { rsList = []; ruleSources[rk] = rsList; }
                    rsList.Add(new JObject
                    {
                        ["packKey"] = lp.PackKey,
                        ["packName"] = packName,
                        ["matchStatus"] = matchStatus,
                        ["zh"] = clone["zh"] ?? rid,
                        ["effect"] = clone["effect"] ?? "",
                        ["source"] = clone["source"] ?? ""
                    });
                }
            }

            var visBuilds = new List<JObject>();
            foreach (JObject rawB in ((lp.Data["builds"] as JArray) ?? new JArray()).OfType<JObject>())
            {
                var clone = (JObject)rawB.DeepClone();
                clone["_packKey"] = lp.PackKey;
                clone["_packName"] = packName;
                visBuilds.Add(clone);
                string bid = clone["id"]?.Value<string>() ?? "";
                if (active && !string.IsNullOrEmpty(bid))
                {
                    if (!activeBuildOwners.TryGetValue(bid, out var bList)) { bList = []; activeBuildOwners[bid] = bList; }
                    bList.Add((lp.PackKey, packName, clone));
                }
            }

            JObject? xpClone = lp.Data["xp"] is JObject xo ? (JObject)xo.DeepClone() : null;
            packViews.Add(new ResolvedPackView(lp, matchStatus, active, saveModName, saveVer, packVer, visItems, visRules, visBuilds, xpClone, matchedStatuses, matchedHeroes));
        }

        // Compute missing mods from save
        var missingMods = new List<JObject>();
        foreach (var (u, sm) in saveModsByUuid)
        {
            if (coveredModUuids.Contains(u)) continue;
            missingMods.Add(new JObject
            {
                ["uuid"] = u,
                ["name"] = sm["name"] ?? "",
                ["folder"] = sm["folder"] ?? "",
                ["version64"] = sm["version64"] ?? ""
            });
        }

        // Compute conflict-free merged active items & builds
        var activeItemsById = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        var conflicts = new List<JObject>();
        foreach (var (id, owners) in activeItemOwners)
        {
            if (vanillaCatalogIds.Contains(id))
            {
                conflicts.Add(new JObject
                {
                    ["kind"] = "catalog",
                    ["id"] = id,
                    ["reason"] = "vanilla_preserved",
                    ["packs"] = new JArray(owners.Select(o => o.PackName))
                });
                continue;
            }
            if (owners.Count > 1)
            {
                conflicts.Add(new JObject
                {
                    ["kind"] = "catalog",
                    ["id"] = id,
                    ["reason"] = "multi_pack_conflict",
                    ["packs"] = new JArray(owners.Select(o => o.PackName))
                });
                continue;
            }
            activeItemsById[id] = owners[0].Item;
        }

        var activeBuildsById = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        foreach (var (bid, owners) in activeBuildOwners)
        {
            if (vanillaBuildIds.Contains(bid))
            {
                conflicts.Add(new JObject
                {
                    ["kind"] = "build",
                    ["id"] = bid,
                    ["reason"] = "vanilla_preserved",
                    ["packs"] = new JArray(owners.Select(o => o.PackName))
                });
                continue;
            }
            if (owners.Count > 1)
            {
                conflicts.Add(new JObject
                {
                    ["kind"] = "build",
                    ["id"] = bid,
                    ["reason"] = "multi_pack_conflict",
                    ["packs"] = new JArray(owners.Select(o => o.PackName))
                });
                continue;
            }
            activeBuildsById[bid] = owners[0].Build;
        }

        var sharedRuleGroups = new List<JObject>();
        foreach (var (rk, sources) in ruleSources)
        {
            if (sources.Count < 2) continue;
            int colon = rk.IndexOf(':');
            sharedRuleGroups.Add(new JObject
            {
                ["kind"] = colon > 0 ? rk[..colon] : "",
                ["id"] = colon > 0 ? rk[(colon + 1)..] : rk,
                ["sourceCount"] = sources.Count,
                ["sources"] = new JArray(sources)
            });
        }

        return new ResolvedLibrary(packViews, missingMods, activeItemsById, activeBuildsById, conflicts, sharedRuleGroups, lib.Errors);
    }

    private static double ActStrToNum(string? act) => (act ?? "").Trim() switch
    {
        "序章" or "第一幕" or "Act 1" or "1" => 1,
        "第1.5幕" or "Act 1.5" or "1.5" => 1.5,
        "第二幕" or "Act 2" or "2" => 2,
        "第三幕" or "Act 3" or "3" => 3,
        _ => 1
    };
}
