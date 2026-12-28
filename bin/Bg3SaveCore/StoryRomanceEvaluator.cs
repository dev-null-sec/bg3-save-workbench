using System.Globalization;
using System.Text.RegularExpressions;
using LSLib.LS.Story;
using Newtonsoft.Json.Linq;
using StoryValue = LSLib.LS.Story.Value;

namespace Bg3SaveCore;

public static class StoryRomanceEvaluator
{
    private static readonly Regex StripUuidRegex = new(
        @"_[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        RegexOptions.Compiled);

    private static readonly Regex DarkUrgeFlagRegex = new(
        @"^DARKURGE_[0-9a-f-]+$",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    private static readonly Regex OriginFlagRegex = new(
        @"^(SHADOWHEART|LAEZEL|ASTARION|GALE|WYLL|KARLACH|HALSIN|MINTHARA|JAHEIRA|MINSC)(COMPANION|AVATAR|CAMP|PARTY)?_[0-9a-f-]+$",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    private static readonly Dictionary<string, string> OriginGuidByPrefix = new(StringComparer.OrdinalIgnoreCase)
    {
        ["SHADOWHEART"] = "S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679",
        ["LAEZEL"]      = "S_Player_Laezel_58a69333-40bf-8358-1d17-fff240d7fb12",
        ["ASTARION"]    = "S_Player_Astarion_c7c13742-bacd-460a-8f65-f864fe41f255",
        ["GALE"]        = "S_Player_Gale_ad9af97d-75da-406a-ae13-7071c563f604",
        ["WYLL"]        = "S_Player_Wyll_c774d764-4a17-48dc-b470-32ace9ce447d",
        ["KARLACH"]     = "S_Player_Karlach_2c76687d-93a2-477b-8b18-8a14b549304c",
        ["HALSIN"]      = "S_GLO_Halsin_7628bc0e-52b8-42a7-856a-13a6fd413323",
        ["MINTHARA"]    = "S_GOB_DrowCommander_25721313-0c15-4935-8176-9f134385451b",
        ["JAHEIRA"]     = "S_Player_Jaheira_91b6b200-7d00-4d62-8dc9-99e8339dfa1a",
        ["MINSC"]       = "S_Player_Minsc_0de603c5-42e2-4811-9dad-f652de080eba",
    };

    private static readonly HashSet<string> WantedExactDbs = new(StringComparer.Ordinal)
    {
        "DB_Avatars", "DB_Players", "DB_PartyMembers", "DB_InCamp", "DB_ActiveCamp", "DB_CurrentLevel",
        "DB_ApprovalRating",
        "DB_ORI_Dating", "DB_ORI_Partnered", "DB_ORI_WasDating", "DB_ORI_FreeDating",
        "DB_CompanionCanPartner", "DB_CompanionIsDating", "DB_SafeRomance_State",
        "DB_Origins_NestedFlags", "DB_OriginPartOfTheTeamFlag", "DB_OriginInPartyGlobal",
        "DB_PartOfTheTeam", "DB_Origins", "DB_Dead",
        "DB_GlobalFlag", "DB_CAMP_METRIC_NIGHT",
        "DB_Camp", "DB_MainCamp", "DB_Camp_Unlocked",
        "DB_GLO_Halsin_RomanceFlags", "DB_GLO_JergalCameToCamp", "DB_GLO_OwlbearCub_CampNights",
    };

    private static bool IsWantedDb(string? name) =>
        !string.IsNullOrEmpty(name) &&
        (name.StartsWith("DB_CampNight", StringComparison.Ordinal) || WantedExactDbs.Contains(name));

    public static string StripOsirisUuid(string? name) =>
        string.IsNullOrEmpty(name) ? "" : StripUuidRegex.Replace(name, "");

    public static Dictionary<string, List<List<object?>>> ExtractWantedDbs(Story story)
    {
        var map = new Dictionary<string, List<List<object?>>>(StringComparer.Ordinal);
        foreach (Database db in story.Databases.Values)
        {
            string? name = db.OwnerNode?.Name;
            if (!IsWantedDb(name)) continue;
            if (!map.TryGetValue(name!, out var rows))
            {
                rows = [];
                map[name!] = rows;
            }
            for (int f = 0; f < db.Facts.Count; f++)
            {
                Fact fact = db.Facts[f];
                var row = new List<object?>(fact.Columns.Count);
                for (int c = 0; c < fact.Columns.Count; c++)
                {
                    StoryValue val = fact.Columns[c];
                    StoryValue.Type bt = val.GetBuiltinTypeId(story);
                    if (bt == StoryValue.Type.Integer) row.Add((long)val.IntValue);
                    else if (bt == StoryValue.Type.Integer64) row.Add(val.Int64Value);
                    else if (bt == StoryValue.Type.Float)
                    {
                        float fv = val.FloatValue;
                        row.Add(float.IsNaN(fv) || float.IsInfinity(fv) ? 0.0 : (double)fv);
                    }
                    else if (val.StringValue != null) row.Add(val.StringValue);
                    else row.Add((long)val.IntValue);
                }
                rows.Add(row);
            }
        }
        return map;
    }

    private sealed record NightMeta(
        string Key, string Title, double Act, string Category,
        string Companion, bool Missable, int Priority, string Window);

    private static NightMeta ResolveCampNightMeta(string rawId, Dictionary<string, NightMeta> byKey)
    {
        string key = StripOsirisUuid(rawId);
        if (byKey.TryGetValue(key, out var exact)) return exact;
        string noPatch = key.EndsWith("_Patch", StringComparison.Ordinal)
            ? key[..^6]
            : (key.EndsWith("Patch", StringComparison.Ordinal) ? key[..^5] : key);
        if (byKey.TryGetValue(noPatch, out var pHit)) return pHit;
        if (key.StartsWith("NIGHT_", StringComparison.Ordinal))
        {
            string alt = "NIGHT_" + Regex.Replace(key[6..], "_Avatar$|_Fallback$", "");
            if (byKey.TryGetValue(alt, out var aHit)) return aHit;
        }
        string cleanTitle = Regex.Replace(key, @"^(?:NIGHT|CAMP)_", "").Replace('_', ' ').Trim();
        string guessComp = "all";
        if (key.Contains("ShadowHeart", StringComparison.OrdinalIgnoreCase)) guessComp = "shadowheart";
        else if (key.Contains("Astarion", StringComparison.OrdinalIgnoreCase)) guessComp = "astarion";
        else if (key.Contains("Gale", StringComparison.OrdinalIgnoreCase)) guessComp = "gale";
        else if (key.Contains("Laezel", StringComparison.OrdinalIgnoreCase)) guessComp = "laezel";
        else if (key.Contains("Wyll", StringComparison.OrdinalIgnoreCase) || key.Contains("Mizora", StringComparison.OrdinalIgnoreCase)) guessComp = "wyll";
        else if (key.Contains("Karlach", StringComparison.OrdinalIgnoreCase) || key.Contains("BurningUpForYou", StringComparison.OrdinalIgnoreCase)) guessComp = "karlach";
        else if (key.Contains("Halsin", StringComparison.OrdinalIgnoreCase)) guessComp = "halsin";
        else if (key.Contains("Minthara", StringComparison.OrdinalIgnoreCase)) guessComp = "minthara";
        else if (key.Contains("DarkUrge", StringComparison.OrdinalIgnoreCase)) guessComp = "durge";

        return new NightMeta(key, $"营地事件：{cleanTitle}", 0, "companion", guessComp, false, 0, "");
    }

    private static List<List<object?>> GetDbRows(Dictionary<string, List<List<object?>>> dbs, string name) =>
        dbs.TryGetValue(name, out var rows) ? rows : [];

    private static string AsStr(object? o) => o switch
    {
        null => "",
        string s => s,
        IFormattable f => f.ToString(null, CultureInfo.InvariantCulture),
        _ => o.ToString() ?? ""
    };

    private static int AsInt(object? o) => o switch
    {
        null => 0,
        int i => i,
        long l => (int)l,
        double d => (int)d,
        float fl => (int)fl,
        _ => int.TryParse(AsStr(o), NumberStyles.Integer, CultureInfo.InvariantCulture, out int v) ? v : 0
    };

    public static JObject BuildSummary(Story? story, JObject? srData, string levelId, string? storyLoadError = null, bool storySkipped = false)
    {
        Dictionary<string, List<List<object?>>>? dbs = null;
        string? err = storyLoadError;
        if (story != null)
        {
            try
            {
                dbs = ExtractWantedDbs(story);
            }
            catch (Exception ex)
            {
                err = $"剧情数据库提取失败：{ex.Message}";
            }
        }
        return BuildSummaryFromDbs(dbs, srData, levelId, err, storySkipped);
    }

    public static JObject BuildSummaryFromDbs(Dictionary<string, List<List<object?>>>? dbs, JObject? srData, string levelId, string? storyLoadError = null, bool storySkipped = false)
    {
        if (dbs == null || srData == null)
        {
            string reason = storySkipped
                ? "已按兼容模式跳过长休剧情库（不影响装备、地图与任务查漏）"
                : srData == null
                    ? "缺少 story_romance.json 剧情数据库"
                    : !string.IsNullOrEmpty(storyLoadError)
                        ? $"StorySave.bin 解析失败：{storyLoadError}"
                        : "存档缺少 StorySave.bin 或未包含剧情数据库";
            string reasonEn = storySkipped
                ? "Skipped camp/story database in compatibility mode (gear, map & quest checks unaffected)"
                : srData == null
                    ? "Missing story_romance.json reference database"
                    : !string.IsNullOrEmpty(storyLoadError)
                        ? $"StorySave.bin parse failed: {storyLoadError}"
                        : "Save is missing StorySave.bin or story database";
            return new JObject
            {
                ["available"] = false,
                ["skipped"] = storySkipped,
                ["reason"] = reason,
                ["reasonEn"] = reasonEn,
                ["longRestCount"] = 0,
                ["estimatedRestsNeeded"] = 0,
                ["activeCamp"] = "",
                ["activeCampName"] = "",
                ["currentAct"] = 1,
                ["isDarkUrge"] = false,
                ["doubleDatingCapped"] = false,
                ["datingCount"] = 0,
                ["partneredCount"] = 0,
                ["companions"] = new JArray(),
                ["queuedNights"] = new JArray(),
                ["completedNights"] = new JArray(),
                ["milestones"] = new JArray(),
                ["storyFlags"] = new JArray(),
            };
        }

        var globalFlags = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_GlobalFlag")) { var v = AsStr(r.ElementAtOrDefault(0)); if (v.Length > 0) globalFlags.Add(v); }

        var avatars = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_Avatars")) { var v = AsStr(r.ElementAtOrDefault(0)); if (v.Length > 0) avatars.Add(v); }

        var deadSet = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_Dead")) { var v = AsStr(r.ElementAtOrDefault(0)); if (v.Length > 0) deadSet.Add(v); }

        var inCampSet = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_InCamp")) { var v = AsStr(r.ElementAtOrDefault(0)); if (v.Length > 0) inCampSet.Add(v); }

        var partySet = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_PartyMembers")) { var v = AsStr(r.ElementAtOrDefault(0)); if (v.Length > 0) partySet.Add(v); }

        var partOfTeam = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_PartOfTheTeam")) { var v = AsStr(r.ElementAtOrDefault(0)); if (v.Length > 0) partOfTeam.Add(v); }

        var campTonight = new HashSet<string>(StringComparer.Ordinal);
        foreach (var k in inCampSet) if (!deadSet.Contains(k)) campTonight.Add(k);
        foreach (var k in partySet) if (!deadSet.Contains(k)) campTonight.Add(k);

        var activeCampRows = GetDbRows(dbs, "DB_ActiveCamp");
        string activeCamp = activeCampRows.Count > 0 ? AsStr(activeCampRows[0].ElementAtOrDefault(0)) : "";
        string activeCampName = activeCamp;
        double levelAct = levelId switch
        {
            var s when s.StartsWith("TUT", StringComparison.Ordinal) => 0,
            var s when s.StartsWith("CRE", StringComparison.Ordinal) => 1.5,
            var s when s.StartsWith("SCL", StringComparison.Ordinal) || s.StartsWith("INT", StringComparison.Ordinal) => 2,
            var s when s.StartsWith("BGO", StringComparison.Ordinal) || s.StartsWith("CTY", StringComparison.Ordinal) || s.StartsWith("IRN", StringComparison.Ordinal) || s.StartsWith("END", StringComparison.Ordinal) || s.StartsWith("EPI", StringComparison.Ordinal) => 3,
            _ => 1,
        };
        double currentAct = levelAct;

        var campsObj = srData["camps"] as JObject;
        if (!string.IsNullOrEmpty(activeCamp) && campsObj != null && campsObj[activeCamp] is JObject cMeta)
        {
            activeCampName = cMeta["name"]?.Value<string>() ?? activeCamp;
            if (cMeta["act"] != null && cMeta["act"]!.Type != JTokenType.Null)
                currentAct = Math.Max(levelAct, cMeta["act"]!.Value<double>());
        }

        bool isDarkUrge = globalFlags.Any(fk =>
            fk.Contains("GLO_Origin_Avatar_DarkUrge", StringComparison.Ordinal) ||
            fk.Contains("NIGHT_DarkUrge_", StringComparison.Ordinal));

        var nightMetaByKey = new Dictionary<string, NightMeta>(StringComparer.Ordinal);
        var nightMetaOrder = new List<NightMeta>();
        if (srData["campNights"] is JArray campNightsArr)
        {
            foreach (JObject cn in campNightsArr.OfType<JObject>())
            {
                string k = cn["key"]?.Value<string>() ?? "";
                var nm = new NightMeta(
                    k,
                    cn["title"]?.Value<string>() ?? "",
                    cn["act"]?.Value<double>() ?? 0,
                    cn["category"]?.Value<string>() ?? "companion",
                    cn["companion"]?.Value<string>() ?? "",
                    cn["missable"]?.Value<bool>() ?? false,
                    cn["priority"]?.Value<int>() ?? 0,
                    cn["window"]?.Value<string>() ?? "");
                nightMetaByKey[k] = nm;
                nightMetaOrder.Add(nm);
            }
        }

        var doneNights = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Completed"))
        {
            var v = AsStr(r.ElementAtOrDefault(0));
            if (v.Length > 0) doneNights.Add(v);
        }

        int maxRest = 0;
        var doneByKey = new Dictionary<string, int>(StringComparer.Ordinal);
        var metricRows = new List<(int RestNum, string Title, JObject Obj)>();
        foreach (var r in GetDbRows(dbs, "DB_CAMP_METRIC_NIGHT"))
        {
            if (r.Count < 2) continue;
            int rn = AsInt(r[0]);
            string nid = AsStr(r[1]);
            if (rn > maxRest) maxRest = rn;
            doneNights.Add(nid);
            var meta = ResolveCampNightMeta(nid, nightMetaByKey);
            doneByKey[meta.Key] = rn;
            metricRows.Add((rn, meta.Title, new JObject
            {
                ["restNum"] = rn,
                ["nightId"] = nid,
                ["key"] = meta.Key,
                ["title"] = meta.Title,
                ["act"] = meta.Act,
                ["category"] = meta.Category,
                ["companion"] = meta.Companion,
            }));
        }
        foreach (string nid in doneNights)
        {
            var meta = ResolveCampNightMeta(nid, nightMetaByKey);
            if (!doneByKey.ContainsKey(meta.Key))
            {
                doneByKey[meta.Key] = 0;
                metricRows.Add((0, meta.Title, new JObject
                {
                    ["restNum"] = 0,
                    ["nightId"] = nid,
                    ["key"] = meta.Key,
                    ["title"] = meta.Title,
                    ["act"] = meta.Act,
                    ["category"] = meta.Category,
                    ["companion"] = meta.Companion,
                }));
            }
        }
        var completedNightsArr = new JArray(
            metricRows
                .OrderByDescending(x => x.RestNum)
                .ThenBy(x => x.Title, StringComparer.Ordinal)
                .Select(x => x.Obj));

        var approvals = new Dictionary<string, int>(StringComparer.Ordinal);
        var approvalByPair = new Dictionary<(string Comp, string Av), int>();
        foreach (var r in GetDbRows(dbs, "DB_ApprovalRating"))
        {
            if (r.Count < 3) continue;
            string compG = AsStr(r[0]), avG = AsStr(r[1]);
            int sc = AsInt(r[2]);
            if (avatars.Count == 0 || avatars.Contains(avG))
            {
                approvalByPair[(compG, avG)] = sc;
                if (!approvals.TryGetValue(compG, out int cur) || sc > cur)
                    approvals[compG] = sc;
            }
        }

        var partnerMap = new Dictionary<string, string>(StringComparer.Ordinal);
        var partneredAvatars = new Dictionary<string, HashSet<string>>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_ORI_Partnered"))
        {
            if (r.Count < 2) continue;
            string av = AsStr(r[0]), co = AsStr(r[1]);
            if (deadSet.Contains(co)) continue;
            partnerMap[co] = av;
            if (!partneredAvatars.TryGetValue(av, out var pset)) { pset = new HashSet<string>(StringComparer.Ordinal); partneredAvatars[av] = pset; }
            pset.Add(co);
        }

        var datingMap = new Dictionary<string, string>(StringComparer.Ordinal);
        var datingByAvatar = new Dictionary<string, int>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_ORI_Dating"))
        {
            if (r.Count < 2) continue;
            string av = AsStr(r[0]), co = AsStr(r[1]);
            if (deadSet.Contains(co) || partnerMap.ContainsKey(co)) continue;
            if (datingMap.TryAdd(co, av))
                datingByAvatar[av] = datingByAvatar.GetValueOrDefault(av) + 1;
        }

        var freeDatingSet = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_ORI_FreeDating"))
        {
            if (r.Count < 1) continue;
            string co = AsStr(r[0]);
            if (co.Length > 0) freeDatingSet.Add(co);
        }

        var wasDatingMap = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_ORI_WasDating"))
        {
            if (r.Count < 2) continue;
            wasDatingMap[AsStr(r[1])] = AsStr(r[0]);
        }

        int datingCount = datingMap.Count;
        int partneredCount = partnerMap.Count;
        bool doubleDatingCapped = avatars.Any(av => datingByAvatar.GetValueOrDefault(av) >= 2);

        var approvalTiers = (srData["approvalTiers"] as JArray)?.OfType<JObject>().ToList() ?? [];
        var companionsArr = new JArray();
        var compIsDeadById = new Dictionary<string, bool>(StringComparer.Ordinal);

        if (srData["companions"] is JArray compConfigs)
        {
            foreach (JObject c in compConfigs.OfType<JObject>())
            {
                string id = c["id"]?.Value<string>() ?? "";
                string g = c["guid"]?.Value<string>() ?? "";
                bool romanceable = c["romanceable"]?.Value<bool>() ?? false;
                bool isAv = avatars.Contains(g);
                bool isDead = deadSet.Contains(g);
                bool inParty = partySet.Contains(g);
                bool inCamp = inCampSet.Contains(g);
                bool recruited = partOfTeam.Contains(g) || campTonight.Contains(g) || approvals.ContainsKey(g);
                int? score = approvals.TryGetValue(g, out int sVal) ? sVal : null;
                compIsDeadById[id] = isDead;

                string tierLabel = "未入队";
                string tierColor = "#64748b";
                if (score.HasValue && approvalTiers.Count > 0)
                {
                    int clampedScore = Math.Clamp(score.Value, -100, 100);
                    foreach (var tr in approvalTiers)
                    {
                        int tMin = tr["min"]?.Value<int>() ?? 0;
                        int tMax = tr["max"]?.Value<int>() ?? 0;
                        if (clampedScore >= tMin && clampedScore <= tMax)
                        {
                            tierLabel = tr["label"]?.Value<string>() ?? tierLabel;
                            tierColor = tr["color"]?.Value<string>() ?? tierColor;
                            break;
                        }
                    }
                }

                string romState = isAv ? "avatar"
                    : !romanceable ? "non_romance"
                    : partnerMap.ContainsKey(g) ? "partnered"
                    : datingMap.ContainsKey(g) ? "dating"
                    : wasDatingMap.ContainsKey(g) ? "was_dating"
                    : !recruited ? "unrecruited"
                    : "single";

                string romLabel = romState switch
                {
                    "avatar" => "当前主角",
                    "partnered" => "挚爱锁定",
                    "dating" => "暧昧中",
                    "was_dating" => "已错失/分手",
                    "non_romance" => "纯战友",
                    "unrecruited" => "尚未入队",
                    _ => "单身可追",
                };

                JObject? nextThresh = null;
                var rawThresholds = c["thresholds"] as JArray ?? new JArray();
                if (score.HasValue && !isAv && !isDead && romState != "was_dating")
                {
                    var candTs = rawThresholds.OfType<JObject>()
                        .OrderBy(t => t["min"]?.Value<int>() ?? 0)
                        .ThenBy(t => t["act"]?.Value<double>() ?? 0)
                        .ToList();
                    foreach (var t in candTs)
                    {
                        int tMin = t["min"]?.Value<int>() ?? 0;
                        double tAct = t["act"]?.Value<double>() ?? 0;
                        if (score.Value < tMin && tAct >= Math.Floor(currentAct))
                        {
                            nextThresh = new JObject
                            {
                                ["min"] = tMin,
                                ["pointsNeeded"] = tMin - score.Value,
                                ["act"] = tAct,
                                ["label"] = t["label"]?.Value<string>() ?? "",
                                ["note"] = t["note"]?.Value<string>() ?? "",
                                ["reached"] = false,
                            };
                            break;
                        }
                    }
                    if (nextThresh == null && candTs.Count > 0)
                    {
                        var lastT = candTs[^1];
                        int lastMin = lastT["min"]?.Value<int>() ?? 0;
                        nextThresh = new JObject
                        {
                            ["min"] = lastMin,
                            ["pointsNeeded"] = 0,
                            ["act"] = lastT["act"]?.Value<double>() ?? 0,
                            ["label"] = lastT["label"]?.Value<string>() ?? "",
                            ["note"] = lastT["note"]?.Value<string>() ?? "",
                            ["reached"] = score.Value >= lastMin,
                        };
                    }
                }

                companionsArr.Add(new JObject
                {
                    ["id"] = id,
                    ["guid"] = g,
                    ["name"] = c["name"]?.Value<string>() ?? "",
                    ["enName"] = c["enName"]?.Value<string>() ?? "",
                    ["color"] = c["color"]?.Value<string>() ?? "",
                    ["romanceable"] = romanceable,
                    ["isAvatar"] = isAv,
                    ["isDead"] = isDead,
                    ["inParty"] = inParty,
                    ["inCamp"] = inCamp,
                    ["recruited"] = recruited,
                    ["approval"] = score.HasValue ? JToken.FromObject(score.Value) : JValue.CreateNull(),
                    ["tierLabel"] = tierLabel,
                    ["tierColor"] = tierColor,
                    ["romanceState"] = romState,
                    ["romanceLabel"] = romLabel,
                    ["actWindow"] = c["actWindow"]?.Value<string>() ?? "",
                    ["doubleDatingNote"] = c["doubleDatingNote"]?.Value<string>() ?? "",
                    ["nextThreshold"] = nextThresh != null ? nextThresh : JValue.CreateNull(),
                    ["thresholds"] = rawThresholds.DeepClone(),
                });
            }
        }

        // Build CampNight ruleset
        var campValid = new HashSet<string>(StringComparer.Ordinal);
        var campAnyDefined = new HashSet<string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Camp"))
        {
            if (r.Count < 2) continue;
            string n = AsStr(r[0]);
            campAnyDefined.Add(n);
            if (AsStr(r[1]) == activeCamp) campValid.Add(n);
        }

        var reqsByNight = new Dictionary<string, List<List<string>>>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Requirement"))
        {
            if (r.Count < 2) continue;
            string nid = AsStr(r[0]);
            if (!reqsByNight.TryGetValue(nid, out var list)) { list = []; reqsByNight[nid] = list; }
            var flags = new List<string>();
            for (int ci = 1; ci < r.Count; ci++)
            {
                var fs = AsStr(r[ci]);
                if (fs.Length > 0) flags.Add(fs);
            }
            list.Add(flags);
        }

        var cancelledByMap = new Dictionary<string, List<string>>(StringComparer.Ordinal);
        var cancelledByKeyMap = new Dictionary<string, List<string>>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_CancelledBy"))
        {
            if (r.Count < 2) continue;
            string nid = AsStr(r[0]);
            string byVal = AsStr(r[1]);
            if (!cancelledByMap.TryGetValue(nid, out var list)) { list = []; cancelledByMap[nid] = list; }
            list.Add(byVal);
            string nKey = StripOsirisUuid(nid);
            if (!string.IsNullOrEmpty(nKey))
            {
                if (!cancelledByKeyMap.TryGetValue(nKey, out var klist)) { klist = []; cancelledByKeyMap[nKey] = klist; }
                klist.Add(byVal);
            }
        }

        var cancelsMap = new Dictionary<string, List<string>>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Cancels"))
        {
            if (r.Count < 2) continue;
            string nid = AsStr(r[0]);
            if (!cancelsMap.TryGetValue(nid, out var list)) { list = []; cancelsMap[nid] = list; }
            list.Add(AsStr(r[1]));
        }

        var appReqs = new Dictionary<string, (string C, int Min)>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Requirement_Approval"))
            if (r.Count >= 3) appReqs[AsStr(r[0])] = (AsStr(r[1]), AsInt(r[2]));

        var datingReqs = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Requirement_Dating"))
            if (r.Count >= 2) datingReqs[AsStr(r[0])] = AsStr(r[1]);

        var partnerReqs = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Requirement_Partner"))
            if (r.Count >= 2) partnerReqs[AsStr(r[0])] = AsStr(r[1]);

        var canStartReqs = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Requirement_CanStartDating"))
            if (r.Count >= 2) canStartReqs[AsStr(r[0])] = AsStr(r[1]);

        var sameUserReqs = new Dictionary<string, (string A, string B)>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_Requirement_SameUser"))
            if (r.Count >= 3) sameUserReqs[AsStr(r[0])] = (AsStr(r[1]), AsStr(r[2]));

        HashSet<string> ReadSingleSet(string dbName)
        {
            var hs = new HashSet<string>(StringComparer.Ordinal);
            foreach (var r in GetDbRows(dbs, dbName))
            {
                var v = AsStr(r.ElementAtOrDefault(0));
                if (v.Length > 0) hs.Add(v);
            }
            return hs;
        }
        Dictionary<string, List<string>> ReadListMap(string dbName)
        {
            var m = new Dictionary<string, List<string>>(StringComparer.Ordinal);
            foreach (var r in GetDbRows(dbs, dbName))
            {
                if (r.Count < 2) continue;
                string n = AsStr(r[0]);
                if (!m.TryGetValue(n, out var l)) { l = []; m[n] = l; }
                l.Add(AsStr(r[1]));
            }
            return m;
        }

        var exclSet = ReadSingleSet("DB_CampNight_ExclusiveMoment");
        var crdByNight = ReadListMap("DB_CampNight_CRD");
        var romSpkByNight = ReadListMap("DB_CampNight_RomanceNight");
        var sleepIndivByNight = ReadListMap("DB_CampNight_SleepIndividualDialogs");
        var cfmSet = ReadSingleSet("DB_CampNight_CFM");
        var ivbSet = ReadSingleSet("DB_CampNight_IVB");
        var scoSet = ReadSingleSet("DB_CampNight_SCO");
        var cachedSleepExclSet = ReadSingleSet("DB_CampNight_CachedSleepExclusiveDialogs");
        var mCfmSet = ReadSingleSet("DB_CampNight_MorningCFM");
        var mIvbSet = ReadSingleSet("DB_CampNight_MorningIVB");
        var avDreamSet = ReadSingleSet("DB_CampNight_AvatarDream");
        var soloDreamMap = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight_SoloDream"))
            if (r.Count >= 2) soloDreamMap[AsStr(r[0])] = AsStr(r[1]);

        bool EvalCampFlag(string fl)
        {
            if (globalFlags.Contains(fl)) return true;
            if (DarkUrgeFlagRegex.IsMatch(fl)) return isDarkUrge;
            var m = OriginFlagRegex.Match(fl);
            if (m.Success)
            {
                string og = OriginGuidByPrefix[m.Groups[1].Value];
                string sfx = m.Groups[2].Success ? m.Groups[2].Value.ToUpperInvariant() : "";
                return sfx switch
                {
                    "COMPANION" => campTonight.Contains(og) && !avatars.Contains(og),
                    "AVATAR" => avatars.Contains(og) && !deadSet.Contains(og),
                    "PARTY" => partySet.Contains(og) && !deadSet.Contains(og),
                    "CAMP" => inCampSet.Contains(og) && !partySet.Contains(og) && !deadSet.Contains(og),
                    _ => campTonight.Contains(og),
                };
            }
            return false;
        }

        var candById = new Dictionary<string, (string NightId, int Priority)>(StringComparer.Ordinal);
        foreach (var r in GetDbRows(dbs, "DB_CampNight"))
        {
            if (r.Count < 2) continue;
            string nid = AsStr(r[0]);
            if (string.IsNullOrEmpty(nid) || nid.StartsWith("NULL_", StringComparison.Ordinal)) continue;
            int pri = AsInt(r[1]);
            if (r.Count >= 3)
            {
                string p2 = AsStr(r[2]);
                if (p2.Length > 0 && avatars.Contains(p2)) pri += 1000;
            }
            if (!candById.TryGetValue(nid, out var prev) || pri > prev.Priority)
                candById[nid] = (nid, pri);
        }

        var doneNightCanonicalKeys = new HashSet<string>(StringComparer.Ordinal);
        foreach (string dn in doneNights)
        {
            string stripped = StripOsirisUuid(dn);
            if (stripped.Length > 0) doneNightCanonicalKeys.Add(stripped);
            doneNightCanonicalKeys.Add(ResolveCampNightMeta(dn, nightMetaByKey).Key);
        }

        var readyPool = new List<(string NightId, int Priority)>();
        foreach (var entry in candById.Values)
        {
            string nid = entry.NightId;
            if (doneNights.Contains(nid) || doneNightCanonicalKeys.Contains(StripOsirisUuid(nid))) continue;
            if (campAnyDefined.Contains(nid) && !string.IsNullOrEmpty(activeCamp) && !campValid.Contains(nid)) continue;

            if (cancelledByMap.TryGetValue(nid, out var cbList) &&
                cbList.Any(cf => globalFlags.Contains(cf) || doneNights.Contains(cf) || doneNightCanonicalKeys.Contains(StripOsirisUuid(cf))))
                continue;

            if (reqsByNight.TryGetValue(nid, out var reqRows))
            {
                bool anyRowOk = reqRows.Any(flist => flist.All(EvalCampFlag));
                if (!anyRowOk) continue;
            }

            bool hasFixedNonCrd = cfmSet.Contains(nid) || ivbSet.Contains(nid) || scoSet.Contains(nid) ||
                                  cachedSleepExclSet.Contains(nid) ||
                                  mCfmSet.Contains(nid) || mIvbSet.Contains(nid) || avDreamSet.Contains(nid);
            if (soloDreamMap.TryGetValue(nid, out var sdAv))
            {
                if (!(avatars.Contains(sdAv) && campTonight.Contains(sdAv))) continue;
            }
            else if (!hasFixedNonCrd)
            {
                bool spkOk = false;
                if (crdByNight.TryGetValue(nid, out var cl))
                    foreach (var s in cl) if (!string.IsNullOrEmpty(s) && campTonight.Contains(s)) { spkOk = true; break; }
                if (!spkOk && romSpkByNight.TryGetValue(nid, out var rl))
                    foreach (var s in rl) if (!string.IsNullOrEmpty(s) && campTonight.Contains(s)) { spkOk = true; break; }
                if (!spkOk && sleepIndivByNight.TryGetValue(nid, out var sl))
                    foreach (var s in sl) if (!string.IsNullOrEmpty(s) && campTonight.Contains(s)) { spkOk = true; break; }
                if (!spkOk) continue;
            }

            bool hasAppReq = appReqs.TryGetValue(nid, out var ar);
            bool hasCanStartReq = canStartReqs.TryGetValue(nid, out var cc);
            if (hasAppReq)
            {
                if (!campTonight.Contains(ar.C)) continue;
                int scVal = approvals.GetValueOrDefault(ar.C);
                if (scVal < ar.Min) continue;
            }
            if (datingReqs.TryGetValue(nid, out var dc))
            {
                if (!(datingMap.TryGetValue(dc, out var dav) && campTonight.Contains(dav) && campTonight.Contains(dc))) continue;
            }
            if (partnerReqs.TryGetValue(nid, out var pc))
            {
                if (!(partnerMap.TryGetValue(pc, out var pav) && campTonight.Contains(pav) && campTonight.Contains(pc))) continue;
            }
            if (hasCanStartReq)
            {
                if (datingMap.ContainsKey(cc!) || partnerMap.ContainsKey(cc!) || !campTonight.Contains(cc!) || avatars.Contains(cc!)) continue;
                bool AvatarCanStart(string av)
                {
                    if (!campTonight.Contains(av) || datingByAvatar.GetValueOrDefault(av) >= 2) return false;
                    if (partneredAvatars.TryGetValue(av, out var pset) && pset.Count > 0)
                    {
                        bool allowPoly = freeDatingSet.Contains(cc!) && pset.All(p => freeDatingSet.Contains(p));
                        if (!allowPoly) return false;
                    }
                    if (hasAppReq && ar.C == cc!)
                        return approvalByPair.GetValueOrDefault((cc!, av), int.MinValue) >= ar.Min;
                    return true;
                }
                bool anyAvailAv = avatars.Any(AvatarCanStart);
                if (!anyAvailAv) continue;
            }
            if (sameUserReqs.TryGetValue(nid, out var pair))
            {
                if (!(campTonight.Contains(pair.A) && campTonight.Contains(pair.B))) continue;
            }

            readyPool.Add(entry);
        }

        var remaining = readyPool
            .OrderByDescending(x => x.Priority)
            .ThenBy(x => x.NightId, StringComparer.Ordinal)
            .ToList();

        var queuedList = new List<(int RestIndex, string SlotLabel, int Priority, JObject Obj)>();
        var queuedByKey = new Dictionary<string, int>(StringComparer.Ordinal);
        int restNum = 0;
        var simCancelled = new HashSet<string>(StringComparer.Ordinal);
        var simPicked = new HashSet<string>(StringComparer.Ordinal);

        while (remaining.Count > 0 && restNum < 8)
        {
            restNum++;
            bool pickedAny = false;
            bool hasExcl = false;
            var resEvening = new HashSet<string>(StringComparer.Ordinal);
            var resSleep = new HashSet<string>(StringComparer.Ordinal);
            var resMorning = new HashSet<string>(StringComparer.Ordinal);
            var nextRemaining = new List<(string NightId, int Priority)>();

            foreach (var cand in remaining)
            {
                string nid = cand.NightId;
                if (simCancelled.Contains(nid)) continue;
                if (cancelledByMap.TryGetValue(nid, out var simCb) && simCb.Any(simPicked.Contains)) continue;

                bool isExcl = exclSet.Contains(nid);
                if (hasExcl || (isExcl && pickedAny))
                {
                    nextRemaining.Add(cand);
                    continue;
                }

                var needEvening = new List<string>();
                var needSleep = new List<string>();
                var needMorning = new List<string>();

                if (crdByNight.TryGetValue(nid, out var crdl))
                    foreach (var s in crdl) if (campTonight.Contains(s)) needEvening.Add(s);
                if (cfmSet.Contains(nid) || ivbSet.Contains(nid)) needEvening.Add("__CAMPFIRE__");

                if (romSpkByNight.TryGetValue(nid, out var roml))
                    foreach (var s in roml) if (campTonight.Contains(s)) needSleep.Add(s);
                if (sleepIndivByNight.TryGetValue(nid, out var indl))
                    foreach (var s in indl) if (campTonight.Contains(s)) needSleep.Add(s);
                if (soloDreamMap.TryGetValue(nid, out var sda)) needSleep.Add(sda);

                bool isSleepGlobalExcl = scoSet.Contains(nid) || avDreamSet.Contains(nid) || cachedSleepExclSet.Contains(nid);
                if (isSleepGlobalExcl) needSleep.Add("__SLEEP_GLOBAL__");
                if (mCfmSet.Contains(nid) || mIvbSet.Contains(nid)) needMorning.Add("__MORNING_GLOBAL__");

                bool conflict = needEvening.Any(resEvening.Contains);
                if (!conflict)
                {
                    if (isSleepGlobalExcl && resSleep.Count > 0) conflict = true;
                    else if (needSleep.Count > 0 && resSleep.Contains("__SLEEP_GLOBAL__")) conflict = true;
                    else conflict = needSleep.Any(resSleep.Contains);
                }
                if (!conflict) conflict = needMorning.Any(resMorning.Contains);

                if (conflict)
                {
                    nextRemaining.Add(cand);
                    continue;
                }

                pickedAny = true;
                simPicked.Add(nid);
                if (isExcl) hasExcl = true;
                foreach (var s in needEvening) resEvening.Add(s);
                foreach (var s in needSleep) resSleep.Add(s);
                foreach (var s in needMorning) resMorning.Add(s);
                if (cancelsMap.TryGetValue(nid, out var cnl))
                    foreach (var cn in cnl) simCancelled.Add(cn);

                string slotLabel = isExcl ? "独占夜"
                    : (needSleep.Count > 0 && needEvening.Count == 0) ? "入睡梦境"
                    : (needMorning.Count > 0 && needEvening.Count == 0) ? "清晨对话"
                    : (needSleep.Count > 0 && needEvening.Count > 0) ? "傍晚+入睡"
                    : "营地傍晚";

                var meta = ResolveCampNightMeta(nid, nightMetaByKey);
                queuedByKey[meta.Key] = restNum;
                queuedList.Add((restNum, slotLabel, cand.Priority, new JObject
                {
                    ["restIndex"] = restNum,
                    ["slotLabel"] = slotLabel,
                    ["exclusive"] = isExcl,
                    ["priority"] = cand.Priority,
                    ["nightId"] = nid,
                    ["key"] = meta.Key,
                    ["title"] = meta.Title,
                    ["act"] = meta.Act,
                    ["category"] = meta.Category,
                    ["companion"] = meta.Companion,
                    ["missable"] = meta.Missable,
                    ["window"] = meta.Window,
                }));
            }

            remaining = nextRemaining;
            if (!pickedAny) break;
        }

        int PhaseRank(string slotLabel) => slotLabel switch
        {
            "营地傍晚" => 1,
            "独占夜" => 1,
            "傍晚+入睡" => 2,
            "入睡梦境" => 3,
            "清晨对话" => 4,
            _ => 9,
        };

        if (levelId.StartsWith("EPI", StringComparison.Ordinal))
        {
            queuedList.Clear();
            queuedByKey.Clear();
        }

        var queuedNightsArr = new JArray(
            queuedList
                .OrderBy(q => q.RestIndex)
                .ThenBy(q => PhaseRank(q.SlotLabel))
                .ThenByDescending(q => q.Priority)
                .Select(q => q.Obj));

        int estimatedRestsNeeded = queuedList.Count > 0 ? queuedList.Max(q => q.RestIndex) : 0;

        var milestonesArr = new JArray();
        bool biteATriggered = doneByKey.ContainsKey("NIGHT_AstarionHungerA") || queuedByKey.ContainsKey("NIGHT_AstarionHungerA");
        bool biteCTriggered = doneByKey.ContainsKey("NIGHT_AstarionHungerC_Bite") || queuedByKey.ContainsKey("NIGHT_AstarionHungerC_Bite");
        foreach (var cn in nightMetaOrder)
        {
            if (cn.Category == "durge" && !isDarkUrge) continue;
            string st = "upcoming";
            int restInfo = 0;
            if (doneByKey.TryGetValue(cn.Key, out int dk))
            {
                st = "completed";
                restInfo = dk;
            }
            else if (queuedByKey.TryGetValue(cn.Key, out int qk))
            {
                st = "queued";
                restInfo = qk;
            }
            else if (cn.Act < Math.Floor(currentAct))
            {
                st = "missed_window";
            }
            else if (!string.IsNullOrEmpty(cn.Companion) && compIsDeadById.TryGetValue(cn.Companion, out bool dead) && dead)
            {
                st = "blocked_dead";
            }

            if (cn.Key == "NIGHT_AstarionHungerA" && biteCTriggered && st != "completed" && st != "queued") continue;
            if (cn.Key == "NIGHT_AstarionHungerC_Bite" && biteATriggered && st != "completed" && st != "queued") continue;
            if (cn.Key == "NIGHT_AstarionHungerC_SneakOff" && (biteATriggered || biteCTriggered) && st != "completed" && st != "queued") continue;
            if (st != "completed" && st != "queued" &&
                cancelledByKeyMap.TryGetValue(cn.Key, out var cbNights) &&
                cbNights.Any(cf => doneNights.Contains(cf) || doneByKey.ContainsKey(StripOsirisUuid(cf)) || globalFlags.Contains(cf))) continue;

            milestonesArr.Add(new JObject
            {
                ["key"] = cn.Key,
                ["title"] = cn.Title,
                ["act"] = cn.Act,
                ["category"] = cn.Category,
                ["companion"] = cn.Companion,
                ["missable"] = cn.Missable,
                ["priority"] = cn.Priority,
                ["window"] = cn.Window,
                ["status"] = st,
                ["restNum"] = restInfo,
            });
        }

        var strippedStoryFlags = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var fk in globalFlags)
        {
            string sf = StripOsirisUuid(fk);
            if (!string.IsNullOrEmpty(sf)) strippedStoryFlags.Add(sf);
        }

        return new JObject
        {
            ["available"] = true,
            ["reason"] = "",
            ["longRestCount"] = maxRest,
            ["estimatedRestsNeeded"] = estimatedRestsNeeded,
            ["activeCamp"] = activeCamp,
            ["activeCampName"] = activeCampName,
            ["currentAct"] = currentAct,
            ["isDarkUrge"] = isDarkUrge,
            ["doubleDatingCapped"] = doubleDatingCapped,
            ["datingCount"] = datingCount,
            ["partneredCount"] = partneredCount,
            ["companions"] = companionsArr,
            ["queuedNights"] = queuedNightsArr,
            ["completedNights"] = completedNightsArr,
            ["milestones"] = milestonesArr,
            ["storyFlags"] = new JArray(strippedStoryFlags),
        };
    }
}
