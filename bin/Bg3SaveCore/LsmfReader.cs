using System.Text;

namespace Bg3SaveCore;

public sealed record EquipSlotMeta(string Zh, string En, string Key, int Order);
public sealed record ClassSplitMeta(string ClassGuid, string SubclassGuid, int Level);
public sealed record ChosenFeatMeta(int Level, string FeatGuid, int[] AbilityAdds);

public sealed class NewAgeData
{
    public Dictionary<string, Queue<EquipSlotMeta>> EquippedByEntityAndItem { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, Queue<EquipSlotMeta>> EquippedByOwnerAndItem { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, string> DisplayNamesByEntityGuid { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, int[]> StatsByEntityGuid { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, int[]> BaseAbilitiesByEntityGuid { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, List<ClassSplitMeta>> ClassSplitsByEntityGuid { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, List<ChosenFeatMeta>> ChosenFeatsByEntityGuid { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, List<string>> ScriptPassivesByEntityGuid { get; } = new(StringComparer.OrdinalIgnoreCase);
    public bool HasWieldingComponent { get; set; }
}

public static class LsmfReader
{
    private const int BaseOffset = 48;

    private static readonly Dictionary<int, EquipSlotMeta> SlotMetaMap = new()
    {
        [0]  = new EquipSlotMeta("头盔", "Helmet", "head", 1),
        [2]  = new EquipSlotMeta("披风", "Cloak", "cloak", 2),
        [1]  = new EquipSlotMeta("护甲", "Armor", "armor", 3),
        [10] = new EquipSlotMeta("手套", "Gloves", "gloves", 4),
        [9]  = new EquipSlotMeta("鞋子", "Boots", "boots", 5),
        [11] = new EquipSlotMeta("项链", "Amulet", "amulet", 6),
        [7]  = new EquipSlotMeta("戒指 1", "Ring 1", "ring1", 7),
        [12] = new EquipSlotMeta("戒指 2", "Ring 2", "ring2", 8),
        [3]  = new EquipSlotMeta("主手", "Main Hand", "main", 9),
        [4]  = new EquipSlotMeta("副手", "Off Hand", "off", 10),
        [5]  = new EquipSlotMeta("远程", "Ranged", "ranged", 11),
        [6]  = new EquipSlotMeta("远程副手", "Ranged Off-Hand", "rangedOff", 12),
        [16] = new EquipSlotMeta("乐器", "Instrument", "instrument", 13),
    };

    private static string ReadLsmfGuidStr(byte[] b, int offset)
    {
        if (offset < 0 || offset + 16 > b.Length) return "";
        byte[] d = new byte[16];
        Array.Copy(b, offset, d, 0, 8);
        for (int k = 8; k < 16; k += 2)
        {
            d[k] = b[offset + k + 1];
            d[k + 1] = b[offset + k];
        }
        return new Guid(d).ToString();
    }

    private sealed record CompMeta(int Idx, int ElementSize, int Count, int DataOff);

    public static NewAgeData? Parse(byte[]? b)
    {
        if (b == null || b.Length < 64) return null;
        if (b[0] != 0x4C || b[1] != 0x53 || b[2] != 0x4D || b[3] != 0x46) return null; // "LSMF"

        try
        {
            ulong blockOff = BitConverter.ToUInt64(b, 16);
            uint nameSz = BitConverter.ToUInt32(b, 32);
            int cnt = BitConverter.ToUInt16(b, 36);
            if (cnt <= 0) return null;

            if (blockOff > (ulong)(b.Length - BaseOffset)) return null;
            long nameBaseLong = BaseOffset + (long)blockOff;
            long compBaseLong = nameBaseLong + nameSz;
            if (nameBaseLong < BaseOffset || compBaseLong < nameBaseLong || compBaseLong > b.Length) return null;
            int nameBase = (int)nameBaseLong;
            int compBase = (int)compBaseLong;

            var wantedNames = new HashSet<string>(StringComparer.Ordinal)
            {
                "core.v0.Level",
                "core.v0.EntityId",
                "game.templates.v0.TemplateComponent",
                "game.inventory.v0.WieldingComponent",
                "game.inventory.v0.MemberComponent",
                "game.display_names.v2.Component",
                "game.character_creation.v1.CharacterCreationStatsComponent",
                "game.character_creation.v2.AbilityBonusSelector",
                "game.character_creation.v2.AbilitySelector",
                "game.progression.v3.LevelUpComponent",
                "game.stats.v3.StatsComponent",
                "game.stats.v0.ClassesComponent",
                "game.passives.v0.ScriptPassivesComponent",
            };

            var compByName = new Dictionary<string, CompMeta>(StringComparer.Ordinal);
            var wantedIdxSet = new HashSet<int>();
            for (int i = 0; i < cnt; i++)
            {
                long offLong = (long)compBase + (long)i * 48;
                if (offLong < compBase || offLong + 48 > b.Length) break;
                int off = (int)offLong;
                ulong nOffU = BitConverter.ToUInt64(b, off);
                uint nLenU = BitConverter.ToUInt32(b, off + 8);
                if (nLenU == 0 || nLenU > 4096 || nOffU > (ulong)(b.Length - nameBase)) continue;
                int nOff = (int)nOffU;
                int nLen = (int)nLenU;
                if ((long)nameBase + nOff + nLen > b.Length) continue;
                string name = Encoding.ASCII.GetString(b, nameBase + nOff, Math.Min(nLen, 200));
                if (wantedNames.Contains(name))
                {
                    uint eszU = BitConverter.ToUInt32(b, off + 24);
                    ulong ecntU = BitConverter.ToUInt64(b, off + 32);
                    ulong doffRel = BitConverter.ToUInt64(b, off + 40);
                    if (eszU > 65536 || ecntU > 5_000_000 || doffRel > (ulong)(b.Length - BaseOffset)) continue;
                    int esz = (int)eszU;
                    int ecnt = (int)ecntU;
                    int doff = BaseOffset + (int)doffRel;
                    compByName[name] = new CompMeta(i, esz, ecnt, doff);
                    wantedIdxSet.Add(i);
                }
            }

            if (!compByName.TryGetValue("core.v0.Level", out var lvl) ||
                !compByName.TryGetValue("core.v0.EntityId", out var eidComp) ||
                !compByName.TryGetValue("game.templates.v0.TemplateComponent", out var tc))
            {
                return null;
            }
            compByName.TryGetValue("game.inventory.v0.WieldingComponent", out var wgc);
            compByName.TryGetValue("game.inventory.v0.MemberComponent", out var mc);

            if (lvl.DataOff < BaseOffset || lvl.DataOff + 32 > b.Length) return null;
            ulong omStartRel = BitConverter.ToUInt64(b, lvl.DataOff + 16);
            ulong omEndRel = BitConverter.ToUInt64(b, lvl.DataOff + 24);
            if (omStartRel > (ulong)(b.Length - BaseOffset) || omEndRel > (ulong)(b.Length - BaseOffset) || omEndRel < omStartRel)
                return null;
            int omStart = BaseOffset + (int)omStartRel;
            int omEnd = BaseOffset + (int)omEndRel;
            int omCount = (omEnd - omStart) / 32;
            var compEntities = new Dictionary<int, int[]>();
            long totalOwnershipInts = 0;
            const long MaxTotalOwnershipInts = 20_000_000;
            for (int j = 0; j < omCount; j++)
            {
                int p = omStart + j * 32;
                if (p + 32 > b.Length) break;
                ulong idxStart = BitConverter.ToUInt64(b, p);
                ulong cIdxU64 = BitConverter.ToUInt64(b, p + 16);
                ulong eCntU64 = BitConverter.ToUInt64(b, p + 24);
                if (idxStart != ulong.MaxValue && cIdxU64 != ulong.MaxValue && eCntU64 > 0 && eCntU64 <= 5_000_000 && cIdxU64 < (ulong)cnt)
                {
                    int cIdx = (int)cIdxU64;
                    if (wantedIdxSet.Contains(cIdx) && !compEntities.ContainsKey(cIdx))
                    {
                        if (idxStart > (ulong)(b.Length - BaseOffset)) continue;
                        long basePLong = BaseOffset + (long)idxStart;
                        long byteLen = (long)eCntU64 * 4;
                        if (basePLong < BaseOffset || basePLong + byteLen > b.Length) continue;
                        int eCnt = (int)eCntU64;
                        if (totalOwnershipInts + eCnt > MaxTotalOwnershipInts) break;
                        totalOwnershipInts += eCnt;
                        int[] arr = new int[eCnt];
                        int baseP = (int)basePLong;
                        for (int k = 0; k < eCnt; k++) arr[k] = BitConverter.ToInt32(b, baseP + k * 4);
                        compEntities[cIdx] = arr;
                    }
                }
            }

            if (!compEntities.TryGetValue(tc.Idx, out int[]? tcOwners)) return null;
            var entToTpl = new Dictionary<int, string>();
            for (int k = 0; k < tc.Count && k < tcOwners.Length; k++)
            {
                int eIdx = tcOwners[k];
                long pLong = (long)tc.DataOff + (long)k * tc.ElementSize;
                if (tc.ElementSize < 12 || pLong < BaseOffset || pLong + 12 > b.Length) break;
                int p = (int)pLong;
                ulong strRel = BitConverter.ToUInt64(b, p);
                uint strLenU = BitConverter.ToUInt32(b, p + 8);
                if (strLenU > 0 && strLenU <= 4096 && strRel <= (ulong)(b.Length - BaseOffset))
                {
                    long strOffLong = BaseOffset + (long)strRel;
                    if (strOffLong + strLenU <= b.Length)
                        entToTpl[eIdx] = Encoding.ASCII.GetString(b, (int)strOffLong, (int)strLenU).ToLowerInvariant();
                }
            }

            var guidToEnt = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
            var entToGuid = new Dictionary<int, string>();
            if (eidComp.ElementSize >= 16)
            {
                for (int k = 0; k < eidComp.Count; k++)
                {
                    long epLong = (long)eidComp.DataOff + (long)k * eidComp.ElementSize;
                    if (epLong < BaseOffset || epLong + 16 > b.Length) break;
                    string g = ReadLsmfGuidStr(b, (int)epLong);
                    if (string.IsNullOrEmpty(g)) continue;
                    entToGuid[k] = g;
                    if (!guidToEnt.ContainsKey(g))
                        guidToEnt[g] = k;
                    else if (!entToTpl.ContainsKey(guidToEnt[g]) && entToTpl.ContainsKey(k))
                        guidToEnt[g] = k;
                }
            }

            var result = new NewAgeData();
            static bool IsUsableCustomName(string? txt)
            {
                if (string.IsNullOrWhiteSpace(txt)) return false;
                string s = txt.Trim();
                if (s.Equals("Generic", StringComparison.OrdinalIgnoreCase) ||
                    s.Equals("Custom", StringComparison.OrdinalIgnoreCase) ||
                    s.Equals("Custom Character", StringComparison.OrdinalIgnoreCase) ||
                    s.Equals("DarkUrge", StringComparison.OrdinalIgnoreCase))
                    return false;
                if (s.Length >= 10 && s[0] == 'h' && s.Contains('g') && System.Text.RegularExpressions.Regex.IsMatch(s, @"^h[0-9a-f]{8}g[0-9a-f]{4}g", System.Text.RegularExpressions.RegexOptions.IgnoreCase))
                    return false;
                return true;
            }

            // Extract DisplayNameTS spans for character/entity custom names (Co-op Player 2..4 disambiguation)
            if (compByName.TryGetValue("game.display_names.v2.Component", out var dnComp) &&
                dnComp.ElementSize >= 16 &&
                compEntities.TryGetValue(dnComp.Idx, out int[]? dnOwners))
            {
                ulong maxRel = (ulong)(b.Length - BaseOffset);
                for (int k = 0; k < dnComp.Count && k < dnOwners.Length; k++)
                {
                    long pLong = (long)dnComp.DataOff + (long)k * dnComp.ElementSize;
                    if (pLong < BaseOffset || pLong + 16 > b.Length) break;
                    int p = (int)pLong;
                    ulong tsStart = BitConverter.ToUInt64(b, p);
                    ulong tsEnd = BitConverter.ToUInt64(b, p + 8);
                    if (tsStart == 0 || tsEnd <= tsStart || tsStart >= maxRel || tsEnd > maxRel || (tsEnd - tsStart) > 65536) continue;
                    int ent = dnOwners[k];
                    if (!entToGuid.TryGetValue(ent, out string? g) || string.IsNullOrEmpty(g)) continue;

                    for (ulong off = tsStart; off + 32 <= tsEnd; off += 32)
                    {
                        long absLong = BaseOffset + (long)off;
                        if (absLong < BaseOffset || absLong + 32 > b.Length) break;
                        int abs = (int)absLong;
                        ulong strOff = BitConverter.ToUInt64(b, abs + 16);
                        uint strLen = BitConverter.ToUInt32(b, abs + 24);
                        if (strLen > 0 && strLen < 256 && strOff <= maxRel)
                        {
                            long strAbs = BaseOffset + (long)strOff;
                            if (strAbs >= BaseOffset && strAbs + strLen <= b.Length)
                            {
                                string txt = Encoding.UTF8.GetString(b, (int)strAbs, (int)strLen).TrimEnd('\0').Trim();
                                if (IsUsableCustomName(txt))
                                {
                                    result.DisplayNamesByEntityGuid[g] = txt;
                                    break;
                                }
                            }
                        }
                    }
                }
            }

            // Fallback: CharacterCreationStatsComponent stores the custom character name at offset +56
            if (compByName.TryGetValue("game.character_creation.v1.CharacterCreationStatsComponent", out var ccComp) &&
                ccComp.ElementSize >= 72 &&
                compEntities.TryGetValue(ccComp.Idx, out int[]? ccOwners))
            {
                ulong maxRel = (ulong)(b.Length - BaseOffset);
                for (int k = 0; k < ccComp.Count && k < ccOwners.Length; k++)
                {
                    int ent = ccOwners[k];
                    if (!entToGuid.TryGetValue(ent, out string? g) || string.IsNullOrEmpty(g)) continue;
                    if (result.DisplayNamesByEntityGuid.ContainsKey(g)) continue;
                    long pLong = (long)ccComp.DataOff + (long)k * ccComp.ElementSize;
                    if (pLong < BaseOffset || pLong + 72 > b.Length) break;
                    int p = (int)pLong;
                    ulong strOff = BitConverter.ToUInt64(b, p + 56);
                    uint strLen = BitConverter.ToUInt32(b, p + 64);
                    if (strLen > 0 && strLen < 256 && strOff > 0 && strOff <= maxRel)
                    {
                        long strAbs = BaseOffset + (long)strOff;
                        if (strAbs >= BaseOffset && strAbs + strLen <= b.Length)
                        {
                            string txt = Encoding.UTF8.GetString(b, (int)strAbs, (int)strLen).TrimEnd('\0').Trim();
                            if (IsUsableCustomName(txt))
                                result.DisplayNamesByEntityGuid[g] = txt;
                        }
                    }
                }
            }

            var entToSlot = new Dictionary<int, int>();
            if (mc != null && mc.ElementSize >= 8 && compEntities.TryGetValue(mc.Idx, out int[]? mcOwners))
            {
                for (int k = 0; k < mc.Count && k < mcOwners.Length; k++)
                {
                    int eIdx = mcOwners[k];
                    long mp = (long)mc.DataOff + (long)k * mc.ElementSize;
                    if (mp < BaseOffset || mp + 8 > b.Length) break;
                    ulong mdRelOff = BitConverter.ToUInt64(b, (int)mp);
                    if (mdRelOff > (ulong)(b.Length - BaseOffset)) continue;
                    long mdAbs = BaseOffset + (long)mdRelOff;
                    if (mdAbs >= BaseOffset && mdAbs + 10 <= b.Length)
                        entToSlot[eIdx] = BitConverter.ToInt16(b, (int)mdAbs + 8);
                }
            }

            if (wgc != null && wgc.ElementSize >= 8)
            {
                result.HasWieldingComponent = (wgc.Count == 0) || compEntities.ContainsKey(wgc.Idx);
            }
            if (wgc != null && wgc.ElementSize >= 8 && compEntities.TryGetValue(wgc.Idx, out int[]? wgcOwners))
            {
                for (int k = 0; k < wgc.Count && k < wgcOwners.Length; k++)
                {
                    int itemEnt = wgcOwners[k];
                    long wp = (long)wgc.DataOff + (long)k * wgc.ElementSize;
                    if (wp < BaseOffset || wp + 8 > b.Length) break;
                    ulong wRefRel = BitConverter.ToUInt64(b, (int)wp);
                    if (wRefRel > (ulong)(b.Length - BaseOffset)) continue;
                    long wAbs = BaseOffset + (long)wRefRel;
                    if (wAbs < BaseOffset || wAbs + 16 > b.Length) continue;
                    string wGuid = ReadLsmfGuidStr(b, (int)wAbs);
                    if (string.IsNullOrEmpty(wGuid) || !guidToEnt.TryGetValue(wGuid, out int wEnt)) continue;
                    if (!entToTpl.TryGetValue(wEnt, out string? wTpl) || !entToTpl.TryGetValue(itemEnt, out string? iTpl)) continue;
                    if (!entToSlot.TryGetValue(itemEnt, out int slotNum) || !SlotMetaMap.TryGetValue(slotNum, out var slotMeta)) continue;

                    string entityKey = $"{wGuid}|{iTpl}";
                    if (!result.EquippedByEntityAndItem.TryGetValue(entityKey, out var eq))
                    {
                        eq = new Queue<EquipSlotMeta>();
                        result.EquippedByEntityAndItem[entityKey] = eq;
                    }
                    eq.Enqueue(slotMeta);

                    string tplKey = $"{wTpl}|{iTpl}";
                    if (!result.EquippedByOwnerAndItem.TryGetValue(tplKey, out var tq))
                    {
                        tq = new Queue<EquipSlotMeta>();
                        result.EquippedByOwnerAndItem[tplKey] = tq;
                    }
                    tq.Enqueue(slotMeta);
                }
            }

            // Extract live 6-stat ability scores [STR, DEX, CON, INT, WIS, CHA] + proficiency bonus
            if (compByName.TryGetValue("game.stats.v3.StatsComponent", out var stComp) &&
                stComp.ElementSize >= 36 &&
                compEntities.TryGetValue(stComp.Idx, out int[]? stOwners))
            {
                for (int k = 0; k < stComp.Count && k < stOwners.Length; k++)
                {
                    int ent = stOwners[k];
                    if (!entToGuid.TryGetValue(ent, out string? g) || string.IsNullOrEmpty(g)) continue;
                    long pLong = (long)stComp.DataOff + (long)k * stComp.ElementSize;
                    if (pLong < BaseOffset || pLong + 36 > b.Length) break;
                    int p = (int)pLong;
                    int[] vals = new int[7];
                    bool sane = true;
                    for (int a = 0; a < 6; a++)
                    {
                        int v = BitConverter.ToInt32(b, p + 8 + a * 4);
                        if (v < 1 || v > 40) { sane = false; break; }
                        vals[a] = v;
                    }
                    if (!sane) continue;
                    int prof = BitConverter.ToInt32(b, p + 32);
                    vals[6] = (prof >= 1 && prof <= 10) ? prof : 2;
                    result.StatsByEntityGuid[g] = vals;
                }
            }

            // Extract exact per-class level splits (40 bytes per entry: ClassGuid(16), SubclassGuid(16), Level(int32))
            if (compByName.TryGetValue("game.stats.v0.ClassesComponent", out var clComp) &&
                clComp.ElementSize >= 16 &&
                compEntities.TryGetValue(clComp.Idx, out int[]? clOwners))
            {
                ulong maxRel = (ulong)(b.Length - BaseOffset);
                for (int k = 0; k < clComp.Count && k < clOwners.Length; k++)
                {
                    int ent = clOwners[k];
                    if (!entToGuid.TryGetValue(ent, out string? g) || string.IsNullOrEmpty(g)) continue;
                    long pLong = (long)clComp.DataOff + (long)k * clComp.ElementSize;
                    if (pLong < BaseOffset || pLong + 16 > b.Length) break;
                    int p = (int)pLong;
                    ulong startRel = BitConverter.ToUInt64(b, p);
                    ulong endRel = BitConverter.ToUInt64(b, p + 8);
                    if (startRel > maxRel || endRel > maxRel || endRel <= startRel) continue;
                    long startOff = BaseOffset + (long)startRel;
                    long endOff = BaseOffset + (long)endRel;
                    var list = new List<ClassSplitMeta>();
                    for (long q = startOff; q + 40 <= endOff; q += 40)
                    {
                        string cg = ReadLsmfGuidStr(b, (int)q);
                        string sg = ReadLsmfGuidStr(b, (int)q + 16);
                        int cLv = BitConverter.ToInt32(b, (int)q + 32);
                        if (!string.IsNullOrEmpty(cg) && cLv >= 1 && cLv <= 20)
                            list.Add(new ClassSplitMeta(cg, sg, cLv));
                    }
                    if (list.Count > 0) result.ClassSplitsByEntityGuid[g] = list;
                }
            }

            // Extract exact Lv1 point-buy opening stats (CharacterCreationStatsComponent + AbilityBonusSelector)
            var baseStatsByEnt = new Dictionary<int, int[]>();
            if (compByName.TryGetValue("game.character_creation.v1.CharacterCreationStatsComponent", out var ccStatsComp) &&
                ccStatsComp.ElementSize >= 80 &&
                compEntities.TryGetValue(ccStatsComp.Idx, out int[]? ccStatsOwners))
            {
                ulong maxRel = (ulong)(b.Length - BaseOffset);
                for (int k = 0; k < ccStatsComp.Count && k < ccStatsOwners.Length; k++)
                {
                    long pLong = (long)ccStatsComp.DataOff + (long)k * ccStatsComp.ElementSize;
                    if (pLong < BaseOffset || pLong + 80 > b.Length) break;
                    int p = (int)pLong;
                    ulong s2Rel = BitConverter.ToUInt64(b, p + 72);
                    if (s2Rel > maxRel) continue;
                    long s2 = BaseOffset + (long)s2Rel;
                    if (s2 < BaseOffset || s2 + 28 > b.Length) continue;
                    var arr = new int[6];
                    bool sane = true;
                    for (int a = 0; a < 6; a++)
                    {
                        int v = 8 + BitConverter.ToInt32(b, (int)s2 + (a + 1) * 4);
                        if (v < 8 || v > 17) { sane = false; break; }
                        arr[a] = v;
                    }
                    if (sane) baseStatsByEnt[ccStatsOwners[k]] = arr;
                }
            }

            // Extract CC +2/+1 racial bonuses & per-level chosen Feats + ASI increases (LevelUpComponent -> LevelUpComponentData)
            compByName.TryGetValue("game.character_creation.v2.AbilityBonusSelector", out var abBonusComp);
            long abBonusStart = abBonusComp != null ? abBonusComp.DataOff : 0;
            long abBonusEnd = abBonusComp != null ? abBonusStart + (long)abBonusComp.Count * abBonusComp.ElementSize : 0;
            compByName.TryGetValue("game.character_creation.v2.AbilitySelector", out var abSelComp);
            long abSelStart = abSelComp != null ? abSelComp.DataOff : 0;
            long abSelEnd = abSelComp != null ? abSelStart + (long)abSelComp.Count * abSelComp.ElementSize : 0;

            if (compByName.TryGetValue("game.progression.v3.LevelUpComponent", out var luComp) &&
                luComp.ElementSize >= 16 &&
                compEntities.TryGetValue(luComp.Idx, out int[]? luOwners))
            {
                ulong maxRel = (ulong)(b.Length - BaseOffset);
                for (int k = 0; k < luComp.Count && k < luOwners.Length; k++)
                {
                    int ent = luOwners[k];
                    if (!entToGuid.TryGetValue(ent, out string? g) || string.IsNullOrEmpty(g)) continue;
                    long pLong = (long)luComp.DataOff + (long)k * luComp.ElementSize;
                    if (pLong < BaseOffset || pLong + 16 > b.Length) break;
                    int p = (int)pLong;
                    ulong sRel = BitConverter.ToUInt64(b, p);
                    ulong eRel = BitConverter.ToUInt64(b, p + 8);
                    if (sRel > maxRel || eRel > maxRel || eRel <= sRel || eRel - sRel > 8 * 24) continue;
                    long sO = BaseOffset + (long)sRel;
                    long eO = BaseOffset + (long)eRel;

                    var featList = new List<ChosenFeatMeta>();
                    int curLv = 1;
                    for (long q = sO; q + 8 <= eO; q += 8, curLv++)
                    {
                        long dAbs = BaseOffset + (long)BitConverter.ToUInt64(b, (int)q);
                        if (dAbs < BaseOffset || dAbs + 96 > b.Length) continue;

                        string featG = ReadLsmfGuidStr(b, (int)dAbs + 32);
                        bool hasFeat = !string.IsNullOrEmpty(featG) && featG != "00000000-0000-0000-0000-000000000000";
                        long selAbs = BaseOffset + (long)BitConverter.ToUInt64(b, (int)dAbs + 72);

                        // sel+16 -> AbilityBonusSelector (CC +2/+1 ability split)
                        if (selAbs >= BaseOffset && selAbs + 112 <= b.Length && abBonusComp != null)
                        {
                            long bsS = BaseOffset + (long)BitConverter.ToUInt64(b, (int)selAbs + 16);
                            long bsE = BaseOffset + (long)BitConverter.ToUInt64(b, (int)selAbs + 24);
                            if (bsS >= BaseOffset && bsE > bsS && bsE <= b.Length && bsE - bsS <= 32 &&
                                baseStatsByEnt.TryGetValue(ent, out int[]? bArr))
                            {
                                for (long r = bsS; r + 8 <= bsE; r += 8)
                                {
                                    long ptr = BaseOffset + (long)BitConverter.ToUInt64(b, (int)r);
                                    if (ptr < abBonusStart || ptr + 56 > abBonusEnd || ptr + 56 > b.Length) continue;
                                    long slotS = BaseOffset + (long)BitConverter.ToUInt64(b, (int)ptr + 24);
                                    long slotE = BaseOffset + (long)BitConverter.ToUInt64(b, (int)ptr + 32);
                                    long valS = BaseOffset + (long)BitConverter.ToUInt64(b, (int)ptr + 40);
                                    long valE = BaseOffset + (long)BitConverter.ToUInt64(b, (int)ptr + 48);
                                    if (slotS < BaseOffset || slotE <= slotS || slotE > b.Length || valS < BaseOffset || valE <= valS || valE > b.Length) continue;
                                    for (long u = slotS, vq = valS; u + 8 <= slotE && vq + 4 <= valE; u += 8, vq += 4)
                                    {
                                        long idPtr = BaseOffset + (long)BitConverter.ToUInt64(b, (int)u);
                                        if (idPtr < BaseOffset || idPtr + 4 > b.Length) continue;
                                        int abId = BitConverter.ToInt32(b, (int)idPtr);
                                        int amt = BitConverter.ToInt32(b, (int)vq);
                                        if (abId >= 1 && abId <= 6 && amt >= 1 && amt <= 4)
                                            bArr[abId - 1] += amt;
                                    }
                                }
                            }
                        }

                        // sel+0 -> AbilitySelector (ASI +2 or Half-Feat +1 picks)
                        var featAdds = new int[6];
                        if (selAbs >= BaseOffset && selAbs + 112 <= b.Length && abSelComp != null)
                        {
                            long asS = BaseOffset + (long)BitConverter.ToUInt64(b, (int)selAbs);
                            long asE = BaseOffset + (long)BitConverter.ToUInt64(b, (int)selAbs + 8);
                            if (asS >= BaseOffset && asE > asS && asE <= b.Length && asE - asS <= 32)
                            {
                                for (long r = asS; r + 8 <= asE; r += 8)
                                {
                                    long ptr = BaseOffset + (long)BitConverter.ToUInt64(b, (int)r);
                                    if (ptr < abSelStart || ptr + 40 > abSelEnd || ptr + 40 > b.Length) continue;
                                    long slotS = BaseOffset + (long)BitConverter.ToUInt64(b, (int)ptr + 24);
                                    long slotE = BaseOffset + (long)BitConverter.ToUInt64(b, (int)ptr + 32);
                                    if (slotS < BaseOffset || slotE <= slotS || slotE > b.Length || slotE - slotS > 32) continue;
                                    for (long u = slotS; u + 8 <= slotE; u += 8)
                                    {
                                        long idPtr = BaseOffset + (long)BitConverter.ToUInt64(b, (int)u);
                                        if (idPtr < BaseOffset || idPtr + 4 > b.Length) continue;
                                        int abId = BitConverter.ToInt32(b, (int)idPtr);
                                        if (abId >= 1 && abId <= 6) featAdds[abId - 1] += 1;
                                    }
                                }
                            }
                        }

                        if (hasFeat)
                            featList.Add(new ChosenFeatMeta(curLv, featG, featAdds));
                    }
                    if (featList.Count > 0) result.ChosenFeatsByEntityGuid[g] = featList;
                }
            }

            foreach (var kv in baseStatsByEnt)
            {
                if (entToGuid.TryGetValue(kv.Key, out string? g) && !string.IsNullOrEmpty(g))
                    result.BaseAbilitiesByEntityGuid[g] = kv.Value;
            }

            // Extract script passives (Mirror of Loss +2 Stat / +1 CHA boons, etc.) per EntityId
            if (compByName.TryGetValue("game.passives.v0.ScriptPassivesComponent", out var spComp) &&
                spComp.ElementSize >= 16 &&
                compEntities.TryGetValue(spComp.Idx, out int[]? spOwners))
            {
                ulong maxRel = (ulong)(b.Length - BaseOffset);
                for (int k = 0; k < spComp.Count && k < spOwners.Length; k++)
                {
                    int ent = spOwners[k];
                    if (!entToGuid.TryGetValue(ent, out string? g) || string.IsNullOrEmpty(g)) continue;
                    long pLong = (long)spComp.DataOff + (long)k * spComp.ElementSize;
                    if (pLong < BaseOffset || pLong + 16 > b.Length) break;
                    int p = (int)pLong;
                    ulong startRel = BitConverter.ToUInt64(b, p);
                    ulong endRel = BitConverter.ToUInt64(b, p + 8);
                    if (startRel > maxRel || endRel > maxRel || endRel <= startRel || endRel - startRel > 16 * 128) continue;
                    long startOff = BaseOffset + (long)startRel;
                    long endOff = BaseOffset + (long)endRel;
                    var list = new List<string>();
                    for (long q = startOff; q + 16 <= endOff; q += 16)
                    {
                        ulong sRel = BitConverter.ToUInt64(b, (int)q);
                        int sLen = BitConverter.ToInt32(b, (int)q + 8);
                        if (sLen <= 0 || sLen > 128 || sRel > maxRel) continue;
                        long sOff = BaseOffset + (long)sRel;
                        if (sOff < BaseOffset || sOff + sLen > b.Length) continue;
                        string pname = Encoding.ASCII.GetString(b, (int)sOff, sLen).TrimEnd('\0');
                        if (!string.IsNullOrEmpty(pname)) list.Add(pname);
                    }
                    if (list.Count > 0) result.ScriptPassivesByEntityGuid[g] = list.Distinct(StringComparer.Ordinal).ToList();
                }
            }

            return result;
        }
        catch
        {
            return null;
        }
    }
}
