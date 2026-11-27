.assembly extern System.Runtime { .publickeytoken = (B0 3F 5F 7F 11 D5 0A 3A) .ver 8:0:0:0 }
.assembly extern System.Console { .publickeytoken = (B0 3F 5F 7F 11 D5 0A 3A) .ver 8:0:0:0 }
.assembly extern System.Collections { .publickeytoken = (B0 3F 5F 7F 11 D5 0A 3A) .ver 8:0:0:0 }
.assembly extern System.IO.FileSystem { .publickeytoken = (B0 3F 5F 7F 11 D5 0A 3A) .ver 8:0:0:0 }
.assembly extern LSLib { .ver 0:0:0:0 }
.assembly Bg3SaveTool { .ver 1:0:0:0 }

.class public auto ansi beforefieldinit Program extends [System.Runtime]System.Object
{
  // args: <mode: info|full> <lsvPath> <outDir>
  .method public hidebysig static int32 Main(string[] args) cil managed
  {
    .entrypoint
    .maxstack 6
    .locals init (
      [0] string mode,
      [1] string lsvPath,
      [2] string outDir,
      [3] class [LSLib]LSLib.LS.PackageReader r,
      [4] class [LSLib]LSLib.LS.Package pkg,
      [5] int32 i,
      [6] class [LSLib]LSLib.LS.PackagedFileInfo fi,
      [7] string nm,
      [8] class [System.Runtime]System.IO.Stream s,
      [9] class [System.IO.FileSystem]System.IO.FileStream fs,
      [10] class [LSLib]LSLib.LS.LSFReader lr,
      [11] class [LSLib]LSLib.LS.Resource res,
      [12] class [LSLib]LSLib.LS.LSXWriter xw
    )
    ldarg.0
    ldlen
    conv.i4
    ldc.i4.3
    bge.s ARGS_OK
    ldstr "Usage: Bg3SaveTool.dll <info|full> <lsvPath> <outDir>"
    call void [System.Console]System.Console::WriteLine(string)
    ldc.i4.1
    ret

  ARGS_OK:
    ldarg.0
    ldc.i4.0
    ldelem.ref
    stloc.0
    ldarg.0
    ldc.i4.1
    ldelem.ref
    stloc.1
    ldarg.0
    ldc.i4.2
    ldelem.ref
    stloc.2

    ldloc.2
    call class [System.IO.FileSystem]System.IO.DirectoryInfo [System.IO.FileSystem]System.IO.Directory::CreateDirectory(string)
    pop

    newobj instance void [LSLib]LSLib.LS.PackageReader::.ctor()
    stloc.3
    ldloc.3
    ldloc.1
    ldc.i4.0
    callvirt instance class [LSLib]LSLib.LS.Package [LSLib]LSLib.LS.PackageReader::Read(string, bool)
    stloc.s 4

    ldc.i4.0
    stloc.s 5
    br LOOP_COND

  LOOP_BODY:
    ldloc.s 4
    ldfld class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.PackagedFileInfo> [LSLib]LSLib.LS.Package::Files
    ldloc.s 5
    callvirt instance !0 class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.PackagedFileInfo>::get_Item(int32)
    stloc.s 6
    ldloc.s 6
    ldfld string [LSLib]LSLib.LS.PackagedFileInfoCommon::Name
    stloc.s 7

    // 1) SaveInfo.json
    ldloc.s 7
    ldstr "SaveInfo.json"
    call bool [System.Runtime]System.String::Equals(string, string)
    brfalse.s CHK_WEBP
    ldloc.s 6
    callvirt instance class [System.Runtime]System.IO.Stream [LSLib]LSLib.LS.PackagedFileInfo::CreateContentReader()
    stloc.s 8
    ldloc.2
    ldstr "SaveInfo.json"
    call string [System.Runtime]System.IO.Path::Combine(string, string)
    call class [System.IO.FileSystem]System.IO.FileStream [System.IO.FileSystem]System.IO.File::Create(string)
    stloc.s 9
    ldloc.s 8
    ldloc.s 9
    callvirt instance void [System.Runtime]System.IO.Stream::CopyTo(class [System.Runtime]System.IO.Stream)
    ldloc.s 9
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()
    ldloc.s 8
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()
    br NEXT

  CHK_WEBP:
    ldloc.s 7
    ldstr ".WebP"
    ldc.i4.5 // StringComparison.OrdinalIgnoreCase
    callvirt instance bool [System.Runtime]System.String::EndsWith(string, valuetype [System.Runtime]System.StringComparison)
    brfalse.s CHK_META
    ldloc.s 6
    callvirt instance class [System.Runtime]System.IO.Stream [LSLib]LSLib.LS.PackagedFileInfo::CreateContentReader()
    stloc.s 8
    ldloc.2
    ldstr "thumb.webp"
    call string [System.Runtime]System.IO.Path::Combine(string, string)
    call class [System.IO.FileSystem]System.IO.FileStream [System.IO.FileSystem]System.IO.File::Create(string)
    stloc.s 9
    ldloc.s 8
    ldloc.s 9
    callvirt instance void [System.Runtime]System.IO.Stream::CopyTo(class [System.Runtime]System.IO.Stream)
    ldloc.s 9
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()
    ldloc.s 8
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()
    br NEXT

  CHK_META:
    ldloc.s 7
    ldstr "meta.lsf"
    call bool [System.Runtime]System.String::Equals(string, string)
    brfalse.s CHK_GLOBALS
    ldloc.s 6
    callvirt instance class [System.Runtime]System.IO.Stream [LSLib]LSLib.LS.PackagedFileInfo::CreateContentReader()
    stloc.s 8
    ldloc.s 8
    ldc.i4.0
    newobj instance void [LSLib]LSLib.LS.LSFReader::.ctor(class [System.Runtime]System.IO.Stream, bool)
    stloc.s 10
    ldloc.s 10
    callvirt instance class [LSLib]LSLib.LS.Resource [LSLib]LSLib.LS.LSFReader::Read()
    stloc.s 11
    ldloc.2
    ldstr "meta.lsx"
    call string [System.Runtime]System.IO.Path::Combine(string, string)
    call class [System.IO.FileSystem]System.IO.FileStream [System.IO.FileSystem]System.IO.File::Create(string)
    stloc.s 9
    ldloc.s 9
    newobj instance void [LSLib]LSLib.LS.LSXWriter::.ctor(class [System.Runtime]System.IO.Stream)
    stloc.s 12
    ldloc.s 12
    ldc.i4.4
    stfld valuetype [LSLib]LSLib.LS.Enums.LSXVersion [LSLib]LSLib.LS.LSXWriter::Version
    ldloc.s 12
    ldc.i4.1
    stfld bool [LSLib]LSLib.LS.LSXWriter::PrettyPrint
    ldloc.s 12
    ldloc.s 11
    callvirt instance void [LSLib]LSLib.LS.LSXWriter::Write(class [LSLib]LSLib.LS.Resource)
    ldloc.s 9
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()
    ldloc.s 8
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()
    br NEXT

  CHK_GLOBALS:
    ldloc.0
    ldstr "full"
    call bool [System.Runtime]System.String::Equals(string, string)
    brfalse.s NEXT
    ldloc.s 7
    ldstr "Globals.lsf"
    call bool [System.Runtime]System.String::Equals(string, string)
    brfalse.s NEXT
    ldloc.s 6
    callvirt instance class [System.Runtime]System.IO.Stream [LSLib]LSLib.LS.PackagedFileInfo::CreateContentReader()
    stloc.s 8
    ldloc.s 8
    ldc.i4.0
    newobj instance void [LSLib]LSLib.LS.LSFReader::.ctor(class [System.Runtime]System.IO.Stream, bool)
    stloc.s 10
    ldloc.s 10
    callvirt instance class [LSLib]LSLib.LS.Resource [LSLib]LSLib.LS.LSFReader::Read()
    stloc.s 11
    ldloc.2
    ldstr "Globals.lsx"
    call string [System.Runtime]System.IO.Path::Combine(string, string)
    call class [System.IO.FileSystem]System.IO.FileStream [System.IO.FileSystem]System.IO.File::Create(string)
    stloc.s 9
    ldloc.s 9
    newobj instance void [LSLib]LSLib.LS.LSXWriter::.ctor(class [System.Runtime]System.IO.Stream)
    stloc.s 12
    ldloc.s 12
    ldc.i4.4
    stfld valuetype [LSLib]LSLib.LS.Enums.LSXVersion [LSLib]LSLib.LS.LSXWriter::Version
    ldloc.s 12
    ldc.i4.1
    stfld bool [LSLib]LSLib.LS.LSXWriter::PrettyPrint
    ldloc.s 12
    ldloc.s 11
    callvirt instance void [LSLib]LSLib.LS.LSXWriter::Write(class [LSLib]LSLib.LS.Resource)
    ldloc.s 9
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()
    ldloc.s 8
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()

  NEXT:
    ldloc.s 5
    ldc.i4.1
    add
    stloc.s 5
  LOOP_COND:
    ldloc.s 5
    ldloc.s 4
    ldfld class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.PackagedFileInfo> [LSLib]LSLib.LS.Package::Files
    callvirt instance int32 class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.PackagedFileInfo>::get_Count()
    blt LOOP_BODY

    ldc.i4.0
    ret
  }
}