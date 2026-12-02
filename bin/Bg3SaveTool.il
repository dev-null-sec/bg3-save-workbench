.assembly extern System.Runtime { .publickeytoken = (B0 3F 5F 7F 11 D5 0A 3A) .ver 8:0:0:0 }
.assembly extern System.Console { .publickeytoken = (B0 3F 5F 7F 11 D5 0A 3A) .ver 8:0:0:0 }
.assembly extern System.Collections { .publickeytoken = (B0 3F 5F 7F 11 D5 0A 3A) .ver 8:0:0:0 }
.assembly extern System.IO.FileSystem { .publickeytoken = (B0 3F 5F 7F 11 D5 0A 3A) .ver 8:0:0:0 }
.assembly extern LSLib { .ver 0:0:0:0 }
.assembly extern Newtonsoft.Json { .publickeytoken = (30 AD 4F E6 B2 A6 AE ED) .ver 13:0:0:0 }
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
      [12] class [LSLib]LSLib.LS.LSXWriter xw,
      [13] class [System.Runtime]System.Exception ex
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
    brfalse NEXT
    ldloc.s 7
    ldstr "Globals.lsf"
    call bool [System.Runtime]System.String::Equals(string, string)
    brfalse.s CHK_STORY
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
    br.s NEXT

  CHK_STORY:
    ldloc.s 7
    ldstr "StorySave.bin"
    call bool [System.Runtime]System.String::Equals(string, string)
    brfalse.s NEXT
    .try
    {
      ldloc.s 6
      ldloc.2
      ldstr "StorySave.json"
      call string [System.Runtime]System.IO.Path::Combine(string, string)
      call void Program::WriteStoryJson(class [LSLib]LSLib.LS.PackagedFileInfo, string)
      leave.s NEXT
    }
    catch [System.Runtime]System.Exception
    {
      stloc.s 13
      call class [System.Runtime]System.IO.TextWriter [System.Console]System.Console::get_Error()
      ldstr "StorySave skip: "
      ldloc.s 13
      callvirt instance string [System.Runtime]System.Exception::get_Message()
      call string [System.Runtime]System.String::Concat(string, string)
      callvirt instance void [System.Runtime]System.IO.TextWriter::WriteLine(string)
      leave.s NEXT
    }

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

  .method private hidebysig static bool IsWantedDb(string name) cil managed
  {
    .maxstack 3
    ldarg.0
    call bool [System.Runtime]System.String::IsNullOrEmpty(string)
    brfalse.s CHK_PREFIX
    ldc.i4.0
    ret

  CHK_PREFIX:
    ldarg.0
    ldstr "DB_CampNight"
    ldc.i4.4 // StringComparison.Ordinal
    callvirt instance bool [System.Runtime]System.String::StartsWith(string, valuetype [System.Runtime]System.StringComparison)
    brfalse.s CHK_LIST
    ldc.i4.1
    ret

  CHK_LIST:
    ldarg.0
    ldstr "DB_Avatars"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_Players"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_PartyMembers"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_InCamp"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_ActiveCamp"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_CurrentLevel"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_ApprovalRating"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_ORI_Dating"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_ORI_Partnered"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_ORI_WasDating"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_ORI_FreeDating"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_CompanionCanPartner"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_CompanionIsDating"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_SafeRomance_State"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_Origins_NestedFlags"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_OriginPartOfTheTeamFlag"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_OriginInPartyGlobal"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_PartOfTheTeam"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_Origins"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_Dead"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_GlobalFlag"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_CAMP_METRIC_NIGHT"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_Camp"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_MainCamp"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_Camp_Unlocked"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_GLO_Halsin_RomanceFlags"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_GLO_JergalCameToCamp"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT
    ldarg.0
    ldstr "DB_GLO_OwlbearCub_CampNights"
    call bool [System.Runtime]System.String::Equals(string, string)
    brtrue HIT

    ldc.i4.0
    ret
  HIT:
    ldc.i4.1
    ret
  }

  .method private hidebysig static void WriteStoryJson(class [LSLib]LSLib.LS.PackagedFileInfo fi, string outPath) cil managed
  {
    .maxstack 6
    .locals init (
      [0] class [System.Runtime]System.IO.MemoryStream ms,
      [1] class [System.Runtime]System.IO.Stream s,
      [2] class [LSLib]LSLib.LS.Story.StoryReader sr,
      [3] class [LSLib]LSLib.LS.Story.Story story,
      [4] class [System.Collections]System.Collections.Generic.Dictionary`2<string, class [System.Collections]System.Collections.Generic.List`1<string>> map,
      [5] class [System.Collections]System.Collections.Generic.List`1<string> keys,
      [6] class [System.Collections]System.Collections.Generic.Dictionary`2/ValueCollection<uint32, class [LSLib]LSLib.LS.Story.Database> vc,
      [7] class [LSLib]LSLib.LS.Story.Database[] dbArr,
      [8] int32 di,
      [9] class [LSLib]LSLib.LS.Story.Database db,
      [10] string name,
      [11] class [System.Collections]System.Collections.Generic.List`1<string> rows,
      [12] int32 fiIdx,
      [13] class [LSLib]LSLib.LS.Story.Fact fact,
      [14] class [System.Runtime]System.Text.StringBuilder rowSb,
      [15] int32 ci,
      [16] class [LSLib]LSLib.LS.Story.Value val,
      [17] valuetype [LSLib]LSLib.LS.Story.Value/Type bt,
      [18] int32 iv,
      [19] int64 i64v,
      [20] float32 fv,
      [21] class [System.Runtime]System.Text.StringBuilder sb,
      [22] int32 ki,
      [23] int32 ri
    )
    newobj instance void [System.Runtime]System.IO.MemoryStream::.ctor()
    stloc.0
    ldarg.0
    callvirt instance class [System.Runtime]System.IO.Stream [LSLib]LSLib.LS.PackagedFileInfo::CreateContentReader()
    stloc.1
    ldloc.1
    ldloc.0
    callvirt instance void [System.Runtime]System.IO.Stream::CopyTo(class [System.Runtime]System.IO.Stream)
    ldloc.1
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()
    ldloc.0
    ldc.i8 0
    callvirt instance void [System.Runtime]System.IO.Stream::set_Position(int64)

    newobj instance void [LSLib]LSLib.LS.Story.StoryReader::.ctor()
    stloc.2
    ldloc.2
    ldloc.0
    callvirt instance class [LSLib]LSLib.LS.Story.Story [LSLib]LSLib.LS.Story.StoryReader::Read(class [System.Runtime]System.IO.Stream)
    stloc.3
    ldloc.0
    callvirt instance void [System.Runtime]System.IDisposable::Dispose()

    newobj instance void class [System.Collections]System.Collections.Generic.Dictionary`2<string, class [System.Collections]System.Collections.Generic.List`1<string>>::.ctor()
    stloc.s 4
    newobj instance void class [System.Collections]System.Collections.Generic.List`1<string>::.ctor()
    stloc.s 5

    ldloc.3
    ldfld class [System.Collections]System.Collections.Generic.Dictionary`2<uint32, class [LSLib]LSLib.LS.Story.Database> [LSLib]LSLib.LS.Story.Story::Databases
    callvirt instance class [System.Collections]System.Collections.Generic.Dictionary`2/ValueCollection<!0, !1> class [System.Collections]System.Collections.Generic.Dictionary`2<uint32, class [LSLib]LSLib.LS.Story.Database>::get_Values()
    stloc.s 6
    ldloc.s 6
    callvirt instance int32 class [System.Collections]System.Collections.Generic.Dictionary`2/ValueCollection<uint32, class [LSLib]LSLib.LS.Story.Database>::get_Count()
    newarr [LSLib]LSLib.LS.Story.Database
    stloc.s 7
    ldloc.s 6
    ldloc.s 7
    ldc.i4.0
    callvirt instance void class [System.Collections]System.Collections.Generic.Dictionary`2/ValueCollection<uint32, class [LSLib]LSLib.LS.Story.Database>::CopyTo(!1[], int32)

    ldc.i4.0
    stloc.s 8
    br DB_COND

  DB_LOOP:
    ldloc.s 7
    ldloc.s 8
    ldelem.ref
    stloc.s 9
    ldloc.s 9
    ldfld class [LSLib]LSLib.LS.Story.Node [LSLib]LSLib.LS.Story.Database::OwnerNode
    brfalse DB_NEXT
    ldloc.s 9
    ldfld class [LSLib]LSLib.LS.Story.Node [LSLib]LSLib.LS.Story.Database::OwnerNode
    ldfld string [LSLib]LSLib.LS.Story.Node::Name
    stloc.s 10
    ldloc.s 10
    call bool Program::IsWantedDb(string)
    brfalse DB_NEXT

    ldloc.s 4
    ldloc.s 10
    ldloca.s 11
    callvirt instance bool class [System.Collections]System.Collections.Generic.Dictionary`2<string, class [System.Collections]System.Collections.Generic.List`1<string>>::TryGetValue(!0, !1&)
    brtrue.s HAVE_ROWS
    newobj instance void class [System.Collections]System.Collections.Generic.List`1<string>::.ctor()
    stloc.s 11
    ldloc.s 4
    ldloc.s 10
    ldloc.s 11
    callvirt instance void class [System.Collections]System.Collections.Generic.Dictionary`2<string, class [System.Collections]System.Collections.Generic.List`1<string>>::set_Item(!0, !1)
    ldloc.s 5
    ldloc.s 10
    callvirt instance void class [System.Collections]System.Collections.Generic.List`1<string>::Add(!0)

  HAVE_ROWS:
    ldc.i4.0
    stloc.s 12
    br FACT_COND

  FACT_LOOP:
    ldloc.s 9
    ldfld class [LSLib]LSLib.LS.Story.FactCollection [LSLib]LSLib.LS.Story.Database::Facts
    ldloc.s 12
    callvirt instance !0 class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.Story.Fact>::get_Item(int32)
    stloc.s 13

    newobj instance void [System.Runtime]System.Text.StringBuilder::.ctor()
    stloc.s 14
    ldloc.s 14
    ldc.i4.s 91 // '['
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(char)
    pop

    ldc.i4.0
    stloc.s 15
    br COL_COND

  COL_LOOP:
    ldloc.s 15
    ldc.i4.0
    ble.s NO_COMMA
    ldloc.s 14
    ldc.i4.s 44 // ','
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(char)
    pop
  NO_COMMA:
    ldloc.s 13
    ldfld class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.Story.Value> [LSLib]LSLib.LS.Story.Fact::Columns
    ldloc.s 15
    callvirt instance !0 class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.Story.Value>::get_Item(int32)
    stloc.s 16

    ldloc.s 16
    ldloc.3
    callvirt instance valuetype [LSLib]LSLib.LS.Story.Value/Type [LSLib]LSLib.LS.Story.Value::GetBuiltinTypeId(class [LSLib]LSLib.LS.Story.Story)
    stloc.s 17

    ldloc.s 17
    ldc.i4.1 // Integer
    bne.un.s CHK_I64
    ldloc.s 16
    ldfld int32 [LSLib]LSLib.LS.Story.Value::IntValue
    stloc.s 18
    ldloc.s 14
    ldloca.s 18
    call class [System.Runtime]System.Globalization.CultureInfo [System.Runtime]System.Globalization.CultureInfo::get_InvariantCulture()
    call instance string [System.Runtime]System.Int32::ToString(class [System.Runtime]System.IFormatProvider)
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop
    br COL_NEXT

  CHK_I64:
    ldloc.s 17
    ldc.i4.2 // Integer64
    bne.un.s CHK_FLT
    ldloc.s 16
    ldfld int64 [LSLib]LSLib.LS.Story.Value::Int64Value
    stloc.s 19
    ldloc.s 14
    ldloca.s 19
    call class [System.Runtime]System.Globalization.CultureInfo [System.Runtime]System.Globalization.CultureInfo::get_InvariantCulture()
    call instance string [System.Runtime]System.Int64::ToString(class [System.Runtime]System.IFormatProvider)
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop
    br COL_NEXT

  CHK_FLT:
    ldloc.s 17
    ldc.i4.3 // Float
    bne.un.s CHK_STR
    ldloc.s 16
    ldfld float32 [LSLib]LSLib.LS.Story.Value::FloatValue
    stloc.s 20
    ldloc.s 20
    call bool [System.Runtime]System.Single::IsNaN(float32)
    brtrue.s FLT_ZERO
    ldloc.s 20
    call bool [System.Runtime]System.Single::IsInfinity(float32)
    brfalse.s FLT_OK
  FLT_ZERO:
    ldloc.s 14
    ldstr "0"
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop
    br.s COL_NEXT
  FLT_OK:
    ldloc.s 14
    ldloca.s 20
    call class [System.Runtime]System.Globalization.CultureInfo [System.Runtime]System.Globalization.CultureInfo::get_InvariantCulture()
    call instance string [System.Runtime]System.Single::ToString(class [System.Runtime]System.IFormatProvider)
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop
    br.s COL_NEXT

  CHK_STR:
    ldloc.s 16
    ldfld string [LSLib]LSLib.LS.Story.Value::StringValue
    brfalse.s FALLBACK_INT
    ldloc.s 14
    ldloc.s 16
    ldfld string [LSLib]LSLib.LS.Story.Value::StringValue
    call string [Newtonsoft.Json]Newtonsoft.Json.JsonConvert::ToString(string)
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop
    br.s COL_NEXT

  FALLBACK_INT:
    ldloc.s 16
    ldfld int32 [LSLib]LSLib.LS.Story.Value::IntValue
    stloc.s 18
    ldloc.s 14
    ldloca.s 18
    call class [System.Runtime]System.Globalization.CultureInfo [System.Runtime]System.Globalization.CultureInfo::get_InvariantCulture()
    call instance string [System.Runtime]System.Int32::ToString(class [System.Runtime]System.IFormatProvider)
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop

  COL_NEXT:
    ldloc.s 15
    ldc.i4.1
    add
    stloc.s 15
  COL_COND:
    ldloc.s 15
    ldloc.s 13
    ldfld class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.Story.Value> [LSLib]LSLib.LS.Story.Fact::Columns
    callvirt instance int32 class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.Story.Value>::get_Count()
    blt COL_LOOP

    ldloc.s 14
    ldc.i4.s 93 // ']'
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(char)
    pop
    ldloc.s 11
    ldloc.s 14
    callvirt instance string [System.Runtime]System.Object::ToString()
    callvirt instance void class [System.Collections]System.Collections.Generic.List`1<string>::Add(!0)

    ldloc.s 12
    ldc.i4.1
    add
    stloc.s 12
  FACT_COND:
    ldloc.s 12
    ldloc.s 9
    ldfld class [LSLib]LSLib.LS.Story.FactCollection [LSLib]LSLib.LS.Story.Database::Facts
    callvirt instance int32 class [System.Collections]System.Collections.Generic.List`1<class [LSLib]LSLib.LS.Story.Fact>::get_Count()
    blt FACT_LOOP

  DB_NEXT:
    ldloc.s 8
    ldc.i4.1
    add
    stloc.s 8
  DB_COND:
    ldloc.s 8
    ldloc.s 7
    ldlen
    conv.i4
    blt DB_LOOP

    // Build final JSON
    newobj instance void [System.Runtime]System.Text.StringBuilder::.ctor()
    stloc.s 21
    ldloc.s 21
    ldstr "{\"databases\":{"
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop

    ldc.i4.0
    stloc.s 22
    br KEY_COND

  KEY_LOOP:
    ldloc.s 22
    ldc.i4.0
    ble.s NO_KCOMMA
    ldloc.s 21
    ldc.i4.s 44 // ','
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(char)
    pop
  NO_KCOMMA:
    ldloc.s 5
    ldloc.s 22
    callvirt instance !0 class [System.Collections]System.Collections.Generic.List`1<string>::get_Item(int32)
    stloc.s 10
    ldloc.s 21
    ldloc.s 10
    call string [Newtonsoft.Json]Newtonsoft.Json.JsonConvert::ToString(string)
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop
    ldloc.s 21
    ldstr ":["
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop

    ldloc.s 4
    ldloc.s 10
    callvirt instance !1 class [System.Collections]System.Collections.Generic.Dictionary`2<string, class [System.Collections]System.Collections.Generic.List`1<string>>::get_Item(!0)
    stloc.s 11

    ldc.i4.0
    stloc.s 23
    br ROW_COND

  ROW_LOOP:
    ldloc.s 23
    ldc.i4.0
    ble.s NO_RCOMMA
    ldloc.s 21
    ldc.i4.s 44
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(char)
    pop
  NO_RCOMMA:
    ldloc.s 21
    ldloc.s 11
    ldloc.s 23
    callvirt instance !0 class [System.Collections]System.Collections.Generic.List`1<string>::get_Item(int32)
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop
    ldloc.s 23
    ldc.i4.1
    add
    stloc.s 23
  ROW_COND:
    ldloc.s 23
    ldloc.s 11
    callvirt instance int32 class [System.Collections]System.Collections.Generic.List`1<string>::get_Count()
    blt ROW_LOOP

    ldloc.s 21
    ldc.i4.s 93 // ']'
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(char)
    pop

    ldloc.s 22
    ldc.i4.1
    add
    stloc.s 22
  KEY_COND:
    ldloc.s 22
    ldloc.s 5
    callvirt instance int32 class [System.Collections]System.Collections.Generic.List`1<string>::get_Count()
    blt KEY_LOOP

    ldloc.s 21
    ldstr "}}"
    callvirt instance class [System.Runtime]System.Text.StringBuilder [System.Runtime]System.Text.StringBuilder::Append(string)
    pop

    ldarg.1
    ldloc.s 21
    callvirt instance string [System.Runtime]System.Object::ToString()
    call void [System.IO.FileSystem]System.IO.File::WriteAllText(string, string)
    ret
  }
}