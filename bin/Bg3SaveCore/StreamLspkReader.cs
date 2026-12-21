using System.IO.Compression;
using System.Text;
using K4os.Compression.LZ4;
using LSLib.LS;
using ZstdSharp;

namespace Bg3SaveCore;

public sealed record LspkEntry(
    string Name,
    ulong Offset,
    uint SizeOnDisk,
    uint UncompressedSize,
    byte Flags,
    byte Part);

/// <summary>
/// Pure-Stream LSPK v18 archive reader that avoids System.IO.MemoryMappedFiles
/// so identical archive extraction runs on both Windows CLI and browser-wasm.
/// </summary>
public static class StreamLspkReader
{
    private const uint LspkMagic = 0x4B50534Cu; // "LSPK"
    private const int EntrySizeV18 = 272;
    private const uint MaxListBytes = 64u * 1024 * 1024;
    private const uint MaxEntryBytes = 512u * 1024 * 1024;
    private const long MaxTotalExtractedBytes = 512L * 1024 * 1024;

    public static (IReadOnlyList<LspkEntry> Entries, Dictionary<string, byte[]> Files) ReadSelected(
        Stream stream,
        Func<string, bool> shouldExtract)
    {
        if (!stream.CanSeek)
            throw new ArgumentException("LSPK stream must be seekable.", nameof(stream));

        stream.Position = 0;
        using var br = new BinaryReader(stream, Encoding.UTF8, leaveOpen: true);

        if (stream.Length < 40)
            throw new InvalidDataException("文件过小，不是有效的 .lsv 博德之门3存档文件。");

        uint magic = br.ReadUInt32();
        if (magic != LspkMagic)
            throw new InvalidDataException($"文件头无效 (0x{magic:X8})，请确认拖入的是原版 .lsv 存档文件。");

        uint version = br.ReadUInt32();
        if (version != 18)
            throw new NotSupportedException($"暂不支持 LSPK v{version} 存档格式（当前支持 v18 正式版存档）。");

        ulong fileListOffset = br.ReadUInt64();
        _ = br.ReadUInt32(); // FileListSize
        byte pkgFlags = br.ReadByte();
        _ = br.ReadByte(); // Priority
        br.ReadBytes(16); // MD5
        ushort numParts = br.ReadUInt16();

        if (numParts > 1)
            throw new NotSupportedException("检测到分卷存档 (.lsv 多部分)，暂不支持单文件外分卷解析。");
        if ((pkgFlags & (byte)PackageFlags.Solid) != 0)
            throw new NotSupportedException("检测到 Solid 压缩包格式，暂不支持流式解压。");
        if (fileListOffset > (ulong)stream.Length || (ulong)stream.Length - fileListOffset < 8)
            throw new InvalidDataException("存档文件列表偏移越界，存档可能未写入完成或已损坏。");

        stream.Position = (long)fileListOffset;
        uint numFiles = br.ReadUInt32();
        uint compressedListSize = br.ReadUInt32();
        ulong remainingAfterListHeader = (ulong)stream.Length - fileListOffset - 8;
        if (numFiles > 50000 || compressedListSize > MaxListBytes || compressedListSize > remainingAfterListHeader)
            throw new InvalidDataException($"存档文件目录异常 (files={numFiles}, listSize={compressedListSize})。");

        byte[] compressedList = ReadExactBytes(br, (int)compressedListSize);
        int rawListSize = checked((int)numFiles * EntrySizeV18);
        byte[] rawList = new byte[rawListSize];
        int decoded = LZ4Codec.Decode(compressedList, 0, compressedList.Length, rawList, 0, rawListSize);
        if (decoded != rawListSize)
            throw new InvalidDataException($"存档文件列表解压失败 ({decoded}/{rawListSize})。");

        var entries = new List<LspkEntry>((int)numFiles);
        for (int i = 0; i < (int)numFiles; i++)
        {
            int off = i * EntrySizeV18;
            int nul = Array.IndexOf<byte>(rawList, 0, off, 256);
            int nameLen = nul >= 0 ? nul - off : 256;
            string name = Encoding.UTF8.GetString(rawList, off, nameLen);
            ulong off1 = BitConverter.ToUInt32(rawList, off + 256);
            ulong off2 = BitConverter.ToUInt16(rawList, off + 260);
            byte part = rawList[off + 262];
            byte flags = rawList[off + 263];
            uint sizeOnDisk = BitConverter.ToUInt32(rawList, off + 264);
            uint uncompSize = BitConverter.ToUInt32(rawList, off + 268);
            entries.Add(new LspkEntry(name, off1 | (off2 << 32), sizeOnDisk, uncompSize, flags, part));
        }

        var extracted = new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase);
        long totalExtractedBytes = 0;
        foreach (LspkEntry entry in entries)
        {
            if (!shouldExtract(entry.Name)) continue;
            if (entry.Part != 0)
                throw new NotSupportedException($"存档子文件 {entry.Name} 位于分卷 #{entry.Part}，无法独立读取。");
            if (entry.SizeOnDisk > MaxEntryBytes || entry.UncompressedSize > MaxEntryBytes)
                throw new InvalidDataException($"存档子文件 {entry.Name} 声明长度异常 ({entry.SizeOnDisk}/{entry.UncompressedSize} bytes)，已拒绝解压。");
            if (entry.Offset > (ulong)stream.Length || entry.SizeOnDisk > (ulong)stream.Length - entry.Offset)
                throw new InvalidDataException($"存档子文件 {entry.Name} 数据越界，存档可能未保存完整。");

            long remainingBudget = MaxTotalExtractedBytes - totalExtractedBytes;
            long expectedCost = entry.UncompressedSize > 0 ? entry.UncompressedSize : entry.SizeOnDisk;
            if (expectedCost > remainingBudget)
                throw new InvalidDataException($"存档累计解压大小超出安全上限 ({MaxTotalExtractedBytes} bytes)，已中止解压。");

            stream.Position = (long)entry.Offset;
            byte[] diskBytes = ReadExactBytes(br, (int)entry.SizeOnDisk);
            byte method = (byte)(entry.Flags & 0x0F);
            byte[] payload;
            if (method == 0)
            {
                if (entry.UncompressedSize > 0 && entry.SizeOnDisk != entry.UncompressedSize)
                    throw new InvalidDataException($"存档未压缩子文件 {entry.Name} 长度不一致 ({entry.SizeOnDisk}/{entry.UncompressedSize} bytes)。");
                payload = diskBytes;
            }
            else if (entry.UncompressedSize == 0)
            {
                payload = [];
            }
            else if (method == (byte)CompressionFlags.MethodZlib || method == (byte)CompressionFlags.MethodZstd)
            {
                long maxAllowed = Math.Min(remainingBudget, Math.Min((long)MaxEntryBytes, (long)entry.UncompressedSize + 1024L * 1024L));
                payload = DecompressBounded(diskBytes, method, maxAllowed, entry.UncompressedSize, entry.Name);
            }
            else
            {
                payload = CompressionHelpers.Decompress(diskBytes, (int)entry.UncompressedSize, (CompressionFlags)entry.Flags, false);
                if (entry.UncompressedSize > 0 && payload.Length != entry.UncompressedSize)
                    throw new InvalidDataException($"存档子文件 {entry.Name} 解压长度不匹配 ({payload.Length}/{entry.UncompressedSize} bytes)。");
            }

            totalExtractedBytes += payload.Length;
            if (totalExtractedBytes > MaxTotalExtractedBytes)
                throw new InvalidDataException($"存档累计解压大小超出安全上限 ({MaxTotalExtractedBytes} bytes)，已中止解压。");

            extracted[entry.Name] = payload;
        }

