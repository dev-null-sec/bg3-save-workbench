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

test("computeMemberStatBreakdown enforces natural 20 cap vs Araj/Mirror 24 cap and applies gear/elixir overrides", () => {
  // 17 base + 1 Hag + 4 ASI => natural capped at 20, Mirror +2 => 22, Mirror +1 Patriar CHA => 23
  const chaFull = core.computeMemberStatBreakdown({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 17 },
    primaryKey: "cha",
    asiBonus: 4,
    hasHag: true,
    hasMirror: true,
    hasMirrorMinorCha: true,
    slotItemIds: ["MAG_GleamingSorcery_Hat"] // +2 CHA (cap 22)
  });
  assert.strictEqual(chaFull.naturalFinals.cha, 23, "17+1(Hag)+2(ASI->20)+2(Mirror)+1(Patriar) = 23");
  assert.strictEqual(chaFull.overCappedNatural.cha, 2, "Overflow above 20 from extra ASI should be flagged");
  assert.strictEqual(chaFull.finals.cha, 24, "Birthright (+2 cap 22) applies before Mirror (+2/+1 cap 24) -> 24 CHA");

  // 8 base DEX + Gloves of Dexterity => naturalFinals.dex = 8, finals.dex = 18 (locked)
  const dexGlove = core.computeMemberStatBreakdown({
    stMap: { str: 8, dex: 8, con: 16, int: 8, wis: 12, cha: 17 },
    primaryKey: "cha",
    asiBonus: 2,
    slotItemIds: ["MAG_BG_OfDexterity_Gloves"],
    elixirStr: "云巨人力量灵药 (27力)"
  });
  assert.strictEqual(dexGlove.naturalFinals.dex, 8);
  assert.strictEqual(dexGlove.finals.dex, 18);
  assert.strictEqual(dexGlove.lockedByKey.dex.source, "gear");
  assert.strictEqual(dexGlove.finals.str, 27);
  assert.strictEqual(dexGlove.lockedByKey.str.source, "elixir");

  // Graceful Cloth (+2 DEX cap 20) without reaching 20 from natural/Mirror => reaches 20
  const grace = core.computeMemberStatBreakdown({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 14 },
    primaryKey: "dex",
    asiBonus: 2,
    hasMirror: false,
    slotItemIds: ["MAG_BarbMonk_Defensive_Cloth"]
  });
  assert.strictEqual(grace.naturalFinals.dex, 18);
  assert.strictEqual(grace.finals.dex, 20);
});

test("Armor & shield proficiency filter protects casters/monks while allowing Elven/Helldusk and Human shields", () => {
  const sorcProf = core.getArmorShieldProficiency("11火龙术/1邪魔锁", "");
  assert.strictEqual(sorcProf.heavy, false);
  assert.strictEqual(sorcProf.medium, false);
  assert.strictEqual(core.canEquipFallbackItem({ id: "ARM_Plate_2", slot: "护甲/服装", effect: "基础AC 19 (重甲·板甲)" }, sorcProf), false);
  assert.strictEqual(core.canEquipFallbackItem({ id: "MAG_Potent_Robe", slot: "护甲/服装", effect: "基础AC 10 (服装)" }, sorcProf), true);
  assert.strictEqual(core.canEquipFallbackItem({ id: "MAG_Infernal_Plate_Armor", slot: "护甲/服装", effect: "基础AC 21 (重甲·板甲)；视为熟练" }, sorcProf), true);

  const humanWiz = core.getArmorShieldProficiency("法师", "Human");
  assert.strictEqual(humanWiz.shield, true);
  assert.strictEqual(core.canEquipFallbackItem({ id: "SHD_Test", slot: "盾牌", effect: "AC+2" }, humanWiz), true);
});

