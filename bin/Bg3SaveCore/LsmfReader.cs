using System.Text;

namespace Bg3SaveCore;

public sealed record EquipSlotMeta(string Zh, string En, string Key, int Order);

public sealed class NewAgeData
{
    public Dictionary<string, Queue<EquipSlotMeta>> EquippedByEntityAndItem { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, Queue<EquipSlotMeta>> EquippedByOwnerAndItem { get; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, string> DisplayNamesByEntityGuid { get; } = new(StringComparer.OrdinalIgnoreCase);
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

            int nameBase = BaseOffset + (int)blockOff;
            int compBase = nameBase + (int)nameSz;

            var wantedNames = new HashSet<string>(StringComparer.Ordinal)
            {
                "core.v0.Level",
                "core.v0.EntityId",
                "game.templates.v0.TemplateComponent",
                "game.inventory.v0.WieldingComponent",
                "game.inventory.v0.MemberComponent",
                "game.display_names.v2.Component",
                "game.character_creation.v1.CharacterCreationStatsComponent",
            };

            var compByName = new Dictionary<string, CompMeta>(StringComparer.Ordinal);
            var wantedIdxSet = new HashSet<int>();
            for (int i = 0; i < cnt; i++)
            {
                int off = compBase + i * 48;
                if (off + 48 > b.Length) break;
                int nOff = (int)BitConverter.ToUInt64(b, off);
                int nLen = (int)BitConverter.ToUInt32(b, off + 8);
                if (nLen <= 0 || nameBase + nOff + nLen > b.Length) continue;
                string name = Encoding.ASCII.GetString(b, nameBase + nOff, Math.Min(nLen, 200));
                if (wantedNames.Contains(name))
                {
                    int esz = (int)BitConverter.ToUInt32(b, off + 24);
                    int ecnt = (int)BitConverter.ToUInt64(b, off + 32);
                    int doff = BaseOffset + (int)BitConverter.ToUInt64(b, off + 40);
                    compByName[name] = new CompMeta(i, esz, ecnt, doff);
                    wantedIdxSet.Add(i);
                }
            }

            if (!compByName.TryGetValue("core.v0.Level", out var lvl) ||
                !compByName.TryGetValue("core.v0.EntityId", out var eidComp) ||
                !compByName.TryGetValue("game.templates.v0.TemplateComponent", out var tc) ||
                !compByName.TryGetValue("game.inventory.v0.WieldingComponent", out var wgc) ||
                !compByName.TryGetValue("game.inventory.v0.MemberComponent", out var mc))
            {
                return null;
            }

            int omStart = BaseOffset + (int)BitConverter.ToUInt64(b, lvl.DataOff + 16);
            int omEnd = BaseOffset + (int)BitConverter.ToUInt64(b, lvl.DataOff + 24);
            int omCount = (omEnd - omStart) / 32;
            var compEntities = new Dictionary<int, int[]>();
            for (int j = 0; j < omCount; j++)
            {
                int p = omStart + j * 32;
                ulong idxStart = BitConverter.ToUInt64(b, p);
                ulong cIdxU64 = BitConverter.ToUInt64(b, p + 16);
                ulong eCntU64 = BitConverter.ToUInt64(b, p + 24);
                if (idxStart != ulong.MaxValue && cIdxU64 != ulong.MaxValue && eCntU64 > 0 && cIdxU64 < (ulong)cnt)
                {
                    int cIdx = (int)cIdxU64;
                    if (wantedIdxSet.Contains(cIdx))
                    {
                        int eCnt = (int)eCntU64;
                        int[] arr = new int[eCnt];
                        int baseP = BaseOffset + (int)idxStart;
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
                int p = tc.DataOff + k * tc.ElementSize;
                int strOff = BaseOffset + (int)BitConverter.ToUInt64(b, p);
                int strLen = (int)BitConverter.ToUInt32(b, p + 8);
                if (strLen > 0 && strOff + strLen <= b.Length)
                    entToTpl[eIdx] = Encoding.ASCII.GetString(b, strOff, strLen).ToLowerInvariant();
            }

            var guidToEnt = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
            var entToGuid = new Dictionary<int, string>();
            for (int k = 0; k < eidComp.Count; k++)
            {
                string g = ReadLsmfGuidStr(b, eidComp.DataOff + k * 16);
                if (string.IsNullOrEmpty(g)) continue;
                entToGuid[k] = g;
                if (!guidToEnt.ContainsKey(g))
                    guidToEnt[g] = k;
                else if (!entToTpl.ContainsKey(guidToEnt[g]) && entToTpl.ContainsKey(k))
                    guidToEnt[g] = k;
            }

            var result = new NewAgeData();

            // Extract DisplayNameTS spans for character/entity custom names (Co-op Player 2..4 disambiguation)
            if (compByName.TryGetValue("game.display_names.v2.Component", out var dnComp) &&
                compEntities.TryGetValue(dnComp.Idx, out int[]? dnOwners))
            {
                for (int k = 0; k < dnComp.Count && k < dnOwners.Length; k++)
                {
                    int p = dnComp.DataOff + k * dnComp.ElementSize;
                    if (p + 16 > b.Length) break;
                    ulong tsStart = BitConverter.ToUInt64(b, p);
                    ulong tsEnd = BitConverter.ToUInt64(b, p + 8);
                    if (tsStart == 0 || tsEnd <= tsStart || tsStart == ulong.MaxValue || tsEnd == ulong.MaxValue) continue;
                    int ent = dnOwners[k];
                    if (!entToGuid.TryGetValue(ent, out string? g) || string.IsNullOrEmpty(g)) continue;

                    for (ulong off = tsStart; off + 32 <= tsEnd; off += 32)
                    {
                        int abs = BaseOffset + (int)off;
                        if (abs + 32 > b.Length) break;
                        ulong strOff = BitConverter.ToUInt64(b, abs + 16);
                        uint strLen = BitConverter.ToUInt32(b, abs + 24);
                        if (strLen > 0 && strLen < 256 && strOff != ulong.MaxValue)
                        {
                            long strAbs = BaseOffset + (long)strOff;
                            if (strAbs >= 0 && strAbs + strLen <= b.Length)
                            {
                                string txt = Encoding.UTF8.GetString(b, (int)strAbs, (int)strLen).TrimEnd('\0').Trim();
                                if (!string.IsNullOrEmpty(txt))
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
                for (int k = 0; k < ccComp.Count && k < ccOwners.Length; k++)
                {
                    int ent = ccOwners[k];
                    if (!entToGuid.TryGetValue(ent, out string? g) || string.IsNullOrEmpty(g)) continue;
                    if (result.DisplayNamesByEntityGuid.ContainsKey(g)) continue;
                    int p = ccComp.DataOff + k * ccComp.ElementSize;
                    if (p + 72 > b.Length) break;
                    ulong strOff = BitConverter.ToUInt64(b, p + 56);
                    uint strLen = BitConverter.ToUInt32(b, p + 64);
                    if (strLen > 0 && strLen < 256 && strOff != 0 && strOff != ulong.MaxValue)
                    {
                        long strAbs = BaseOffset + (long)strOff;
                        if (strAbs >= 0 && strAbs + strLen <= b.Length)
                        {
                            string txt = Encoding.UTF8.GetString(b, (int)strAbs, (int)strLen).TrimEnd('\0').Trim();
                            if (!string.IsNullOrEmpty(txt))
                                result.DisplayNamesByEntityGuid[g] = txt;
                        }
                    }
                }
            }

            var entToSlot = new Dictionary<int, int>();
            if (compEntities.TryGetValue(mc.Idx, out int[]? mcOwners))
            {
                for (int k = 0; k < mc.Count && k < mcOwners.Length; k++)
                {
                    int eIdx = mcOwners[k];
                    int mdRelOff = (int)BitConverter.ToUInt64(b, mc.DataOff + k * 8);
                    int mdAbs = BaseOffset + mdRelOff;
                    if (mdAbs + 10 <= b.Length)
                        entToSlot[eIdx] = BitConverter.ToInt16(b, mdAbs + 8);
                }
            }

            if (!compEntities.TryGetValue(wgc.Idx, out int[]? wgcOwners)) return null;
            for (int k = 0; k < wgc.Count && k < wgcOwners.Length; k++)
            {
                int itemEnt = wgcOwners[k];
                int wRef = (int)BitConverter.ToUInt64(b, wgc.DataOff + k * 8);
                string wGuid = ReadLsmfGuidStr(b, BaseOffset + wRef);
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

            return result;
        }
        catch
        {
            return null;
        }
    }
}
