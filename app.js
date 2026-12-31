{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $("#view");
let Q, INDEX, leave = () => {};

// ---- accounts and saved progress. Progress is locked with a key made from the password and stays in this browser.
const USERS = "recite.users", SESSION = "recite.session", EMPTY = () => ({ done: {}, again: {}, log: [] });
let P = EMPTY(), me = null, guest = false, saving = Promise.resolve();
const store = (k, v, where = localStorage) => { try { if (v === undefined) return JSON.parse(where.getItem(k)); v === null ? where.removeItem(k) : where.setItem(k, JSON.stringify(v)); return true; } catch { return v === undefined ? null : false; } };
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), un64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function derive(password, salt) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: un64(salt), iterations: 600000 }, base, 256));
}
const mark = async raw => b64(await crypto.subtle.digest("SHA-256", new Uint8Array([...raw, 1])));
const aes = raw => crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
async function lock(raw, data) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), data: b64(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aes(raw), new TextEncoder().encode(JSON.stringify(data)))) }; }
async function open_(raw, rec) { return rec.data ? { ...EMPTY(), ...JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: un64(rec.iv) }, await aes(raw), un64(rec.data)))) } : EMPTY(); }
const record = name => (store(USERS) || {})[name] || (Object.hasOwn(ACCOUNTS, name) ? ACCOUNTS[name] : null);
function save() {
  if (!me) return Promise.resolve(false);
  const who = me, snap = JSON.parse(JSON.stringify(P));
  return saving = saving.catch(() => {}).then(async () => { const rec = { salt: who.salt, check: who.check, ...await lock(who.raw, snap) }; if (me !== who && who.gone) return false; const ok = store(USERS, { ...(store(USERS) || {}), [who.name]: rec }); $("#nosave").hidden = ok; return ok; });
}
async function enter(name, raw, rec, keep) {
  P = await open_(raw, rec); me = { name, raw, salt: rec.salt, check: rec.check }; guest = false;
  const s = { name, key: b64(raw) }; store(SESSION, s, sessionStorage); store(SESSION, keep ? s : null);
  navigator.storage?.persist?.().catch(() => {});
}
async function resume() {
  const s = store(SESSION, undefined, sessionStorage) || store(SESSION); if (!s) return;
  const rec = record(s.name); if (!rec) return;
  try { const raw = un64(s.key); if (await mark(raw) === rec.check) await enter(s.name, raw, rec, !!store(SESSION)); } catch (e) { console.error(e); }
}
async function signOut() { await saving.catch(() => {}); me = null; guest = false; P = EMPTY(); store(SESSION, null, sessionStorage); store(SESSION, null); location.hash = "#home"; route(); }
const ipad = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const installed = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
const tip = () => ipad && !installed ? `<div class="tip"><h3>First, put this on the Home Screen</h3><p>Safari can clear saved progress after seven days without a visit. The Home Screen version is protected from that. Tap Share, then Add to Home Screen. Open it from the new icon and sign in there.</p></div>` : "";
function signIn() {
  view.innerHTML = `<section class="band enter"><h1>Sign in</h1>${tip()}<form id="in"><label for="user">Username</label><input id="user" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required>
<label for="pass">Password</label><input id="pass" type="password" autocomplete="current-password" required>
<label class="tick"><input id="keep" type="checkbox"> Keep me signed in on this device</label><p id="bad" role="alert"></p><div class="row"><button class="go">Sign in</button><button type="button" id="look">Look around without signing in</button></div></form></section>`;
  $("#look").onclick = () => { guest = true; route(); };
  $("#in").onsubmit = async e => {
    e.preventDefault(); const b = $("#in .go"), name = $("#user").value.trim().toLowerCase(), rec = record(name); b.disabled = true; $("#bad").textContent = "";
    try {
      const raw = await derive($("#pass").value, rec ? rec.salt : b64(new Uint8Array(16)));
      if (!rec || await mark(raw) !== rec.check) { $("#bad").textContent = "That username and password don't match."; b.disabled = false; $("#pass").select(); return; }
      await enter(name, raw, rec, $("#keep").checked); route();
    } catch (x) { console.error(x); $("#bad").textContent = "Sign in didn't work in this browser. Update the iPad, or open the page in Safari."; b.disabled = false; }
  };
}
function account() {
  if (!me) { guest = false; return signIn(); }
  view.innerHTML = `<section class="band enter"><h1>Account</h1><p>Signed in as <b id="who"></b>. ${Object.keys(P.done).length} of ${LESSONS.length} lessons done.</p><div class="row"><button id="out1">Sign out</button></div></section>
<section class="band rose enter"><h2>Keep a copy of the progress</h2><p>Progress lives on this device only. Save a copy now and then, and use it to carry on after a new iPad or a cleared browser.</p><div class="row"><button class="go" id="copy">Save a copy</button></div><p id="copied" role="status">${P.copy ? "Last copy: " + new Date(P.copy).toLocaleDateString() : "No copy saved yet."}</p>
<form id="back"><h3>Bring a copy back</h3><label for="cfile">The saved file</label><input id="cfile" type="file" accept=".json,application/json" required><label for="cpass">Password when it was saved</label><input id="cpass" type="password" autocomplete="off" required><div class="row"><button>Bring it back</button></div><p id="cmsg" role="status"></p></form></section>
<section class="band enter"><form id="chg"><h2>Change the password</h2><input hidden autocomplete="username" id="cu"><label for="old">Password now</label><input id="old" type="password" autocomplete="current-password" required><label for="new1">New password, 8 characters or more</label><input id="new1" type="password" minlength="8" autocomplete="new-password" required><div class="row"><button>Change it</button></div><p id="pmsg" role="status"></p></form><p class="note">A forgotten password can't be recovered, so write the new one down.</p></section>`;
  $("#who").textContent = me.name; $("#cu").value = me.name; $("#out1").onclick = signOut;
  $("#copy").onclick = async () => {
    const f = new File([JSON.stringify({ app: "learn-to-recite", name: me.name, ...(store(USERS) || {})[me.name] || { salt: me.salt, check: me.check, ...await lock(me.raw, P) } })], `learn-to-recite-${me.name}.json`, { type: "application/json" });
    try {
      if (ipad && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] });
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
      P.copy = Date.now(); save(); $("#copied").textContent = "Copy handed over. Keep it in Files or send it to yourself.";
    } catch (e) { $("#copied").textContent = e.name === "AbortError" ? "No copy was saved." : "The copy couldn't be saved here."; }
  };
  $("#back").onsubmit = async e => {
    e.preventDefault(); const m = $("#cmsg"); m.textContent = "Opening the copy";
    try {
      const c = JSON.parse(await $("#cfile").files[0].text()), raw = await derive($("#cpass").value, c.salt); if (await mark(raw) !== c.check) { m.textContent = "That password doesn't open this copy."; return; }
      const o = await open_(raw, c), seen = new Set(P.log.map(x => x.t));
      P.done = { ...o.done, ...P.done }; P.again = { ...o.again, ...P.again }; P.log = [...o.log.filter(x => !seen.has(x.t)), ...P.log].sort((a, b) => a.t - b.t).slice(-200); await save(); m.textContent = `Done. ${Object.keys(P.done).length} lessons are marked as finished.`;
    } catch (x) { console.error(x); m.textContent = "This file isn't a saved copy from here."; }
  };
  $("#chg").onsubmit = async e => {
    e.preventDefault(); const m = $("#pmsg"); m.textContent = "";
    if (await mark(await derive($("#old").value, me.salt)) !== me.check) { m.textContent = "The password now isn't right."; return; }
    const salt = b64(crypto.getRandomValues(new Uint8Array(16))), raw = await derive($("#new1").value, salt), keep = !!store(SESSION);
    me = { name: me.name, raw, salt, check: await mark(raw) }; const ok = await save(); const s = { name: me.name, key: b64(raw) }; store(SESSION, s, sessionStorage); if (keep) store(SESSION, s);
    $("#old").value = $("#new1").value = ""; m.textContent = ok ? "Password changed on this device." : "It couldn't be saved on this device.";
  };
}