test("auditSaveMemberAgainstBd detects Lv4 half-feat alignment, odd-stat waste, Titanstring+Elixir, and early multiclass", () => {
  // 1) tb_oh_monk at Lv6: 15 CON + Lv4 Tavern Brawler (+1) = 16 aligned, Hill Giant 21 STR locked, CHA 9 odd waste
  const monkAudit = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
    primaryKey: "wis",
    featsStr: "4级酒馆殴斗者(体+1) → 11级(8僧)感知+2 → 12级(4贼)警觉",
    classHints: ["武僧", "游荡者"],
    buildName: "散打盗僧",
    plannedElixir: "云巨人力量灵药 (27力)",
    dumpStrElixir: true,
    saveMember: {
      level: 6,
      classes: "武僧(散打宗)",
      classSplits: [{ key: "monk", zh: "武僧", level: 6 }],
      elixir: "山丘巨人力量药水 (21力)",
      hagHairStat: "",
      abilities: { str: 21, dex: 16, con: 16, int: 8, wis: 16, cha: 9 }
    }
  });
  assert.strictEqual(monkAudit.overall, "warn");
  assert.strictEqual(monkAudit.cells.find(c => c.key === "con").status, "ok", "CON 15 + Lv4 TB(+1) should align with save 16");
  assert.strictEqual(monkAudit.cells.find(c => c.key === "str").status, "lock", "Hill Giant Elixir 21 STR should show locked");
  assert.ok(monkAudit.issues.some(i => i.code === "odd_waste" && i.key === "cha"), "Should flag CHA 9 odd waste");
  assert.strictEqual(monkAudit.inferredBaseMap.con, 15, "Reverse inference should recover Lv1 CON 15");

  // 2) Swords Bard Archer at Lv6 with Hag Hair DEX + Hill Giant Elixir + Titanstring Bow => valid!
  const bardAudit = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 17, con: 14, int: 8, wis: 10, cha: 16 },
    primaryKey: "dex",
    featsStr: "4级神射手 → 10级诗人专长敏捷+2",
    classHints: ["吟游诗人", "战士", "法师"],
    buildName: "10/1/1 剑舞控场射手",
    plannedElixir: "嗜血灵药",
    dumpStrElixir: false,
    hasHagPlanned: true,
    saveEquippedIds: ["MAG_StrongString_Longbow"],
    savePermaAcquired: { hagHair: true, hagOwnerIsSelf: true },
    saveMember: {
      level: 6,
      classes: "吟游诗人(剑舞学院)",
      classSplits: [{ key: "bard", zh: "吟游诗人", level: 6 }],
      elixir: "山丘巨人力量药水 (21力)",
      hagHairStat: "dex",
      abilities: { str: 21, dex: 18, con: 14, int: 8, wis: 10, cha: 16 }
    }
  });
  assert.strictEqual(bardAudit.overall, "ok", `Titanstring+Elixir+Hag DEX at Lv6 should be fully aligned, got: ${JSON.stringify(bardAudit.issues)}`);

  // 3) Delayed Extra Attack at Lv5 (Barb 3 / Rogue 2) => bad
  const delayAudit = core.auditSaveMemberAgainstBd({
    stMap: { str: 17, dex: 14, con: 16, int: 8, wis: 10, cha: 8 },
    primaryKey: "str",
    featsStr: "4级酒馆殴斗者(力+1)",
    classHints: ["野蛮人", "战士"],
    buildName: "狂战投掷蛮",
    saveMember: {
      level: 5,
      classes: "野蛮人(狂战士) / 游荡者",
      classSplits: [{ key: "barbarian", zh: "野蛮人", level: 3 }, { key: "rogue", zh: "游荡者", level: 2 }],
      abilities: { str: 17, dex: 14, con: 16, int: 8, wis: 10, cha: 8 }
    }
  });
  assert.ok(delayAudit.issues.some(i => i.code === "delayed_extra_attack"));

  // 4) Alternative feat notes stripped & split secondary ASI handled accurately
  const bsAsi = core.inferAsiAndHalfFeats("4级凶蛮打手 → 12级警觉（或敏+2冲22敏）", "dex");
  assert.strictEqual(bsAsi.asi, 0, "Alternative (或敏+2) should not add ASI to primary");
  const aaAsi = core.inferAsiAndHalfFeats("4级神射手 → 6级敏捷+2 → 8级警觉 → 12级智力+2", "dex");
  assert.strictEqual(aaAsi.asi, 2);
  assert.strictEqual(aaAsi.halfByKey.int, 2);

  // 5) Custom quick-feat chips don't misparse '+2' as 'Lv2'
  const chipFeats = core.parseFeatTimelineEntries("警觉 · 凶蛮打手 · 主属性+2", "dex");
  assert.deepStrictEqual(chipFeats.map(x => x.triggerLv), [4, 8, 12]);

  // 6) Act 3 Lv12 Mirror of Loss (+2) aligns and reverses cleanly back to 16 start
  const mirror12 = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 14, con: 14, int: 8, wis: 12, cha: 16 },
    primaryKey: "cha",
    featsStr: "4级双持客 → 8级魅力+2 → 12级魅力+2",
    classHints: ["术士"],
    buildName: "12白龙术",
    plannedMirror: true,
    saveMember: {
      level: 12,
      classes: "术士(龙族血脉)",
      classSplits: [{ key: "sorcerer", zh: "术士", level: 12 }],
      abilities: { str: 8, dex: 14, con: 14, int: 8, wis: 12, cha: 22 }
    }
  });
  assert.strictEqual(mirror12.overall, "ok");
  assert.strictEqual(mirror12.inferredBaseMap.cha, 16, "22 - 4(ASI) - 2(Mirror) should infer 16 base");

  // 7) Real QuickSave_171 Gale case: 8/16/14/8/12/18 on fire_sorlock (took CHA+2 at Lv4 instead of Dual Wielder, 16 DEX / 14 CON lateral split)
  const galeAudit = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 14, con: 16, int: 8, wis: 12, cha: 16 },
    primaryKey: "cha",
    featsStr: "4级双持客 → 9级(8术时)魅力+2",
    classHints: ["术士", "邪术师"],
    buildName: "11火龙术/1邪魔锁",
    saveMember: {
      level: 6,
      classes: "术士(龙族血脉)",
      classSplits: [{ key: "sorcerer", zh: "术士", level: 6 }],
      abilities: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 18 }
    }
  });
  assert.strictEqual(galeAudit.overall, "ok", `Early CHA+2 + even 16/14 DEX/CON tradeoff should be ok, got: ${JSON.stringify(galeAudit.issues)}`);

  // 8) Save-native baseAbilities + saveFeats + PLA_SmugglerRing (-1 CHA): Astarion CHA=10 base (wearing ring -> 9 live) is ZERO odd waste!
  const astarionTruth = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
    primaryKey: "wis",
    featsStr: "4级酒馆殴斗者(体+1) → 11级(8僧)感知+2 → 12级(4贼)警觉",
    classHints: ["武僧", "游荡者"],
    buildName: "散打盗僧",
    plannedElixir: "云巨人力量灵药 (27力)",
    dumpStrElixir: true,
    saveEquippedIds: ["PLA_SmugglerRing"],
    saveMember: {
      level: 6,
      classes: "武僧(散打宗)",
      classSplits: [{ key: "monk", zh: "武僧", level: 6 }],
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
      saveFeats: [{ level: 4, key: "TavernBrawler", zh: "酒馆殴斗者", adds: { con: 1 } }],
      abilities: { str: 21, dex: 16, con: 16, int: 8, wis: 16, cha: 9 }
    }
  });
  assert.strictEqual(astarionTruth.overall, "ok", `Astarion with base CHA 10 + Smuggler's Ring -1 should have 0 warnings, got: ${JSON.stringify(astarionTruth.issues)}`);

  // 9) Save-native un-dumped base STR=16 while drinking Hill Giant Elixir => flagged!
  const unDumpedElixir = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
    primaryKey: "wis",
    featsStr: "4级酒馆殴斗者(体+1)",
    classHints: ["武僧"],
    buildName: "散打盗僧",
    dumpStrElixir: true,
    saveMember: {
      level: 6,
      classes: "武僧(散打宗)",
      classSplits: [{ key: "monk", zh: "武僧", level: 6 }],
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 16, dex: 14, con: 15, int: 8, wis: 14, cha: 8 },
      saveFeats: [{ level: 4, key: "TavernBrawler", zh: "酒馆殴斗者", adds: { con: 1 } }],
      abilities: { str: 21, dex: 14, con: 16, int: 8, wis: 14, cha: 8 }
    }
  });
  assert.ok(unDumpedElixir.issues.some(i => i.code === "un_dumped_base" && i.key === "str"));

  // 10) Lae'zel utility-feat swap (L6 Savage Attacker instead of STR+2) + legal 12/8 WIS/CHA mental lateral split
  const laezelUtility = core.auditSaveMemberAgainstBd({
    stMap: { str: 16, dex: 14, con: 16, int: 8, wis: 10, cha: 10 },
    primaryKey: "str",
    featsStr: "4级巨武器大师 → 6级力量+2 → 8级力量+2 → 12级凶蛮打手/警觉",
    classHints: ["战士"],
    buildName: "12战狂战士",
    saveMember: {
      level: 6,
      classes: "战士(战斗大师)",
      classSplits: [{ key: "fighter", zh: "战士", level: 6 }],
      baseAbilities: { str: 16, dex: 14, con: 16, int: 8, wis: 12, cha: 8 },
      saveFeats: [
        { level: 4, key: "GreatWeaponMaster", zh: "巨武器大师", adds: {} },
        { level: 6, key: "SavageAttacker", zh: "凶蛮打手", adds: {} }
      ],
      abilities: { str: 16, dex: 14, con: 16, int: 8, wis: 12, cha: 8 }
    }
  });
  assert.strictEqual(laezelUtility.overall, "ok", `Lae'zel utility feat swap + 12/8 WIS/CHA should be ok, got: ${JSON.stringify(laezelUtility.issues)}`);
  const utilIssue = laezelUtility.issues.find(i => i.code === "feat_swapped_for_utility");
  assert.ok(utilIssue && utilIssue.msg.includes("凶蛮打手") && !utilIssue.msg.includes("+0"), `Expected SavageAttacker explanation without +0, got: ${JSON.stringify(laezelUtility.issues)}`);

  // 11) Utility feat does NOT mask wrong base primary stat (base STR=14 when plan expects 16 -> bad)
  const wrongBaseNotMasked = core.auditSaveMemberAgainstBd({
    stMap: { str: 16, dex: 14, con: 16, int: 8, wis: 10, cha: 10 },
    primaryKey: "str",
    featsStr: "4级巨武器大师 → 6级力量+2",
    classHints: ["战士"],
    buildName: "12战狂战士",
    saveMember: {
      level: 6,
      classes: "战士(战斗大师)",
      classSplits: [{ key: "fighter", zh: "战士", level: 6 }],
      baseAbilities: { str: 14, dex: 14, con: 16, int: 8, wis: 12, cha: 10 },
      saveFeats: [
        { level: 4, key: "GreatWeaponMaster", zh: "巨武器大师", adds: {} },
        { level: 6, key: "SavageAttacker", zh: "凶蛮打手", adds: {} }
      ],
      abilities: { str: 14, dex: 14, con: 16, int: 8, wis: 12, cha: 10 }
    }
  });
  assert.strictEqual(wrongBaseNotMasked.overall, "bad");
  assert.ok(wrongBaseNotMasked.issues.some(i => i.code === "primary_mismatch"));

  // 12) Real QuickSave_171 Lae'zel on bm_fighter (template opens 17 STR + Lv6 HAM(+1)=18; save opens clean even 16 STR + 12 WIS + L6 SavageAttacker)
  const laezelRealBm = core.auditSaveMemberAgainstBd({
    stMap: { str: 17, dex: 14, con: 16, int: 8, wis: 10, cha: 8 },
    primaryKey: "str",
    featsStr: "4级巨武器大师 → 6级重甲大师(力+1) → 8级力量+2 → 12级警觉",
    classHints: ["战士"],
    buildName: "纯战师 / 风流剑客",
    saveMember: {
      level: 6,
      classes: "战士(战斗大师)",
      classSplits: [{ key: "fighter", zh: "战士", level: 6 }],
      baseAbilities: { str: 16, dex: 14, con: 16, int: 8, wis: 12, cha: 8 },
      saveFeats: [
        { level: 4, key: "GreatWeaponMaster", zh: "巨武器大师", adds: {} },
        { level: 6, key: "SavageAttacker", zh: "凶蛮打手", adds: {} }
      ],
      abilities: { str: 16, dex: 14, con: 16, int: 8, wis: 12, cha: 8 }
    }
  });
  assert.strictEqual(laezelRealBm.overall, "ok", `Real Lae'zel 16+SavageAttacker vs 17+HAM should be ok, got: ${JSON.stringify(laezelRealBm.issues)}`);
  assert.ok(laezelRealBm.issues.some(i => i.code === "feat_swapped_for_utility" && i.msg.includes("凶蛮打手")));

  // 13) Custom odd base 15 CON + L4 Resilient CON (+1) -> 16 even CON when template expected 14 + Alert
  const resilientHalfFeat = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 },
    primaryKey: "cha",
    featsStr: "4级警觉",
    classHints: ["术士"],
    buildName: "纯火龙术",
    saveMember: {
      level: 6,
      classes: "术士",
      classSplits: [{ key: "sorcerer", zh: "术士", level: 6 }],
      baseAbilities: { str: 8, dex: 16, con: 15, int: 8, wis: 10, cha: 16 },
      saveFeats: [
        { level: 4, key: "Resilient", zh: "坚韧：体质", adds: { con: 1 } }
      ],
      abilities: { str: 8, dex: 16, con: 16, int: 8, wis: 10, cha: 16 }
    }
  });
  assert.strictEqual(resilientHalfFeat.overall, "ok", `15 CON + Resilient(+1) = 16 even should be ok, got: ${JSON.stringify(resilientHalfFeat.issues)}`);
});

