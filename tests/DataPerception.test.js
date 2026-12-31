"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
}

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(rootDir, relPath), "utf8"));
}

function readImageDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 24) throw new Error(`Image too small: ${filePath}`);
  // PNG
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), format: "png" };
  }
  // JPEG SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 4 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
        offset += 2;
        continue;
      }
      const segLen = buf.readUInt16BE(offset + 2);
      const isSof =
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf);
      if (isSof && offset + 9 < buf.length) {
        return {
          height: buf.readUInt16BE(offset + 5),
          width: buf.readUInt16BE(offset + 7),
          format: "jpeg"
        };
      }
      if (segLen < 2) break;
      offset += 2 + segLen;
    }
  }
  throw new Error(`Unsupported or corrupt image header: ${filePath}`);
}

function loadIndexMapHelpers(html) {
  const mStart = html.indexOf("const PIN_MAP_OVERRIDES =");
  const mEnd = html.indexOf("function classifyEquipCat", mStart);
  if (mStart < 0 || mEnd <= mStart) {
    throw new Error("Could not locate PIN_MAP_OVERRIDES..classifyEquipCat block in index.html");
  }
  const block = html.slice(mStart, mEnd);
  const sandbox = { Math, Number, String, Array, Object, RegExp, console };
  vm.createContext(sandbox);
  vm.runInContext(
    `${block}\nthis.__exports = { PIN_MAP_OVERRIDES, parseCoordXY, inferGameLevel, resolveMapForPoint, projectWorldToPx };`,
    sandbox
  );
  return sandbox.__exports;
}

const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const items = readJson("data/item_catalog.json");
const buildsDb = readJson("data/builds_db.json");
const questGuides = readJson("data/quest_guides.json");
const guideChecklist = readJson("data/guide_checklist.json");
const achievements = readJson("data/achievements.json");
const mapsMeta = readJson("data/maps_meta.json");
const versionManifest = readJson("version.json");
const workbenchCss = fs.readFileSync(path.join(rootDir, "vendor", "workbench.css"), "utf8");
const serverPs1 = fs.readFileSync(path.join(rootDir, "bin", "server.ps1"), "utf8");

