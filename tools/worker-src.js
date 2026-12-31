// Recitation checker, runs in a Web Worker. Nothing here sends audio anywhere: the only requests are for this site's own engine/ files.
import * as ort from "onnxruntime-web/all";
import { loadWebModel, createTilawa } from "./node_modules/@tilawa/core/dist/web.js";
import { holding, tierKey, verifierKey } from "./node_modules/@tilawa/core/dist/tilawa.js";
import { MODEL_REGISTRY } from "./node_modules/@tilawa/core/dist/index.js";
import { ctcNll, confusionClass, loadReferenceIndex } from "./node_modules/@tilawa/core/dist/engine/index.js";
import { PosteriorFrames } from "./node_modules/@tilawa/core/dist/engine/ctc.js";
import { alignWordsCtc40ms, backfillPrefixWordsCtc } from "./node_modules/@tilawa/core/dist/engine/v6-word-align.js";
import { createV6StreamListener } from "./node_modules/@tilawa/core/dist/runtime/v6-listener.js";
import { mergeV6Chunks } from "./node_modules/@tilawa/core/dist/runtime/v6-session.js";
import { letterChecker, SURE, MAYBE } from "./letters.js";
import { tajweedChecker } from "./tajweed.js";
const base = new URL("./", self.location.href);
const SIZE = { "model.bin": 25730001, "verifier.bin": 13692713, "runtime.wasm": 14239897, "reference.json": 2274422, "tajweed.bin": 23173931, "tajweed-ref.json": 2124446 };
let got = 0, ready, index, letters, tajweedRef;
const total = Object.values(SIZE).reduce((a, b) => a + b);
// Kept in the browser's cache so the big download happens once.
const CACHE = "recite-engine-1";
async function file(name, quiet) {
  const url = new URL(name, base).href;
  const kept = await self.caches?.open(CACHE).then((c) => c.match(url)).catch(() => null);
  const r = kept ?? (await fetch(url));
  if (!r.ok) throw new Error(`${name}: ${r.status}`);
  // One buffer of the known size, filled as it arrives, to keep memory low on an iPad.
  const b = new Uint8Array(SIZE[name]), rd = r.body.getReader();
  let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; if (n + value.length > b.length) { n = -1; break; } b.set(value, n); n += value.length; if (quiet) continue; got += value.length; postMessage({ type: "load", f: Math.min(1, got / total) }); }
  if (n !== SIZE[name]) { await self.caches?.open(CACHE).then((c) => c.delete(url)).catch(() => {}); throw new Error(`${name}: incomplete`); }
  if (!kept) await self.caches?.open(CACHE).then((c) => c.put(url, new Response(b))).catch(() => {});
  return b;
}
async function boot() {
  got = 0;
  let m = await file("model.bin"), v = await file("verifier.bin"), w = await file("runtime.wasm");
  ort.env.wasm.wasmBinary = w.buffer;
  ort.env.wasm.numThreads = 1;
  const tier = MODEL_REGISTRY.tiers[0];
  let hold = holding({ [tierKey(tier)]: m, [verifierKey(MODEL_REGISTRY.verifier)]: v });
  const model = await loadWebModel({ storage: hold });
  hold = null;
  m = v = w = ort.env.wasm.wasmBinary = null;
  const reference = JSON.parse(new TextDecoder().decode(await file("reference.json")));
  index = loadReferenceIndex(reference);
  letters = letterChecker({ engine: { PosteriorFrames, ctcNll, alignWordsCtc40ms, backfillPrefixWordsCtc, createV6StreamListener, mergeV6Chunks, confusionClass }, model, index });
  // The second listener is a bonus: if it can't load, the checks above still work.
  try {
    await file("tajweed.bin"); // download now, but only hold it in memory while it is listening
    tajweedRef = JSON.parse(new TextDecoder().decode(await file("tajweed-ref.json")));
  } catch (e) { console.warn("second listener unavailable", e); tajweedRef = null; }
  return createTilawa({ model, reference, telemetry: false });
}
// The second listener takes turns with the others: opened for one check, then let go.
async function withTajweed(use) {
  let bytes = await file("tajweed.bin", true);
  const net = await ort.InferenceSession.create(bytes, { executionProviders: ["wasm"], enableCpuMemArena: false }); bytes = null;
  try { return await use(tajweedChecker({ ref: tajweedRef, run: async (mel, T) => (await net.run({ mel: new ort.Tensor("float32", mel, [1, 80, T]), riwaya: new ort.Tensor("int64", BigInt64Array.of(0n), [1]) })).logprobs })); }
  finally { await net.release(); }
}
const load = () => (ready ??= boot().catch((e) => { ready = null; throw e; }));
self.onmessage = async ({ data }) => {
  try {
    const t = await load();
    if (data.type === "warm") return postMessage({ type: "ready" });
    const s = t.startMemorization(data.passage, { pronunciation: true });
    const events = [];
    s.subscribe((e) => events.push(e));
    const pcm = data.pcm, step = 4800;
    for (let i = 0; i < pcm.length; i += step) { await s.pushAudio(pcm.subarray(i, i + step), 16000); postMessage({ type: "progress", id: data.id, f: i / pcm.length }); }
    await s.end();
    const mistakes = s.mistakes(), unsure = new Map();
    // pos: the furthest word heard inside the asked ayahs, or anywhere if none were. At the end the checker may already point at the next ayah.
    let pos = null, inside = null, first = null, past = false;
    const key = (w) => w.surah * 1e6 + w.ayah * 1e3 + w.word, { surah: S, fromAyah: A, toAyah: Z } = data.passage;
    for (const e of events) {
      if (e.type === "checker") { if (e.state === "uncertain") unsure.set(e.id, e); else unsure.delete(e.id); }
      if (e.type === "position" && e.state === "locked" && e.observed[0]) {
        const w = e.observed[0].word;
        if (w.surah === S && w.ayah >= A && w.ayah <= Z) { first ??= { ...w }; if (!inside || key(w) > key(inside)) inside = { ...w }; }
        else if ((w.surah === S && w.ayah === Z + 1) || (w.surah === S + 1 && w.ayah === 1)) past = true;
        if (!pos || key(w) > key(pos)) pos = { ...w };
      }
    }
    if (inside) pos = past ? { surah: S, ayah: Z, word: 999 } : inside;
    // Second listen, letter by letter, to the words that were read. Its verdict replaces the first pass's unsure notes on
    // letters. If it fails, the first pass still stands.
    let doubts = [...unsure.values()];
    if (inside) try {
      const name = (l) => `${l.surah}:${l.ayah}:${l.word}`, isWord = /word|skipped/, wrong = new Set(mistakes.filter((e) => isWord.test(e.errorClass)).map((e) => name(e.location)));
      // She may start part-way in. The checker needs a few words to find its place, so letters.js looks back from there.
      const start = key(first), from = index.words.findIndex((w) => w.surah === S && w.ayah === A);
      const wis = index.words.flatMap((w, i) => (w.surah === S && w.ayah >= A && w.ayah <= Z && key(w) <= key(pos) && key(w) >= start && !wrong.has(name(w)) ? [i] : []));
      const { found, spans } = await letters(pcm, wis, from), second = new Map();
      if (tajweedRef) try {
        await withTajweed(async (tajweed) => {
          for (let a = A; a <= Z; a++) {
            const said = spans.filter((x) => index.words[x.wi].ayah === a).map((x) => ({ word: index.words[x.wi].word, start10: x.start10, end10: x.end10 }));
            if (said.length) { const r = await tajweed(pcm, `${S}:${a}`, said); if (r.ok) second.set(a, r); }
          }
        });
      } catch (e) { console.warn("second listener failed", e); }
      const checked = (e) => second.has(e.location.ayah);
      // On learner recordings the second listener hears the bounce far better than the first pass, so its word stands.
      for (let i = mistakes.length; i--; ) if (mistakes[i].errorClass === "qalqalah" && checked(mistakes[i])) mistakes.splice(i, 1);
      doubts = doubts.filter((e) => !/^consonant_/.test(e.errorClass) && !(e.errorClass === "qalqalah" && checked(e)));
      for (const l of found) {
        const { surah, ayah, word } = index.words[l.wi], e = { ...l, location: { surah, ayah, word } }, b = second.get(ayah)?.letters.get(`${word}${l.expected}${l.nth}`);
        if (tajweedRef ? b > 2 && l.score > -2 : l.score > SURE) mistakes.unshift(e); // both listeners agree
        else if (l.score > (b === undefined && !tajweedRef ? MAYBE : SURE) || b > 5) doubts.push(e); // only one is convinced
      }
      for (const [ayah, r] of second) for (const x of r.rules) if (x.score > 2 && !mistakes.some((m) => m.errorClass === x.errorClass && m.location.ayah === ayah && m.location.word === x.word) && !wrong.has(`${S}:${ayah}:${x.word}`)) mistakes.push({ errorClass: x.errorClass, location: { surah: S, ayah, word: x.word } });
    } catch (e) { console.warn("letter check failed", e); }
    postMessage({ type: "result", id: data.id, mistakes, unsure: doubts, last: pos });
    s.dispose();
  } catch (e) { postMessage({ type: "error", id: data.id, message: String(e?.message ?? e) }); }
};