test("stat-lock conflict & waste checks under Hill Giant / gear lock", () => {
  const baseMonk = {
    stMap: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
    primaryKey: "wis",
    featsStr: "4级酒馆殴斗者(体+1)",
    classHints: ["武僧"],
    buildName: "散打盗僧",
    plannedElixir: "云巨人力量灵药 (27力)",
    dumpStrElixir: true
  };

  // A) Base STR = 8, drinking Hill Giant 21, but picked Tavern Brawler (+1 STR) -> feat_wasted_under_lock warn
  const featWasted = core.auditSaveMemberAgainstBd({
    ...baseMonk,
    saveMember: {
      level: 6,
      classes: "武僧(散打宗)",
      classSplits: [{ key: "monk", zh: "武僧", level: 6 }],
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
      saveFeats: [{ level: 4, key: "TavernBrawler", zh: "酒馆殴斗者", adds: { str: 1 } }],
      abilities: { str: 21, dex: 16, con: 15, int: 8, wis: 16, cha: 10 }
    }
  });
  assert.strictEqual(featWasted.overall, "warn");
  assert.ok(featWasted.issues.some(i => i.code === "feat_wasted_under_lock" && i.key === "str"));
  assert.ok(featWasted.respecSteps.some(s => s.includes("酒馆殴斗者")));

  // B) Hill Giant 21 + Club of Hill Giant Strength (19) equipped simultaneously -> redundant_lock_source warn (no Withers respec step)
  const dualLock = core.auditSaveMemberAgainstBd({
    ...baseMonk,
    saveEquippedIds: ["UND_StrengthChair_Leg"],
    saveMember: {
      level: 6,
      classes: "武僧(散打宗)",
      classSplits: [{ key: "monk", zh: "武僧", level: 6 }],
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
      saveFeats: [{ level: 4, key: "TavernBrawler", zh: "酒馆殴斗者", adds: { con: 1 } }],
      abilities: { str: 21, dex: 16, con: 16, int: 8, wis: 16, cha: 10 }
    }
  });
  assert.strictEqual(dualLock.overall, "warn");
  assert.ok(dualLock.issues.some(i => i.code === "redundant_lock_source" && i.msg.includes("山丘巨人力量短棒")));
  assert.strictEqual(dualLock.respecSteps.length, 0);

  // C) Additive gear under Hill Giant 21: Mighty Cloth -> calm info only; Harmonium Halberd (with -1 INT/-1 WIS) -> warn
  const clothUnderLock = core.auditSaveMemberAgainstBd({
    ...baseMonk,
    saveEquippedIds: ["MAG_BarbMonk_Offensive_Cloth"],
    saveMember: {
      level: 6,
      classes: "武僧(散打宗)",
      classSplits: [{ key: "monk", zh: "武僧", level: 6 }],
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
      saveFeats: [{ level: 4, key: "TavernBrawler", zh: "酒馆殴斗者", adds: { con: 1 } }],
      abilities: { str: 21, dex: 16, con: 16, int: 8, wis: 16, cha: 10 }
    }
  });
  assert.strictEqual(clothUnderLock.overall, "ok");
  assert.ok(clothUnderLock.issues.some(i => i.code === "gear_add_swallowed_by_lock" && i.severity === "info" && i.msg.includes("力量布衣")));

  const halberdUnderLock = core.auditSaveMemberAgainstBd({
    ...baseMonk,
    saveEquippedIds: ["MAG_BG_Harmonium_Halberd"],
    saveMember: {
      level: 6,
      classes: "武僧(散打宗)",
      classSplits: [{ key: "monk", zh: "武僧", level: 6 }],
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
      saveFeats: [{ level: 4, key: "TavernBrawler", zh: "酒馆殴斗者", adds: { con: 1 } }],
      abilities: { str: 21, dex: 16, con: 16, int: 7, wis: 15, cha: 10 }
    }
  });
  assert.strictEqual(halberdUnderLock.overall, "warn");
  assert.ok(halberdUnderLock.issues.some(i => i.code === "gear_add_swallowed_by_lock" && i.severity === "warn" && i.msg.includes("风琴长戟")));

  // D) Permanent buff (Araj +2 STR) under Hill Giant 21:
  // D1) Permanent STR-dumped graduate build (dumpStrElixir=true) -> warn perma_wasted_by_lock
  const arajWastedOnDumpBuild = core.auditSaveMemberAgainstBd({
    ...baseMonk,
    savePermaAcquired: { hagHair: false, hagOwnerIsSelf: false, arajForSelf: true },
    saveMember: {
      level: 8,
      classes: "武僧(散打宗)",
      classSplits: [{ key: "monk", zh: "武僧", level: 8 }],
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 8, dex: 16, con: 15, int: 8, wis: 16, cha: 10 },
      saveFeats: [{ level: 4, key: "TavernBrawler", zh: "酒馆殴斗者", adds: { con: 1 } }, { level: 8, key: "AbilityScoreIncrease", zh: "属性值提升", adds: { wis: 2 } }],
      abilities: { str: 21, dex: 16, con: 16, int: 8, wis: 18, cha: 10 }
    }
  });
  assert.strictEqual(arajWastedOnDumpBuild.overall, "warn");
  assert.ok(arajWastedOnDumpBuild.issues.some(i => i.code === "perma_wasted_by_lock" && i.msg.includes("活力药水")));

  // D2) Transitional natural-STR Fighter (dumpStrElixir=false) temporarily drinking Hill Giant 21 after grabbing Araj +2 STR -> calm info only
  const arajOkOnTransitionalFighter = core.auditSaveMemberAgainstBd({
    stMap: { str: 17, dex: 14, con: 16, int: 8, wis: 10, cha: 8 },
    primaryKey: "str",
    featsStr: "4级巨武器大师 → 6级重甲大师(力+1) → 8级力量+2",
    classHints: ["战士"],
    buildName: "12战师",
    dumpStrElixir: false,
    savePermaAcquired: { hagHair: false, hagOwnerIsSelf: false, arajForSelf: true },
    saveMember: {
      level: 8,
      classes: "战士(战斗大师)",
      classSplits: [{ key: "fighter", zh: "战士", level: 8 }],
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 8, dex: 14, con: 16, int: 8, wis: 12, cha: 10 },
      saveFeats: [{ level: 4, key: "GreatWeaponMaster", zh: "巨武器大师", adds: {} }],
      abilities: { str: 21, dex: 14, con: 16, int: 8, wis: 12, cha: 10 }
    }
  });
  assert.strictEqual(arajOkOnTransitionalFighter.overall, "ok", `Transitional Fighter with Araj + Hill Giant should stay ok (info only), got: ${JSON.stringify(arajOkOnTransitionalFighter.issues)}`);
  assert.ok(arajOkOnTransitionalFighter.issues.some(i => i.code === "perma_superseded_by_lock" && i.severity === "info"));

  // E) 22 natural STR + drinking Hill Giant 21 -> lock_exceeded_by_natural warn (without telling player to dump to 8!)
  const naturalBeatsHillGiant = core.auditSaveMemberAgainstBd({
    stMap: { str: 17, dex: 14, con: 16, int: 8, wis: 10, cha: 8 },
    primaryKey: "str",
    featsStr: "4级巨武器大师 → 6级力量+2",
    classHints: ["战士"],
    buildName: "12战师",
    dumpStrElixir: false,
    hasHagPlanned: true,
    savePermaAcquired: { hagHair: true, hagOwnerIsSelf: true, arajForSelf: true },
    saveMember: {
      level: 8,
      classes: "战士(战斗大师)",
      classSplits: [{ key: "fighter", zh: "战士", level: 8 }],
      hagHairStat: "str",
      elixir: "山丘巨人力量药水 (21力)",
      baseAbilities: { str: 17, dex: 14, con: 16, int: 8, wis: 10, cha: 8 },
      saveFeats: [{ level: 4, key: "GreatWeaponMaster", zh: "巨武器大师", adds: {} }, { level: 6, key: "AbilityScoreIncrease", zh: "属性值提升", adds: { str: 2 } }],
      abilities: { str: 22, dex: 14, con: 16, int: 8, wis: 10, cha: 8 }
    }
  });
  assert.strictEqual(naturalBeatsHillGiant.overall, "warn");
  assert.ok(naturalBeatsHillGiant.issues.some(i => i.code === "lock_exceeded_by_natural"));
  assert.ok(!naturalBeatsHillGiant.issues.some(i => i.code === "un_dumped_base"));
});

test("modded level > 12 (UnlockLevelCurve) tolerates extra ASIs & feats cleanly", () => {
  const over12Audit = core.auditSaveMemberAgainstBd({
    stMap: { str: 16, dex: 14, con: 16, int: 8, wis: 10, cha: 10 },
    primaryKey: "str",
    featsStr: "4级巨武器大师 → 6级力量+2 → 8级力量+2",
    classHints: ["战士"],
    buildName: "12战师",
    saveMember: {
      level: 16,
      classes: "战士(战斗大师)",
      classSplits: [{ key: "fighter", zh: "战士", level: 16 }],
      baseAbilities: { str: 16, dex: 14, con: 16, int: 8, wis: 10, cha: 10 },
      saveFeats: [
        { level: 4, key: "GreatWeaponMaster", zh: "巨武器大师", adds: {} },
        { level: 6, key: "AbilityScoreIncrease", zh: "属性值提升", adds: { str: 2 } },
        { level: 8, key: "AbilityScoreIncrease", zh: "属性值提升", adds: { str: 2 } },
        { level: 12, key: "SavageAttacker", zh: "凶蛮打手", adds: {} },
        { level: 14, key: "AbilityScoreIncrease", zh: "属性值提升", adds: { con: 2 } },
        { level: 16, key: "Alert", zh: "警觉", adds: {} }
      ],
      abilities: { str: 20, dex: 14, con: 18, int: 8, wis: 10, cha: 10 }
    }
  });
  assert.strictEqual(over12Audit.overall, "ok", `Lv16 UnlockLevelCurve should pass cleanly, got: ${JSON.stringify(over12Audit.issues)}`);
  assert.ok(over12Audit.issues.some(i => i.code === "mod_over_12" || i.code === "early_asi"));
});

