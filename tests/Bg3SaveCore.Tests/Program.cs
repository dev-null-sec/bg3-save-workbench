using System.Globalization;
using System.IO.Compression;
using System.Text;
using Bg3SaveCore;
using K4os.Compression.LZ4;
using LSLib.LS;
using Newtonsoft.Json.Linq;

int passed = 0;
int failed = 0;

void Assert(bool cond, string msg)
{
    if (!cond) throw new Exception($"Assertion failed: {msg}");
}

void Test(string name, Action fn)
{
    try
    {
        fn();
        passed++;
    }
    catch (Exception ex)
    {
        failed++;
        Console.Error.WriteLine($"[FAIL] {name}: {ex.Message}");
    }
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
    Assert(parsed!.HasWieldingComponent, "LsmfReader.Parse with WieldingComponent must set HasWieldingComponent=true");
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

Test("Regression: StreamLspkReader rejects oversized/overflow UncompressedSize and truncated header safely", () =>
{
    byte[] rawInfo = Encoding.UTF8.GetBytes("{}");
    byte[] rawList = new byte[272];
    byte[] nb = Encoding.UTF8.GetBytes("SaveInfo.json");
    Array.Copy(nb, 0, rawList, 0, nb.Length);
    BitConverter.GetBytes(40u).CopyTo(rawList, 256);
    rawList[263] = (byte)CompressionFlags.MethodLZ4;
    BitConverter.GetBytes((uint)rawInfo.Length).CopyTo(rawList, 264);
    BitConverter.GetBytes(0xFFFFFFFFu).CopyTo(rawList, 268); // negative when cast to int / zip bomb guard

    byte[] compList = new byte[LZ4Codec.MaximumOutputSize(rawList.Length)];
    int compListLen = LZ4Codec.Encode(rawList, 0, rawList.Length, compList, 0, compList.Length);
    Array.Resize(ref compList, compListLen);

    using var ms = new MemoryStream();
    using var bw = new BinaryWriter(ms, Encoding.UTF8, leaveOpen: true);
    bw.Write(new byte[40]);
    bw.Write(rawInfo);
    ulong listOff = (ulong)ms.Position;
    bw.Write(1u);
    bw.Write((uint)compList.Length);
    bw.Write(compList);
    ms.Position = 0;
    bw.Write(0x4B50534Cu);
    bw.Write(18u);
    bw.Write(listOff);
    bw.Write((uint)(8 + compList.Length));
    bw.Write((byte)0);
    bw.Write((byte)0);
    bw.Write(new byte[16]);
    bw.Write((ushort)1);
    bw.Flush();

    bool threwInvalid = false;
    try { StreamLspkReader.ReadSelected(ms, _ => true); }
    catch (InvalidDataException) { threwInvalid = true; }
    Assert(threwInvalid, "Expected InvalidDataException on oversized UncompressedSize");

    // Truncated header (< 40 bytes) must throw InvalidDataException
    using var tinyMs = new MemoryStream(new byte[16]);
    bool threwTrunc = false;
    try { StreamLspkReader.ReadSelected(tinyMs, _ => true); }
    catch (InvalidDataException) { threwTrunc = true; }
    Assert(threwTrunc, "Expected InvalidDataException on truncated <40 byte header");

    // Zlib decompression bomb claiming tiny UncompressedSize=16 but expanding to 2MB must be blocked
    byte[] zlibBomb;
    using (var zOut = new MemoryStream())
    {
        using (var zs = new ZLibStream(zOut, CompressionLevel.Optimal, leaveOpen: true))
            zs.Write(new byte[2 * 1024 * 1024]);
        zlibBomb = zOut.ToArray();
    }
    byte[] bombList = new byte[272];
    Array.Copy(nb, 0, bombList, 0, nb.Length);
    BitConverter.GetBytes(40u).CopyTo(bombList, 256);
    bombList[263] = (byte)CompressionFlags.MethodZlib;
    BitConverter.GetBytes((uint)zlibBomb.Length).CopyTo(bombList, 264);
    BitConverter.GetBytes(16u).CopyTo(bombList, 268); // deceptive tiny size
    byte[] compBombList = new byte[LZ4Codec.MaximumOutputSize(bombList.Length)];
    int compBombLen = LZ4Codec.Encode(bombList, 0, bombList.Length, compBombList, 0, compBombList.Length);
    Array.Resize(ref compBombList, compBombLen);
    using var bombMs = new MemoryStream();
    using (var bbw = new BinaryWriter(bombMs, Encoding.UTF8, leaveOpen: true))
    {
        bbw.Write(new byte[40]);
        bbw.Write(zlibBomb);
        ulong bOff = (ulong)bombMs.Position;
        bbw.Write(1u);
        bbw.Write((uint)compBombList.Length);
        bbw.Write(compBombList);
        bombMs.Position = 0;
        bbw.Write(0x4B50534Cu);
        bbw.Write(18u);
        bbw.Write(bOff);
        bbw.Write((uint)(8 + compBombList.Length));
        bbw.Write((byte)0);
        bbw.Write((byte)0);
        bbw.Write(new byte[16]);
        bbw.Write((ushort)1);
    }
    bool threwBomb = false;
    try { StreamLspkReader.ReadSelected(bombMs, _ => true); }
    catch (InvalidDataException) { threwBomb = true; }
    Assert(threwBomb, "Expected InvalidDataException on Zlib decompression bomb");

    // Compressed entry with UncompressedSize == 0 must return empty array, not raw compressed bytes
    byte[] zeroList = new byte[272];
    Array.Copy(nb, 0, zeroList, 0, nb.Length);
    BitConverter.GetBytes(40u).CopyTo(zeroList, 256);
    zeroList[263] = (byte)CompressionFlags.MethodZlib;
    BitConverter.GetBytes((uint)zlibBomb.Length).CopyTo(zeroList, 264);
    BitConverter.GetBytes(0u).CopyTo(zeroList, 268);
    byte[] compZeroList = new byte[LZ4Codec.MaximumOutputSize(zeroList.Length)];
    int compZeroLen = LZ4Codec.Encode(zeroList, 0, zeroList.Length, compZeroList, 0, compZeroList.Length);
    Array.Resize(ref compZeroList, compZeroLen);
    using var zeroMs = new MemoryStream();
    using (var zbw = new BinaryWriter(zeroMs, Encoding.UTF8, leaveOpen: true))
    {
        zbw.Write(new byte[40]);
        zbw.Write(zlibBomb);
        ulong zOff = (ulong)zeroMs.Position;
        zbw.Write(1u);
        zbw.Write((uint)compZeroList.Length);
        zbw.Write(compZeroList);
        zeroMs.Position = 0;
        zbw.Write(0x4B50534Cu);
        zbw.Write(18u);
        zbw.Write(zOff);
        zbw.Write((uint)(8 + compZeroList.Length));
        zbw.Write((byte)0);
        zbw.Write((byte)0);
        zbw.Write(new byte[16]);
        zbw.Write((ushort)1);
    }
    var zeroRes = StreamLspkReader.ReadSelected(zeroMs, _ => true);
    Assert(zeroRes.Files["SaveInfo.json"].Length == 0, "Compressed entry with UncompressedSize=0 must return empty payload");
});

Test("Regression: LsmfReader survives corrupted offsets and parses saves without WieldingComponent", () =>
{
    byte[] badBuf = new byte[128];
    Encoding.ASCII.GetBytes("LSMF").CopyTo(badBuf, 0);
    BitConverter.GetBytes(ulong.MaxValue - 4).CopyTo(badBuf, 16);
    BitConverter.GetBytes(64u).CopyTo(badBuf, 32);
    BitConverter.GetBytes((ushort)1).CopyTo(badBuf, 36);
    Assert(LsmfReader.Parse(badBuf) == null, "Malformed LSMF with huge blockOff must return null safely");

    // Minimal valid LSMF with Level, EntityId, TemplateComponent, ScriptPassivesComponent (NO Wielding/MemberComponent!)
    const int BaseOffset = 48;
    byte[] buf = new byte[8192];
    Encoding.ASCII.GetBytes("LSMF").CopyTo(buf, 0);
    string[] compNames = [
        "core.v0.Level",
        "core.v0.EntityId",
        "game.templates.v0.TemplateComponent",
        "game.passives.v0.ScriptPassivesComponent",
    ];
    int cur = 512;
    int nameBaseRel = cur - BaseOffset;
    var nameOffs = new List<(int off, int len)>();
    foreach (string cn in compNames)
    {
        int start = cur - (BaseOffset + nameBaseRel);
        byte[] nb = Encoding.ASCII.GetBytes(cn);
        nb.CopyTo(buf, cur);
        cur += nb.Length + 1;
        nameOffs.Add((start, nb.Length));
    }
    int nameSz = cur - (BaseOffset + nameBaseRel);
    int compMetaRel = cur - BaseOffset;
    cur += compNames.Length * 48;

    int ownerIdxRel = cur - BaseOffset;
    BitConverter.GetBytes(0).CopyTo(buf, cur);
    cur += 4;

    Guid heroGuid = Guid.Parse("cccccccc-1111-2222-3333-444444444444");
    int eidDataRel = cur - BaseOffset;
    WriteGuidSwapped(buf, cur, heroGuid);
    cur += 16;

    string heroTpl = "3ed74f06-3c60-42dc-83f6-f034cb47c679";
    int tplAbs = cur; Encoding.ASCII.GetBytes(heroTpl).CopyTo(buf, cur); cur += heroTpl.Length + 1;
    int tcDataRel = cur - BaseOffset;
    BitConverter.GetBytes((ulong)(tplAbs - BaseOffset)).CopyTo(buf, cur);
    BitConverter.GetBytes(heroTpl.Length).CopyTo(buf, cur + 8);
    cur += 16;

    string p1 = "LOW_SharGrotto_Mirror_CharismaBoon_Passive";
    int p1Abs = cur; Encoding.ASCII.GetBytes(p1).CopyTo(buf, cur); cur += p1.Length + 1;
    int fsArrAbs = cur;
    BitConverter.GetBytes((ulong)(p1Abs - BaseOffset)).CopyTo(buf, cur);
    BitConverter.GetBytes(p1.Length).CopyTo(buf, cur + 8);
    cur += 16;
    int spDataRel = cur - BaseOffset;
    BitConverter.GetBytes((ulong)(fsArrAbs - BaseOffset)).CopyTo(buf, cur);
    BitConverter.GetBytes((ulong)(cur - BaseOffset)).CopyTo(buf, cur + 8);
    cur += 16;

    int omStartRel = cur - BaseOffset;
    void WriteOm(int idxStart, int compIdx, int eCnt)
    {
        BitConverter.GetBytes((ulong)idxStart).CopyTo(buf, cur);
        BitConverter.GetBytes((ulong)compIdx).CopyTo(buf, cur + 16);
        BitConverter.GetBytes((ulong)eCnt).CopyTo(buf, cur + 24);
        cur += 32;
    }
    WriteOm(ownerIdxRel, 1, 1);
    WriteOm(ownerIdxRel, 2, 1);
    WriteOm(ownerIdxRel, 3, 1);
    int omEndRel = cur - BaseOffset;
    int lvlDataRel = cur - BaseOffset;
    BitConverter.GetBytes((ulong)omStartRel).CopyTo(buf, cur + 16);
    BitConverter.GetBytes((ulong)omEndRel).CopyTo(buf, cur + 24);
    cur += 32;

    void WriteCm(int idx, int esz, int ecnt, int doffRel)
    {
        int p = BaseOffset + compMetaRel + idx * 48;
        BitConverter.GetBytes((ulong)nameOffs[idx].off).CopyTo(buf, p);
        BitConverter.GetBytes((uint)nameOffs[idx].len).CopyTo(buf, p + 8);
        BitConverter.GetBytes((uint)esz).CopyTo(buf, p + 24);
        BitConverter.GetBytes((ulong)ecnt).CopyTo(buf, p + 32);
        BitConverter.GetBytes((ulong)doffRel).CopyTo(buf, p + 40);
    }
    WriteCm(0, 32, 1, lvlDataRel);
    WriteCm(1, 16, 1, eidDataRel);
    WriteCm(2, 16, 1, tcDataRel);
    WriteCm(3, 16, 1, spDataRel);

    BitConverter.GetBytes((ulong)nameBaseRel).CopyTo(buf, 16);
    BitConverter.GetBytes((uint)nameSz).CopyTo(buf, 32);
    BitConverter.GetBytes((ushort)compNames.Length).CopyTo(buf, 36);

    var parsed = LsmfReader.Parse(buf);
    Assert(parsed != null, "LsmfReader.Parse must succeed even without WieldingComponent");
    Assert(parsed!.ScriptPassivesByEntityGuid.TryGetValue(heroGuid.ToString(), out var passives) && passives!.Contains(p1),
        "Expected passive extraction when WieldingComponent is absent");

    // Malformed DisplayNames with ulong wrap-around (ulong.MaxValue - 47 -> BaseOffset + (-48) == 0, LSMF header) must NOT read header bytes
    byte[] wrapBuf = new byte[8192];
    Encoding.ASCII.GetBytes("LSMF").CopyTo(wrapBuf, 0);
    string[] wNames = [
        "core.v0.Level",
        "core.v0.EntityId",
        "game.templates.v0.TemplateComponent",
        "game.display_names.v2.Component",
    ];
    int wCur = 512;
    int wNameBaseRel = wCur - BaseOffset;
    var wNameOffs = new List<(int off, int len)>();
    foreach (string cn in wNames)
    {
        int start = wCur - (BaseOffset + wNameBaseRel);
        byte[] nb = Encoding.ASCII.GetBytes(cn);
        nb.CopyTo(wrapBuf, wCur);
        wCur += nb.Length + 1;
        wNameOffs.Add((start, nb.Length));
    }
    int wNameSz = wCur - (BaseOffset + wNameBaseRel);
    int wCompMetaRel = wCur - BaseOffset;
    wCur += wNames.Length * 48;
    int wOwnerRel = wCur - BaseOffset;
    BitConverter.GetBytes(0).CopyTo(wrapBuf, wCur); wCur += 4;
    int wEidRel = wCur - BaseOffset;
    WriteGuidSwapped(wrapBuf, wCur, heroGuid); wCur += 16;
    int wTplAbs = wCur; Encoding.ASCII.GetBytes(heroTpl).CopyTo(wrapBuf, wCur); wCur += heroTpl.Length + 1;
    int wTcRel = wCur - BaseOffset;
    BitConverter.GetBytes((ulong)(wTplAbs - BaseOffset)).CopyTo(wrapBuf, wCur);
    BitConverter.GetBytes(heroTpl.Length).CopyTo(wrapBuf, wCur + 8); wCur += 16;
    // DisplayNameTS span entry with strOff = ulong.MaxValue - 47 (would wrap to offset 0 = "LSMF")
    int wSpanAbs = wCur;
    BitConverter.GetBytes(ulong.MaxValue - 47UL).CopyTo(wrapBuf, wCur + 16);
    BitConverter.GetBytes(4u).CopyTo(wrapBuf, wCur + 24);
    wCur += 32;
    int wDnRel = wCur - BaseOffset;
    BitConverter.GetBytes((ulong)(wSpanAbs - BaseOffset)).CopyTo(wrapBuf, wCur);
    BitConverter.GetBytes((ulong)(wSpanAbs + 32 - BaseOffset)).CopyTo(wrapBuf, wCur + 8);
    wCur += 16;
    int wOmStart = wCur - BaseOffset;
    void WOm(int idxStart, int compIdx, int eCnt)
    {
        BitConverter.GetBytes((ulong)idxStart).CopyTo(wrapBuf, wCur);
        BitConverter.GetBytes((ulong)compIdx).CopyTo(wrapBuf, wCur + 16);
        BitConverter.GetBytes((ulong)eCnt).CopyTo(wrapBuf, wCur + 24);
        wCur += 32;
    }
    WOm(wOwnerRel, 1, 1); WOm(wOwnerRel, 2, 1); WOm(wOwnerRel, 3, 1);
    int wOmEnd = wCur - BaseOffset;
    int wLvlRel = wCur - BaseOffset;
    BitConverter.GetBytes((ulong)wOmStart).CopyTo(wrapBuf, wCur + 16);
    BitConverter.GetBytes((ulong)wOmEnd).CopyTo(wrapBuf, wCur + 24);
    void WCm(int idx, int esz, int ecnt, int doffRel)
    {
        int p = BaseOffset + wCompMetaRel + idx * 48;
        BitConverter.GetBytes((ulong)wNameOffs[idx].off).CopyTo(wrapBuf, p);
        BitConverter.GetBytes((uint)wNameOffs[idx].len).CopyTo(wrapBuf, p + 8);
        BitConverter.GetBytes((uint)esz).CopyTo(wrapBuf, p + 24);
        BitConverter.GetBytes((ulong)ecnt).CopyTo(wrapBuf, p + 32);
        BitConverter.GetBytes((ulong)doffRel).CopyTo(wrapBuf, p + 40);
    }
    WCm(0, 32, 1, wLvlRel); WCm(1, 16, 1, wEidRel); WCm(2, 16, 1, wTcRel); WCm(3, 16, 1, wDnRel);
    BitConverter.GetBytes((ulong)wNameBaseRel).CopyTo(wrapBuf, 16);
    BitConverter.GetBytes((uint)wNameSz).CopyTo(wrapBuf, 32);
    BitConverter.GetBytes((ushort)wNames.Length).CopyTo(wrapBuf, 36);
    var wrapParsed = LsmfReader.Parse(wrapBuf);
    Assert(wrapParsed != null, "LsmfReader.Parse must survive DisplayNames ulong wrap");
    Assert(!wrapParsed!.HasWieldingComponent, "LsmfReader.Parse without WieldingComponent must set HasWieldingComponent=false");
    Assert(!wrapParsed.DisplayNamesByEntityGuid.ContainsKey(heroGuid.ToString()),
        "DisplayNames ulong wrap-around must NOT leak LSMF header bytes as character name");
});

Test("Regression: Mappings tiefling fail steps, hireling EN names, INT_Main_A, and all subclasses match game_dict", () =>
{
    string repoRoot = FindRepoRoot();
    var gameDict = JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "game_dict.json"), Encoding.UTF8));
    var quests = (JObject)gameDict["quests"]!;

    // Every non-empty Quest24Tieflings FailStep must exist in at least one of its FailQids
    foreach (var tf in Mappings.Quest24Tieflings)
    {
        foreach (string step in tf.FailSteps)
        {
            bool found = tf.FailQids.Any(qid => quests[qid]?["steps"]?[step] != null);
            Assert(found, $"Tiefling {tf.Key} failStep '{step}' not found in any of [{string.Join(",", tf.FailQids)}]");
        }
    }
    var alfiraSpec = Mappings.Quest24Tieflings.First(t => t.Key == "alfira");
    Assert(alfiraSpec.FailSteps.Contains("KilledAlfira") && alfiraSpec.FailSteps.Contains("FailedKillAlfira") && !alfiraSpec.FailSteps.Contains("AlfiraKilled_Reward"),
        "alfira FailSteps must include FailedKillAlfira and exclude Slayer-form AlfiraKilled_Reward");
    var arabellaSpec = Mappings.Quest24Tieflings.First(t => t.Key == "arabella");
    Assert(arabellaSpec.FailSteps.Contains("ParentLied") && arabellaSpec.FailSteps.Contains("ArabellaRanAway"),
        "arabella FailSteps must include ParentLied and ArabellaRanAway");
    var rolanSpec = Mappings.Quest24Tieflings.First(t => t.Key == "rolan");
    Assert(rolanSpec.FailSteps.Contains("RolanNoSupport"), "rolan FailSteps must include RolanNoSupport");
    var zevlorSpec = Mappings.Quest24Tieflings.First(t => t.Key == "zevlor");
    Assert(zevlorSpec.FailSteps.Contains("Betrayal") && zevlorSpec.FailSteps.Contains("ToldKaghaZevlorDead_After"),
        "zevlor FailSteps must include DEN_Conflict death/betrayal steps");

    // Timezone headroom: SaveTime upper bound must never throw ToLocalTime() even at UTC+14
    var maxSafeUtc = DateTimeOffset.FromUnixTimeSeconds(253402128000L);
    Assert(maxSafeUtc.ToOffset(TimeSpan.FromHours(14)).Year == 9999, "Max SaveTime must stay within DateTimeOffset range at UTC+14");
    _ = maxSafeUtc.ToLocalTime();

    // KnownCompTpls and KnownCompEnTpls key parity + Kerz/Kree not swapped
    Assert(Mappings.KnownCompTpls.Count == Mappings.KnownCompEnTpls.Count, "KnownCompTpls/En count mismatch");
    foreach (var k in Mappings.KnownCompTpls.Keys)
        Assert(Mappings.KnownCompEnTpls.ContainsKey(k), $"KnownCompEnTpls missing {k}");
    Assert(Mappings.KnownCompEnTpls["244e782b-a99c-444a-bd8d-d356c26c2902"].Contains("Kerz"), "Kerz EN name swapped");
    Assert(Mappings.KnownCompEnTpls["8864a654-b9fa-4513-8a77-7fc50e2b3647"].Contains("Kree"), "Kree EN name swapped");
    Assert(Mappings.KnownCompTpls.ContainsKey("af688084-ad49-4e23-ba17-d2b34920beb3"), "Missing Danton hireling UUID");
    Assert(Mappings.KnownCompTpls.ContainsKey("4b0a059b-4bae-4884-8bdf-a683c5f2cbea"), "Missing Zenitha hireling UUID");
    Assert(Mappings.KnownCompTpls.ContainsKey("cf5ca185-f2f3-46ad-b7fc-f0ddc34d81ec"), "Missing Kerz hireling UUID");

    // INT_Main_A and base subclasses
    Assert(Mappings.StageByLevel["INT_Main_A"] == 3, "INT_Main_A stage must be 3");
    Assert(Mappings.LevelZh.ContainsKey("INT_Main_A") && Mappings.LevelEn.ContainsKey("INT_Main_A"), "Missing INT_Main_A level name");
    foreach (string sub in new[] { "KnowledgeDomain", "NatureDomain", "ConjurationSchool", "EnchantmentSchool", "IllusionSchool", "NecromancySchool", "TransmutationSchool" })
        Assert(Mappings.ClassZh.ContainsKey(sub) && Mappings.ClassEn.ContainsKey(sub), $"Missing subclass mapping: {sub}");
});