// ---- Qur'an lookups
// Al-Husary's recording of the other surahs, fetched only when asked for. Pinned to one version.
const FAR = "https://raw.githubusercontent.com/QuranHub/quran-audio-hafs-husary/b63e1474164a1015ca4a5731f14347229354117e/verses/";
const pad = n => String(n).padStart(3, "0");
const more = new Map(); // surahs opened on the Recite page; the short ones with rule markings are in Q
const surah = n => Q.surahs.find(s => s.n === n) || more.get(n);
async function openSurah(n) {
  if (!surah(n)) { const r = await fetch(`quran/${pad(n)}.json`); if (!r.ok) throw new Error(r.status); more.set(n, { n, name: INDEX[n - 1][1], ay: (await r.json()).map(a => a.map(([t, s, e]) => ({ t, s, e, r: [] }))) }); }
  return surah(n);
}
const at = ref => { const [s, a, w] = ref.split(":").map(Number), ay = surah(s).ay[a - 1]; return { s, a, w, word: ay[w - 1], next: ay[w] }; };
const NOJOIN = /[ءاأإآٱدذرزوؤة]/, MARK = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u08d0-\u08ff]/;
const ONE = ["izhar", "ikhfa", "iqlab", "idgham", "idghamplain", "meemhide", "meemjoin", "meemclear"];
// Loose letters inside an English sentence, kept together and in order.
const mix = t => t.replace(/[\u0600-\u06ff][\u0600-\u06ff\u060c ]*[\u0600-\u06ff]|[\u0600-\u06ff]/g, m => `<span class="ar one in">${m}</span>`);
// Colour part of a word without breaking the joined letters: a zero-width joiner goes on both sides of each cut that joins.
function colour(word, cats) {
  const c = [...word.t], on = c.map(() => false);
  for (const [s, e, k] of word.r) if (cats.includes(k)) {
    let from = s; while (from > 0 && MARK.test(c[from])) from--; // a tanween sits on its letter: colour the letter too
    let to = e; if (ONE.includes(k)) { to = from + 1; while (to < c.length && MARK.test(c[to])) to++; }
    for (let i = from; i < to; i++) on[i] = true;
  }
  for (let i = 1; i < c.length; i++) if (MARK.test(c[i])) on[i] = on[i - 1];
  let out = "", i = 0;
  while (i < c.length) {
    let j = i; while (j < c.length && on[j] === on[i]) j++;
    let part = c.slice(i, j).join("");
    const joins = k => { let b = k - 1; while (b > 0 && MARK.test(c[b])) b--; return k > 0 && k < c.length && !NOJOIN.test(c[b]) && c[k] !== "ء"; };
    if (joins(i)) part = "\u200d" + part;
    if (joins(j)) part += "\u200d";
    out += on[i] ? `<span class="hl">${part}</span>` : part; i = j;
  }
  return out;
}
const CROSS = ["idgham", "idghamplain", "meemhide", "meemjoin", "ikhfa", "izhar", "iqlab", "long"];
// Some rules only happen because of the next word, so show and play both.
const needsNext = (x, cats) => !!x.next && x.word.r.some(([, e, k]) => cats.includes(k) && CROSS.includes(k) && e >= [...x.word.t].length - 1);
const speaker = '<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M2 8v6h4l5 4V4L6 8z" fill="currentColor"/><path d="M14 7c2 2 2 6 0 8M17 4c4 4 4 10 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function wordBtn(ref, cats = []) {
  const x = at(ref), two = needsNext(x, cats);
  return `<button class="word" data-play="${ref}" data-two="${two ? 1 : ""}" aria-label="Hear this word">${speaker}<span class="ar">${colour(x.word, cats)}${two ? " " + x.next.t : ""}</span></button>`;
}