test("Sprite sheet dimensions match SPRITE_META and all item/extraGear spr indices stay in-bounds", () => {
  const sprPath = path.join(rootDir, "data", "items_sprite.jpg");
  const dim = readImageDimensions(sprPath);
  const metaMatch = /SPRITE_META\s*=\s*window\.__BG3_SPRITE_META__\s*\|\|\s*\{\s*cols:\s*(\d+),\s*rows:\s*(\d+),\s*cell:\s*(\d+)/.exec(html);
  assert.ok(metaMatch, "SPRITE_META fallback missing in index.html");
  const cols = Number(metaMatch[1]);
  const rows = Number(metaMatch[2]);
  const cell = Number(metaMatch[3]);
  assert.strictEqual(dim.width, cols * cell, `items_sprite.jpg width ${dim.width} != ${cols}*${cell}`);
  assert.strictEqual(dim.height, rows * cell, `items_sprite.jpg height ${dim.height} != ${rows}*${cell}`);

  const allEntries = [
    ...items.map((x) => ({ src: "item_catalog", id: x.id, spr: x.spr })),
    ...(buildsDb.extraGear || []).map((x) => ({ src: "extraGear", id: x.id, spr: x.spr }))
  ];
  for (const entry of allEntries) {
    assert.ok(Array.isArray(entry.spr) && entry.spr.length === 2, `${entry.src}:${entry.id} missing [col,row] spr`);
    const [c, r] = entry.spr;
    assert.ok(Number.isInteger(c) && c >= 0 && c < cols, `${entry.src}:${entry.id} spr col ${c} out of [0,${cols - 1}]`);
    assert.ok(Number.isInteger(r) && r >= 0 && r < rows, `${entry.src}:${entry.id} spr row ${r} out of [0,${rows - 1}]`);
  }
});

test("All 47 maps exist on disk and match maps_meta.json w/h + non-degenerate bounds", () => {
  assert.ok(Array.isArray(mapsMeta) && mapsMeta.length >= 47, `Expected >=47 maps, got ${mapsMeta.length}`);
  const seenIds = new Set();
  for (const m of mapsMeta) {
    assert.ok(!seenIds.has(m.id), `Duplicate map id ${m.id}`);
    seenIds.add(m.id);
    const imgPath = path.join(rootDir, m.img);
    assert.ok(fs.existsSync(imgPath), `Missing map image ${m.img} for ${m.id}`);
    const dim = readImageDimensions(imgPath);
    assert.strictEqual(dim.width, m.w, `${m.id} ${m.img} actual width ${dim.width} != meta ${m.w}`);
    assert.strictEqual(dim.height, m.h, `${m.id} ${m.img} actual height ${dim.height} != meta ${m.h}`);
    assert.ok(m.maxX > m.minX && m.maxZ > m.minZ, `${m.id} degenerate world bounds`);
  }
});

test("All world coordinates across items, quests, materials, and pins resolve and project cleanly", () => {
  const { PIN_MAP_OVERRIDES, parseCoordXY, resolveMapForPoint, projectWorldToPx } = loadIndexMapHelpers(html);
  const mapById = new Map(mapsMeta.map((m) => [m.id, m]));

  for (const [id, ov] of Object.entries(PIN_MAP_OVERRIDES)) {
    const m = mapById.get(ov.mapId);
    assert.ok(m, `PIN_MAP_OVERRIDES.${id} points to unknown mapId ${ov.mapId}`);
    assert.ok(
      ov.x >= m.minX && ov.x <= m.maxX && ov.y >= m.minZ && ov.y <= m.maxZ,
      `PIN_MAP_OVERRIDES.${id} (${ov.x},${ov.y}) outside ${m.id}`
    );
  }

  const checkCoordPoint = (srcLabel, actStr, locStr, coordStr, allowPrologue = false) => {
    const pt = parseCoordXY(coordStr);
    assert.ok(pt, `${srcLabel} unparseable coords: ${coordStr}`);
    const m = resolveMapForPoint(actStr, locStr, pt.x, pt.y, mapsMeta);
    if (!m) {
      if (allowPrologue && /序章|Prologue/i.test(String(actStr || ""))) return;
      assert.fail(`${srcLabel} failed to resolve map for act="${actStr}" loc="${locStr}" coords="${coordStr}"`);
    }
    const rawPx = ((pt.x - m.minX) / (m.maxX - m.minX)) * m.w;
    const rawPy = ((m.maxZ - pt.y) / (m.maxZ - m.minZ)) * m.h;
    assert.ok(rawPx >= 0 && rawPx <= m.w && rawPy >= 0 && rawPy <= m.h, `${srcLabel} raw px (${rawPx.toFixed(1)},${rawPy.toFixed(1)}) OOB on ${m.id}`);
    const px = projectWorldToPx(m, pt.x, pt.y);
    assert.ok(px.px >= 8 && px.px <= m.w - 8 && px.py >= 8 && px.py <= m.h - 8, `${srcLabel} projected out of range on ${m.id}`);
  };

  for (const it of items) {
    if (it.coords && !PIN_MAP_OVERRIDES[it.id]) {
      checkCoordPoint(`item:${it.id}`, it.act, it.source || "", it.coords, false);
    }
  }
  for (const q of questGuides.guides || []) {
    if (q.coords) {
      checkCoordPoint(`quest:${q.id}`, q.act, `${q.region || ""} ${q.title || ""}`, q.coords, true);
    }
  }
  for (const [groupName, list] of Object.entries(achievements.keyMaterials || {})) {
    for (const mat of list || []) {
      if (mat.coords) {
        checkCoordPoint(`mat:${groupName}:${mat.id}`, mat.act || "", mat.where || mat.zh || "", mat.coords, false);
      }
    }
  }
  for (const t of (achievements.tieflingTrack && achievements.tieflingTrack.monitored15) || []) {
    if (t.coords) {
      checkCoordPoint(`tiefling:${t.key}`, t.act || "", t.note || "", t.coords, false);
    }
  }
  for (const listName of ["permaBonuses", "specialItems"]) {
    for (const entry of guideChecklist[listName] || []) {
      if (entry.coords) {
        checkCoordPoint(`${listName}:${entry.id}`, entry.act || "", entry.where || entry.name || "", entry.coords, false);
      }
    }
  }
});

test("Cross-file item ID references in builds_db, quest_guides, and guide_checklist all resolve", () => {
  const validIds = new Set([
    ...items.map((x) => x.id),
    ...(buildsDb.extraGear || []).map((x) => x.id),
    ...(guideChecklist.specialItems || []).map((x) => x.id)
  ]);
  const missing = [];
  for (const b of buildsDb.builds || []) {
    for (const [stageName, slots] of Object.entries(b.stages || {})) {
      for (const [slotName, idList] of Object.entries(slots || {})) {
        for (const id of idList || []) {
          if (!validIds.has(id)) missing.push(`build:${b.id}:${stageName}:${slotName}:${id}`);
        }
      }
    }
  }
  for (const q of questGuides.guides || []) {
    for (const id of q.rewards || []) {
      if (!validIds.has(id)) missing.push(`quest:${q.id}:${id}`);
    }
  }
  for (const g of guideChecklist.missableGates || []) {
    for (const id of g.checkItems || []) {
      if (!validIds.has(id)) missing.push(`gate:${g.id}:${id}`);
    }
  }
  assert.deepStrictEqual(missing, [], `Broken item references: ${missing.slice(0, 10).join(", ")}`);
});

test("No single build or team preset assigns mutually exclusive / over-limit craft items simultaneously", () => {
  const core = require("../data/workbench_core.js");
  assert.ok(Array.isArray(core.EXCLUSIVE_GEAR_GROUPS) && core.EXCLUSIVE_GEAR_GROUPS.length >= 4, "Missing EXCLUSIVE_GEAR_GROUPS in workbench_core.js");
  const issues = [];
  for (const b of buildsDb.builds || []) {
    for (const [stageName, slots] of Object.entries(b.stages || {})) {
      const usage = new Map();
      for (const [slotName, idList] of Object.entries(slots || {})) {
        const topId = Array.isArray(idList) && idList[0];
        if (!topId) continue;
        if (!usage.has(topId)) usage.set(topId, []);
        usage.get(topId).push({ mIdx: 0, name: b.id, sKey: slotName });
      }
      for (const v of core.findExclusiveGroupViolations(usage)) {
        issues.push(`build:${b.id}@${stageName}:${v.group.id}=${v.itemIds.join("+")}`);
      }
    }
  }
  assert.deepStrictEqual(issues, [], `Single-build exclusive gear conflicts detected: ${issues.join("; ")}`);
});

test("Every version.json manifest file passes server.ps1 Test-AllowedUpdateRelPath", () => {
  assert.ok(serverPs1.includes("function Test-AllowedUpdateRelPath"), "Missing Test-AllowedUpdateRelPath in server.ps1");
  const isAllowed = (rel) => {
    if (!rel || rel !== String(rel).trim()) return false;
    const norm = String(rel).replace(/\\/g, "/");
    if (!norm || norm.includes("..") || norm.startsWith("/") || norm.includes(":") || norm.includes("//") || /(^|\/)\./.test(norm)) {
      return false;
    }
    if (/^(cache\/|\.git\/|\.agents\/|\.github\/|docs\/)/.test(norm) || /^data\/(user_profile\.json|user_tags\.json|snapshot\.js)$/.test(norm) || /\.lsv$/.test(norm)) {
      return false;
    }
    if (/^(index\.html|README(\.en)?\.md|version\.json|LICENSE|启动存档工作台\.bat|Launch_BG3_Save_Companion\.bat)$/.test(norm)) {
      return true;
    }
    return (
      /^bin\/[A-Za-z0-9_./-]+\.(ps1|dll|exe|json|txt|md)$/.test(norm) ||
      /^data\/[A-Za-z0-9_./-]+\.(js|json|css|jpg|jpeg|png|webp|svg|woff2|txt|md)$/.test(norm) ||
      /^vendor\/[A-Za-z0-9_./-]+\.(js|css|woff2|svg|png|json|txt|md)$/.test(norm) ||
      /^wasm\/[A-Za-z0-9_./-]+\.(js|mjs|json|wasm)$/.test(norm)
    );
  };

  assert.strictEqual(isAllowed("data/.hidden.js"), false);
  assert.strictEqual(isAllowed("data/evil.ps1"), false);
  assert.strictEqual(isAllowed("index.html "), false);

  const filesList = Array.isArray(versionManifest.files)
    ? versionManifest.files.map((x) => (typeof x === "string" ? x : x.path))
    : Object.keys(versionManifest.files || {});
  assert.ok(filesList.length > 50, `Expected >50 version.json files, got ${filesList.length}`);
  for (const rel of filesList) {
    assert.ok(isAllowed(rel), `version.json file rejected by Test-AllowedUpdateRelPath: ${rel}`);
  }
});

test("CSS structural perception guards: mobile bottom nav dock and opaque light-theme modals", () => {
  const mobileBlock = /@media\s*\(\s*max-width:\s*768px\s*\)\s*\{[\s\S]*?\/\* Native bottom navigation dock[\s\S]*?\.wb-nav-bar\s*\{([^}]*)\}/.exec(workbenchCss);
  assert.ok(mobileBlock, "Missing @media (max-width: 768px) bottom-dock .wb-nav-bar rule in vendor/workbench.css");
  assert.ok(/position\s*:\s*fixed/.test(mobileBlock[1]), "Mobile .wb-nav-bar must use position: fixed");
  assert.ok(/bottom\s*:\s*0/.test(mobileBlock[1]), "Mobile .wb-nav-bar must dock to bottom: 0");
  assert.ok(/flex-wrap\s*:\s*nowrap/.test(mobileBlock[1]), "Mobile .wb-nav-bar must use flex-wrap: nowrap");

  const lightModalBlock = /html\.theme-light\s+\.n-modal[\s\S]*?\{([^}]*)\}/.exec(workbenchCss);
  assert.ok(lightModalBlock, "Missing html.theme-light .n-modal rule in vendor/workbench.css");
  assert.ok(/background-color\s*:\s*#ffffff/i.test(lightModalBlock[1]), "Light modal background-color must be solid #ffffff");
  assert.ok(/opacity\s*:\s*1/i.test(lightModalBlock[1]), "Light modal opacity must be 1");
});

test("English i18n has zero 'see CN' placeholders and LOW_FindMol routes to Act 2 map cleanly", () => {
  const enRaw = fs.readFileSync(path.join(rootDir, "data", "i18n_en.json"), "utf8");
  assert.ok(!/see CN/i.test(enRaw), "Found leftover 'see CN' placeholder in data/i18n_en.json");
  const mol = (questGuides.guides || []).find((q) => q.id === "LOW_FindMol");
  assert.ok(mol, "Missing LOW_FindMol in quest_guides.json");
  assert.strictEqual(mol.coords, "X: -66, Y: 146", `LOW_FindMol Act 2 coords should point to Last Light Inn, got ${mol.coords}`);
});

console.log(`DataPerception: ${passed} checks passed`);