        return (entries, extracted);
    }

    private static byte[] DecompressBounded(byte[] compressed, byte method, long maxBytes, uint expectedBytes, string entryName)
    {
        using var input = new MemoryStream(compressed, writable: false);
        using Stream decomp = method == (byte)CompressionFlags.MethodZlib
            ? new ZLibStream(input, CompressionMode.Decompress, leaveOpen: true)
            : new DecompressionStream(input);
        using var output = new MemoryStream();
        byte[] chunk = new byte[65536];
        long total = 0;
        int read;
        while ((read = decomp.Read(chunk, 0, chunk.Length)) > 0)
        {
            total += read;
            if (total > maxBytes)
                throw new InvalidDataException($"存档子文件 {entryName} 解压大小超出安全上限 ({maxBytes} bytes)，已中止解压。");
            output.Write(chunk, 0, read);
        }
        if (expectedBytes > 0 && total != expectedBytes)
            throw new InvalidDataException($"存档子文件 {entryName} 解压不完整 ({total}/{expectedBytes} bytes)，存档可能已截断损坏。");
        return output.ToArray();
    }

    private static byte[] ReadExactBytes(BinaryReader br, int count)
    {
        byte[] buf = br.ReadBytes(count);
        if (buf.Length != count)
            throw new EndOfStreamException($"读取存档数据不完整 ({buf.Length}/{count} bytes)。");
        return buf;
    }
}