test("Patch 8 save dataset fixture (Solo Epilogue Honour) audits CHA 21 & CON 23 cleanly", () => {
  const fixturePath = path.join(rootDir, "tests", "datasets", "patch8_solo_epilogue_honour.expected.json");
  const fx = JSON.parse(fs.readFileSync(fixturePath, "utf8"));
  assert.strictEqual(fx.level, "EPI_Main_A");
  assert.strictEqual(fx.partyCount, 1);
  assert.strictEqual(fx.hero.mirrorStat, "cha");
  assert.strictEqual(fx.hero.hasMinorChaBoon, true);
  assert.strictEqual(fx.hero.equippedCount, 11);

  const audit = core.auditSaveMemberAgainstBd({
    stMap: { ...fx.hero.baseAbilities },
    primaryKey: "cha",
    asiBonus: 0,
    featsStr: "4级警觉 → 10级凶蛮打手",
    classHints: ["邪术师", "战士"],
    buildName: "9级邪术师 / 3级战士",
    hasHagPlanned: true,
    plannedMirror: true,
    plannedMirrorMinorCha: true,
    savePermaAcquired: { hagHair: true, hagOwnerIsSelf: true, arajForSelf: true },
    saveEquippedIds: fx.hero.equipped.map(e => e.stats),
    saveMember: {
      level: fx.hero.level,
      classes: fx.hero.classes,
      classSplits: fx.hero.classSplits,
      hagHairStat: fx.hero.hagHairStat,
      mirrorStat: fx.hero.mirrorStat,
      hasMinorChaBoon: fx.hero.hasMinorChaBoon,
      baseAbilities: fx.hero.baseAbilities,
      saveFeats: fx.hero.saveFeats,
      abilities: fx.hero.abilities
    }
  });
  assert.strictEqual(audit.overall, "warn", `Expected only CON override warn for CHA 21 + CON 23, got: ${JSON.stringify(audit.issues)}`);
  const chaCell = audit.cells.find(c => c.key === "cha");
  assert.ok(chaCell && chaCell.saveVal === 21 && chaCell.status === "ok");
  assert.ok(!audit.issues.some(i => i.code === "odd_waste"), "Should not raise odd_waste on CHA 21 when Patriar +1 CHA is active");
  assert.ok(audit.issues.some(i => i.code === "un_dumped_base" && i.key === "con"), "Should flag CON 14 overridden by Amulet of Greater Health (CON 23)");
});

test("Regression: computePointBuyMeta rejects stats where +2/+1 would yield base < 8", () => {
  const all8 = core.computePointBuyMeta({ str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 }, "str", "en");
  assert.strictEqual(all8.pbOk, false);
  assert.ok(all8.cells.every(c => c.base >= 8), "Base stat must never drop below 8");
  const single16 = core.computePointBuyMeta({ str: 16, dex: 8, con: 8, int: 8, wis: 8, cha: 8 }, "str", "en");
  assert.strictEqual(single16.pbOk, false);
  assert.ok(single16.cells.every(c => c.base >= 8), "Single 16 with all other 8s cannot legally place +1 bonus");
});

test("Regression: parseStatAddsFromText parity across all 24 ZH/EN builds and stacked half-feats", () => {
  const builds = buildsDb.builds || [];
  const enBuilds = (i18nEn.builds && i18nEn.builds.builds) || {};
  for (const b of builds) {
    const eb = enBuilds[b.id];
    const stMap = core.parseStatStringToMap(b.abilityStats);
    const pZh = core.inferPrimaryZhFromStats(b, stMap);
    const pKey = (core.BD_STAT_KEYS.find(s => s.zh === pZh) || core.BD_STAT_KEYS[1]).key;
    assert.deepStrictEqual(
      core.inferAsiAndHalfFeats(b.feats, pKey),
      core.inferAsiAndHalfFeats(eb.feats, pKey),
      `ZH/EN feat ASI mismatch on build ${b.id}`
    );
  }
  const stacked = core.inferAsiAndHalfFeats("Lv4 酒馆殴斗者(力+1) → Lv8 重甲大师(力+1) → Lv12 警觉", "str");
  assert.strictEqual(stacked.asi, 2, "Two +1 STR half-feats should accumulate to +2");
  const hamPlain = core.inferAsiAndHalfFeats("Lv4 Heavy Armour Master → Lv8 STR +2", "str");
  assert.strictEqual(hamPlain.asi, 3, "Unannotated Heavy Armour Master should add +1 STR");
});

test("Regression: gear stat stacking is order-independent and Nimblefinger/Elven Chain work across locales", () => {
  const baseOpts = {
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 16 },
    primaryKey: "cha",
    asiBonus: 4
  };
  const orderA = core.computeMemberStatBreakdown({ ...baseOpts, slotItemIds: ["MAG_GleamingSorcery_Hat", "MAG_WYRM_Commander_Longsword"] });
  const orderB = core.computeMemberStatBreakdown({ ...baseOpts, slotItemIds: ["MAG_WYRM_Commander_Longsword", "MAG_GleamingSorcery_Hat"] });
  assert.strictEqual(orderA.finals.cha, 24);
  assert.strictEqual(orderB.finals.cha, 24);

  const penA = core.computeMemberStatBreakdown({ ...baseOpts, hasMirror: true, slotItemIds: ["MAG_GleamingSorcery_Hat", "PLA_SmugglerRing"] });
  const penB = core.computeMemberStatBreakdown({ ...baseOpts, hasMirror: true, slotItemIds: ["PLA_SmugglerRing", "MAG_GleamingSorcery_Hat"] });
  assert.strictEqual(penA.finals.cha, penB.finals.cha);

  const gnomeZh = core.computeMemberStatBreakdown({ ...baseOpts, race: "深地侏儒", slotItemIds: ["MAG_BG_Nimblefinger_Gloves"] });
  assert.strictEqual(gnomeZh.finals.dex, 18);
  const halflingZh = core.computeMemberStatBreakdown({ ...baseOpts, race: "轻足半身人", slotItemIds: ["MAG_BG_Nimblefinger_Gloves"] });
  assert.strictEqual(halflingZh.finals.dex, 17);
  const dwarfZh = core.computeMemberStatBreakdown({ ...baseOpts, race: "灰矮人", slotItemIds: ["MAG_BG_Nimblefinger_Gloves"] });
  assert.strictEqual(dwarfZh.finals.dex, 17);

  const wizProf = core.getArmorShieldProficiency("法师", "High Elf");
  assert.strictEqual(wizProf.light, false, "Pure Elf Wizard should not gain Light Armour proficiency");
  assert.strictEqual(core.canEquipFallbackItem({ id: "MAG_PHB_ElvenChain_Armor", slot: "护甲/服装", effect: "AC 14 (Medium Armour)" }, wizProf), true);
  assert.strictEqual(core.canEquipFallbackItem({ id: "ARM_ScaleMail", slot: "护甲/服装", effect: "AC 14 (Medium Armour)" }, wizProf), false);
});

test("Regression: auditSaveMemberAgainstBd emits zero CJK strings in English mode (incl. lateral_swap base/gearDelta)", () => {
  const res = core.auditSaveMemberAgainstBd({
    isEn: true,
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 14, cha: 12 },
    primaryKey: "dex",
    classHints: ["游侠"],
    buildName: "Gloom Stalker Assassin",
    saveEquippedIds: ["PLA_SmugglerRing"],
    saveMember: {
      level: 4,
      classes: "战士(战斗大师)",
      classesEn: "Fighter (Battle Master)",
      classSplits: [{ key: "fighter", zh: "战士", en: "Fighter", level: 4 }],
      baseAbilities: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 14 },
      abilities: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 13 }
    }
  });
  const enBlob = JSON.stringify(res);
  assert.ok(!/[\u4e00-\u9fff]/.test(enBlob), `CJK leak in EN audit output: ${enBlob}`);
  const lat = res.issues.find(i => i.code === "lateral_swap");
  assert.ok(lat && lat.msg.includes("(base "), `Expected lateral_swap with '(base ' in EN output, got: ${enBlob}`);
});

