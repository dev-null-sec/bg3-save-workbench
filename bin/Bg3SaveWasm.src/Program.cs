using System.Diagnostics;
using System.Runtime.InteropServices.JavaScript;
using System.Runtime.Versioning;
using System.Security.Cryptography;
using System.Text;
using Bg3SaveCore;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;

Console.WriteLine("Bg3SaveWasm runtime ready.");

[SupportedOSPlatform("browser")]
public static partial class SaveWasmBridge
{
    private static SaveRefData? _refs;

    [JSExport]
    public static string InitRefData(string gameDictJson, string guideChecklistJson, string storyRomanceJson)
    {
        try
        {
            var sw = Stopwatch.StartNew();
            var gameDict = JObject.Parse(gameDictJson);
            var guide = JObject.Parse(guideChecklistJson);
            var story = JObject.Parse(storyRomanceJson);
            _refs = new SaveRefData(gameDict, guide, story);
            sw.Stop();
            return new JObject
            {
                ["ok"] = true,
                ["initMs"] = sw.ElapsedMilliseconds,
            }.ToString(Formatting.None);
        }
        catch (Exception ex)
        {
            return new JObject
            {
                ["ok"] = false,
                ["error"] = ex.Message,
                ["detail"] = ex.GetType().Name,
            }.ToString(Formatting.None);
        }
    }

    [JSExport]
    public static string ParseLsvBytes(byte[] lsvBytes, string fileName, double lastModifiedMs)
    {
        if (_refs == null)
        {
            return new JObject
            {
                ["ok"] = false,
                ["error"] = "WASM 字典数据尚未初始化，请稍后重试。",
            }.ToString(Formatting.None);
        }

        try
        {
            var sw = Stopwatch.StartNew();
            string rawName = string.IsNullOrWhiteSpace(fileName) ? "save.lsv" : fileName;
            string cleanName = rawName.Split(['/', '\\'], StringSplitOptions.RemoveEmptyEntries).LastOrDefault() ?? "save.lsv";
            string folderLabel = Path.GetFileNameWithoutExtension(cleanName);
            if (string.IsNullOrEmpty(folderLabel)) folderLabel = cleanName;
            long modMsLong = (double.IsFinite(lastModifiedMs) && lastModifiedMs > 0 && lastModifiedMs <= 253402128000000d)
                ? (long)lastModifiedMs
                : 0L;
            byte[] hash = SHA256.HashData(Encoding.UTF8.GetBytes($"{cleanName}|{lsvBytes.Length}|{modMsLong}"));
            string cacheKey = "wasm_" + Convert.ToHexString(hash)[..12].ToLowerInvariant();
            DateTime fallbackTime = modMsLong > 0
                ? DateTimeOffset.FromUnixTimeMilliseconds(modMsLong).ToLocalTime().DateTime
                : DateTime.Now;

            using var ms = new MemoryStream(lsvBytes, writable: false);
            SaveAnalysisOutput output = SaveAnalyzer.Analyze(
                ms,
                _refs,
                cleanName,
                folderLabel,
                "", // Sanitized: never expose local user paths in WASM mode
                cacheKey,
                fallbackTime);

            string thumbDataUrl = output.ThumbWebp != null && output.ThumbWebp.Length > 0
                ? "data:image/webp;base64," + Convert.ToBase64String(output.ThumbWebp)
                : "";

            sw.Stop();
            return new JObject
            {
                ["ok"] = true,
                ["elapsedMs"] = sw.ElapsedMilliseconds,
                ["parsed"] = output.Parsed,
                ["thumbDataUrl"] = thumbDataUrl,
            }.ToString(Formatting.None);
        }
        catch (Exception ex)
        {
            return new JObject
            {
                ["ok"] = false,
                ["error"] = ex.Message,
                ["detail"] = ex.GetType().Name,
            }.ToString(Formatting.None);
        }
    }
}