Test("Regression: StoryRomanceEvaluator respects levelAct floor, approval clamping, and unidirectional CancelledBy", () =>
{
    string repoRoot = FindRepoRoot();
    var srData = JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "story_romance.json"), Encoding.UTF8));
    var dbs = new Dictionary<string, List<List<object?>>>(StringComparer.Ordinal)
    {
        ["DB_ActiveCamp"] = [["INTMAIN"]],
        ["DB_Avatars"] = [["S_Player_Tav_00000000-0000-0000-0000-000000000001"]],
        ["DB_PartOfTheTeam"] = [
            ["S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679"],
            ["S_Player_Astarion_c7c13742-bacd-460a-8f65-f864fe41f255"],
            ["S_Player_Gale_ad9af97d-75da-406a-ae13-7071c563f604"],
        ],
        ["DB_ApprovalRating"] = [
            ["S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679", "S_Player_Tav_00000000-0000-0000-0000-000000000001", 125],
            ["S_Player_Astarion_c7c13742-bacd-460a-8f65-f864fe41f255", "S_Player_Tav_00000000-0000-0000-0000-000000000001", -125],
            ["S_Player_Gale_ad9af97d-75da-406a-ae13-7071c563f604", "S_Player_Tav_00000000-0000-0000-0000-000000000001", 15],
        ],
        ["DB_CampNight_Completed"] = [["NIGHT_FakeCanceller_99999999-9999-9999-9999-999999999999"]],
        ["DB_CampNight"] = [
            ["NIGHT_TestFirst_11111111-1111-1111-1111-111111111111", 900],
            ["NIGHT_TestSecond_22222222-2222-2222-2222-222222222222", 100],
            ["NIGHT_TestCachedSleep_33333333-3333-3333-3333-333333333333", 500],
        ],
        ["DB_CampNight_ExclusiveMoment"] = [["NIGHT_TestFirst_11111111-1111-1111-1111-111111111111"]],
        ["DB_CampNight_CFM"] = [
            ["NIGHT_TestFirst_11111111-1111-1111-1111-111111111111"],
            ["NIGHT_TestSecond_22222222-2222-2222-2222-222222222222"],
        ],
        ["DB_CampNight_CachedSleepExclusiveDialogs"] = [
            ["NIGHT_TestCachedSleep_33333333-3333-3333-3333-333333333333"],
        ],
        ["DB_CampNight_CancelledBy"] = [
            ["NIGHT_TestSecond_22222222-2222-2222-2222-222222222222", "NIGHT_TestFirst_11111111-1111-1111-1111-111111111111"],
            ["NIGHT_Astarion_Mirror_aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "NIGHT_FakeCanceller_99999999-9999-9999-9999-999999999999"],
        ],
    };
    var summary = StoryRomanceEvaluator.BuildSummaryFromDbs(dbs, srData, "BGO_Main_A");
    Assert(summary["currentAct"]!.Value<double>() == 3, $"Expected currentAct=3 in BGO_Main_A even with INTMAIN camp, got {summary["currentAct"]}");
    var sh = ((JArray)summary["companions"]!).OfType<JObject>().First(c => c["id"]?.Value<string>() == "shadowheart");
    Assert(sh["tierLabel"]?.Value<string>() == "极高", $"Approval 125 must clamp to '极高', got {sh["tierLabel"]}");
    var ast = ((JArray)summary["companions"]!).OfType<JObject>().First(c => c["id"]?.Value<string>() == "astarion");
    Assert(ast["tierLabel"]?.Value<string>() == "敌对", $"Approval -125 must clamp to '敌对', got {ast["tierLabel"]}");
    var laezel = ((JArray)summary["companions"]!).OfType<JObject>().First(c => c["id"]?.Value<string>() == "laezel");
    Assert(laezel["romanceState"]?.Value<string>() == "unrecruited", $"Unrecruited companion must be 'unrecruited', got {laezel["romanceState"]}");
    var queued = ((JArray)summary["queuedNights"]!).OfType<JObject>().Select(x => x["nightId"]?.Value<string>()).ToList();
    Assert(queued.Contains("NIGHT_TestFirst_11111111-1111-1111-1111-111111111111"), "Expected NightFirst queued");
    Assert(queued.Contains("NIGHT_TestCachedSleep_33333333-3333-3333-3333-333333333333"), "CachedSleepExclusiveDialogs night must not be dropped from readyPool");
    Assert(!queued.Contains("NIGHT_TestSecond_22222222-2222-2222-2222-222222222222"), "NightSecond should be cancelled by NightFirst via unidirectional CancelledBy");
    var milestoneKeys = ((JArray)summary["milestones"]!).OfType<JObject>().Select(x => x["key"]?.Value<string>()).ToHashSet(StringComparer.Ordinal);
    Assert(!milestoneKeys.Contains("NIGHT_Astarion_Mirror"), "CancelledBy with UUID suffix must filter short-key milestone NIGHT_Astarion_Mirror");

    // In Act 2, nextThreshold must NOT recommend an expired Act 1 threshold
    var act2Summary = StoryRomanceEvaluator.BuildSummaryFromDbs(dbs, srData, "SCL_Main_A");
    var act2Ast = ((JArray)act2Summary["companions"]!).OfType<JObject>().First(c => c["id"]?.Value<string>() == "astarion");
    var astNext = act2Ast["nextThreshold"] as JObject;
    Assert(astNext != null && astNext["act"]!.Value<double>() >= 2.0, $"Act 2 nextThreshold must not recommend expired Act 1 threshold, got {astNext}");

    var errSummary = StoryRomanceEvaluator.BuildSummaryFromDbs(null, srData, "WLD_Main_A", "corrupt header");
    Assert(errSummary["reason"]!.Value<string>()!.Contains("corrupt header"), "Story load error should be surfaced in reason");
});

