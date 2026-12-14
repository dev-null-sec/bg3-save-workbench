"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const rootDir = path.resolve(__dirname, "..");

const core = require(path.join(rootDir, "data", "workbench_core.js"));
const buildsDb = JSON.parse(fs.readFileSync(path.join(rootDir, "data", "builds_db.json"), "utf8"));
const i18nEn = JSON.parse(fs.readFileSync(path.join(rootDir, "data", "i18n_en.json"), "utf8"));

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
}

test("parseStatStringToMap parses ZH and EN formats including parenthetical notes", () => {
  const m1 = core.parseStatStringToMap("力8（山丘棒）敏17 体14 智8 感10 魅16");
  assert.deepStrictEqual(m1, { str: 8, dex: 17, con: 14, int: 8, wis: 10, cha: 16 });
  const m2 = core.parseStatStringToMap("STR 8 DEX 16 CON 14 INT 10 WIS 10 CHA 16");
  assert.deepStrictEqual(m2, { str: 8, dex: 16, con: 14, int: 10, wis: 10, cha: 16 });
});

test("computePointBuyMeta validates legal 27/27 spreads and flags illegal triple-16", () => {
  const legal = core.computePointBuyMeta({ str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 }, "cha", "en");
  assert.strictEqual(legal.pbOk, true);
  assert.strictEqual(legal.minCost, 27);
  assert.ok(legal.pbSplitText.includes("CHA 14(+2)"));

  const illegal = core.computePointBuyMeta({ str: 16, dex: 10, con: 16, int: 8, wis: 8, cha: 16 }, "str", "zh");
  assert.strictEqual(illegal.pbOk, false);
  assert.ok(illegal.minCost > 27);
});

test("inferAsiAndHalfFeats handles primary half-feat and +2 ASI accurately", () => {
  const r = core.inferAsiAndHalfFeats("Lv4 双持客 → Lv8 魅力+2 → Lv12 演员(魅+1)", "cha");
  assert.strictEqual(r.asi, 3);
  assert.strictEqual(r.halfByKey.cha, 0);
});

test("All 24 ZH and EN builds pass strict 27/27 point-buy and 12-level stepper invariants", () => {
  const builds = buildsDb.builds || [];
  const enBuilds = (i18nEn.builds && i18nEn.builds.builds) || {};
  assert.ok(builds.length >= 24, `Expected >=24 builds, got ${builds.length}`);
  for (const b of builds) {
    const pKeyObj = core.BD_STAT_KEYS.find(s => s.zh === core.inferPrimaryZhFromStats(b, core.parseStatStringToMap(b.abilityStats))) || core.BD_STAT_KEYS[1];
    const metaZh = core.computePointBuyMeta(core.parseStatStringToMap(b.abilityStats), pKeyObj.key, "zh");
    assert.strictEqual(metaZh.minCost, 27, `ZH ${b.id} point-buy cost=${metaZh.minCost} (${b.abilityStats})`);
    assert.strictEqual(b.buildGuide.levelSteps.length, 12, `ZH ${b.id} levelSteps != 12`);

    const eb = enBuilds[b.id];
    assert.ok(eb, `Missing EN build ${b.id}`);
    const metaEn = core.computePointBuyMeta(core.parseStatStringToMap(eb.abilityStats), pKeyObj.key, "en");
    assert.strictEqual(metaEn.minCost, 27, `EN ${b.id} point-buy cost=${metaEn.minCost} (${eb.abilityStats})`);
    assert.strictEqual(eb.buildGuide.levelSteps.length, 12, `EN ${b.id} levelSteps != 12`);
  }
});

test("localizeStoryNight strips Chinese prefix on unmapped/mod camp events (Issue #14 guard)", () => {
  const res = core.localizeStoryNight(
    {
      nightId: "NIGHT_HT_Ceremorphosis3b_49f8eaa6-3a8c-415c-b20a-48c4f2a645ce",
      key: "NIGHT_HT_Ceremorphosis3b",
      title: "营地事件：HT Ceremorphosis3b",
      window: ""
    },
    "en",
    {},
    i18nEn.story.campNights
  );
  assert.strictEqual(res.title, "Camp Event: HT Ceremorphosis3b");

  const mapped = core.localizeStoryNight(
    { key: "NIGHT_AstarionHungerC_Bite", title: "阿斯代伦夜袭吸血" },
    "en",
    {},
    i18nEn.story.campNights
  );
  assert.ok(mapped.title.includes("Astarion"), "Expected English Astarion title");
  assert.ok(!/[\u4e00-\u9fff]/.test(mapped.title), "Mapped EN title must not contain CJK");
});

test("localizeEvidence handles Party Bonus, Held, and Quest prefixes in English mode", () => {
  const ownerMap = { "影心": "Shadowheart", "阿斯代伦": "Astarion" };
  const mapFn = x => ownerMap[x] || x;
  assert.strictEqual(core.localizeEvidence("全队增益:影心,阿斯代伦", "en", mapFn), "Party Bonus: Shadowheart, Astarion");
  assert.strictEqual(core.localizeEvidence("持有:影心", "en", mapFn), "Held: Shadowheart");
  assert.strictEqual(core.localizeEvidence("任务完成:ORI_Gale", "en", mapFn), "Completed: ORI_Gale");
});

test("i18n_en.json has zero unintended CJK strings", () => {
  function findCjk(o, p = "") {
    let out = [];
    if (typeof o === "string") {
      if (/[\u4e00-\u9fff]/.test(o) && !p.startsWith("brand.zh") && p !== "ui.switchLangTitle") out.push(p);
    } else if (Array.isArray(o)) o.forEach((v, i) => out.push(...findCjk(v, `${p}[${i}]`)));
    else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) out.push(...findCjk(v, p ? `${p}.${k}` : k));
    return out;
  }
  const leaks = findCjk(i18nEn);
  assert.deepStrictEqual(leaks, [], `CJK leaks found in i18n_en.json: ${leaks.join(", ")}`);
});

console.log(`FrontendLogic.test.js PASSED (${passed} tests).`);
