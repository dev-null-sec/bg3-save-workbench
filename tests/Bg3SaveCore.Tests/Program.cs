using System.Text;
using Bg3SaveCore;
using K4os.Compression.LZ4;
using LSLib.LS;
using Newtonsoft.Json.Linq;

int passed = 0;

void Assert(bool cond, string msg)
{
    if (!cond) throw new Exception($"Assertion failed: {msg}");
}

void Test(string name, Action fn)
{
    fn();
    passed++;
}

static string FindRepoRoot()
{
    var dir = new DirectoryInfo(AppContext.BaseDirectory);
    while (dir != null)
    {
        if (File.Exists(Path.Combine(dir.FullName, "version.json")) &&
            Directory.Exists(Path.Combine(dir.FullName, "data")))
        {
            return dir.FullName;
        }
        dir = dir.Parent;
    }
    if (File.Exists(Path.Combine(Directory.GetCurrentDirectory(), "version.json")))
        return Directory.GetCurrentDirectory();
    throw new DirectoryNotFoundException("Could not locate repository root.");
}

static void WriteGuidSwapped(byte[] buf, int offset, Guid g)
{
    byte[] raw = g.ToByteArray();
    Array.Copy(raw, 0, buf, offset, 8);
    for (int k = 8; k < 16; k += 2)
    {
        buf[offset + k] = raw[k + 1];
        buf[offset + k + 1] = raw[k];
    }
}

Test("StreamLspkReader parses synthetic LSPK v18 with uncompressed & LZ4 entries and rejects bad magic", () =>
{
    byte[] rawInfo = Encoding.UTF8.GetBytes("{\"Save Name\":\"UnitTest\"}");
    byte[] rawMeta = Encoding.UTF8.GetBytes("<save><version major=\"4\"/></save>");
    byte[] compMeta = new byte[LZ4Codec.MaximumOutputSize(rawMeta.Length)];
    int compMetaLen = LZ4Codec.Encode(rawMeta, 0, rawMeta.Length, compMeta, 0, compMeta.Length);
    Array.Resize(ref compMeta, compMetaLen);

    using var ms = new MemoryStream();
    using var bw = new BinaryWriter(ms, Encoding.UTF8, leaveOpen: true);

    // Reserve 40-byte v18 header
    bw.Write(new byte[40]);

    long infoOffset = ms.Position;
    bw.Write(rawInfo);

    long metaOffset = ms.Position;
    bw.Write(compMeta);

    // Build 2 x 272-byte entries
    byte[] rawList = new byte[2 * 272];
    void WriteEntry(int idx, string name, ulong off, uint diskSz, uint uncompSz, byte flags)
    {
        int baseOff = idx * 272;
        byte[] nb = Encoding.UTF8.GetBytes(name);
        Array.Copy(nb, 0, rawList, baseOff, nb.Length);
        BitConverter.GetBytes((uint)(off & 0xFFFFFFFF)).CopyTo(rawList, baseOff + 256);
        BitConverter.GetBytes((ushort)((off >> 32) & 0xFFFF)).CopyTo(rawList, baseOff + 260);
        rawList[baseOff + 262] = 0; // Part
        rawList[baseOff + 263] = flags;
        BitConverter.GetBytes(diskSz).CopyTo(rawList, baseOff + 264);
        BitConverter.GetBytes(uncompSz).CopyTo(rawList, baseOff + 268);
    }
    WriteEntry(0, "SaveInfo.json", (ulong)infoOffset, (uint)rawInfo.Length, (uint)rawInfo.Length, 0);
    WriteEntry(1, "meta.lsf", (ulong)metaOffset, (uint)compMeta.Length, (uint)rawMeta.Length, (byte)CompressionFlags.MethodLZ4);

    byte[] compList = new byte[LZ4Codec.MaximumOutputSize(rawList.Length)];
    int compListLen = LZ4Codec.Encode(rawList, 0, rawList.Length, compList, 0, compList.Length);
    Array.Resize(ref compList, compListLen);

    ulong fileListOffset = (ulong)ms.Position;
    bw.Write((uint)2);
    bw.Write((uint)compList.Length);
    bw.Write(compList);

    // Patch 40-byte header
    ms.Position = 0;
    bw.Write(0x4B50534Cu); // "LSPK"
    bw.Write(18u);
    bw.Write(fileListOffset);
    bw.Write((uint)(8 + compList.Length));
    bw.Write((byte)0); // pkgFlags
    bw.Write((byte)0); // priority
    bw.Write(new byte[16]); // MD5
    bw.Write((ushort)1); // numParts
    bw.Flush();

    var (entries, files) = StreamLspkReader.ReadSelected(ms, _ => true);
    Assert(entries.Count == 2, $"Expected 2 LSPK entries, got {entries.Count}");
    Assert(Encoding.UTF8.GetString(files["SaveInfo.json"]) == "{\"Save Name\":\"UnitTest\"}", "SaveInfo.json content mismatch");
    Assert(Encoding.UTF8.GetString(files["meta.lsf"]) == "<save><version major=\"4\"/></save>", "meta.lsf LZ4 decompression mismatch");

    // Bad magic guard
    ms.Position = 0;
    bw.Write(0x00000000u);
    bw.Flush();
    bool threw = false;
    try { StreamLspkReader.ReadSelected(ms, _ => true); } catch (InvalidDataException) { threw = true; }
    Assert(threw, "Expected InvalidDataException on invalid LSPK magic");
});

