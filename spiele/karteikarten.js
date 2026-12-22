/* Lernspiel „Wörter wischen“ – Karteikarten A1–C1 (C1 chip only while spiele/karten/c1.json exists).
   Route #spiele/karteikarten[/<lv>] (spiele.js: routeOpts). Cards: spiele/karten/<lv>.json + <lv>.<lang>.json,
   built by tools/build-karten.py; index.json lists the levels (and their file versions) - the C1 chip appears from there.
   Right = ✓ Kann ich (green), left = ↺ Noch mal (yellow, dark text). Right on the very first sight before turning the card
   = "Kenne ich schon" (sample again after 21 days). Leitner boxes 0/1/3/7/21 days like Fehlerheft/Wortheft.
   Progress: DM.store.kk = { lv, d: { "<lv>|<id>": [box, dueDay, seen, sync] }, day: {d, n}, tl, ap, bak }
     box: null = new (reset), -1 = known at first sight, 0..4 = Leitner box, 5 = learned; dueDay = local day number;
     sync = last value exchanged with the word page (1/0), so a newer mark on the word page wins.
   Two-way sync with the word pages: DM.store.<w_a1|w_dtz|w_b1|b2w|w_c1>.s["<ti>|<w>"] = 1 (Kann ich) / 0 (Noch üben);
   only cards whose src is a word list (a1, dtz, b1, b2, c1) have a word page. sw.js is not involved (no offline cache). */
