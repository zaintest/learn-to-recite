// Second listener: HisnLabs Tajweed v2 (Apache-2.0, 23 MB). It knows how each ayah should sound, tajweed included, and
// we ask it the same kind of narrow question as letters.js: does the right sound or the common mistake fit better?
import { LOOKALIKE } from "./letters.js";
const N = 400, HOP = 160, BINS = 201, MELS = 80;
let cos, sin, win, fb;
function tables() {
  cos = new Float32Array(N); sin = new Float32Array(N); win = new Float32Array(N);
  for (let i = 0; i < N; i++) { cos[i] = Math.cos((2 * Math.PI * i) / N); sin[i] = Math.sin((2 * Math.PI * i) / N); win[i] = 0.5 - 0.5 * cos[i]; }
  // Slaney mel scale and normalisation, as Whisper uses
  const hz = (m) => (m < 15 ? (m * 200) / 3 : 1000 * Math.exp((Math.log(6.4) / 27) * (m - 15))), top = 15 + (Math.log(8) / Math.log(6.4)) * 27;
  const p = Array.from({ length: MELS + 2 }, (_, i) => hz((top * i) / (MELS + 1)));
  fb = Array.from({ length: MELS }, (_, m) => { const w = []; for (let k = 0; k < BINS; k++) { const f = k * 40, v = Math.min((f - p[m]) / (p[m + 1] - p[m]), (p[m + 2] - f) / (p[m + 2] - p[m + 1])); if (v > 0) w.push([k, (v * 2) / (p[m + 2] - p[m])]); } return w; });
}
export function logMel(a) {
  if (!fb) tables();
  const T = (Math.floor(a.length / HOP) >> 1) << 1, out = new Float32Array(MELS * T), x = new Float32Array(N), pw = new Float32Array(BINS), at = (i) => a[i < 0 ? -i : i >= a.length ? 2 * a.length - 2 - i : i];
  let max = -Infinity;
  for (let t = 0; t < T; t++) {
    for (let i = 0; i < N; i++) x[i] = at(t * HOP - N / 2 + i) * win[i];
    // real input: fold sample i with N - i, so half the work
    for (let k = 0; k < BINS; k++) { let r = x[0] + (k & 1 ? -x[N / 2] : x[N / 2]), s = 0; for (let i = 1, j = k; i < N / 2; i++, j = (j + k) % N) { r += (x[i] + x[N - i]) * cos[j]; s += (x[i] - x[N - i]) * sin[j]; } pw[k] = r * r + s * s; }
    for (let m = 0; m < MELS; m++) { let v = 0; for (const [k, w] of fb[m]) v += w * pw[k]; v = Math.log10(Math.max(v, 1e-10)); out[m * T + t] = v; if (v > max) max = v; }
  }
  for (let i = 0; i < out.length; i++) out[i] = (Math.max(out[i], max - 8) + 4) / 4;
  return { mel: out, T };
}
const LEAD = 6400;
// words: the ayah's words as she read them, [{ word, start10, end10 }], in order from word 1.
export function tajweedChecker({ run, ref }) {
  const id = new Map([...ref.symbols].map((c, i) => [c, i + 1]));
  return async function check(pcm, key, words) {
    const R = ref.ayahs[key], last = words.at(-1), none = { letters: new Map(), rules: [] };
    if (!R || !last || words[0].word < 1) return none;
    const whole = last.word * 2 >= R[1].length, [text, spans, units] = R, cut = whole ? text.length : spans[last.word * 2 - 1], open = words[0].word > 1 ? spans[words[0].word * 2 - 2] : 0, say = text.slice(open, cut);
    const from = Math.max(0, words[0].start10 * 160 - 3200), to = Math.min(pcm.length, last.end10 * 160 + 4800);
    if (!say || to - from > 16000 * 28 || to - from < 4000) return none;
    const a = new Float32Array(to - from + 2 * LEAD); a.set(pcm.subarray(from, to), LEAD);
    const { mel, T } = logMel(a), { data: lp, dims: [, F, V] } = await run(mel, T);
    const L = [...say].map((c) => id.get(c)), n = L.length, S = 2 * n + 1, NO = -Infinity;
    const add = (x, y) => { if (x < y) { const q = x; x = y; y = q; } return y === NO || x - y > 30 ? x : x + Math.log1p(Math.exp(y - x)); };
    const em = (t, l) => lp[t * V + l], lab = (s) => (s & 1 ? L[s >> 1] : 0);
    // Forward and backward sums over the right text, once. A changed spot then only needs its own few states.
    const A = new Float64Array(F * S).fill(NO), B = new Float64Array(F * S).fill(NO);
    A[0] = em(0, 0); A[1] = em(0, L[0]);
    for (let t = 1; t < F; t++) for (let s = 0, o = t * S, q = o - S; s < S; s++) { let v = A[q + s]; if (s) v = add(v, A[q + s - 1]); if (s & 1 && s > 1 && lab(s) !== lab(s - 2)) v = add(v, A[q + s - 2]); A[o + s] = v + em(t, lab(s)); }
    B[(F - 1) * S + S - 1] = em(F - 1, 0); B[(F - 1) * S + S - 2] = em(F - 1, L[n - 1]);
    for (let t = F - 2; t >= 0; t--) for (let s = 0, o = t * S, q = o + S; s < S; s++) { let v = B[q + s]; if (s + 1 < S) v = add(v, B[q + s + 1]); if (s & 1 && s + 2 < S && lab(s) !== lab(s + 2)) v = add(v, B[q + s + 2]); B[o + s] = v + em(t, lab(s)); }
    const base = -add(A[F * S - 1], A[F * S - 2]); if (!(base < 4.5 * n)) return none; // she read something else
    // Cost of the text with say[s, e) replaced by x.
    const swapped = (s, e, x) => {
      const X = [...x].map((c) => id.get(c)), K = 2 * X.length, next = e < n ? L[e] : -1; let p = new Float64Array(K).fill(NO), c = new Float64Array(K), sum = NO;
      const prev = s ? L[s - 1] : -1, lastLabel = X.length ? X[X.length - 1] : prev;
      for (let t = 0; t < F; t++) {
        const blank = t ? A[(t - 1) * S + 2 * s] : NO, label = t && s ? A[(t - 1) * S + 2 * s - 1] : NO; // just before the change, one frame ago
        if (next >= 0) { let v = K ? p[K - 1] : blank; if (lastLabel !== next) v = add(v, K ? p[K - 2] : label); if (!K && !s && !t) v = 0; if (v > NO) sum = add(sum, v + B[t * S + 2 * e + 1]); }
        for (let k = 0; k < K; k++) {
          let v = p[k];
          if (k & 1) v = add(v, p[k - 1]);
          else if (k) { v = add(v, p[k - 1]); if (X[k >> 1] !== X[(k >> 1) - 1]) v = add(v, p[k - 2]); }
          else { v = add(v, blank); if (X[0] !== prev) v = add(v, label); if (!t && !s) v = 0; }
          c[k] = v + em(t, k & 1 ? 0 : X[k >> 1]);
        }
        [p, c] = [c, p];
      }
      if (next < 0) sum = K ? add(p[K - 1], p[K - 2]) : add(A[(F - 1) * S + 2 * s], s ? A[(F - 1) * S + 2 * s - 1] : NO);
      return -sum;
    };
    const wordAt = (i) => { i += open; for (let k = 0; k * 2 < spans.length; k++) if (i >= spans[k * 2] && i < spans[k * 2 + 1]) return k + 1; return 0; };
    const score = (s, e, alts) => Math.max(...alts.map((x) => base - swapped(s, e, x)));
    const letters = new Map(), rules = [], nth = {};
    for (let i = 0; i < say.length; ) {
      let j = i + 1; while (say[j] === say[i]) j++;
      const c = say[i];
      if (c in LOOKALIKE && !(open && wordAt(i) === words[0].word)) { const w = wordAt(i), k = `${w}${c}`, n = (nth[k] = (nth[k] ?? -1) + 1); letters.set(`${k}${n}`, score(i, j, [...LOOKALIKE[c]].map((z) => z.repeat(j - i)))); }
      i = j;
    }
    // A pause between two words undoes the rules that join them, so those are not judged.
    const paused = new Set(words.filter((w, i) => words[i + 1] && words[i + 1].start10 - w.end10 > 30).map((w) => w.word));
    for (const [kind, s0, e0, w] of units) {
      const s = s0 - open, e = e0 - open;
      if (e0 > cut || (open && w <= words[0].word) || (!whole && w === last.word) || (paused.has(w) && e0 >= spans[w * 2 - 1] - 1)) continue;
      const c = say[s], v = score(s, e, kind === "g" ? [c, c + c, c + c + c] : kind === "i" ? ["ن", "نن", "ننن"] : [""]);
      rules.push({ word: w, errorClass: { g: "ghunna", i: "ikhfa", q: "qalqalah" }[kind], score: v });
    }
    return { letters, rules, ok: true };
  };
}