Test("LsmfReader.Parse decodes synthetic LSMF equipped slots and Co-op display names", () =>
{
    const int BaseOffset = 48;
    byte[] buf = new byte[4096];
    Encoding.ASCII.GetBytes("LSMF").CopyTo(buf, 0);

    // Allocate relative to BaseOffset=48
    int cursor = 0; // relative to BaseOffset
    int AllocString(string asciiOrUtf8)
    {
        byte[] sb = Encoding.UTF8.GetBytes(asciiOrUtf8);
        int rel = cursor;
        Array.Copy(sb, 0, buf, BaseOffset + rel, sb.Length);
        cursor += sb.Length + 1;
        return rel;
    }

    // Component names block at relative offset 0
    string[] compNames =
    [
        "core.v0.Level",
        "core.v0.EntityId",
        "game.templates.v0.TemplateComponent",
        "game.inventory.v0.WieldingComponent",
        "game.inventory.v0.MemberComponent",
        "game.display_names.v2.Component",
        "game.stats.v3.StatsComponent",
        "game.stats.v0.ClassesComponent",
    ];
    int nameBaseRel = cursor;
    var nameOffs = new int[compNames.Length];
    for (int i = 0; i < compNames.Length; i++)
    {
        int abs = cursor;
        byte[] nb = Encoding.ASCII.GetBytes(compNames[i]);
        Array.Copy(nb, 0, buf, BaseOffset + abs, nb.Length);
        nameOffs[i] = abs - nameBaseRel;
        cursor += nb.Length + 1;
    }
    uint nameSz = (uint)(cursor - nameBaseRel);

    int compBaseRel = cursor;
    cursor += compNames.Length * 48;

    // Template strings & Coop display name strings
    int wearerTplRel = AllocString("WEARER_TEMPLATE");
    int itemTplRel = AllocString("MAG_TEST_SWORD_TPL");
    int coopNameRel = AllocString("TavCoop");

    // 1. Level component entity-owner arrays (omStart..omEnd)
    int om0EntitiesRel = cursor;
    BitConverter.GetBytes(0).CopyTo(buf, BaseOffset + cursor); // owner 0 (wearer)
    BitConverter.GetBytes(1).CopyTo(buf, BaseOffset + cursor + 4); // owner 1 (item)
    cursor += 8;

    int omItemOnlyRel = cursor;
    BitConverter.GetBytes(1).CopyTo(buf, BaseOffset + cursor); // entity 1
    cursor += 4;

    int omWearerOnlyRel = cursor;
    BitConverter.GetBytes(0).CopyTo(buf, BaseOffset + cursor); // entity 0
    cursor += 4;

    // Owner map table (5 records: Template(2), Wielding(3), Member(4), DisplayNames(5))
    int omStartRel = cursor;
    void WriteOwnerMapEntry(int slotIdx, int entArrRel, int compIdx, int entCount)
    {
        int p = BaseOffset + omStartRel + slotIdx * 32;
        BitConverter.GetBytes((ulong)entArrRel).CopyTo(buf, p);
        BitConverter.GetBytes((ulong)compIdx).CopyTo(buf, p + 16);
        BitConverter.GetBytes((ulong)entCount).CopyTo(buf, p + 24);
    }
    WriteOwnerMapEntry(0, om0EntitiesRel, 2, 2);
    WriteOwnerMapEntry(1, omItemOnlyRel, 3, 1);
    WriteOwnerMapEntry(2, omItemOnlyRel, 4, 1);
    WriteOwnerMapEntry(3, omWearerOnlyRel, 5, 1);
    WriteOwnerMapEntry(4, omWearerOnlyRel, 6, 1);
    WriteOwnerMapEntry(5, omWearerOnlyRel, 7, 1);
    cursor += 6 * 32;
    int omEndRel = cursor;

    // Data blobs for each component:
    // Comp 0: Level (reads omStart at +16, omEnd at +24)
    int lvlDataRel = cursor;
    BitConverter.GetBytes((ulong)omStartRel).CopyTo(buf, BaseOffset + lvlDataRel + 16);
    BitConverter.GetBytes((ulong)omEndRel).CopyTo(buf, BaseOffset + lvlDataRel + 24);
    cursor += 32;

    // Comp 1: EntityId (2 x 16-byte GUIDs)
    Guid wearerGuid = Guid.Parse("aaaaaaaa-1111-2222-3333-bbbbbbbbbbbb");
    Guid itemGuid = Guid.Parse("cccccccc-1111-2222-3333-dddddddddddd");
    int eidDataRel = cursor;
    WriteGuidSwapped(buf, BaseOffset + eidDataRel, wearerGuid);
    WriteGuidSwapped(buf, BaseOffset + eidDataRel + 16, itemGuid);
    cursor += 32;

    // Comp 2: TemplateComponent (2 x 16-byte elements: strOff(u64), strLen(u32))
    int tcDataRel = cursor;
    BitConverter.GetBytes((ulong)wearerTplRel).CopyTo(buf, BaseOffset + tcDataRel);
    BitConverter.GetBytes((uint)"WEARER_TEMPLATE".Length).CopyTo(buf, BaseOffset + tcDataRel + 8);
    BitConverter.GetBytes((ulong)itemTplRel).CopyTo(buf, BaseOffset + tcDataRel + 16);
    BitConverter.GetBytes((uint)"MAG_TEST_SWORD_TPL".Length).CopyTo(buf, BaseOffset + tcDataRel + 24);
    cursor += 32;

    // Comp 3: WieldingComponent -> points to 16-byte wearerGuid ref
    int wRefGuidRel = cursor;
    WriteGuidSwapped(buf, BaseOffset + wRefGuidRel, wearerGuid);
    cursor += 16;
    int wgcDataRel = cursor;
    BitConverter.GetBytes((ulong)wRefGuidRel).CopyTo(buf, BaseOffset + wgcDataRel);
    cursor += 8;

    // Comp 4: MemberComponent -> points to 10-byte metadata (+8 int16 slot=3 Main Hand)
    int mcMetaRel = cursor;
    BitConverter.GetBytes((short)3).CopyTo(buf, BaseOffset + mcMetaRel + 8);
    cursor += 16;
    int mcDataRel = cursor;
    BitConverter.GetBytes((ulong)mcMetaRel).CopyTo(buf, BaseOffset + mcDataRel);
    cursor += 8;

    // Comp 5: DisplayNames v2 -> tsStart..tsEnd span of 32-byte entry (+16 strOff u64, +24 strLen u32)
    int tsStartRel = cursor;
    BitConverter.GetBytes((ulong)coopNameRel).CopyTo(buf, BaseOffset + tsStartRel + 16);
    BitConverter.GetBytes((uint)"TavCoop".Length).CopyTo(buf, BaseOffset + tsStartRel + 24);
    cursor += 32;
    int tsEndRel = cursor;
    int dnDataRel = cursor;
    BitConverter.GetBytes((ulong)tsStartRel).CopyTo(buf, BaseOffset + dnDataRel);
    BitConverter.GetBytes((ulong)tsEndRel).CopyTo(buf, BaseOffset + dnDataRel + 8);
    cursor += 16;

    // Comp 6: StatsComponent (36 bytes per entity: +8=6 ints [STR..CHA], +32=profBonus)
    int statsDataRel = cursor;
    int[] expectedStats = [21, 18, 14, 8, 10, 16, 4];
    for (int a = 0; a < 7; a++)
        BitConverter.GetBytes(expectedStats[a]).CopyTo(buf, BaseOffset + statsDataRel + 8 + a * 4);
    cursor += 36;

    // Comp 7: ClassesComponent (16-byte span pointing to 2 x 40-byte entries)
    Guid bardGuid = Guid.Parse("92cd50b6-eb1b-4824-8adb-853e90c34c90");
    Guid fighterGuid = Guid.Parse("721dfac3-92d4-41f5-b773-b7072a86232f");
    int clsStartRel = cursor;
    WriteGuidSwapped(buf, BaseOffset + clsStartRel, bardGuid);
    BitConverter.GetBytes(10).CopyTo(buf, BaseOffset + clsStartRel + 32);
    WriteGuidSwapped(buf, BaseOffset + clsStartRel + 40, fighterGuid);
    BitConverter.GetBytes(2).CopyTo(buf, BaseOffset + clsStartRel + 72);
    cursor += 80;
    int clsEndRel = cursor;
    int clsDataRel = cursor;
    BitConverter.GetBytes((ulong)clsStartRel).CopyTo(buf, BaseOffset + clsDataRel);
    BitConverter.GetBytes((ulong)clsEndRel).CopyTo(buf, BaseOffset + clsDataRel + 8);
    cursor += 16;

    // Write 8 x 48-byte CompMeta entries
    void WriteCompMeta(int idx, int esz, int ecnt, int doffRel)
    {
        int p = BaseOffset + compBaseRel + idx * 48;
        BitConverter.GetBytes((ulong)nameOffs[idx]).CopyTo(buf, p);
        BitConverter.GetBytes((uint)compNames[idx].Length).CopyTo(buf, p + 8);
        BitConverter.GetBytes((uint)esz).CopyTo(buf, p + 24);
        BitConverter.GetBytes((ulong)ecnt).CopyTo(buf, p + 32);
        BitConverter.GetBytes((ulong)doffRel).CopyTo(buf, p + 40);
    }
    WriteCompMeta(0, 32, 1, lvlDataRel);
    WriteCompMeta(1, 16, 2, eidDataRel);
    WriteCompMeta(2, 16, 2, tcDataRel);
    WriteCompMeta(3, 8, 1, wgcDataRel);
    WriteCompMeta(4, 8, 1, mcDataRel);
    WriteCompMeta(5, 16, 1, dnDataRel);
    WriteCompMeta(6, 36, 1, statsDataRel);
    WriteCompMeta(7, 16, 1, clsDataRel);

    // Patch header (16: blockOff, 32: nameSz, 36: cnt)
    BitConverter.GetBytes((ulong)nameBaseRel).CopyTo(buf, 16);
    BitConverter.GetBytes(nameSz).CopyTo(buf, 32);
    BitConverter.GetBytes((ushort)compNames.Length).CopyTo(buf, 36);

    var parsed = LsmfReader.Parse(buf);
    Assert(parsed != null, "LsmfReader.Parse returned null");
    string entKey = $"{wearerGuid}|mag_test_sword_tpl";
    Assert(parsed!.EquippedByEntityAndItem.TryGetValue(entKey, out var eq) && eq.Count == 1 && eq.Peek().Key == "main",
        "EquippedByEntityAndItem missing main hand slot");
    Assert(parsed.EquippedByOwnerAndItem.TryGetValue("wearer_template|mag_test_sword_tpl", out var tq) && tq.Count == 1 && tq.Peek().Key == "main",
        "EquippedByOwnerAndItem missing main hand slot");
    Assert(parsed.DisplayNamesByEntityGuid.TryGetValue(wearerGuid.ToString(), out var dn) && dn == "TavCoop",
        $"Expected Co-op display name 'TavCoop', got '{dn}'");
    Assert(parsed.StatsByEntityGuid.TryGetValue(wearerGuid.ToString(), out var parsedStats) &&
           parsedStats.SequenceEqual(expectedStats),
        "StatsByEntityGuid mismatch");
    Assert(parsed.ClassSplitsByEntityGuid.TryGetValue(wearerGuid.ToString(), out var splits) &&
           splits.Count == 2 && splits[0].Level == 10 && splits[1].Level == 2,
        "ClassSplitsByEntityGuid mismatch");
});