(() => {
  if (!window.DMGame) return;
  const DAY = 864e5, IV = [0, 1, 3, 7, 21], ROUND = 20, MAXSW = 40;
  const LVS = ['a1', 'a2', 'b1', 'b2', 'c1'], LAB = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1' };
  const STORE = { a1: 'w_a1', dtz: 'w_dtz', b1: 'w_b1', b2: 'b2w', c1: 'w_c1' };  // word pages only (cards from lessons/verbs stay in the game)
  const LANG = { en: 'English', ru: 'Русский', uk: 'Українська', ar: 'العربية', tr: 'Türkçe', fa: 'فارسی', es: 'Español', it: 'Italiano', zh: '中文' };
  const KIND = { N: 'Nomen', V: 'Verb', A: 'Adjektiv', F: 'Feste Verbindung', K: 'Konnektor' };
  const ART = { der: ['kk-der', 'm'], die: ['kk-die', 'f'], das: ['kk-das', 'n'] };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = (s, hide) => String(s ?? '').replace(/<v>.*?<\/v>/g, m => hide ? '' : m).replace(/<\/?[a-z]+>/g, '').replace(/\s+/g, ' ').trim();
  // Spoken form for the recordings (keep identical to spoken() in tools/sync-karten-audio.mjs, else the key differs):
  // drop grammar hints "(aus + Dat.)" / "(WG)" and "…"; "der Kollege / die Kollegin" -> "der Kollege, die Kollegin";
  // other alternatives ("in Frage / infrage stellen") -> the first one.
  const spoken = s => { const t = String(s ?? '').replace(/\s*\([^)]*\)/g, '').replace(/…/g, ' ').replace(/\s+/g, ' ').trim(); const p = t.split(/\s*\/\s*/); return (p.every(x => /^(der|die|das) /.test(x)) ? p.join(', ') : p[0]).trim(); };
  const fnv = s => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(String(s ?? '').replace(/\s+/g, ' ').trim())) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return 't' + h.toString(16).padStart(8, '0'); };
  const nK = n => n === 1 ? '1 Karte' : n + ' Karten';
  const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY);
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kk = () => { const s = DM.store; const k = (s.kk && typeof s.kk === 'object') ? s.kk : (s.kk = {}); k.d ||= {}; return k; };
  const save = () => { try { DM.save && DM.save(); } catch {} };
  let IDX = null; const DATA = {}, TR = {};
  const getIndex = () => IDX || (IDX = fetch('spiele/karten/index.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('index'); return r.json(); }).catch(e => { IDX = null; throw e; }));
  const getJson = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
  async function loadLevel(lv, tl) {
    const ix = await getIndex(), L = ix.levels[lv];
    if (!L) throw new Error('level');
    if (!DATA[lv]) DATA[lv] = await getJson(`spiele/karten/${lv}.json?v=${L.h}`);
    const k = lv + '.' + tl;
    if (tl && L.langs && L.langs[tl] && !TR[k]) TR[k] = await getJson(`spiele/karten/${k}.json?v=${L.h}`).catch(() => ({}));
    return DATA[lv];
  }
  const known = e => e && (e[0] === 5 || e[0] === -1);
  const knownCount = lv => Object.entries(kk().d).filter(([k, e]) => k.startsWith(lv + '|') && known(e)).length;
  const uiLang = () => { try { return (DM.hi18n && DM.hi18n.get()) || 'de'; } catch { return 'de'; } };
  const tlOf = () => { const k = kk(); return k.tl !== undefined ? k.tl : (LANG[uiLang()] ? uiLang() : ''); };
  // word page sync (key and values exactly as b2-woerter.js: "<ti>|<w>" -> 1 / 0)
  const pageKey = c => `${c.ti}|${c.w}`;
  const pageGet = c => { const m = STORE[c.src] && DM.store[STORE[c.src]]; return m && m.s ? m.s[pageKey(c)] : undefined; };
  const pagePut = (c, v) => { const n = STORE[c.src]; if (!n) return; const m = (DM.store[n] ||= {}); m.s ||= {}; if (v === undefined) delete m.s[pageKey(c)]; else m.s[pageKey(c)] = v; };
  function pull(lv, cards) {
    const d = kk().d, t = today();
    for (const c of cards) {
      if (!STORE[c.src]) continue;
      const v = pageGet(c), k = lv + '|' + c.id, e = d[k];
      if (v !== 1 && v !== 0) continue;
      if (e && e[3] === v) continue;
      if (v === 1) d[k] = known(e) ? [e[0], e[1], e[2], 1] : [-1, t + 21, e ? e[2] : 0, 1];
      else d[k] = [e && e[0] >= 1 && e[0] < 5 ? 1 : 0, t, e ? e[2] : 0, 0];
    }
  }
  const push = (lv, c, v) => { if (!STORE[c.src]) return; pagePut(c, v); const e = kk().d[lv + '|' + c.id]; if (e) e[3] = v; };

  if (!document.getElementById('sp-kk-css')) {
    const st = document.createElement('style'); st.id = 'sp-kk-css';
    st.textContent = `
.sp-karteikarten .sp-hud{display:none}
.kk-top{display:flex;align-items:center;gap:10px;min-height:44px;margin:0 0 10px}
.kk-lv{min-width:64px;min-height:44px;border:2px solid var(--dm-line);border-radius:12px;background:#fff;font:800 17px var(--dm-font);color:var(--dm-ink);cursor:pointer}
.kk-bar{flex:1;height:10px;border-radius:99px;background:#e8ecf4;overflow:hidden}.kk-bar i{display:block;height:100%;width:0;background:var(--dm-tinte);border-radius:99px;transition:width .25s}
.kk-n{font-weight:800;min-width:46px;text-align:end}
.kk-set{position:relative}.kk-set>summary{list-style:none;display:grid;place-items:center;padding:0;width:44px;height:44px;border-radius:12px;border:2px solid var(--dm-line);background:#fff;cursor:pointer;font-size:20px}
.kk-set>summary::-webkit-details-marker,.kk-set>summary::before{display:none}
.kk-pop{position:absolute;right:0;top:50px;z-index:5;width:min(280px,82vw);padding:12px;background:#fff;border:2px solid var(--dm-line);border-radius:14px;box-shadow:0 12px 30px rgba(23,32,54,.16);display:grid;gap:10px}
.kk-pop label{display:flex;align-items:center;gap:8px;min-height:44px}.kk-pop select{min-height:44px;flex:1;font:inherit}
.kk-pop button,.kk-link{min-height:44px;border:0;background:none;color:var(--dm-tinte);font:700 16px var(--dm-font);text-align:start;cursor:pointer;padding:0 4px;text-decoration:underline}
.kk-stage{display:grid;place-items:center;margin:0 -6px 12px;overflow:hidden;padding:6px}
.kk-card{position:relative;width:100%;max-width:340px;touch-action:none;-webkit-user-select:none;user-select:none;will-change:transform}
.kk-face{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;width:100%;min-height:clamp(260px,46vh,360px);padding:52px 16px 18px;border:3px solid var(--dm-line);border-radius:22px;background:#fff;box-shadow:0 12px 28px rgba(23,32,54,.14);color:var(--dm-ink);font:inherit;text-align:center;cursor:grab}
.kk-face:focus-visible{outline:3px solid var(--dm-tinte);outline-offset:3px}
.kk-card.is-fly{transition:transform .22s ease-in,opacity .22s ease-in}.kk-card.is-back{transition:transform .18s ease-out}
.kk-card.is-rm{transition:opacity .12s}
.kk-face.is-flip{animation:kkFlip .28s ease-in-out}@keyframes kkFlip{50%{transform:scaleX(0)}}
.kk-face.is-fade{animation:kkFade .12s}@keyframes kkFade{from{opacity:.2}}
.kk-kind{position:absolute;left:16px;top:14px;font-size:14px;font-weight:700;color:var(--dm-muted)}
.kk-say{position:absolute;right:6px;top:4px;width:48px;height:48px;border:0;border-radius:50%;background:#eef2fb;font-size:22px;cursor:pointer}
.kk-say.is-pulse{animation:kkPulse 1.2s ease-in-out 3}@keyframes kkPulse{50%{box-shadow:0 0 0 8px rgba(35,65,181,.25)}}
.kk-img{width:120px;height:120px;border-radius:16px;object-fit:cover}
.kk-w{font:800 30px/1.2 var(--dm-font);overflow-wrap:anywhere;hyphens:auto}.kk-w.is-long{font-size:24px}
.kk-w sup{font-size:13px;font-weight:700;margin-inline-start:1px}
.kk-der{color:#2463c7}.kk-die{color:#c2362b}.kk-das{color:#1d7a45}
.kk-gap{display:inline-block;min-width:2.4em;border-bottom:3px solid currentColor;opacity:.6}.kk-v{color:#c2362b}
.kk-tap{font-size:14px;color:var(--dm-muted)}
.kk-tr{font-size:22px;font-weight:700;color:var(--dm-tinte-dark)}
.kk-f{font-size:16px}.kk-b{font-size:17px;line-height:1.4}.kk-e{font-size:15px;color:var(--dm-muted)}
.kk-stamp{position:absolute;top:58px;padding:6px 12px;border:4px solid;border-radius:10px;font:900 20px var(--dm-font);letter-spacing:.03em;opacity:0;pointer-events:none;transform:rotate(-12deg)}
.kk-stamp-r{left:14px;color:#fff;background:var(--dm-gruen);border-color:var(--dm-gruen)}
.kk-stamp-l{right:14px;color:var(--dm-ink);background:var(--dm-sun);border-color:var(--dm-sun);transform:rotate(12deg)}
.kk-tools{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 0 10px}
.kk-tools button{min-height:44px;padding:0 14px;border:2px solid var(--dm-line);border-radius:12px;background:#fff;font:700 15px var(--dm-font);color:var(--dm-ink);cursor:pointer}
.kk-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.kk-btns button{min-height:56px;border:0;border-radius:16px;font:800 18px var(--dm-font);cursor:pointer}
.kk-l{background:var(--dm-sun);color:var(--dm-ink)}.kk-r{background:var(--dm-gruen);color:#fff}
.kk-btns,.kk-hint{max-width:480px;margin-inline:auto}
.kk-hint{display:flex;justify-content:space-between;margin-top:6px;font-size:14px;color:var(--dm-muted)}
.kk-foot{margin:14px 0 0;text-align:center}
.kk-toast{position:fixed;left:50%;bottom:16px;z-index:20;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:6px 6px 6px 16px;border-radius:14px;background:var(--dm-ink);color:#fff;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:calc(100vw - 24px)}
.kk-toast span{white-space:nowrap}.kk-toast button{min-height:44px;padding:0 14px;border:0;border-radius:10px;background:#fff;color:var(--dm-ink);font:800 15px var(--dm-font);cursor:pointer}
.kk-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0 6px}
.kk-chip{display:flex;flex-direction:column;align-items:center;gap:3px;width:60px;min-height:56px;padding:8px 2px;border:2px solid var(--dm-line);border-radius:14px;background:#fff;color:var(--dm-ink);font:inherit;cursor:pointer}
.kk-chip b{font-size:18px}.kk-chip small{font-size:12px;color:var(--dm-muted)}.kk-chip[aria-current=true]{border-color:var(--dm-tinte);box-shadow:0 0 0 2px var(--dm-tinte) inset}
.kk-mini{width:100%;height:5px;border-radius:9px;background:#e8ecf4;overflow:hidden}.kk-mini i{display:block;height:100%;background:var(--dm-gruen)}
.kk-c{text-align:center}.kk-c .kk-sub{font-size:18px;font-weight:700;margin:0}
.kk-endbig{font-size:19px;line-height:1.5}
.kk-list{list-style:none;padding:0;margin:10px 0;display:grid;gap:6px}.kk-list li{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 4px 4px 12px;border:1px solid var(--dm-line);border-radius:12px}
.kk-list button{min-height:44px;padding:0 12px;border:2px solid var(--dm-line);border-radius:10px;background:#fff;font:700 14px var(--dm-font);cursor:pointer}
@media (max-width:339px){.kk-chip{width:54px}.kk-w{font-size:26px}.kk-btns button{font-size:16px}}
@media (prefers-reduced-motion:reduce){.kk-say.is-pulse{animation:none;box-shadow:0 0 0 3px var(--dm-tinte)}.kk-bar i{transition:none}}`;
    document.head.appendChild(st);
  }

  // card text helpers
  const nounHtml = w => w.split(' / ').map(p => { const [a, ...r] = p.split(' '); return ART[a] ? `<span class="${ART[a][0]}">${esc(a)}<sup aria-hidden="true">${ART[a][1]}</sup></span> ${esc(r.join(' '))}` : esc(p); }).join(' / ');
  const phrase = (w, hide) => esc(hide ? w.replace(/\s+\/\s+[^<]*$/, '') : w).replace(/&lt;n&gt;(.*?)&lt;\/n&gt;/g, '$1').replace(/&lt;v&gt;(.*?)&lt;\/v&gt;/g, hide ? '<span class="kk-gap" aria-label="Lücke"></span>' : '<b class="kk-v">$1</b>');
  const frontText = c => spoken(c.k === 'F' ? plain(c.w, true) : plain(c.w));
  const backText = c => `${spoken(plain(c.w))}. ${c.say || c.b}`;
  const recKey = list => { for (const t of list) { const k = fnv(t); if (DM.ttsSrc && DM.ttsSrc(k)) return k; } return null; };
  const frontKey = c => recKey([frontText(c), c.q || '', plain(c.w)].filter(Boolean));
  const backKey = c => recKey([backText(c), `${plain(c.w)}. ${c.b}`]);
  const pre = new Map();
  function prefetch(c) {
    if (!c || !DM.ttsSrc) return;
    const k = frontKey(c), src = k && DM.ttsSrc(k);
    if (!src || pre.has(src)) return;
    try { const a = new Audio(); a.preload = 'auto'; a.src = src; pre.set(src, a); if (pre.size > 6) pre.delete(pre.keys().next().value); } catch {}
  }

  DMGame.register({
    id: 'karteikarten', title: 'Wörter wischen', icon: '🃏', level: 'A1–C1', cat: 'basis',
    desc: 'Karteikarten A1–C1: Wisch nach rechts, was du kannst – der Rest kommt wieder.',
    intro: 'Tippe auf die Karte zum Umdrehen. Wisch nach rechts (✓ Kann ich) oder nach links (↺ Noch mal) – oder nimm die Knöpfe. Wörter, die du noch übst, kommen in der Runde und an den nächsten Tagen wieder. Dein Stand gilt auch auf den Wörter-Seiten. Tastatur: ← → wischen, Leertaste umdrehen, S vorlesen, Z rückgängig.',
    optionsLabel: 'Niveau',
    options: [{ id: 'a1', label: 'A1' }, { id: 'a2', label: 'A2 (Alltag + DTZ)' }, { id: 'b1', label: 'B1' }, { id: 'b2', label: 'B2' }, { id: 'c1', label: 'C1' }],
    routeOpts: LVS,
    againLabel: 'Nächste 20',
    next: [['#meine-woerter', 'Meine Wörter'], ['#spiele/artikel', 'Der, die, das – Wisch!']],
    autoStart: () => true,
    start(api, opt) {
      const el = api.el, sr = document.querySelector('.sp-play .sp-sr');
      let lv = null, cards = [], byId = {}, R = null, RS = {}, cur = null, flipped = false, busy = false, gest = false, undo = [], toastT = 0, showTr = false;
      const S = kk();
      const say = t => { if (sr) { sr.textContent = ''; setTimeout(() => { sr.textContent = t; }, 30); } };
      const setHash = l => { try { history.replaceState(null, '', '#spiele/karteikarten/' + l); } catch {} };
      const lvOfStore = ix => { const o = String((DM.store && DM.store.level) || 'A1').toLowerCase().replace('a0', 'a1'); return ix.levels[o] ? o : 'a1'; };
      // scr: screen token - a pending animation timer never draws into a screen that has changed in the meantime
      let scr = 0;
      const fail = () => { scr++; el.innerHTML = `<div class="kk-c"><p>Die Karten konnten nicht geladen werden. Bitte prüfe die Internetverbindung.</p><button type="button" class="dm-btn" id="kk-retry">Nochmal versuchen</button></div>`; el.querySelector('#kk-retry').onclick = () => begin(lv || opt); };
      const stageAlive = () => document.body.contains(el) && el.querySelector('.kk-card,.kk-c,.kk-done');

      async function begin(want) {
        scr++; el.innerHTML = '<p class="kk-c" aria-busy="true">Karten werden geladen …</p>';
        let ix; try { ix = await getIndex(); } catch { return fail(); }
        if (want && ix.levels[want]) return play(want);
        if (S.lv && ix.levels[S.lv]) return play(S.lv);
        choose(ix);
      }
      // B1 – level choice (first time, or via "A1 ▾")
      function choose(ix) {
        scr++;
        hideToast();
        const pre = lv || S.lv || lvOfStore(ix), avail = LVS.filter(l => ix.levels[l]);
        const lc = knownCount(pre);
        el.innerHTML = `<div class="kk-c"><p class="kk-sub">Karteikarten · Welches Niveau?</p>
          <div class="kk-chips" role="group" aria-label="Niveau">${avail.map(l => { const n = ix.levels[l].n, k = knownCount(l); return `<button type="button" class="kk-chip" data-lv="${l}" aria-current="${l === pre}" aria-label="${LAB[l]}${l === 'a2' ? ' (Alltag und DTZ)' : ''}: ${k} von ${n} Wörtern gelernt"><b>${LAB[l]}</b><small>${k}/${n}</small><span class="kk-mini" aria-hidden="true"><i style="width:${Math.round(k / n * 100)}%"></i></span></button>`; }).join('')}</div>
          <p class="dm-small">A2 = Alltag + DTZ · ein Tipp startet sofort</p>
          ${lc ? `<p><button type="button" class="kk-link" id="kk-learned">Gelernte Wörter ${LAB[pre]} (${lc}) ansehen ›</button></p>` : ''}</div>`;
        el.querySelectorAll('.kk-chip').forEach(b => b.onclick = () => { gest = true; play(b.dataset.lv); });
        const lb = el.querySelector('#kk-learned'); if (lb) lb.onclick = () => learned(pre);
      }
      async function play(l) {
        scr++; el.innerHTML = '<p class="kk-c" aria-busy="true">Karten werden geladen …</p>';
        try { await loadLevel(l, tlOf()); } catch { lv = l; return fail(); }
        lv = l; S.lv = l; setHash(l);
        cards = DATA[l].cards; byId = {}; cards.forEach(c => { byId[c.id] = c; });
        pull(l, cards); save();
        if (DM.ttsReady) await Promise.race([DM.ttsReady, new Promise(r => setTimeout(r, 3000))]);
        // back from the level choice or the word list to the same level: the open round goes on
        const o = RS[l]; if (o !== R) undo = [];
        if (o && o.q.length && o.sw < MAXSW) { R = o; frame(); R.seen[R.q[0]]--; show(false); return; }
        round();
      }
      // round: due cards first (max 10), then new ones (max 10), the other kind fills up to 20; more than 30 due: reviews only
      function round(auto) {
        const d = S.d, t = today(), ent = c => d[lv + '|' + c.id];
        const due = cards.filter(c => { const e = ent(c); return e && e[0] !== null && e[0] < 5 && e[1] <= t; }).sort((a, b) => ent(a)[1] - ent(b)[1]);
        const fresh = cards.filter(c => { const e = ent(c); return !e || e[0] === null; });
        let q;
        if (due.length > 30) q = due.slice(0, ROUND);
        else { const nd = Math.min(10, due.length), nn = Math.min(10, fresh.length); q = [...due.slice(0, Math.min(due.length, nd + 10 - nn)), ...fresh.slice(0, Math.min(fresh.length, nn + 10 - nd))]; }
        R = RS[lv] = { lv, q: q.map(c => c.id), total: q.length, done: 0, sw: 0, left: {}, seen: {}, ok: [], again: [] };
        undo = [];
        if (!q.length) return end(true);
        frame(); show(auto);
      }
      function frame() {
        scr++;
        el.innerHTML = `<div class="kk-top"><button type="button" class="kk-lv" aria-label="Niveau ${LAB[lv]} – wechseln">${LAB[lv]} ▾</button><div class="kk-bar" aria-hidden="true"><i></i></div><span class="kk-n"></span>
            <details class="kk-set"><summary aria-label="Einstellungen">⚙</summary><div class="kk-pop">
              <label><input type="checkbox" id="kk-ap"${S.ap === false ? '' : ' checked'}> Wort automatisch vorlesen</label>
              <label>Übersetzung <select id="kk-tl"><option value="">keine</option>${Object.keys(LANG).map(k => `<option value="${k}"${tlOf() === k ? ' selected' : ''}>${LANG[k]}</option>`).join('')}</select></label>
              <button type="button" id="kk-ls">Gelernte Wörter ansehen</button></div></details></div>
          <div class="kk-stage"><div class="kk-card"><button type="button" class="kk-face" aria-describedby="kk-help"></button><button type="button" class="kk-say" aria-label="Vorlesen">🔊</button><span class="kk-stamp kk-stamp-r" aria-hidden="true">✓ KANN ICH</span><span class="kk-stamp kk-stamp-l" aria-hidden="true">↺ NOCH MAL</span></div></div>
          <div class="kk-tools" hidden></div>
          <div class="kk-btns"><button type="button" class="kk-l">↺ Noch mal</button><button type="button" class="kk-r">✓ Kann ich</button></div>
          <p class="kk-hint" aria-hidden="true"><span>← wischen</span><span>wischen →</span></p>
          <p class="sp-sr" id="kk-help">Tippen, Leertaste oder Enter: umdrehen. Pfeil rechts: kann ich. Pfeil links: noch mal. S: vorlesen. Z: rückgängig.</p>
          <p class="kk-foot dm-small"></p>`;
        el.querySelector('.kk-lv').onclick = () => getIndex().then(choose, fail);
        el.querySelector('#kk-ls').onclick = () => learned(lv);
        el.querySelector('#kk-ap').onchange = e => { S.ap = e.target.checked; save(); };
        el.querySelector('#kk-tl').onchange = async e => { S.tl = e.target.value; save(); try { await loadLevel(lv, S.tl); } catch {} draw(); };
        el.querySelector('.kk-l').onclick = () => decide('l');
        el.querySelector('.kk-r').onclick = () => decide('r');
        el.querySelector('.kk-say').onclick = () => speakCur(true);
        bindSwipe(el.querySelector('.kk-card'));
      }
      const card = () => el.querySelector('.kk-card');
      function show(auto) {
        cur = byId[R.q[0]]; flipped = false; showTr = false; busy = false;
        R.seen[cur.id] = (R.seen[cur.id] || 0) + 1;
        const c = card(); c.className = 'kk-card'; c.style.transform = ''; c.style.opacity = '';
        c.querySelectorAll('.kk-stamp').forEach(s => { s.style.opacity = 0; });
        draw();
        el.querySelector('.kk-bar i').style.width = Math.round(R.done / R.total * 100) + '%';
        el.querySelector('.kk-n').textContent = `${Math.min(R.done + 1, R.total)}/${R.total}`;
        el.querySelector('.kk-foot').textContent = `Heute: ${nK(S.day && S.day.d === today() ? S.day.n : 0)} · Gelernt ${LAB[lv]}: ${knownCount(lv)} von ${cards.length} · Ton: KI-Aufnahme oder Stimme deines Geräts`;
        const sb = el.querySelector('.kk-say');
        sb.classList.toggle('is-pulse', !gest);
        if (auto && S.ap !== false) speakCur(false);
        prefetch(byId[R.q[1]]); prefetch(byId[R.q[2]]);
      }
      function draw() {
        const c = cur, f = el.querySelector('.kk-face'), tools = el.querySelector('.kk-tools');
        const tl = tlOf(), tr = tl && (TR[lv + '.' + tl] || {})[c.id], hideTr = lv !== 'a1' && lv !== 'a2';
        const word = c.k === 'N' ? nounHtml(c.w) : c.k === 'F' ? phrase(c.w, !flipped) : esc(c.w);
        const long = plain(c.w).length > 16 ? ' is-long' : '';
        const n = R.q.length;
        if (!flipped) {
          f.innerHTML = `<span class="kk-kind">${KIND[c.k] || ''}</span>${c.img ? `<img class="kk-img" src="${esc(c.img)}" alt="" width="120" height="120" decoding="async">` : ''}<span class="kk-w${long}" lang="de">${word}</span><span class="kk-tap" aria-hidden="true">Tippen = umdrehen ⟲</span>`;
          f.setAttribute('aria-label', `Karte ${R.done + 1} von ${R.total}, noch ${n}. ${KIND[c.k] || ''}: ${plain(c.w, c.k === 'F')}${c.k === 'F' ? ' …' : ''}. Vorderseite.`);
          tools.hidden = true; tools.innerHTML = '';
        } else {
          const trHtml = tr && (!hideTr || showTr) ? `<span class="kk-tr" lang="${tl}" dir="${tl === 'ar' || tl === 'fa' ? 'rtl' : 'ltr'}">${esc(tr)}</span>` : '';
          f.innerHTML = `<span class="kk-kind">${KIND[c.k] || ''} · Rückseite</span><span class="kk-w${long}" lang="de">${word}</span>${trHtml}${c.f ? `<span class="kk-f" lang="de">${esc(plain(c.f))}</span>` : ''}<span class="kk-b" lang="de">${esc(c.b)}</span>${c.e ? `<span class="kk-e" lang="de">${esc(c.e)}</span>` : ''}`;
          f.setAttribute('aria-label', `Rückseite: ${plain(c.w)}. ${tr && (!hideTr || showTr) ? 'Übersetzung: ' + tr + '. ' : ''}${c.f ? plain(c.f) + '. ' : ''}Beispiel: ${c.b}${c.e ? ' Erklärung: ' + c.e : ''}`);
          const inF = !!fhFind(c);
          tools.innerHTML = `${tr && hideTr && !showTr ? '<button type="button" id="kk-trb">Übersetzung zeigen</button>' : ''}${window.DMWoerter ? DMWoerter.star({ w: plain(c.w), f: plain(c.f || ''), b: c.b }) : ''}${window.DMFehler ? `<button type="button" id="kk-fh"${inF ? ' disabled' : ''}>${inF ? '✓ Im Fehlerheft' : 'Ins Fehlerheft'}</button>` : ''}`;
          tools.hidden = !tools.innerHTML;
          const tb = tools.querySelector('#kk-trb'); if (tb) tb.onclick = () => { showTr = true; draw(); f.focus(); };
          const fb = tools.querySelector('#kk-fh');
          if (fb) fb.onclick = () => { DMFehler.add({ ...fhItem(c), src: 'Spiel: Wörter wischen' }); fb.disabled = true; fb.textContent = '✓ Im Fehlerheft'; };
        }
        el.querySelector('.kk-say').setAttribute('aria-label', flipped ? 'Beispielsatz vorlesen' : 'Wort vorlesen');
        el.querySelector('.kk-stamp-r').textContent = firstSight() ? '✓ KENNE ICH SCHON' : '✓ KANN ICH';
      }
      const firstSight = () => { const e = S.d[lv + '|' + cur.id]; return (!e || e[0] === null) && R.seen[cur.id] === 1 && !flipped; };
      function flip() {
        if (busy || !cur) return;
        gest = true; flipped = !flipped;
        const f = el.querySelector('.kk-face'), cls = reduce() ? 'is-fade' : 'is-flip';
        f.classList.remove('is-flip', 'is-fade'); void f.offsetWidth; f.classList.add(cls);
        const my = scr; setTimeout(() => { if (my === scr && el.querySelector('.kk-face')) draw(); }, reduce() ? 0 : 140);
        setTimeout(() => f.classList.remove(cls), reduce() ? 130 : 300);
        if (flipped && S.ap !== false) speakCur(false, true);
      }
      function speakCur(manual, back) {
        if (!cur || !DM.speak) return;
        const b = back !== undefined ? back : flipped, text = b ? backText(cur) : frontText(cur), key = b ? backKey(cur) : frontKey(cur);
        const btn = el.querySelector('.kk-say'); if (btn) btn.classList.remove('is-pulse');
        if (manual) gest = true;
        DM.speak(text, key ? { key } : {});
      }
      // mistake notebook entry of a card (same q/a for the button and for "Noch mal", so DMFehler dedupes by id)
      const fhItem = c => ({ q: `${KIND[c.k] || 'Wort'}: ${plain(c.w, c.k === 'F')}${c.k === 'F' ? ' …' : ''}`, a: `${plain(c.w)}${c.f ? ' – ' + plain(c.f) : ''}`, hint: c.b, level: LAB[lv], speak: plain(c.w) });
      const fhFind = c => { if (!window.DMFehler || !DMFehler.list) return null; const it = fhItem(c), n = s => String(s || '').replace(/\s+/g, ' ').trim(); return DMFehler.list().find(i => n(i.q) === n(it.q) && n(i.a) === n(it.a)) || null; };
      // decision: 'r' = kann ich, 'l' = noch mal
      function decide(dir, fromSwipe) {
        if (busy || !cur || !R) return;
        busy = true; gest = true;
        const c = cur, k = lv + '|' + c.id, t = today(), e0 = S.d[k];
        undo.push({ k, e: e0 ? [...e0] : undefined, pv: STORE[c.src] ? pageGet(c) : undefined, c, R: JSON.parse(JSON.stringify(R)), day: S.day ? { ...S.day } : undefined });
        if (undo.length > 5) undo.shift();
        const first = firstSight();
        let e = e0 ? [...e0] : [null, t, 0, undefined], stampTxt;
        e[2] = (e[2] || 0) + 1;
        R.sw++;
        S.day = S.day && S.day.d === t ? { d: t, n: S.day.n + 1 } : { d: t, n: 1 };
        if (dir === 'r') {
          if (first) { e[0] = -1; e[1] = t + 21; stampTxt = 'Kenne ich schon'; }
          else if (e[0] === -1) { e[0] = 5; stampTxt = 'Gelernt'; }
          else { const nb = (e[0] === null ? 0 : e[0]) + 1; if (nb > 4) e[0] = 5; else { e[0] = nb; e[1] = t + IV[nb]; } stampTxt = 'Gelernt'; }
          S.d[k] = e;
          if (known(e)) push(lv, c, 1);
          R.q.shift(); R.done++;
          R.ok = R.ok.filter(x => x !== c.id).concat(c.id); R.again = R.again.filter(x => x !== c.id);
        } else {
          e[0] = e[0] !== null && e[0] !== 0 ? 1 : 0;
          const n = R.left[c.id] = (R.left[c.id] || 0) + 1;
          R.q.shift();
          if (n < 3) { e[1] = t; R.q.splice(Math.min(R.q.length, n === 1 ? 4 : 8), 0, c.id); } else { e[1] = t + 1; R.done++; }
          S.d[k] = e; push(lv, c, 0);
          if (window.DMFehler) {
            const had = !!fhFind(c);
            DMFehler.add({ ...fhItem(c), src: 'Wörter wischen ' + LAB[lv] });
            if (!had) undo[undo.length - 1].fh = true; // new entry: "Rückgängig" takes it out again
          }
          R.again = R.again.filter(x => x !== c.id).concat(c.id); R.ok = R.ok.filter(x => x !== c.id);
        }
        save();
        try { navigator.vibrate && navigator.vibrate(10); } catch {}
        const left = R.q.length, over = !left || R.sw >= MAXSW;
        say(`${dir === 'r' ? (first ? 'Kenne ich schon' : 'Gelernt') : 'Noch mal'}: ${plain(c.w)}. ${over ? 'Runde fertig.' : `Noch ${nK(left)}.`}`);
        toast(dir !== 'r' ? 'Kommt noch mal' : stampTxt === 'Kenne ich schon' ? 'Kenne ich schon ✓' : 'Gelernt ✓');
        // the next word is read right inside this tap/swipe handler (iOS only plays sound started by a gesture)
        if (!over && S.ap !== false) { cur = byId[R.q[0]]; speakCur(false, false); cur = c; }
        const cd = card(), st = cd.querySelector(dir === 'r' ? '.kk-stamp-r' : '.kk-stamp-l');
        if (dir === 'r') st.textContent = first ? '✓ KENNE ICH SCHON' : '✓ KANN ICH';
        st.style.opacity = 1; cd.querySelector(dir === 'r' ? '.kk-stamp-l' : '.kk-stamp-r').style.opacity = 0;
        const my = scr, after = () => { if (my !== scr || !stageAlive()) return; over ? end() : show(false); };
        if (reduce()) { cd.className = 'kk-card is-rm'; cd.style.opacity = '0'; setTimeout(after, 120); return; }
        if (!fromSwipe) cd.style.transform = '';
        void cd.offsetWidth;
        cd.className = 'kk-card is-fly';
        cd.style.transform = `translate(${dir === 'r' ? 130 : -130}%, 10px) rotate(${dir === 'r' ? 18 : -18}deg)`; cd.style.opacity = '0';
        setTimeout(after, 220);
      }
      function doUndo() {
        scr++;
        const u = undo.pop();
        if (!u) return;
        if (u.e) S.d[u.k] = u.e; else delete S.d[u.k];
        if (STORE[u.c.src]) pagePut(u.c, u.pv);
        if (u.fh) { const it = fhFind(u.c); if (it) DMFehler.remove(it.id); }
        R = RS[lv] = u.R; R.seen[u.c.id]--; S.day = u.day; save(); hideToast();
        if (!el.querySelector('.kk-card')) frame();
        show(false);
        say(`Rückgängig: ${plain(u.c.w)} ist wieder da.`);
        el.querySelector('.kk-face').focus({ preventScroll: true });
      }
      function toast(txt) {
        hideToast();
        const t = document.createElement('div'); t.className = 'kk-toast'; t.setAttribute('role', 'status');
        t.innerHTML = `<span>${esc(txt)}</span><button type="button">Rückgängig</button>`;
        t.querySelector('button').onclick = doUndo;
        document.body.appendChild(t);
        toastT = setTimeout(hideToast, 4000);
      }
      function hideToast() { clearTimeout(toastT); document.querySelectorAll('.kk-toast').forEach(t => t.remove()); }
      // B3 – end of round
      function end(nothing) {
        scr++;
        hideToast();
        const k = knownCount(lv), n = cards.length;
        api.save({ score: k });
        el.innerHTML = `<div class="kk-c kk-done sp-done">${nothing
          ? `<p class="kk-endbig"><b>Für heute ist alles geübt!</b><br>Du kannst ${k} von ${n} ${LAB[lv]}-Wörtern. Morgen sind wieder Wörter fällig.</p>`
          : `<p class="kk-endbig"><b>✓ ${R.ok.length} gewusst · ↺ ${R.again.length} kommen wieder</b><br>Du kannst jetzt ${k} von ${n} ${LAB[lv]}-Wörtern.</p>`}
          <p class="dm-small">Heute: ${nK(S.day && S.day.d === today() ? S.day.n : 0)}</p>
          <div class="ch-actions">${nothing ? '' : '<button type="button" class="dm-btn ch-go" id="kk-more">Nächste 20</button>'}<a class="dm-btn dm-btn-quiet" href="#spiele">Fertig</a></div>
          <p><button type="button" class="kk-link" id="kk-lvs">Anderes Niveau</button> · <button type="button" class="kk-link" id="kk-ls2">Gelernte Wörter (${k})</button></p>
          ${undo.length ? '<p class="dm-small">Taste Z: letzten Wisch rückgängig machen</p>' : ''}</div>`;
        const m = el.querySelector('#kk-more'); if (m) { m.onclick = () => { gest = true; round(true); }; m.focus({ preventScroll: true }); }
        el.querySelector('#kk-lvs').onclick = () => getIndex().then(choose, fail);
        el.querySelector('#kk-ls2').onclick = () => learned(lv);
        if (!nothing && R.ok.length) DM.celebrate && DM.celebrate(el.querySelector('.kk-done'));
        say(el.querySelector('.kk-endbig').textContent);
      }
      // B4 – learned words: bring back one by one, reset all (with confirmation and a way back)
      async function learned(l) {
        scr++;
        hideToast();
        try { await loadLevel(l, tlOf()); } catch { return fail(); }
        const all = DATA[l].cards, d = S.d;
        const list = all.filter(c => known(d[l + '|' + c.id]));
        el.innerHTML = `<div class="kk-learned"><h2>Gelernte Wörter ${LAB[l]} (${list.length})</h2>
          <p class="dm-small">„Zurückholen“ legt ein Wort wieder in deine Übungsrunden. Nichts geht verloren.</p>
          ${list.length ? `<ul class="kk-list">${list.map(c => `<li><span lang="de">${esc(plain(c.w))}</span><button type="button" data-id="${esc(c.id)}" aria-label="${esc(plain(c.w))} zurückholen">Zurückholen</button></li>`).join('')}</ul>` : '<p>Noch keine gelernten Wörter.</p>'}
          <div class="ch-actions"><button type="button" class="dm-btn ch-go" id="kk-back">Weiter üben</button></div>
          ${list.length ? '<p><button type="button" class="kk-link" id="kk-reset">Alles zurücksetzen</button></p>' : ''}
          ${S.bak && S.bak.lv === l ? '<p><button type="button" class="kk-link" id="kk-unreset">Zurücksetzen rückgängig machen</button></p>' : ''}</div>`;
        el.querySelectorAll('.kk-list button').forEach(b => b.onclick = () => {
          const c = all.find(x => x.id === b.dataset.id), k = l + '|' + c.id, e = d[k] || [];
          d[k] = [0, today(), e[2] || 0, e[3]]; push(l, c, 0); save();
          b.closest('li').remove(); say(`${plain(c.w)} ist wieder in den Übungsrunden.`);
        });
        el.querySelector('#kk-back').onclick = () => { gest = true; play(l); };
        const rs = el.querySelector('#kk-reset');
        if (rs) rs.onclick = () => {
          if (!confirm(`Alle ${LAB[l]}-Wörter wieder auf „neu“ setzen? Du kannst das danach rückgängig machen.`)) return;
          const bak = {};
          Object.keys(d).forEach(k => { if (k.startsWith(l + '|')) { bak[k] = d[k]; d[k] = [null, 0, 0, d[k][3]]; } });
          S.bak = { lv: l, d: bak }; save(); learned(l);
        };
        const ur = el.querySelector('#kk-unreset');
        if (ur) ur.onclick = () => { Object.assign(d, S.bak.d); delete S.bak; save(); learned(l); };
        el.querySelector('h2').setAttribute('tabindex', '-1'); el.querySelector('h2').focus({ preventScroll: true });
      }
      // swipe: the whole card follows the finger; a tap (< 8 px, < 300 ms) turns it (native click on the face button)
      let supp = false;
      function bindSwipe(cd) {
        let s = null;
        const thr = () => Math.min(110, cd.offsetWidth * 0.28);
        const stamps = dx => { const o = Math.min(1, Math.abs(dx) / thr()); cd.querySelector('.kk-stamp-r').style.opacity = dx > 0 ? o : 0; cd.querySelector('.kk-stamp-l').style.opacity = dx < 0 ? o : 0; };
        // with pointer capture the click lands on the card wrapper: tap and Enter/Space on the face both arrive here
        let lastTap = 0;
        cd.addEventListener('click', e => { if (e.target.closest('.kk-say') || performance.now() - lastTap < 500) return; if (supp) { supp = false; return; } flip(); });
        const back = () => { cd.className = 'kk-card is-back'; cd.style.transform = ''; stamps(0); };
        cd.addEventListener('pointerdown', e => {
          if (busy || e.target.closest('.kk-say') || (e.pointerType === 'mouse' && e.button !== 0)) return;
          s = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, dy: 0, mode: null, pts: [[e.clientX, performance.now()]] };
          gest = true; cd.className = 'kk-card';
        });
        cd.addEventListener('pointermove', e => {
          if (!s || e.pointerId !== s.id) return;
          s.dx = e.clientX - s.x; s.dy = e.clientY - s.y;
          const now = performance.now(); s.pts.push([e.clientX, now]); while (s.pts.length > 2 && now - s.pts[0][1] > 100) s.pts.shift();
          if (!s.mode && Math.hypot(s.dx, s.dy) >= 8) s.mode = Math.abs(s.dy) > Math.abs(s.dx) ? 'v' : 'h';
          if (s.mode === 'v') { supp = true; setTimeout(() => { supp = false; }, 350); back(); s = null; return; }
          if (s.mode === 'h' && !s.cap) { s.cap = true; try { cd.setPointerCapture(e.pointerId); } catch {} }
          if (s.mode === 'h') { cd.style.transform = `translate(${s.dx}px, ${s.dy * 0.15}px) rotate(${Math.max(-15, Math.min(15, s.dx / 14))}deg)`; stamps(s.dx); }
        });
        const up = e => {
          if (!s || e.pointerId !== s.id) return;
          const g = s; s = null;
          const moved = Math.hypot(g.dx, g.dy) >= 8 || performance.now() - g.t > 300;
          if (moved) { supp = true; setTimeout(() => { supp = false; }, 350); }
          // a tap (< 8 px, < 300 ms) turns the card here; the browser's own click is then ignored (no double turn)
          if (!moved && !g.mode && e.type === 'pointerup') { lastTap = performance.now(); flip(); return; }
          if (g.mode !== 'h' || e.type === 'pointercancel') { if (g.mode) back(); return; }
          const p0 = g.pts[0], p1 = g.pts[g.pts.length - 1], v = Math.abs(p1[0] - p0[0]) / Math.max(1, p1[1] - p0[1]);
          if (Math.abs(g.dx) >= thr() || (v > 0.6 && Math.abs(g.dx) > 40)) decide(g.dx > 0 ? 'r' : 'l', true);
          else back();
        };
        cd.addEventListener('pointerup', up); cd.addEventListener('pointercancel', up);
      }
      const onKey = e => {
        if (!document.body.contains(el)) { document.removeEventListener('keydown', onKey); hideToast(); return; }
        if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.closest('.kk-set')) return;
        const k = e.key;
        if ((k === 'z' || k === 'Z') && undo.length) { e.preventDefault(); doUndo(); return; }
        if (!el.querySelector('.kk-card') || !cur) return;
        if (k === 'ArrowRight') { e.preventDefault(); decide('r'); }
        else if (k === 'ArrowLeft') { e.preventDefault(); decide('l'); }
        else if ((k === ' ' || k === 'Enter') && !(e.target.tagName === 'BUTTON' || e.target.tagName === 'A')) { e.preventDefault(); flip(); }
        else if (k === 's' || k === 'S') { e.preventDefault(); speakCur(true); }
      };
      document.addEventListener('keydown', onKey);
      window.addEventListener('hashchange', hideToast, { once: true });
      begin(LVS.includes(opt) ? opt : null);
    }
  });
})();