Test("Regression: StreamLspkReader rejects truncated zlib payloads and zero-uncompressed non-empty entries", () =>
{
    byte[] rawPayload = Encoding.UTF8.GetBytes(new string('A', 4096));
    byte[] fullZlib;
    using (var zms = new MemoryStream())
    {
        using (var zs = new ZLibStream(zms, CompressionLevel.Optimal, leaveOpen: true))
            zs.Write(rawPayload, 0, rawPayload.Length);
        fullZlib = zms.ToArray();
    }
    // Truncate zlib payload to half length while keeping declared UncompressedSize = 4096
    byte[] truncatedZlib = fullZlib[..(fullZlib.Length / 2)];

    byte[] BuildSingleEntryLspk(string name, byte[] diskBytes, uint uncompSize, byte flags)
    {
        using var ms = new MemoryStream();
        using var bw = new BinaryWriter(ms, Encoding.UTF8, leaveOpen: true);
        bw.Write(new byte[40]);
        long off = ms.Position;
        bw.Write(diskBytes);

        byte[] rawList = new byte[272];
        byte[] nb = Encoding.UTF8.GetBytes(name);
        Array.Copy(nb, 0, rawList, 0, nb.Length);
        BitConverter.GetBytes((uint)((ulong)off & 0xFFFFFFFF)).CopyTo(rawList, 256);
        BitConverter.GetBytes((ushort)(((ulong)off >> 32) & 0xFFFF)).CopyTo(rawList, 260);
        rawList[262] = 0;
        rawList[263] = flags;
        BitConverter.GetBytes((uint)diskBytes.Length).CopyTo(rawList, 264);
        BitConverter.GetBytes(uncompSize).CopyTo(rawList, 268);

        byte[] compList = new byte[LZ4Codec.MaximumOutputSize(rawList.Length)];
        int compLen = LZ4Codec.Encode(rawList, 0, rawList.Length, compList, 0, compList.Length);
        Array.Resize(ref compList, compLen);

        ulong listOff = (ulong)ms.Position;
        bw.Write(1u);
        bw.Write((uint)compList.Length);
        bw.Write(compList);

        ms.Position = 0;
        bw.Write(0x4B50534Cu);
        bw.Write(18u);
        bw.Write(listOff);
        bw.Write((uint)(8 + compList.Length));
        bw.Write((byte)0);
        bw.Write((byte)0);
        bw.Write(new byte[16]);
        bw.Write((ushort)1);
        bw.Flush();
        return ms.ToArray();
    }

    using var truncMs = new MemoryStream(BuildSingleEntryLspk("SaveInfo.json", truncatedZlib, (uint)rawPayload.Length, (byte)CompressionFlags.MethodZlib));
    bool threwTrunc = false;
    try { StreamLspkReader.ReadSelected(truncMs, _ => true); } catch (InvalidDataException) { threwTrunc = true; }
    Assert(threwTrunc, "Expected InvalidDataException on truncated zlib payload");

    using var mismatchMs = new MemoryStream(BuildSingleEntryLspk("SaveInfo.json", rawPayload[..100], (uint)rawPayload.Length, 0));
    bool threwMismatch = false;
    try { StreamLspkReader.ReadSelected(mismatchMs, _ => true); } catch (InvalidDataException) { threwMismatch = true; }
    Assert(threwMismatch, "Expected InvalidDataException when uncompressed entry SizeOnDisk != UncompressedSize");
});