Test("StoryRomanceEvaluator simulates queue order, mod camp fallback, and approval accurately", () =>
{
    string repoRoot = FindRepoRoot();
    var srData = JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "story_romance.json"), Encoding.UTF8));

    string avGuid = "S_Player_Tav_11111111-1111-1111-1111-111111111111";
    string shGuid = "S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679";
    string shNight = "NIGHT_ShadowHeart_WildMagic_5ce39313-f4bc-4aba-a51e-bfb9cd9ecfd1";
    string modNight = "NIGHT_HT_Ceremorphosis3b_49f8eaa6-3a8c-415c-b20a-48c4f2a645ce";
    var dbs = new Dictionary<string, List<List<object?>>>(StringComparer.Ordinal)
    {
        ["DB_Avatars"] = [[avGuid]],
        ["DB_ActiveCamp"] = [["WLDMAIN"]],
        ["DB_PartyMembers"] = [[shGuid]],
        ["DB_ApprovalRating"] = [[shGuid, avGuid, 35L]],
        ["DB_CampNight"] =
        [
            [shNight, 2020L],
            [modNight, 5000L],
        ],
        ["DB_CampNight_CRD"] = [[shNight, shGuid]],
        ["DB_CampNight_AvatarDream"] = [[modNight]],
    };

    JObject summary = StoryRomanceEvaluator.BuildSummaryFromDbs(dbs, srData, "WLD_Main_A");
    Assert(summary["available"]?.Value<bool>() == true, "Summary should be available");
    var qNights = summary["queuedNights"] as JArray;
    Assert(qNights != null && qNights.Count == 2, $"Expected 2 queued nights, got {qNights?.Count}");
    Assert(qNights!.Any(n => (n["title"]?.Value<string>() ?? "") == "营地事件：HT Ceremorphosis3b"),
        "Unmapped modded camp night fallback title mismatch");

    var sh = (summary["companions"] as JArray)?.FirstOrDefault(c => c["id"]?.Value<string>() == "shadowheart");
    Assert(sh != null && sh["approval"]?.Value<int>() == 35, "Shadowheart approval mismatch");
});

