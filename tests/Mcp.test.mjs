import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DLL = path.join(ROOT, "bin", "Bg3SaveTool.dll");
const FIXTURE_LSV = path.join(ROOT, "tests", "local_saves", "patch8_solo_epilogue_honour.lsv");

function copyTreeFiltered(src, dst, excludeNames = new Set()) {
  fs.mkdirSync(dst, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    if (excludeNames.has(ent.name)) continue;
    const s = path.join(src, ent.name);
    const d = path.join(dst, ent.name);
    if (ent.isDirectory()) copyTreeFiltered(s, d, excludeNames);
    else fs.copyFileSync(s, d);
  }
}

function runStdioMcpSession(args, messages) {
  return new Promise((resolve, reject) => {
    const child = spawn("dotnet", ["exec", "--roll-forward", "LatestMajor", DLL, "mcp", ...args], {
      cwd: ROOT,
      stdio: ["pipe", "pipe", "pipe"]
    });
    let out = "";
    let err = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (d) => { out += d; });
    child.stderr.on("data", (d) => { err += d; });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) return reject(new Error(`MCP exited with code ${code}: ${err}`));
      const lines = out.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const parsed = lines.map((l) => JSON.parse(l));
      resolve({ responses: parsed, stderr: err });
    });
    for (const msg of messages) {
      child.stdin.write(JSON.stringify(msg) + "\n", "utf8");
    }
    child.stdin.end();
  });
}

function runCliOnce(subArgs, stdinText = null) {
  return new Promise((resolve, reject) => {
    const child = spawn("dotnet", ["exec", "--roll-forward", "LatestMajor", DLL, ...subArgs], {
      cwd: ROOT,
      stdio: ["pipe", "pipe", "pipe"]
    });
    let out = "";
    let err = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (d) => { out += d; });
    child.stderr.on("data", (d) => { err += d; });
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, stdout: out, stderr: err }));
    if (stdinText !== null) child.stdin.write(stdinText, "utf8");
    child.stdin.end();
  });
}

