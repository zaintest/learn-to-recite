// Letter check: for every letter with a well-known lookalike, ask the listening model which of the two explains the
// sound better. The right words are already known, so this is a much easier question than "what was said?", and it
// catches swaps that the open question smooths over. Runs on the same model files; nothing extra to download.
export const LOOKALIKE = { "ص": "س", "س": "ص", "ض": "دظ", "د": "ض", "ط": "ت", "ت": "ط", "ح": "هخ", "ه": "ح", "ع": "ء", "ء": "ع", "ذ": "زد", "ز": "ذ", "ث": "ست", "ظ": "ذز", "خ": "حغ", "ق": "ك", "ك": "ق", "ش": "س" };
// Nats by which the lookalike must win. Set on spliced Al-Husary recordings; see README.md for the scores.
export const SURE = 2, MAYBE = -1;
export function letterChecker({ engine, model, index }) {
  const { PosteriorFrames, ctcNll, alignWordsCtc40ms, backfillPrefixWordsCtc, createV6StreamListener, mergeV6Chunks, confusionClass } = engine;
  const M = model.manifest, V = M.vocabSize, id = new Map([...M.tokens].map((c, i) => [c, i + 1]));
  const forms = (wi) => { const w = index.words[wi], b = index.phonemes.slice(w.start, w.end); return [...new Set([b, ...(index.wordForms?.[wi] ?? []), ...(index.waqfForms?.[wi] ?? []), index.waslForms?.[wi], ...[index.isolatedWordForms?.[wi]].flat()].filter(Boolean))]; };
  async function sound(cmvn, from, to) {
    to = Math.max(from + 4, to);
    const c = cmvn.sliceWithSilenceTrim(Math.max(0, from - 16), to + 16, from, to, undefined, 0, 16, 600, 30, Infinity);
    if (!c || c.exceededMaxFrames) return null;
    const f = new Float32Array(c.frames * 83);
    for (let t = 0; t < c.frames; t++) { f.set(c.data.subarray(t * 82, t * 82 + 82), t * 83); f[t * 83 + 82] = t >= c.relLo && t < c.relHi ? 1 : 0; }
    const r = await model.verifier.backend.run({ feats_83: { type: "float32", data: f, dims: [1, c.frames, 83] }, lengths_10ms: { type: "int64", data: BigInt64Array.from([BigInt(c.frames)]), dims: [1] } });
    const lp = r.verifier_phonemes.data, T = Number(r.lengths_20ms?.data?.[0] ?? r.verifier_phonemes.dims[1]);
    return (s) => ctcNll((t) => lp.subarray(t * V, (t + 1) * V), [...s].map((x) => id.get(x)), 0, T);
  }
  // pcm: 16 kHz. wis: word indices she was meant to read and did read, in order. Returns { found: [{ wi, nth, expected, heard, score }], spans: [{ wi, start10, end10 }] }.
  return async function check(pcm, wis, from) {
    const listener = createV6StreamListener(M, model.backend, { topK: V }), chunks = [];
    for (let i = 0; i < pcm.length; i += 4800) chunks.push(...(await listener.pushAudio(pcm.subarray(i, i + 4800), 16000)));
    chunks.push(...(await listener.end()));
    const { posteriors } = mergeV6Chunks(chunks, M.inventory).evidence;
    if (!posteriors) return { found: [], spans: [] };
    const pf = new PosteriorFrames(V); pf.append(posteriors);
    // The words before the first one she was tracked on: keep as many as the sound supports.
    if (wis[0] > from) wis = backfillPrefixWordsCtc(pf, index, wis, pf.startFrame, pf.endFrame, { maxBackfill: 10, minWi: from, tokenToId: id });
    const spans = alignWordsCtc40ms(pf, index, wis, pf.startFrame, pf.endFrame, { shift10ms: -8, tokenToId: id }) ?? [], out = [];
    for (const { wi, start10, end10 } of spans) {
      const nll = await sound(listener.cmvn, start10, end10); if (!nll) continue;
      const F = forms(wi), base = Math.min(...F.map(nll)), seen = {};
      if (!Number.isFinite(base)) continue;
      for (let i = 0; i < F[0].length; i++) {
        const c = F[0][i]; if (!(c in LOOKALIKE)) continue;
        const nth = (seen[c] = (seen[c] ?? -1) + 1); if (F[0][i - 1] === c) continue; // a doubled letter is one sound
        let best = Infinity, heard;
        for (const z of LOOKALIKE[c]) for (const f of F) {
          let j = -1; for (let q = 0; q <= nth; q++) { j = f.indexOf(c, j + 1); if (j < 0) break; }
          if (j < 0) continue;
          let e = j + 1; while (f[e] === c) e++;
          const v = nll(f.slice(0, j) + z.repeat(e - j) + f.slice(e)); if (v < best) { best = v; heard = z; }
        }
        if (heard) out.push({ wi, nth, expected: c, heard, score: base - best, errorClass: confusionClass(c, heard) ?? "consonant_other" });
      }
    }
    return { found: out, spans };
  };
}