Test("Mappings sanity checks cover 14+ origins, 12 classes, and exact BG3 perma statuses", () =>
{
    Assert(Mappings.OriginZh.ContainsKey("DarkUrge") && Mappings.OriginEn.ContainsKey("DarkUrge"), "Origin map missing DarkUrge");
    Assert(Mappings.KnownCompTpls.Count >= 14, "KnownCompTpls unexpectedly small");
    Assert(Mappings.ClassGuidMap.Count == 12, $"Expected 12 classes in ClassGuidMap, got {Mappings.ClassGuidMap.Count}");
    Assert(Mappings.FeatGuidMap.Count >= 41, $"Expected >=41 feats in FeatGuidMap, got {Mappings.FeatGuidMap.Count}");
    var permaIds = new HashSet<string>(Mappings.PermaStatuses.Select(x => x.Id), StringComparer.Ordinal);
    Assert(permaIds.Contains("HAG_HAIR_DEX") && permaIds.Contains("CAMP_VOLO_ERSATZEYE") &&
           permaIds.Contains("GOB_CALMNESS_IN_PAIN") && permaIds.Contains("LOW_SORCEROUSSUNDRIES_THARCHIATEABILITY") &&
           permaIds.Contains("MOO_POTION_BLOODOPTION_ASTARION") && permaIds.Contains("CRE_GITHINFIRMARY_AWAKENED"),
        "PermaStatuses missing verified runtime IDs");
    Assert(Mappings.LevelZh.TryGetValue("EPI_Main_A", out var epiZh) && epiZh.Contains("后记"),
        "LevelZh missing EPI_Main_A");
    Assert(Mappings.LevelEn.TryGetValue("EPI_Main_A", out var epiEn) && epiEn.Contains("Epilogue"),
        "LevelEn missing EPI_Main_A");
});

