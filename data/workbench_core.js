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
      ["str", /(?:力|STR)\s*(\d+)/i],
      ["dex", /(?:敏|DEX)\s*(\d+)/i],
      ["con", /(?:体|CON)\s*(\d+)/i],
      ["int", /(?:智|INT)\s*(\d+)/i],
      ["wis", /(?:感|WIS)\s*(\d+)/i],
      ["cha", /(?:魅|CHA)\s*(\d+)/i]
    ];
    patterns.forEach(([k, re]) => {
      const m = s.match(re);
      if (m) res[k] = Math.max(8, Math.min(17, Number(m[1]) || 8));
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

  function inferAsiAndHalfFeats(featsStr, primaryKey) {
    const s = String(featsStr || "");
    const plusMatches = s.match(/(?:\+2\s*(?:主属性|STR|DEX|CON|INT|WIS|CHA)|(?:主属性|Primary|力|敏|体|智|感|魅|力量|敏捷|体质|智力|感知|魅力)\s*\+2)/gi) || [];
    let asi = plusMatches.length >= 2 ? 4 : (plusMatches.length === 1 ? 2 : 0);
    const halfByKey = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    if (/(?:\(|（|\s)(?:力|力量|STR)\s*\+1|重甲大师|Heavy Armour Master/i.test(s)) halfByKey.str = 1;
    if (/(?:\(|（|\s)(?:敏|敏捷|DEX)\s*\+1/i.test(s)) halfByKey.dex = 1;
    if (/(?:\(|（|\s)(?:体|体质|CON)\s*\+1/i.test(s)) halfByKey.con = 1;
    if (/(?:\(|（|\s)(?:智|智力|INT)\s*\+1/i.test(s)) halfByKey.int = 1;
    if (/(?:\(|（|\s)(?:感|感知|WIS)\s*\+1/i.test(s)) halfByKey.wis = 1;
    if (/(?:\(|（|\s)(?:魅|魅力|CHA)\s*\+1/i.test(s)) halfByKey.cha = 1;
    if (primaryKey && halfByKey[primaryKey]) {
      asi = Math.min(4, asi + halfByKey[primaryKey]);
      halfByKey[primaryKey] = 0;
    }
    return { asi, halfByKey };
  }

  function computePointBuyMeta(stMap, primaryKey, lang) {
    const costTbl = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
    const primIdx = Math.max(0, BD_STAT_KEYS.findIndex(s => s.key === primaryKey));
    let minCost = 999;
    let bestP2 = -1;
    let bestP1 = -1;
    for (let p2 = 0; p2 < 6; p2++) {
      for (let p1 = 0; p1 < 6; p1++) {
        if (p2 === p1) continue;
        let ok = true;
        let sum = 0;
        for (let i = 0; i < 6; i++) {
          const raw = Number(stMap[BD_STAT_KEYS[i].key]) || 8;
          const bonus = i === p2 ? 2 : (i === p1 ? 1 : 0);
          const base = (bonus > 0 && raw >= 8 + bonus) ? (raw - bonus) : raw;
          if (base < 8 || base > 15 || costTbl[base] === undefined) {
            ok = false;
            break;
          }
          sum += costTbl[base];
        }
        if (ok) {
          const rawP2 = Number(stMap[BD_STAT_KEYS[p2].key]) || 8;
          const rawBestP2 = bestP2 >= 0 ? (Number(stMap[BD_STAT_KEYS[bestP2].key]) || 8) : -1;
          const betterTie = sum === minCost && (
            (p2 === primIdx && bestP2 !== primIdx) ||
            ((p2 === primIdx) === (bestP2 === primIdx) && rawP2 > rawBestP2)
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
      const raw = Number(stMap[sk.key]) || 8;
      const bonus = (minCost <= 27 && bestP2 >= 0) ? (i === bestP2 ? 2 : (i === bestP1 ? 1 : 0)) : 0;
      return {
        key: sk.key,
        lbl: isEn ? sk.en : sk.zh,
        val: raw,
        base: bonus > 0 ? (raw - bonus) : raw,
        bonus,
        isPrim: i === primIdx
      };
    });
    if (minCost <= 27 && bestP2 >= 0) {
      const parts = [];
      const order = [bestP2, bestP1, 0, 1, 2, 3, 4, 5].filter((idx, pos, arr) => arr.indexOf(idx) === pos);
      order.forEach(i => {
        const sk = BD_STAT_KEYS[i];
        const raw = Number(stMap[sk.key]) || 8;
        if (raw <= 8) return;
        const lbl = isEn ? `${sk.en} ` : sk.zh;
        if (i === bestP2) parts.push(`${lbl}${raw - 2}(+2)`);
        else if (i === bestP1) parts.push(`${lbl}${raw - 1}(+1)`);
        else parts.push(`${lbl}${raw}`);
      });
      pbSplitText = parts.join(" · ");
    }
    return { minCost, pbOk: minCost <= 27, pbSplitText, cells };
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
    if (s.startsWith("世界:")) return "World: " + s.slice(3);
    if (s.startsWith("永久状态:")) return "Permanent Status: " + s.slice(5);
    return s.replace(/^任务已完成\s*/, "Completed ").replace(/^进行中\s*/, "Active ");
  }

  const api = {
    BD_STAT_KEYS,
    parseStatStringToMap,
    formatStatMap,
    inferPrimaryZhFromStats,
    inferAsiAndHalfFeats,
    computePointBuyMeta,
    localizeStoryNight,
    localizeEvidence
  };

  if (root) root.__BG3_WORKBENCH_CORE__ = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