Test("Regression: SaveAnalyzer SafeCoord parses decimal coordinates under comma-decimal culture (de-DE) and BOM SaveInfo.json", () =>
{
    string repoRoot = FindRepoRoot();
    var refs = new SaveRefData(
        JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "game_dict.json"), Encoding.UTF8)),
        JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "guide_checklist.json"), Encoding.UTF8)),
        JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "story_romance.json"), Encoding.UTF8)));

    string saveInfoJson = """
    {
      "Save Name": "CultureTest",
      "Current Level": "WLD_Main_A",
      "Active Party": {
        "Characters": [
          {
            "Origin": "DarkUrge",
            "Name": "TavDE",
            "Level": 4,
            "Position": [-633.910095, 12.5, 421.75],
            "Classes": [{ "Main": "Fighter", "Sub": "BattleMaster", "Level": 4 }]
          }
        ]
      }
    }
    """;
    byte[] saveInfoBytes = [.. Encoding.UTF8.GetPreamble(), .. Encoding.UTF8.GetBytes(saveInfoJson)];

    using var ms = new MemoryStream();
    using var bw = new BinaryWriter(ms, Encoding.UTF8, leaveOpen: true);
    bw.Write(new byte[40]);
    long off = ms.Position;
    bw.Write(saveInfoBytes);

    byte[] rawList = new byte[272];
    byte[] nb = Encoding.UTF8.GetBytes("SaveInfo.json");
    Array.Copy(nb, 0, rawList, 0, nb.Length);
    BitConverter.GetBytes((uint)((ulong)off & 0xFFFFFFFF)).CopyTo(rawList, 256);
    BitConverter.GetBytes((ushort)(((ulong)off >> 32) & 0xFFFF)).CopyTo(rawList, 260);
    rawList[262] = 0;
    rawList[263] = 0;
    BitConverter.GetBytes((uint)saveInfoBytes.Length).CopyTo(rawList, 264);
    BitConverter.GetBytes((uint)saveInfoBytes.Length).CopyTo(rawList, 268);

    byte[] compList = new byte[LZ4Codec.MaximumOutputSize(rawList.Length)];
    int compLen = LZ4Codec.Encode(rawList, 0, rawList.Length, compList, 0, compList.Length);
    Array.Resize(ref compList, compLen);

    ulong listOff = (ulong)ms.Position;
    bw.Write(1u);
    bw.Write((uint)compList.Length);
    bw.Write(compList);
    ms.Position = 0;
    bw.Write(0x4B50534Cu);
    bw.Write(18u);
    bw.Write(listOff);
    bw.Write((uint)(8 + compList.Length));
    bw.Write((byte)0);
    bw.Write((byte)0);
    bw.Write(new byte[16]);
    bw.Write((ushort)1);
    bw.Flush();

    var prevCulture = CultureInfo.CurrentCulture;
    try
    {
        CultureInfo.CurrentCulture = CultureInfo.GetCultureInfo("de-DE");
        ms.Position = 0;
        var outData = SaveAnalyzer.Analyze(ms, refs, "CultureTest.lsv", "CultureTest", "", "TESTKEY000000001");
        var pos = (JArray)outData.Parsed["party"]![0]!["pos"]!;
        Assert(Math.Abs(pos[0]!.Value<double>() - (-633.910095)) < 0.001, $"de-DE SafeCoord X corrupted: {pos[0]}");
        Assert(Math.Abs(pos[2]!.Value<double>() - 421.75) < 0.001, $"de-DE SafeCoord Z corrupted: {pos[2]}");
    }
    finally
    {
        CultureInfo.CurrentCulture = prevCulture;
    }
});

