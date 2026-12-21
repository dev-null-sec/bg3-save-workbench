using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using Bg3SaveCore;
using LSLib.LS;
using LSLib.LS.Enums;
using LSLib.LS.Story;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;

namespace Bg3SaveTool;

internal static class Program
{
    private static readonly Encoding Utf8NoBom = new UTF8Encoding(false);

    public static int Main(string[] args)
    {
        if (args.Length < 3)
        {
            Console.WriteLine("Usage: Bg3SaveTool <info|full|parse> <lsvPath> <outDir> [dataDir] [cacheKey]");
            return 1;
        }

        string mode = args[0];
        string lsvPath = args[1];
        string outDir = args[2];
        if (mode is not ("info" or "full" or "parse"))
        {
            Console.Error.WriteLine($"Unknown mode: {mode}. Usage: Bg3SaveTool <info|full|parse> <lsvPath> <outDir> [dataDir] [cacheKey]");
            return 1;
        }
        if (!File.Exists(lsvPath))
        {
            Console.Error.WriteLine($"Save file not found: {lsvPath}");
            return 1;
        }
        Directory.CreateDirectory(outDir);

        try
        {
            if (mode == "parse")
            {
                string dataDir = args.Length >= 4 && !string.IsNullOrWhiteSpace(args[3])
                    ? args[3]
                    : Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "data"));
                string? cacheKeyOverride = args.Length >= 5 && !string.IsNullOrWhiteSpace(args[4])
                    ? args[4].Trim()
                    : null;
                return RunParseMode(lsvPath, outDir, dataDir, cacheKeyOverride);
            }

            return RunExtractMode(mode, lsvPath, outDir);
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine($"Bg3SaveTool error ({ex.GetType().Name}): {ex.Message}");
            return 1;
        }
    }

    private static void WriteAllBytesAtomic(string targetPath, byte[] bytes)
    {
        string tmp = $"{targetPath}.tmp.{Guid.NewGuid():N}";
        try
        {
            File.WriteAllBytes(tmp, bytes);
            File.Move(tmp, targetPath, overwrite: true);
        }
        finally
        {
            try
            {
                if (File.Exists(tmp)) File.Delete(tmp);
            }
            catch { }
        }
    }

    private static int RunParseMode(string lsvPath, string outDir, string dataDir, string? cacheKeyOverride = null)
    {
        var fi = new FileInfo(lsvPath);
        if (!fi.Exists) throw new FileNotFoundException("Save file not found", lsvPath);

        string cacheKey = !string.IsNullOrEmpty(cacheKeyOverride) ? cacheKeyOverride : ComputeCacheKey(fi);
        var refs = new SaveRefData(
            JObject.Parse(File.ReadAllText(Path.Combine(dataDir, "game_dict.json"), Utf8NoBom)),
            JObject.Parse(File.ReadAllText(Path.Combine(dataDir, "guide_checklist.json"), Utf8NoBom)),
            JObject.Parse(File.ReadAllText(Path.Combine(dataDir, "story_romance.json"), Utf8NoBom)));

        using var fs = new FileStream(lsvPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
        SaveAnalysisOutput output = SaveAnalyzer.Analyze(
            fs,
            refs,
            fi.Name,
            fi.Directory?.Name ?? "",
            fi.FullName,
            cacheKey,
            fi.LastWriteTime);

        WriteAllBytesAtomic(Path.Combine(outDir, "parsed.json"), Utf8NoBom.GetBytes(output.Parsed.ToString(Formatting.Indented)));
        if (output.ThumbWebp != null && output.ThumbWebp.Length > 0)
            WriteAllBytesAtomic(Path.Combine(outDir, "thumb.webp"), output.ThumbWebp);

        return 0;
    }

    private static string ComputeCacheKey(FileInfo fi)
    {
        string raw = $"{fi.FullName}|{fi.Length}|{fi.LastWriteTimeUtc.Ticks}";
        byte[] hash = SHA256.HashData(Encoding.UTF8.GetBytes(raw));
        return Convert.ToHexString(hash)[..16];
    }

    private static int RunExtractMode(string mode, string lsvPath, string outDir)
    {
        using var fs = new FileStream(lsvPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
        var (_, files) = StreamLspkReader.ReadSelected(fs, nm =>
            nm.Equals("SaveInfo.json", StringComparison.OrdinalIgnoreCase) ||
            nm.EndsWith(".WebP", StringComparison.OrdinalIgnoreCase) ||
            nm.Equals("meta.lsf", StringComparison.OrdinalIgnoreCase) ||
            (mode == "full" && nm.Equals("Globals.lsf", StringComparison.OrdinalIgnoreCase)) ||
            (mode == "full" && nm.Equals("StorySave.bin", StringComparison.OrdinalIgnoreCase)));

        bool thumbWritten = false;
        bool storyFailed = false;
        foreach (var (nm, bytes) in files)
        {
            if (nm.Equals("SaveInfo.json", StringComparison.OrdinalIgnoreCase))
            {
                File.WriteAllBytes(Path.Combine(outDir, "SaveInfo.json"), bytes);
            }
            else if (nm.EndsWith(".WebP", StringComparison.OrdinalIgnoreCase) && !thumbWritten)
            {
                thumbWritten = true;
                File.WriteAllBytes(Path.Combine(outDir, "thumb.webp"), bytes);
            }
            else if (nm.Equals("meta.lsf", StringComparison.OrdinalIgnoreCase))
            {
                WriteLsfAsLsx(bytes, Path.Combine(outDir, "meta.lsx"));
            }
            else if (mode == "full" && nm.Equals("Globals.lsf", StringComparison.OrdinalIgnoreCase))
            {
                WriteLsfAsLsx(bytes, Path.Combine(outDir, "Globals.lsx"));
            }
            else if (mode == "full" && nm.Equals("StorySave.bin", StringComparison.OrdinalIgnoreCase))
            {
                try
                {
                    using var sms = new MemoryStream(bytes, writable: false);
                    Story story = new StoryReader().Read(sms);
                    var dbs = StoryRomanceEvaluator.ExtractWantedDbs(story);
                    string json = JsonConvert.SerializeObject(new { databases = dbs }, Formatting.None);
                    File.WriteAllText(Path.Combine(outDir, "StorySave.json"), json, Utf8NoBom);
                }
                catch (Exception ex)
                {
                    storyFailed = true;
                    Console.Error.WriteLine("StorySave error: " + ex.Message);
                }
            }
        }
        return storyFailed ? 2 : 0;
    }

    private static void WriteLsfAsLsx(byte[] lsfBytes, string outPath)
    {
        using var ms = new MemoryStream(lsfBytes, writable: false);
        using var lr = new LSFReader(ms, false);
        Resource res = lr.Read();
        using FileStream fs = File.Create(outPath);
        var xw = new LSXWriter(fs)
        {
            Version = LSXVersion.V4,
            PrettyPrint = true,
        };
        xw.Write(res);
    }
}