// ---- sound: Al-Husary's recording of an ayah, or one word cut from it
const au = new Audio();
let auEnd = Infinity, onTick = null, onDone = null, raf = 0;
function stopSound() { cancelAnimationFrame(raf); au.pause(); $$(".on").forEach(e => e.classList.remove("on")); const d = onDone; onDone = onTick = null; d?.(false); }
function tick() { const t = au.currentTime * 1000; onTick?.(t); if (t >= auEnd || au.ended) { const d = onDone; onDone = null; au.pause(); $$(".on").forEach(e => e.classList.remove("on")); d?.(true); return; } raf = requestAnimationFrame(tick); }
const clips = new Map();
// Whole files are fetched first, so jumping to a word works on any host.
const clip = src => { if (!clips.has(src)) clips.set(src, fetch(src).then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(b => URL.createObjectURL(b)).catch(e => { clips.delete(src); throw e; })); return clips.get(src); };
// iPhones only allow sound that starts inside a tap, so the first tap plays a moment of silence to unlock the player.
let unlocked = false;
const SILENCE = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==";
function play(s, a, from = 0, to = Infinity, tk) {
  stopSound();
  if (!unlocked) { unlocked = true; au.src = SILENCE; au.play().catch(() => {}); }
  return new Promise(res => {
    onDone = res; onTick = tk; auEnd = to;
    const mine = res, fail = () => { if (onDone === mine) { onDone = null; $$(".on").forEach(e => e.classList.remove("on")); mine(null); } };
    clip((Q.surahs.some(x => x.n === s) ? "audio/" : FAR) + pad(s) + pad(a) + ".mp3").then(url => {
      if (onDone !== mine) return;
      const go = () => { if (onDone !== mine) return; au.currentTime = from / 1000; au.play().then(() => { if (onDone === mine) raf = requestAnimationFrame(tick); }, fail); };
      if (au.src === url && au.readyState >= 1) go(); else { au.src = url; au.addEventListener("loadedmetadata", go, { once: true }); au.load(); }
    }, fail);
  });
}
function playWord(ref, two) { const x = at(ref); if (x.word.s == null) return play(x.s, x.a); return play(x.s, x.a, Math.max(0, x.word.s - 60), (two ? x.next : x.word).e + 60); }
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-play]"); if (!b) return;
  const p = playWord(b.dataset.play, b.dataset.two); b.classList.add("on"); if (await p === null) sorry();
});

const sorry = () => { const t = $("#toast"); t.textContent = "The sound didn't load. Check the internet connection and tap again."; t.hidden = false; clearTimeout(sorry.t); sorry.t = setTimeout(() => t.hidden = true, 5000); };

// ---- the mouth, side view, facing left
function mouth(sel, only) {
  const dots = PLACES.filter(p => !only || only.includes(p.id));
  const L = PLACES.filter(p => p.side < 0), R = PLACES.filter(p => p.side > 0);
  const order = { lips: 0, faa: 1, edge: 2, front: 3, root: 4, whistle: 5, daad: 6 };
  const LY = { front: 34, root: 88, lips: 142, faa: 196, edge: 250, whistle: 304, daad: 358 };
  const RY = { middle: 40, kaf: 100, qaf: 160, top: 236, mid: 312, deep: 380 };
  const lab = p => {
    const left = p.side < 0, x = left ? -74 : 416, y = left ? LY[p.id] : RY[p.id], on = sel === p.id, off = !dots.includes(p);
    if (off) return "";
    return `<g role="button" tabindex="0" data-place="${p.id}" aria-label="${p.n}" aria-pressed="${on}">
<path d="M${left ? x + 46 : x - 46} ${y} L${p.x} ${p.y}" stroke="${on ? "#ffb4a6" : "#9fb0ee"}" stroke-width="${on ? 3 : 1.5}" fill="none"/>
<rect x="${x - 48}" y="${y - 24}" width="96" height="48" rx="10" fill="${on ? "#c8321f" : "#1f3a93"}" stroke="${on ? "#ffb4a6" : "#9fb0ee"}" stroke-width="1.5"/>
<text x="${x}" y="${y + 8}" font-size="32" fill="#fff">${p.l}</text>
<circle cx="${p.x}" cy="${p.y}" r="${on ? 11 : 7}" fill="${on ? "#c8321f" : "#fff"}" stroke="${on ? "#fff" : "#1f3a93"}" stroke-width="${on ? 3 : 2}"/></g>`;
  };
  return `<svg class="mouth" viewBox="-128 0 600 420" role="group" aria-label="Side view of the mouth and throat with the places letters are made">
<path d="M150 6C96 12 72 54 69 96 67 118 34 146 27 166 24 178 42 184 56 186 61 194 52 200 44 208 36 218 44 226 58 227L58 231C44 234 40 248 50 256 58 262 60 268 58 278 54 300 68 322 102 326 132 330 152 338 158 356L158 420 338 420 338 330C352 290 366 230 362 150 358 60 300 4 230 2Z" fill="#f3b9ab"/>
<path d="M42 180C74 150 120 136 172 137 236 140 280 164 286 214L288 330 280 420 236 420 240 346C236 334 230 324 226 304L112 306C94 296 88 276 88 262L56 232 56 226 88 214C84 202 66 192 42 180Z" fill="#5a1a2b"/>
<path d="M84 212C86 194 106 178 136 172 170 165 214 168 240 188 256 201 260 222 254 242 247 244 243 232 238 224 226 204 204 193 172 193 138 193 112 200 104 222L88 222Z" fill="#e79a8c"/>
<path d="M104 222C112 200 138 193 172 193 204 193 226 204 238 224" fill="none" stroke="#fbd6cd" stroke-width="3"/>
<path d="M106 262C108 246 128 236 156 231 198 224 236 234 246 262 252 288 246 318 238 344 214 344 150 336 120 308 108 296 102 276 106 262Z" fill="#d9536a"/>
<path d="M106 262C108 246 128 236 156 231 198 224 236 234 246 262" fill="none" stroke="#f59aa8" stroke-width="4" stroke-linecap="round"/>
<path d="M90 306C100 318 124 326 160 338L238 346 240 356 158 356C150 338 130 330 102 326Z" fill="#e79a8c"/>
<path d="M88 216L103 218C104 230 98 242 90 246 86 238 86 226 88 216Z" fill="#fff"/>
<path d="M86 256C94 256 100 262 101 276L88 286C83 276 82 264 86 256Z" fill="#fff"/>
<path d="M238 344C230 330 232 316 244 306 250 318 248 332 242 346Z" fill="#e79a8c"/>
${[...L.sort((a, b) => order[a.id] - order[b.id]), ...R].sort((a, b) => (a.id === sel) - (b.id === sel)).map(lab).join("")}</svg>`;
}
const letterCard = l => { const d = LETTERS[l]; return `<div class="letter"><div class="ar">${l}</div><div><b>${d.n}</b><p>${d.tip}</p>${wordBtn(d.w)}</div></div>`; };
const placeInfo = id => { const p = PLACES.find(p => p.id === id); return `<h2>${p.n}</h2><p>${p.how}</p><div class="letters">${p.l.split(" ").map(letterCard).join("")}</div>`; };
function wireMouth(box, info, sel, only) {
  const draw = (id, focus) => { box.innerHTML = mouth(id, only); info.innerHTML = placeInfo(id); if (focus) $(`[data-place=${id}]`, box)?.focus(); };
  const pick = e => { const g = e.target.closest("[data-place]"); if (!g || (e.type === "keydown" && e.key !== "Enter" && e.key !== " ")) return; e.preventDefault(); draw(g.dataset.place, true); };
  box.onclick = pick; box.onkeydown = pick; draw(sel);
}

