using LSLib.LS;
using LSLib.LS.Enums;

namespace Bg3SaveTool;

internal static class Program
{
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
        }
        return 0;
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