test("Regression: Chinese prefix half-feats, eb_sorlock Lv5/6 multiclass, actual Mirror fields, and ZH/EN permCalc parity", () => {
  // 1) Chinese prefix half-feats (+1力 / +1体 / +1魅) must match without ASCII \b failure
  const zhPrefix = core.inferAsiAndHalfFeats("酒馆殴斗者(+1力) → 坚韧(+1体) → 演艺(+1魅)", "str");
  assert.strictEqual(zhPrefix.asi, 1);
  assert.strictEqual(zhPrefix.halfByKey.con, 1);
  assert.strictEqual(zhPrefix.halfByKey.cha, 1);

  // 2) eb_sorlock official caster build must NOT trigger delayed_extra_attack at Lv5/Lv6
  const ebBuild = (buildsDb.builds || []).find(b => b.id === "eb_sorlock");
  assert.ok(ebBuild, "eb_sorlock build must exist");
  const ebAudit = core.auditSaveMemberAgainstBd({
    build: ebBuild,
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 16 },
    primaryKey: "cha",
    featsStr: "6级法术狙击 → 12级魅力+2",
    classHints: ebBuild.classHints,
    buildName: ebBuild.name,
    saveMember: {
      level: 5,
      classes: "邪术师(旧日支配者) / 术士(龙族血脉)",
      classSplits: [
        { key: "warlock", zh: "邪术师", level: 2 },
        { key: "sorcerer", zh: "术士", level: 3 }
      ],
      baseAbilities: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 16 },
      abilities: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 16 }
    }
  });
  assert.ok(!ebAudit.issues.some(i => i.code === "delayed_extra_attack"), `eb_sorlock Lv5 should not flag delayed_extra_attack: ${JSON.stringify(ebAudit.issues)}`);

  // 3) Actual pm.mirrorStat (secondary or withoutPerma) & pm.hasMinorChaBoon (non-CHA build) are honored cleanly
  const mirrorReal = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 10 },
    primaryKey: "dex",
    featsStr: "4级神射手 → 8级敏捷+2",
    classHints: ["游侠"],
    buildName: "幽影刺客",
    plannedMirror: false,
    plannedMirrorMinorCha: false,
    saveMember: {
      level: 12,
      classes: "游侠(幽域追踪者)",
      classSplits: [{ key: "ranger", zh: "游侠", level: 12 }],
      mirrorStat: "dex",
      hasMinorChaBoon: true,
      baseAbilities: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 10 },
      saveFeats: [
        { level: 4, key: "Sharpshooter", adds: {} },
        { level: 8, key: "Alert", adds: {} }
      ],
      abilities: { str: 8, dex: 18, con: 14, int: 8, wis: 12, cha: 11 }
    }
  });
  assert.ok(!mirrorReal.issues.some(i => i.code === "odd_waste"), `hasMinorChaBoon CHA 11 should not flag odd_waste: ${JSON.stringify(mirrorReal.issues)}`);
  assert.ok(!mirrorReal.issues.some(i => i.severity === "bad"), `Actual mirrorStat + utility feat swap should not flag bad: ${JSON.stringify(mirrorReal.issues)}`);

  // 4) ZH/EN permCalc (withPerma / withoutPerma / mirrorOnly) feats & startStats parity across all 24 builds
  const enBuilds = (i18nEn.builds && i18nEn.builds.builds) || {};
  for (const b of (buildsDb.builds || [])) {
    const eb = enBuilds[b.id];
    const stMap = core.parseStatStringToMap(b.abilityStats);
    const pZh = core.inferPrimaryZhFromStats(b, stMap);
    const pKey = (core.BD_STAT_KEYS.find(s => s.zh === pZh) || core.BD_STAT_KEYS[1]).key;
    for (const mode of ["withPerma", "withoutPerma", "mirrorOnly"]) {
      const zhM = b.permCalc && b.permCalc[mode];
      const enM = eb && eb.permCalc && eb.permCalc[mode];
      if (!zhM) continue;
      assert.ok(enM && enM.feats && enM.startStats && enM.route, `EN ${b.id}.permCalc.${mode} missing required fields`);
      assert.deepStrictEqual(
        core.parseStatStringToMap(zhM.startStats),
        core.parseStatStringToMap(enM.startStats),
        `ZH/EN startStats mismatch on ${b.id}.permCalc.${mode}`
      );
      assert.deepStrictEqual(
        core.inferAsiAndHalfFeats(zhM.feats, pKey),
        core.inferAsiAndHalfFeats(enM.feats, pKey),
        `ZH/EN permCalc feats mismatch on ${b.id}.permCalc.${mode}`
      );
    }
  }
});

test("Regression: lock_not_active, missing abilities, saveFeats null guard, Khalid Gift even WIS, HAM/prefix+2, Duergar/HalfElf, and Hag/Mirror stat keys", () => {
  // 1) Inactive lock (Amulet of Greater Health equipped in list but live CON still 14 < 23) must warn lock_not_active instead of counterfactual respec/ok
  const inactiveLock = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 },
    primaryKey: "cha",
    featsStr: "4级警觉",
    classHints: ["术士"],
    buildName: "火龙术",
    saveEquippedIds: ["MAG_ofGreaterHealth_Amulet"],
    saveMember: {
      level: 10,
      classes: "术士",
      classSplits: [{ key: "sorcerer", zh: "术士", level: 10 }],
      baseAbilities: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 },
      abilities: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 }
    }
  });
  assert.strictEqual(inactiveLock.overall, "warn");
  assert.ok(inactiveLock.issues.some(i => i.code === "lock_not_active" && i.key === "con"), "Expected lock_not_active on CON");
  assert.ok(!inactiveLock.issues.some(i => i.code === "un_dumped_base" && i.key === "con"), "Must not emit counterfactual un_dumped_base when lock is not active");

  // 2) Missing abilities object must NOT fabricate saveVal and mark overall=ok
  const missingAb = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 },
    primaryKey: "cha",
    featsStr: "4级警觉",
    classHints: ["术士"],
    buildName: "火龙术",
    saveMember: { level: 4, classes: "术士", classSplits: [null, { key: "sorcerer", zh: "术士", level: 4 }], saveFeats: [null], abilities: {} }
  });
  assert.strictEqual(missingAb.overall, "warn");
  assert.ok(missingAb.issues.some(i => i.code === "missing_ability"), "Missing abilities must warn instead of fabricating ok");
  assert.strictEqual(missingAb.cells[0].saveVal, null, "Missing ability cell saveVal must be null");

  // 3) Khalid's Gift (+1 WIS) evening out base 15 -> 16 must NOT raise odd_waste saying 16 is odd
  const khalid = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 14, con: 14, int: 8, wis: 15, cha: 16 },
    primaryKey: "cha",
    featsStr: "4级警觉",
    classHints: ["术士"],
    buildName: "火龙术",
    saveEquippedIds: ["SCE_KhalidsGift"],
    saveMember: {
      level: 10,
      classes: "术士",
      classSplits: [{ key: "sorcerer", zh: "术士", level: 10 }],
      baseAbilities: { str: 8, dex: 14, con: 14, int: 8, wis: 15, cha: 16 },
      abilities: { str: 8, dex: 14, con: 14, int: 8, wis: 16, cha: 16 }
    }
  });
  assert.ok(!khalid.issues.some(i => i.code === "odd_waste" && i.key === "wis"), "Khalid's Gift making WIS 16 even must not trigger odd_waste");

  // 4) Heavy Armour Master space/full-EN variants and Chinese prefix +2
  assert.strictEqual(core.inferAsiAndHalfFeats("重甲大师 力+1", "str").asi, 1, "HAM space variant must not double-count");
  assert.strictEqual(core.inferAsiAndHalfFeats("Heavy Armour Master STR +1", "str").asi, 1, "EN HAM space variant must not double-count");
  assert.strictEqual(core.inferAsiAndHalfFeats("Heavy Armour Master (+1 Strength)", "str").asi, 1, "EN HAM full stat name must count +1");
  assert.strictEqual(core.inferAsiAndHalfFeats("+2 敏捷", "dex").asi, 2, "Chinese prefix +2 must count +2");

  // 5) Armor proficiency: Duergar/Gold Dwarf no medium armor; HalfElf (no hyphen) gets light+shield; Shield Dwarf gets medium
  assert.strictEqual(core.getArmorShieldProficiency("法师", "Duergar").medium, false, "Duergar Wizard should not get Medium Armour");
  assert.strictEqual(core.getArmorShieldProficiency("法师", "灰矮人").medium, false, "灰矮人 Wizard should not get Medium Armour");
  assert.strictEqual(core.getArmorShieldProficiency("法师", "Shield Dwarf").medium, true, "Shield Dwarf Wizard gets Medium Armour");
  const halfElf = core.getArmorShieldProficiency("法师", "HalfElf");
  assert.strictEqual(halfElf.light, true, "HalfElf should gain Light Armour");
  assert.strictEqual(halfElf.shield, true, "HalfElf should gain Shield proficiency");

  // 6) computeMemberStatBreakdown respects explicit hagStatKey & mirrorStatKey over primaryKey
  const customKeys = core.computeMemberStatBreakdown({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 16 },
    primaryKey: "cha",
    hasHag: true,
    hagStatKey: "dex",
    hasMirror: true,
    mirrorStatKey: "dex"
  });
  assert.strictEqual(customKeys.finals.dex, 19, "Hag +1 and Mirror +2 should apply to explicit dex key");
  assert.strictEqual(customKeys.finals.cha, 16, "Primary cha should remain unchanged when Hag/Mirror target dex");

  // 7) computePointBuyMeta exposes pbValid=false for impossible all-8 spread and audit avoids '999/27' sentinel leak
  const all8Meta = core.computePointBuyMeta({ str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 }, "str", "zh");
  assert.strictEqual(all8Meta.pbValid, false);
  const all8Audit = core.auditSaveMemberAgainstBd({
    stMap: { str: 16, dex: 14, con: 14, int: 8, wis: 12, cha: 10 },
    primaryKey: "str",
    featsStr: "",
    classHints: ["战士"],
    buildName: "战士",
    saveMember: {
      level: 1,
      classes: "战士",
      classSplits: [{ key: "fighter", zh: "战士", level: 1 }],
      baseAbilities: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 },
      abilities: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 }
    }
  });
  assert.ok(!JSON.stringify(all8Audit.issues).includes("999/27"), "Audit must not leak 999/27 sentinel");

  // 8) lateral-swap rejects under-invested drop (plan CON 14 -> save CON 12 with unspent points)
  const underDrop = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 },
    primaryKey: "cha",
    featsStr: "",
    classHints: ["术士"],
    buildName: "火龙术",
    saveMember: {
      level: 1,
      classes: "术士",
      classSplits: [{ key: "sorcerer", zh: "术士", level: 1 }],
      baseAbilities: { str: 8, dex: 16, con: 12, int: 8, wis: 12, cha: 16 },
      abilities: { str: 8, dex: 16, con: 12, int: 8, wis: 12, cha: 16 }
    }
  });
  assert.strictEqual(underDrop.overall, "warn", "Under-invested CON drop (14->12, 24/27 points) must not pass as ok lateral-swap");
});