// ---- pages
const nextLesson = () => LESSONS.find(l => !(l.id in P.done));
const stepRow = l => `<li><a href="#lesson-${l.id}"><b>${l.t}</b>${l.id in P.again ? '<small class="again">Look again</small>' : l.id in P.done ? "<small>Done</small>" : ""}</a></li>`;
const pages = {
  home() {
    const n = nextLesson(), count = Object.keys(P.done).length;
    view.innerHTML = `<section class="hero band"><div><h1>${n ? n.t : "All lessons finished"}</h1>
<p>${count ? `${count} of ${LESSONS.length} lessons done.` : "Start here. Each lesson is short: read, listen, answer a few questions, then recite."}</p>
<div class="row">${n ? `<a class="btn go" href="#lesson-${n.id}">${count ? "Carry on" : "Start the first lesson"}</a>` : `<a class="btn go" href="#recite">Recite a surah</a>`}</div></div>
<div id="heroMap"></div></section>
<section class="band rose"><h2>Recite and get corrected</h2><p>Record an ayah, or send in a recording. The page listens and shows which words and letters to work on.</p><div class="row"><a class="btn go" href="#recite">Recite an ayah</a>${count > 1 ? '<a class="btn" href="#quiz-mixed">Mixed quiz</a>' : ""}</div></section>
<section class="band"><h2>Lessons in order</h2><ol class="steps">${LESSONS.map(stepRow).join("")}</ol></section>`;
    const m = $("#heroMap"), pl = n?.places; m.innerHTML = mouth(pl ? pl[0] : "mid", pl);
    m.onclick = e => { if (e.target.closest("[data-place]")) location.hash = "#mouth"; };
  },
  mouth() {
    view.innerHTML = `<section class="band"><h1>Where each letter is made</h1><p>Tap a group of letters to see its place and hear each letter inside a word of the Qur'an.</p><div class="two"><div class="map" id="map"></div><div id="info" aria-live="polite"></div></div></section>`;
    wireMouth($("#map"), $("#info"), "deep");
  },
  lessons() {
    const g = (k, t) => `<section class="band ${k === 1 ? "rose" : ""}"><h2>${t}</h2><ol class="steps">${LESSONS.filter(l => l.part === k).map(stepRow).join("")}</ol></section>`;
    view.innerHTML = `<section class="band"><h1>Lessons</h1><p>Do them in order. Each one uses what came before.</p></section>${g(1, "Makharij: where letters are made")}${g(2, "The rules of recitation")}`;
  },
  lesson(id) {
    const l = LESSONS.find(l => l.id === id); if (!l) return pages.lessons();
    view.innerHTML = `<section class="band"><h1>${l.t}</h1>${l.p.map(p => `<p>${mix(p)}</p>`).join("")}
${l.places ? `<div class="two"><div class="map" id="map"></div><div id="info" aria-live="polite"></div></div>` : `<h2>Listen and repeat</h2><p class="note">Tap a word. Say it after the reciter, three times.</p><div class="row">${l.ex.map(r => wordBtn(r, l.hl || [])).join("")}</div>`}</section>
<section class="band rose"><h2>Check yourself</h2><p>A few short questions on this lesson. After that, recite an ayah that uses it.</p><div class="row"><a class="btn go" href="#quiz-${l.id}">Start the quiz</a><a class="btn" href="#recite-${l.say[0]}-${l.say[1]}">Recite an ayah</a></div></section>`;
    if (l.places) wireMouth($("#map"), $("#info"), l.places[0], l.places);
  },
  quiz(id) { quiz(id); },
  account,
  async recite(s, a, z) {
    const n = Math.min(114, Math.max(1, +s || 1)), here = location.hash;
    if (!surah(n)) view.innerHTML = `<p class="band">Opening the surah…</p>`;
    try { await openSurah(n); } catch (e) { console.error(e); view.innerHTML = `<p class="band">This surah couldn't load. Check the internet connection and reload the page.</p>`; return; }
    if (location.hash === here) recite(n, +a || 1, +z || 0);
  }
};

