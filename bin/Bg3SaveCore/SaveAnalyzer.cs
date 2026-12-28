using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;
using LSLib.LS;
using LSLib.LS.Story;
using Newtonsoft.Json.Linq;
using Node = LSLib.LS.Node;

namespace Bg3SaveCore;

public sealed record SaveRefData(JObject GameDict, JObject GuideChecklist, JObject StoryRomance);

public sealed record SaveAnalysisOutput(
    JObject Parsed,
    byte[]? ThumbWebp,
    string? ThumbName,
    long GlobalsBytes = 0,
    long StoryBytes = 0);

public static class SaveAnalyzer
{
    private static readonly NodeSerializationSettings Lsn = new();

    private static readonly Regex SummonOriginRegex = new(
        @"^(QUEST_|SUMMON_|CAMP_Scratch|TUT_Devourer)",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    private static readonly Regex ElixirFallbackRegex = new(
        @"^(ALCH_ELIXIR_|ELIXIR_|POTION_OF_STRENGTH_)",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    private static readonly Regex AidRegex = new(
        @"^AID(_\d+)?$",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    private static readonly Regex NotableStatsRegex = new(
        @"^(MAG_|UNI_|ORI_|DEN_|GOB_|PLA_|FOR_|UND_|CRE_|SHA_|WYR_|LOW_|SCL_|TWN_|HAV_|MOO_|ACT1_|QUEST_|HAG_)",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    private static readonly Regex JunkStatsRegex = new(
        @"^(OBJ_|CONS_|FOOD_|ALCH_|LOOT_|ARM_Camp_|ARM_Underwear_)",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    private static readonly HashSet<string> CoreModules = new(StringComparer.Ordinal)
    {
        "GustavX", "HonourX", "Honour", "Gustav", "GustavDev", "Shared", "SharedDev",
        "DiceSet_01", "DiceSet_02", "DiceSet_03", "DiceSet_04", "DiceSet_05", "DiceSet_06",
        "PhotoMode"
    };

    private const ulong DeadBitMask = 0x0800000000000000UL;
    private const string BrokenTadpoleJarTpl = "1c725b47-184b-4906-a891-c67a7dbc57c2";

    private static readonly HashSet<string> NotableRarities = new(StringComparer.Ordinal)
    {
        "Uncommon", "Rare", "VeryRare", "Legendary"
    };

    private static string AttrStr(Node n, string key) =>
        n.Attributes.TryGetValue(key, out var a) ? a.AsString(Lsn) ?? "" : "";

    private static double[]? ReadVec3(Node n, string key = "Translate")
    {
        if (!n.Attributes.TryGetValue(key, out var a) || a.Value == null) return null;
        if (a.Value is float[] fa && fa.Length >= 3)
            return [fa[0], fa[1], fa[2]];
        if (a.Value is double[] da && da.Length >= 3)
            return [da[0], da[1], da[2]];
        string s = a.AsString(Lsn) ?? "";
        var parts = s.Trim().Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length >= 3 &&
            double.TryParse(parts[0], NumberStyles.Float, CultureInfo.InvariantCulture, out double x) &&
            double.TryParse(parts[1], NumberStyles.Float, CultureInfo.InvariantCulture, out double y) &&
            double.TryParse(parts[2], NumberStyles.Float, CultureInfo.InvariantCulture, out double z))
        {
            return [x, y, z];
        }
        return null;
    }

    private static double Dist3(double[] a, double[] b)
    {
        double dx = a[0] - b[0];
        double dy = a[1] - b[1];
        double dz = a[2] - b[2];
        return Math.Sqrt(dx * dx + dy * dy + dz * dz);
    }

    private sealed class RawChar
    {
        public string Tpl = "";
        public string EntityGuid = "";
        public double[] Pos = [0, 0, 0];
        public string Lvl = "";
        public ulong Flags;
        public bool HasFlags;
        public List<string> Statuses = [];
    }

    private sealed class RawItem
    {
        public string Stats = "";
        public string Tpl = "";
        public string Type = "";
        public string Lvl = "";
        public double[]? Pos;
        public int Amount = 1;
    }

    private sealed class Anchor
    {
        public string Label = "";
        public string LabelEn = "";
        public string Kind = "";
        public double[] Pos = [0, 0, 0];
        public string Tpl = "";
        public string EntityGuid = "";
        public string Lvl = "";
    }

    public static SaveAnalysisOutput Analyze(
        Stream lsvStream,
        SaveRefData refs,
        string fileName,
        string folderName,
        string lsvPath,
        string cacheKey,
        DateTime? fallbackLocalTime = null,
        bool skipStory = false,
        Action<string, long, long>? onStage = null)
    {
        onStage?.Invoke("unpack", 0, 0);
        bool extractedWebp = false;
        var wanted = StreamLspkReader.ReadSelected(lsvStream, name =>
        {
            if (name.Equals("SaveInfo.json", StringComparison.OrdinalIgnoreCase) ||
                name.Equals("meta.lsf", StringComparison.OrdinalIgnoreCase) ||
                name.Equals("Globals.lsf", StringComparison.OrdinalIgnoreCase) ||
                (!skipStory && name.Equals("StorySave.bin", StringComparison.OrdinalIgnoreCase)))
                return true;
            if (name.EndsWith(".WebP", StringComparison.OrdinalIgnoreCase) && !extractedWebp)
            {
                extractedWebp = true;
                return true;
            }
            return false;
        });

        long globalsEntryBytes = 0;
        long storyEntryBytes = 0;
        foreach (var ent in wanted.Entries)
        {
            long sz = ent.UncompressedSize > 0 ? ent.UncompressedSize : ent.SizeOnDisk;
            if (ent.Name.Equals("Globals.lsf", StringComparison.OrdinalIgnoreCase)) globalsEntryBytes = sz;
            else if (ent.Name.Equals("StorySave.bin", StringComparison.OrdinalIgnoreCase)) storyEntryBytes = sz;
        }
        if (globalsEntryBytes == 0 && wanted.Files.TryGetValue("Globals.lsf", out var gbInit)) globalsEntryBytes = gbInit.Length;
        if (storyEntryBytes == 0 && wanted.Files.TryGetValue("StorySave.bin", out var sbInit)) storyEntryBytes = sbInit.Length;

        if (!wanted.Files.TryGetValue("SaveInfo.json", out byte[]? saveInfoBytes))
            throw new InvalidDataException("存档缺少 SaveInfo.json，无法解析基础队伍信息。");

        var saveInfo = JObject.Parse(Encoding.UTF8.GetString(saveInfoBytes).TrimStart('\uFEFF'));
        var degradedSections = new JArray();

        // 2. Read meta.lsf (isolated so corrupted metadata degrades gracefully instead of aborting save load)
        var metaAttrs = new Dictionary<string, string>(StringComparer.Ordinal);
        var mods = new JArray();
        if (wanted.Files.TryGetValue("meta.lsf", out byte[]? metaBytes))
        {
            try
            {
                using var mms = new MemoryStream(metaBytes, writable: false);
                using var lr = new LSFReader(mms);
                Resource metaRes = lr.Read();
                if (metaRes.Regions.TryGetValue("MetaData", out var metaRegion) &&
                    metaRegion.Children.TryGetValue("MetaData", out var metaNodes) &&
                    metaNodes.Count > 0)
                {
                    Node metaNode = metaNodes[0];
                    foreach (var kv in metaNode.Attributes)
                        metaAttrs[kv.Key] = kv.Value.AsString(Lsn) ?? "";

                    void CollectMods(Node node)
                    {
                        if (node.Name == "ModuleShortDesc")
                        {
                            string mName = AttrStr(node, "Name");
                            if (!string.IsNullOrEmpty(mName) && !CoreModules.Contains(mName))
                            {
                                mods.Add(new JObject
                                {
                                    ["name"] = mName,
                                    ["folder"] = AttrStr(node, "Folder"),
                                    ["uuid"] = AttrStr(node, "UUID"),
                                    ["version64"] = AttrStr(node, "Version64"),
                                    ["md5"] = AttrStr(node, "MD5"),
                                });
                            }
                        }
                        foreach (var cl in node.Children.Values)
                            foreach (var ch in cl)
                                CollectMods(ch);
                    }
                    CollectMods(metaNode);
                }
            }
            catch (Exception ex)
            {
                degradedSections.Add(new JObject
                {
                    ["section"] = "meta",
                    ["reason"] = ex.Message,
                });
            }
        }

        string saveTimeStr = (fallbackLocalTime ?? DateTime.Now).ToString("yyyy-MM-dd HH:mm:ss", CultureInfo.InvariantCulture);
        if (metaAttrs.TryGetValue("SaveTime", out string? stRaw) && long.TryParse(stRaw, out long stEpoch) && stEpoch is > 0 and <= 253402128000L)
        {
            var epoch = DateTimeOffset.FromUnixTimeSeconds(stEpoch).ToLocalTime();
            saveTimeStr = epoch.ToString("yyyy-MM-dd HH:mm:ss", CultureInfo.InvariantCulture);
        }
        int playSec = metaAttrs.TryGetValue("TimeStamp", out string? tsRaw) && int.TryParse(tsRaw, out int tsVal) ? Math.Max(0, tsVal) : 0;
        int hrs = playSec / 3600;
        int mins = (playSec % 3600) / 60;
        string playStr = $"{hrs}时{mins:D2}分";
        string playStrEn = $"{hrs}h {mins:D2}m";

        // 3. Parse Globals.lsf directly via LSLib Resource (no XML round-trip!)
        onStage?.Invoke("globals", globalsEntryBytes, storyEntryBytes);
        var rawChars = new List<RawChar>();
        var rawItems = new List<RawItem>();
        var waypoints = new List<string>();
        var wpByGuid = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        var questCategories = new Dictionary<string, string>(StringComparer.Ordinal);
        var questsList = new List<JObject>();
        NewAgeData? newAgeData = null;

        var questsDict = refs.GameDict["quests"] as JObject;
        var itemsByStatsDict = refs.GameDict["itemsByStats"] as JObject;
        var itemsByTplDict = refs.GameDict["itemsByTpl"] as JObject;
        var charsByTplDict = refs.GameDict["charsByTpl"] as JObject;

        if (wanted.Files.TryGetValue("Globals.lsf", out byte[]? globalsBytes))
        {
            try
            {
                using var gms = new MemoryStream(globalsBytes, writable: false);
                using var glr = new LSFReader(gms);
                Resource gRes = glr.Read();

            // Characters
            if (gRes.Regions.TryGetValue("Characters", out var chReg) &&
                chReg.Children.TryGetValue("CharacterFactory", out var cfList) && cfList.Count > 0)
            {
                var cf = cfList[0];
                var creators = cf.Children.TryGetValue("Creators", out var crs) && crs.Count > 0 && crs[0].Children.TryGetValue("Creator", out var crList)
                    ? crList : [];
                var chars = cf.Children.TryGetValue("Characters", out var chs) && chs.Count > 0 && chs[0].Children.TryGetValue("Character", out var cList)
                    ? cList : [];

                for (int i = 0; i < chars.Count; i++)
                {
                    Node cn = chars[i];
                    double[]? pos = ReadVec3(cn);
                    string tpl = AttrStr(cn, "CurrentTemplate");
                    if (pos == null || string.IsNullOrEmpty(tpl)) continue;

                    string entityGuid = i < creators.Count ? AttrStr(creators[i], "Entity") : "";
                    ulong flags = 0;
                    bool hasFlags = false;
                    if (cn.Attributes.TryGetValue("Flags", out var flAttr) && flAttr.Value != null)
                    {
                        try
                        {
                            flags = Convert.ToUInt64(flAttr.Value, CultureInfo.InvariantCulture);
                            hasFlags = true;
                        }
                        catch { }
                    }

                    var stSet = new HashSet<string>(StringComparer.Ordinal);
                    if (cn.Children.TryGetValue("StatusManager", out var smList))
                    {
                        foreach (var sm in smList)
                        {
                            if (sm.Children.TryGetValue("StatusMeta", out var metaSt))
                            {
                                foreach (var mNode in metaSt)
                                {
                                    string sid = AttrStr(mNode, "ID");
                                    if (!string.IsNullOrEmpty(sid)) stSet.Add(sid);
                                }
                            }
                        }
                    }

                    rawChars.Add(new RawChar
                    {
                        Tpl = tpl,
                        EntityGuid = entityGuid,
                        Pos = pos,
                        Lvl = AttrStr(cn, "Level"),
                        Flags = flags,
                        HasFlags = hasFlags,
                        Statuses = [.. stSet],
                    });
                }
            }

            // Items
            if (gRes.Regions.TryGetValue("Items", out var itReg) &&
                itReg.Children.TryGetValue("ItemFactory", out var ifList) && ifList.Count > 0 &&
                ifList[0].Children.TryGetValue("Items", out var itsList) && itsList.Count > 0 &&
                itsList[0].Children.TryGetValue("Item", out var items))
            {
                foreach (Node it in items)
                {
                    string iStats = AttrStr(it, "Stats");
                    string iTpl = AttrStr(it, "CurrentTemplate");
                    if (string.IsNullOrEmpty(iStats) && string.IsNullOrEmpty(iTpl)) continue;
                    int amt = 1;
                    if (it.Attributes.TryGetValue("Amount", out var amtAttr) && amtAttr.Value != null)
                    {
                        try { amt = Math.Max(1, Convert.ToInt32(amtAttr.Value, CultureInfo.InvariantCulture)); } catch { }
                    }
                    rawItems.Add(new RawItem
                    {
                        Stats = iStats,
                        Tpl = iTpl,
                        Type = AttrStr(it, "ItemType"),
                        Lvl = AttrStr(it, "Level"),
                        Pos = ReadVec3(it),
                        Amount = amt,
                    });
                }
            }

            // RegisteredWaypoints
            if (gRes.Regions.TryGetValue("RegisteredWaypoints", out var rwReg) &&
                rwReg.Children.TryGetValue("RegisteredWaypoints", out var rwsList) && rwsList.Count > 0 &&
                rwsList[0].Children.TryGetValue("RegisteredWaypoint", out var regWps))
            {
                foreach (var rw in regWps)
                {
                    string wName = AttrStr(rw, "WaypointName");
                    string wGuid = AttrStr(rw, "WaypointObject");
                    if (!string.IsNullOrEmpty(wGuid) && !string.IsNullOrEmpty(wName))
                        wpByGuid[wGuid] = wName;
                }
            }

            // AnubisFramework
            if (gRes.Regions.TryGetValue("AnubisFramework", out var anReg))
            {
                var wpTreeInit = new HashSet<int>();
                if (anReg.Children.TryGetValue("Tree", out var trees))
                {
                    for (int tIdx = 0; tIdx < trees.Count; tIdx++)
                    {
                        if (!trees[tIdx].Children.TryGetValue("State", out var states)) continue;
                        foreach (var st in states)
                        {
                            if (AttrStr(st, "Path") == "DefaultItem.nodes.Idle.WaypointShrine" &&
                                st.Attributes.TryGetValue("Initialized", out var initAttr) &&
                                string.Equals(initAttr.AsString(Lsn), "True", StringComparison.OrdinalIgnoreCase))
                            {
                                wpTreeInit.Add(tIdx);
                                break;
                            }
                        }
                    }
                }
                if (anReg.Children.TryGetValue("Component", out var comps))
                {
                    foreach (var comp in comps)
                    {
                        if (AttrStr(comp, "ConfigName") == "WaypointShrine")
                        {
                            int treeIdx = -1;
                            if (comp.Attributes.TryGetValue("TreeIndex", out var tiAttr) && tiAttr.Value != null)
                            {
                                try { treeIdx = Convert.ToInt32(tiAttr.Value, CultureInfo.InvariantCulture); } catch { }
                            }
                            string handle = AttrStr(comp, "Handle");
                            if (wpTreeInit.Contains(treeIdx) && wpByGuid.TryGetValue(handle, out string? wpName))
                                waypoints.Add(wpName);
                        }
                    }
                }
            }

            // Journal
            if (gRes.Regions.TryGetValue("Journal", out var jReg))
            {
                if (jReg.Children.TryGetValue("QuestCategories", out var qcs) && qcs.Count > 0 &&
                    qcs[0].Children.TryGetValue("QuestCategory", out var qcList))
                {
                    foreach (var qc in qcList)
                    {
                        string qid = AttrStr(qc, "QuestID");
                        string cid = AttrStr(qc, "CategoryID");
                        if (!string.IsNullOrEmpty(qid)) questCategories[qid] = cid;
                    }
                }

                if (jReg.Children.TryGetValue("Quests", out var qOuter) && qOuter.Count > 0 &&
                    qOuter[0].Children.TryGetValue("Quests", out var qInner) && qInner.Count > 0 &&
                    qInner[0].Children.TryGetValue("QuestsProgress", out var qps))
                {
                    foreach (var qp in qps)
                    {
                        string qid = AttrStr(qp, "MapKey");
                        if (string.IsNullOrEmpty(qid)) continue;
                        if (!qp.Children.TryGetValue("MapValue", out var mvs) || mvs.Count == 0 ||
                            !mvs[0].Children.TryGetValue("Quest", out var qNodes) || qNodes.Count == 0)
                            continue;

                        Node qNode = qNodes[0];
                        bool unlocked = string.Equals(AttrStr(qNode, "QuestUnlocked"), "True", StringComparison.OrdinalIgnoreCase);
                        bool disabled = string.Equals(AttrStr(qNode, "QuestDisabled"), "True", StringComparison.OrdinalIgnoreCase);
                        string objId = AttrStr(qNode, "ObjectiveID");
                        string stepId = AttrStr(qNode, "UnlockedByStepID");

                        var steps = new List<string>();
                        if (qNode.Children.TryGetValue("QuestUnlockedSteps", out var stNodes))
                        {
                            foreach (var stNode in stNodes)
                            {
                                string sv = AttrStr(stNode, "QuestUnlockedSteps");
                                if (!string.IsNullOrEmpty(sv)) steps.Add(sv);
                            }
                        }

                        string cat = questCategories.GetValueOrDefault(qid, "");
                        var qMeta = questsDict?[qid] as JObject;
                        string qTitle = qMeta?["title"]?.Value<string>() is string qt && qt.Length > 0 ? qt : qid;
                        string qTitleEn = qMeta?["titleEn"]?.Value<string>() is string qte && qte.Length > 0 ? qte : qid;
                        var qStepsObj = qMeta?["steps"] as JObject;

                        var stepDetails = new JArray();
                        foreach (string sKey in steps)
                        {
                            var sm = qStepsObj?[sKey] as JObject;
                            stepDetails.Add(new JObject
                            {
                                ["id"] = sKey,
                                ["desc"] = sm?["desc"]?.Value<string>() ?? "",
                                ["descEn"] = sm?["descEn"]?.Value<string>() ?? "",
                            });
                        }

                        string curDesc = "";
                        string curDescEn = "";
                        if (!string.IsNullOrEmpty(stepId) && qStepsObj?[stepId] is JObject curSm)
                        {
                            curDesc = curSm["desc"]?.Value<string>() ?? "";
                            curDescEn = curSm["descEn"]?.Value<string>() ?? "";
                        }

                        string status = cat == "CompletedQuests" ? "completed"
                            : disabled ? "disabled"
                            : unlocked ? "active"
                            : "hidden";

                        questsList.Add(new JObject
                        {
                            ["id"] = qid,
                            ["title"] = qTitle,
                            ["titleEn"] = qTitleEn,
                            ["category"] = cat,
                            ["protoCat"] = qMeta?["cat"]?.Value<string>() ?? "",
                            ["status"] = status,
                            ["unlocked"] = unlocked,
                            ["disabled"] = disabled,
                            ["objectiveId"] = objId,
                            ["currentStep"] = stepId,
                            ["currentDesc"] = curDesc,
                            ["currentDescEn"] = curDescEn,
                            ["steps"] = new JArray(steps),
                            ["stepDetails"] = stepDetails,
                        });
                    }
                }
            }

            // NewAge binary LSMF
            if (gRes.Regions.TryGetValue("NewAge", out var naReg) &&
                naReg.Attributes.TryGetValue("NewAge", out var naAttr) &&
                naAttr.Value is byte[] naBytes)
            {
                newAgeData = LsmfReader.Parse(naBytes);
            }
            }
            catch (Exception ex)
            {
                degradedSections.Add(new JObject
                {
                    ["section"] = "globals",
                    ["reason"] = ex.Message,
                });
            }
        }

        // 4. StorySave.bin -> StoryRomance summary
        Story? story = null;
        string? storyLoadError = null;
        if (skipStory)
        {
            degradedSections.Add(new JObject
            {
                ["section"] = "story",
                ["reason"] = "skipped_by_user",
            });
        }
        else if (wanted.Files.TryGetValue("StorySave.bin", out byte[]? storyBytes))
        {
            onStage?.Invoke("story", globalsEntryBytes, storyEntryBytes);
            try
            {
                using var sms = new MemoryStream(storyBytes, writable: false);
                story = new StoryReader().Read(sms);
            }
            catch (Exception ex)
            {
                storyLoadError = ex.Message;
            }
        }

        // 5. Active Party & Summons (with Co-op custom player name resolution!)
        onStage?.Invoke("evaluate", globalsEntryBytes, storyEntryBytes);
        string lvlId = saveInfo["Current Level"]?.Value<string>() ?? "";
        var partyList = new List<JObject>();
        var partySummons = new JArray();
        var partyAnchors = new List<Anchor>();
        var claimedPartyGuids = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        bool quasitSummoned = false;
        string leaderName = metaAttrs.GetValueOrDefault("LeaderName", "");

        static double SafeCoord(JToken? tok)
        {
            if (tok == null || tok.Type == JTokenType.Null) return 0;
            if (tok.Type is JTokenType.Float or JTokenType.Integer)
            {
                double dv = tok.Value<double>();
                return double.IsFinite(dv) ? dv : 0;
            }
            return double.TryParse(tok.Value<string>(), NumberStyles.Float, CultureInfo.InvariantCulture, out double v) && double.IsFinite(v) ? v : 0;
        }

        var saveChars = saveInfo["Active Party"]?["Characters"] as JArray ?? new JArray();
        int idx = 0;
        foreach (JObject ch in saveChars.OfType<JObject>())
        {
            string orig = ch["Origin"]?.Value<string>() ?? "";
            if (orig == "QUEST_FOR_QuasitSummon") quasitSummoned = true;

            var clsRaw = (ch["Classes"] as JArray ?? new JArray())
                .OfType<JObject>()
                .Where(c => !string.IsNullOrEmpty(c["Main"]?.Value<string>()))
                .ToList();

            bool isSummon = (orig == "QUEST_FOR_QuasitSummon") || clsRaw.Count == 0 || SummonOriginRegex.IsMatch(orig);
            var posArr = ch["Position"] as JArray;
            double[] pos = posArr != null && posArr.Count >= 3
                ? [SafeCoord(posArr[0]), SafeCoord(posArr[1]), SafeCoord(posArr[2])]
                : [0, 0, 0];

            // Match Globals.lsf Character early (prefer same Level to prevent cross-act coordinate collision)
            RawChar? matchedRc = null;
            double bestCharDist = 0.25;
            if (!string.IsNullOrEmpty(lvlId))
            {
                foreach (var rc in rawChars)
                {
                    if (!string.Equals(rc.Lvl, lvlId, StringComparison.OrdinalIgnoreCase)) continue;
                    if (!isSummon && !string.IsNullOrEmpty(rc.EntityGuid) && claimedPartyGuids.Contains(rc.EntityGuid)) continue;
                    double d = Dist3(rc.Pos, pos);
                    if (d < bestCharDist) { bestCharDist = d; matchedRc = rc; }
                }
            }
            if (matchedRc == null)
            {
                bestCharDist = 0.25;
                foreach (var rc in rawChars)
                {
                    if (!isSummon && !string.IsNullOrEmpty(rc.EntityGuid) && claimedPartyGuids.Contains(rc.EntityGuid)) continue;
                    double d = Dist3(rc.Pos, pos);
                    if (d < bestCharDist) { bestCharDist = d; matchedRc = rc; }
                }
            }
            if (!isSummon && matchedRc != null && !string.IsNullOrEmpty(matchedRc.EntityGuid))
                claimedPartyGuids.Add(matchedRc.EntityGuid);

            if (isSummon)
            {
                string sName = Mappings.OriginZh.GetValueOrDefault(orig, orig);
                string sNameEn = Mappings.OriginEn.GetValueOrDefault(orig, orig);
                partySummons.Add(new JObject
                {
                    ["origin"] = orig,
                    ["name"] = sName,
                    ["nameEn"] = sNameEn,
                    ["level"] = ch["Level"]?.Value<int>() ?? 1,
                    ["pos"] = new JArray(pos[0], pos[1], pos[2]),
                });
                partyAnchors.Add(new Anchor
                {
                    Label = sName,
                    LabelEn = sNameEn,
                    Kind = "party_summon",
                    Pos = pos,
                    Tpl = matchedRc?.Tpl.ToLowerInvariant() ?? "",
                    EntityGuid = matchedRc?.EntityGuid ?? "",
                    Lvl = matchedRc?.Lvl ?? lvlId,
                });
                continue;
            }

            string lsmfCustomName = "";
            if (matchedRc != null && !string.IsNullOrEmpty(matchedRc.EntityGuid) && newAgeData != null)
                newAgeData.DisplayNamesByEntityGuid.TryGetValue(matchedRc.EntityGuid, out lsmfCustomName!);
            if (string.IsNullOrEmpty(lsmfCustomName))
            {
                string saveCharName = (ch["Name"]?.Value<string>() ?? "").Trim();
                if (!string.IsNullOrEmpty(saveCharName) &&
                    !saveCharName.Equals("Generic", StringComparison.OrdinalIgnoreCase) &&
                    !saveCharName.Equals("Custom", StringComparison.OrdinalIgnoreCase))
                {
                    lsmfCustomName = saveCharName;
                }
            }

            string zhName;
            string enName;
            bool isHirelingTpl = orig == "Generic" && matchedRc != null &&
                                 Mappings.KnownCompTpls.ContainsKey(matchedRc.Tpl);
            bool isCustomOrigin = orig is "Custom" or "Generic" or "DarkUrge" || !Mappings.OriginZh.ContainsKey(orig);
            if (!string.IsNullOrEmpty(lsmfCustomName) && isCustomOrigin)
            {
                zhName = lsmfCustomName;
                enName = lsmfCustomName;
            }
            else if (isHirelingTpl && matchedRc != null && Mappings.KnownCompTpls.TryGetValue(matchedRc.Tpl, out string? hZh))
            {
                zhName = hZh;
                enName = Mappings.KnownCompEnTpls.GetValueOrDefault(matchedRc.Tpl, hZh);
            }
            else if (idx == 0 && !string.IsNullOrEmpty(leaderName) && (orig is "Custom" or "DarkUrge" || !Mappings.OriginZh.ContainsKey(orig)))
            {
                zhName = leaderName;
                enName = leaderName;
            }
            else
            {
                zhName = Mappings.OriginZh.GetValueOrDefault(orig, orig);
                enName = Mappings.OriginEn.GetValueOrDefault(orig, orig);
            }

            var clsList = new List<string>();
            var clsEnList = new List<string>();
            var baseClsList = new List<string>();
            foreach (var cl in clsRaw)
            {
                string mainC = cl["Main"]?.Value<string>() ?? "";
                string subC = cl["Sub"]?.Value<string>() ?? "";
                string mZh = Mappings.ClassZh.GetValueOrDefault(mainC, mainC);
                string mEn = Mappings.ClassEn.GetValueOrDefault(mainC, mainC);
                string sZh = !string.IsNullOrEmpty(subC) ? Mappings.ClassZh.GetValueOrDefault(subC, subC) : "";
                string sEn = !string.IsNullOrEmpty(subC) ? Mappings.ClassEn.GetValueOrDefault(subC, subC) : "";
                clsList.Add(!string.IsNullOrEmpty(sZh) ? $"{mZh}({sZh})" : mZh);
                clsEnList.Add(!string.IsNullOrEmpty(sEn) ? $"{mEn} ({sEn})" : mEn);
                if (!string.IsNullOrEmpty(mZh) && !baseClsList.Contains(mZh)) baseClsList.Add(mZh);
            }

            string subreg = ch["Subregion"]?.Value<string>() ?? "";
            string pmGuid = matchedRc?.EntityGuid ?? "";
            JObject? abilitiesObj = null;
            if (newAgeData != null && !string.IsNullOrEmpty(pmGuid) &&
                newAgeData.StatsByEntityGuid.TryGetValue(pmGuid, out int[]? stArr) && stArr.Length >= 7)
            {
                abilitiesObj = new JObject
                {
                    ["str"] = stArr[0],
                    ["dex"] = stArr[1],
                    ["con"] = stArr[2],
                    ["int"] = stArr[3],
                    ["wis"] = stArr[4],
                    ["cha"] = stArr[5],
                    ["profBonus"] = stArr[6],
                };
            }
            JObject? baseAbilitiesObj = null;
            if (newAgeData != null && !string.IsNullOrEmpty(pmGuid) &&
                newAgeData.BaseAbilitiesByEntityGuid.TryGetValue(pmGuid, out int[]? bArr) && bArr.Length >= 6)
            {
                baseAbilitiesObj = new JObject
                {
                    ["str"] = bArr[0],
                    ["dex"] = bArr[1],
                    ["con"] = bArr[2],
                    ["int"] = bArr[3],
                    ["wis"] = bArr[4],
                    ["cha"] = bArr[5],
                };
            }
            var saveFeatsArr = new JArray();
            if (newAgeData != null && !string.IsNullOrEmpty(pmGuid) &&
                newAgeData.ChosenFeatsByEntityGuid.TryGetValue(pmGuid, out var cfList) && cfList.Count > 0)
            {
                string[] abKeys = ["str", "dex", "con", "int", "wis", "cha"];
                foreach (var cf in cfList)
                {
                    var fm = Mappings.FeatGuidMap.TryGetValue(cf.FeatGuid, out var fMeta)
                        ? fMeta
                        : (Key: cf.FeatGuid, Zh: cf.FeatGuid, En: cf.FeatGuid);
                    var addsObj = new JObject();
                    for (int ai = 0; ai < 6 && ai < cf.AbilityAdds.Length; ai++)
                    {
                        if (cf.AbilityAdds[ai] > 0) addsObj[abKeys[ai]] = cf.AbilityAdds[ai];
                    }
                    saveFeatsArr.Add(new JObject
                    {
                        ["level"] = cf.Level,
                        ["featGuid"] = cf.FeatGuid,
                        ["key"] = fm.Key,
                        ["zh"] = fm.Zh,
                        ["en"] = fm.En,
                        ["adds"] = addsObj,
                    });
                }
            }
            var classSplitsArr = new JArray();
            if (newAgeData != null && !string.IsNullOrEmpty(pmGuid) &&
                newAgeData.ClassSplitsByEntityGuid.TryGetValue(pmGuid, out var csList) && csList.Count > 0)
            {
                foreach (var cs in csList)
                {
                    if (Mappings.ClassGuidMap.TryGetValue(cs.ClassGuid, out var cm))
                    {
                        classSplitsArr.Add(new JObject
                        {
                            ["key"] = cm.Key,
                            ["zh"] = cm.Zh,
                            ["en"] = cm.En,
                            ["level"] = cs.Level,
                            ["classGuid"] = cs.ClassGuid,
                        });
                    }
                    else
                    {
                        classSplitsArr.Add(new JObject
                        {
                            ["key"] = "",
                            ["zh"] = cs.ClassGuid,
                            ["en"] = cs.ClassGuid,
                            ["level"] = cs.Level,
                            ["classGuid"] = cs.ClassGuid,
                        });
                    }
                }
            }

            var pmObj = new JObject
            {
                ["index"] = idx,
                ["origin"] = orig,
                ["entityGuid"] = pmGuid,
                ["name"] = zhName,
                ["nameEn"] = enName,
                ["race"] = ch["Race"]?.Value<string>() ?? "",
                ["level"] = ch["Level"]?.Value<int>() ?? 1,
                ["xpLevel"] = ch["Experience Points (Current level)"]?.Value<int>() ?? 0,
                ["xpTotal"] = ch["Experience Points (Total)"]?.Value<int>() ?? 0,
                ["subregion"] = subreg,
                ["subregionZh"] = Mappings.SubregionZh.GetValueOrDefault(subreg, subreg),
                ["subregionEn"] = Mappings.SubregionEn.GetValueOrDefault(subreg, subreg),
                ["classes"] = string.Join(" / ", clsList),
                ["classesEn"] = string.Join(" / ", clsEnList),
                ["baseClasses"] = new JArray(baseClsList),
                ["classSplits"] = classSplitsArr,
                ["saveFeats"] = saveFeatsArr,
                ["pos"] = new JArray(pos[0], pos[1], pos[2]),
            };
            if (abilitiesObj != null) pmObj["abilities"] = abilitiesObj;
            if (baseAbilitiesObj != null) pmObj["baseAbilities"] = baseAbilitiesObj;
            partyList.Add(pmObj);

            partyAnchors.Add(new Anchor
            {
                Label = zhName,
                LabelEn = enName,
                Kind = "party",
                Pos = pos,
                Tpl = matchedRc?.Tpl.ToLowerInvariant() ?? "",
                EntityGuid = matchedRc?.EntityGuid ?? "",
                Lvl = matchedRc?.Lvl ?? lvlId,
            });
            idx++;
        }

        // Disambiguate identical Co-op hero names (e.g. multiple "自定义主角" / "Custom Origin" or duplicate Tav names)
        var zhCounts = new Dictionary<string, int>(StringComparer.Ordinal);
        foreach (var pm in partyList)
        {
            string n = pm["name"]!.Value<string>()!;
            zhCounts[n] = zhCounts.GetValueOrDefault(n) + 1;
        }
        if (zhCounts.Values.Any(c => c > 1))
        {
            var seenZh = new Dictionary<string, int>(StringComparer.Ordinal);
            int heroIdx = 0;
            for (int pi = 0; pi < partyList.Count; pi++)
            {
                var pm = partyList[pi];
                string n = pm["name"]!.Value<string>()!;
                string ne = pm["nameEn"]!.Value<string>()!;
                if (zhCounts.GetValueOrDefault(n) > 1)
                {
                    int occ = seenZh.GetValueOrDefault(n) + 1;
                    seenZh[n] = occ;
                    string suffixedZh = $"{n} #{occ}";
                    string suffixedEn = $"{ne} #{occ}";
                    pm["name"] = suffixedZh;
                    pm["nameEn"] = suffixedEn;
                    // Update matching party Anchor
                    while (heroIdx < partyAnchors.Count && partyAnchors[heroIdx].Kind != "party") heroIdx++;
                    if (heroIdx < partyAnchors.Count)
                    {
                        partyAnchors[heroIdx].Label = suffixedZh;
                        partyAnchors[heroIdx].LabelEn = suffixedEn;
                        heroIdx++;
                    }
                }
                else
                {
                    while (heroIdx < partyAnchors.Count && partyAnchors[heroIdx].Kind != "party") heroIdx++;
                    if (heroIdx < partyAnchors.Count) heroIdx++;
                }
            }
        }

        // 6. Camp Chests & Camp Companions
        bool IsNonChestWorldContainer(RawItem it)
        {
            if (string.IsNullOrEmpty(it.Tpl) || itemsByTplDict?[it.Tpl] is not JObject tm) return false;
            string tZh = tm["zh"]?.Value<string>() ?? "";
            string tEn = tm["en"]?.Value<string>() ?? "";
            if (string.IsNullOrEmpty(tZh) && string.IsNullOrEmpty(tEn)) return false;
            return !tZh.Contains('箱') && !tEn.Contains("Chest", StringComparison.OrdinalIgnoreCase);
        }
        var campChests = rawItems
            .Where(it => it.Stats == "OBJ_ImmutableContainer" && it.Pos != null && !IsNonChestWorldContainer(it))
            .ToList();
        if (!string.IsNullOrEmpty(lvlId))
        {
            var sameLevelChests = campChests
                .Where(cc => string.Equals(cc.Lvl, lvlId, StringComparison.OrdinalIgnoreCase))
                .ToList();
            if (sameLevelChests.Count > 0) campChests = sameLevelChests;
        }
        var anchors = new List<Anchor>(partyAnchors);
        bool multiChest = campChests.Count > 1;
        int ccIdx = 1;
        foreach (var cc in campChests)
        {
            anchors.Add(new Anchor
            {
                Label = multiChest ? $"营地旅人箱 #{ccIdx}" : "营地旅人箱",
                LabelEn = multiChest ? $"Traveller's Chest #{ccIdx} (Camp)" : "Traveller's Chest (Camp)",
                Kind = "camp_chest",
                Pos = cc.Pos!,
                Tpl = "",
                Lvl = cc.Lvl,
            });
            ccIdx++;
        }

        var campCompanionRecords = new List<(RawChar Rc, string Label, string LabelEn)>();
        foreach (var rc in rawChars)
        {
            if (rc.Lvl == "SYS_Hirelings") continue;
            if (!string.IsNullOrEmpty(rc.EntityGuid) && claimedPartyGuids.Contains(rc.EntityGuid)) continue;
            bool rcIsDead = (rc.HasFlags && (rc.Flags & DeadBitMask) != 0) ||
                            rc.Statuses.Any(s => s is "DEAD" or "DEAD_TECHNICAL");
            if (rcIsDead) continue;
            if (partyAnchors.Any(pa =>
                (string.IsNullOrEmpty(pa.Lvl) || string.IsNullOrEmpty(rc.Lvl) || string.Equals(pa.Lvl, rc.Lvl, StringComparison.OrdinalIgnoreCase)) &&
                Dist3(rc.Pos, pa.Pos) < 0.2)) continue;
            bool nearCamp = campChests.Any(cc =>
                (string.IsNullOrEmpty(cc.Lvl) || string.IsNullOrEmpty(rc.Lvl) || string.Equals(rc.Lvl, cc.Lvl, StringComparison.OrdinalIgnoreCase)) &&
                Dist3(rc.Pos, cc.Pos!) < 90.0);
            if (!nearCamp) continue;

            if (Mappings.KnownCompTpls.TryGetValue(rc.Tpl, out string? kcZh))
            {
                string lblEn = Mappings.KnownCompEnTpls.GetValueOrDefault(rc.Tpl, kcZh);
                anchors.Add(new Anchor
                {
                    Label = kcZh,
                    LabelEn = lblEn,
                    Kind = "camp_companion",
                    Pos = rc.Pos,
                    Tpl = rc.Tpl.ToLowerInvariant(),
                    EntityGuid = rc.EntityGuid,
                    Lvl = rc.Lvl,
                });
                campCompanionRecords.Add((rc, kcZh, lblEn));
            }
        }

        bool hasEquippedDetection = newAgeData != null && newAgeData.HasWieldingComponent;

        // 7. Attribute items to Party / Camp vs World
        var specialStatsSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var specialTplSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var specialNameByTpl = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        if (refs.GuideChecklist["specialItems"] is JArray spItemsCfg)
        {
            foreach (JObject sp in spItemsCfg.OfType<JObject>())
            {
                string spName = sp["name"]?.Value<string>() ?? "";
                if (sp["detectStats"] is JArray spSt)
                {
                    foreach (var s in spSt)
                    {
                        string sv = s.Value<string>() ?? "";
                        if (!string.IsNullOrEmpty(sv)) specialStatsSet.Add(sv);
                    }
                }
                if (sp["detectTpl"] is JArray spTp)
                {
                    foreach (var t in spTp)
                    {
                        string tv = t.Value<string>() ?? "";
                        if (!string.IsNullOrEmpty(tv))
                        {
                            specialTplSet.Add(tv);
                            if (!string.IsNullOrEmpty(spName) && !specialNameByTpl.ContainsKey(tv))
                                specialNameByTpl[tv] = spName;
                        }
                    }
                }
            }
        }

        var ownedItems = new JArray();
        var ownedByStats = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);
        var worldByStats = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);
        int infernalIronOwned = 0;
        int mithralOreOwned = 0;
        int quasitScrollOwned = 0;

        foreach (var it in rawItems)
        {
            bool isSpecialItem = (!string.IsNullOrEmpty(it.Stats) && specialStatsSet.Contains(it.Stats)) ||
                                 (!string.IsNullOrEmpty(it.Tpl) && specialTplSet.Contains(it.Tpl));
            if (string.IsNullOrEmpty(it.Stats) && !isSpecialItem) continue;
            string ownerLabel = "";
            string ownerLabelEn = "";
            string ownerKind = "world";
            string ownerTpl = "";
            string ownerEntityGuid = "";

            if (it.Pos != null)
            {
                double bestDist = 0.25;
                foreach (var anc in anchors)
                {
                    if (!string.IsNullOrEmpty(it.Lvl) && !string.IsNullOrEmpty(anc.Lvl) &&
                        !string.Equals(it.Lvl, anc.Lvl, StringComparison.OrdinalIgnoreCase)) continue;
                    double d = Dist3(it.Pos, anc.Pos);
                    if (d < bestDist)
                    {
                        bestDist = d;
                        ownerLabel = anc.Label;
                        ownerLabelEn = !string.IsNullOrEmpty(anc.LabelEn) ? anc.LabelEn : anc.Label;
                        ownerKind = anc.Kind;
                        ownerTpl = anc.Tpl;
                        ownerEntityGuid = anc.EntityGuid;
                    }
                }
            }

            string lookupStats = it.Stats;
            var sMeta = !string.IsNullOrEmpty(lookupStats) ? itemsByStatsDict?[lookupStats] as JObject : null;
            if (sMeta == null && it.Stats is "WYR_MonkAmulet_Amulet_AfterCombat" or "WYR_MonkAmulet_Amulet_NoGhost")
            {
                lookupStats = "UND_MonkAmulet_Amulet";
                sMeta = itemsByStatsDict?[lookupStats] as JObject;
            }
            var tMeta = !string.IsNullOrEmpty(it.Tpl) ? itemsByTplDict?[it.Tpl] as JObject : null;
            string fallbackSpecialName = !string.IsNullOrEmpty(it.Tpl) && specialNameByTpl.TryGetValue(it.Tpl, out string? spNm) ? spNm : it.Stats;
            string zhName = sMeta?["zh"]?.Value<string>() is string sz && sz.Length > 0 ? sz
                : tMeta?["zh"]?.Value<string>() is string tz && tz.Length > 0 ? tz : fallbackSpecialName;
            string enName = sMeta?["en"]?.Value<string>() is string se && se.Length > 0 ? se
                : tMeta?["en"]?.Value<string>() is string te && te.Length > 0 ? te : fallbackSpecialName;
            string rarity = sMeta?["rarity"]?.Value<string>() ?? "";

            if (ownerKind != "world")
            {
                if (!string.IsNullOrEmpty(it.Stats))
                {
                    if (!ownedByStats.TryGetValue(it.Stats, out var ol)) { ol = []; ownedByStats[it.Stats] = ol; }
                    ol.Add(ownerLabel);
                }

                if (it.Stats is "WYR_MonkAmulet_Amulet_AfterCombat" or "WYR_MonkAmulet_Amulet_NoGhost")
                {
                    if (!ownedByStats.TryGetValue("UND_MonkAmulet_Amulet", out var al)) { al = []; ownedByStats["UND_MonkAmulet_Amulet"] = al; }
                    al.Add(ownerLabel);
                }

                int amt = it.Amount > 0 ? it.Amount : 1;
                if (it.Stats is "OBJ_InfernalPlate" or "OBJ_InfernalPlate_C") infernalIronOwned += amt;
                else if (it.Stats == "UNI_PUZ_MithralOre") mithralOreOwned += amt;
                else if (it.Stats == "OBJ_Scroll_SummonQuasit") quasitScrollOwned += amt;

                bool isEq = false;
                string eqSlot = "", eqSlotEn = "", eqKey = "";
                int eqOrder = 99;
                if (newAgeData != null && !string.IsNullOrEmpty(it.Tpl))
                {
                    string iTplLow = it.Tpl.ToLowerInvariant();
                    Queue<EquipSlotMeta>? slotQ = null;
                    if (!string.IsNullOrEmpty(ownerEntityGuid))
                        newAgeData.EquippedByEntityAndItem.TryGetValue($"{ownerEntityGuid}|{iTplLow}", out slotQ);
                    else if (!string.IsNullOrEmpty(ownerTpl))
                        newAgeData.EquippedByOwnerAndItem.TryGetValue($"{ownerTpl}|{iTplLow}", out slotQ);

                    if (slotQ != null && slotQ.Count > 0)
                    {
                        var sm = slotQ.Dequeue();
                        isEq = true;
                        eqSlot = sm.Zh;
                        eqSlotEn = sm.En;
                        eqKey = sm.Key;
                        eqOrder = sm.Order;
                    }
                }

                bool inCatalog = itemsByStatsDict != null && !string.IsNullOrEmpty(lookupStats) &&
                                 (itemsByStatsDict.ContainsKey(it.Stats) || itemsByStatsDict.ContainsKey(lookupStats));
                bool isCustomModItem = !inCatalog && tMeta == null && !string.IsNullOrEmpty(it.Stats) &&
                                       !JunkStatsRegex.IsMatch(it.Stats) &&
                                       !it.Stats.StartsWith("BOOK_", StringComparison.OrdinalIgnoreCase) &&
                                       !it.Stats.StartsWith("KEY_", StringComparison.OrdinalIgnoreCase);
                bool isNotable = (it.Type == "Unique") || NotableRarities.Contains(rarity) || isCustomModItem ||
                                 (!string.IsNullOrEmpty(it.Stats) && NotableStatsRegex.IsMatch(it.Stats));
                bool keepEquippedGear = isEq && eqOrder < 16 &&
                    !it.Stats.StartsWith("ARM_Camp_", StringComparison.OrdinalIgnoreCase) &&
                    !it.Stats.StartsWith("ARM_Underwear_", StringComparison.OrdinalIgnoreCase);

                if (keepEquippedGear || isSpecialItem || (isNotable && !JunkStatsRegex.IsMatch(it.Stats)))
                {
                    string containerKind = isEq ? "equipped"
                        : ownerKind == "camp_chest" ? "camp_chest"
                        : ownerKind == "camp_companion" ? "camp_companion"
                        : "bag";

                    var itemObj = new JObject
                    {
                        ["stats"] = lookupStats,
                        ["zh"] = zhName,
                        ["en"] = enName,
                        ["rarity"] = rarity,
                        ["owner"] = ownerLabel,
                        ["ownerEn"] = ownerLabelEn,
                        ["ownerKind"] = ownerKind,
                        ["ownerGuid"] = ownerEntityGuid,
                        ["tpl"] = it.Tpl.ToLowerInvariant(),
                        ["inCatalog"] = inCatalog,
                        ["equipped"] = isEq,
                        ["equipSlot"] = eqSlot,
                        ["equipSlotEn"] = eqSlotEn,
                        ["equipSlotKey"] = eqKey,
                        ["equipOrder"] = eqOrder,
                        ["container"] = containerKind,
                    };
                    if (isCustomModItem) itemObj["isModItem"] = true;
                    ownedItems.Add(itemObj);
                }
            }
            else if (!string.IsNullOrEmpty(it.Stats))
            {
                if (!worldByStats.TryGetValue(it.Stats, out var wl)) { wl = []; worldByStats[it.Stats] = wl; }
                wl.Add(!string.IsNullOrEmpty(it.Lvl) ? it.Lvl : "WLD/未拾取");
            }
        }

        // 8. Evaluate StoryRomance & Guide Checklists
        var qMap = new Dictionary<string, JObject>(StringComparer.Ordinal);
        foreach (var q in questsList)
        {
            string qid = q["id"]?.Value<string>() ?? "";
            if (!string.IsNullOrEmpty(qid)) qMap[qid] = q;
        }

        var storyRomanceSummary = StoryRomanceEvaluator.BuildSummary(story, refs.StoryRomance, lvlId, storyLoadError, skipStory);
        var storyFlagsSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        if (storyRomanceSummary["storyFlags"] is JArray sfArr)
        {
            foreach (var sf in sfArr)
            {
                string? s = sf.Value<string>();
                if (!string.IsNullOrEmpty(s)) storyFlagsSet.Add(s);
            }
        }

        // PermaBonuses
        var evalPerma = new List<(string Id, string Name, bool Acquired, List<string> Evidence, JObject Obj)>();
        var permaById = new Dictionary<string, (string Id, string Name, bool Acquired, List<string> Evidence, JObject Obj)>(StringComparer.Ordinal);
        var rawPermaById = new Dictionary<string, JObject>(StringComparer.Ordinal);

        if (refs.GuideChecklist["permaBonuses"] is JArray pbArr)
        {
            foreach (JObject pb in pbArr.OfType<JObject>())
            {
                string pbId = pb["id"]?.Value<string>() ?? "";
                rawPermaById[pbId] = pb;
                bool acquired = false;
                var evidence = new List<string>();

                if (pb["detectQuest"] is JObject dqCfg)
                {
                    string qid = dqCfg["questId"]?.Value<string>() ?? "";
                    if (!string.IsNullOrEmpty(qid) && qMap.TryGetValue(qid, out var dq))
                    {
                        var reqSteps = (dqCfg["steps"] as JArray)?.Select(x => x.Value<string>() ?? "").Where(x => x.Length > 0).ToList() ?? [];
                        var dqSteps = (dq["steps"] as JArray)?.Select(x => x.Value<string>() ?? "").ToHashSet(StringComparer.Ordinal) ?? [];
                        if (reqSteps.Count > 0)
                        {
                            foreach (string st in reqSteps)
                            {
                                if (dqSteps.Contains(st)) { acquired = true; evidence.Add($"任务节点:{st}"); }
                            }
                        }
                        else if (pbId == "thay_book")
                        {
                            bool bookLostOrDestroyed = dqSteps.Contains("UseTome_Destroyed") ||
                                dqSteps.Contains("UseTome_TharchiateDestroyed") ||
                                dqSteps.Contains("UseTome_LostTome");
                            if (!bookLostOrDestroyed && dqSteps.Contains("LearnedSpell"))
                            {
                                acquired = true;
                                evidence.Add("任务节点:LearnedSpell");
                            }
                        }
                        else if (dq["status"]?.Value<string>() == "completed" || (dq["unlocked"]?.Value<bool>() ?? false))
                        {
                            acquired = true; evidence.Add($"任务:{qid}");
                        }
                    }
                }

                if (pb["detectStats"] is JArray dsArr)
                {
                    foreach (var dsTok in dsArr)
                    {
                        string ds = dsTok.Value<string>() ?? "";
                        if (!string.IsNullOrEmpty(ds) && ownedByStats.TryGetValue(ds, out var owners))
                        {
                            if (pbId != "thay_book") acquired = true;
                            evidence.Add($"持有:{string.Join(",", owners)}");
                        }
                    }
                }

                var evUnique = evidence.Distinct(StringComparer.Ordinal).ToList();
                var obj = new JObject
                {
                    ["id"] = pbId,
                    ["act"] = pb["act"]?.DeepClone() ?? "",
                    ["name"] = pb["name"]?.DeepClone() ?? "",
                    ["target"] = pb["target"]?.DeepClone() ?? "",
                    ["detail"] = pb["detail"]?.DeepClone() ?? "",
                    ["warning"] = pb["warning"]?.DeepClone() ?? "",
                    ["acquired"] = acquired,
                    ["evidence"] = new JArray(evUnique),
                };
                var item = (pbId, pb["name"]?.Value<string>() ?? "", acquired, evUnique, obj);
                evalPerma.Add(item);
                permaById[pbId] = item;
            }
        }

        // Milestones
        var evalMilestones = new JArray();
        if (refs.GuideChecklist["milestones"] is JArray msArr)
        {
            foreach (JObject ms in msArr.OfType<JObject>())
            {
                string state = "pending";
                var evidence = new List<string>();
                string qid = ms["questId"]?.Value<string>() ?? "";
                if (!string.IsNullOrEmpty(qid) && qMap.TryGetValue(qid, out var mq))
                {
                    bool hitDone = false;
                    string compCat = ms["completeOnCategory"]?.Value<string>() ?? "";
                    if (!string.IsNullOrEmpty(compCat) && mq["category"]?.Value<string>() == compCat) hitDone = true;
                    var mqSteps = (mq["steps"] as JArray)?.Select(x => x.Value<string>() ?? "").ToHashSet(StringComparer.Ordinal) ?? [];
                    if (ms["doneSteps"] is JArray doneStepsArr)
                    {
                        foreach (var dsTok in doneStepsArr)
                        {
                            string ds = dsTok.Value<string>() ?? "";
                            if (!string.IsNullOrEmpty(ds) && mqSteps.Contains(ds)) { hitDone = true; evidence.Add(ds); }
                        }
                    }
                    if (hitDone)
                    {
                        state = "completed";
                        if (evidence.Count == 0) evidence.Add($"任务已完成 ({mq["title"]?.Value<string>()})");
                    }
                    else if (!(ms["ignoreGenericActive"]?.Value<bool>() ?? false))
                    {
                        state = "active";
                        evidence.Add($"进行中 ({mq["currentStep"]?.Value<string>()})");
                    }
                }

                if (ms["okFlags"] is JArray okFlagsArr)
                {
                    foreach (var ofTok in okFlagsArr)
                    {
                        string of = ofTok.Value<string>() ?? "";
                        if (!string.IsNullOrEmpty(of) && storyFlagsSet.Contains(of))
                        {
                            state = "completed";
                            evidence.Add($"Flag:{of}");
                        }
                    }
                }

                if (ms["extraQuests"] is JArray eqArr)
                {
                    foreach (JObject eq in eqArr.OfType<JObject>())
                    {
                        string eqid = eq["questId"]?.Value<string>() ?? "";
                        if (!string.IsNullOrEmpty(eqid) && qMap.TryGetValue(eqid, out var emq))
                        {
                            var eqSteps = (eq["doneSteps"] as JArray)?.Select(x => x.Value<string>() ?? "").Where(x => x.Length > 0).ToList() ?? [];
                            if (eqSteps.Count > 0)
                            {
                                var emqSteps = (emq["steps"] as JArray)?.Select(x => x.Value<string>() ?? "").ToHashSet(StringComparer.Ordinal) ?? [];
                                foreach (string eds in eqSteps)
                                {
                                    if (emqSteps.Contains(eds)) { state = "completed"; evidence.Add($"{eqid}:{eds}"); }
                                }
                            }
                            else if (string.Equals(emq["status"]?.Value<string>(), "completed", StringComparison.OrdinalIgnoreCase))
                            {
                                state = "completed"; evidence.Add($"任务:{eqid}");
                            }
                        }
                    }
                }

                if (ms["itemStats"] is JArray itemStatsArr && itemStatsArr.Count > 0)
                {
                    var hits = new List<string>();
                    foreach (var isTok in itemStatsArr)
                    {
                        string st = isTok.Value<string>() ?? "";
                        if (!string.IsNullOrEmpty(st) && ownedByStats.TryGetValue(st, out var owners) && owners.Count > 0)
                        {
                            string sZh = itemsByStatsDict?[st]?["zh"]?.Value<string>() ?? st;
                            hits.Add($"{sZh} ({owners[0]})");
                        }
                    }
                    if (hits.Count > 0)
                    {
                        if (hits.Count >= itemStatsArr.Count) state = "completed";
                        else if (state == "pending") state = "active";
                        evidence.AddRange(hits);
                    }
                }

                if (state == "completed")
                {
                    evidence.RemoveAll(e => e.StartsWith("进行中 (", StringComparison.Ordinal));
                }

                evalMilestones.Add(new JObject
                {
                    ["id"] = ms["id"]?.DeepClone() ?? "",
                    ["act"] = ms["act"]?.DeepClone() ?? "",
                    ["name"] = ms["name"]?.DeepClone() ?? "",
                    ["where"] = ms["where"]?.DeepClone() ?? "",
                    ["reward"] = ms["reward"]?.DeepClone() ?? "",
                    ["warn"] = ms["warn"]?.DeepClone() ?? "",
                    ["state"] = state,
                    ["evidence"] = new JArray(evidence),
                });
            }
        }

        // Builds
        var evalBuilds = new JArray();
        if (refs.GuideChecklist["builds"] is JArray buildsArr)
        {
            foreach (JObject b in buildsArr.OfType<JObject>())
            {
                var actResults = new JObject();
                int totalItems = 0, ownedCount = 0, coreTotal = 0, coreOwned = 0;
                if (b["acts"] is JObject actsObj)
                {
                    foreach (var prop in actsObj.Properties())
                    {
                        var arr = new JArray();
                        foreach (JObject gi in (prop.Value as JArray ?? new JArray()).OfType<JObject>())
                        {
                            totalItems++;
                            bool isCore = gi["core"]?.Value<bool>() ?? false;
                            if (isCore) coreTotal++;

                            bool isOwned = false;
                            var owners = new List<string>();
                            var matchedNames = new List<string>();
                            foreach (var stTok in gi["stats"] as JArray ?? new JArray())
                            {
                                string stId = stTok.Value<string>() ?? "";
                                if (!string.IsNullOrEmpty(stId) && ownedByStats.TryGetValue(stId, out var ow))
                                {
                                    isOwned = true;
                                    string sZh = itemsByStatsDict?[stId]?["zh"]?.Value<string>() ?? stId;
                                    owners.AddRange(ow);
                                    matchedNames.Add(sZh);
                                }
                            }
                            if (isOwned)
                            {
                                ownedCount++;
                                if (isCore) coreOwned++;
                            }

                            arr.Add(new JObject
                            {
                                ["slot"] = gi["slot"]?.DeepClone() ?? "",
                                ["name"] = gi["name"]?.DeepClone() ?? "",
                                ["where"] = gi["where"]?.DeepClone() ?? "",
                                ["next"] = gi["next"]?.DeepClone() ?? "",
                                ["core"] = isCore,
                                ["stats"] = gi["stats"]?.DeepClone() ?? new JArray(),
                                ["owned"] = isOwned,
                                ["owners"] = new JArray(owners.Distinct(StringComparer.Ordinal)),
                                ["matchedNames"] = new JArray(matchedNames.Distinct(StringComparer.Ordinal)),
                            });
                        }
                        actResults[prop.Name] = arr;
                    }
                }
                evalBuilds.Add(new JObject
                {
                    ["id"] = b["id"]?.DeepClone() ?? "",
                    ["name"] = b["name"]?.DeepClone() ?? "",
                    ["role"] = b["role"]?.DeepClone() ?? "",
                    ["progression"] = b["progression"]?.DeepClone() ?? "",
                    ["statsPre"] = b["statsPre"]?.DeepClone() ?? "",
                    ["statsPost"] = b["statsPost"]?.DeepClone() ?? "",
                    ["tips"] = b["tips"]?.DeepClone() ?? new JArray(),
                    ["acts"] = actResults,
                    ["summary"] = new JObject
                    {
                        ["total"] = totalItems,
                        ["owned"] = ownedCount,
                        ["coreTotal"] = coreTotal,
                        ["coreOwned"] = coreOwned,
                    },
                });
            }
        }

        // Party Inspection
        var missingLongstrider = new List<string>();
        var missingAid = new List<string>();
        var missingElixir = new List<string>();
        var partyRawStatuses = new List<HashSet<string>>(partyList.Count);

        bool isShadowheartEnemyOfShar = storyFlagsSet.Any(f =>
            f.Contains("EnemyOfShar", StringComparison.OrdinalIgnoreCase) &&
            !f.Contains("NotEnemyOfShar", StringComparison.OrdinalIgnoreCase));

        foreach (var pm in partyList)
        {
            var posArr = (JArray)pm["pos"]!;
            double[] pPos = [posArr[0]!.Value<double>(), posArr[1]!.Value<double>(), posArr[2]!.Value<double>()];
            string pmGuid = pm["entityGuid"]?.Value<string>() ?? "";
            RawChar? matchedChar = !string.IsNullOrEmpty(pmGuid)
                ? rawChars.FirstOrDefault(rc => string.Equals(rc.EntityGuid, pmGuid, StringComparison.OrdinalIgnoreCase))
                : null;
            if (matchedChar == null)
            {
                double bestD = 0.45;
                foreach (var rc in rawChars)
                {
                    double d = Dist3(pPos, rc.Pos);
                    if (d < bestD) { bestD = d; matchedChar = rc; }
                }
            }

            var stList = matchedChar?.Statuses ?? [];
            var stSet = new HashSet<string>(stList, StringComparer.Ordinal);
            partyRawStatuses.Add(stSet);

            string elixirName = "", elixirNameEn = "";
            foreach (var (eid, ezh, een) in Mappings.Elixirs)
            {
                if (stSet.Contains(eid)) { elixirName = ezh; elixirNameEn = een; break; }
            }
            if (string.IsNullOrEmpty(elixirName))
            {
                string? elMatch = stList.FirstOrDefault(s => ElixirFallbackRegex.IsMatch(s) && !s.Contains("SYR_CAMPCASTING", StringComparison.Ordinal));
                if (!string.IsNullOrEmpty(elMatch)) { elixirName = elMatch; elixirNameEn = elMatch; }
            }

            bool hasLongstrider = stSet.Contains("LONGSTRIDER");
            bool hasAid = stList.Any(s => AidRegex.IsMatch(s));
            bool hasSeeInvis = stSet.Contains("SEE_INVISIBILITY") || stSet.Contains("ALCH_ELIXIR_SEE_INVISIBILITY");
            bool hasHexBind = stSet.Contains("HEXBLADE_BIND_TECHNICAL") || stSet.Contains("HEXBLADE_BIND");
            bool hasSpeakAnimals = stSet.Contains("PETPAL") || stSet.Contains("SPEAK_WITH_ANIMALS");
            bool hasHeroesFeast = stSet.Contains("HEROES_FEAST");
            bool hasDeathWard = stSet.Contains("DEATH_WARD");
            bool hasFreedom = stSet.Contains("FREEDOM_OF_MOVEMENT");
            bool hasWardingBond = stSet.Contains("WARDING_BOND");

            var permaHit = new List<string>();
            var permaHitEn = new List<string>();
            foreach (var (pid, pzh, pen) in Mappings.PermaStatuses)
            {
                if (stSet.Contains(pid)) { permaHit.Add(pzh); permaHitEn.Add(pen); }
            }

            pm["elixir"] = elixirName;
            pm["elixirEn"] = elixirNameEn;
            pm["campBuffs"] = new JObject
            {
                ["longstrider"] = hasLongstrider,
                ["aid"] = hasAid,
                ["seeInvis"] = hasSeeInvis,
                ["hexBind"] = hasHexBind,
                ["speakAnimals"] = hasSpeakAnimals,
                ["heroesFeast"] = hasHeroesFeast,
                ["deathWard"] = hasDeathWard,
                ["freedom"] = hasFreedom,
                ["wardingBond"] = hasWardingBond,
            };
            string hagHairStat = "";
            foreach (string statKey in new[] { "STR", "DEX", "CON", "INT", "WIS", "CHA" })
            {
                if (stSet.Contains("HAG_HAIR_" + statKey))
                {
                    hagHairStat = statKey.ToLowerInvariant();
                    break;
                }
            }
            string mirrorStat = "";
            bool hasMinorChaBoon = false;
            if (!string.IsNullOrEmpty(pmGuid) &&
                newAgeData?.ScriptPassivesByEntityGuid.TryGetValue(pmGuid, out var scriptPassives) == true)
            {
                foreach (var sp in scriptPassives)
                {
                    if (sp == "LOW_SharGrotto_Mirror_MinorCharismaBoon_Passive")
                    {
                        hasMinorChaBoon = true;
                        permaHit.Add("贵族记忆 (魅力+1)");
                        permaHitEn.Add("Patriar's Memory (+1 CHA)");
                    }
                    else if (sp.StartsWith("LOW_SharGrotto_Mirror_", StringComparison.Ordinal) && sp.EndsWith("Boon_Passive", StringComparison.Ordinal))
                    {
                        var (mKey, mZh, mEn) = sp switch
                        {
                            "LOW_SharGrotto_Mirror_StrengthBoon_Passive" => ("str", "力量+2", "+2 STR"),
                            "LOW_SharGrotto_Mirror_DexterityBoon_Passive" => ("dex", "敏捷+2", "+2 DEX"),
                            "LOW_SharGrotto_Mirror_ConstitutionBoon_Passive" => ("con", "体质+2", "+2 CON"),
                            "LOW_SharGrotto_Mirror_IntelligenceBoon_Passive" => ("int", "智力+2", "+2 INT"),
                            "LOW_SharGrotto_Mirror_WisdomBoon_Passive" => ("wis", "感知+2", "+2 WIS"),
                            "LOW_SharGrotto_Mirror_CharismaBoon_Passive" => ("cha", "魅力+2", "+2 CHA"),
                            _ => ("", "", ""),
                        };
                        if (!string.IsNullOrEmpty(mKey))
                        {
                            mirrorStat = mKey;
                            permaHit.Add($"失落之镜 ({mZh})");
                            permaHitEn.Add($"Mirror of Loss ({mEn})");
                        }
                    }
                }
            }
            bool hasBoooal = stSet.Contains("BOOOAL_BENEDICTION");
            bool isWhiteShadowheart = string.Equals(pm["origin"]?.Value<string>(), "Shadowheart", StringComparison.OrdinalIgnoreCase) &&
                                      isShadowheartEnemyOfShar;

            pm["hagHairStat"] = hagHairStat;
            pm["mirrorStat"] = mirrorStat;
            pm["hasMinorChaBoon"] = hasMinorChaBoon;
            pm["hasBoooal"] = hasBoooal;
            pm["isWhiteShadowheart"] = isWhiteShadowheart;
            pm["permaStatuses"] = new JArray(permaHit.Distinct(StringComparer.Ordinal));
            pm["permaStatusesEn"] = new JArray(permaHitEn.Distinct(StringComparer.Ordinal));
            pm["rawStatuses"] = new JArray(stList.Where(s => !s.StartsWith("OUT_OF_COMBAT", StringComparison.Ordinal)));

            string pName = pm["name"]!.Value<string>()!;
            if (!hasLongstrider) missingLongstrider.Add(pName);
            if (!hasAid) missingAid.Add(pName);
            if (string.IsNullOrEmpty(elixirName)) missingElixir.Add(pName);
        }

        for (int i = 0; i < evalPerma.Count; i++)
        {
            var ep = evalPerma[i];
            if (rawPermaById.TryGetValue(ep.Id, out var pb) && pb["detectStatuses"] is JArray dsArr)
            {
                var hitNames = new List<string>();
                var hitIndexes = new List<int>();
                bool hitThayAct3 = false;
                static bool StatusMatchesToken(IEnumerable<string> statuses, string ds)
                {
                    if (string.IsNullOrEmpty(ds)) return false;
                    if (ds.EndsWith("*", StringComparison.Ordinal))
                    {
                        string prefix = ds[..^1];
                        return statuses.Any(s => s.StartsWith(prefix, StringComparison.Ordinal));
                    }
                    return statuses.Contains(ds);
                }
                for (int pi = 0; pi < partyList.Count; pi++)
                {
                    foreach (var dsTok in dsArr)
                    {
                        string ds = dsTok.Value<string>() ?? "";
                        if (StatusMatchesToken(partyRawStatuses[pi], ds))
                        {
                            hitNames.Add(partyList[pi]["name"]!.Value<string>()!);
                            hitIndexes.Add(pi);
                            if (ds == "LOW_SORCEROUSSUNDRIES_THARCHIATEABILITY") hitThayAct3 = true;
                        }
                    }
                }
                foreach (var cc in campCompanionRecords)
                {
                    if (cc.Rc.Statuses.Count == 0) continue;
                    var ccSet = new HashSet<string>(cc.Rc.Statuses, StringComparer.Ordinal);
                    foreach (var dsTok in dsArr)
                    {
                        string ds = dsTok.Value<string>() ?? "";
                        if (StatusMatchesToken(ccSet, ds))
                        {
                            hitNames.Add(cc.Label);
                            if (ds == "LOW_SORCEROUSSUNDRIES_THARCHIATEABILITY") hitThayAct3 = true;
                        }
                    }
                }
                if (hitNames.Count > 0)
                {
                    var distinctNames = hitNames.Distinct(StringComparer.Ordinal).ToList();
                    var distinctIndexes = hitIndexes.Distinct().ToList();
                    var evNew = ep.Evidence.Concat(["全队增益:" + string.Join(",", distinctNames)])
                        .Distinct(StringComparer.Ordinal).ToList();
                    bool nextAcquired = ep.Id == "thay_book" ? (ep.Acquired || hitThayAct3) : true;
                    ep.Obj["acquired"] = nextAcquired;
                    ep.Obj["owners"] = new JArray(distinctNames);
                    ep.Obj["ownerIndexes"] = new JArray(distinctIndexes);
                    ep.Obj["evidence"] = new JArray(evNew);
                    var updated = (ep.Id, ep.Name, nextAcquired, evNew, ep.Obj);
                    evalPerma[i] = updated;
                    permaById[ep.Id] = updated;
                }
            }
            if (ep.Id == "mirror_of_loss")
            {
                var mirrorNames = new List<string>();
                var mirrorIndexes = new List<int>();
                var mirrorDetails = new List<string>();
                for (int pi = 0; pi < partyList.Count; pi++)
                {
                    string mSt = partyList[pi]["mirrorStat"]?.Value<string>() ?? "";
                    bool mMinor = partyList[pi]["hasMinorChaBoon"]?.Value<bool>() ?? false;
                    if (!string.IsNullOrEmpty(mSt) || mMinor)
                    {
                        string pNm = partyList[pi]["name"]!.Value<string>()!;
                        mirrorNames.Add(pNm);
                        mirrorIndexes.Add(pi);
                        var parts = new List<string>();
                        if (!string.IsNullOrEmpty(mSt)) parts.Add($"+2{mSt.ToUpperInvariant()}");
                        if (mMinor) parts.Add("+1CHA");
                        mirrorDetails.Add($"{pNm}({string.Join("/", parts)})");
                    }
                }
                if (newAgeData != null)
                {
                    foreach (var cc in campCompanionRecords)
                    {
                        if (string.IsNullOrEmpty(cc.Rc.EntityGuid) ||
                            !newAgeData.ScriptPassivesByEntityGuid.TryGetValue(cc.Rc.EntityGuid, out var ccPassives))
                            continue;
                        string mSt = "";
                        bool mMinor = false;
                        foreach (var sp in ccPassives)
                        {
                            if (sp == "LOW_SharGrotto_Mirror_MinorCharismaBoon_Passive") mMinor = true;
                            else
                            {
                                string mk = sp switch
                                {
                                    "LOW_SharGrotto_Mirror_StrengthBoon_Passive" => "str",
                                    "LOW_SharGrotto_Mirror_DexterityBoon_Passive" => "dex",
                                    "LOW_SharGrotto_Mirror_ConstitutionBoon_Passive" => "con",
                                    "LOW_SharGrotto_Mirror_IntelligenceBoon_Passive" => "int",
                                    "LOW_SharGrotto_Mirror_WisdomBoon_Passive" => "wis",
                                    "LOW_SharGrotto_Mirror_CharismaBoon_Passive" => "cha",
                                    _ => "",
                                };
                                if (!string.IsNullOrEmpty(mk)) mSt = mk;
                            }
                        }
                        if (!string.IsNullOrEmpty(mSt) || mMinor)
                        {
                            mirrorNames.Add(cc.Label);
                            var parts = new List<string>();
                            if (!string.IsNullOrEmpty(mSt)) parts.Add($"+2{mSt.ToUpperInvariant()}");
                            if (mMinor) parts.Add("+1CHA");
                            mirrorDetails.Add($"{cc.Label}({string.Join("/", parts)})");
                        }
                    }
                }
                if (mirrorNames.Count > 0)
                {
                    var evNew = evalPerma[i].Evidence.Concat(["失落之镜:" + string.Join(",", mirrorDetails)])
                        .Distinct(StringComparer.Ordinal).ToList();
                    evalPerma[i].Obj["acquired"] = true;
                    evalPerma[i].Obj["owners"] = new JArray(mirrorNames.Distinct(StringComparer.Ordinal));
                    evalPerma[i].Obj["ownerIndexes"] = new JArray(mirrorIndexes.Distinct());
                    evalPerma[i].Obj["evidence"] = new JArray(evNew);
                    var updated = (evalPerma[i].Id, evalPerma[i].Name, true, evNew, evalPerma[i].Obj);
                    evalPerma[i] = updated;
                    permaById[ep.Id] = updated;
                }
            }
        }

        var campCompanions = anchors.Where(a => a.Kind == "camp_companion")
            .Select(a => Regex.Replace(a.Label, @"\s*\(营地\)$", ""))
            .Distinct(StringComparer.Ordinal).ToList();
        var campCompanionsEn = anchors.Where(a => a.Kind == "camp_companion")
            .Select(a => Regex.Replace(a.LabelEn, @"\s*\(Camp\)$", ""))
            .Distinct(StringComparer.Ordinal).ToList();

        // Tadpole jars (exclude broken empty jar template)
        var tadpolePartyOwners = new List<string>();
        int tadpolePartyTotal = 0, tadpoleCampCount = 0, tadpoleWorldCount = 0;
        var tadpoleWorldPositions = new JArray();
        foreach (var it in rawItems)
        {
            if (it.Stats != "OBJ_TadpolePowerJar") continue;
            if (it.Tpl.Equals(BrokenTadpoleJarTpl, StringComparison.OrdinalIgnoreCase)) continue;
            int amt = it.Amount > 0 ? it.Amount : 1;
            string ownerLbl = "", ownerK = "world";
            if (it.Pos != null)
            {
                double bd = 0.25;
                foreach (var anc in anchors)
                {
                    if (!string.IsNullOrEmpty(it.Lvl) && !string.IsNullOrEmpty(anc.Lvl) &&
                        !string.Equals(it.Lvl, anc.Lvl, StringComparison.OrdinalIgnoreCase)) continue;
                    double d = Dist3(it.Pos, anc.Pos);
                    if (d < bd) { bd = d; ownerLbl = anc.Label; ownerK = anc.Kind; }
                }
            }
            if (ownerK is "party" or "camp_companion")
            {
                tadpolePartyOwners.Add(ownerLbl);
                tadpolePartyTotal += amt;
            }
            else if (ownerK == "camp_chest")
            {
                tadpoleCampCount += amt;
            }
            else
            {
                tadpoleWorldCount += amt;
                if (it.Pos != null)
                {
                    tadpoleWorldPositions.Add(new JObject
                    {
                        ["x"] = Math.Round(it.Pos[0], 1, MidpointRounding.AwayFromZero),
                        ["y"] = Math.Round(it.Pos[2], 1, MidpointRounding.AwayFromZero),
                        ["lvl"] = it.Lvl,
                        ["amount"] = amt,
                    });
                }
            }
        }
        qMap.TryGetValue("GLO_UnleashPowers", out var tadpoleQuest);

        // Monitor 15 Tieflings (BG3_Quest24)
        var charByTpl = new Dictionary<string, RawChar>(StringComparer.OrdinalIgnoreCase);
        foreach (var rc in rawChars)
        {
            if (string.IsNullOrEmpty(rc.Tpl)) continue;
            string tKey = rc.Tpl.ToLowerInvariant();
            bool isDeadEntry = (rc.HasFlags && (rc.Flags & DeadBitMask) != 0) ||
                rc.Statuses.Any(s => s is "DEAD" or "DEAD_TECHNICAL");
            if (!charByTpl.TryGetValue(tKey, out var existing))
            {
                charByTpl[tKey] = rc;
            }
            else
            {
                bool existingDead = (existing.HasFlags && (existing.Flags & DeadBitMask) != 0) ||
                    existing.Statuses.Any(s => s is "DEAD" or "DEAD_TECHNICAL");
                if (existingDead && !isDeadEntry)
                    charByTpl[tKey] = rc;
            }
        }

        string? HasQuestStep(string[] qids, string[] steps)
        {
            foreach (string qid in qids)
            {
                if (!qMap.TryGetValue(qid, out var qObj)) continue;
                var stAll = new HashSet<string>(StringComparer.Ordinal);
                foreach (var x in qObj["steps"] as JArray ?? new JArray())
                    if (x.Value<string>() is string xs) stAll.Add(xs);
                foreach (var x in qObj["stepIds"] as JArray ?? new JArray())
                    if (x.Value<string>() is string xs) stAll.Add(xs);
                if (qObj["currentStep"]?.Value<string>() is string cs && cs.Length > 0) stAll.Add(cs);
                foreach (string s in steps)
                    if (stAll.Contains(s)) return $"{qid}:{s}";
            }
            return null;
        }

        var tfRows = new JArray();
        int tfAlive = 0, tfKnocked = 0, tfDead = 0, tfUnspawned = 0;
        foreach (var tf in Mappings.Quest24Tieflings)
        {
            charByTpl.TryGetValue(tf.Tpl, out var rc);
            bool deadFlag = false, deadStatus = false, knockedOut = false;
            string? questHit = tf.FailQids.Length > 0 ? HasQuestStep(tf.FailQids, tf.FailSteps) : null;
            string npcLvl = "", npcLvlZh = "", npcLvlEn = "";
            if (rc != null)
            {
                npcLvl = rc.Lvl;
                npcLvlZh = !string.IsNullOrEmpty(npcLvl) ? Mappings.LevelZh.GetValueOrDefault(npcLvl, npcLvl) : "";
                npcLvlEn = !string.IsNullOrEmpty(npcLvl) ? Mappings.LevelEn.GetValueOrDefault(npcLvl, npcLvl) : "";
                deadFlag = rc.HasFlags && (rc.Flags & DeadBitMask) != 0;
                foreach (string stId in rc.Statuses)
                {
                    if (stId is "DEAD" or "DEAD_TECHNICAL") deadStatus = true;
                    if (stId is "FORCE_KNOCKED_OUT_TEMPORARILY" or "FORCE_KNOCKED_OUT_PERMANENTLY" or "KNOCKED_OUT") knockedOut = true;
                }
            }

            string st, stLabel, stLabelEn, ev, evEn;
            if (deadFlag || deadStatus || !string.IsNullOrEmpty(questHit))
            {
                st = "dead"; stLabel = "已阵亡"; stLabelEn = "Deceased";
                var pZh = new List<string>();
                var pEn = new List<string>();
                if (deadFlag) { pZh.Add("角色已标记死亡"); pEn.Add("Dead bit flagged on save character"); }
                if (deadStatus) { pZh.Add("角色处于死亡状态"); pEn.Add("Character has DEAD status"); }
                if (!string.IsNullOrEmpty(questHit)) { pZh.Add($"任务状态已记录阵亡({questHit})"); pEn.Add($"Quest step recorded death ({questHit})"); }
                ev = string.Join(" + ", pZh);
                evEn = string.Join(" + ", pEn);
                tfDead++;
            }
            else if (rc == null)
            {
                st = "unspawned"; stLabel = "未入场"; stLabelEn = "Not Yet Spawned";
                ev = "尚未进入对应地图（默认未阵亡）";
                evEn = "Area not visited yet (presumed alive)";
                tfUnspawned++;
            }
            else if (knockedOut)
            {
                st = "knocked_out"; stLabel = "已击晕(未死)"; stLabelEn = "Knocked Out (Alive)";
                ev = "非致命击晕状态，未阵亡";
                evEn = "Non-lethal Knocked Out status (counts as alive)";
                tfKnocked++;
            }
            else
            {
                st = "alive"; stLabel = "存活"; stLabelEn = "Alive";
                ev = "存档角色存活";
                evEn = "Character alive in save data";
                tfAlive++;
            }

            tfRows.Add(new JObject
            {
                ["key"] = tf.Key,
                ["zh"] = tf.Zh,
                ["en"] = tf.En,
                ["tpl"] = tf.Tpl,
                ["status"] = st,
                ["statusLabel"] = stLabel,
                ["statusLabelEn"] = stLabelEn,
                ["level"] = npcLvl,
                ["levelZh"] = npcLvlZh,
                ["levelEn"] = npcLvlEn,
                ["note"] = tf.Note,
                ["noteEn"] = tf.NoteEn,
                ["evidence"] = ev,
                ["evidenceEn"] = evEn,
            });
        }

        // Missable Gates
        int curStage = Mappings.StageByLevel.GetValueOrDefault(lvlId, 1);
        var evalGates = new JArray();
        if (refs.GuideChecklist["missableGates"] is JArray gatesArr)
        {
            foreach (JObject g in gatesArr.OfType<JObject>())
            {
                var gLevels = (g["levels"] as JArray)?.Select(x => x.Value<string>() ?? "").ToHashSet(StringComparer.Ordinal) ?? [];
                int stageOrder = g["stageOrder"]?.Value<int>() ?? 0;
                string gState = gLevels.Contains(lvlId) ? "active_gate" : (stageOrder > curStage ? "upcoming" : "passed");

                var itemChecks = new JArray();
                int missingCount = 0;
                foreach (var stTok in g["checkItems"] as JArray ?? new JArray())
                {
                    string stId = stTok.Value<string>() ?? "";
                    bool isOwned = !string.IsNullOrEmpty(stId) && ownedByStats.ContainsKey(stId);
                    if (!isOwned) missingCount++;
                    string sZh = itemsByStatsDict?[stId]?["zh"]?.Value<string>() ?? stId;
                    itemChecks.Add(new JObject
                    {
                        ["stats"] = stId,
                        ["zh"] = sZh,
                        ["owned"] = isOwned,
                        ["owners"] = isOwned ? new JArray(ownedByStats[stId].Distinct(StringComparer.Ordinal)) : new JArray(),
                    });
                }

                var permaChecks = new JArray();
                foreach (var pTok in g["checkPerma"] as JArray ?? new JArray())
                {
                    string permaId = pTok.Value<string>() ?? "";
                    if (permaById.TryGetValue(permaId, out var ep))
                    {
                        if (!ep.Acquired) missingCount++;
                        permaChecks.Add(new JObject { ["id"] = permaId, ["name"] = ep.Name, ["acquired"] = ep.Acquired });
                    }
                }

                evalGates.Add(new JObject
                {
                    ["id"] = g["id"]?.DeepClone() ?? "",
                    ["act"] = g["act"]?.DeepClone() ?? "",
                    ["stageOrder"] = stageOrder,
                    ["title"] = g["title"]?.DeepClone() ?? "",
                    ["severity"] = g["severity"]?.DeepClone() ?? "",
                    ["warning"] = g["warning"]?.DeepClone() ?? "",
                    ["state"] = gState,
                    ["missingCount"] = missingCount,
                    ["items"] = itemChecks,
                    ["perma"] = permaChecks,
                });
            }
        }

        var uniqueWaypoints = waypoints.Distinct(StringComparer.Ordinal).ToList();
        var waypointsZh = uniqueWaypoints.Select(w => Mappings.WaypointZh.GetValueOrDefault(w, w)).ToList();
        var waypointsEn = uniqueWaypoints.Select(w => Mappings.WaypointEn.GetValueOrDefault(w, w)).ToList();

        bool disabledSingleSave = string.Equals(metaAttrs.GetValueOrDefault("DisabledSingleSave", ""), "True", StringComparison.OrdinalIgnoreCase);
        string dishonorDiff = metaAttrs.GetValueOrDefault("DishonorDifficultySelection", "");
        bool hasDishonor = !string.IsNullOrEmpty(dishonorDiff) && dishonorDiff != "00000000-0000-0000-0000-000000000000";
        var diffArr = saveInfo["Difficulty"] as JArray ?? new JArray();
        bool isHonourRule = diffArr.Any(d => d.Value<string>() == "RulesetHonour");
        bool honourIntact = isHonourRule && !disabledSingleSave && !hasDishonor;

        var ownedOwnersMap = new JObject();
        foreach (var kv in ownedByStats)
            ownedOwnersMap[kv.Key] = new JArray(kv.Value.Distinct(StringComparer.Ordinal));

        var worldMapObj = new JObject();
        foreach (var kv in worldByStats)
            worldMapObj[kv.Key] = new JArray(kv.Value.Distinct(StringComparer.Ordinal));

        string saveName = saveInfo["Save Name"]?.Value<string>() is string sn && sn.Length > 0
            ? sn
            : Path.GetFileNameWithoutExtension(fileName);

        var parsed = new JObject
        {
            ["schemaVersion"] = 31,
            ["hasEquippedDetection"] = hasEquippedDetection,
            ["degradedSections"] = degradedSections,
            ["cacheKey"] = cacheKey,
            ["saveName"] = saveName,
            ["folderName"] = folderName,
            ["lsvPath"] = lsvPath,
            ["saveTime"] = saveTimeStr,
            ["playTime"] = playStr,
            ["playTimeEn"] = playStrEn,
            ["playSeconds"] = playSec,
            ["gameVersion"] = saveInfo["Game Version"]?.Value<string>() ?? "",
            ["level"] = lvlId,
            ["levelZh"] = Mappings.LevelZh.GetValueOrDefault(lvlId, lvlId),
            ["levelEn"] = Mappings.LevelEn.GetValueOrDefault(lvlId, lvlId),
            ["difficulty"] = diffArr.DeepClone(),
            ["isHonour"] = isHonourRule,
            ["disabledSingleSave"] = disabledSingleSave,
            ["dishonorDifficulty"] = dishonorDiff,
            ["honourIntact"] = honourIntact,
            ["modded"] = string.Equals(metaAttrs.GetValueOrDefault("Modded", ""), "True", StringComparison.OrdinalIgnoreCase),
            ["hasUnofficialMods"] = string.Equals(metaAttrs.GetValueOrDefault("HasUnofficialMods", ""), "True", StringComparison.OrdinalIgnoreCase),
            ["leaderName"] = leaderName,
            ["mods"] = mods,
            ["party"] = new JArray(partyList),
            ["partySummons"] = partySummons,
            ["campCompanions"] = new JArray(campCompanions),
            ["campCompanionsEn"] = new JArray(campCompanionsEn),
            ["partyInspection"] = new JObject
            {
                ["missingLongstrider"] = new JArray(missingLongstrider),
                ["missingAid"] = new JArray(missingAid),
                ["missingElixir"] = new JArray(missingElixir),
                ["tadpoleUnconsumedParty"] = tadpolePartyTotal,
                ["tadpolePartyOwners"] = new JArray(tadpolePartyOwners.Distinct(StringComparer.Ordinal)),
                ["tadpoleUnconsumedCamp"] = tadpoleCampCount,
                ["tadpoleWorldRemaining"] = tadpoleWorldCount,
                ["tadpoleWorldPositions"] = tadpoleWorldPositions,
                ["tadpoleAwakenedStep"] = tadpoleQuest?["currentStep"]?.Value<string>() ?? "",
            },
            ["waypoints"] = new JArray(uniqueWaypoints),
            ["waypointsZh"] = new JArray(waypointsZh),
            ["waypointsEn"] = new JArray(waypointsEn),
            ["waypointsTotal"] = Math.Max(wpByGuid.Count, 40),
            ["quests"] = new JArray(questsList),
            ["questStats"] = new JObject
            {
                ["total"] = questsList.Count,
                ["completed"] = questsList.Count(q => q["status"]?.Value<string>() == "completed"),
                ["active"] = questsList.Count(q => q["status"]?.Value<string>() == "active"),
            },
            ["ownedItems"] = ownedItems,
            ["ownedOwnersMap"] = ownedOwnersMap,
            ["worldMap"] = worldMapObj,
            ["keyMaterials"] = new JObject
            {
                ["infernalIronOwned"] = infernalIronOwned,
                ["mithralOreOwned"] = mithralOreOwned,
                ["quasitScrollOwned"] = quasitScrollOwned,
                ["quasitSummoned"] = quasitSummoned,
                ["quasitLearned"] = storyFlagsSet.Contains("GLO_Quasit_State_LearnedSpell"),
                ["quasitEverSummoned"] = quasitSummoned ||
                    storyFlagsSet.Contains("FOR_ThayanCellar_QuasitSummon_SummonedShovel") ||
                    storyFlagsSet.Contains("GLO_Quasit_State_SummonedFirstInCellar"),
                ["tadpolePartyOwned"] = tadpolePartyTotal,
                ["tadpoleCampOwned"] = tadpoleCampCount,
                ["tadpoleWorldRemaining"] = tadpoleWorldCount,
                ["tadpoleWorldPositions"] = tadpoleWorldPositions,
            },
            ["permaBonuses"] = new JArray(evalPerma.Select(x => x.Obj)),
            ["milestones"] = evalMilestones,
            ["missableGates"] = evalGates,
            ["tieflingMonitor"] = new JObject
            {
                ["total"] = 15,
                ["aliveCount"] = tfAlive,
                ["knockedOutCount"] = tfKnocked,
                ["deadCount"] = tfDead,
                ["unspawnedCount"] = tfUnspawned,
                ["rows"] = tfRows,
            },
            ["storyRomance"] = storyRomanceSummary,
            ["builds"] = evalBuilds,
            ["bossTips"] = refs.GuideChecklist["bossTips"]?.DeepClone() ?? new JArray(),
            ["fatalChoices"] = refs.GuideChecklist["fatalChoices"]?.DeepClone() ?? new JArray(),
        };

        var thumbEntry = wanted.Files.FirstOrDefault(kv => kv.Key.EndsWith(".WebP", StringComparison.OrdinalIgnoreCase));
        return new SaveAnalysisOutput(parsed, thumbEntry.Value, thumbEntry.Key, globalsEntryBytes, storyEntryBytes);
    }
}