test("Regression: Unified BG3 stacking order parity (Birthright+Mirror=24, MightyCloth+Araj=22, GracefulCloth+Mirror=22) & conditional lock wording", () => {
  // 1) 17 CHA + 2 ASI + 1 Hag (20) + Birthright (+2 cap 22 -> 22) + Mirror (+2 cap 24 -> 24)
  const planCha24 = core.computeMemberStatBreakdown({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 17 },
    primaryKey: "cha",
    asiBonus: 2,
    hasHag: true,
    hasMirror: true,
    slotItemIds: ["MAG_GleamingSorcery_Hat"]
  });
  assert.strictEqual(planCha24.finals.cha, 24, "Planner must compute 20 -> Birthright 22 -> Mirror 24");
  const auditCha24 = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 17 },
    primaryKey: "cha",
    featsStr: "4级警觉 / 8级魅力+2",
    classHints: ["术士"],
    buildName: "火龙术",
    hasHagPlanned: true,
    plannedMirror: true,
    saveEquippedIds: ["MAG_GleamingSorcery_Hat"],
    saveMember: {
      level: 12,
      classes: "术士",
      classSplits: [{ key: "sorcerer", zh: "术士", level: 12 }],
      hagHairStat: "cha",
      mirrorStat: "cha",
      baseAbilities: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 17 },
      saveFeats: [{ level: 4, key: "Alert", zh: "警觉" }, { level: 8, key: "AbilityImprovement", zh: "属性提升", adds: { cha: 2 } }],
      abilities: { str: 8, dex: 16, con: 14, int: 8, wis: 10, cha: 24 }
    }
  });
  assert.strictEqual(auditCha24.overall, "ok", `Save with 24 CHA (Birthright+Mirror+Hag) must pass cleanly: ${JSON.stringify(auditCha24.issues)}`);

  // 2) 18 STR + Mighty Cloth (+2 cap 20 -> 20) + Araj Everlasting Vigour (+2 -> 22)
  const planStr22 = core.computeMemberStatBreakdown({
    stMap: { str: 16, dex: 14, con: 14, int: 8, wis: 12, cha: 10 },
    primaryKey: "str",
    asiBonus: 2,
    hasAraj: true,
    slotItemIds: ["MAG_BarbMonk_Offensive_Cloth"]
  });
  assert.strictEqual(planStr22.finals.str, 22, "Planner must compute 18 -> Mighty Cloth 20 -> Araj 22");
  const auditStr22 = core.auditSaveMemberAgainstBd({
    stMap: { str: 16, dex: 14, con: 14, int: 8, wis: 12, cha: 10 },
    primaryKey: "str",
    featsStr: "4级力量+2",
    classHints: ["战士"],
    buildName: "战士",
    saveEquippedIds: ["MAG_BarbMonk_Offensive_Cloth"],
    savePermaAcquired: { arajPotion: true, arajOwnerIsSelf: true },
    saveMember: {
      level: 8,
      classes: "战士",
      classSplits: [{ key: "fighter", zh: "战士", level: 8 }],
      hasArajPotion: true,
      baseAbilities: { str: 16, dex: 14, con: 14, int: 8, wis: 12, cha: 10 },
      saveFeats: [{ level: 4, key: "AbilityImprovement", zh: "属性提升", adds: { str: 2 } }],
      abilities: { str: 22, dex: 14, con: 14, int: 8, wis: 12, cha: 10 }
    }
  });
  assert.strictEqual(auditStr22.overall, "ok", `Save with 22 STR (18 + Mighty Cloth + Araj) must pass cleanly: ${JSON.stringify(auditStr22.issues)}`);

  // 3) 18 DEX + Graceful Cloth (+2 cap 20 -> 20) + Mirror (+2 cap 24 -> 22)
  const planDex22 = core.computeMemberStatBreakdown({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 14 },
    primaryKey: "dex",
    asiBonus: 2,
    hasMirror: true,
    slotItemIds: ["MAG_BarbMonk_Defensive_Cloth"]
  });
  assert.strictEqual(planDex22.finals.dex, 22, "Planner must compute 18 -> Graceful Cloth 20 -> Mirror 22");

  // 4) Conditional lock-gear wording (softer guidance for temporary swaps)
  const lockMsgTest = core.auditSaveMemberAgainstBd({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 },
    primaryKey: "cha",
    featsStr: "4级警觉",
    classHints: ["术士"],
    buildName: "火龙术",
    saveEquippedIds: ["MAG_ofGreaterHealth_Amulet"],
    saveMember: {
      level: 10,
      classes: "术士",
      classSplits: [{ key: "sorcerer", zh: "术士", level: 10 }],
      baseAbilities: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 },
      abilities: { str: 8, dex: 16, con: 23, int: 8, wis: 12, cha: 16 }
    }
  });
  const conIss = lockMsgTest.issues.find(i => i.code === "un_dumped_base" && i.key === "con");
  assert.ok(conIss && conIss.msg.includes("若计划长期佩戴"), `Expected conditional ZH lock wording, got: ${conIss && conIss.msg}`);
});

test("Regression: parseStatStringToMap word boundary, invalid primaryKey, gear dedup, prototype guard, feat fallback & redundant lock under high natural stat", () => {
  // 1) Word boundary prevents matching inside Chinese compounds or English words
  const parsedNoise = core.parseStatStringToMap("护力16 ASTR 14 敏16 体14 智8 感12 魅14");
  assert.strictEqual(parsedNoise.str, 8, `Noise '护力16 ASTR 14' must not match STR, got ${parsedNoise.str}`);
  assert.strictEqual(parsedNoise.dex, 16, "Valid '敏16' must still match");

  // 2) Invalid primaryKey must not silently mark STR as primary
  const badPk = core.computePointBuyMeta({ str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 16 }, "invalid_key", "zh");
  assert.strictEqual(badPk.pbOk, true, "Valid 27-point split must remain pbOk");
  assert.ok(badPk.cells.every(c => !c.isPrim), "Invalid primaryKey must not falsely mark any stat cell as primary");

  // 3) Duplicate additive gear IDs in slotItemIds must not double-apply, and prototype keys like 'constructor' must be ignored
  const dupGear = core.computeMemberStatBreakdown({
    stMap: { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 14 },
    primaryKey: "dex",
    asiBonus: 0,
    slotItemIds: ["MAG_BarbMonk_Defensive_Cloth", "MAG_BarbMonk_Defensive_Cloth", "constructor", "toString"]
  });
  assert.strictEqual(dupGear.finals.dex, 18, `Duplicate Graceful Cloth must only add +2 once -> 18 DEX, got ${dupGear.finals.dex}`);

  // 4) Dual-option Chinese ASI '智力或感知+2'
  const dualZh = core.inferAsiAndHalfFeats("4级智力或感知+2", "wis");
  assert.strictEqual(dualZh.asi, 2, "Dual-option Chinese ASI must route to primaryKey wis");
  assert.strictEqual(dualZh.halfByKey.int, 0, "Dual-option Chinese ASI must not double-add int");

  // 5) countSaveEarnedFeats fallback without classSplits handles pure Fighter/Rogue but not multiclass
  assert.strictEqual(core.countSaveEarnedFeats([], 6, "战士"), 2, "Pure Lv6 Fighter fallback must earn 2 feats");
  assert.strictEqual(core.countSaveEarnedFeats([], 10, "游荡者"), 3, "Pure Lv10 Rogue fallback must earn 3 feats");
  assert.strictEqual(core.countSaveEarnedFeats([], 10, "战士 / 游荡者"), 2, "Multiclass fallback without splits must not over-count");

  // 6) Redundant overlapping lock sources still reported even when natural stat exceeds the highest lock
  const natBeatsRedundant = core.auditSaveMemberAgainstBd({
    stMap: { str: 16, dex: 14, con: 14, int: 8, wis: 10, cha: 10 },
    primaryKey: "str",
    featsStr: "4级力量+2 / 8级力量+2",
    classHints: ["战士"],
    buildName: "战士",
    saveEquippedIds: ["UNI_ARM_OfGiantHillStrength_Gloves", "UND_StrengthChair_Leg", "constructor"],
    savePermaAcquired: { arajForSelf: true },
    saveMember: {
      level: 12,
      classes: "战士",
      classSplits: [{ key: "fighter", zh: "战士", level: 12 }],
      mirrorStat: "str",
      elixir: "山丘巨人力量灵药",
      baseAbilities: { str: 16, dex: 14, con: 14, int: 8, wis: 10, cha: 10 },
      saveFeats: [
        { level: 4, key: "AbilityImprovement", zh: "属性提升", adds: { str: 2 } },
        { level: 8, key: "AbilityImprovement", zh: "属性提升", adds: { str: 2 } }
      ],
      abilities: { str: 24, dex: 14, con: 14, int: 8, wis: 10, cha: 10 }
    }
  });
  assert.ok(natBeatsRedundant.issues.some(i => i.code === "lock_exceeded_by_natural"), "Expected lock_exceeded_by_natural");
  assert.ok(natBeatsRedundant.issues.some(i => i.code === "redundant_lock_source"), "Expected redundant_lock_source even when natural STR beats lock");
});