// ---- quizzes, made only from the lesson (or from finished lessons)
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const allWords = () => Q.surahs.flatMap(s => s.ay.flatMap((ay, i) => ay.map((w, k) => ({ ref: `${s.n}:${i + 1}:${k + 1}`, w }))));
const uniq = list => { const seen = new Set(); return list.filter(x => !seen.has(x.w.t) && seen.add(x.w.t)); };
const NEAR = { madd: ["madd", "long", "stop"], long: ["long"], qalqalah: ["qalqalah"], ghunnah: ["ghunnah", "ikhfa", "idgham", "iqlab", "meemhide", "meemjoin"], sun: ["sun"], heavy: ["heavy", "raa", "allahheavy"] };
const ASK = { madd: "Which word has a natural stretch of two counts?", long: "Which word has a stretch longer than two counts?", qalqalah: "Which word has a letter that bounces?", ghunnah: "Which word has a noon or meem with a shaddah to hum?", sun: "Which word has a silent laam?", heavy: "Which word has one of the seven heavy letters?" };
function questions(l) {
  const own = l.q.map(([q, o, why]) => ({ l, q, opts: o.map((t, i) => ({ h: /^[\u0600-\u06ff\s]+$/.test(t) ? `<span class="ar one">${t}</span>` : t, ok: !i })), why }));
  const made = [];
  if (l.places) {
    const letters = l.places.flatMap(p => PLACES.find(x => x.id === p).l.split(" "));
    for (const c of shuffle(letters)) {
      const d = LETTERS[c], p = PLACES.find(x => x.id === d.p), other = shuffle(PLACES.filter(x => x !== p && l.places.length > 2 ? l.places.includes(x.id) && x !== p : x !== p)).slice(0, 2);
      made.push({ l, q: "Where is this letter made?", big: c, opts: [{ h: p.n, ok: true }, ...other.map(x => ({ h: x.n }))], why: p.how });
      if (made.length === 3) break;
    }
    const sound = shuffle(uniq(letters.map(c => ({ ref: LETTERS[c].w, w: at(LETTERS[c].w).word })))).slice(0, 6);
    for (let i = 0; i + 2 < sound.length; i += 3) made.push(hear(l, sound.slice(i, i + 3)));
  } else if (l.hl) {
    const words = shuffle(uniq(allWords()));
    for (const k of l.hl) if (ASK[k]) for (let n = 0; n < 3; n++) {
      const yes = words.filter(x => x.w.r.some(r => r[2] === k))[n], no = words.filter(x => !x.w.r.some(r => NEAR[k].includes(r[2]))).slice(n * 2, n * 2 + 2);
      if (yes && no.length === 2) made.push({ l, q: ASK[k], opts: [{ h: `<span class="ar">${yes.w.t}</span>`, ok: true, after: `<span class="ar">${colour(yes.w, [k])}</span>` }, ...no.map(x => ({ h: `<span class="ar">${x.w.t}</span>` }))], why: `${RULES[k]}. The letter is coloured above.`, play: yes.ref });
    }
    const named = l.hl.filter(k => !ASK[k] && k !== "stop");
    if (named.length > 1) for (const r of shuffle(l.ex)) {
      const x = at(r), k = named.find(k => x.word.r.some(z => z[2] === k)); if (!k) continue;
      const two = needsNext(x, [k]);
      made.push({ l, q: "What happens at the coloured letter?", bigHtml: colour(x.word, [k]) + (two ? " " + x.next.t : ""), opts: [{ h: RULES[k], ok: true }, ...named.filter(z => z !== k).map(z => ({ h: RULES[z] }))].slice(0, 4), why: `This is ${RULES[k].charAt(0).toLowerCase() + RULES[k].slice(1)}.`, play: r, two });
    }
    const ex = uniq(l.ex.map(r => ({ ref: r, w: at(r).word }))); if (ex.length > 2) made.push(hear(l, shuffle(ex).slice(0, 3)));
  } else { const ex = l.ex.map(r => ({ ref: r, w: at(r).word })); for (let i = 0; i < 3; i++) made.push(hear(l, shuffle(ex).slice(0, 3))); }
  return shuffle([...own, ...shuffle(made).slice(0, Math.max(0, 6 - own.length))]);
}
const hear = (l, three) => { const x = three[0]; return { l, q: "Listen. Which word did you hear?", listen: x.ref, opts: three.map((y, i) => ({ h: `<span class="ar">${y.w.t}</span>`, ok: !i })), why: "Play it again and follow the letters with your finger." }; };
function quiz(id) {
  const one = LESSONS.find(l => l.id === id), weak = LESSONS.filter(l => l.id in P.again), done = LESSONS.filter(l => l.id in P.done);
  const src = one ? [one] : shuffle([...weak, ...weak, ...done, ...(done.length ? [] : [LESSONS[0]])]);
  const qs = one ? questions(one) : shuffle(src.flatMap(l => questions(l).slice(0, 3))).slice(0, 8);
  let i = 0, right = 0; const wrong = new Map();
  const show = () => {
    const q = qs[i], opts = shuffle(q.opts);
    view.innerHTML = `<section class="band quiz"><p class="note">${one ? one.t : "Mixed quiz"}, question ${i + 1} of ${qs.length}</p><h2>${mix(q.q)}</h2>
${q.big ? `<p class="big ar one">${q.big}</p>` : q.bigHtml ? `<p class="big ar">${q.bigHtml}</p>` : ""}${q.listen ? `<div class="row"><button class="go" data-play="${q.listen}">${speaker} Play the word</button></div>` : ""}
<div id="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}">${o.h}</button>`).join("")}</div><div id="after" aria-live="polite"></div></section>`;
    $("#opts").onclick = e => {
      const b = e.target.closest(".opt"); if (!b) return;
      const ok = !!opts[b.dataset.k].ok; if (ok) right++; else wrong.set(q.l.id, (wrong.get(q.l.id) || 0) + 1);
      $$(".opt").forEach((x, k) => { x.disabled = true; x.style.opacity = 1; if (opts[k].ok) { x.classList.add("right"); if (opts[k].after) x.innerHTML = opts[k].after; } });
      if (!ok) b.classList.add("wrong");
      $("#after").innerHTML = `<p><b>${ok ? "Correct." : "Not this one."}</b> ${mix(q.why)}</p><div class="row">${q.play ? `<button data-play="${q.play}" data-two="${q.two ? 1 : ""}">${speaker} Hear it</button>` : ""}<button class="go" id="next">${i + 1 < qs.length ? "Next question" : "See my result"}</button></div>`;
      $("#next").onclick = () => { stopSound(); if (++i < qs.length) show(); else end(); }; $("#next").focus({ preventScroll: true });
    };
  };
  const end = () => {
    const pct = right / qs.length;
    if (one) { if (pct >= .7) { P.done[id] = Math.round(pct * 100); delete P.again[id]; } else P.again[id] = 1; }
    else { for (const l of new Set(qs.map(q => q.l.id))) if (wrong.has(l)) P.again[l] = 1; else delete P.again[l]; }
    save();
    const n = nextLesson(), back = one ? (pct >= .7 ? [] : [one]) : LESSONS.filter(l => wrong.has(l.id));
    view.innerHTML = `<section class="band quiz"><p class="score">${right} of ${qs.length} right</p><p>${back.length ? "Go back over what is listed here, then try again." : one ? "This lesson is done. Now use it in an ayah." : "Nothing to go back over."}</p>
