import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const PROBE_PATH = path.resolve(
  "C:/Users/Administrator/.gemini/config/skills/test-perception-coverage/scripts/ui-perception-probe.js"
);
const GALLERY_DIR =
  process.env.GALLERY_DIR ||
  path.join(rootDir, "cache", "perception_gallery");

const EDGE_CANDIDATES = [
  process.env.EDGE_BIN,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe"
].filter(Boolean);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".wasm": "application/wasm",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".lsv": "application/octet-stream"
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function findEdgeBinary() {
  for (const p of EDGE_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function startStaticServer(baseDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
      let rel = decodeURIComponent(reqUrl.pathname).replace(/^\/+/, "");
      if (!rel) rel = "index.html";
      const target = path.resolve(baseDir, rel);
      if (!target.startsWith(baseDir + path.sep) && target !== path.join(baseDir, "index.html")) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
      }
      if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(target).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      fs.createReadStream(target).pipe(res);
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function launchEdgeCdp(edgePath, userDataDir) {
  const proc = spawn(
    edgePath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--remote-debugging-port=0",
      "--window-size=1440,900",
      `--user-data-dir=${userDataDir}`,
      "about:blank"
    ],
    { stdio: ["ignore", "pipe", "pipe"] }
  );

  const port = await new Promise((resolve, reject) => {
    let buf = "";
    const timer = setTimeout(() => reject(new Error(`Timed out waiting for Edge DevTools port. Output:\n${buf}`)), 15000);
    const onData = (chunk) => {
      buf += chunk.toString("utf8");
      const m = /DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//i.exec(buf);
      if (m) {
        clearTimeout(timer);
        resolve(Number(m[1]));
      }
    };
    proc.stderr.on("data", onData);
    proc.stdout.on("data", onData);
    proc.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Edge exited early (${code}). Output:\n${buf}`));
    });
  });

  // Fetch target list directly without Node proxy interception
  let pageTarget = null;
  for (let i = 0; i < 20; i++) {
    const res = await fetch(`http://127.0.0.1:${port}/json/list`);
    const list = await res.json();
    pageTarget = list.find((t) => t.type === "page") || list[0];
    if (pageTarget && pageTarget.webSocketDebuggerUrl) break;
    await sleep(150);
  }
  if (!pageTarget || !pageTarget.webSocketDebuggerUrl) {
    proc.kill();
    throw new Error("Could not find CDP page WebSocket target");
  }
  return { proc, port, wsUrl: pageTarget.webSocketDebuggerUrl };
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.seq = 0;
    this.pending = new Map();
    this.events = [];
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id) {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) entry.reject(new Error(`${entry.method}: ${msg.error.message}`));
          else entry.resolve(msg.result);
        }
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  async connect() {
    if (this.ws.readyState === WebSocket.OPEN) return;
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", (e) => reject(new Error(`CDP WS error: ${e.message || e.type}`)), { once: true });
    });
  }
  send(method, params = {}) {
    const id = ++this.seq;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, method });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression, awaitPromise = true) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise
    });
    if (res.exceptionDetails) {
      const txt = res.exceptionDetails.exception?.description || res.exceptionDetails.text || "JS exception";
      throw new Error(`Page eval error: ${txt}`);
    }
    return res.result ? res.result.value : undefined;
  }
  async screenshot(outFile) {
    const { data } = await this.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(outFile, Buffer.from(data, "base64"));
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function run() {
  if (process.env.SKIP_BROWSER_TESTS === "1") {
    console.log("BrowserPerception: skipped (SKIP_BROWSER_TESTS=1)");
    return;
  }
  const edgePath = findEdgeBinary();
  if (!edgePath) {
    console.log("BrowserPerception: skipped (Microsoft Edge executable not found)");
    return;
  }

  fs.mkdirSync(GALLERY_DIR, { recursive: true });
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "bg3_edge_cdp_"));
  const { server, baseUrl } = await startStaticServer(rootDir);
  let edge = null;
  let cdp = null;

  try {
    edge = await launchEdgeCdp(edgePath, userDataDir);
    cdp = new CdpClient(edge.wsUrl);
    await cdp.connect();

    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("DOM.enable");
    await cdp.send("Network.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    await cdp.send("Page.navigate", { url: `${baseUrl}/index.html` });
    // Wait until Vue app finishes mounting (.wb-nav-item rendered)
    for (let i = 0; i < 60; i++) {
      const ready = await cdp.eval(`document.querySelectorAll('.wb-nav-bar .wb-nav-item').length >= 9`);
      if (ready) break;
      await sleep(200);
    }
    await sleep(500);

    // Inject ui-perception-probe.js
    const probeCode = fs.readFileSync(PROBE_PATH, "utf8");
    await cdp.eval(probeCode, false);
    const hasProbe = await cdp.eval(`typeof window.__UI_PERCEPTION_AUDIT__ === 'function'`);
    assert.ok(hasProbe, "Failed to inject ui-perception-probe.js");

    // 1. Real WASM Worker .lsv parsing test via <input type="file">
    const lsvPath = path.join(rootDir, "tests", "local_saves", "patch8_solo_epilogue_honour.lsv");
    let wasmSummary = "skipped (local .lsv absent)";
    if (fs.existsSync(lsvPath)) {
      const doc = await cdp.send("DOM.getDocument", { depth: -1 });
      const { nodeId } = await cdp.send("DOM.querySelector", {
        nodeId: doc.root.nodeId,
        selector: 'input[type="file"][accept=".lsv"]'
      });
      assert.ok(nodeId > 0, "Missing .lsv file input");
      await cdp.send("DOM.setFileInputFiles", { nodeId, files: [lsvPath] });

      const expected = JSON.parse(
        fs.readFileSync(path.join(rootDir, "tests", "datasets", "patch8_solo_epilogue_honour.expected.json"), "utf8")
      );
      let loaded = false;
      for (let i = 0; i < 180; i++) {
        const st = await cdp.eval(`(() => {
          const txt = document.body.innerText || '';
          const spinning = !!document.querySelector('.wasm-progress-card, .n-spin');
          const hasHero = txt.includes('冷') && (txt.includes('终章') || txt.includes('Epilogue'));
          const errEl = document.querySelector('.n-message--error-type');
          return { spinning, hasHero, err: errEl ? errEl.textContent : '' };
        })()`);
        if (st.err) throw new Error(`WASM UI error toast: ${st.err}`);
        if (st.hasHero) {
          loaded = true;
          break;
        }
        await sleep(350);
      }
      assert.ok(loaded, "Timed out waiting for Browser WASM Worker to parse patch8_solo_epilogue_honour.lsv");
      await sleep(450);

      // Verify parsed Honour banner + hero card + Mirror of Loss rendered in Overview
      const overviewText = await cdp.eval(`(() => {
        const h = document.querySelector('.hero-flex')?.innerText || '';
        const p = document.querySelector('.party-card')?.innerText || '';
        return { h, p };
      })()`);
      assert.ok(/荣誉|Honour/i.test(overviewText.h), `WASM parsed UI missing Honour badge in .hero-flex: ${overviewText.h}`);
      assert.ok(overviewText.p.includes(expected.hero.name), `WASM parsed UI missing hero name in .party-card: ${overviewText.p}`);
      assert.ok(overviewText.p.includes("Lv.12"), `WASM parsed UI missing Lv.12 in .party-card: ${overviewText.p}`);

      // Corrupt .lsv graceful error test + real skipStory & sub-stage telemetry check directly against Worker
      const lsvUrl = `${baseUrl}/tests/local_saves/patch8_solo_epilogue_honour.lsv`;
      const workerCheck = await cdp.eval(`(async () => {
        const w = new Worker('/wasm/worker.js', { type: 'module' });
        const runJob = (id, payload, transfer = []) => new Promise((resolve) => {
          const stages = [];
          const timer = setTimeout(() => { resolve({ ok: false, error: 'timeout', stages }); }, 60000);
          const onMsg = (e) => {
            const d = e.data || {};
            if (d.type === 'progress') {
              if (d.phase === 'parsing' && d.subPhase) {
                stages.push({ subPhase: d.subPhase, lsvKb: d.lsvKb || 0, globalsKb: d.globalsKb || 0, storyKb: d.storyKb || 0 });
              }
              return;
            }
            if (d.id !== id) return;
            w.removeEventListener('message', onMsg);
            clearTimeout(timer);
            resolve({ ...d, stages });
          };
          w.addEventListener('message', onMsg);
          w.postMessage({ id, type: 'parse', ver: 'test', ...payload }, transfer);
        });

        try {
          const junk = new TextEncoder().encode('NOT_A_VALID_LSPK_ARCHIVE_PAYLOAD').buffer;
          const badRes = await runJob(99, { buffer: junk, fileName: 'corrupt.lsv' }, [junk]);

          const rawBuf = await (await fetch(${JSON.stringify(lsvUrl)})).arrayBuffer();
          const bufFull = rawBuf.slice(0);
          const fullRes = await runJob(100, { buffer: bufFull, fileName: 'patch8.lsv', skipStory: false }, [bufFull]);

          const bufSkip = rawBuf.slice(0);
          const skipRes = await runJob(101, { buffer: bufSkip, fileName: 'patch8.lsv', skipStory: true }, [bufSkip]);

          return {
            badRes: { type: badRes.type, ok: badRes.ok, error: badRes.error },
            full: {
              ok: fullRes.ok,
              elapsedMs: fullRes.elapsedMs,
              lsvKb: fullRes.lsvKb,
              globalsKb: fullRes.globalsKb,
              storyKb: fullRes.storyKb,
              skippedStory: fullRes.skippedStory,
              stages: fullRes.stages.map(s => s.subPhase),
              partyLen: fullRes.parsed && fullRes.parsed.party ? fullRes.parsed.party.length : 0,
              ownedLen: fullRes.parsed && fullRes.parsed.ownedItems ? fullRes.parsed.ownedItems.length : 0,
              storyAvail: !!(fullRes.parsed && fullRes.parsed.storyRomance && fullRes.parsed.storyRomance.available)
            },
            skip: {
              ok: skipRes.ok,
              elapsedMs: skipRes.elapsedMs,
              lsvKb: skipRes.lsvKb,
              globalsKb: skipRes.globalsKb,
              storyKb: skipRes.storyKb,
              skippedStory: skipRes.skippedStory,
              stages: skipRes.stages.map(s => s.subPhase),
              partyLen: skipRes.parsed && skipRes.parsed.party ? skipRes.parsed.party.length : 0,
              ownedLen: skipRes.parsed && skipRes.parsed.ownedItems ? skipRes.parsed.ownedItems.length : 0,
              storyAvail: !!(skipRes.parsed && skipRes.parsed.storyRomance && skipRes.parsed.storyRomance.available),
              storySkipped: !!(skipRes.parsed && skipRes.parsed.storyRomance && skipRes.parsed.storyRomance.skipped)
            }
          };
        } finally {
          w.terminate();
        }
      })()`);

      assert.ok(
        workerCheck.badRes && workerCheck.badRes.type === "result" && workerCheck.badRes.ok === false,
        `Corrupt WASM parse did not return clean result error: ${JSON.stringify(workerCheck.badRes)}`
      );
      assert.ok(workerCheck.full.ok, `Full WASM worker parse failed: ${JSON.stringify(workerCheck.full)}`);
      assert.ok(
        workerCheck.full.stages.includes("unpack") &&
        workerCheck.full.stages.includes("globals") &&
        workerCheck.full.stages.includes("story") &&
        workerCheck.full.stages.includes("evaluate"),
        `Full WASM worker missing expected sub-stages: ${JSON.stringify(workerCheck.full.stages)}`
      );
      assert.ok(workerCheck.full.lsvKb > 0 && workerCheck.full.globalsKb > 0 && workerCheck.full.storyKb > 0, `Full WASM sizes invalid: ${JSON.stringify(workerCheck.full)}`);
      assert.ok(workerCheck.skip.ok && workerCheck.skip.skippedStory === true, `skipStory WASM parse failed: ${JSON.stringify(workerCheck.skip)}`);
      assert.ok(!workerCheck.skip.stages.includes("story"), `skipStory WASM must NOT emit story sub-stage: ${JSON.stringify(workerCheck.skip.stages)}`);
      assert.ok(workerCheck.skip.stages.includes("globals") && workerCheck.skip.stages.includes("evaluate"), `skipStory WASM missing globals/evaluate stages: ${JSON.stringify(workerCheck.skip.stages)}`);
      assert.strictEqual(workerCheck.skip.storyAvail, false, "skipStory must mark storyRomance.available = false");
      assert.strictEqual(workerCheck.skip.storySkipped, true, "skipStory must mark storyRomance.skipped = true");
      assert.strictEqual(workerCheck.skip.partyLen, workerCheck.full.partyLen, "skipStory party count must match full parse");
      assert.strictEqual(workerCheck.skip.ownedLen, workerCheck.full.ownedLen, "skipStory ownedItems count must match full parse");

      // Also verify UI error banner surfaces 1-click "跳过长休剧情库重试" button on parse failure, then recover cleanly
      const badTmpLsv = path.join(userDataDir, "corrupt_probe.lsv");
      fs.writeFileSync(badTmpLsv, Buffer.from("NOT_A_VALID_LSPK_ARCHIVE_PAYLOAD"));
      await cdp.send("DOM.setFileInputFiles", { nodeId, files: [badTmpLsv] });
      let sawSkipBtn = false;
      for (let i = 0; i < 40; i++) {
        const txt = await cdp.eval(`document.body.innerText || ''`);
        if (txt.includes("跳过长休剧情库重试") || txt.includes("Skip Story DB & Retry")) {
          sawSkipBtn = true;
          break;
        }
        await sleep(200);
      }
      assert.ok(sawSkipBtn, "Parse error banner did not surface 1-click Skip Story DB & Retry button");
      // Dismiss error banner before UI perception audit screenshots
      await cdp.eval(`(() => {
        const btns = Array.from(document.querySelectorAll('.update-banner button'));
        const b = btns.find(el => /忽略|Dismiss/i.test(el.textContent || ''));
        if (b) b.click();
      })()`);
      await sleep(250);

      wasmSummary = `OK (EPI_Main_A / Honour / ${expected.hero.name} | full=${workerCheck.full.elapsedMs}ms vs skipStory=${workerCheck.skip.elapsedMs}ms, story=${workerCheck.full.storyKb}KB)`;
    }

    const audits = [];
    const screenshots = [];
    const runAudit = async (label, snapName) => {
      await sleep(450);
      const res = await cdp.eval(`window.__UI_PERCEPTION_AUDIT__(${JSON.stringify(label)}, {
        navSelector: '.wb-nav-bar',
        headerSelector: '.header-card'
      })`);
      audits.push(res);
      if (snapName) {
        const out = path.join(GALLERY_DIR, snapName);
        await cdp.screenshot(out);
        screenshots.push(out);
      }
      return res;
    };

    const clickNavTab = async (idx) => {
      await cdp.eval(`(() => {
        const btns = document.querySelectorAll('.wb-nav-bar .wb-nav-item');
        if (!btns[${idx}]) throw new Error('Missing nav button ' + ${idx});
        btns[${idx}].click();
      })()`);
      await sleep(450);
    };

    const closeModals = async () => {
      await cdp.eval(`(() => {
        document.querySelectorAll('.n-modal .n-base-close').forEach(b => b.click());
      })()`);
      await sleep(400);
    };

    const mouseClickCenter = async (findExpr) => {
      const rect = await cdp.eval(`(() => {
        const el = (${findExpr});
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
      })()`);
      if (!rect || rect.w < 1 || rect.h < 1) throw new Error("Target element not visible for CDP click");
      await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: rect.x, y: rect.y });
      await cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x: rect.x, y: rect.y, button: "left", clickCount: 1 });
      await cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: rect.x, y: rect.y, button: "left", clickCount: 1 });
    };

    const switchLanguage = async (targetName) => {
      await mouseClickCenter(`document.querySelector('.wb-lang-btn')`);
      await sleep(350);
      await mouseClickCenter(`Array.from(document.querySelectorAll('.n-dropdown-option-body')).find(el => el.textContent && el.textContent.includes(${JSON.stringify(targetName)}))`);
      await sleep(450);
      const btnText = await cdp.eval(`document.querySelector('.wb-lang-btn')?.innerText || ''`);
      assert.ok(btnText.includes(targetName), `Language switch to "${targetName}" failed; button still says "${btnText}"`);
    };

    // Dismiss onboarding mode picker so initial views are unobstructed
    await cdp.eval(`(() => {
      const vetBtn = Array.from(document.querySelectorAll('.n-modal button')).find(b => /进入多周目|Full|Veteran/i.test(b.textContent || ''));
      if (vetBtn) vetBtn.click();
    })()`);
    await sleep(450);

    // 2. Desktop 1440x900 Dark ZH — ALL 9 tabs + All Quests + Mechanics modal + Poster Studio
    await clickNavTab(0);
    await runAudit("1440-dark-zh-overview", "01_desktop_1440_dark_zh_overview.png");
    await clickNavTab(1);
    await runAudit("1440-dark-zh-catalog", null);
    await clickNavTab(2);
    await runAudit("1440-dark-zh-worldmap", "02_desktop_1440_dark_zh_worldmap.png");
    await clickNavTab(3);
    // Switch to "全部任务" KPI card (5th box)
    await cdp.eval(`(() => {
      const boxes = document.querySelectorAll('.quest-kpi-box');
      if (boxes[4]) boxes[4].click();
    })()`);
    await sleep(450);
    const questCountText = await cdp.eval(`document.querySelectorAll('.quest-kpi-box')[4]?.innerText || ''`);
    assert.ok(questCountText.includes("158"), `All Quests card expected 158, got: ${questCountText}`);
    await runAudit("1440-dark-zh-quests-all", "03_desktop_1440_dark_zh_quests_all.png");

    await clickNavTab(4);
    await runAudit("1440-dark-zh-milestones", null);
    // Open Mechanics modal
    await cdp.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => /原版机制速查|Mechanics/.test(b.textContent || ''));
      if (!btn) throw new Error('Missing Mechanics button');
      btn.click();
    })()`);
    await runAudit("1440-dark-zh-modal-mechanics", "04_desktop_1440_dark_zh_modal_mechanics.png");
    await closeModals();

    await clickNavTab(5);
    await runAudit("1440-dark-zh-inventory", null);
    await clickNavTab(6);
    await cdp.eval(`document.querySelector('.bd-preset-chip')?.click()`);
    await sleep(450);
    await runAudit("1440-dark-zh-loadout", "05_desktop_1440_dark_zh_loadout.png");

    // Canvas Poster PNG Test (Party Dark ZH + Single Light EN)
    await cdp.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => /导出 4 人备忘图|Party Memo/.test(b.textContent || ''));
      if (!btn) throw new Error('Missing Export Party Memo button');
      btn.click();
    })()`);
    await sleep(750);
    await runAudit("1440-dark-zh-modal-poster", "06_desktop_1440_dark_zh_modal_poster.png");
    const partyPosterB64 = await cdp.eval(`(() => {
      const cvs = document.querySelector('.bd-onepager-modal canvas');
      if (!cvs || cvs.width < 400 || cvs.height < 400) throw new Error('Poster canvas invalid size');
      return cvs.toDataURL('image/png').split(',')[1];
    })()`);
    const partyPosterBuf = Buffer.from(partyPosterB64, "base64");
    assert.ok(partyPosterBuf.length > 20000, `Party poster PNG too small: ${partyPosterBuf.length}`);
    const partyPosterFile = path.join(GALLERY_DIR, "07_canvas_poster_party_dark_zh.png");
    fs.writeFileSync(partyPosterFile, partyPosterBuf);
    screenshots.push(partyPosterFile);
    await closeModals();

    await clickNavTab(7);
    await runAudit("1440-dark-zh-story", null);
    await clickNavTab(8);
    await runAudit("1440-dark-zh-achievements", null);

    // 3. Switch to Light Theme + English Locale on 1440x900
    await cdp.eval(`document.querySelector('.wb-theme-btn')?.click()`);
    await sleep(300);
    await switchLanguage("English");

    await clickNavTab(0);
    await runAudit("1440-light-en-overview", "08_desktop_1440_light_en_overview.png");
    await clickNavTab(6);
    // Open BD Guide Modal in Light EN and test Single Parchment Poster
    await cdp.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => /Leveling & Gear Guide|升级与配装攻略/.test(b.textContent || ''));
      if (!btn) throw new Error('Missing Build Guide button');
      btn.click();
    })()`);
    await runAudit("1440-light-en-modal-bdguide", "09_desktop_1440_light_en_modal_bdguide.png");
    // Click Export Single Poster inside BD Guide Modal
    await cdp.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('.n-modal button')).find(b => /Export Reference PNG|定制并导出单人海报/i.test(b.textContent || ''));
      if (!btn) throw new Error('Missing single poster export button inside BD Guide Modal');
      btn.click();
    })()`);
    await sleep(750);
    await cdp.eval(`(() => {
      const parchmentBtn = Array.from(document.querySelectorAll('.poster-theme-btn')).find(b => /Warm Paper|Parchment|素雅纸稿/i.test(b.textContent || ''));
      if (!parchmentBtn) throw new Error('Missing Warm Paper / Parchment poster theme button');
      parchmentBtn.click();
    })()`);
    await sleep(700);
    const singlePosterB64 = await cdp.eval(`(() => {
      const cvs = document.querySelector('.bd-onepager-modal canvas');
      if (!cvs || cvs.width < 400 || cvs.height < 400) throw new Error('Single poster canvas invalid');
      return cvs.toDataURL('image/png').split(',')[1];
    })()`);
    const singlePosterBuf = Buffer.from(singlePosterB64, "base64");
    assert.ok(singlePosterBuf.length > 20000, `Single poster PNG too small: ${singlePosterBuf.length}`);
    const singlePosterFile = path.join(GALLERY_DIR, "10_canvas_poster_single_light_en.png");
    fs.writeFileSync(singlePosterFile, singlePosterBuf);
    screenshots.push(singlePosterFile);
    await closeModals();

    // 4. Laptop / Split-Screen 1120x840 Dark ZH
    await cdp.eval(`document.querySelector('.wb-theme-btn')?.click()`);
    await sleep(250);
    await switchLanguage("简体中文");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1120,
      height: 840,
      deviceScaleFactor: 1,
      mobile: false
    });
    await clickNavTab(0);
    await runAudit("1120-dark-zh-overview", "11_laptop_1120_dark_zh_overview.png");
    await clickNavTab(6);
    await runAudit("1120-dark-zh-loadout", null);

    // 5. Mobile Portrait 390x844 (Light ZH + Dark EN, Fixed Bottom Tab Bar + Top Menu + More Sheet + WorldMap)
    await cdp.eval(`document.querySelector('.wb-theme-btn')?.click()`);
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await clickNavTab(0);
    const dockMetrics = await cdp.eval(`(() => {
      const bar = document.querySelector('.wb-nav-bar');
      const r = bar.getBoundingClientRect();
      const visBtns = Array.from(bar.querySelectorAll('.wb-nav-item')).filter(el => getComputedStyle(el).display !== 'none');
      return { bottom: r.bottom, height: r.height, visCount: visBtns.length, innerH: window.innerHeight };
    })()`);
    assert.ok(dockMetrics.bottom >= 842 && dockMetrics.height <= 64, `Mobile bottom dock invalid rect: ${JSON.stringify(dockMetrics)}`);
    assert.strictEqual(dockMetrics.visCount, 6, `Mobile bottom dock expected 6 visible slots (5 core + More), got ${dockMetrics.visCount}`);
    await runAudit("390-light-zh-overview", "12_mobile_390_light_zh_overview.png");

    // Toggle Dark Theme & English Language via mobile [...] header dropdown menu
    const clickMobileMenuItem = async (rxSource) => {
      await mouseClickCenter(`document.querySelector('.wb-header-utils button[aria-label*="更多工具"], .wb-header-utils button[aria-label*="Tools"]')`);
      await sleep(300);
      await mouseClickCenter(`Array.from(document.querySelectorAll('.n-dropdown-option-body')).find(el => new RegExp(${JSON.stringify(rxSource)}, 'i').test(el.textContent || ''))`);
      await sleep(400);
    };
    await clickMobileMenuItem("暗夜|Dark");
    await clickMobileMenuItem("English");
    await clickNavTab(3);
    await runAudit("390-dark-en-quests", "13_mobile_390_dark_en_quests.png");

    // Open Mobile "More" 2x2 Sheet and inspect WorldMap
    await cdp.eval(`document.querySelector('.wb-nav-more-btn')?.click()`);
    await runAudit("390-dark-en-more-sheet", "14_mobile_390_dark_en_more_sheet.png");
    await cdp.eval(`document.querySelectorAll('.wb-mobile-more-card')[3]?.click()`);
    await runAudit("390-dark-en-achievements", null);
    await clickNavTab(2);
    await runAudit("390-dark-en-worldmap", "15_mobile_390_dark_en_worldmap.png");

    // Check runtime exceptions & unexpected failed network requests
    const runtimeExceptions = cdp.events
      .filter((e) => e.method === "Runtime.exceptionThrown")
      .map((e) => e.params?.exceptionDetails?.text || "Runtime.exceptionThrown");
    assert.deepStrictEqual(runtimeExceptions, [], `Uncaught page JS exceptions: ${runtimeExceptions.join("; ")}`);

    const unexpectedHttpErrors = cdp.events
      .filter((e) => e.method === "Network.responseReceived" && e.params?.response?.status >= 400)
      .map((e) => `${e.params.response.status} ${e.params.response.url}`)
      .filter((u) => !/\/api\/|\/data\/snapshot\.js|\/favicon\.ico/i.test(u));
    assert.deepStrictEqual(unexpectedHttpErrors, [], `Unexpected HTTP 4xx/5xx responses: ${unexpectedHttpErrors.join("; ")}`);

    const highIssues = [];
    const medIssues = [];
    for (const a of audits) {
      for (const iss of a.issues) {
        if (iss.severity === "high") highIssues.push(`[${a.summary.screen}] ${iss.message}`);
        else medIssues.push(`[${a.summary.screen}] ${iss.message}`);
      }
    }

    console.log(`WASM Worker Check: ${wasmSummary}`);
    console.log(`Canvas Posters Exported: party=${partyPosterBuf.length}B, single=${singlePosterBuf.length}B`);
    console.log(`Audited Screens: ${audits.length}, High Issues: ${highIssues.length}, Medium Issues: ${medIssues.length}`);
    if (medIssues.length > 0) {
      console.log("Medium Issues:\n  - " + medIssues.join("\n  - "));
    }
    if (highIssues.length > 0) {
      console.log("High Issues:\n  - " + highIssues.join("\n  - "));
    }
    console.log("Saved Gallery:\n  " + screenshots.join("\n  "));

    assert.deepStrictEqual(highIssues, [], `High UI perception issues detected:\n${highIssues.join("\n")}`);
  } finally {
    if (cdp) {
      try { await Promise.race([cdp.send("Browser.close"), sleep(800)]); } catch {}
      cdp.close();
    }
    if (edge && edge.proc) {
      try {
        if (process.platform === "win32" && edge.proc.pid) {
          execFileSync("taskkill", ["/PID", String(edge.proc.pid), "/T", "/F"], { stdio: "ignore" });
        } else {
          edge.proc.kill("SIGKILL");
        }
      } catch {}
    }
    server.close();
    await sleep(150);
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