Test("Regression: StoryRomanceEvaluator TUT act=0, _Patch stripping, UUID doneNights, and dead/partnered dating filter", () =>
{
    string repoRoot = FindRepoRoot();
    var srData = JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "story_romance.json"), Encoding.UTF8));
    var tutSummary = StoryRomanceEvaluator.BuildSummaryFromDbs(new Dictionary<string, List<List<object?>>>(), srData, "TUT_Avernus_C");
    Assert(tutSummary["currentAct"]!.Value<double>() == 0, $"TUT_Avernus_C should have currentAct=0, got {tutSummary["currentAct"]}");

    string av = "S_Player_Tav_00000000-0000-0000-0000-000000000001";
    string sh = "S_Player_ShadowHeart_3ed74f06-3c60-42dc-83f6-f034cb47c679";
    string ast = "S_Player_Astarion_c7c13742-bacd-460a-8f65-f864fe41f255";
    string gale = "S_Player_Gale_ad9af97d-75da-406a-ae13-7071c563f604";
    var dbs = new Dictionary<string, List<List<object?>>>(StringComparer.Ordinal)
    {
        ["DB_Avatars"] = [[av]],
        ["DB_Dead"] = [[gale]],
        ["DB_ORI_Partnered"] = [[av, sh]],
        ["DB_ORI_Dating"] = [[av, sh], [av, ast], [av, gale]],
        ["DB_CampNight_Completed"] = [["NIGHT_Astarion_Mirror_11111111-1111-1111-1111-111111111111"]],
        ["DB_CampNight"] = [["NIGHT_Astarion_Mirror_22222222-2222-2222-2222-222222222222", 500]],
        ["DB_CampNight_CFM"] = [["NIGHT_Astarion_Mirror_22222222-2222-2222-2222-222222222222"]],
    };
    var summary = StoryRomanceEvaluator.BuildSummaryFromDbs(dbs, srData, "WLD_Main_A");
    Assert(summary["doubleDatingCapped"]!.Value<bool>() == false, "Dead or already-partnered companions must not trigger doubleDatingCapped");
    Assert(summary["datingCount"]!.Value<int>() == 1, $"Expected datingCount=1 (only Astarion), got {summary["datingCount"]}");
    var queued = ((JArray)summary["queuedNights"]!).OfType<JObject>().Select(x => x["key"]?.Value<string>()).ToList();
    Assert(!queued.Contains("NIGHT_Astarion_Mirror"), "UUID-variant completed night must not re-queue");

    // Dead avatar must NOT wipe companion approvals or romance status
    var deadAvDbs = new Dictionary<string, List<List<object?>>>(StringComparer.Ordinal)
    {
        ["DB_Avatars"] = [[av]],
        ["DB_Dead"] = [[av]],
        ["DB_ApprovalRating"] = [[sh, av, 65L], [ast, av, 40L]],
        ["DB_ORI_Partnered"] = [[av, sh]],
        ["DB_ORI_Dating"] = [[av, ast]]
    };
    var deadAvSummary = StoryRomanceEvaluator.BuildSummaryFromDbs(deadAvDbs, srData, "SCL_Main_A");
    var deadAvComps = ((JArray)deadAvSummary["companions"]!).OfType<JObject>().ToList();
    var shRow = deadAvComps.FirstOrDefault(c => c["id"]?.Value<string>() == "shadowheart");
    var astRow = deadAvComps.FirstOrDefault(c => c["id"]?.Value<string>() == "astarion");
    Assert(shRow != null && shRow["approval"]?.Value<int>() == 65 && shRow["romanceState"]?.Value<string>() == "partnered",
        $"Dead avatar should preserve Shadowheart approval=65 & partnered, got {shRow}");
    Assert(astRow != null && astRow["approval"]?.Value<int>() == 40 && astRow["romanceState"]?.Value<string>() == "dating",
        $"Dead avatar should preserve Astarion approval=40 & dating, got {astRow}");
});

