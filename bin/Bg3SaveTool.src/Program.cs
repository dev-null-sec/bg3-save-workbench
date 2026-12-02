using System.Globalization;
using System.Text;
using LSLib.LS;
using LSLib.LS.Enums;
using LSLib.LS.Story;
using Newtonsoft.Json;

namespace Bg3SaveTool;

internal static class Program
{
    private static readonly string[] WantedExactDbs =
    [
        "DB_Avatars", "DB_Players", "DB_PartyMembers", "DB_InCamp", "DB_ActiveCamp", "DB_CurrentLevel",
        "DB_ApprovalRating",
        "DB_ORI_Dating", "DB_ORI_Partnered", "DB_ORI_WasDating", "DB_ORI_FreeDating",
        "DB_CompanionCanPartner", "DB_CompanionIsDating", "DB_SafeRomance_State",
        "DB_Origins_NestedFlags", "DB_OriginPartOfTheTeamFlag", "DB_OriginInPartyGlobal",
        "DB_PartOfTheTeam", "DB_Origins", "DB_Dead",
        "DB_GlobalFlag", "DB_CAMP_METRIC_NIGHT",
        "DB_Camp", "DB_MainCamp", "DB_Camp_Unlocked",
        "DB_GLO_Halsin_RomanceFlags", "DB_GLO_JergalCameToCamp", "DB_GLO_OwlbearCub_CampNights"
    ];

    public static int Main(string[] args)
    {
        if (args.Length < 3)
        {
            Console.WriteLine("Usage: Bg3SaveTool <info|full> <lsvPath> <outDir>");
            return 1;
        }

        string mode = args[0];
        string lsvPath = args[1];
        string outDir = args[2];
        Directory.CreateDirectory(outDir);

        var reader = new PackageReader();
        Package pkg = reader.Read(lsvPath, false);

        foreach (PackagedFileInfo fi in pkg.Files)
        {
            string nm = fi.Name;
            if (nm == "SaveInfo.json")
            {
                using Stream s = fi.CreateContentReader();
                using FileStream fs = File.Create(Path.Combine(outDir, "SaveInfo.json"));
                s.CopyTo(fs);
            }
            else if (nm.EndsWith(".WebP", StringComparison.OrdinalIgnoreCase))
            {
                using Stream s = fi.CreateContentReader();
                using FileStream fs = File.Create(Path.Combine(outDir, "thumb.webp"));
                s.CopyTo(fs);
            }
            else if (nm == "meta.lsf")
            {
                WriteLsfAsLsx(fi, Path.Combine(outDir, "meta.lsx"));
            }
            else if (mode == "full" && nm == "Globals.lsf")
            {
                WriteLsfAsLsx(fi, Path.Combine(outDir, "Globals.lsx"));
            }
            else if (mode == "full" && nm == "StorySave.bin")
            {
                try
                {
                    WriteStoryJson(fi, Path.Combine(outDir, "StorySave.json"));
                }
                catch (Exception ex)
                {
                    Console.Error.WriteLine("StorySave skip: " + ex.Message);
                }
            }
        }
        return 0;
    }

    private static bool IsWantedDb(string name)
    {
        if (string.IsNullOrEmpty(name)) return false;
        if (name.StartsWith("DB_CampNight", StringComparison.Ordinal)) return true;
        foreach (string target in WantedExactDbs)
        {
            if (name == target) return true;
        }
        return false;
    }

    private static void WriteStoryJson(PackagedFileInfo fi, string outPath)
    {
        using var ms = new MemoryStream();
        using (Stream s = fi.CreateContentReader())
        {
            s.CopyTo(ms);
        }
        ms.Position = 0;

        var sr = new StoryReader();
        Story story = sr.Read(ms);

        var map = new Dictionary<string, List<string>>();
        var keys = new List<string>();
        foreach (Database db in story.Databases.Values)
        {
            string? name = db.OwnerNode?.Name;
            if (name == null || !IsWantedDb(name)) continue;
            if (!map.TryGetValue(name, out List<string>? rows))
            {
                rows = [];
                map[name] = rows;
                keys.Add(name);
            }
            for (int f = 0; f < db.Facts.Count; f++)
            {
                Fact fact = db.Facts[f];
                var rowSb = new StringBuilder();
                rowSb.Append('[');
                for (int c = 0; c < fact.Columns.Count; c++)
                {
                    if (c > 0) rowSb.Append(',');
                    Value val = fact.Columns[c];
                    Value.Type bt = val.GetBuiltinTypeId(story);
                    if (bt == Value.Type.Integer)
                    {
                        rowSb.Append(val.IntValue.ToString(CultureInfo.InvariantCulture));
                    }
                    else if (bt == Value.Type.Integer64)
                    {
                        rowSb.Append(val.Int64Value.ToString(CultureInfo.InvariantCulture));
                    }
                    else if (bt == Value.Type.Float)
                    {
                        float fv = val.FloatValue;
                        rowSb.Append(float.IsNaN(fv) || float.IsInfinity(fv) ? "0" : fv.ToString(CultureInfo.InvariantCulture));
                    }
                    else if (val.StringValue != null)
                    {
                        rowSb.Append(JsonConvert.ToString(val.StringValue));
                    }
                    else
                    {
                        rowSb.Append(val.IntValue.ToString(CultureInfo.InvariantCulture));
                    }
                }
                rowSb.Append(']');
                rows.Add(rowSb.ToString());
            }
        }

        var sb = new StringBuilder();
        sb.Append("{\"databases\":{");
        for (int k = 0; k < keys.Count; k++)
        {
            if (k > 0) sb.Append(',');
            string name = keys[k];
            sb.Append(JsonConvert.ToString(name));
            sb.Append(":[");
            List<string> rows = map[name];
            for (int r = 0; r < rows.Count; r++)
            {
                if (r > 0) sb.Append(',');
                sb.Append(rows[r]);
            }
            sb.Append(']');
        }
        sb.Append("}}");
        File.WriteAllText(outPath, sb.ToString());
    }

    private static void WriteLsfAsLsx(PackagedFileInfo fi, string outPath)
    {
        using Stream s = fi.CreateContentReader();
        var lr = new LSFReader(s, false);
        Resource res = lr.Read();
        using FileStream fs = File.Create(outPath);
        var xw = new LSXWriter(fs)
        {
            Version = LSXVersion.V4,
            PrettyPrint = true
        };
        xw.Write(res);
    }
}