async function main() {
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "bg3_mcp_stdio_"));
  const runtimeDir = path.join(tmpBase, "runtime");
  const savesDir = path.join(tmpBase, "saves");
  try {
    fs.mkdirSync(runtimeDir, { recursive: true });
    fs.mkdirSync(savesDir, { recursive: true });
    fs.copyFileSync(path.join(ROOT, "version.json"), path.join(runtimeDir, "version.json"));
    copyTreeFiltered(path.join(ROOT, "data"), path.join(runtimeDir, "data"), new Set([
      "user_profile.json", "user_tags.json", "snapshot.js", "maps", "items_sprite.jpg"
    ]));
    // Stage sample community pack + a vanilla-collision test pack in runtimeDir/packs
    const packsDir = path.join(runtimeDir, "packs");
    fs.mkdirSync(packsDir, { recursive: true });
    fs.copyFileSync(
      path.join(ROOT, "docs", "examples", "sample_mod_pack.json"),
      path.join(packsDir, "community_demo-astral-armory.json")
    );
    fs.writeFileSync(
      path.join(packsDir, "community_collision-check.json"),
      JSON.stringify({
        schemaVersion: 1,
        revision: 1,
        mod: { uuid: "__community__", packId: "collision-check", name: "Vanilla Guard Test", source: "unit test" },
        catalog: [{
          id: "MAG_StrongString_Longbow",
          zh: "伪造泰坦弦弓",
          slot: "远程武器",
          act: "第一幕",
          effect: "Should never overwrite vanilla",
          source: "test"
        }],
        rules: [{
          kind: "status",
          id: "DEMO_ASTRAL_FOCUS_AURA",
          zh: "星界灵光(副源)",
          effect: "Second pack note on same status",
          source: "unit test"
        }]
      }, null, 2),
      "utf8"
    );

    const hasFixture = fs.existsSync(FIXTURE_LSV);
    if (hasFixture) {
      const saveSub = path.join(savesDir, "HonourEpilogue_Test");
      fs.mkdirSync(saveSub, { recursive: true });
      fs.copyFileSync(FIXTURE_LSV, path.join(saveSub, "HonourMode.lsv"));
    }

    let passed = 0;
    const check = (name, fn) => {
      fn();
      passed++;
      console.log(`  [PASS] ${name}`);
    };

    const reqs = [
      { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "mcp-test", version: "1.0" } } },
      { jsonrpc: "2.0", method: "notifications/initialized" },
      { jsonrpc: "2.0", id: 2, method: "ping" },
      { jsonrpc: "2.0", id: 3, method: "tools/list", params: {} },
      { jsonrpc: "2.0", id: 4, method: "resources/list", params: {} },
      { jsonrpc: "2.0", id: 5, method: "prompts/list", params: {} },
      { jsonrpc: "2.0", id: 6, method: "prompts/get", params: { name: "optimize_party_builds", arguments: { goal: "Honour Mode no elixirs" } } },
      { jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "search_catalog", arguments: { query: "泰坦弦弓", limit: 3 } } },
      { jsonrpc: "2.0", id: 8, method: "tools/call", params: { name: "get_build_templates", arguments: { query: "散打" } } },
      { jsonrpc: "2.0", id: 9, method: "tools/call", params: { name: "update_bd_loadout", arguments: { stage: "Act 2", note: "Stdio测试", members: [{ memberIndex: 0, name: "测试主角", buildId: "demo_astral_blade", slots: { ranged: "MAG_StrongString_Longbow", ring1: "MOD_DEMO_Astral_Signet" } }] } } },
      { jsonrpc: "2.0", id: 10, method: "resources/read", params: { uri: "bg3://workbench/loadout/current" } },
      { jsonrpc: "2.0", id: 11, method: "tools/call", params: { name: "undo_last_bd_loadout", arguments: {} } },
      { jsonrpc: "2.0", id: 12, method: "tools/call", params: { name: "get_mod_reference", arguments: { view: "all", spoilerSafe: false } } },
      { jsonrpc: "2.0", id: 13, method: "tools/call", params: { name: "search_catalog", arguments: { query: "星界聚焦指环", limit: 5 } } },
      { jsonrpc: "2.0", id: 14, method: "tools/call", params: { name: "get_build_templates", arguments: { buildId: "demo_astral_blade" } } },
      { jsonrpc: "2.0", id: 15, method: "resources/read", params: { uri: "bg3://packs/active" } }
    ];

    if (hasFixture) {
      reqs.push(
        { jsonrpc: "2.0", id: 20, method: "tools/call", params: { name: "list_saves", arguments: { limit: 5 } } },
        { jsonrpc: "2.0", id: 21, method: "tools/call", params: { name: "get_save_overview", arguments: { includeRawStatuses: true } } },
        { jsonrpc: "2.0", id: 22, method: "tools/call", params: { name: "get_missable_and_route_plan", arguments: { act: "CURRENT", spoilerSafe: true } } },
        { jsonrpc: "2.0", id: 23, method: "tools/call", params: { name: "get_inventory_and_loadout", arguments: { onlyIdle: false, includeModItems: true } } },
        { jsonrpc: "2.0", id: 24, method: "tools/call", params: { name: "get_quests_and_story", arguments: { status: "all", spoilerSafe: true } } },
        { jsonrpc: "2.0", id: 25, method: "resources/read", params: { uri: "bg3://save/latest/brief" } }
      );
    }

    const { responses, stderr } = await runStdioMcpSession(["--root", runtimeDir, "--saves-dir", savesDir], reqs);
    const byId = new Map(responses.map((r) => [r.id, r]));

    check("Stdio MCP produces clean stdout JSON-RPC with zero stderr noise and ignores notifications", () => {
      assert.equal(stderr.trim(), "");
      assert.equal(responses.length, reqs.filter((r) => r.id !== undefined).length);
    });

    check("initialize / ping / tools / resources / prompts advertise full v1 capabilities", () => {
      assert.equal(byId.get(1).result.serverInfo.name, "bg3-save-companion");
      assert.equal(byId.get(1).result.protocolVersion, "2025-03-26");
      assert.deepEqual(byId.get(2).result, {});
      assert.equal(byId.get(3).result.tools.length, 11);
      assert.equal(byId.get(4).result.resources.length, 3);
      assert.equal(byId.get(5).result.prompts.length, 4);
      assert.ok(byId.get(6).result.messages[0].content.text.includes("Honour Mode no elixirs"));
    });

    check("search_catalog & get_build_templates resolve vanilla and active Community Pack entries", () => {
      const sc = JSON.parse(byId.get(7).result.content[0].text);
      assert.equal(byId.get(7).result.isError, false);
      assert.equal(sc.items[0].id, "MAG_StrongString_Longbow");
      const bt = JSON.parse(byId.get(8).result.content[0].text);
      assert.equal(byId.get(8).result.isError, false);
      assert.ok(bt.count >= 1);
      const packSc = JSON.parse(byId.get(13).result.content[0].text);
      assert.equal(packSc.items[0].id, "MOD_DEMO_Astral_Signet");
      assert.equal(packSc.items[0].fromPack, true);
      const packBuild = JSON.parse(byId.get(14).result.content[0].text);
      assert.equal(packBuild.build.id, "demo_astral_blade");
      assert.equal(packBuild.build.fromPack, true);
    });

    check("get_mod_reference enforces vanilla preservation, multi-source rule grouping, and bg3://packs/active resource", () => {
      const mr = JSON.parse(byId.get(12).result.content[0].text);
      assert.equal(byId.get(12).result.isError, false);
      assert.equal(mr.coverage.activePacks, 2);
      assert.ok(mr.items.some((i) => i.id === "MOD_DEMO_Astral_Signet"));
      assert.ok(mr.conflicts.some((c) => c.id === "MAG_StrongString_Longbow" && c.reason === "vanilla_preserved"));
      assert.ok(mr.sharedRuleGroups.some((g) => g.id === "DEMO_ASTRAL_FOCUS_AURA" && g.sourceCount === 2));
      assert.ok(Array.isArray(mr.xpCurves) && mr.xpCurves.length === 1);
      const activeRes = JSON.parse(byId.get(15).result.contents[0].text);
      assert.equal(activeRes.coverage.activePacks, 2);
    });

    check("update_bd_loadout accepts active pack build/item, reflects in resource, and undo restores cleanly", () => {
      const up = JSON.parse(byId.get(9).result.content[0].text);
      assert.equal(byId.get(9).result.isError, false);
      assert.equal(up.ok, true);
      assert.equal(up.undoAvailable, true);
      const resCur = JSON.parse(byId.get(10).result.contents[0].text);
      assert.equal(resCur.loadoutStage, "Act 2");
      assert.equal(resCur.loadoutParty[0].buildId, "demo_astral_blade");
      assert.equal(resCur.loadoutParty[0].slots.ranged, "MAG_StrongString_Longbow");
      assert.equal(resCur.loadoutParty[0].slots.ring1, "MOD_DEMO_Astral_Signet");
      const undo = JSON.parse(byId.get(11).result.content[0].text);
      assert.equal(byId.get(11).result.isError, false);
      assert.equal(undo.ok, true);
      const profAfter = JSON.parse(fs.readFileSync(path.join(runtimeDir, "data", "user_profile.json"), "utf8"));
      assert.equal(profAfter.updatedBy, "ai_mcp_undo");
      assert.equal(profAfter._aiUndoSnapshot, undefined);
    });

    if (hasFixture) {
      check("Real .lsv save inspection exposes equipped gear, mods[], rawStatuses, modItems & briefing with zero local path leaks", () => {
        const lsRaw = byId.get(20).result.content[0].text;
        assert.ok(!lsRaw.includes(savesDir) && !lsRaw.includes(":\\"), "list_saves leaked local path");
        const ls = JSON.parse(lsRaw);
        assert.equal(ls.totalDiscovered, 1);
        assert.equal(ls.saves[0].saveId, "HonourEpilogue_Test");

        const ov = JSON.parse(byId.get(21).result.content[0].text);
        assert.equal(ov.party[0].name, "冷");
        assert.ok(Object.keys(ov.party[0].equipped).length >= 10);
        assert.ok(Array.isArray(ov.mods), "get_save_overview must return mods[]");
        assert.ok(Array.isArray(ov.party[0].rawStatuses), "includeRawStatuses=true must include rawStatuses[]");
        assert.equal(ov.packsSummary.activePacks, 2);

        const rt = JSON.parse(byId.get(22).result.content[0].text);
        assert.equal(rt.currentAct, 3);
        assert.ok(Array.isArray(rt.missableGates));

        const inv = JSON.parse(byId.get(23).result.content[0].text);
        assert.ok(inv.totalOwnedNotableItems >= 50);
        assert.ok(Array.isArray(inv.modItems), "includeModItems=true must include modItems[]");

        const qs = JSON.parse(byId.get(24).result.content[0].text);
        assert.ok(qs.quests.every((q) => !/^(HIDDEN_TUT_|TUT_)/i.test(q.id)));

        const briefMd = byId.get(25).result.contents[0].text;
        assert.ok(briefMd.includes("# 博德之门3 存档简报") && briefMd.includes("Equipped:") && briefMd.includes("## 已启用 Mod 与社区资料包"));
        assert.ok(!briefMd.includes(savesDir) && !briefMd.includes(":\\"), "briefing leaked local path");
      });

      const cliDump = await runCliOnce(["dump", "--root", runtimeDir, "--saves-dir", savesDir, "--save", "latest", "--include-raw-statuses", "--include-mod-items"]);
      check("CLI dump produces stable schemaVersion 31 v1 JSON with zero local paths", () => {
        assert.equal(cliDump.code, 0, cliDump.stderr);
        assert.ok(!cliDump.stdout.includes(savesDir) && !cliDump.stdout.includes(":\\"), "CLI dump leaked local path");
        const dj = JSON.parse(cliDump.stdout);
        assert.equal(dj.apiVersion, 1);
        assert.equal(dj.schemaVersion, 31);
        assert.equal(dj.save.party[0].name, "冷");
        assert.ok(Array.isArray(dj.save.party[0].rawStatuses));
        assert.equal(dj.packs.coverage.activePacks, 2);
      });
    } else {
      console.log("  [INFO] Skipping real .lsv stdio checks (tests/local_saves/patch8_solo_epilogue_honour.lsv absent).");
    }

    console.log(`Mcp.test.mjs: ${passed} checks passed`);
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