Test("Regression: SaveAnalyzer isolates corrupted meta.lsf, Globals.lsf & StorySave.bin into degradedSections", () =>
{
    string repoRoot = FindRepoRoot();
    var refs = new SaveRefData(
        JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "game_dict.json"), Encoding.UTF8)),
        JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "guide_checklist.json"), Encoding.UTF8)),
        JObject.Parse(File.ReadAllText(Path.Combine(repoRoot, "data", "story_romance.json"), Encoding.UTF8)));

    byte[] saveInfoBytes = Encoding.UTF8.GetBytes("""
    {
      "Save Name": "DegradedTest",
      "Current Level": "WLD_Main_A",
      "Active Party": {
        "Characters": [
          {
            "Origin": "DarkUrge",
            "Name": "Survivor",
            "Level": 5,
            "Position": [10.0, 0.0, 20.0],
            "Classes": [{ "Main": "Fighter", "Sub": "BattleMaster", "Level": 5 }]
          }
        ]
      }
    }
    """);
    byte[] badMeta = Encoding.ASCII.GetBytes("NOT_A_VALID_LSF_META");
    byte[] badGlobals = Encoding.ASCII.GetBytes("NOT_A_VALID_LSF_GLOBALS");
    byte[] badStory = Encoding.ASCII.GetBytes("NOT_A_VALID_STORY_BIN");

    var payloads = new (string Name, byte[] Data)[]
    {
        ("SaveInfo.json", saveInfoBytes),
        ("meta.lsf", badMeta),
        ("Globals.lsf", badGlobals),
        ("StorySave.bin", badStory),
    };

    using var ms = new MemoryStream();
    using var bw = new BinaryWriter(ms, Encoding.UTF8, leaveOpen: true);
    bw.Write(new byte[40]);
    byte[] rawList = new byte[payloads.Length * 272];
    for (int i = 0; i < payloads.Length; i++)
    {
        long off = ms.Position;
        bw.Write(payloads[i].Data);
        int baseOff = i * 272;
        byte[] nb = Encoding.UTF8.GetBytes(payloads[i].Name);
        Array.Copy(nb, 0, rawList, baseOff, nb.Length);
        BitConverter.GetBytes((uint)((ulong)off & 0xFFFFFFFF)).CopyTo(rawList, baseOff + 256);
        BitConverter.GetBytes((ushort)(((ulong)off >> 32) & 0xFFFF)).CopyTo(rawList, baseOff + 260);
        rawList[baseOff + 262] = 0;
        rawList[baseOff + 263] = 0;
        BitConverter.GetBytes((uint)payloads[i].Data.Length).CopyTo(rawList, baseOff + 264);
        BitConverter.GetBytes((uint)payloads[i].Data.Length).CopyTo(rawList, baseOff + 268);
    }
    byte[] compList = new byte[LZ4Codec.MaximumOutputSize(rawList.Length)];
    int compLen = LZ4Codec.Encode(rawList, 0, rawList.Length, compList, 0, compList.Length);
    Array.Resize(ref compList, compLen);
    ulong listOff = (ulong)ms.Position;
    bw.Write((uint)payloads.Length);
    bw.Write((uint)compList.Length);
    bw.Write(compList);
    ms.Position = 0;
    bw.Write(0x4B50534Cu);
    bw.Write(18u);
    bw.Write(listOff);
    bw.Write((uint)(8 + compList.Length));
    bw.Write((byte)0);
    bw.Write((byte)0);
    bw.Write(new byte[16]);
    bw.Write((ushort)1);
    bw.Flush();

    ms.Position = 0;
    var outData = SaveAnalyzer.Analyze(ms, refs, "DegradedTest.lsv", "DegradedTest", "", "DEGRADEDKEY00001");
    Assert(outData.Parsed["saveName"]?.Value<string>() == "DegradedTest", "Degraded save should still preserve SaveInfo saveName");
    Assert((outData.Parsed["party"] as JArray)?.Count == 1, "Degraded save should still preserve party from SaveInfo");
    Assert(outData.Parsed["hasEquippedDetection"]?.Value<bool>() == false, "Degraded Globals must yield hasEquippedDetection=false");
    Assert(outData.Parsed["storyRomance"]?["available"]?.Value<bool>() == false, "Corrupted StorySave must yield storyRomance.available=false");
    var degraded = (outData.Parsed["degradedSections"] as JArray)?.OfType<JObject>().Select(x => x["section"]?.Value<string>()).ToHashSet(StringComparer.Ordinal) ?? [];
    Assert(degraded.Contains("meta") && degraded.Contains("globals"), $"Expected meta & globals in degradedSections, got [{string.Join(",", degraded)}]");
});