${back.length ? `<ol class="steps">${back.map(stepRow).join("")}</ol><br>` : ""}<div class="row">${one ? `<a class="btn ${back.length ? "" : "go"}" href="#recite-${one.say[0]}-${one.say[1]}">Recite an ayah</a>` : ""}<button id="re">Try the quiz again</button>${n && !back.length ? `<a class="btn" href="#lesson-${n.id}">Next lesson: ${n.t}</a>` : ""}</div></section>`;
    $("#re").onclick = () => quiz(id); scrollTo(0, 0);
  };
  show();
}

// ---- updates. Raise VERSION here, in version.txt and in index.html's ?v= whenever the site changes, so an iPad never mixes old and new files.
const VERSION = "3";
// A Home Screen app can stay open for days: when she comes back to the home page, load the newer site if there is one.
document.addEventListener("visibilitychange", async () => {
  if (document.hidden) return;
  const v = await fetch("version.txt", { cache: "no-store" }).then(r => r.ok ? r.text() : "").catch(() => "");
  if (v.trim() && v.trim() !== VERSION && !jobs.size && ["", "#home"].includes(location.hash)) location.reload();
});

// ---- the checker, in a worker
let worker, jobs = new Map(), job = 0, onLoad = null, ready = false;
function engine() {
  if (worker) return worker;
  worker = new Worker("engine/worker.js?v=" + VERSION);
  worker.onmessage = ({ data: d }) => {
    if (d.type === "load") onLoad?.(d.f);
    if (d.type === "ready") ready = true;
    const j = jobs.get(d.id);
    if (d.type === "progress") { ready = true; j?.progress(d.f); }
    if (d.type === "result") { jobs.delete(d.id); j?.ok(d); }
    if (d.type === "error") { if (j) { jobs.delete(d.id); j.no(new Error(d.message)); } }
    // Memory builds up over several recordings, so each check gets a fresh worker. The next one starts loading when she presses record.
    if ((d.type === "result" || d.type === "error") && !jobs.size) { worker.terminate(); worker = null; }
  };
  worker.onerror = e => { for (const j of jobs.values()) j.no(new Error(e.message || "worker failed")); jobs.clear(); worker = null; };
  worker.postMessage({ type: "warm" });
  return worker;
}
const check = (pcm, passage, progress) => new Promise((ok, no) => { const id = ++job; jobs.set(id, { ok, no, progress }); engine().postMessage({ type: "check", id, pcm, passage }, [pcm.buffer]); });
async function toPcm(blob) {
  const C = window.AudioContext || window.webkitAudioContext, ctx = new C();
  try {
    const b = await ctx.decodeAudioData(await blob.arrayBuffer());
    if (b.duration > 600) throw Object.assign(new Error("long"), { long: true });
    const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(b.duration * 16000)), 16000), s = off.createBufferSource();
    s.buffer = b; s.connect(off.destination); s.start();
    return (await off.startRendering()).getChannelData(0).slice();
  } finally { ctx.close(); }
}

const MOST = 20; // ayahs in one go
function recite(sn, an, zn) {
  const S = surah(sn), N = S.ay.length; an = an > N ? 1 : an; zn = Math.min(N, an + MOST - 1, Math.max(an, zn));
  let rec = null, blobUrl = null, dead = false, tries = 0;
  const list = S.ay.map((_, i) => i + 1).slice(an - 1, zn), opt = (v, t, on) => `<option value="${v}"${on ? " selected" : ""}>${t}</option>`;
  view.innerHTML = `<section class="band"><h1>Recite</h1>