test("Regression: BD party identity realignment prevents companion swap on reload/reorder, preserves camp roster & remaps permaPlan", () => {
  const tav = { name: "塔夫", nameEn: "Tav", origin: "Custom", entityGuid: "guid-tav-001", classes: "术士" };
  const laezel = { name: "莱埃泽尔", nameEn: "Lae'zel", origin: "Laezel", entityGuid: "guid-laezel-002", classes: "武僧" };
  const astarion = { name: "阿斯代伦", nameEn: "Astarion", origin: "Astarion", entityGuid: "guid-astarion-003", classes: "游侠" };
  const shadowheart = { name: "影心", nameEn: "Shadowheart", origin: "Shadowheart", entityGuid: "guid-sh-004", classes: "牧师" };
  const gale = { name: "盖尔", nameEn: "Gale", origin: "Gale", entityGuid: "guid-gale-005", classes: "法师" };

  // 1) Legacy saved cards (only name + buildId, NO memberGuid/memberOrigin) where Lae'zel was [1] Open Hand Monk and Astarion was [2] Gloom Assassin
  const oldLoadout = [
    { name: "塔夫", role: "术士", buildId: "fire_sorlock", slots: { head: "MAG_Fire_Hat" }, stageSlots: {}, customStages: {}, custom: null },
    { name: "莱埃泽尔", role: "散打盗僧", buildId: "tb_oh_monk", slots: { gloves: "MAG_Monk_Gloves" }, stageSlots: {}, customStages: {}, custom: null },
    { name: "阿斯代伦", role: "幽影刺客", buildId: "gloom_assassin", slots: { ranged: "MAG_StrongString_Longbow" }, stageSlots: {}, customStages: {}, custom: null },
    { name: "影心", role: "光辉牧", buildId: "radorb_cleric", slots: {}, stageSlots: {}, customStages: {}, custom: null }
  ];
  const oldPerma = {
    mode: "linked",
    owners: { hag_hair: 2, astarion_str: 1, necromancy_thay: 0 }, // Hag -> Astarion(2), Araj -> Lae'zel(1), Thay -> Tav(0)
    mirrors: [true, false, true, true], // Lae'zel mirror=false, Astarion mirror=true
    mirrorMinorCha: [true, false, false, false],
    boooal: true
  };

  // Reloaded save has Astarion at [1] and Lae'zel at [2] (portrait order swapped in BG3!)
  const res1 = core.realignLoadoutToSaveParty({
    loadoutParty: oldLoadout,
    rosterMap: {},
    permaPlan: oldPerma,
    permaByIdentity: null,
    saveParty: [tav, astarion, laezel, shadowheart]
  });

  assert.strictEqual(res1.party[1].name, "阿斯代伦", "Slot 1 should follow save party Astarion");
  assert.strictEqual(res1.party[1].buildId, "gloom_assassin", "Astarion must keep gloom_assassin instead of stealing Lae'zel's tb_oh_monk");
  assert.strictEqual(res1.party[1].slots.ranged, "MAG_StrongString_Longbow", "Astarion slots must move with Astarion");
  assert.strictEqual(res1.party[2].name, "莱埃泽尔", "Slot 2 should follow save party Lae'zel");
  assert.strictEqual(res1.party[2].buildId, "tb_oh_monk", "Lae'zel must keep tb_oh_monk after slot reorder");
  assert.strictEqual(res1.party[2].slots.gloves, "MAG_Monk_Gloves", "Lae'zel slots must move with Lae'zel");
  assert.strictEqual(res1.party[2].memberGuid, "guid-laezel-002", "Identity GUID must be stamped onto card");

  // PermaPlan ownership & mirror flags must move with the character!
  assert.strictEqual(res1.permaPlan.owners.hag_hair, 1, "Hag's Hair owner must follow Astarion from index 2 -> 1");
  assert.strictEqual(res1.permaPlan.owners.astarion_str, 2, "Everlasting Vigour owner must follow Lae'zel from index 1 -> 2");
  assert.strictEqual(res1.permaPlan.owners.necromancy_thay, 0, "Thay owner must stay on Tav at index 0");
  assert.strictEqual(res1.permaPlan.mirrors[1], true, "Astarion mirror flag must follow to index 1");
  assert.strictEqual(res1.permaPlan.mirrors[2], false, "Lae'zel mirror=false must follow to index 2");

  // 2) Camp swap: bench Lae'zel, bring in Gale at [2] -> Gale gets clean empty card (does NOT steal Lae'zel's Monk build!)
  const res2 = core.realignLoadoutToSaveParty({
    loadoutParty: res1.party,
    rosterMap: res1.rosterMap,
    permaPlan: res1.permaPlan,
    permaByIdentity: res1.permaByIdentity,
    saveParty: [tav, astarion, gale, shadowheart]
  });
  assert.strictEqual(res2.party[2].name, "盖尔");
  assert.strictEqual(res2.party[2].buildId, "", "Newly swapped-in Gale must NOT inherit benched Lae'zel's tb_oh_monk build");
  assert.strictEqual(res2.permaPlan.owners.astarion_str, null, "Benched Lae'zel's Everlasting Vigour should pause active index while retained in permaByIdentity");

  // 3) Lae'zel returns from camp at [3] (replacing Shadowheart) -> her tb_oh_monk build + Araj + mirror=false return automatically!
  const res3 = core.realignLoadoutToSaveParty({
    loadoutParty: res2.party,
    rosterMap: res2.rosterMap,
    permaPlan: res2.permaPlan,
    permaByIdentity: res2.permaByIdentity,
    saveParty: [tav, astarion, gale, laezel]
  });
  assert.strictEqual(res3.party[3].name, "莱埃泽尔");
  assert.strictEqual(res3.party[3].buildId, "tb_oh_monk", "Returning Lae'zel must restore tb_oh_monk from campaign rosterMap");
  assert.strictEqual(res3.party[3].slots.gloves, "MAG_Monk_Gloves", "Returning Lae'zel must restore saved gear slots");
  assert.strictEqual(res3.permaPlan.owners.astarion_str, 3, "Returning Lae'zel must reclaim Everlasting Vigour at new index 3");
  assert.strictEqual(res3.permaPlan.mirrors[3], false, "Returning Lae'zel must restore mirror=false");

  // 4) Stable campaign workspace key must NOT change when player saves while controlling Astarion (so Astarion is party[0])
  const wsNormal = core.computeStableSaveWorkspaceKey({ leaderName: "塔夫", party: [tav, laezel, astarion, shadowheart] });
  const wsControllingComp = core.computeStableSaveWorkspaceKey({ leaderName: "塔夫", party: [astarion, laezel, tav, shadowheart] });
  assert.strictEqual(wsNormal.key, "guid:guid-tav-001");
  assert.strictEqual(wsControllingComp.key, wsNormal.key, "Controlling a companion at party[0] must NOT split into a new workspace");

  // 5) First-time migration from blank-mode placeholder names ('主角 (C位)', '队友 2') still binds on first save load
  const blankCards = [
    { name: "主角 (C位)", role: "", buildId: "fire_sorlock", slots: {}, stageSlots: {}, customStages: {}, custom: null },
    { name: "队友 2", role: "", buildId: "tb_oh_monk", slots: {}, stageSlots: {}, customStages: {}, custom: null },
    { name: "队友 3", role: "", buildId: "", slots: {}, stageSlots: {}, customStages: {}, custom: null },
    { name: "队友 4", role: "", buildId: "", slots: {}, stageSlots: {}, customStages: {}, custom: null }
  ];
  const resBlank = core.realignLoadoutToSaveParty({
    loadoutParty: blankCards,
    rosterMap: {},
    permaPlan: { mode: "linked", owners: { hag_hair: null, astarion_str: null, necromancy_thay: null }, mirrors: [true, true, true, true], mirrorMinorCha: [false, false, false, false], boooal: true },
    saveParty: [tav, laezel, astarion, shadowheart]
  });
  assert.strictEqual(resBlank.party[0].buildId, "fire_sorlock");
  assert.strictEqual(resBlank.party[1].buildId, "tb_oh_monk");
  assert.strictEqual(resBlank.party[1].memberGuid, "guid-laezel-002");
});

test("Regression: Split +1/+1 ASI parsing and Mirror of Loss evidence localization", () => {
  const splitEn = core.inferAsiAndHalfFeats("Lv4 Ability Improvement(DEX+1/CON+1)", "dex");
  assert.strictEqual(splitEn.asi, 1, "DEX+1 in split ASI must add +1 to primary DEX");
  assert.strictEqual(splitEn.halfByKey.con, 1, "CON+1 after slash in split ASI must not be dropped");

  const splitZh = core.inferAsiAndHalfFeats("4级属性提升(敏+1/体+1) → 8级魅力+1、感知+1", "dex");
  assert.strictEqual(splitZh.asi, 1);
  assert.strictEqual(splitZh.halfByKey.str, 0, "魅力+1 must NOT falsely trigger str via trailing 力+1");
  assert.strictEqual(splitZh.halfByKey.con, 1);
  assert.strictEqual(splitZh.halfByKey.cha, 1);
  assert.strictEqual(splitZh.halfByKey.wis, 1);

  const ownerMap = { "影心": "Shadowheart", "盖尔": "Gale" };
  const mapFn = x => ownerMap[x] || x;
  assert.strictEqual(
    core.localizeEvidence("失落之镜:影心(+2CHA), 盖尔(+2INT)", "en", mapFn),
    "Mirror of Loss: Shadowheart (+2CHA), Gale (+2INT)"
  );
});