Test("Regression: Milestones empty extraQuests.doneSteps requires completed status and clears stale active evidence", () =>
{
    var miniDict = new JObject
    {
        ["quests"] = new JObject
        {
            ["Q_MAIN"] = new JObject { ["title"] = "MainQuest", ["steps"] = new JObject() },
            ["Q_ACTIVE"] = new JObject { ["title"] = "ActiveExtra", ["steps"] = new JObject() },
            ["Q_DONE"] = new JObject { ["title"] = "DoneExtra", ["steps"] = new JObject() },
        },
        ["itemsByStats"] = new JObject(),
        ["itemsByTpl"] = new JObject(),
        ["charsByTpl"] = new JObject(),
    };
    var miniGuide = new JObject
    {
        ["milestones"] = new JArray
        {
            new JObject
            {
                ["id"] = "ms_active_extra_should_not_complete",
                ["act"] = "Act 1",
                ["name"] = "ExtraActiveTest",
                ["extraQuests"] = new JArray { new JObject { ["questId"] = "Q_ACTIVE" } },
            },
            new JObject
            {
                ["id"] = "ms_upgraded_clears_active_evidence",
                ["act"] = "Act 1",
                ["name"] = "UpgradeCleanupTest",
                ["questId"] = "Q_MAIN",
                ["doneSteps"] = new JArray { "UNREACHED_STEP" },
                ["extraQuests"] = new JArray { new JObject { ["questId"] = "Q_DONE" } },
            },
        },
        ["permaBonuses"] = new JArray(),
        ["builds"] = new JArray(),
        ["missableGates"] = new JArray(),
    };
    var miniStory = new JObject
    {
        ["companions"] = new JArray(),
        ["campNights"] = new JArray(),
        ["camps"] = new JObject(),
    };
    var refs = new SaveRefData(miniDict, miniGuide, miniStory);

    // Build authentic BG3 Globals.lsf via LSXReader -> LSFWriter containing Q_MAIN (active), Q_ACTIVE (active), Q_DONE (completed)
    string lsxXml = """
    <?xml version="1.0" encoding="utf-8"?>
    <save>
      <version major="4" minor="0" revision="9" build="0" lslib_meta="v1,bswap_guids" />
      <region id="Journal">
        <node id="Journal">
          <children>
            <node id="QuestCategories">
              <children>
                <node id="QuestCategory">
                  <attribute id="QuestID" type="FixedString" value="Q_DONE" />
                  <attribute id="CategoryID" type="FixedString" value="CompletedQuests" />
                </node>
              </children>
            </node>
            <node id="Quests">
              <children>
                <node id="Quests">
                  <children>
                    <node id="QuestsProgress">
                      <attribute id="MapKey" type="FixedString" value="Q_MAIN" />
                      <children>
                        <node id="MapValue">
                          <children>
                            <node id="Quest">
                              <attribute id="QuestUnlocked" type="bool" value="true" />
                              <attribute id="QuestDisabled" type="bool" value="false" />
                              <attribute id="UnlockedByStepID" type="FixedString" value="STEP_IN_PROGRESS" />
                            </node>
                          </children>
                        </node>
                      </children>
                    </node>
                    <node id="QuestsProgress">
                      <attribute id="MapKey" type="FixedString" value="Q_ACTIVE" />
                      <children>
                        <node id="MapValue">
                          <children>
                            <node id="Quest">
                              <attribute id="QuestUnlocked" type="bool" value="true" />
                              <attribute id="QuestDisabled" type="bool" value="false" />
                              <attribute id="UnlockedByStepID" type="FixedString" value="STEP_ACTIVE" />
                            </node>
                          </children>
                        </node>
                      </children>
                    </node>
                    <node id="QuestsProgress">
                      <attribute id="MapKey" type="FixedString" value="Q_DONE" />
                      <children>
                        <node id="MapValue">
                          <children>
                            <node id="Quest">
                              <attribute id="QuestUnlocked" type="bool" value="true" />
                              <attribute id="QuestDisabled" type="bool" value="false" />
                              <attribute id="UnlockedByStepID" type="FixedString" value="STEP_FINISHED" />
                            </node>
                          </children>
                        </node>
                      </children>
                    </node>
                  </children>
                </node>
              </children>
            </node>
          </children>
        </node>
      </region>
    </save>
    """;
    Resource gRes;
    using (var xms = new MemoryStream(Encoding.UTF8.GetBytes(lsxXml), writable: false))
    using (var xr = new LSXReader(xms))
    {
        gRes = xr.Read();
    }

    byte[] globalsBytes;
    using (var lsfMs = new MemoryStream())
    {
        var writer = new LSFWriter(lsfMs)
        {
            Version = LSLib.LS.Enums.LSFVersion.VerBG3,
            Compression = CompressionMethod.None,
        };
        writer.Write(gRes);
        globalsBytes = lsfMs.ToArray();
    }

    byte[] saveInfoBytes = Encoding.UTF8.GetBytes("""{"Save Name":"MilestoneTest","Current Level":"WLD_Main_A","Active Party":{"Characters":[]}}""");
    var payloads = new (string Name, byte[] Data)[] { ("SaveInfo.json", saveInfoBytes), ("Globals.lsf", globalsBytes) };
    using var ms = new MemoryStream();
    using var bw = new BinaryWriter(ms, Encoding.UTF8, leaveOpen: true);
    bw.Write(new byte[40]);
    byte[] rawList = new byte[payloads.Length * 272];
    for (int i = 0; i < payloads.Length; i++)
    {
        long off = ms.Position;
        bw.Write(payloads[i].Data);
        int baseOff = i * 272;
        byte[] nb = Encoding.UTF8.GetBytes(payloads[i].Name);
        Array.Copy(nb, 0, rawList, baseOff, nb.Length);
        BitConverter.GetBytes((uint)((ulong)off & 0xFFFFFFFF)).CopyTo(rawList, baseOff + 256);
        BitConverter.GetBytes((ushort)(((ulong)off >> 32) & 0xFFFF)).CopyTo(rawList, baseOff + 260);
        rawList[baseOff + 262] = 0;
        rawList[baseOff + 263] = 0;
        BitConverter.GetBytes((uint)payloads[i].Data.Length).CopyTo(rawList, baseOff + 264);
        BitConverter.GetBytes((uint)payloads[i].Data.Length).CopyTo(rawList, baseOff + 268);
    }
    byte[] compList = new byte[LZ4Codec.MaximumOutputSize(rawList.Length)];
    int compLen = LZ4Codec.Encode(rawList, 0, rawList.Length, compList, 0, compList.Length);
    Array.Resize(ref compList, compLen);
    ulong listOff = (ulong)ms.Position;
    bw.Write((uint)payloads.Length);
    bw.Write((uint)compList.Length);
    bw.Write(compList);
    ms.Position = 0;
    bw.Write(0x4B50534Cu);
    bw.Write(18u);
    bw.Write(listOff);
    bw.Write((uint)(8 + compList.Length));
    bw.Write((byte)0);
    bw.Write((byte)0);
    bw.Write(new byte[16]);
    bw.Write((ushort)1);
    bw.Flush();

    ms.Position = 0;
    var res = SaveAnalyzer.Analyze(ms, refs, "MilestoneTest.lsv", "MilestoneTest", "", "MSKEY00000000001");
    Assert((res.Parsed["degradedSections"] as JArray)?.Count == 0, $"Synthetic Globals.lsf must not degrade: {res.Parsed["degradedSections"]}");
    Assert((res.Parsed["quests"] as JArray)?.Count == 3, $"Expected 3 quests parsed from synthetic Globals.lsf, got {(res.Parsed["quests"] as JArray)?.Count}");
    var msArr = (JArray)res.Parsed["milestones"]!;
    var m1 = msArr.OfType<JObject>().First(x => x["id"]?.Value<string>() == "ms_active_extra_should_not_complete");
    Assert(m1["state"]?.Value<string>() != "completed", $"Active extraQuest without doneSteps must NOT mark completed, got {m1["state"]}");
    var m2 = msArr.OfType<JObject>().First(x => x["id"]?.Value<string>() == "ms_upgraded_clears_active_evidence");
    Assert(m2["state"]?.Value<string>() == "completed", $"Completed extraQuest must mark completed, got {m2["state"]}");
    var m2Ev = ((JArray)m2["evidence"]!).Select(x => x.Value<string>() ?? "").ToList();
    Assert(!m2Ev.Any(e => e.StartsWith("进行中 (", StringComparison.Ordinal)), $"Completed milestone must clear stale active evidence, got [{string.Join(", ", m2Ev)}]");
    Assert(m2Ev.Any(e => e.Contains("Q_DONE", StringComparison.Ordinal)), $"Completed milestone must retain completion evidence, got [{string.Join(", ", m2Ev)}]");
});