Test("StoryRomanceEvaluator treats EPI_Main_A as Act 3 and clears queued campaign camp nights", () =>
{
    string repoRoot = FindRepoRoot();
    var srData = JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "story_romance.json"), Encoding.UTF8));
    string avGuid = "S_Player_DarkUrge_11111111-1111-1111-1111-111111111111";
    string astNight = "NIGHT_Astarion_Mirror_6c3d2d1d-8aa7-4876-bf02-52e31b2b3461";
    var dbs = new Dictionary<string, List<List<object?>>>(StringComparer.Ordinal)
    {
        ["DB_Avatars"] = [[avGuid]],
        ["DB_CampNight"] = [[astNight, 1020L]],
    };
    JObject epi = StoryRomanceEvaluator.BuildSummaryFromDbs(dbs, srData, "EPI_Main_A");
    Assert(Math.Abs((epi["currentAct"]?.Value<double>() ?? 0) - 3.0) < 0.01,
        $"Expected EPI_Main_A currentAct == 3, got {epi["currentAct"]}");
    var qNights = epi["queuedNights"] as JArray;
    Assert(qNights != null && qNights.Count == 0,
        $"Expected 0 queued nights in Epilogue EPI_Main_A, got {qNights?.Count}");
});

Test("LsmfReader.Parse decodes ScriptPassivesComponent Mirror of Loss +2 and Minor +1 CHA boons", () =>
{
    var heroGuid = Guid.Parse("aaaaaaaa-1111-2222-3333-444444444444");
    byte[] buf = new byte[4096];
    Encoding.ASCII.GetBytes("LSMF").CopyTo(buf, 0);
    const int BaseOffset = 48;

    string[] compNames =
    [
        "core.v0.Level",
        "core.v0.EntityId",
        "game.templates.v0.TemplateComponent",
        "game.inventory.v0.WieldingComponent",
        "game.inventory.v0.MemberComponent",
        "game.passives.v0.ScriptPassivesComponent",
    ];
    int nameBaseRel = 200;
    int cur = BaseOffset + nameBaseRel;
    var nameOffs = new List<(int off, int len)>();
    foreach (var cn in compNames)
    {
        int nRel = cur - (BaseOffset + nameBaseRel);
        byte[] nb = Encoding.ASCII.GetBytes(cn);
        nb.CopyTo(buf, cur);
        nameOffs.Add((nRel, nb.Length));
        cur += nb.Length + 1;
    }
    int nameSz = cur - (BaseOffset + nameBaseRel);
    int compMetaRel = cur - BaseOffset;
    cur += compNames.Length * 48;

    int eidDataRel = cur - BaseOffset;
    WriteGuidSwapped(buf, cur, heroGuid);
    cur += 16;

    int tcDataRel = cur - BaseOffset;
    cur += 16;

    string p1 = "LOW_SharGrotto_Mirror_CharismaBoon_Passive";
    string p2 = "LOW_SharGrotto_Mirror_MinorCharismaBoon_Passive";
    int p1Abs = cur; Encoding.ASCII.GetBytes(p1).CopyTo(buf, cur); cur += p1.Length + 1;
    int p2Abs = cur; Encoding.ASCII.GetBytes(p2).CopyTo(buf, cur); cur += p2.Length + 1;

    int fsArrAbs = cur;
    BitConverter.GetBytes((ulong)(p1Abs - BaseOffset)).CopyTo(buf, cur);
    BitConverter.GetBytes(p1.Length).CopyTo(buf, cur + 8);
    cur += 16;
    BitConverter.GetBytes((ulong)(p2Abs - BaseOffset)).CopyTo(buf, cur);
    BitConverter.GetBytes(p2.Length).CopyTo(buf, cur + 8);
    cur += 16;

    int spDataRel = cur - BaseOffset;
    BitConverter.GetBytes((ulong)(fsArrAbs - BaseOffset)).CopyTo(buf, cur);
    BitConverter.GetBytes((ulong)(cur - BaseOffset)).CopyTo(buf, cur + 8);
    cur += 16;

    int omStartRel = cur - BaseOffset;
    void WriteOwnerMap(int idxStart, int compIdx, int eCnt)
    {
        BitConverter.GetBytes((ulong)idxStart).CopyTo(buf, cur);
        BitConverter.GetBytes((ulong)compIdx).CopyTo(buf, cur + 16);
        BitConverter.GetBytes((ulong)eCnt).CopyTo(buf, cur + 24);
        cur += 32;
    }
    WriteOwnerMap(0, 1, 1); // EntityId: ent 0
    WriteOwnerMap(0, 2, 1); // Template: ent 0
    WriteOwnerMap(0, 3, 1); // WieldingComponent: ent 0
    WriteOwnerMap(0, 4, 1); // MemberComponent: ent 0
    WriteOwnerMap(0, 5, 1); // ScriptPassivesComponent: ent 0
    int omEndRel = cur - BaseOffset;

    int dummyZeroRel = cur - BaseOffset;
    cur += 16;

    int lvlDataRel = cur - BaseOffset;
    BitConverter.GetBytes((ulong)omStartRel).CopyTo(buf, cur + 16);
    BitConverter.GetBytes((ulong)omEndRel).CopyTo(buf, cur + 24);
    cur += 32;

    void WriteCompMeta(int idx, int esz, int ecnt, int doffRel)
    {
        int p = BaseOffset + compMetaRel + idx * 48;
        BitConverter.GetBytes((ulong)nameOffs[idx].off).CopyTo(buf, p);
        BitConverter.GetBytes((uint)nameOffs[idx].len).CopyTo(buf, p + 8);
        BitConverter.GetBytes((uint)esz).CopyTo(buf, p + 24);
        BitConverter.GetBytes((ulong)ecnt).CopyTo(buf, p + 32);
        BitConverter.GetBytes((ulong)doffRel).CopyTo(buf, p + 40);
    }
    WriteCompMeta(0, 32, 1, lvlDataRel);
    WriteCompMeta(1, 16, 1, eidDataRel);
    WriteCompMeta(2, 16, 1, tcDataRel);
    WriteCompMeta(3, 8, 1, dummyZeroRel);
    WriteCompMeta(4, 8, 1, dummyZeroRel);
    WriteCompMeta(5, 16, 1, spDataRel);

    BitConverter.GetBytes((ulong)nameBaseRel).CopyTo(buf, 16);
    BitConverter.GetBytes((uint)nameSz).CopyTo(buf, 32);
    BitConverter.GetBytes((ushort)compNames.Length).CopyTo(buf, 36);

    var parsed = LsmfReader.Parse(buf);
    Assert(parsed != null, "LsmfReader.Parse returned null for ScriptPassives test");
    Assert(parsed!.ScriptPassivesByEntityGuid.TryGetValue(heroGuid.ToString(), out var passives) && passives != null,
        "ScriptPassivesByEntityGuid missing hero");
    Assert(passives!.Contains(p1) && passives.Contains(p2),
        $"Expected both Mirror passives, got: {string.Join(", ", passives)}");
});

Console.WriteLine($"Bg3SaveCore.Tests PASSED ({passed} tests).");