<div class="pick"><label>Surah<select id="su">${INDEX.map(([n, t]) => opt(n, `${n}. ${t}`, n === sn)).join("")}</select></label><label>From ayah<select id="fr">${S.ay.map((_, i) => opt(i + 1, i + 1, i + 1 === an)).join("")}</select></label><label>To ayah<select id="to">${S.ay.slice(an - 1, an - 1 + MOST).map((_, i) => opt(an + i, an + i, an + i === zn)).join("")}</select></label></div>
<div class="row"><button id="prev" ${an === 1 ? "disabled" : ""}>Ayah before</button><button id="nxt" ${zn === N ? "disabled" : ""}>Next ayah</button>${N <= MOST && N > 1 && zn - an + 1 < N ? '<button id="all">Whole surah</button>' : ""}</div>
<div id="text">${list.map(a => `<p class="ayah ar">${S.ay[a - 1].map((w, k) => `<span class="w" data-w="${S.n}:${a}:${k + 1}">${w.t}</span>`).join(" ")} <span class="num">(${a})</span></p>`).join("")}</div>
<div class="row"><button id="hear">${speaker} Listen first</button><button class="go" id="rec">Record yourself</button><label class="btn">Send a recording<input class="hid" id="file" type="file" accept="audio/*,video/mp4,video/webm"></label></div>
<div id="live"></div><div id="out" aria-live="polite"><p class="note">Listen, then record in a quiet room with the phone about a hand's length away. Tap any word to hear it.</p></div></section>
<section class="band rose"><h2>What the listening can and can't tell</h2><p>It is good at catching missed, wrong and extra words. It catches some letter and rule mistakes, not all of them. When nothing is marked, that means no mistake was heard, not that the makharij are perfect.</p><p>For fine points, above all ض ظ ط and ع, have a teacher listen now and then.</p></section>`;
  const go = (n, a, z = a) => location.hash = `#recite-${n}-${a}${z > a ? "-" + z : ""}`;
  $("#su").onchange = e => go(e.target.value, 1); $("#fr").onchange = e => go(sn, +e.target.value); $("#to").onchange = e => go(sn, an, +e.target.value);
  $("#prev").onclick = () => go(sn, an - 1); $("#nxt").onclick = () => go(sn, zn + 1); if ($("#all")) $("#all").onclick = () => go(sn, 1, N);
  const span = (a, w) => $(`[data-w="${S.n}:${a}:${w}"]`);
  $("#text").onclick = async e => { const w = e.target.closest(".w"); if (!w || rec) return; const p = playWord(w.dataset.w); w.classList.add("on"); if (await p === null) sorry(); };
  let hearing = false;
  $("#hear").onclick = async () => {
    if (hearing) { hearing = false; stopSound(); return; }
    hearing = true; $("#hear").textContent = "Stop";
    for (const a of list) {
      if (!hearing || dead) break;
      const done = await play(S.n, a, 0, Infinity, t => S.ay[a - 1].forEach((w, k) => span(a, k + 1)?.classList.toggle("on", t >= w.s && t < w.e)));
      if (done === null) sorry();
      if (!done) break;
    }
    hearing = false; if (!dead) $("#hear").innerHTML = speaker + " Listen first";
  };
  const say = t => { $("#live").innerHTML = ""; const p = document.createElement("p"); p.textContent = t; $("#out").replaceChildren(p); };
  $("#rec").onclick = async () => {
    if (rec) { rec.stop(); return; }
    hearing = false; stopSound();
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return say("This app can't use the microphone. Record with the phone's voice recorder, then use “Send a recording”. Opening this page in Chrome or Safari may also work.");
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
    catch (e) { return say(e.name === "NotFoundError" ? "No microphone was found on this device." : "The microphone is blocked here. Allow it for this page, or record with the phone's voice recorder and use “Send a recording”."); }
    if (dead) return stream.getTracks().forEach(t => t.stop());
    const parts = [], r = new MediaRecorder(stream), C = window.AudioContext || window.webkitAudioContext, ctx = new C(), an2 = ctx.createAnalyser(), buf = new Float32Array(1024), t0 = Date.now();
    ctx.createMediaStreamSource(stream).connect(an2); an2.fftSize = 1024;
    rec = r; engine(); $("#rec").textContent = "Stop and check"; $("#hear").disabled = true;
    $("#out").innerHTML = ""; $("#live").innerHTML = `<p id="time">Recording</p><div class="meter"><i></i></div>`;
    const iv = setInterval(() => { an2.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v * v; const bar = $(".meter i"); if (bar) bar.style.width = Math.min(100, Math.max(0, 10 * Math.log10(s / buf.length + 1e-9) + 60) * 1.8) + "%"; const sec = (Date.now() - t0) / 1000 | 0; if ($("#time")) $("#time").textContent = `Recording, ${sec} seconds`; if (sec > 300) r.stop(); }, 100);
    r.ondataavailable = e => e.data.size && parts.push(e.data);
    r.onstop = () => { clearInterval(iv); stream.getTracks().forEach(t => t.stop()); ctx.close(); rec = null; if (dead) return; $("#rec").textContent = "Record again"; $("#hear").disabled = false; judge(new Blob(parts, { type: r.mimeType })); };
    r.start();
  };
  $("#file").onchange = e => { const f = e.target.files[0]; e.target.value = ""; if (f && !rec) { hearing = false; stopSound(); judge(f); } };

  async function judge(blob) {
    const mine = ++tries;
    $$(".w").forEach(w => w.classList.remove("bad", "maybe", "unread"));
    if (blobUrl) URL.revokeObjectURL(blobUrl); blobUrl = URL.createObjectURL(blob);
    $("#out").innerHTML = ""; $("#live").innerHTML = `<p id="what">${ready ? "Listening to your recitation" : "Getting ready. The first time downloads about 81 MB, so use Wi-Fi and keep this page open"}</p><progress id="bar" max="1" value="0"></progress>`;
    const bar = f => { if (mine === tries && $("#bar")) $("#bar").value = f; };
    onLoad = bar;
    let pcm, r;
    try { pcm = await toPcm(blob); } catch (e) { if (mine === tries && !dead) say(e.long ? "That recording is over ten minutes. Send a shorter one, a surah at a time." : "This file couldn't be opened as sound. Try an mp3, m4a or wav file."); return; }
    let peak = 0; for (const v of pcm) { const x = Math.abs(v); if (x > peak) peak = x; }
    if (peak < .01) { if (!dead) say("The recording is silent, so there was nothing to check. Move closer to the microphone and try again."); return; }
    const padded = new Float32Array(pcm.length + 22400); padded.set(pcm, 6400); // a little quiet either side
    try { r = await check(padded, { surah: S.n, fromAyah: list[0], toAyah: list.at(-1) }, f => { if (mine === tries && $("#what")) $("#what").textContent = "Listening to your recitation"; bar(f); }); }
    catch (e) { console.error(e); if (mine === tries && !dead) say("The check didn't finish. Reload the page and try once more."); return; }
    if (mine === tries && !dead) report(r);
  }
  function report(r) {
    $("#live").innerHTML = "";
    const player = `<h3>Your recording</h3><audio controls src="${blobUrl}"></audio>`;
    const L = r.last, inside = L && L.surah === S.n && list.includes(L.ayah);
    if (!inside) {
      const other = L && INDEX[L.surah - 1];
      $("#out").innerHTML = `<p class="score">I couldn't match that to this ayah</p><p>${other ? `It sounded closer to ${other[1]}, ayah ${L.ayah}. ` : ""}Read the words shown above, a little slower and closer to the microphone, and try again.</p>${player}`; return;
    }
    const total = list.reduce((n, a) => n + S.ay[a - 1].length, 0), idx = (a, w) => (a - list[0]) * 1000 + w;
    // the checker often reports its last position one word early at the very end of a passage
    const endA = list.at(-1), endW = S.ay[endA - 1].length, whole = L.ayah === endA && L.word >= endW - 1;
    const lastIdx = whole ? idx(endA, endW) : idx(L.ayah, L.word);
    const notes = new Map();
    const add = (e, sure) => {
      const { surah: s, ayah: a, word: w } = e.location, adv = ADVICE[e.errorClass]; if (!adv || s !== S.n || !list.includes(a) || !S.ay[a - 1][w - 1]) return;
      if (!whole && idx(a, w) >= lastIdx && adv[0] !== "word") return; // cut off mid-word: not her mistake
      if (!whole && idx(a, w) > lastIdx) return;
      if (!sure && adv[0] === "word") return;
      const k = `${a}:${w}`, o = notes.get(k) || { a, w, items: [] };
      if (o.items.some(i => i.adv[0] === "word") || o.items.some(i => i.cls === e.errorClass)) return;
      if (adv[0] === "word") o.items = [];
      o.items.push({ cls: e.errorClass, adv, sure }); notes.set(k, o);
    };
    [...r.mistakes].sort((x, y) => (ADVICE[y.errorClass]?.[0] === "word") - (ADVICE[x.errorClass]?.[0] === "word")).forEach(e => add(e, true));
    r.unsure.forEach(e => add(e, false));
    const all = [...notes.values()].sort((x, y) => idx(x.a, x.w) - idx(y.a, y.w));
    const known = i => i.adv[0] !== "rule" || i.adv[3] in P.done;
    const now = all.map(o => ({ ...o, items: o.items.filter(known) })).filter(o => o.items.length), later = all.map(o => ({ ...o, items: o.items.filter(i => !known(i)) })).filter(o => o.items.length);
    let read = 0; for (const a of list) S.ay[a - 1].forEach((_, k) => { if (idx(a, k + 1) <= lastIdx) read++; else span(a, k + 1).classList.add("unread"); });
    const wordBad = now.filter(o => o.items.some(i => i.adv[0] === "word")).length, sure = now.filter(o => o.items.some(i => i.sure)), maybe = now.filter(o => !o.items.some(i => i.sure));
    sure.forEach(o => span(o.a, o.w).classList.add("bad")); maybe.forEach(o => span(o.a, o.w).classList.add("maybe"));
    const card = o => { const i = o.items[0], m = !i.sure, extra = o.items.slice(1); return `<div class="say">${wordBtn(`${S.n}:${o.a}:${o.w}`)}<p class="tag ${m ? "m" : ""}">${mix(m ? "Not sure, listen and compare: " + i.adv[1].charAt(0).toLowerCase() + i.adv[1].slice(1) : i.adv[1])}</p><p>${mix(i.adv[2])}${i.adv[3] ? ` <a href="#lesson-${i.adv[3]}">See the lesson</a>` : ""}</p>${extra.length ? `<p class="note">Also in this word: ${extra.map(x => x.adv[1].charAt(0).toLowerCase() + x.adv[1].slice(1)).join("; ")}.</p>` : ""}</div>`; };
    const head = sure.length ? `${sure.length} ${sure.length === 1 ? "word" : "words"} to work on` : maybe.length ? "Listen again to the marked words" : read < total ? "Good so far" : "No mistakes heard";
    P.log.push({ t: Date.now(), s: S.n, a: an, ok: read - wordBad, of: total }); P.log = P.log.slice(-200);
    for (const o of sure) for (const i of o.items) if (i.sure && i.adv[3] in P.done) P.again[i.adv[3]] = 1;
    save();
    $("#out").innerHTML = `<p class="score">${head}</p><p>${read - wordBad} of ${total} words matched.${read < total ? " The faded words were not heard. If you read them, try again a little louder." : ""}${!now.length && read === total ? " Play your recording next to the reciter's and compare the letters yourself." : ""}</p>
${[...sure, ...maybe].slice(0, 8).map(card).join("")}${now.length > 8 ? `<p>There are ${now.length - 8} more. Fix these first, then record again.</p>` : ""}
${player}${later.length ? `<details><summary>${later.length} ${later.length === 1 ? "note" : "notes"} from lessons not done yet</summary>${later.map(card).join("")}</details>` : ""}`;
    $("#out").scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  }
  leave = () => { dead = true; hearing = false; if (rec) rec.stop(); if (blobUrl) URL.revokeObjectURL(blobUrl); };
}

function route() {
  leave(); leave = () => {}; stopSound();
  if (!me && !guest) { signIn(); $$("nav a").forEach(a => a.removeAttribute("aria-current")); return scrollTo(0, 0); }
  const [name, ...rest] = (location.hash.slice(1) || "home").split("-");
  (pages[name] || pages.home)(...rest);
  const tab = { lesson: "lessons", quiz: "lessons" }[name] || (pages[name] ? name : "home");
  $$("nav a").forEach(a => a.getAttribute("href") === "#" + tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  scrollTo(0, 0);
}
const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + " " + r.status); return r.json(); });
Promise.all([json("quran.json"), json("surahs.json"), resume()]).then(([q, i]) => { Q = q; INDEX = i; addEventListener("hashchange", route); route(); })
  .catch(e => { console.error(e); view.innerHTML = '<p class="band">The lessons couldn\'t load. Check the internet connection and reload the page.</p>'; });
}
