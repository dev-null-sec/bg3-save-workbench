(function (root) {
  "use strict";

  const BD_STAT_KEYS = [
    { key: "str", zh: "力", en: "STR" },
    { key: "dex", zh: "敏", en: "DEX" },
    { key: "con", zh: "体", en: "CON" },
    { key: "int", zh: "智", en: "INT" },
    { key: "wis", zh: "感", en: "WIS" },
    { key: "cha", zh: "魅", en: "CHA" }
  ];

  function parseStatStringToMap(str) {
    const s = String(str || "");
    const res = { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 14 };
    const patterns = [
      ["str", /(?<![\u4e00-\u9fa5])(?:力量|力)\s*[:：]?\s*(\d+)|\bSTR\s*[:：]?\s*(\d+)/i],
      ["dex", /(?<![\u4e00-\u9fa5])(?:敏捷|敏)\s*[:：]?\s*(\d+)|\bDEX\s*[:：]?\s*(\d+)/i],
      ["con", /(?<![\u4e00-\u9fa5])(?:体质|体)\s*[:：]?\s*(\d+)|\bCON\s*[:：]?\s*(\d+)/i],
      ["int", /(?<![\u4e00-\u9fa5])(?:智力|智)\s*[:：]?\s*(\d+)|\bINT\s*[:：]?\s*(\d+)/i],
      ["wis", /(?<![\u4e00-\u9fa5])(?:感知|感)\s*[:：]?\s*(\d+)|\bWIS\s*[:：]?\s*(\d+)/i],
      ["cha", /(?<![\u4e00-\u9fa5])(?:魅力|魅)\s*[:：]?\s*(\d+)|\bCHA\s*[:：]?\s*(\d+)/i]
    ];
    patterns.forEach(([k, re]) => {
      const m = s.match(re);
      if (m) {
        const parsed = Number(m[1] || m[2]);
        if (Number.isFinite(parsed)) res[k] = Math.max(8, Math.min(17, parsed));
      }
    });
    return res;
  }

  function formatStatMap(stMap, lang) {
    const isEn = lang === "en";
    return BD_STAT_KEYS.map(sk => `${isEn ? sk.en + " " : sk.zh}${(stMap && stMap[sk.key]) || 8}`).join(" ");
  }

  function inferPrimaryZhFromStats(rawB, statsMap) {
    const pc = rawB && rawB.permCalc && rawB.permCalc.primaryStat;
    const pcHit = pc ? BD_STAT_KEYS.find(s => s.zh === pc || s.en === pc || s.key === pc || String(pc).startsWith(s.zh)) : null;
    if (pcHit) return pcHit.zh;
    let bestZh = "敏";
    let bestVal = -1;
    BD_STAT_KEYS.forEach(s => {
      const v = (statsMap && statsMap[s.key]) || 8;
      if (v > bestVal) {
        bestVal = v;
        bestZh = s.zh;
      }
    });
    return bestZh;
  }

  function stripAlternativeFeatNotes(str) {
    return String(str || "")
      .replace(/(?:（|\()(?:或|若|无增益改|无头皮改|喝药改|9\/3|or\b|otherwise\b)[^）)]*(?:）|\))/gi, " ")
      .trim();
  }

  function parseStatAddsFromText(str, primaryKey) {
    const cleaned = stripAlternativeFeatNotes(str);
    const adds = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    const resolveKey = (tok) => {
      const t = String(tok || "").trim().toLowerCase();
      if (!t || t === "主属性" || t === "主施法属性" || t.startsWith("primary")) return primaryKey || null;
      const fullMap = { strength: "str", dexterity: "dex", constitution: "con", intelligence: "int", wisdom: "wis", charisma: "cha" };
      if (fullMap[t]) return fullMap[t];
      const hit = BD_STAT_KEYS.find(sk => t.startsWith(sk.zh) || t === sk.en.toLowerCase() || t === sk.key);
      return hit ? hit.key : null;
    };
    // Handle dual-option ASI such as "INT or WIS +2" or "智力或感知+2" before single-stat matching
    let work = cleaned.replace(
      /(?:\b(STR|DEX|CON|INT|WIS|CHA|Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma)\s*(?:or|\/|／)\s*(STR|DEX|CON|INT|WIS|CHA|Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma)|(力量|敏捷|体质|智力|感知|魅力|力|敏|体|智|感|魅)\s*(?:或|\/|／)\s*(力量|敏捷|体质|智力|感知|魅力|力|敏|体|智|感|魅))\s*\+2(?![0-9])/gi,
      (_m, aEn, bEn, aZh, bZh) => {
        const ka = resolveKey(aEn || aZh);
        const kb = resolveKey(bEn || bZh);
        const chosen = (primaryKey && (ka === primaryKey || kb === primaryKey)) ? primaryKey : (ka || kb);
        if (chosen) adds[chosen] += 2;
        return " ";
      }
    );
    const asiPat = /(?:\+2\s*(主施法属性|主属性|力量|敏捷|体质|智力|感知|魅力|力|敏|体|智|感|魅|Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma|STR|DEX|CON|INT|WIS|CHA)(?![A-Za-z])|(主施法属性|主属性|Primary(?:\s*Stat)?|力量|敏捷|体质|智力|感知|魅力|力|敏|体|智|感|魅|Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma|STR|DEX|CON|INT|WIS|CHA)\s*\+2)/gi;
    let mAsi;
    while ((mAsi = asiPat.exec(work)) !== null) {
      const k = resolveKey(mAsi[1] || mAsi[2]);
      if (k) adds[k] += 2;
    }
    const halfSpecs = [
      ["str", /(?:(?:力量|(?:\(|（|\/|／|,|，|、|\+|＋|级|\s|^)(?:力|STR|Strength))\s*\+1(?![0-9])|\+1\s*(?:(?:力量|力)|(?:STR|Strength)\b))/gi],
      ["dex", /(?:(?:敏捷|(?:\(|（|\/|／|,|，|、|\+|＋|级|\s|^)(?:敏|DEX|Dexterity))\s*\+1(?![0-9])|\+1\s*(?:(?:敏捷|敏)|(?:DEX|Dexterity)\b))/gi],
      ["con", /(?:(?:体质|(?:\(|（|\/|／|,|，|、|\+|＋|级|\s|^)(?:体|CON|Constitution))\s*\+1(?![0-9])|\+1\s*(?:(?:体质|体)|(?:CON|Constitution)\b))/gi],
      ["int", /(?:(?:智力|(?:\(|（|\/|／|,|，|、|\+|＋|级|\s|^)(?:智|INT|Intelligence))\s*\+1(?![0-9])|\+1\s*(?:(?:智力|智)|(?:INT|Intelligence)\b))/gi],
      ["wis", /(?:(?:感知|(?:\(|（|\/|／|,|，|、|\+|＋|级|\s|^)(?:感|WIS|Wisdom))\s*\+1(?![0-9])|\+1\s*(?:(?:感知|感)|(?:WIS|Wisdom)\b))/gi],
      ["cha", /(?:(?:魅力|(?:\(|（|\/|／|,|，|、|\+|＋|级|\s|^)(?:魅|CHA|Charisma))\s*\+1(?![0-9])|\+1\s*(?:(?:魅力|魅)|(?:CHA|Charisma)\b))/gi]
    ];
    halfSpecs.forEach(([k, re]) => {
      let mHalf;
      while ((mHalf = re.exec(work)) !== null) {
        adds[k] += 1;
      }
    });
    // Heavy Armour Master implies +1 STR when not already annotated with explicit (力+1)/力+1/(STR+1)/STR +1/(+1 Strength)
    const hamPat = /(?:重甲大师|Heavy Armou?r Master)(?!\s*(?:(?:\(|（)\s*)?(?:(?:\+1\s*)?(?:力量|力|Strength|STR)\b|(?:力量|力|Strength|STR)\s*\+1))/gi;
    while (hamPat.exec(work) !== null) {
      adds.str += 1;
    }
    return adds;
  }

  function inferAsiAndHalfFeats(featsStr, primaryKey) {
    const adds = parseStatAddsFromText(featsStr, primaryKey);
    const asi = primaryKey ? (adds[primaryKey] || 0) : 0;
    const halfByKey = { ...adds };
    if (primaryKey) halfByKey[primaryKey] = 0;
    return { asi, halfByKey };
  }

  function computePointBuyMeta(stMap, primaryKey, lang) {
    const costTbl = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
    const primIdx = BD_STAT_KEYS.findIndex(s => s.key === primaryKey);
    const readStatVal = (key) => {
      const v = stMap ? Number(stMap[key]) : NaN;
      return Number.isFinite(v) && v > 0 ? v : 8;
    };
    let minCost = 999;
    let bestP2 = -1;
    let bestP1 = -1;
    for (let p2 = 0; p2 < 6; p2++) {
      for (let p1 = 0; p1 < 6; p1++) {
        if (p2 === p1) continue;
        let ok = true;
        let sum = 0;
        for (let i = 0; i < 6; i++) {
          const raw = readStatVal(BD_STAT_KEYS[i].key);
          const bonus = i === p2 ? 2 : (i === p1 ? 1 : 0);
          const base = raw - bonus;
          if (base < 8 || base > 15 || costTbl[base] === undefined) {
            ok = false;
            break;
          }
          sum += costTbl[base];
        }
        if (ok) {
          const rawP2 = readStatVal(BD_STAT_KEYS[p2].key);
          const rawBestP2 = bestP2 >= 0 ? readStatVal(BD_STAT_KEYS[bestP2].key) : -1;
          const betterTie = sum === minCost && (
            (primIdx >= 0 && p2 === primIdx && bestP2 !== primIdx) ||
            ((primIdx < 0 || (p2 === primIdx) === (bestP2 === primIdx)) && rawP2 > rawBestP2)
          );
          if (sum < minCost || betterTie) {
            minCost = sum;
            bestP2 = p2;
            bestP1 = p1;
          }
        }
      }
    }
    const isEn = lang === "en";
    let pbSplitText = "";
    const cells = BD_STAT_KEYS.map((sk, i) => {
      const raw = readStatVal(sk.key);
      const bonus = (minCost <= 27 && bestP2 >= 0) ? (i === bestP2 ? 2 : (i === bestP1 ? 1 : 0)) : 0;
      return {
        key: sk.key,
        lbl: isEn ? sk.en : sk.zh,
        val: raw,
        base: bonus > 0 ? (raw - bonus) : raw,
        bonus,
        isPrim: primIdx >= 0 && i === primIdx
      };
    });
    if (minCost <= 27 && bestP2 >= 0) {
      const parts = [];
      const order = [bestP2, bestP1, 0, 1, 2, 3, 4, 5].filter((idx, pos, arr) => arr.indexOf(idx) === pos);
      order.forEach(i => {
        const sk = BD_STAT_KEYS[i];
        const raw = readStatVal(sk.key);
        if (raw <= 8) return;
        const lbl = isEn ? `${sk.en} ` : sk.zh;
        if (i === bestP2) parts.push(`${lbl}${raw - 2}(+2)`);
        else if (i === bestP1) parts.push(`${lbl}${raw - 1}(+1)`);
        else parts.push(`${lbl}${raw}`);
      });
      pbSplitText = parts.join(" · ");
    }
    return { minCost, pbValid: bestP2 >= 0, pbOk: bestP2 >= 0 && minCost <= 27, pbSplitText, cells };
  }

  function localizeStoryNight(qn, lang, zhMetaMap, enCampNights) {
    if (!qn) return { title: "", window: "" };
    const stripped = qn.nightId
      ? String(qn.nightId).replace(/_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, "")
      : "";
    if (lang !== "en") {
      const metaMap = zhMetaMap || {};
      const zhTr = (qn.key && metaMap[qn.key])
        || (qn.nightId && metaMap[qn.nightId])
        || (stripped && metaMap[stripped])
        || (qn.id && metaMap[qn.id]);
      return zhTr
        ? { ...qn, title: zhTr.title || qn.title, window: zhTr.window !== undefined ? zhTr.window : qn.window }
        : qn;
    }
    const campNights = enCampNights || {};
    const tr = (qn.key && campNights[qn.key])
      || (qn.nightId && campNights[qn.nightId])
      || (stripped && campNights[stripped])
      || (qn.id && campNights[qn.id]);
    if (tr) return { ...qn, ...tr };
    const rawTitle = String(qn.title || "");
    const fallbackTitle = /^营地事件[：:]\s*/.test(rawTitle)
      ? ("Camp Event: " + rawTitle.replace(/^营地事件[：:]\s*/, ""))
      : (rawTitle || (qn.key ? ("Camp Event: " + String(qn.key).replace(/^(?:NIGHT|CAMP)_/, "").replace(/_/g, " ").trim()) : ""));
    return { ...qn, title: fallbackTitle };
  }

  function localizeEvidence(ev, lang, ownerResolver) {
    const s = String(ev || "");
    if (!s || lang !== "en") return s;
    const resolveOwner = typeof ownerResolver === "function" ? ownerResolver : (x => x);
    if (s.startsWith("任务节点:")) return "Quest Step: " + s.slice(5);
    if (s.startsWith("任务完成:")) return "Completed: " + s.slice(5);
    if (s.startsWith("任务:")) return "Quest: " + s.slice(3);
    if (s.startsWith("持有:")) {
      const owners = s.slice(3).split(",").map(o => resolveOwner(o.trim())).filter(Boolean).join(", ");
      return "Held: " + owners;
    }
    if (s.startsWith("全队增益:")) {
      const owners = s.slice(5).split(",").map(o => resolveOwner(o.trim())).filter(Boolean).join(", ");
      return "Party Bonus: " + owners;
    }
    if (s.startsWith("失落之镜:")) {
      const entries = s.slice(5).split(",").map(raw => {
        const part = raw.trim();
        if (!part) return "";
        const m = part.match(/^(.+?)(\([^)]*\))$/);
        if (m) return `${resolveOwner(m[1].trim())} ${m[2]}`;
        return resolveOwner(part);
      }).filter(Boolean).join(", ");
      return "Mirror of Loss: " + entries;
    }
    if (s.startsWith("世界:")) return "World: " + s.slice(3);
    if (s.startsWith("永久状态:")) return "Permanent Status: " + s.slice(5);
    return s.replace(/^任务已完成\s*/, "Completed ").replace(/^进行中\s*/, "Active ");
  }

  const GEAR_STAT_EFFECTS = {
    FOR_OgresForHire_HeadbandOfIntellect: { type: "set", key: "int", value: 17, zh: "弯曲的智力头带", en: "Warped Headband of Intellect" },
    MAG_BG_OfDexterity_Gloves: { type: "set", key: "dex", value: 18, zh: "敏捷手套", en: "Gloves of Dexterity" },
    UND_StrengthChair_Leg: { type: "set", key: "str", value: 19, zh: "山丘巨人力量短棒", en: "Club of Hill Giant Strength" },
    MAG_Viconia_Mace: { type: "set", key: "str", value: 18, zh: "侍女硬头锤", en: "Handmaiden's Mace" },
    MAG_ofGreaterHealth_Amulet: { type: "set", key: "con", value: 23, zh: "高等生命护符", en: "Amulet of Greater Health" },
    UNI_ARM_OfGiantHillStrength_Gloves: { type: "set", key: "str", value: 23, zh: "霜巨人力量拳套", en: "Gauntlets of Frost Giant Strength" },
    MAG_BarbMonk_Defensive_Cloth: { type: "add", key: "dex", delta: 2, cap: 20, zh: "优雅布衣", en: "The Graceful Cloth" },
    MAG_BarbMonk_Offensive_Cloth: { type: "add", key: "str", delta: 2, cap: 20, zh: "力量布衣", en: "The Mighty Cloth" },
    ARM_Splint_Body_Dwarven: { type: "add", key: "con", delta: 2, cap: 20, zh: "矮人板条甲", en: "Dwarven Splintmail" },
    MAG_GleamingSorcery_Hat: { type: "add", key: "cha", delta: 2, cap: 22, zh: "天赋神权", en: "Birthright" },
    SCE_KhalidsGift: { type: "add", key: "wis", delta: 1, cap: 21, zh: "卡利德的礼物", en: "Khalid's Gift" },
    MAG_WYRM_Commander_Longsword: { type: "add", key: "cha", delta: 2, cap: 24, zh: "雷文伽德公爵的长剑", en: "Duke Ravengard's Longsword" },
    PLA_SmugglerRing: { type: "add", key: "cha", delta: -1, floor: 1, zh: "走私犯之戒", en: "Smuggler's Ring" },
    MAG_BG_Harmonium_Halberd: {
      type: "multi",
      zh: "风琴长戟",
      en: "Harmonium Halberd",
      changes: [
        { key: "str", delta: 2, cap: 23, hasPenalty: true },
        { key: "int", delta: -1, floor: 1 },
        { key: "wis", delta: -1, floor: 1 }
      ]
    }
  };

  function parseElixirStatEffect(elixirStr) {
    const s = String(elixirStr || "").trim();
    if (!s) return null;
    if (/云巨人|Cloud Giant/i.test(s)) return { key: "str", value: 27, labelZh: "云巨人药", labelEn: "Cloud Giant" };
    if (/山丘巨人|Hill Giant/i.test(s)) return { key: "str", value: 21, labelZh: "山丘药", labelEn: "Hill Giant" };
    return null;
  }

  function applyOrderedGearAdds(startVal, changesList, statKey) {
    const matched = (changesList || []).filter(ch => ch && ch.key === statKey);
    const pos = matched.filter(ch => ch.delta >= 0).sort((a, b) => (a.cap || 24) - (b.cap || 24));
    const neg = matched.filter(ch => ch.delta < 0);
    let cur = startVal;
    let delta = 0;
    pos.forEach(ch => {
      const before = cur;
      cur = Math.max(cur, Math.min(ch.cap || 24, cur + ch.delta));
      delta += (cur - before);
    });
    neg.forEach(ch => {
      const before = cur;
      cur = Math.max(ch.floor || 1, cur + ch.delta);
      delta += (cur - before);
    });
    return { val: cur, delta };
  }

  // Unified BG3 Patch 8 stat stacking order shared by Build Planner & Save Audit:
  // 1) Base + Feats + Hag's Hair (capped at natCap = 20, or 26 for >Lv12 mods)
  // 2) Capped Gear additives ascending by cap (20 -> 21 -> 22 -> 23 -> 24), then penalties
  // 3) Mirror of Loss (+2 target / +1 Patriar CHA, capped at max(24, natCap))
  // 4) Araj's Potion of Everlasting Vigour (+2 STR, uncapped permanent bonus)
  function resolveStackedAbilityScore(opts) {
    const o = opts || {};
    const k = o.key;
    const natCap = Number(o.natCap) || 20;
    const rawNatural = (Number(o.startVal) || 8) + (Number(o.featAdd) || 0) + (o.hasHag ? 1 : 0);
    const natVal = Math.min(natCap, rawNatural);
    const overCap = rawNatural > natCap ? (rawNatural - natCap) : 0;

    const mirrorCap = Math.max(24, natCap);
    const mirrorAdd = Number(o.mirrorAdd) || 0;
    const arajAdd = (k === "str" && o.hasAraj) ? 2 : 0;

    // Natural final without additive gear (for tooltip / natural-beats-lock comparisons)
    let naturalNoGear = natVal;
    if (mirrorAdd > 0) naturalNoGear = Math.min(mirrorCap, naturalNoGear + mirrorAdd);
    if (arajAdd > 0) naturalNoGear += arajAdd;

    // With gear additives applied BEFORE Mirror of Loss & Everlasting Vigour (matches BG3 in-game order:
    // e.g. 20 CHA + Birthright cap 22 -> 22 + Mirror +2 -> 24; 18 STR + Mighty Cloth cap 20 -> 20 + Araj +2 -> 22)
    const gearApplied = applyOrderedGearAdds(natVal, o.gearAddList || [], k);
    let finalWithAdd = gearApplied.val;
    if (mirrorAdd > 0) finalWithAdd = Math.min(mirrorCap, finalWithAdd + mirrorAdd);
    if (arajAdd > 0) finalWithAdd += arajAdd;

    return {
      natVal,
      overCap,
      gearDelta: gearApplied.delta,
      withGearBeforeMirror: gearApplied.val + arajAdd,
      naturalNoGear,
      finalWithAdd
    };
  }

  function computeMemberStatBreakdown(opts) {
    const o = opts || {};
    const stMap = o.stMap || {};
    const primaryKey = o.primaryKey || "dex";
    const asiBonus = Number(o.asiBonus) || 0;
    const halfByKey = o.halfByKey || {};
    const hasHag = !!o.hasHag;
    const hasAraj = !!o.hasAraj;
    const hasMirror = !!o.hasMirror;
    const hasMirrorMinorCha = !!o.hasMirrorMinorCha;
    const hagStatKey = String(o.hagStatKey || "").toLowerCase() || primaryKey;
    const mirrorStatKey = String(o.mirrorStatKey || "").toLowerCase() || primaryKey;
    const slotItemIds = Array.isArray(o.slotItemIds) ? Array.from(new Set(o.slotItemIds.filter(Boolean))) : [];
    const elixirEffect = parseElixirStatEffect(o.elixirStr);

    const addChanges = [];
    const setCandidates = {};
    slotItemIds.forEach(id => {
      const eff = Object.prototype.hasOwnProperty.call(GEAR_STAT_EFFECTS, id) ? GEAR_STAT_EFFECTS[id] : null;
      if (!eff) return;
      if (eff.type === "set") {
        if (!setCandidates[eff.key] || eff.value > setCandidates[eff.key].value) {
          setCandidates[eff.key] = { value: eff.value, source: "gear", itemId: id };
        }
      } else if (eff.type === "add") {
        addChanges.push({ key: eff.key, delta: eff.delta, cap: eff.cap || 24, floor: 1, itemId: id });
      } else if (eff.type === "multi" && Array.isArray(eff.changes)) {
        eff.changes.forEach(ch => addChanges.push({ ...ch, cap: ch.cap || 24, floor: ch.floor || 1, itemId: id }));
      }
    });
    const raceStr = String(o.race || "");
    if (/Gnome|侏儒/i.test(raceStr) && slotItemIds.includes("MAG_BG_Nimblefinger_Gloves")) {
      addChanges.push({ key: "dex", delta: 2, cap: 20, floor: 1, itemId: "MAG_BG_Nimblefinger_Gloves" });
    } else if (/Halfling|Dwarf|半身人|矮人/i.test(raceStr) && slotItemIds.includes("MAG_BG_Nimblefinger_Gloves")) {
      addChanges.push({ key: "dex", delta: 1, cap: 20, floor: 1, itemId: "MAG_BG_Nimblefinger_Gloves" });
    }
    if (elixirEffect) {
      if (!setCandidates[elixirEffect.key] || elixirEffect.value > setCandidates[elixirEffect.key].value) {
        setCandidates[elixirEffect.key] = { value: elixirEffect.value, source: "elixir", labelZh: elixirEffect.labelZh, labelEn: elixirEffect.labelEn };
      }
    }

    const finals = {};
    const naturalFinals = {};
    const gearAddTotals = {};
    const overCappedNatural = {};
    const lockedByKey = {};

    BD_STAT_KEYS.forEach(sk => {
      const k = sk.key;
      const startVal = Number(stMap[k]) || 8;
      const asiAdd = k === primaryKey ? asiBonus : 0;
      const halfAdd = Number(halfByKey[k]) || 0;
      const mirrorAdd = ((k === mirrorStatKey && hasMirror) ? 2 : 0) + ((k === "cha" && hasMirrorMinorCha) ? 1 : 0);
      const stacked = resolveStackedAbilityScore({
        key: k,
        startVal,
        featAdd: asiAdd + halfAdd,
        hasHag: (k === hagStatKey && hasHag),
        hasAraj: (k === "str" && hasAraj),
        mirrorAdd,
        gearAddList: addChanges,
        natCap: 20
      });
      if (stacked.overCap > 0) overCappedNatural[k] = stacked.overCap;
      naturalFinals[k] = stacked.naturalNoGear;
      gearAddTotals[k] = stacked.gearDelta;
      const finalWithAdd = stacked.finalWithAdd;

      const setInfo = setCandidates[k];
      if (setInfo && setInfo.value > finalWithAdd) {
        finals[k] = setInfo.value;
        lockedByKey[k] = setInfo;
      } else {
        finals[k] = finalWithAdd;
      }
    });

    return { finals, naturalFinals, gearAddTotals, lockedByKey, overCappedNatural, elixirEffect };
  }

  function getArmorShieldProficiency(classText, raceText) {
    const cls = String(classText || "");
    const race = String(raceText || "");
    const heavy = /(?:战士|圣武士|\bFighter\b|\bPaladin\b|奥法骑|\bEldritch\b|冠军|\bChampion\b|战师|\bBattleMaster\b|圣卫|古贤|复仇|破誓|生命领域|风暴领域|战争领域|自然领域|风暴牧|生命牧|战争牧|Life Domain|Tempest Domain|War Domain|Nature Domain|\bTempest\b)/i.test(cls);
    const isShieldDwarf = /(?:盾矮人|Shield\s*Dwarf)/i.test(race) || (/(?:矮人|\bDwarf\b)/i.test(race) && !/(?:灰矮人|金矮人|\bDuergar\b|Gold\s*Dwarf)/i.test(race));
    const medium = heavy || /(?:野蛮人|\bBarbarian\b|游侠|\bRanger\b|牧师|\bCleric\b|德鲁伊|\bDruid\b|剑舞|勇气|咒剑|\bSwords\b|\bValou?r\b|\bHexblade\b|幽追|\bGloom\b|巨人蛮|狂战|\bBerserker\b|星辰|\bStars\b)/i.test(cls) || /(?:吉斯洋基|\bGithyanki\b)/i.test(race) || isShieldDwarf;
    const light = medium || /(?:游荡者|\bRogue\b|吟游诗人|\bBard\b|邪术师|\bWarlock\b|刺客|\bAssassin\b|盗贼|\bThief\b|风流|\bSwashbuckler\b|人类|半精灵|\bHuman\b|\bHalf-?Elf\b)/i.test(cls + " " + race);
    const shield = /(?:战士|圣武士|牧师|德鲁伊|游侠|野蛮人|勇气|咒剑|\bFighter\b|\bPaladin\b|\bCleric\b|\bDruid\b|\bRanger\b|\bBarbarian\b|\bValou?r\b|\bHexblade\b|风暴牧|光明牧|生命牧|星辰)/i.test(cls) || /(?:人类|半精灵|\bHuman\b|\bHalf-?Elf\b)/i.test(race);
    return { heavy, medium, light, shield };
  }

  function canEquipFallbackItem(item, prof) {
    if (!item || !prof) return true;
    const slot = String(item.slot || "");
    const eff = String(item.effect || "");
    if (slot === "盾牌") return !!prof.shield;
    if (slot === "护甲/服装") {
      if (/\(\s*(?:服装|Clothing)/i.test(eff) || /视为熟练|熟练项|Auto.?Proficien|considered proficient/i.test(eff) || item.id === "MAG_Infernal_Plate_Armor" || item.id === "MAG_PHB_ElvenChain_Armor") {
        return true;
      }
      if (/\(\s*(?:重甲|Heavy\s+Armou?r)/i.test(eff)) return !!prof.heavy;
      if (/\(\s*(?:中甲|Medium\s+Armou?r)/i.test(eff)) return !!prof.medium;
      if (/\(\s*(?:轻甲|Light\s+Armou?r)/i.test(eff)) return !!prof.light;
    }
    return true;
  }

  const ZH_TO_EN_CLASS = {
    "战士": "Fighter", "圣武士": "Paladin", "游侠": "Ranger", "野蛮人": "Barbarian",
    "吟游诗人": "Bard", "游荡者": "Rogue", "法师": "Wizard", "术士": "Sorcerer",
    "邪术师": "Warlock", "牧师": "Cleric", "德鲁伊": "Druid", "武僧": "Monk"
  };

  function parseFeatTimelineEntries(featsStr, primaryKey) {
    const raw = String(featsStr || "").trim();
    if (!raw) return [];
    const chunks = raw.split(/\s*(?:→|->|\||;|·)\s*/).filter(Boolean);
    const entries = [];
    chunks.forEach((chunk, idx) => {
      const mLv = chunk.match(/(?:Lv\.?\s*(\d+)|(\d+)\s*级)/i);
      const triggerLv = mLv ? Number(mLv[1] || mLv[2]) : (idx === 0 ? 4 : (idx === 1 ? 8 : 12));
      const cleaned = stripAlternativeFeatNotes(chunk);
      const adds = parseStatAddsFromText(cleaned, primaryKey);
      entries.push({ triggerLv, text: cleaned, adds });
    });
    return entries;
  }

  function countSaveEarnedFeats(classSplits, totalLevel, classesText) {
    if (Array.isArray(classSplits) && classSplits.length > 0) {
      let feats = 0;
      classSplits.forEach(cs => {
        const lv = Number(cs && cs.level) || 0;
        const k = String((cs && cs.key) || "").toLowerCase();
        if (lv >= 4) feats += 1;
        if (lv >= 8) feats += 1;
        if (lv >= 12) feats += 1;
        if (lv >= 16) feats += 1;
        if (lv >= 19) feats += 1;
        if (k === "fighter" && lv >= 6) feats += 1;
        if (k === "fighter" && lv >= 14) feats += 1;
        if (k === "rogue" && lv >= 10) feats += 1;
      });
      return feats;
    }
    const lv = Number(totalLevel) || 1;
    let feats = lv >= 19 ? 5 : (lv >= 16 ? 4 : (lv >= 12 ? 3 : (lv >= 8 ? 2 : (lv >= 4 ? 1 : 0))));
    const cls = String(classesText || "").trim();
    if (cls && !/[\/+,、]/.test(cls)) {
      if (/(?:战士|\bFighter\b)/i.test(cls)) {
        if (lv >= 6) feats += 1;
        if (lv >= 14) feats += 1;
      } else if (/(?:游荡者|\bRogue\b)/i.test(cls)) {
        if (lv >= 10) feats += 1;
      }
    }
    return feats;
  }

  function auditSaveMemberAgainstBd(opts) {
    const o = opts || {};
    const pm = o.saveMember;
    if (!pm || !pm.abilities || typeof pm.abilities !== "object") return null;
    const isEn = !!o.isEn;
    const lblOf = (k) => {
      const sk = BD_STAT_KEYS.find(x => x.key === k) || BD_STAT_KEYS[1];
      return isEn ? sk.en : sk.zh;
    };
    const stMap = o.stMap || { str: 8, dex: 16, con: 14, int: 8, wis: 12, cha: 14 };
    const primaryKey = o.primaryKey || "dex";
    const saveLv = Number(pm.level) || 1;
    const isModOver12 = saveLv > 12;
    const saveAb = pm.abilities;
    const baseAb = (pm.baseAbilities && typeof pm.baseAbilities === "object") ? pm.baseAbilities : null;
    const saveFeats = Array.isArray(pm.saveFeats) ? pm.saveFeats.filter(sf => sf && typeof sf === "object") : [];
    const saveEarnedFeats = countSaveEarnedFeats(pm.classSplits, saveLv, pm.classes);
    const featEntries = parseFeatTimelineEntries(o.featsStr || "", primaryKey);

    // Sum actual feat stat additions recorded inside save binary (if available)
    const actualFeatAdds = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    const actualHalfKeys = new Set();
    saveFeats.forEach(sf => {
      const adds = sf && sf.adds;
      if (!adds || typeof adds !== "object") return;
      BD_STAT_KEYS.forEach(sk => {
        const v = Number(adds[sk.key]) || 0;
        if (v > 0) {
          actualFeatAdds[sk.key] += v;
          if (v % 2 === 1) actualHalfKeys.add(sk.key);
        }
      });
    });

    // Apply feats unlocked by current save feat slots (handles out-of-order multiclass dips accurately)
    // Also track total planned primary/stat adds across all 12 levels so taking a planned +2 ASI early (e.g. Lv4 CHA+2 instead of Dual Wielder) counts as valid trajectory.
    const totalPlannedAdds = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    const earnedFeatAdds = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    const futureHalfKeys = new Set();
    featEntries.forEach((ent, entIdx) => {
      const hasAnyAdd = Object.values(ent.adds).some(v => v > 0);
      Object.keys(ent.adds).forEach(k => { totalPlannedAdds[k] += ent.adds[k]; });
      if (entIdx < saveEarnedFeats) {
        Object.keys(ent.adds).forEach(k => { earnedFeatAdds[k] += ent.adds[k]; });
      } else if (hasAnyAdd) {
        Object.keys(ent.adds).forEach(k => { if (ent.adds[k] === 1) futureHalfKeys.add(k); });
      }
    });
    if (typeof o.explicitAsi === "number" && o.explicitAsi >= 0) {
      totalPlannedAdds[primaryKey] = Math.max(totalPlannedAdds[primaryKey], o.explicitAsi);
      if (saveEarnedFeats > 0) {
        const parsedPrimAsi = featEntries.reduce((s, e) => s + (e.adds[primaryKey] || 0), 0);
        if (featEntries.length === 0 || o.explicitAsi !== parsedPrimAsi) {
          earnedFeatAdds[primaryKey] = Math.min(o.explicitAsi, saveEarnedFeats * 2);
        }
      }
    }

    // Collect save-active gear & elixir effects
    const saveEquippedIds = Array.isArray(o.saveEquippedIds) ? Array.from(new Set(o.saveEquippedIds)) : [];
    const saveGearAdds = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    const saveGearAddList = [];
    const saveLocked = {};
    const saveLockSources = {};
    const pushLockSource = (statKey, srcObj) => {
      if (!saveLockSources[statKey]) saveLockSources[statKey] = [];
      saveLockSources[statKey].push(srcObj);
      if (!saveLocked[statKey] || srcObj.value > saveLocked[statKey].value) {
        saveLocked[statKey] = srcObj;
      }
    };
    const raceStr = String(pm.race || "");
    saveEquippedIds.forEach(id => {
      const eff = Object.prototype.hasOwnProperty.call(GEAR_STAT_EFFECTS, id) ? GEAR_STAT_EFFECTS[id] : null;
      if (!eff) return;
      if (eff.type === "set") {
        pushLockSource(eff.key, { value: eff.value, source: "gear", itemId: id, labelZh: eff.zh || id, labelEn: eff.en || id });
      } else if (eff.type === "add") {
        saveGearAddList.push({ key: eff.key, delta: eff.delta, cap: eff.cap || 24, floor: 1, labelZh: eff.zh || id, labelEn: eff.en || id, hasPenalty: !!eff.hasPenalty });
      } else if (eff.type === "multi" && Array.isArray(eff.changes)) {
        eff.changes.forEach(ch => saveGearAddList.push({ ...ch, cap: ch.cap || 24, floor: ch.floor || 1, labelZh: eff.zh || id, labelEn: eff.en || id, hasPenalty: !!ch.hasPenalty }));
      }
    });
    if (/Gnome|侏儒/i.test(raceStr) && saveEquippedIds.includes("MAG_BG_Nimblefinger_Gloves")) {
      saveGearAddList.push({ key: "dex", delta: 2, cap: 20, floor: 1 });
    } else if (/Halfling|Dwarf|半身人|矮人/i.test(raceStr) && saveEquippedIds.includes("MAG_BG_Nimblefinger_Gloves")) {
      saveGearAddList.push({ key: "dex", delta: 1, cap: 20, floor: 1 });
    }
    const saveElixirEff = parseElixirStatEffect(pm.elixir);
    if (saveElixirEff) {
      pushLockSource(saveElixirEff.key, { value: saveElixirEff.value, source: "elixir", labelZh: saveElixirEff.labelZh, labelEn: saveElixirEff.labelEn });
    }

    const saveHagKey = String(pm.hagHairStat || "").toLowerCase();
    const saveMirrorKey = String(pm.mirrorStat || "").toLowerCase();
    const saveMinorCha = !!pm.hasMinorChaBoon;
    const hasMirrorFields = Object.prototype.hasOwnProperty.call(pm, "mirrorStat") || Object.prototype.hasOwnProperty.call(pm, "hasMinorChaBoon");
    const arajForSelf = !!(o.savePermaAcquired && o.savePermaAcquired.arajForSelf);
    const pendingHag = !!(o.hasHagPlanned && !(o.savePermaAcquired && o.savePermaAcquired.hagHair) && !saveHagKey);

    const issues = [];
    const respecSteps = [];
    const cells = [];
    const inferredBaseMap = {};
    const lateralDiffs = [];

    // First pass: evaluate raw expected vs save per ability and reconstruct inferredBaseMap
    const rawEval = BD_STAT_KEYS.map(sk => {
      const k = sk.key;
      const lbl = isEn ? sk.en : sk.zh;
      const planStart = Number(stMap[k]) || 8;
      const saveVal = Number(saveAb[k]);
      const baseActual = (baseAb && Number.isFinite(Number(baseAb[k]))) ? Number(baseAb[k]) : null;
      const lockInfo = saveLocked[k] || null;
      const hasExplicitFeats = saveFeats.length > 0;
      const usedFeatAddOnK = hasExplicitFeats ? actualFeatAdds[k] : earnedFeatAdds[k];

      // Build expected runtime score using unified BG3 stacking order (Base/Feats/Hag -> Gear caps -> Mirror -> Araj)
      const rawActualMirrorAdd = (saveMirrorKey === k ? 2 : 0) + (k === "cha" && saveMinorCha ? 1 : 0);
      const actualMirrorAdd = !lockInfo ? rawActualMirrorAdd : 0;
      const mirrorExtra = actualMirrorAdd > 0
        ? actualMirrorAdd
        : ((!hasMirrorFields && !lockInfo && !pm.isWhiteShadowheart && saveLv >= 10)
            ? ((k === primaryKey && o.plannedMirror ? 2 : 0) + (k === "cha" && o.plannedMirrorMinorCha ? 1 : 0))
            : 0);

      const planNoMirror = resolveStackedAbilityScore({
        key: k,
        startVal: planStart,
        featAdd: earnedFeatAdds[k],
        hasHag: saveHagKey === k,
        hasAraj: k === "str" && arajForSelf,
        mirrorAdd: 0,
        gearAddList: saveGearAddList,
        natCap: 20
      });
      const planWithMirror = resolveStackedAbilityScore({
        key: k,
        startVal: planStart,
        featAdd: earnedFeatAdds[k],
        hasHag: saveHagKey === k,
        hasAraj: k === "str" && arajForSelf,
        mirrorAdd: mirrorExtra,
        gearAddList: saveGearAddList,
        natCap: 20
      });
      const truthStack = (baseActual !== null)
        ? resolveStackedAbilityScore({
            key: k,
            startVal: baseActual,
            featAdd: usedFeatAddOnK,
            hasHag: saveHagKey === k,
            hasAraj: k === "str" && arajForSelf,
            mirrorAdd: rawActualMirrorAdd,
            gearAddList: saveGearAddList,
            natCap: 20
          })
        : planWithMirror;

      const natTruthExp = truthStack.naturalNoGear;
      saveGearAdds[k] = truthStack.gearDelta;

      const withGearExp = planNoMirror.finalWithAdd;
      const expectedBeforeMirror = (lockInfo && lockInfo.value > withGearExp) ? lockInfo.value : withGearExp;
      const expectedWithMirror = mirrorExtra > 0 ? planWithMirror.finalWithAdd : expectedBeforeMirror;
      const mirrorMatched = mirrorExtra > 0 && Number.isFinite(saveVal) && (
        saveVal === expectedWithMirror ||
        (actualMirrorAdd === 0 && k === "cha" && o.plannedMirrorMinorCha && saveVal === resolveStackedAbilityScore({ key: k, startVal: planStart, featAdd: earnedFeatAdds[k], hasHag: saveHagKey === k, hasAraj: false, mirrorAdd: 1, gearAddList: saveGearAddList, natCap: 20 }).finalWithAdd) ||
        (actualMirrorAdd === 0 && k === primaryKey && o.plannedMirror && saveVal === resolveStackedAbilityScore({ key: k, startVal: planStart, featAdd: earnedFeatAdds[k], hasHag: saveHagKey === k, hasAraj: k === "str" && arajForSelf, mirrorAdd: 2, gearAddList: saveGearAddList, natCap: 20 }).finalWithAdd)
      );

      // Check whether difference came cleanly from an actual chosen Feat (including 17+half-feat vs clean 16+utility-feat, or 15 base + Resilient +1 -> 16)
      const featDelta = hasExplicitFeats ? ((actualFeatAdds[k] || 0) - (earnedFeatAdds[k] || 0)) : 0;
      const isCleanSwapBaseVsHalfFeat = (k === primaryKey) && featDelta < 0 &&
        baseActual !== null && baseActual >= 16 && planStart >= 16 &&
        baseActual % 2 === 0 && Math.abs(planStart - baseActual) <= 1;
      const isCleanHalfFeatBase = (k !== primaryKey) && featDelta > 0 &&
        baseActual !== null && (baseActual + (actualFeatAdds[k] || 0)) >= 12 &&
        ((baseActual + (actualFeatAdds[k] || 0)) % 2 === 0);
      const allowFeatBaseDiff = (baseActual === null || baseActual === planStart || isCleanSwapBaseVsHalfFeat || isCleanHalfFeatBase);
      const featBaseVal = baseActual !== null ? baseActual : planStart;
      const featCap = isModOver12 ? 26 : 20;
      const featExpectedNoMirror = resolveStackedAbilityScore({
        key: k, startVal: featBaseVal, featAdd: actualFeatAdds[k], hasHag: saveHagKey === k,
        hasAraj: k === "str" && arajForSelf, mirrorAdd: 0, gearAddList: saveGearAddList, natCap: 20
      }).finalWithAdd;
      const featExpectedWithMirror = resolveStackedAbilityScore({
        key: k, startVal: featBaseVal, featAdd: actualFeatAdds[k], hasHag: saveHagKey === k,
        hasAraj: k === "str" && arajForSelf, mirrorAdd: actualMirrorAdd, gearAddList: saveGearAddList, natCap: 20
      }).finalWithAdd;
      const featExpectedOver12 = resolveStackedAbilityScore({
        key: k, startVal: featBaseVal, featAdd: actualFeatAdds[k], hasHag: saveHagKey === k,
        hasAraj: k === "str" && arajForSelf, mirrorAdd: 0, gearAddList: saveGearAddList, natCap: featCap
      }).finalWithAdd;
      const featExpectedOver12Mirror = resolveStackedAbilityScore({
        key: k, startVal: featBaseVal, featAdd: actualFeatAdds[k], hasHag: saveHagKey === k,
        hasAraj: k === "str" && arajForSelf, mirrorAdd: actualMirrorAdd, gearAddList: saveGearAddList, natCap: featCap
      }).finalWithAdd;
      const featExplainedDelta = hasExplicitFeats && featDelta !== 0 && !lockInfo && Number.isFinite(saveVal) &&
        allowFeatBaseDiff &&
        (saveVal === featExpectedNoMirror ||
         (actualMirrorAdd > 0 && saveVal === featExpectedWithMirror) ||
         (isModOver12 && (saveVal === featExpectedOver12 || (actualMirrorAdd > 0 && saveVal === featExpectedOver12Mirror))));

      const extraAvailableAdd = Math.max(0, (totalPlannedAdds[k] || 0) - (earnedFeatAdds[k] || 0));
      const earlyMaxStack = resolveStackedAbilityScore({
        key: k,
        startVal: planStart,
        featAdd: Math.min(saveEarnedFeats * 2, (earnedFeatAdds[k] || 0) + extraAvailableAdd),
        hasHag: saveHagKey === k,
        hasAraj: k === "str" && arajForSelf,
        mirrorAdd: 0,
        gearAddList: saveGearAddList,
        natCap: 20
      });
      const earlyMatched = !lockInfo && !mirrorMatched && (
        featExplainedDelta ||
        (extraAvailableAdd > 0 && Number.isFinite(saveVal) && saveVal > expectedBeforeMirror && saveVal <= earlyMaxStack.finalWithAdd &&
        ((saveVal - expectedBeforeMirror) === 2 || (saveVal - expectedBeforeMirror) === 1))
      );

      // Check true opening-stat odd waste on baseActual (if available) rather than blaming Smuggler's Ring -1 or flagging +1 gear (e.g. Khalid's Gift) that makes live score even!
      const effectiveOddCheckVal = baseActual !== null
        ? (baseActual + usedFeatAddOnK + (saveHagKey === k ? 1 : 0))
        : saveVal;
      const gearEvensOutOdd = saveGearAdds[k] !== 0 && Number.isFinite(saveVal) && (saveVal % 2 === 0);
      const intentionalOdd = gearEvensOutOdd ||
        (k === primaryKey && pendingHag && effectiveOddCheckVal === 17) ||
        (k === "cha" && ((saveMinorCha && saveVal % 2 === 1) || (!!o.plannedMirrorMinorCha && mirrorMatched && saveVal % 2 === 1 && saveVal >= 21))) ||
        (baseActual === null && saveGearAdds[k] !== 0 && (saveVal - saveGearAdds[k]) % 2 === 0) ||
        (baseActual === null && saveVal === planStart && futureHalfKeys.has(k)) ||
        (baseActual !== null && futureHalfKeys.has(k) && actualFeatAdds[k] === 0 && baseActual === planStart);
      const isOddWaste = !lockInfo && Number.isFinite(effectiveOddCheckVal) && effectiveOddCheckVal >= 9 && effectiveOddCheckVal % 2 === 1 && !intentionalOdd;

      // Also check whether baseActual itself matches planStart + gearDelta even when feat/smuggler changes runtime
      const expectedAtSave = mirrorMatched ? saveVal : expectedBeforeMirror;
      const delta = Number.isFinite(saveVal) ? (saveVal - expectedAtSave) : 0;

      const mirrorUsedDelta = mirrorMatched ? Math.max(0, saveVal - withGearExp) : 0;
      const earlyUsedDelta = earlyMatched ? Math.max(0, saveVal - expectedBeforeMirror) : 0;
      if (baseActual !== null) {
        inferredBaseMap[k] = baseActual;
      } else if (lockInfo) {
        inferredBaseMap[k] = planStart;
      } else if (Number.isFinite(saveVal)) {
        const rev = saveVal - earnedFeatAdds[k] - earlyUsedDelta - (saveHagKey === k ? 1 : 0) - saveGearAdds[k] - ((k === "str" && arajForSelf) ? 2 : 0) - mirrorUsedDelta;
        inferredBaseMap[k] = Math.max(8, Math.min(17, rev));
      } else {
        inferredBaseMap[k] = planStart;
      }
      return { k, lbl, planStart, baseActual, saveVal, expectedAtSave, delta, lockInfo, lockSources: saveLockSources[k] || [], natTruthExp, mirrorMatched, earlyMatched, featExplainedDelta, featDelta, gearDelta: truthStack.gearDelta, usedFeatAddOnK, isOddWaste };
    });

    const basePb = computePointBuyMeta(inferredBaseMap, primaryKey, isEn ? "en" : "zh");
    const wantsGiantForStr = !!o.dumpStrElixir || ((parseElixirStatEffect(o.plannedElixir) || {}).key === "str");

    rawEval.forEach(ev => {
      const { k, lbl, planStart, baseActual, saveVal, expectedAtSave, delta, lockInfo, lockSources, natTruthExp, mirrorMatched, earlyMatched, featExplainedDelta, featDelta, gearDelta, usedFeatAddOnK, isOddWaste } = ev;
      let status = "ok";
      let hint = "";
      if (!Number.isFinite(saveVal)) {
        status = "warn";
        hint = isEn ? `${lbl} score missing from save data` : `存档缺少${lbl}属性数值`;
        issues.push({ severity: "warn", code: "missing_ability", key: k, msg: hint });
      } else if (lockInfo) {
        const lockLabel = isEn ? (lockInfo.labelEn || "gear") : (lockInfo.labelZh || "装备");
        const statNaturallyBeatsLock = natTruthExp > lockInfo.value;
        const lockNotActive = saveVal < lockInfo.value;
        const lockWarns = [];

        if (lockNotActive) {
          const msg = isEn
            ? `${lockLabel} expects ${lbl} ${lockInfo.value}, but save shows ${saveVal} (lock effect not active yet)`
            : `检测到${lockLabel}(预期${lbl} ${lockInfo.value})，但存档当前${lbl}仅 ${saveVal}（锁值尚未生效，请确认已穿戴/饮用）`;
          issues.push({ severity: "warn", code: "lock_not_active", key: k, msg });
          lockWarns.push(msg);
        } else if (statNaturallyBeatsLock) {
          const msg = isEn
            ? `Natural ${lbl} (${natTruthExp}) already exceeds ${lockLabel} (${lockInfo.value}); elixir/gear lock has no effect`
            : `天然${lbl}已达 ${natTruthExp}，${lockLabel}(${lockInfo.value})不再生效，建议改喝嗜血/警觉灵药或云巨人药`;
          issues.push({ severity: "warn", code: "lock_exceeded_by_natural", key: k, msg });
          lockWarns.push(msg);
        } else {
          // 1) Base opening stat not dumped to 8 (phrased conditionally for temporary gear/elixir swaps)
          if (baseActual !== null && baseActual > 8) {
            const msg = (!wantsGiantForStr && k === primaryKey)
              ? (isEn
                ? `Locked at ${lockInfo.value} by ${lockLabel}, while save base ${lbl} is ${baseActual} (if staying on this elixir long-term, consider respeccing ${lbl} to 8; otherwise switch to Bloodlust/Vigilance)`
                : `${lockLabel}已将${lbl}固定为 ${lockInfo.value}，开卡点的 ${baseActual} 点暂被覆盖（若计划常驻吃药，可洗回 8 转投体/敏；临时喝药换回嗜血/警觉灵药即可）`)
              : (isEn
                ? `Locked at ${lockInfo.value} by ${lockLabel}, while save base ${lbl} is ${baseActual} (if keeping it equipped long-term, consider respeccing base ${lbl} to 8 to free up points)`
                : `${lockLabel}已将${lbl}固定为 ${lockInfo.value}，开卡点的 ${baseActual} 点暂被覆盖（若计划长期佩戴，可找守墓人洗回 8 转投体/敏；临时换装可忽略）`);
            issues.push({ severity: "warn", code: "un_dumped_base", key: k, msg });
            respecSteps.push(isEn ? `Optional if long-term · Base ${lbl}: ${baseActual} → 8` : `若长期佩戴 · 开卡${lbl} ${baseActual} → 8`);
            lockWarns.push(msg);
          } else if (baseActual === null && planStart > 8 && (o.dumpStrElixir || k === "str" || k === "dex")) {
            const msg = isEn
              ? `Locked at ${lockInfo.value} by ${lockLabel}; planned start is ${planStart} (if keeping it long-term, consider respeccing base ${lbl} to 8)`
              : `受${lockLabel}固定为 ${lockInfo.value}；攻略开卡为 ${planStart}（若计划长期佩戴/常驻，可洗回 8 转投体/敏）`;
            issues.push({ severity: "warn", code: "un_dumped_base", key: k, msg });
            lockWarns.push(msg);
          }

          // 2) Feat ASIs / Half-feats wasted under active lock (high value, low false-positive)
          const wastedFeats = (actualFeatAdds[k] || 0) > 0
            ? saveFeats.filter(sf => sf.adds && Number(sf.adds[k]) > 0)
            : [];
          if (wastedFeats.length > 0 && natTruthExp <= lockInfo.value) {
            const featNames = wastedFeats.map(sf => `${isEn ? `Lv${sf.level}` : `${sf.level}级`} ${isEn ? (sf.en || sf.zh || sf.key) : (sf.zh || sf.en || sf.key)}(${lbl}+${sf.adds[k]})`).join(" / ");
            const msg = isEn
              ? `${lockLabel} locks ${lbl} at ${lockInfo.value}, overriding feat ${featNames} (respec to CON/DEX or utility feat)`
              : `${lockLabel}已将${lbl}固定为 ${lockInfo.value}，「${featNames}」所加点数被覆盖，建议洗点改投体/敏或换功能专长`;
            issues.push({ severity: "warn", code: "feat_wasted_under_lock", key: k, msg });
            respecSteps.push(isEn ? `Respec feat: ${featNames}` : `重选专长：将「${featNames}」改投其他属性或功能专长`);
            lockWarns.push(msg);
          }

          // 4) Additive stat gear swallowed by active lock (e.g. Mighty Cloth +2, Harmonium Halberd +2 w/ -1 INT/-1 WIS)
          const posGearAdds = saveGearAddList.filter(ch => ch.key === k && ch.delta > 0);
          if (posGearAdds.length > 0) {
            posGearAdds.forEach(ch => {
              const gLbl = isEn ? (ch.labelEn || "gear") : (ch.labelZh || "装备");
              const capNote = ch.cap && ch.cap < lockInfo.value ? (isEn ? ` (cap ${ch.cap})` : `，上限${ch.cap}`) : "";
              if (ch.hasPenalty) {
                const msg = isEn
                  ? `${gLbl} (+${ch.delta} ${lbl}${capNote}) is overridden by ${lockLabel} (${lockInfo.value}) while still applying stat penalties — swap weapon`
                  : `「${gLbl}」的 +${ch.delta}${lbl}${capNote}已被${lockLabel}(${lockInfo.value})覆盖未生效，且仍会扣除智/感，建议更换武器`;
                issues.push({ severity: "warn", code: "gear_add_swallowed_by_lock", key: k, msg });
                lockWarns.push(msg);
              } else {
                const msg = isEn
                  ? `${gLbl} (+${ch.delta} ${lbl}${capNote}) stat bonus is superseded while ${lockLabel} (${lockInfo.value}) is active`
                  : `「${gLbl}」的 +${ch.delta}${lbl}${capNote}暂被${lockLabel}(${lockInfo.value})覆盖未生效（若非需要其余特效可换装备）`;
                issues.push({ severity: "info", code: "gear_add_swallowed_by_lock", key: k, msg });
              }
            });
          }

          // 5) Permanent STR/primary buffs (Araj +2, Hag Hair +1 on same stat) under active lock
          const lockPermaNames = [];
          if (k === "str" && arajForSelf) lockPermaNames.push(isEn ? "Potion of Everlasting Vigour (+2 STR)" : "活力药水 (+2力)");
          if (saveHagKey === k && k === primaryKey) lockPermaNames.push(isEn ? "Auntie Ethel's Hair (+1)" : "鬼婆头皮 (+1)");
          if (lockPermaNames.length > 0) {
            const permaText = lockPermaNames.join(isEn ? " + " : "、");
            const isPermanentDumpRoute = (k === "str" && !!o.dumpStrElixir) ||
              (lockInfo.source === "gear" && planStart === 8 && (totalPlannedAdds[k] || 0) === 0) ||
              (k !== primaryKey && planStart === 8 && (totalPlannedAdds[k] || 0) === 0);
            if (isPermanentDumpRoute) {
              const msg = isEn
                ? `${permaText} is wasted on a permanently ${lbl}-dumped build using ${lockLabel} (${lockInfo.value})`
                : `当前 BD 毕业仍靠${lockLabel}(${lockInfo.value})固定${lbl}，${permaText}被覆盖未生效（建议改配给天然高${lbl}队友）`;
              issues.push({ severity: "warn", code: "perma_wasted_by_lock", key: k, msg });
              lockWarns.push(msg);
            } else {
              issues.push({
                severity: "info",
                code: "perma_superseded_by_lock",
                key: k,
                msg: isEn
                  ? `${lockLabel} (${lockInfo.value}) temporarily supersedes ${permaText}; it takes effect once you drop the lock and build natural ${lbl}`
                  : `当前${lockLabel}(${lockInfo.value})暂覆盖了${permaText}；后续停药并洗高天然${lbl}后会自动生效`
              });
            }
          }
        }

        // Multiple fixed lock sources overlapping on the same stat (checked regardless of whether natural score also exceeds lock)
        if (!lockNotActive && lockSources.length > 1) {
          const sorted = [...lockSources].sort((a, b) => b.value - a.value);
          const overridden = sorted.slice(1).map(s => `${isEn ? s.labelEn : s.labelZh}(${s.value})`).join(" / ");
          const msg = isEn
            ? `${lockLabel} (${lockInfo.value}) overrides ${overridden} on ${lbl}; swap the redundant gear/elixir slot`
            : `当前${lockLabel}(${lockInfo.value})已覆盖「${overridden}」，后者未生效且占用装备/灵药栏位，建议更换`;
          issues.push({ severity: "warn", code: "redundant_lock_source", key: k, msg });
          lockWarns.push(msg);
        }

        if (lockWarns.length > 0) {
          status = "warn";
          hint = lockWarns[0];
        } else {
          status = "lock";
          hint = (baseActual === 8)
            ? (isEn
              ? `Active ${lockLabel} sets ${lbl} to ${lockInfo.value} (verified base ${lbl}=8 ✓)`
              : `已通过${lockLabel}固定为 ${lockInfo.value}（开卡${lbl}=8，无点数浪费 ✓）`)
            : (isEn
              ? `Active ${lockLabel} sets ${lbl} to ${lockInfo.value} (make sure naked ${lbl} is ${planStart})`
              : `已通过${lockLabel}固定为 ${lockInfo.value}（洗点确认开卡${lbl}=${planStart}）`);
        }
      } else if (delta === 0) {
        if (isOddWaste) {
          status = "warn";
          hint = isEn ? `${lbl} ${saveVal} is odd (1 wasted modifier point)` : `${lbl} ${saveVal} 为单数（少 1 点调整值，建议调成偶数）`;
          issues.push({ severity: "warn", code: "odd_waste", key: k, msg: hint });
          respecSteps.push(isEn ? `${lbl}: ${saveVal} → ${saveVal - 1} or ${saveVal + 1}` : `${lbl} ${saveVal} → 调成偶数 (${saveVal - 1}/${saveVal + 1})`);
        } else {
          status = "ok";
          hint = mirrorMatched
            ? (isEn ? `Aligned with Lv${saveLv} (+Mirror of Loss)` : `${saveLv}级 属性对齐（已含失落之镜加成）`)
            : (gearDelta < 0
              ? (isEn ? `${lbl} ${saveVal} (base ${baseActual !== null ? baseActual : saveVal - gearDelta}, ${gearDelta} from equipped gear)` : `${lbl} 当前 ${saveVal}（开卡 ${baseActual !== null ? baseActual : saveVal - gearDelta}，穿戴装备 ${gearDelta}）`)
              : (isEn ? `Aligned with Lv${saveLv} path (${expectedAtSave})` : `${saveLv}级 属性对齐 (${expectedAtSave})`));
        }
      } else if (earlyMatched) {
        status = "ok";
        if (featExplainedDelta && featDelta < 0) {
          const diffMissing = (earnedFeatAdds[k] || 0) - (actualFeatAdds[k] || 0);
          const featsStrLower = String(o.featsStr || "").toLowerCase();
          const altFeats = saveFeats.filter(sf => !sf.adds || !sf.adds[k]);
          const customAltFeats = altFeats.filter(sf => {
            const zh = String(sf.zh || "").toLowerCase();
            const en = String(sf.en || "").toLowerCase();
            return !((zh && featsStrLower.includes(zh)) || (en && featsStrLower.includes(en)));
          });
          const pickedAlt = customAltFeats.length > 0 ? customAltFeats : altFeats;
          const altNames = pickedAlt.map(sf => `${isEn ? `Lv${sf.level}` : `${sf.level}级`} ${isEn ? (sf.en || sf.zh || sf.key) : (sf.zh || sf.en || sf.key)}`);
          const altParen = altNames.length ? `（${altNames.join(" / ")}）` : "";
          hint = (baseActual !== null && baseActual !== planStart)
            ? (isEn
              ? `${lbl} ${saveVal} (guide ${expectedAtSave}): opened even ${baseActual} and picked ${altNames.join(" / ") || "utility feat"} instead of ${planStart} + half-feat`
              : `${lbl} ${saveVal}（攻略当前 ${expectedAtSave}）：按 ${baseActual} 偶数开卡并改选了${altNames.length ? `「${altNames.join(" / ")}」` : "功能专长"}，后续补回 ${lbl}+2 即可`)
            : (isEn
              ? `${lbl} ${saveVal} (guide ${expectedAtSave}): picked ${altNames.join(" / ") || "utility feat"} instead of +${diffMissing} ${lbl} (catch up later)`
              : `${lbl} ${saveVal}（攻略当前 ${expectedAtSave}）：改选了功能专长${altParen}替代 ${lbl}+${diffMissing}，后续补回即可`);
          issues.push({ severity: "info", code: "feat_swapped_for_utility", key: k, msg: hint });
        } else if (featExplainedDelta) {
          const isWithinPlanTotal = (actualFeatAdds[k] || 0) <= (totalPlannedAdds[k] || 0);
          hint = isWithinPlanTotal
            ? (isEn
              ? `${lbl} ${saveVal}: picked +${actualFeatAdds[k]} ${lbl} feat early (order swap only)`
              : `${lbl} ${saveVal}：提前点了 ${lbl}+${actualFeatAdds[k]}（仅专长顺序调整，后续补选功能专长即可）`)
            : (isEn
              ? `${lbl} ${saveVal}: picked +${actualFeatAdds[k]} ${lbl} feat instead of guide utility feat`
              : `${lbl} ${saveVal}：自选了 ${lbl}+${actualFeatAdds[k]} 替代推荐功能专长（注意后续勿超 20 上限）`);
          issues.push({ severity: "info", code: "early_asi", key: k, msg: hint });
        } else {
          hint = isEn
            ? `${lbl} ${saveVal}: planned +${delta} ASI taken early`
            : `${lbl} ${saveVal}：提前点了 ${lbl}+${delta}（仅专长顺序调整，后续补选其他专长即可）`;
          issues.push({ severity: "info", code: "early_asi", key: k, msg: hint });
        }
      } else {
        const isPrim = k === primaryKey;
        const absD = Math.abs(delta);
        const effBase = (baseActual !== null ? baseActual : saveVal);
        const effPlan = (baseActual !== null ? (planStart + earnedFeatAdds[k]) : expectedAtSave);
        const isLegalEvenSecondary = effBase % 2 === 0 && effPlan % 2 === 0 &&
          Math.abs(effBase - effPlan) <= 2 &&
          ((effBase >= 12 && effPlan >= 12) || (k !== "con" && effBase >= 8 && effBase <= 12 && effPlan >= 8 && effPlan <= 12));
        const isUnderInvestedDrop = (effBase < effPlan) && basePb.pbValid && basePb.minCost <= 25;
        const isValidLateralSwap = !isPrim && !isOddWaste && basePb.pbOk && isLegalEvenSecondary && !isUnderInvestedDrop;
        const isModOver12Upgrade = isModOver12 && !isOddWaste && delta > 0 && delta % 2 === 0 && saveVal <= 26;
        if (isValidLateralSwap) {
          status = "ok";
          const gearNote = gearDelta !== 0
            ? (isEn ? ` [${gearDelta > 0 ? "+" + gearDelta : gearDelta} from gear]` : ` [含装备 ${gearDelta > 0 ? "+" + gearDelta : gearDelta}]`)
            : "";
          hint = isEn
            ? `${lbl} ${saveVal} vs guide ${expectedAtSave} (valid even split)${gearNote}`
            : `${lbl} ${saveVal}（攻略 ${expectedAtSave}，偶数分配不影响加成，无需洗点）${gearNote}`;
          lateralDiffs.push({ lbl, saveVal: baseActual !== null && gearDelta !== 0 ? `${saveVal}(${isEn ? "base " : "开卡"}${baseActual})` : saveVal, expectedAtSave });
        } else if (isModOver12Upgrade) {
          status = "ok";
          hint = isEn
            ? `${lbl} ${saveVal}: Mod Lv${saveLv} post-12 ASI growth (+${delta})`
            : `${lbl} ${saveVal}：超 12 级 Mod 额外加点 (+${delta})`;
          issues.push({ severity: "info", code: "mod_over_12_asi", key: k, msg: hint });
        } else if (gearDelta !== 0 && baseActual === planStart && !isOddWaste) {
          status = "ok";
          hint = isEn
            ? `${lbl} ${saveVal} (base ${baseActual} aligned, ${gearDelta > 0 ? "+" + gearDelta : gearDelta} from equipped gear)`
            : `${lbl} 当前 ${saveVal}（开卡 ${baseActual} 对齐，差值来自装备 ${gearDelta > 0 ? "+" + gearDelta : gearDelta}）`;
          issues.push({ severity: "info", code: "gear_delta", key: k, msg: hint });
        } else if (isPrim && delta < 0 && absD >= 2) {
          status = "bad";
          hint = isEn
            ? `Primary ${lbl}: guide ${expectedAtSave} at Lv${saveLv}, save is ${saveVal} (${delta})`
            : `主属性${lbl}偏低：${saveLv}级推荐 ${expectedAtSave}，当前 ${saveVal} (${delta})`;
          issues.push({ severity: "bad", code: "primary_mismatch", key: k, msg: hint });
          respecSteps.push(isEn ? `${lbl}: ${saveVal} → ${expectedAtSave}` : `${lbl} ${saveVal} → ${expectedAtSave} (攻略开卡 ${planStart})`);
        } else {
          status = isPrim && absD >= 2 ? "bad" : "warn";
          const oddSuffix = isOddWaste ? (isEn ? " (odd)" : " · 单数少1点加成") : "";
          hint = isEn
            ? `${lbl}: guide ${expectedAtSave}, save is ${saveVal} (${delta > 0 ? "+" + delta : delta})${oddSuffix}`
            : `${lbl} 推荐 ${expectedAtSave} → 当前 ${saveVal} (${delta > 0 ? "+" + delta : delta})${oddSuffix}`;
          issues.push({ severity: status, code: isOddWaste ? "odd_waste" : "stat_delta", key: k, msg: hint });
          respecSteps.push(isEn ? `${lbl}: ${saveVal} → ${expectedAtSave}` : `${lbl} ${saveVal} → ${expectedAtSave}`);
        }
      }

      cells.push({
        key: k,
        lbl,
        planStart,
        baseActual,
        expectedAtSave: earlyMatched ? saveVal : expectedAtSave,
        saveVal: Number.isFinite(saveVal) ? saveVal : null,
        delta: earlyMatched ? 0 : delta,
        isLocked: !!lockInfo,
        isOddWaste,
        earnedFeatAdd: usedFeatAddOnK,
        saveGearAdd: gearDelta,
        status,
        hint
      });
    });

    if (baseAb && !basePb.pbOk) {
      const pbOverMsg = basePb.pbValid
        ? (isEn ? `Save creation point-buy exceeds 27 (${basePb.minCost}/27)` : `开卡加点超出常规 27 点 (${basePb.minCost}/27)`)
        : (isEn ? "Save creation stats do not match standard 27-point-buy (+2/+1)" : "开卡加点不符合常规 27 点规则（无法匹配 +2/+1 分配）");
      issues.push({
        severity: "warn",
        code: "base_pb_over",
        msg: pbOverMsg
      });
    } else if (baseAb && basePb.minCost < 27) {
      issues.push({
        severity: "info",
        code: "base_pb_under",
        msg: isEn ? `Save creation used ${basePb.minCost}/27 points (${27 - basePb.minCost} unspent)` : `开卡加点仅用了 ${basePb.minCost}/27 点（还剩 ${27 - basePb.minCost} 点未分配）`
      });
    }

    if (saveFeats.length > 0) {
      const featSummary = saveFeats.map(sf => {
        const nm = isEn ? (sf.en || sf.zh || sf.key) : (sf.zh || sf.en || sf.key);
        const addsList = sf.adds ? BD_STAT_KEYS.filter(sk => sf.adds[sk.key]).map(sk => `${isEn ? sk.en : sk.zh}+${sf.adds[sk.key]}`) : [];
        const lvTxt = isEn ? `L${sf.level}` : `${sf.level}级`;
        return addsList.length > 0 ? `${lvTxt} ${nm}(${addsList.join("/")})` : `${lvTxt} ${nm}`;
      }).join(" · ");
      issues.push({
        severity: "info",
        code: "save_feats_summary",
        msg: isEn ? `Save feats: ${featSummary}` : `已选专长：${featSummary}`
      });
    }

    if (lateralDiffs.length > 0) {
      const gotStr = lateralDiffs.map(d => `${d.lbl}${d.saveVal}`).join("/");
      const expStr = lateralDiffs.map(d => `${d.lbl}${d.expectedAtSave}`).join("/");
      issues.push({
        severity: "info",
        code: "lateral_swap",
        msg: isEn
          ? `Secondary split (${gotStr} vs guide ${expStr}; even stats, no respec needed)`
          : `副属性调整：当前 ${gotStr}（攻略 ${expStr}），偶数分配不影响加成，无需洗点`
      });
    }

    // Hag Hair checks
    if (o.hasHagPlanned && o.savePermaAcquired && o.savePermaAcquired.hagHair && !o.savePermaAcquired.hagOwnerIsSelf) {
      issues.push({
        severity: "warn",
        code: "hag_taken_by_other",
        msg: isEn ? "Auntie Ethel's Hair is on another party member — consider switching to No-Hag route" : "鬼婆头皮已被其他队友吃掉，可切「无头皮」路线或重调分配"
      });
    }
    if (saveHagKey && saveHagKey !== primaryKey) {
      issues.push({
        severity: "bad",
        code: "hag_wrong_stat",
        msg: isEn
          ? `Save has Hag's Hair on ${lblOf(saveHagKey)}, conflicting with BD primary ${lblOf(primaryKey)}`
          : `存档鬼婆头皮(+1)吃在${lblOf(saveHagKey)}，与所选BD主属性(${lblOf(primaryKey)})不一致`
      });
    }

    // Class & Early-Multiclass trajectory checks
    const splits = Array.isArray(pm.classSplits) ? pm.classSplits.filter(s => s && typeof s === "object") : [];
    const classHints = Array.isArray(o.classHints) ? o.classHints : [];
    if (classHints.length > 0 && (splits.length > 0 || pm.classes)) {
      const actualClsBlob = [
        pm.classes || "",
        pm.classesEn || "",
        ...splits.map(s => `${s.zh || ""} ${s.en || ""} ${s.key || ""}`)
      ].join(" ").toLowerCase();
      const hasMatch = classHints.some(ch => {
        const en = ZH_TO_EN_CLASS[ch] || "";
        return actualClsBlob.includes(String(ch).toLowerCase()) || (en && actualClsBlob.includes(en.toLowerCase()));
      });
      if (!hasMatch) {
        const dispCls = isEn ? (pm.classesEn || pm.classes || "-") : (pm.classes || "-");
        issues.push({
          severity: "bad",
          code: "class_mismatch",
          msg: isEn
            ? `Save class (${dispCls}) does not match planned template (${o.buildName || "-"})`
            : `存档职业「${pm.classes || "-"}」与所选模板「${o.buildName || "-"}」跨度较大，建议匹配对应BD或找守墓人洗点`
        });
      }
    }
    if (splits.length > 1 && saveLv >= 5 && saveLv <= 6) {
      const isPureCasterBuild = !!(
        (o.build && /法系|Caster|Summoner/i.test(String(o.build.category || ""))) ||
        /(魔能爆|Eldritch Blast|Sorlock|飞弹|Magic Missile)/i.test(String(o.buildName || ""))
      );
      const expectsCasterOrBardExtra = /(剑舞|剑咏|Swords|Bladesing)/i.test(String(o.buildName || ""));
      const expectsMartialExtra = !isPureCasterBuild && (
        expectsCasterOrBardExtra ||
        /(战士|游侠|野蛮人|武僧|圣武士|Fighter|Ranger|Barbarian|Monk|Paladin)/i.test(classHints.join(" "))
      );
      if (expectsMartialExtra) {
        const needSingleLv = expectsCasterOrBardExtra ? 6 : 5;
        const maxClsLv = Math.max(...splits.map(s => Number(s.level) || 0));
        if (maxClsLv < needSingleLv) {
          issues.push({
            severity: "bad",
            code: "delayed_extra_attack",
            msg: isEn
              ? `Lv${saveLv} multiclassed early (max single class Lv${maxClsLv} < Lv${needSingleLv} Extra Attack)`
              : `Lv${saveLv} 过早兼职（当前最高单职 ${maxClsLv} 级，会拖慢 ${needSingleLv} 级二打质变）`
          });
        }
      }
    }

    // Elixir synergy check
    const plannedElx = String(o.plannedElixir || "");
    const plannedElxEff = parseElixirStatEffect(plannedElx);
    const wantsGiant = !!o.dumpStrElixir || (plannedElxEff && plannedElxEff.key === "str");
    if (wantsGiant && saveLv >= 4 && !pm.elixir) {
      issues.push({
        severity: "info",
        code: "missing_elixir",
        msg: isEn ? `No active elixir (recommended: ${plannedElx})` : `当前未喝灵药（推荐常驻：${plannedElx}）`
      });
    } else if (saveElixirEff && saveElixirEff.key === "str" && !wantsGiant && primaryKey !== "str" && !saveEquippedIds.includes("MAG_StrongString_Longbow")) {
      issues.push({
        severity: "warn",
        code: "elixir_mismatch",
        msg: isEn
          ? `Using ${saveElixirEff.labelEn} on non-STR build (usually Bloodlust or Vigilance is better)`
          : `当前喝了${saveElixirEff.labelZh}，但此流派非力量依赖，通常改喝嗜血/警觉灵药更优`
      });
    }

    const hasBad = issues.some(x => x.severity === "bad");
    if (isModOver12 && !issues.some(x => x.code === "mod_over_12_asi")) {
      issues.push({
        severity: "info",
        code: "mod_over_12",
        msg: isEn ? `Modded Lv${saveLv} (>12 cap) detected — extra progression tolerated` : `检测到超 12 级 Mod 存档 (Lv${saveLv})，13 级后额外专长与属性已自动放行`
      });
    }
    const hasWarn = issues.some(x => x.severity === "warn");
    const overall = hasBad ? "bad" : (hasWarn ? "warn" : "ok");
    const verdictText = overall === "ok"
      ? (isEn ? `Aligned (Lv${saveLv})` : `✓ Lv${saveLv} 完全对齐`)
      : (overall === "bad"
        ? (isEn ? `${issues.filter(x => x.severity !== "info").length} Critical Drift` : `🔴 建议洗点 (${issues.filter(x => x.severity !== "info").length} 项偏移)`)
        : (isEn ? `${issues.filter(x => x.severity !== "info").length} Optimization Tip` : `⚠ ${issues.filter(x => x.severity !== "info").length} 处优化提醒`));

    return {
      overall,
      verdictText,
      saveLevel: saveLv,
      saveEarnedFeats,
      cells,
      issues,
      respecSteps,
      inferredBaseMap,
      pendingHag
    };
  }

  const ORIGIN_ALIAS_MAP = {
    laezel: "laezel", "lae'zel": "laezel", "莱埃泽尔": "laezel", "莱埃泽尔(养鸡妹)": "laezel", "养鸡妹": "laezel",
    astarion: "astarion", "阿斯代伦": "astarion",
    shadowheart: "shadowheart", "影心": "shadowheart",
    gale: "gale", "盖尔": "gale",
    wyll: "wyll", "威尔": "wyll",
    karlach: "karlach", "卡菈克": "karlach",
    halsin: "halsin", "哈尔辛": "halsin",
    minthara: "minthara", "明萨拉": "minthara",
    jaheira: "jaheira", "贾希拉": "jaheira",
    minsc: "minsc", "明斯克": "minsc"
  };

  function isGenericSlotPlaceholder(name) {
    const s = String(name || "").trim();
    if (!s) return true;
    return /^(?:主角\s*\(C位\)|队友\s*\d+|队员\s*\d+|角色\s*\d+|Member\s*\d+|Hero\s*\d+|Ally\s*\d+|Slot\s*\d+|Main\s*\(Carry\))$/i.test(s);
  }

  function normalizeOriginAlias(raw) {
    const s = String(raw || "").trim().toLowerCase();
    if (!s || s === "custom" || s === "generic" || s === "darkurge") return "";
    if (Object.prototype.hasOwnProperty.call(ORIGIN_ALIAS_MAP, s)) return ORIGIN_ALIAS_MAP[s];
    return "";
  }

  function getMemberIdentityKeys(obj) {
    if (!obj || typeof obj !== "object") return { primary: "", keys: [], guidKey: "", originKey: "", nameKeys: [] };
    const keys = [];
    const pushKey = (k) => {
      if (k && !keys.includes(k)) keys.push(k);
    };
    const rawGuid = String(obj.entityGuid || obj.memberGuid || "").trim().toLowerCase();
    const guidKey = rawGuid ? ("guid:" + rawGuid) : "";
    if (guidKey) pushKey(guidKey);

    const rawOrigin = String(obj.origin || obj.memberOrigin || "").trim();
    const rawName = String(obj.name || "").trim();
    const rawNameEn = String(obj.nameEn || "").trim();
    const originNorm =
      normalizeOriginAlias(rawOrigin) ||
      normalizeOriginAlias(rawName) ||
      normalizeOriginAlias(rawNameEn) ||
      ((rawOrigin && !/^(custom|generic|darkurge)$/i.test(rawOrigin)) ? rawOrigin.toLowerCase() : "");
    const originKey = originNorm ? ("origin:" + originNorm) : "";
    if (originKey) pushKey(originKey);

    const nameKeys = [];
    [rawName, rawNameEn].forEach(nm => {
      if (!nm || isGenericSlotPlaceholder(nm)) return;
      const nk = "name:" + nm.toLowerCase();
      if (!nameKeys.includes(nk)) nameKeys.push(nk);
      pushKey(nk);
    });

    if (typeof obj.memberIdKey === "string" && obj.memberIdKey.trim()) {
      pushKey(obj.memberIdKey.trim().toLowerCase());
    }
    return {
      primary: keys[0] || "",
      keys,
      guidKey,
      originKey,
      nameKeys
    };
  }

  function computeStableSaveWorkspaceKey(sv, opts) {
    const o = opts || {};
    if (!sv) return { key: "__default__", migrateFromKey: "" };
    if (o.isDemo) return { key: "demo", migrateFromKey: "" };
    const isHero = typeof o.isPlayableHero === "function" ? o.isPlayableHero : (() => true);
    const heroes = Array.isArray(sv.party) ? sv.party.filter(isHero) : [];
    if (heroes.length === 0) {
      const fldPrefix = String(sv.folderName || "").split("__")[0].trim();
      const ldr = String(sv.leaderName || "").trim();
      return { key: "camp:" + (ldr || fldPrefix || "save") + ":Custom", migrateFromKey: "" };
    }

    // Prefer Custom / DarkUrge avatar (deterministically sorted so portrait drag never changes campaign key)
    let anchor = null;
    const customAvatars = heroes.filter(h => /^(custom|darkurge)$/i.test(String(h && h.origin || "").trim()));
    if (customAvatars.length > 0) {
      const sorted = [...customAvatars].sort((a, b) => {
        const ga = String(a.entityGuid || a.name || "").toLowerCase();
        const gb = String(b.entityGuid || b.name || "").toLowerCase();
        return ga < gb ? -1 : (ga > gb ? 1 : 0);
      });
      anchor = sorted[0];
    }

    // Origin playthrough: match sv.leaderName or storyRomance avatar flag
    if (!anchor && sv.leaderName) {
      const ldrLow = String(sv.leaderName).trim().toLowerCase();
      anchor = heroes.find(h =>
        String(h && h.name || "").trim().toLowerCase() === ldrLow ||
        String(h && h.nameEn || "").trim().toLowerCase() === ldrLow
      ) || null;
    }
    if (!anchor && sv.storyRomance && Array.isArray(sv.storyRomance.companions)) {
      const avComp = sv.storyRomance.companions.find(c => c && c.isAvatar);
      if (avComp) {
        const avOrigin = normalizeOriginAlias(avComp.id || avComp.name || avComp.nameEn || "");
        if (avOrigin) {
          anchor = heroes.find(h => normalizeOriginAlias(h.origin || h.name || h.nameEn || "") === avOrigin) || null;
        }
      }
    }
    if (!anchor) anchor = heroes[0];

    const anchorGuid = anchor && anchor.entityGuid ? String(anchor.entityGuid).trim() : "";
    let stableKey = "";
    if (anchorGuid) {
      stableKey = "guid:" + anchorGuid;
    } else {
      const ldr = String(sv.leaderName || (anchor && anchor.name) || "").trim();
      const fldPrefix = String(sv.folderName || "").split("__")[0].trim();
      stableKey = "camp:" + (ldr || fldPrefix || "save") + ":" + String((anchor && anchor.origin) || "Custom");
    }

    // Legacy migration: if existing workspaces only have heroes[0]'s old key, point to it for seamless upgrade
    let migrateFromKey = "";
    const existingKeys = o.existingKeys;
    const hasKey = (k) => {
      if (!k || !existingKeys) return false;
      if (existingKeys instanceof Set) return existingKeys.has(k);
      if (Array.isArray(existingKeys)) return existingKeys.includes(k);
      return Object.prototype.hasOwnProperty.call(existingKeys, k);
    };
    if (!hasKey(stableKey)) {
      const p0 = heroes[0];
      const p0Guid = p0 && p0.entityGuid ? String(p0.entityGuid).trim() : "";
      const legacyKey = p0Guid ? ("guid:" + p0Guid) : "";
      if (legacyKey && legacyKey !== stableKey && hasKey(legacyKey)) {
        migrateFromKey = legacyKey;
      }
    }
    return { key: stableKey, migrateFromKey };
  }

  function hasLoadoutCardConfig(m) {
    if (!m || typeof m !== "object") return false;
    if (m.buildId) return true;
    if (m.custom && typeof m.custom === "object") return true;
    if (m.slots && typeof m.slots === "object" && Object.keys(m.slots).length > 0) return true;
    if (m.stageSlots && typeof m.stageSlots === "object") {
      return Object.keys(m.stageSlots).some(st => m.stageSlots[st] && typeof m.stageSlots[st] === "object" && Object.keys(m.stageSlots[st]).length > 0);
    }
    return false;
  }

  function cloneCardPlain(m) {
    if (!m || typeof m !== "object") return null;
    return {
      name: String(m.name || ""),
      role: String(m.role || ""),
      buildId: String(m.buildId || ""),
      custom: m.custom ? JSON.parse(JSON.stringify(m.custom)) : null,
      slots: m.slots ? { ...m.slots } : {},
      stageSlots: m.stageSlots ? JSON.parse(JSON.stringify(m.stageSlots)) : {},
      customStages: m.customStages ? { ...m.customStages } : {},
      memberGuid: String(m.memberGuid || ""),
      memberOrigin: String(m.memberOrigin || ""),
      memberIdKey: String(m.memberIdKey || ""),
      customName: !!m.customName
    };
  }

  function realignLoadoutToSaveParty(opts) {
    const o = opts || {};
    const oldParty = Array.isArray(o.loadoutParty) ? o.loadoutParty : [];
    const saveParty = Array.isArray(o.saveParty) ? o.saveParty : [];
    const permaPlan = o.permaPlan || { mode: "linked", owners: { hag_hair: null, astarion_str: null, necromancy_thay: null }, mirrors: [], mirrorMinorCha: [], boooal: true };
    const makeEmptyMember = typeof o.makeEmptyMember === "function"
      ? o.makeEmptyMember
      : ((idx, pm) => ({
          name: (pm && pm.name) || `队员 ${idx + 1}`,
          role: (pm && pm.classes) || "",
          buildId: "",
          custom: null,
          slots: {},
          stageSlots: {},
          customStages: {},
          memberGuid: String((pm && pm.entityGuid) || ""),
          memberOrigin: String((pm && pm.origin) || ""),
          memberIdKey: ""
        }));

    const nextRoster = {};
    if (o.rosterMap && typeof o.rosterMap === "object" && !Array.isArray(o.rosterMap)) {
      Object.entries(o.rosterMap).forEach(([rk, rv]) => {
        if (rv && typeof rv === "object" && hasLoadoutCardConfig(rv)) {
          nextRoster[String(rk).toLowerCase()] = cloneCardPlain(rv);
        }
      });
    }

    const srcPermaById = (o.permaByIdentity && typeof o.permaByIdentity === "object") ? o.permaByIdentity : {};
    const nextPermaById = {
      owners: {
        hag_hair: srcPermaById.owners && srcPermaById.owners.hag_hair !== undefined ? srcPermaById.owners.hag_hair : null,
        astarion_str: srcPermaById.owners && srcPermaById.owners.astarion_str !== undefined ? srcPermaById.owners.astarion_str : null,
        necromancy_thay: srcPermaById.owners && srcPermaById.owners.necromancy_thay !== undefined ? srcPermaById.owners.necromancy_thay : null
      },
      mirrors: (srcPermaById.mirrors && typeof srcPermaById.mirrors === "object") ? { ...srcPermaById.mirrors } : {},
      mirrorMinorCha: (srcPermaById.mirrorMinorCha && typeof srcPermaById.mirrorMinorCha === "object") ? { ...srcPermaById.mirrorMinorCha } : {}
    };

    if (saveParty.length === 0) {
      return {
        changed: false,
        party: oldParty.map(cloneCardPlain),
        rosterMap: nextRoster,
        permaPlan: {
          mode: permaPlan.mode || "linked",
          owners: { ...(permaPlan.owners || {}) },
          mirrors: Array.isArray(permaPlan.mirrors) ? [...permaPlan.mirrors] : [],
          mirrorMinorCha: Array.isArray(permaPlan.mirrorMinorCha) ? [...permaPlan.mirrorMinorCha] : [],
          boooal: !!permaPlan.boooal
        },
        permaByIdentity: nextPermaById
      };
    }

    // 1. Capture identity keys and perma flags of all current slots before reordering
    const oldMeta = oldParty.map((m, idx) => {
      const idInfo = getMemberIdentityKeys(m);
      return { idx, card: m, idInfo, hasCfg: hasLoadoutCardConfig(m), isPlaceholder: isGenericSlotPlaceholder(m && m.name) };
    });

    oldMeta.forEach(om => {
      if (!om.idInfo.primary) return;
      const pk = om.idInfo.primary;
      if (Array.isArray(permaPlan.mirrors) && om.idx < permaPlan.mirrors.length) {
        om.idInfo.keys.forEach(k => { nextPermaById.mirrors[k] = !!permaPlan.mirrors[om.idx]; });
      }
      if (Array.isArray(permaPlan.mirrorMinorCha) && om.idx < permaPlan.mirrorMinorCha.length) {
        om.idInfo.keys.forEach(k => { nextPermaById.mirrorMinorCha[k] = !!permaPlan.mirrorMinorCha[om.idx]; });
      }
      if (om.hasCfg) {
        nextRoster[pk] = cloneCardPlain(om.card);
      }
    });

    ["hag_hair", "astarion_str", "necromancy_thay"].forEach(ok => {
      const ov = permaPlan.owners ? permaPlan.owners[ok] : null;
      if (typeof ov === "number" && ov >= 0 && oldMeta[ov] && oldMeta[ov].idInfo.primary) {
        nextPermaById.owners[ok] = oldMeta[ov].idInfo.primary;
      } else if (ov === -1 || ov === "all") {
        nextPermaById.owners[ok] = ov;
      }
    });

    // 2. Match each active saveParty member strictly by identity (guid -> origin -> name)
    const claimedOld = new Set();
    const matchedCards = new Array(saveParty.length).fill(null);
    const saveMetas = saveParty.map((pm, idx) => ({ idx, pm, idInfo: getMemberIdentityKeys(pm) }));

    // Multi-pass matching across current loadoutParty so stronger matches (guid/origin) claim first
    const matchFromOldByField = (fieldPicker) => {
      saveMetas.forEach(sm => {
        if (matchedCards[sm.idx]) return;
        const wantedKeys = fieldPicker(sm.idInfo);
        if (!wantedKeys || wantedKeys.length === 0) return;
        const hit = oldMeta.find(om => !claimedOld.has(om.idx) && om.idInfo.keys.some(k => wantedKeys.includes(k)));
        if (hit) {
          claimedOld.add(hit.idx);
          matchedCards[sm.idx] = { src: cloneCardPlain(hit.card), fromOldIdx: hit.idx, matchedBy: "live" };
        }
      });
    };
    matchFromOldByField(id => id.guidKey ? [id.guidKey] : []);
    matchFromOldByField(id => id.originKey ? [id.originKey] : []);
    matchFromOldByField(id => id.nameKeys);

    // Fallback to campaign rosterMap for returning camp companions (guid -> origin -> name)
    const rosterEntries = Object.entries(nextRoster).map(([rk, rv]) => ({
      rk,
      card: rv,
      idInfo: getMemberIdentityKeys(rv)
    }));
    saveMetas.forEach(sm => {
      if (matchedCards[sm.idx]) return;
      for (const wantKey of sm.idInfo.keys) {
        const hit = rosterEntries.find(re => re.rk === wantKey || re.idInfo.keys.includes(wantKey));
        if (hit) {
          matchedCards[sm.idx] = { src: cloneCardPlain(hit.card), fromOldIdx: -1, matchedBy: "roster" };
          break;
        }
      }
    });

    // Final migration fallback: ONLY if an old slot at exact same index is an unclaimed generic placeholder with config
    saveMetas.forEach(sm => {
      if (matchedCards[sm.idx]) return;
      const om = oldMeta[sm.idx];
      if (om && !claimedOld.has(om.idx) && om.isPlaceholder && !om.idInfo.guidKey && !om.idInfo.originKey && om.hasCfg) {
        claimedOld.add(om.idx);
        matchedCards[sm.idx] = { src: cloneCardPlain(om.card), fromOldIdx: om.idx, matchedBy: "placeholder" };
      }
    });

    // 3. Build aligned party array
    const totalLen = Math.max(4, saveParty.length);
    const nextParty = [];
    const nextPartyIdInfos = [];
    for (let i = 0; i < totalLen; i++) {
      if (i < saveParty.length) {
        const sm = saveMetas[i];
        const pm = sm.pm;
        const mInfo = matchedCards[i];
        const card = mInfo && mInfo.src ? mInfo.src : cloneCardPlain(makeEmptyMember(i, pm));
        const keepCustomName = !!(card.customName && card.name && !isGenericSlotPlaceholder(card.name));
        if (!keepCustomName) {
          card.name = String(pm.name || card.name || `队员 ${i + 1}`);
        }
        if (!card.role && pm.classes) card.role = String(pm.classes);
        card.memberGuid = String(pm.entityGuid || card.memberGuid || "").trim();
        card.memberOrigin = String(pm.origin || card.memberOrigin || "").trim();
        card.memberIdKey = sm.idInfo.primary || card.memberIdKey || "";
        nextParty.push(card);
        nextPartyIdInfos.push(sm.idInfo);

        // Refresh roster entry under canonical primary key (remove obsolete weaker key if upgraded to guid:)
        if (card.memberIdKey) {
          if (hasLoadoutCardConfig(card)) {
            nextRoster[card.memberIdKey] = cloneCardPlain(card);
            sm.idInfo.keys.forEach(k => {
              if (k !== card.memberIdKey && Object.prototype.hasOwnProperty.call(nextRoster, k)) {
                delete nextRoster[k];
              }
            });
          }
        }
      } else {
        const emptyCard = cloneCardPlain(makeEmptyMember(i, null));
        emptyCard.memberGuid = "";
        emptyCard.memberOrigin = "";
        emptyCard.memberIdKey = "";
        nextParty.push(emptyCard);
        nextPartyIdInfos.push({ primary: "", keys: [] });
      }
    }

    // 4. Rebuild permaPlan indices aligned with nextParty
    const findNewIdxByIdKey = (wantedIdKey) => {
      if (!wantedIdKey || typeof wantedIdKey !== "string") return -1;
      const w = wantedIdKey.toLowerCase();
      return nextPartyIdInfos.findIndex(info => info.primary === w || info.keys.includes(w));
    };
    const nextOwners = { hag_hair: null, astarion_str: null, necromancy_thay: null };
    ["hag_hair", "astarion_str", "necromancy_thay"].forEach(ok => {
      const savedOwner = nextPermaById.owners[ok];
      if (savedOwner === -1 || savedOwner === "all" || savedOwner === null || savedOwner === undefined) {
        nextOwners[ok] = savedOwner ?? null;
      } else if (typeof savedOwner === "string") {
        const idx = findNewIdxByIdKey(savedOwner);
        nextOwners[ok] = idx >= 0 ? idx : null;
      } else {
        nextOwners[ok] = null;
      }
    });
    const nextMirrors = nextParty.map((_, i) => {
      const info = nextPartyIdInfos[i];
      for (const k of info.keys) {
        if (Object.prototype.hasOwnProperty.call(nextPermaById.mirrors, k)) return !!nextPermaById.mirrors[k];
      }
      return true;
    });
    const nextMirrorMinorCha = nextParty.map((_, i) => {
      const info = nextPartyIdInfos[i];
      for (const k of info.keys) {
        if (Object.prototype.hasOwnProperty.call(nextPermaById.mirrorMinorCha, k)) return !!nextPermaById.mirrorMinorCha[k];
      }
      return false;
    });

    const changed = JSON.stringify(oldParty.map(m => ({
      n: m && m.name, b: m && m.buildId, g: m && m.memberGuid, k: m && m.memberIdKey
    }))) !== JSON.stringify(nextParty.map(m => ({
      n: m && m.name, b: m && m.buildId, g: m && m.memberGuid, k: m && m.memberIdKey
    }))) || JSON.stringify(permaPlan.owners || {}) !== JSON.stringify(nextOwners);

    return {
      changed,
      party: nextParty,
      rosterMap: nextRoster,
      permaPlan: {
        mode: permaPlan.mode || "linked",
        owners: nextOwners,
        mirrors: nextMirrors,
        mirrorMinorCha: nextMirrorMinorCha,
        boooal: !!permaPlan.boooal
      },
      permaByIdentity: nextPermaById
    };
  }

  // ==================== Community Mod & BD Data Packs (schemaVersion: 1) ====================
  const PACK_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const PACK_SLUG_RE = /^[A-Za-z0-9._-]{3,64}$/;
  const PACK_ITEM_ID_RE = /^[A-Za-z0-9_.:+-]{1,128}$/;
  const PACK_BUILD_ID_RE = /^[A-Za-z0-9_.-]{2,64}$/;
  const PACK_VER64_RE = /^\d{1,24}$/;
  const PACK_ALLOWED_SLOTS = new Set([
    "近战武器", "远程武器", "头盔/饰环", "护甲/服装", "手套", "鞋子", "披风", "戒指", "项链", "盾牌", "乐器", "特殊/永久道具"
  ]);
  const PACK_ALLOWED_ACTS = new Set(["序章", "第一幕", "第1.5幕", "第二幕", "第三幕"]);
  const PACK_ALLOWED_RULE_KINDS = new Set([
    "status", "passive", "spell", "feat", "class", "resource", "mechanic", "quest", "bonus", "note"
  ]);
  const PACK_ALLOWED_RARITIES = new Set(["Common", "Uncommon", "Rare", "VeryRare", "Legendary"]);
  const PACK_MAX_BYTES = 2 * 1024 * 1024;

  function packActToNum(act) {
    const s = String(act || "").trim();
    if (s === "序章" || s === "第一幕" || s === "Act 1" || s === "1") return 1;
    if (s === "第1.5幕" || s === "Act 1.5" || s === "1.5") return 1.5;
    if (s === "第二幕" || s === "Act 2" || s === "2") return 2;
    if (s === "第三幕" || s === "Act 3" || s === "3") return 3;
    return 1;
  }

  function normalizeCommunityPackKey(modObj) {
    if (!modObj || typeof modObj !== "object") return "";
    const uuid = String(modObj.uuid || "").trim().toLowerCase();
    if (PACK_UUID_RE.test(uuid)) return uuid;
    const slug = String(modObj.packId || modObj.id || "").trim().toLowerCase();
    if (PACK_SLUG_RE.test(slug)) return "community_" + slug;
    return "";
  }

  function validateCommunityPack(pack, rawByteLength = 0) {
    const errors = [];
    if (!pack || typeof pack !== "object" || Array.isArray(pack)) {
      return { ok: false, errors: ["Pack must be a JSON object."], packKey: "", isStandalone: false };
    }
    if (rawByteLength > PACK_MAX_BYTES) {
      errors.push(`Pack exceeds 2 MiB size limit (${rawByteLength} bytes).`);
    }
    if (!Number.isInteger(pack.schemaVersion) || pack.schemaVersion !== 1) {
      errors.push("schemaVersion must be integer 1.");
    }
    if (!Number.isInteger(pack.revision) || pack.revision < 1) {
      errors.push("revision must be a positive integer (>= 1).");
    }
    const mod = pack.mod;
    if (!mod || typeof mod !== "object" || Array.isArray(mod)) {
      errors.push("mod object is required.");
      return { ok: false, errors, packKey: "", isStandalone: false };
    }
    const uuidRaw = String(mod.uuid || "").trim();
    const isUuid = PACK_UUID_RE.test(uuidRaw);
    const isStandalone = !isUuid && (uuidRaw.toLowerCase() === "__community__" || uuidRaw === "");
    const packKey = normalizeCommunityPackKey(mod);
    if (!packKey) {
      errors.push("mod.uuid must be a valid BG3 Mod UUID (or set mod.uuid='__community__' with a valid mod.packId).");
    }
    if (!String(mod.name || "").trim()) errors.push("mod.name is required.");
    if (!String(mod.source || "").trim()) errors.push("mod.source is required.");
    if (mod.version64 !== undefined && mod.version64 !== null) {
      if (typeof mod.version64 !== "string" || !PACK_VER64_RE.test(mod.version64.trim())) {
        errors.push("mod.version64 must be a decimal string (never a JS number).");
      }
    }

    const catArr = Array.isArray(pack.catalog) ? pack.catalog : [];
    const rulesArr = Array.isArray(pack.rules) ? pack.rules : [];
    const buildsArr = Array.isArray(pack.builds) ? pack.builds : [];
    const xpObj = (pack.xp && typeof pack.xp === "object" && !Array.isArray(pack.xp)) ? pack.xp : null;
    const hasXp = !!(xpObj && Array.isArray(xpObj.thresholds) && xpObj.thresholds.length >= 2);

    if (catArr.length === 0 && rulesArr.length === 0 && buildsArr.length === 0 && !hasXp) {
      errors.push("Pack must include at least one item in catalog, rule in rules, build in builds, or xp.thresholds.");
    }
    if (catArr.length > 1200) errors.push("catalog exceeds max 1200 items.");
    if (rulesArr.length > 2000) errors.push("rules exceeds max 2000 entries.");
    if (buildsArr.length > 50) errors.push("builds exceeds max 50 entries.");

    const seenIds = new Set();
    for (let i = 0; i < catArr.length && errors.length < 15; i++) {
      const it = catArr[i];
      if (!it || typeof it !== "object") { errors.push(`catalog[${i}] must be an object.`); continue; }
      const id = String(it.id || "").trim();
      if (!PACK_ITEM_ID_RE.test(id)) errors.push(`catalog[${i}].id invalid: '${id}'.`);
      else if (seenIds.has(id.toLowerCase())) errors.push(`Duplicate catalog item id '${id}'.`);
      else seenIds.add(id.toLowerCase());
      if (!String(it.zh || "").trim()) errors.push(`catalog[${i}].zh is required.`);
      if (!PACK_ALLOWED_SLOTS.has(String(it.slot || "").trim())) errors.push(`catalog[${i}].slot unsupported: '${it.slot || ""}'.`);
      if (!PACK_ALLOWED_ACTS.has(String(it.act || "").trim())) errors.push(`catalog[${i}].act unsupported: '${it.act || ""}'.`);
      if (!String(it.effect || "").trim()) errors.push(`catalog[${i}].effect is required.`);
      if (!String(it.source || "").trim()) errors.push(`catalog[${i}].source is required.`);
      const rar = String(it.rarity || "").trim();
      if (rar && !PACK_ALLOWED_RARITIES.has(rar)) errors.push(`catalog[${i}].rarity invalid: '${rar}'.`);
    }

    const seenRules = new Set();
    for (let i = 0; i < rulesArr.length && errors.length < 15; i++) {
      const r = rulesArr[i];
      if (!r || typeof r !== "object") { errors.push(`rules[${i}] must be an object.`); continue; }
      const kind = String(r.kind || "").trim().toLowerCase();
      if (!PACK_ALLOWED_RULE_KINDS.has(kind)) errors.push(`rules[${i}].kind invalid: '${kind}'.`);
      const rid = String(r.id || "").trim();
      if (!PACK_ITEM_ID_RE.test(rid)) errors.push(`rules[${i}].id invalid: '${rid}'.`);
      else if (seenRules.has(`${kind}:${rid.toLowerCase()}`)) errors.push(`Duplicate rule (${kind}, ${rid}).`);
      else seenRules.add(`${kind}:${rid.toLowerCase()}`);
      if (!String(r.zh || "").trim()) errors.push(`rules[${i}].zh is required.`);
      if (!String(r.effect || "").trim()) errors.push(`rules[${i}].effect is required.`);
      if (!String(r.source || "").trim()) errors.push(`rules[${i}].source is required.`);
      if (kind === "class") {
        if (!String(r.className || "").trim()) errors.push(`rules[${i}].className is required for kind=class.`);
        if (!Number.isInteger(r.level) || r.level < 1 || r.level > 40) errors.push(`rules[${i}].level must be 1..40.`);
      }
    }

    const seenBuilds = new Set();
    for (let i = 0; i < buildsArr.length && errors.length < 15; i++) {
      const b = buildsArr[i];
      if (!b || typeof b !== "object") { errors.push(`builds[${i}] must be an object.`); continue; }
      const bid = String(b.id || "").trim();
      if (!PACK_BUILD_ID_RE.test(bid)) errors.push(`builds[${i}].id invalid: '${bid}'.`);
      else if (seenBuilds.has(bid.toLowerCase())) errors.push(`Duplicate build id '${bid}'.`);
      else seenBuilds.add(bid.toLowerCase());
      if (!String(b.name || "").trim()) errors.push(`builds[${i}].name is required.`);
      if (!b.stages || typeof b.stages !== "object" || Array.isArray(b.stages)) errors.push(`builds[${i}].stages object is required.`);
    }

    if (xpObj) {
      if (!Array.isArray(xpObj.thresholds) || xpObj.thresholds.length < 2 || xpObj.thresholds.length > 30) {
        errors.push("xp.thresholds must be an array of 2..30 non-negative integers.");
      } else {
        let prev = -1;
        for (let i = 0; i < xpObj.thresholds.length; i++) {
          const val = xpObj.thresholds[i];
          if (!Number.isInteger(val) || val < 0) { errors.push(`xp.thresholds[${i}] must be a non-negative integer.`); break; }
          if (i === 0 && val !== 0) { errors.push("xp.thresholds[0] must be 0."); break; }
          if (val < prev) { errors.push(`xp.thresholds[${i}] must be non-decreasing.`); break; }
          prev = val;
        }
      }
    }

    return { ok: errors.length === 0, errors, packKey, isStandalone };
  }

  function resolveCommunityPacksForSave(opts) {
    const o = opts || {};
    const entries = Array.isArray(o.entries) ? o.entries : [];
    const disabledSet = new Set((Array.isArray(o.disabledKeys) ? o.disabledKeys : []).map(k => String(k || "").trim().toLowerCase()));
    const sv = o.save || null;
    const curAct = Number(o.currentActNum) || 99;
    const spoilerSafe = !!o.spoilerSafe;
    const vanillaCat = new Set(Array.from(o.vanillaCatalogIds || []).map(x => String(x || "").toLowerCase()));
    const vanillaBuilds = new Set(Array.from(o.vanillaBuildIds || []).map(x => String(x || "").toLowerCase()));
    const ownedSet = o.ownedItemIds ? new Set(Array.from(o.ownedItemIds).map(x => String(x || "").toLowerCase())) : null;

    const saveModsByUuid = new Map();
    if (sv && Array.isArray(sv.mods)) {
      sv.mods.forEach(m => {
        if (!m) return;
        const u = String(m.uuid || "").trim().toLowerCase();
        if (u) saveModsByUuid.set(u, m);
      });
    }

    const heroStatuses = [];
    if (sv && Array.isArray(sv.party)) {
      sv.party.forEach(p => {
        if (!p || !p.name) return;
        const set = new Set((Array.isArray(p.rawStatuses) ? p.rawStatuses : []).map(s => String(s || "").trim().toLowerCase()).filter(Boolean));
        heroStatuses.push({ name: String(p.name), statuses: set });
      });
    }

    const packViews = [];
    const coveredUuids = new Set();
    const activeItemOwners = new Map();
    const activeBuildOwners = new Map();
    const ruleSources = new Map();

    entries.forEach(ent => {
      if (!ent || !ent.pack || !ent.pack.mod) return;
      const pack = ent.pack;
      const mod = pack.mod;
      const packKey = String(ent.packKey || normalizeCommunityPackKey(mod) || "").trim().toLowerCase();
      if (!packKey) return;
      const uuidRaw = String(mod.uuid || "").trim().toLowerCase();
      const isStandalone = typeof ent.isStandalone === "boolean" ? ent.isStandalone : !PACK_UUID_RE.test(uuidRaw);
      const isDisabled = !!ent.disabled || disabledSet.has(packKey);
      const packName = String(mod.name || packKey);
      const packVer = String(mod.version64 || "").trim();
      let saveModName = "";
      let saveVer = "";
      let matchStatus = "not_in_save";
      let active = false;

      if (isDisabled) {
        matchStatus = "disabled";
        active = false;
        if (!isStandalone && saveModsByUuid.has(packKey)) {
          coveredUuids.add(packKey);
          const smd = saveModsByUuid.get(packKey);
          saveModName = String(smd.name || "");
          saveVer = String(smd.version64 || "").trim();
        }
      } else if (isStandalone) {
        matchStatus = "standalone";
        active = true;
      } else if (!sv) {
        matchStatus = "no_save";
        active = true;
      } else if (!saveModsByUuid.has(packKey)) {
        matchStatus = "not_in_save";
        active = false;
      } else {
        coveredUuids.add(packKey);
        const sm = saveModsByUuid.get(packKey);
        saveModName = String(sm.name || "");
        saveVer = String(sm.version64 || "").trim();
        if (saveVer && packVer) {
          if (saveVer === packVer) { matchStatus = "version_exact"; active = true; }
          else { matchStatus = "version_mismatch"; active = false; }
        } else {
          matchStatus = "uuid_only";
          active = true;
        }
      }

      const visibleItems = [];
      (Array.isArray(pack.catalog) ? pack.catalog : []).forEach(rawIt => {
        if (!rawIt || typeof rawIt !== "object") return;
        if (spoilerSafe && rawIt.spoiler === true) return;
        if (spoilerSafe && sv && packActToNum(rawIt.act) > curAct) return;
        const item = {
          ...rawIt,
          _fromPack: true,
          _packKey: packKey,
          _packName: packName,
          _packMatchStatus: matchStatus
        };
        if (active && ownedSet) item.owned = ownedSet.has(String(rawIt.id || "").toLowerCase());
        visibleItems.push(item);
        const idLow = String(rawIt.id || "").toLowerCase();
        if (active && idLow) {
          if (!activeItemOwners.has(idLow)) activeItemOwners.set(idLow, []);
          activeItemOwners.get(idLow).push({ packKey, packName, item });
        }
      });

      const visibleRules = [];
      const matchedStatuses = new Set();
      const matchedHeroes = new Set();
      (Array.isArray(pack.rules) ? pack.rules : []).forEach(rawR => {
        if (!rawR || typeof rawR !== "object") return;
        if (spoilerSafe && rawR.spoiler === true) return;
        if (spoilerSafe && sv && rawR.act && packActToNum(rawR.act) > curAct) return;
        const kind = String(rawR.kind || "").trim().toLowerCase();
        const rid = String(rawR.id || "").trim();
        const statusKey = (kind === "status" ? rid : String(rawR.matchStatus || "").trim()).toLowerCase();
        const holders = [];
        if (active && statusKey && heroStatuses.length > 0) {
          heroStatuses.forEach(hs => {
            if (hs.statuses.has(statusKey)) {
              holders.push(hs.name);
              matchedStatuses.add(kind === "status" ? rid : String(rawR.matchStatus || rid));
              matchedHeroes.add(hs.name);
            }
          });
        }
        const rClone = { ...rawR, _packKey: packKey, _packName: packName, holders };
        visibleRules.push(rClone);
        if (active && kind !== "note" && rid) {
          const rk = `${kind}:${rid.toLowerCase()}`;
          if (!ruleSources.has(rk)) ruleSources.set(rk, []);
          ruleSources.get(rk).push({
            packKey,
            packName,
            matchStatus,
            zh: rawR.zh || rid,
            effect: rawR.effect || "",
            source: rawR.source || ""
          });
        }
      });

      const visibleBuilds = [];
      (Array.isArray(pack.builds) ? pack.builds : []).forEach(rawB => {
        if (!rawB || typeof rawB !== "object") return;
        const bClone = { ...rawB, _fromPack: true, _packKey: packKey, _packName: packName };
        visibleBuilds.push(bClone);
        const bidLow = String(rawB.id || "").toLowerCase();
        if (active && bidLow) {
          if (!activeBuildOwners.has(bidLow)) activeBuildOwners.set(bidLow, []);
          activeBuildOwners.get(bidLow).push({ packKey, packName, build: bClone });
        }
      });

      packViews.push({
        packKey,
        fileName: ent.fileName || `${packKey}.json`,
        isStandalone,
        disabled: isDisabled,
        matchStatus,
        active,
        name: packName,
        uuid: String(mod.uuid || ""),
        version: String(mod.version || ""),
        version64: packVer,
        saveModName,
        saveVersion64: saveVer,
        revision: Number(pack.revision) || 1,
        author: String(mod.author || ""),
        description: String(mod.description || ""),
        source: String(mod.source || ""),
        items: visibleItems,
        rules: visibleRules,
        builds: visibleBuilds,
        xp: (pack.xp && Array.isArray(pack.xp.thresholds)) ? pack.xp : null,
        matchedStatuses: Array.from(matchedStatuses).sort(),
        matchedHeroes: Array.from(matchedHeroes).sort(),
        rawPack: pack
      });
    });

    const missingMods = [];
    saveModsByUuid.forEach((sm, u) => {
      if (coveredUuids.has(u)) return;
      missingMods.push({
        uuid: u,
        name: String(sm.name || u),
        folder: String(sm.folder || ""),
        version64: String(sm.version64 || "")
      });
    });

    const activeItems = [];
    const activeItemsById = new Map();
    const conflicts = [];
    activeItemOwners.forEach((owners, idLow) => {
      const origId = owners[0].item.id;
      if (vanillaCat.has(idLow)) {
        conflicts.push({ kind: "catalog", id: origId, reason: "vanilla_preserved", packs: owners.map(x => x.packName) });
        return;
      }
      if (owners.length > 1) {
        conflicts.push({ kind: "catalog", id: origId, reason: "multi_pack_conflict", packs: owners.map(x => x.packName) });
        return;
      }
      activeItems.push(owners[0].item);
      activeItemsById.set(origId, owners[0].item);
    });

    const activeBuilds = [];
    const activeBuildsById = new Map();
    activeBuildOwners.forEach((owners, bidLow) => {
      const origId = owners[0].build.id;
      if (vanillaBuilds.has(bidLow)) {
        conflicts.push({ kind: "build", id: origId, reason: "vanilla_preserved", packs: owners.map(x => x.packName) });
        return;
      }
      if (owners.length > 1) {
        conflicts.push({ kind: "build", id: origId, reason: "multi_pack_conflict", packs: owners.map(x => x.packName) });
        return;
      }
      activeBuilds.push(owners[0].build);
      activeBuildsById.set(origId, owners[0].build);
    });

    const sharedRuleGroups = [];
    ruleSources.forEach((sources, rk) => {
      if (sources.length < 2) return;
      const idx = rk.indexOf(":");
      sharedRuleGroups.push({
        kind: idx > 0 ? rk.slice(0, idx) : "",
        id: idx > 0 ? rk.slice(idx + 1) : rk,
        sourceCount: sources.length,
        sources
      });
    });

    const coverage = {
      totalPacks: packViews.length,
      activePacks: packViews.filter(p => p.active).length,
      versionExact: packViews.filter(p => p.matchStatus === "version_exact").length,
      uuidOnly: packViews.filter(p => p.matchStatus === "uuid_only").length,
      versionMismatch: packViews.filter(p => p.matchStatus === "version_mismatch").length,
      notInSave: packViews.filter(p => p.matchStatus === "not_in_save").length,
      standalone: packViews.filter(p => p.matchStatus === "standalone").length,
      disabled: packViews.filter(p => p.matchStatus === "disabled").length,
      missingModCount: missingMods.length,
      activePackItems: activeItems.length,
      activePackBuilds: activeBuilds.length,
      activePackRules: packViews.filter(p => p.active).reduce((acc, p) => acc + p.rules.length, 0),
      liveStatusHits: packViews.filter(p => p.active).reduce((acc, p) => acc + p.matchedStatuses.length, 0),
      conflictCount: conflicts.length,
      sharedRuleGroupCount: sharedRuleGroups.length
    };

    return {
      packViews,
      missingMods,
      activeItems,
      activeItemsById,
      activeBuilds,
      activeBuildsById,
      conflicts,
      sharedRuleGroups,
      coverage
    };
  }

  function createSampleCommunityPack() {
    return {
      schemaVersion: 1,
      revision: 1,
      mod: {
        uuid: "__community__",
        packId: "demo-astral-armory",
        name: "示例资料包 · 星界兵工厂与星刃流派 (Demo)",
        version: "1.0.0",
        author: "BG3 Save Companion",
        description: "内置演示用虚构社区资料包，展示 Mod 装备入图鉴、自定义规则与社区流派在 BD 沙盘与 MCP 中的无缝联动（随时可删）。",
        source: "Built-in fictional demonstration pack for BG3 Save Companion v3.6"
      },
      catalog: [
        {
          id: "MOD_DEMO_Astral_Signet",
          zh: "星界聚焦指环 (示例)",
          en: "Astral Focus Signet (Demo)",
          slot: "戒指",
          act: "第一幕",
          region: "第一幕 · 翠绿林地 / 废墟沙滩",
          rarity: "Rare",
          isCore: true,
          gp: 360,
          effect: "专注豁免 +2；每回合首次施放戏法后，下一次近战攻击附加 1d4 力场伤害。",
          source: "示例资料包演示条目：翠绿林地石门附近演示宝箱（仅作格式演示）",
          tags: ["法术剑", "示例Mod"]
        },
        {
          id: "MOD_DEMO_Starlight_Blade",
          zh: "星辉弧刃 (示例)",
          en: "Starlight Arcblade (Demo)",
          slot: "近战武器",
          act: "第二幕",
          region: "第二幕 · 终焉光芒旅店",
          rarity: "VeryRare",
          isCore: true,
          gp: 1450,
          effect: "+2 长剑（灵巧）。命中带有发光法球或妖火的目标时，额外造成 1d6 光耀伤害并回复 1 点法术专注稳定值。",
          source: "示例资料包演示条目：终焉光芒铁匠铺演示锻造（仅作格式演示）",
          tags: ["灵巧长剑", "法术剑", "示例Mod"]
        }
      ],
      rules: [
        {
          kind: "status",
          id: "DEMO_ASTRAL_FOCUS_AURA",
          zh: "星界专注灵光 (示例)",
          en: "Astral Focus Aura",
          effect: "处于专注状态时，近战武器附加 1d4 力场伤害且移动速度 +1.5m。",
          source: "示例资料包 · rules.status 演示",
          act: "第一幕"
        },
        {
          kind: "class",
          id: "DEMO_ASTRAL_BLADE_LV6",
          zh: "星刃连携 (6级)",
          en: "Astral Blade Weave (Lv6)",
          className: "星界刃师 (示例)",
          level: 6,
          effect: "施放戏法后可用附赠动作发动一次主手武器攻击。",
          source: "示例资料包 · rules.class 演示"
        }
      ],
      builds: [
        {
          id: "demo_astral_blade",
          tier: "T1",
          category: "社区示例 / 法术剑",
          name: "星界法术剑 (社区资料包示例)",
          role: "近战法术剑 / 灵巧光耀输出",
          abilityStats: "力8 敏17(+2) 体14 智10 感10 魅16(+1)",
          feats: "4级 凶蛮打手 -> 8级 敏+2",
          elixir: "嗜血灵药",
          classHints: ["吟游诗人", "邪术师", "战士"],
          summary: "演示社区资料包如何向 BD 规划器新增流派，并直接引用资料包自带的 Mod 装备与原版装备混搭。",
          stages: {
            "Act 1": {
              main: ["UND_SocietyOfBrilliance_DarkvisionRing"],
              ring1: ["MOD_DEMO_Astral_Signet"]
            },
            "Act 2": {
              main: ["MOD_DEMO_Starlight_Blade"],
              ring1: ["MOD_DEMO_Astral_Signet"]
            },
            "Act 3": {
              main: ["MOD_DEMO_Starlight_Blade"],
              ring1: ["MOD_DEMO_Astral_Signet"]
            }
          }
        }
      ],
      xp: {
        thresholds: [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000],
        source: "示例资料包 · 自定义 1–13 级经验曲线演示"
      }
    };
  }

  function createBlankCommunityPackTemplate(modInfo) {
    const m = modInfo || {};
    const hasUuid = PACK_UUID_RE.test(String(m.uuid || "").trim());
    return {
      schemaVersion: 1,
      revision: 1,
      mod: {
        uuid: hasUuid ? String(m.uuid).trim() : "__community__",
        ...(hasUuid ? {} : { packId: "my-custom-pack" }),
        name: String(m.name || "My BG3 Mod / Build Pack"),
        ...(m.version64 ? { version64: String(m.version64).trim() } : {}),
        version: "1.0.0",
        author: "YourName",
        description: "Describe what items, rules, builds, or XP curves this pack documents.",
        source: "Extracted from local Mod .pak / Nexus description (verifiable facts only)"
      },
      catalog: [
        {
          id: "MOD_Example_Item_Id",
          zh: "示例装备名称",
          en: "Example Mod Item",
          slot: "戒指",
          act: "第一幕",
          region: "第一幕 · 翠绿林地 / 废墟沙滩",
          rarity: "Rare",
          isCore: false,
          effect: "写明装备的实际数值与触发条件（基于解包或作者文档核实）。",
          source: "获取方式与所在区域"
        }
      ],
      rules: [
        {
          kind: "status",
          id: "MOD_EXAMPLE_STATUS_ID",
          zh: "示例状态名",
          en: "Example Status",
          effect: "写明该状态在战斗中的实际效果。",
          source: "Stats/Status_BOOST.txt"
        }
      ],
      builds: []
    };
  }

  function buildModPackAuthorPrompt(modInfo, lang = "zh") {
    const m = modInfo || {};
    const isEn = lang === "en";
    const name = String(m.name || "Target Mod");
    const uuid = String(m.uuid || "<MOD_UUID>");
    const ver64 = String(m.version64 || "");
    if (isEn) {
      return `Please generate a BG3 Save Companion Community Data Pack (schemaVersion: 1) JSON file for the following Baldur's Gate 3 Mod:\n- Mod Name: ${name}\n- Mod UUID: ${uuid}${ver64 ? `\n- version64: "${ver64}" (keep as exact decimal string!)` : ""}\n\nRules:\n1. Only include facts verified from the Mod's local .pak files, official docs, or Nexus description — never fabricate stats or drop locations.\n2. Required top-level fields: schemaVersion (1), revision (1), mod ({ uuid, name, ${ver64 ? "version64, " : ""}version, author, description, source }), and at least one of catalog[], rules[], builds[], or xp.thresholds.\n3. For catalog[], each item must have id (Stats ID), zh, en, slot (use BG3 Save Companion slot names like "近战武器", "远程武器", "头盔/饰环", "护甲/服装", "手套", "鞋子", "披风", "戒指", "项链", "盾牌", "乐器", "特殊/永久道具"), act ("序章"/"第一幕"/"第1.5幕"/"第二幕"/"第三幕"), rarity, effect, source.\n4. For rules[], use kind in status|passive|spell|feat|class|resource|mechanic|quest|bonus|note; if it modifies a status visible in saves, set id or matchStatus to the exact BG3 Status ID so live character matching works.\n5. Output pure UTF-8 JSON ready to import into BG3 Save Companion -> Community Packs.`;
    }
    return `请帮我为下面这个《博德之门3》Mod 生成一份符合 BG3 Save Companion 规范（schemaVersion: 1）的社区资料包 JSON：\n- Mod 名称：${name}\n- Mod UUID：${uuid}${ver64 ? `\n- version64："${ver64}"（必须保持精确十进制字符串，不要转成数字）` : ""}\n\n要求：\n1. 所有装备属性、规则、职业改动和获取方式必须基于我提供的本地 .pak 解包文本或官方说明核实，绝不脑补编造。\n2. 顶层必须包含 schemaVersion (1)、revision (1)、mod ({ uuid, name, ${ver64 ? "version64, " : ""}version, author, description, source })，以及至少一项 catalog[] / rules[] / builds[] / xp.thresholds。\n3. catalog[] 每件装备需含 id（实际 Stats ID）、zh、en、slot（使用标准槽位名：近战武器/远程武器/头盔/饰环/护甲/服装/手套/鞋子/披风/戒指/项链/盾牌/乐器/特殊/永久道具）、act（序章/第一幕/第1.5幕/第二幕/第三幕）、rarity、effect、source。\n4. rules[] 使用 status/passive/spell/feat/class/resource/mechanic/quest/bonus/note；若对应存档里的状态 ID，把 id 或 matchStatus 填为精确状态 ID 以便自动核对角色是否已触发。\n5. 直接输出完整、合法的 UTF-8 JSON，方便我直接导入工作台「社区资料包」。`;
  }

  // Canonical BG3 vanilla mutually exclusive reward / limited-craft equipment groups.
  // Each group specifies the maximum distinct items from `ids` obtainable in one vanilla playthrough.
  const EXCLUSIVE_GEAR_GROUPS = [
    {
      id: "waukeen_florrick_3to1",
      max: 1,
      labelZh: "渥金休眠地救顾问三选一",
      labelEn: "Waukeen's Rest 3-Choose-1 Reward",
      ids: [
        "MAG_ChargedLightning_Quarterstaff",
        "MAG_ChargedLightning_Longbow",
        "MAG_ChargedLightning_Trident"
      ]
    },
    {
      id: "grymforge_thrin_2to1",
      max: 1,
      labelZh: "复仇之炉归还速度之靴二选一",
      labelEn: "Grymforge Thrinn Boots 2-Choose-1",
      ids: [
        "MAG_Monk_Magic_Armor",
        "MAG_Shove_ACboost_Ring"
      ]
    },
    {
      id: "nightsong_spear_2to1",
      max: 1,
      labelZh: "暗夜之歌路线互斥（杀/救艾琳）",
      labelEn: "Nightsong Route Exclusive (Kill vs Spare)",
      ids: [
        "MAG_SHA_SharBlessing_Spear",
        "MAG_SHA_SeluneBlessing_Spear"
      ]
    },
    {
      id: "grymforge_adamantine_2max",
      max: 2,
      labelZh: "复仇之炉精金锻造（全周目仅 2 块秘银矿）",
      labelEn: "Adamantine Forge Limit (Only 2 Mithral Ore)",
      ids: [
        "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
        "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
        "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
        "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Scimitar",
        "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Mace",
        "MAG_MeleeDebuff_AttackDebuff12versatile_OnDamage_Longsword"
      ]
    }
  ];

  const EXCLUSIVE_GROUP_BY_ITEM = new Map();
  for (const grp of EXCLUSIVE_GEAR_GROUPS) {
    for (const id of grp.ids) {
      if (!EXCLUSIVE_GROUP_BY_ITEM.has(id)) EXCLUSIVE_GROUP_BY_ITEM.set(id, []);
      EXCLUSIVE_GROUP_BY_ITEM.get(id).push(grp);
    }
  }

  function wouldViolateExclusiveGroup(candidateId, usedIds) {
    if (!candidateId || !usedIds) return false;
    const groups = EXCLUSIVE_GROUP_BY_ITEM.get(candidateId);
    if (!groups || groups.length === 0) return false;
    const idSet = usedIds instanceof Set ? usedIds : new Set(Array.isArray(usedIds) ? usedIds : []);
    for (const grp of groups) {
      let count = 0;
      for (const gid of grp.ids) {
        if (gid !== candidateId && idSet.has(gid)) count++;
      }
      if (count >= grp.max) return true;
    }
    return false;
  }

  function findExclusiveGroupViolations(usageMap) {
    const violations = [];
    if (!usageMap || typeof usageMap.get !== "function") return violations;
    for (const grp of EXCLUSIVE_GEAR_GROUPS) {
      const matchedItems = [];
      const allEntries = [];
      for (const gid of grp.ids) {
        const list = usageMap.get(gid);
        if (Array.isArray(list) && list.length > 0) {
          matchedItems.push(gid);
          for (const e of list) {
            allEntries.push({ ...e, itemId: gid });
          }
        }
      }
      // Trigger only when distinct mutually-exclusive items exceed group.max
      // (duplicate assignments of the exact same item ID are already handled by unique-item conflict detection)
      if (matchedItems.length > grp.max) {
        violations.push({
          group: grp,
          itemIds: matchedItems,
          entries: allEntries
        });
      }
    }
    return violations;
  }

  const api = {
    BD_STAT_KEYS,
    GEAR_STAT_EFFECTS,
    EXCLUSIVE_GEAR_GROUPS,
    wouldViolateExclusiveGroup,
    findExclusiveGroupViolations,
    parseStatStringToMap,
    parseElixirStatEffect,
    formatStatMap,
    inferPrimaryZhFromStats,
    inferAsiAndHalfFeats,
    parseFeatTimelineEntries,
    countSaveEarnedFeats,
    computePointBuyMeta,
    computeMemberStatBreakdown,
    auditSaveMemberAgainstBd,
    getArmorShieldProficiency,
    canEquipFallbackItem,
    localizeStoryNight,
    localizeEvidence,
    isGenericSlotPlaceholder,
    getMemberIdentityKeys,
    computeStableSaveWorkspaceKey,
    hasLoadoutCardConfig,
    realignLoadoutToSaveParty,
    normalizeCommunityPackKey,
    validateCommunityPack,
    resolveCommunityPacksForSave,
    createSampleCommunityPack,
    createBlankCommunityPackTemplate,
    buildModPackAuthorPrompt
  };

  if (root) root.__BG3_WORKBENCH_CORE__ = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