test("Community Data Packs: schema validation, UUID+version64 matching, conflict isolation, live status hits, and EN prompt parity", () => {
  const sample = core.createSampleCommunityPack();
  const sampleCheck = core.validateCommunityPack(sample, 4096);
  assert.strictEqual(sampleCheck.ok, true, `Sample pack must validate cleanly: ${sampleCheck.errors.join("; ")}`);
  assert.strictEqual(sampleCheck.isStandalone, true);
  assert.strictEqual(sampleCheck.packKey, "community_demo-astral-armory");

  // Reject numeric version64 (64-bit precision trap) & non-monotonic XP
  const badPack = {
    schemaVersion: 1,
    revision: 1,
    mod: { uuid: "11111111-2222-3333-4444-555555555555", name: "Bad", version64: 72057594037927942, source: "x" },
    xp: { thresholds: [0, 300, 200] }
  };
  const badCheck = core.validateCommunityPack(badPack, 512);
  assert.strictEqual(badCheck.ok, false);
  assert.ok(badCheck.errors.some(e => e.includes("version64")));
  assert.ok(badCheck.errors.some(e => e.includes("non-decreasing")));

  // Resolution test: exact version match, version mismatch (paused), missing mod, live rawStatuses hit, vanilla protection, multi-pack rule grouping, spoilerSafe
  const modExactUuid = "aaaaaaaa-1111-2222-3333-444444444444";
  const modMismatchUuid = "bbbbbbbb-1111-2222-3333-444444444444";
  const modMissingUuid = "cccccccc-1111-2222-3333-444444444444";
  const fakeSave = {
    mods: [
      { uuid: modExactUuid, name: "Copperleaf Pack", version64: "72057594037927942" },
      { uuid: modMismatchUuid, name: "Old Version Mod", version64: "36028797018963968" },
      { uuid: modMissingUuid, name: "Uncovered Mod", version64: "36028797018963969" }
    ],
    party: [
      { name: "莱埃泽尔", rawStatuses: ["MOD_COPPER_BLESSING", "LONGSTRIDER"] }
    ]
  };
  const entries = [
    {
      packKey: modExactUuid,
      isStandalone: false,
      disabled: false,
      pack: {
        schemaVersion: 1,
        revision: 1,
        mod: { uuid: modExactUuid, name: "Copperleaf", version64: "72057594037927942", source: "pak" },
        catalog: [
          { id: "MOD_COPPER_RING", zh: "铜叶戒", slot: "戒指", act: "第一幕", effect: "+1 AC", source: "Act 1" },
          { id: "MOD_FUTURE_SPOILER", zh: "第三幕剧透装", slot: "戒指", act: "第三幕", effect: "Spoiler", source: "Act 3", spoiler: true },
          { id: "MAG_StrongString_Longbow", zh: "冲突原版弓", slot: "远程武器", act: "第一幕", effect: "Nope", source: "test" }
        ],
        rules: [
          { kind: "status", id: "MOD_COPPER_BLESSING", zh: "铜叶祝福", effect: "+1 命中", source: "pak" }
        ]
      }
    },
    {
      packKey: modMismatchUuid,
      isStandalone: false,
      disabled: false,
      pack: {
        schemaVersion: 1,
        revision: 1,
        mod: { uuid: modMismatchUuid, name: "Mismatch Mod", version64: "99999999999999999", source: "pak" },
        catalog: [{ id: "MOD_STALE_ITEM", zh: "过时装", slot: "戒指", act: "第一幕", effect: "stale", source: "pak" }]
      }
    },
    {
      packKey: "community_second-rule",
      isStandalone: true,
      disabled: false,
      pack: {
        schemaVersion: 1,
        revision: 1,
        mod: { uuid: "__community__", packId: "second-rule", name: "Companion Notes", source: "guide" },
        rules: [
          { kind: "status", id: "MOD_COPPER_BLESSING", zh: "铜叶祝福(补充)", effect: "可与祝福术叠加", source: "guide" }
        ]
      }
    }
  ];

  const resolved = core.resolveCommunityPacksForSave({
    entries,
    disabledKeys: [],
    save: fakeSave,
    currentActNum: 1,
    vanillaCatalogIds: ["MAG_StrongString_Longbow"],
    vanillaBuildIds: ["tb_oh_monk"],
    ownedItemIds: ["MOD_COPPER_RING"],
    spoilerSafe: true
  });

  assert.strictEqual(resolved.coverage.versionExact, 1);
  assert.strictEqual(resolved.coverage.versionMismatch, 1);
  assert.strictEqual(resolved.coverage.standalone, 1);
  assert.strictEqual(resolved.coverage.activePacks, 2);
  assert.strictEqual(resolved.missingMods.length, 1);
  assert.strictEqual(resolved.missingMods[0].uuid, modMissingUuid);
  assert.ok(resolved.activeItemsById.has("MOD_COPPER_RING"));
  assert.ok(!resolved.activeItemsById.has("MOD_FUTURE_SPOILER"), "spoilerSafe must hide spoiler/future-Act pack items");
  assert.ok(!resolved.activeItemsById.has("MOD_STALE_ITEM"), "version_mismatch pack must NOT auto-merge");
  assert.ok(!resolved.activeItemsById.has("MAG_StrongString_Longbow"), "vanilla ID must be protected");
  assert.ok(resolved.conflicts.some(c => c.id === "MAG_StrongString_Longbow" && c.reason === "vanilla_preserved"));
  assert.ok(resolved.sharedRuleGroups.some(g => g.id === "mod_copper_blessing" && g.sourceCount === 2));
  const exactView = resolved.packViews.find(p => p.packKey === modExactUuid);
  assert.deepStrictEqual(exactView.matchedHeroes, ["莱埃泽尔"]);
  assert.deepStrictEqual(exactView.rules[0].holders, ["莱埃泽尔"]);

  const enPrompt = core.buildModPackAuthorPrompt({ name: "MyMod", uuid: modMissingUuid, version64: "36028797018963969" }, "en");
  assert.ok(enPrompt.includes(modMissingUuid) && enPrompt.includes("36028797018963969"));
});

test("EXCLUSIVE_GEAR_GROUPS blocks Waukeen 3-to-1, Thrinn 2-to-1, Nightsong 2-to-1, and >2 Adamantine Forge items", () => {
  // Waukeen 3-choose-1: Spellsparkler vs Joltshooter vs Sparky Points
  const usedWaukeen = new Set(["MAG_ChargedLightning_Quarterstaff"]);
  assert.strictEqual(core.wouldViolateExclusiveGroup("MAG_ChargedLightning_Longbow", usedWaukeen), true);
  assert.strictEqual(core.wouldViolateExclusiveGroup("MAG_ChargedLightning_Trident", usedWaukeen), true);
  assert.strictEqual(core.wouldViolateExclusiveGroup("MAG_OfAwareness_Bow", usedWaukeen), false);

  // Thrinn 2-choose-1: Uninhibited Kushigo Garb vs Ring of Absolute Force / Bracing Band
  const usedThrinn = new Set(["MAG_Monk_Magic_Armor"]);
  assert.strictEqual(core.wouldViolateExclusiveGroup("MAG_Shove_ACboost_Ring", usedThrinn), true);

  // Nightsong 2-choose-1: Shar's Spear vs Selune's Spear
  const usedNightsong = new Set(["MAG_SHA_SharBlessing_Spear"]);
  assert.strictEqual(core.wouldViolateExclusiveGroup("MAG_SHA_SeluneBlessing_Spear", usedNightsong), true);

  // Adamantine Forge max 2 (2 Mithral Ore per run)
  const usedAdam1 = new Set(["MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail"]);
  assert.strictEqual(core.wouldViolateExclusiveGroup("MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield", usedAdam1), false);
  const usedAdam2 = new Set([
    "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
  ]);
  assert.strictEqual(core.wouldViolateExclusiveGroup("MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail", usedAdam2), true);

  // findExclusiveGroupViolations detects cross-hero / same-hero conflicts while ignoring single-item duplicate handled elsewhere
  const usage = new Map([
    ["MAG_ChargedLightning_Quarterstaff", [{ mIdx: 0, name: "盖尔", sKey: "main", slotLabel: "主手武器", isCoreSlot: true }]],
    ["MAG_ChargedLightning_Longbow", [{ mIdx: 0, name: "盖尔", sKey: "ranged", slotLabel: "远程武器", isCoreSlot: false }]],
    ["MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail", [{ mIdx: 0, name: "盖尔", sKey: "armor", slotLabel: "护甲", isCoreSlot: false }]],
    ["MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield", [{ mIdx: 1, name: "影心", sKey: "off", slotLabel: "副手/盾", isCoreSlot: false }]],
    ["MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail", [{ mIdx: 2, name: "养鸡妹", sKey: "armor", slotLabel: "护甲", isCoreSlot: false }]]
  ]);
  const violations = core.findExclusiveGroupViolations(usage);
  const vIds = violations.map(v => v.group.id).sort();
  assert.deepStrictEqual(vIds, ["grymforge_adamantine_2max", "waukeen_florrick_3to1"]);
});

console.log(`FrontendLogic.test.js PASSED (${passed} tests).`);
