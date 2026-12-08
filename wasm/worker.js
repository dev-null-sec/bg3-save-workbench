// Dedicated Web Worker for pure-client BG3 .lsv save parsing (Mac / Linux / Steam Deck / Web)
let initPromise = null;

async function ensureReady(ver) {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const q = ver ? `?v=${encodeURIComponent(ver)}` : "";
    self.postMessage({ type: "progress", phase: "init_runtime" });

    const { dotnet } = await import("./_framework/dotnet.js");
    const fetchJson = async (rel) => {
      const u = new URL(rel + q, import.meta.url).href;
      const r = await fetch(u);
      if (!r.ok) throw new Error(`HTTP ${r.status} fetching ${rel}`);
      return await r.text();
    };

    const [runtime, dictText, guideText, storyText] = await Promise.all([
      dotnet.create(),
      fetchJson("../data/game_dict.json"),
      fetchJson("../data/guide_checklist.json"),
      fetchJson("../data/story_romance.json")
    ]);

    self.postMessage({ type: "progress", phase: "init_dict" });
    const config = runtime.getConfig();
    const exports = await runtime.getAssemblyExports(config.mainAssemblyName);
    const initResRaw = exports.SaveWasmBridge.InitRefData(dictText, guideText, storyText);
    const initRes = JSON.parse(initResRaw);
    if (!initRes || !initRes.ok) {
      throw new Error((initRes && initRes.error) || "WASM InitRefData failed");
    }
    return exports;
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
      self.postMessage({ type: "progress", id, phase: "parsing" });
      const buf = msg.bytes instanceof Uint8Array ? msg.bytes : new Uint8Array(msg.buffer);
      const raw = exports.SaveWasmBridge.ParseLsvBytes(buf, msg.fileName || "save.lsv", Number(msg.lastModifiedMs || 0));
      const res = JSON.parse(raw);
      self.postMessage({ type: "result", id, ...res });
    }
  } catch (err) {
    self.postMessage({
      type: "result",
      id,
      ok: false,
      error: (err && err.message) ? err.message : String(err),
      detail: (err && err.stack) ? err.stack : ""
    });
  }
});