Test("SaveAnalyzer.Analyze supports skipStory degraded mode and emits ordered sub-stage callbacks with entry sizes", () =>
{
    var refs = new SaveRefData(
        new JObject
        {
            ["quests"] = new JObject(),
            ["itemsByStats"] = new JObject(),
            ["itemsByTpl"] = new JObject(),
            ["charsByTpl"] = new JObject(),
        },
        new JObject
        {
            ["permaBonuses"] = new JArray(),
            ["milestones"] = new JArray(),
            ["missableGates"] = new JArray(),
            ["bossTips"] = new JArray(),
            ["fatalChoices"] = new JArray(),
        },
        new JObject
        {
            ["camps"] = new JObject(),
            ["campNights"] = new JArray(),
            ["companions"] = new JArray(),
        });

    string lsxXml = """
    <?xml version="1.0" encoding="utf-8"?>
    <save>
      <version major="4" minor="0" revision="9" build="331" />
      <region id="Quests">
        <node id="root" />
      </region>
    </save>
    """;
    Resource gRes;
    using (var xms = new MemoryStream(Encoding.UTF8.GetBytes(lsxXml), writable: false))
    using (var xr = new LSXReader(xms))
    {
        gRes = xr.Read();
    }
    byte[] globalsBytes;
    using (var lsfMs = new MemoryStream())
    {
        var writer = new LSFWriter(lsfMs)
        {
            Version = LSLib.LS.Enums.LSFVersion.VerBG3,
            Compression = CompressionMethod.None,
        };
        writer.Write(gRes);
        globalsBytes = lsfMs.ToArray();
    }

    byte[] saveInfoBytes = Encoding.UTF8.GetBytes("""{"Save Name":"SkipStoryTest","Current Level":"WLD_Main_A","Active Party":{"Characters":[]}}""");
    // Deliberately malformed StorySave.bin payload to verify skipStory never extracts/parses it
    byte[] badStoryBytes = new byte[4096];
    Array.Fill(badStoryBytes, (byte)0x5A);

    var payloads = new (string Name, byte[] Data)[]
    {
        ("SaveInfo.json", saveInfoBytes),
        ("Globals.lsf", globalsBytes),
        ("StorySave.bin", badStoryBytes),
    };
    using var ms = new MemoryStream();
    using var bw = new BinaryWriter(ms, Encoding.UTF8, leaveOpen: true);
    bw.Write(new byte[40]);
    byte[] rawList = new byte[payloads.Length * 272];
    for (int i = 0; i < payloads.Length; i++)
    {
        long off = ms.Position;
        bw.Write(payloads[i].Data);
        int baseOff = i * 272;
        byte[] nb = Encoding.UTF8.GetBytes(payloads[i].Name);
        Array.Copy(nb, 0, rawList, baseOff, nb.Length);
        BitConverter.GetBytes((uint)((ulong)off & 0xFFFFFFFF)).CopyTo(rawList, baseOff + 256);
        BitConverter.GetBytes((ushort)(((ulong)off >> 32) & 0xFFFF)).CopyTo(rawList, baseOff + 260);
        rawList[baseOff + 262] = 0;
        rawList[baseOff + 263] = 0;
        BitConverter.GetBytes((uint)payloads[i].Data.Length).CopyTo(rawList, baseOff + 264);
        BitConverter.GetBytes((uint)payloads[i].Data.Length).CopyTo(rawList, baseOff + 268);
    }
    byte[] compList = new byte[LZ4Codec.MaximumOutputSize(rawList.Length)];
    int compLen = LZ4Codec.Encode(rawList, 0, rawList.Length, compList, 0, compList.Length);
    Array.Resize(ref compList, compLen);
    ulong listOff = (ulong)ms.Position;
    bw.Write((uint)payloads.Length);
    bw.Write((uint)compList.Length);
    bw.Write(compList);
    ms.Position = 0;
    bw.Write(0x4B50534Cu);
    bw.Write(18u);
    bw.Write(listOff);
    bw.Write((uint)(8 + compList.Length));
    bw.Write((byte)0);
    bw.Write((byte)0);
    bw.Write(new byte[16]);
    bw.Write((ushort)1);
    bw.Flush();

    var skipStages = new List<string>();
    long seenGlobals = 0, seenStory = 0;
    ms.Position = 0;
    var skipRes = SaveAnalyzer.Analyze(
        ms, refs, "SkipStoryTest.lsv", "SkipStoryTest", "", "SKIP000000000001",
        skipStory: true,
        onStage: (st, gSz, sSz) =>
        {
            skipStages.Add(st);
            if (gSz > 0) seenGlobals = gSz;
            if (sSz > 0) seenStory = sSz;
        });

    Assert(string.Join(",", skipStages) == "unpack,globals,evaluate", $"Expected unpack,globals,evaluate when skipStory=true, got {string.Join(",", skipStages)}");
    Assert(seenGlobals == globalsBytes.Length && skipRes.GlobalsBytes == globalsBytes.Length, $"GlobalsBytes mismatch: {seenGlobals}/{skipRes.GlobalsBytes}");
    Assert(seenStory == badStoryBytes.Length && skipRes.StoryBytes == badStoryBytes.Length, $"StoryBytes mismatch: {seenStory}/{skipRes.StoryBytes}");
    var sr = (JObject)skipRes.Parsed["storyRomance"]!;
    Assert(sr["available"]?.Value<bool>() == false, "storyRomance.available must be false when skipped");
    Assert(sr["skipped"]?.Value<bool>() == true, "storyRomance.skipped must be true when skipped");
    Assert(!string.IsNullOrEmpty(sr["reasonEn"]?.Value<string>()), "storyRomance.reasonEn must be populated when skipped");
    var deg = (JArray)skipRes.Parsed["degradedSections"]!;
    Assert(deg.OfType<JObject>().Any(x => x["section"]?.Value<string>() == "story" && x["reason"]?.Value<string>() == "skipped_by_user"), "degradedSections must record story skipped_by_user");

    var fullStages = new List<string>();
    ms.Position = 0;
    var fullRes = SaveAnalyzer.Analyze(
        ms, refs, "SkipStoryTest.lsv", "SkipStoryTest", "", "SKIP000000000002",
        skipStory: false,
        onStage: (st, _, _) => fullStages.Add(st));
    Assert(string.Join(",", fullStages) == "unpack,globals,story,evaluate", $"Expected unpack,globals,story,evaluate when skipStory=false, got {string.Join(",", fullStages)}");
    var srFull = (JObject)fullRes.Parsed["storyRomance"]!;
    Assert(srFull["available"]?.Value<bool>() == false && srFull["skipped"]?.Value<bool>() == false, "Corrupt StorySave.bin should degrade with skipped=false");
});

if (failed > 0)
{
    Console.Error.WriteLine($"Bg3SaveCore.Tests FAILED ({passed} passed, {failed} failed).");
    return 1;
}
Console.WriteLine($"Bg3SaveCore.Tests PASSED ({passed} tests).");
return 0;
