// Dedicated Web Worker for pure-client BG3 .lsv save parsing (Mac / Linux / Steam Deck / Web)
let initPromise = null;
let initVer = null;
let dotnetRuntime = null;
let activeParseId = null;
let activeParseLsvKb = 0;
let activeParseSkipStory = false;

globalThis.__bg3ReportStage = (stage, globalsKb, storyKb) => {
  try {
    self.postMessage({
      type: "progress",
      id: activeParseId,
      phase: "parsing",
      subPhase: String(stage || ""),
      lsvKb: activeParseLsvKb,
      globalsKb: Number(globalsKb || 0),
      storyKb: Number(storyKb || 0),
      skipStory: activeParseSkipStory
    });
  } catch {}
};

async function ensureReady(ver) {
  const targetVer = String(ver || "");
  if (initPromise && initVer === targetVer) return initPromise;
  initVer = targetVer;
  initPromise = (async () => {
    const q = ver ? `?v=${encodeURIComponent(ver)}` : "";
    let totalFiles = 72;
    let bootCount = 69;
    try {
      const bootUrl = new URL("./_framework/blazor.boot.json" + q, import.meta.url).href;
      const bootRes = await fetch(bootUrl);
      if (bootRes.ok) {
        const boot = await bootRes.json();
        const resObj = (boot && boot.resources) || {};
        bootCount =
          Object.keys(resObj.jsModuleNative || {}).length +
          Object.keys(resObj.jsModuleRuntime || {}).length +
          Object.keys(resObj.wasmNative || {}).length +
          Object.keys(resObj.assembly || {}).length;
        if (bootCount > 0) totalFiles = bootCount + 3;
      }
    } catch {}

    let loadedFiles = 0;
    let loadedBytes = 0;
    const seenUrls = new Set();
    self.postMessage({ type: "progress", phase: "init_runtime", loadedFiles, totalFiles, loadedBytes });

    const origFetch = self.fetch.bind(self);
    self.fetch = async (input, init) => {
      const resp = await origFetch(input, init);
      try {
        const urlStr = typeof input === "string" ? input : (input && input.url ? input.url : "");
        const cleanUrl = urlStr.split("?")[0];
        if (resp && resp.ok && cleanUrl && !seenUrls.has(cleanUrl) && /(\/_framework\/|\/data\/.+\.json$)/i.test(cleanUrl)) {
          seenUrls.add(cleanUrl);
          loadedFiles = Math.min(totalFiles, loadedFiles + 1);
          const lenHdr = Number(resp.headers && resp.headers.get ? (resp.headers.get("content-length") || 0) : 0);
          if (lenHdr > 0) loadedBytes += lenHdr;
          self.postMessage({
            type: "progress",
            phase: /\/data\/.+\.json$/i.test(cleanUrl) ? "init_dict" : "init_runtime",
            loadedFiles,
            totalFiles,
            loadedBytes
          });
        }
      } catch {}
      return resp;
    };

    try {
      const { dotnet } = await import("./_framework/dotnet.js" + q);
      const fetchJson = async (rel) => {
        const u = new URL(rel + q, import.meta.url).href;
        const r = await self.fetch(u);
        if (!r.ok) throw new Error(`HTTP ${r.status} fetching ${rel}`);
        return await r.text();
      };

      const [dictText, guideText, storyText] = await Promise.all([
        fetchJson("../data/game_dict.json"),
        fetchJson("../data/guide_checklist.json"),
        fetchJson("../data/story_romance.json")
      ]);
      const runtime = dotnetRuntime || (dotnetRuntime = await dotnet.create());

      self.postMessage({ type: "progress", phase: "init_dict", loadedFiles: totalFiles, totalFiles, loadedBytes });
      const config = runtime.getConfig();
      const exports = await runtime.getAssemblyExports(config.mainAssemblyName);
      const initResRaw = exports.SaveWasmBridge.InitRefData(dictText, guideText, storyText);
      const initRes = JSON.parse(initResRaw);
      if (!initRes || !initRes.ok) {
        throw new Error((initRes && initRes.error) || "WASM InitRefData failed");
      }
      return exports;
    } finally {
      self.fetch = origFetch;
    }
  })();

  try {
    return await initPromise;
  } catch (err) {
    initPromise = null;
    throw err;
  }
}

self.addEventListener("message", async (e) => {
  const msg = e.data || {};
  const id = msg.id;
  try {
    if (msg.type === "warmup") {
      await ensureReady(msg.ver || "");
      self.postMessage({ type: "ready", id });
      return;
    }
    if (msg.type === "parse") {
      const exports = await ensureReady(msg.ver || "");
      if (!(msg.bytes instanceof Uint8Array) && !(msg.buffer instanceof ArrayBuffer)) {
        throw new Error("Missing or detached save buffer");
      }
      const buf = msg.bytes instanceof Uint8Array ? msg.bytes : new Uint8Array(msg.buffer);
      if (buf.byteLength === 0) {
        throw new Error("Empty or detached save file buffer");
      }
      const skipStory = !!msg.skipStory;
      activeParseId = id;
      activeParseLsvKb = Math.max(1, Math.round(buf.byteLength / 1024));
      activeParseSkipStory = skipStory;
      self.postMessage({
        type: "progress",
        id,
        phase: "parsing",
        subPhase: "unpack",
        lsvKb: activeParseLsvKb,
        globalsKb: 0,
        storyKb: 0,
        skipStory
      });
      try {
        const bridge = exports.SaveWasmBridge;
        const raw = typeof bridge.ParseLsvBytesWithOptions === "function"
          ? bridge.ParseLsvBytesWithOptions(buf, msg.fileName || "save.lsv", Number(msg.lastModifiedMs || 0), skipStory)
          : bridge.ParseLsvBytes(buf, msg.fileName || "save.lsv", Number(msg.lastModifiedMs || 0));
        const res = JSON.parse(raw);
        self.postMessage({ type: "result", id, ...res });
      } finally {
        activeParseId = null;
        activeParseLsvKb = 0;
        activeParseSkipStory = false;
      }
    }
  } catch (err) {
    self.postMessage({
      type: msg.type === "warmup" ? "warmup_error" : "result",
      id,
      ok: false,
      error: (err && err.message) ? err.message : String(err),
      detail: (err && err.name) ? err.name : ""
    });
  }
});
