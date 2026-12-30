/* Tap-to-translate in the reading books (loaded with the "lesen" group, used by lesebuch.js -> chapter()).
   One tap on a word opens a small panel at the bottom: word (→ dictionary form), its translation, the German explanation
   of a marked word, and the translation of the whole sentence. The next word only changes the content; the same word again,
   a tap elsewhere, ✕ or Escape closes. There is no other mode. A tap before the book file is there is remembered and
   answered when it has arrived; after a failed download the same word (or the internet coming back) tries again. All translations are finished files (no online translator,
   nothing is sent anywhere):
     lesebuch-tr/<book>.json          { de: [sentence …], lem: [dictionary form …], ch: { "1": [ [unit no., [word -> lem no. | -1 = name]] … per paragraph ] } }
     lesebuch-tr/<book>.<lang>.json   { s: [sentence …], w: [word …] }      same order as de / lem
   Built by tools/lesebuch-tr/build.py. WORD must count the same words as WORD in tools/lesebuch-tr/extract.py.
   Language: own choice in the books (DM.store.lesebuch.lang) > language of the site > language of the device (not saved,
   not English: many learners have an English phone) > asked once at the first tap (eight buttons, 🌐 opens them again).
   Keyboard: the text is one tab stop, arrow keys go to the next word / sentence, Enter translates. */
(function () {
  'use strict';
  const DM = window.DM, x = DM.esc, V = '20261230h';
  const BOOKS = /*books*/['a1a2', 'b1', 'ck-a1a2', 'ck-b1', 'fb-a1a2', 'fb-b1', 'fe-a1a2', 'fe-b1', 'fe-b2', 'fe-c1']/*end*/;   // written by tools/lesebuch-tr/build.py
  const LANGS = { en: 'English', uk: 'Українська', ru: 'Русский', ar: 'العربية', fa: 'فارسی', tr: 'Türkçe', es: 'Español', it: 'Italiano' };
  /* second line of the note above the text; the first line is always German */
  const HINT = {
    en: 'Tap a word to see the translation.', uk: 'Натисни на слово, щоб побачити переклад.', ru: 'Нажми на слово, чтобы увидеть перевод.',
    ar: 'اضغط على أي كلمة لترى الترجمة.', fa: 'روی یک کلمه بزن تا ترجمه را ببینی.', tr: 'Çeviriyi görmek için bir kelimeye dokun.',
    es: 'Toca una palabra para ver la traducción.', it: 'Tocca una parola per vedere la traduzione.'
  };
  const OFF = {
    de: 'Die Übersetzung lädt gerade nicht. Prüf bitte dein Internet und tippe noch einmal.',
    en: 'The translation is not loading. Please check your internet and tap again.', uk: 'Переклад не завантажується. Перевір інтернет і натисни ще раз.', ru: 'Перевод не загружается. Проверь интернет и нажми ещё раз.',
    ar: 'الترجمة لا تظهر الآن. تحقّق من الإنترنت ثم اضغط مرة أخرى.', fa: 'ترجمه الان باز نمی‌شود. اینترنتت را بررسی کن و دوباره بزن.', tr: 'Çeviri yüklenmiyor. İnternetini kontrol et ve tekrar dokun.',
    es: 'La traducción no se carga. Comprueba tu conexión a internet y toca otra vez.', it: 'La traduzione non si carica. Controlla la connessione a internet e tocca di nuovo.'
  };
  const WAITING = { de: 'Einen Moment …', en: 'One moment …', uk: 'Хвилинку …', ru: 'Минутку …', ar: 'لحظة …', fa: 'یک لحظه …', tr: 'Bir saniye …', es: 'Un momento …', it: 'Un momento …' };
  const MINE = { en: 'My language:', uk: 'Моя мова:', ru: 'Мой язык:', ar: 'لغتي:', fa: 'زبان من:', tr: 'Dilim:', es: 'Mi idioma:', it: 'La mia lingua:' };
  const dir = l => (l === 'ar' || l === 'fa' ? 'rtl' : 'ltr');
  const WORD = /[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu;
  const css = `
.lb-trbar{margin:0 0 14px;padding:10px 12px;border:2px solid var(--dm-line);border-radius:var(--dm-r);background:var(--dm-surface);line-height:1.4}
.lb-trbar p{margin:0;font-weight:700}
.lb-trbar p+p{margin-top:4px;font-weight:400}
.lb-w{cursor:pointer;border-radius:3px}
.lb-s-on{background:color-mix(in srgb,var(--dm-tinte) 10%,transparent)}
.lb-w.lb-w-on{background:var(--dm-tinte);color:#fff}
@media (hover:hover){.lb-w:hover{background:color-mix(in srgb,var(--dm-tinte) 18%,transparent)}.lb-w.lb-w-on:hover{background:var(--dm-tinte)}}
@media (hover:none){.lb-tr-t,body.lb-tr-on{cursor:pointer}}   /* iPhone: a tap on plain text or beside it counts as a click */
.lb-text,.lb-trp,body.lb-tr-on{-webkit-tap-highlight-color:transparent}
.lb-trp{position:fixed;left:0;right:0;bottom:0;z-index:1110;box-sizing:border-box;max-width:680px;max-height:50vh;margin:0 auto;overflow:auto;overscroll-behavior:contain;padding:6px 14px calc(12px + env(safe-area-inset-bottom,0px));border:2px solid var(--dm-tinte);border-bottom:0;border-radius:16px 16px 0 0;background:var(--dm-surface);color:var(--dm-ink);box-shadow:0 -6px 24px rgba(0,0,0,.18);font-size:calc(1rem * var(--dm-fs,1));cursor:auto}
.lb-trp[hidden]{display:none}
.lb-trp p{margin:0;line-height:1.4;overflow-wrap:anywhere}
.lb-trp-top{position:sticky;top:-6px;float:right;display:flex;gap:4px;margin:0 -6px 0 8px;background:var(--dm-surface);border-radius:22px}
.lb-trp-top button{width:44px;height:44px;padding:0;border:0;border-radius:50%;background:var(--dm-paper);color:var(--dm-ink);font-size:1.25rem;line-height:1;cursor:pointer}
.lb-trp-b .lb-trp-w{padding-top:8px;font-size:1.1em}
.lb-trp-w b{color:var(--dm-tinte)}
.lb-trp-t{font-size:1.25em;font-weight:700}
.lb-trp-t[dir=rtl]{clear:both}
.lb-trp-e{clear:both}
.lb-trp-b .lb-trp-s{clear:both;margin-top:8px;padding-top:8px;border-top:1px solid var(--dm-line);font-size:1.1em}
.lb-trp-l{clear:both;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:6px}
.lb-trp-l button{min-width:0;min-height:48px;padding:4px;border:2px solid var(--dm-line);border-radius:12px;background:var(--dm-surface);color:var(--dm-ink);font:inherit;font-size:1.1rem;cursor:pointer}
.lb-trp-l button[aria-pressed=true]{border-color:var(--dm-tinte);font-weight:700}
.lb-trp button:focus-visible,.lb-w:focus-visible{outline:3px solid var(--dm-tinte);outline-offset:2px}
.lb-page.lb-tr-open{padding-bottom:50vh}
body.lb-tr-on #site-helper,body.lb-tr-on .lw{display:none}
`;
  const cache = {};
  const get = f => cache[f] || (cache[f] = fetch(`lesebuch-tr/${f}.json?v=${V}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { delete cache[f]; throw e; }));
  const mem = () => { const m = DM.store; if (!m.lesebuch || typeof m.lesebuch !== 'object') m.lesebuch = {}; return m.lesebuch; };
  const lang = () => {
    const own = mem().lang, site = DM.hi18n && DM.hi18n.get();
    if (LANGS[own]) return own;
    if (LANGS[site]) return site;
    return (navigator.languages || [navigator.language]).map(l => String(l || '').slice(0, 2).toLowerCase()).find(l => l !== 'en' && LANGS[l]) || '';
  };

  /* text nodes of a paragraph that belong to the German text (not: name of the speaker, footnote number, explanation) */
  function textNodes(p) {
    const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.lb-who,.lb-tip,.lb-doc-h,.dm-vh,sup,.ui-tr') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const out = []; while (w.nextNode()) out.push(w.currentNode); return out;
  }
  /* wraps every word in <span class="lb-w" data-u="sentence" data-i="word">; false when text and data do not match */
  function wrap(p, units) {
    if (!units || !units.length || p.dataset.tr) return true;
    const want = []; units.forEach(([u, ws]) => ws.forEach((_, i) => want.push([u, i])));
    const nodes = textNodes(p);
    if (nodes.reduce((s, n) => s + (n.data.match(WORD) || []).length, 0) !== want.length) return false;
    let k = 0;
    nodes.forEach(n => {
      const f = document.createDocumentFragment(); let last = 0;
      for (const m of n.data.matchAll(WORD)) {
        f.append(n.data.slice(last, m.index));
        const s = document.createElement('span'); s.className = 'lb-w'; s.dataset.u = want[k][0]; s.dataset.i = want[k][1]; s.textContent = m[0];
        if (!want[k][1] && !n.parentElement.closest('.lb-fn')) { s.tabIndex = -1; s.setAttribute('role', 'button'); }
        k++;
        f.append(s); last = m.index + m[0].length;
      }
      f.append(n.data.slice(last)); n.replaceWith(f);
    });
    p.dataset.tr = '1';
    return true;
  }

  /* marked words: their explanation opens in the panel, not in the middle of the sentence (lesebuch.js looks for aria-controls) */
  function fold(main) {
    main.querySelectorAll('.lb-text').forEach(t => t.classList.add('lb-tr-t'));
    main.querySelectorAll('.lb-text .lb-fn[aria-controls]').forEach(b => { if (b.closest('.lb-rsol')) return; const t = document.getElementById(b.getAttribute('aria-controls')); t.hidden = true; b.dataset.tip = t.id; b.removeAttribute('aria-controls'); b.removeAttribute('aria-expanded'); });
  }
  const unfold = p => p.querySelectorAll('.lb-fn[data-tip]').forEach(b => { b.setAttribute('aria-controls', b.dataset.tip); b.setAttribute('aria-expanded', 'false'); delete b.dataset.tip; });

  /* state of the open chapter: u, i = sentence and word that are shown, at = time of the tap, is = 'wait' | 'ok' | 'err' (what the panel shows),
     tap = tap that came before the book file: { p: paragraph, x, y: place in it, fn: marked word } */
  let S = null;
  const panel = () => {
    let p = document.getElementById('lb-trp');
    if (!p) {
      p = document.createElement('section'); p.id = 'lb-trp'; p.className = 'lb-trp'; p.hidden = true; p.setAttribute('aria-label', 'Übersetzung'); p.dataset.noI18n = '';
      p.innerHTML = '<div class="lb-trp-top"><button type="button" data-a="lang" aria-label="Sprache ändern">🌐</button><button type="button" data-a="close" aria-label="Übersetzung schließen">✕</button></div><div class="lb-trp-b"></div>';
      const live = document.createElement('div'); live.id = 'lb-trv'; live.className = 'dm-vh'; live.setAttribute('role', 'status'); live.dataset.noI18n = '';   // always on the page, so screen readers read every new translation once
      document.body.append(p, live); p.addEventListener('click', onPanel);
    }
    return p;
  };
  const shown = () => { const p = document.getElementById('lb-trp'); return !!p && !p.hidden; };
  function close() {
    if (S) { S.u = S.i = S.tap = null; }   // also stops a translation that is still loading
    mark(null);
    if (!shown()) return;
    const p = panel(), focus = p.contains(document.activeElement);
    p.hidden = true; document.body.classList.remove('lb-tr-on'); document.getElementById('lb-trv').textContent = '';
    document.querySelectorAll('.lb-tr-open').forEach(e => e.classList.remove('lb-tr-open'));
    if (focus && S && S.stop && S.stop.isConnected) S.stop.focus({ preventScroll: true });
  }
  function mark(u, i) {
    document.querySelectorAll('.lb-w-on,.lb-s-on').forEach(e => e.classList.remove('lb-w-on', 'lb-s-on'));
    if (u == null) return null;
    const ws = [...S.main.querySelectorAll(`.lb-w[data-u="${u}"]`)];
    ws.forEach(w => w.classList.add('lb-s-on')); ws[i].classList.add('lb-w-on');
    return ws[i];
  }
  /* one tab stop in the text: the current word (a marked word is a button already). The first word of every sentence is a
     button for screen readers, which jump from element to element and do not see single words */
  const stopOf = w => w.closest('.lb-fn') || w;
  function stop(w) {
    const o = S.stop, e = stopOf(w); if (o === e) return e;
    if (o && o.matches('.lb-w')) { o.tabIndex = -1; if (o.dataset.i !== '0') { o.removeAttribute('tabindex'); o.removeAttribute('role'); } }
    if (e.matches('.lb-w')) { e.tabIndex = 0; e.setAttribute('role', 'button'); }
    return (S.stop = e);
  }
  /* a sentence in direct speech can end in the next unit: no single quotation mark in the translation */
  const quotes = t => t.replace(/^["“„«]([^"“”„«»]*)$/, '$1').replace(/^([^"“”„«»]*)["”“»]([.,!?؟،]*)$/, '$1$2');

  const wait = () => { const l = lang() || 'de'; return `<p class="lb-trp-w" lang="${l}" dir="${dir(l)}">${WAITING[l]}</p>`; };
  const explain = fn => { const t = fn && document.getElementById(fn.dataset.tip); return t ? `<p class="lb-trp-e" lang="de">${x(t.textContent)}</p>` : ''; };
  const offline = () => { const l = lang() || 'de'; return `<p class="lb-trp-s" dir="${dir(l)}" lang="${l}">${OFF[l]}</p>`; };
  function put(html, is) {
    const p = panel(), b = p.querySelector('.lb-trp-b'); S.is = is; b.innerHTML = html; document.getElementById('lb-trv').innerHTML = html.replace(/<div class="lb-trp-l">.*/, '');
    p.querySelector('[data-a=lang]').hidden = !!S.tap || !!b.querySelector('.lb-trp-l');
    p.hidden = false; p.scrollTop = 0; document.body.classList.add('lb-tr-on'); S.main.classList.add('lb-tr-open');
    if (S.kb && b.querySelector('.lb-trp-l')) (b.querySelector('[aria-pressed=true]') || b.querySelector('[data-tl]')).focus({ preventScroll: true });
    place();
  }
  async function show(w, pick) {
    const me = S, u = +w.dataset.u, i = +w.dataset.i, l = lang(); S.u = u; S.i = i; S.w = w; S.is = 'wait';
    mark(u, i); stop(w);
    let tr = null, err = false;
    if (l && !pick) {
      const slow = setTimeout(() => { if (S === me && S.w === w && S.u != null) put(wait(), 'wait'); }, 400);
      try { tr = await get(`${S.id}.${l}`); } catch (e) { err = true; }
      clearTimeout(slow);
    }
    if (S !== me || S.w !== w || S.u !== u) return;
    const n = S.words[u][i], form = w.textContent, lem = n < 0 ? '' : S.map.lem[n], expl = explain(w.closest('.lb-fn'));
    if (!l || pick) put(`<p class="lb-trp-w" lang="${l || 'de'}" dir="${dir(l)}">${MINE[l] || 'Meine Sprache:'}</p>${pick ? '' : expl}<div class="lb-trp-l">${Object.keys(LANGS).map(k => `<button type="button" data-tl="${k}" lang="${k}"${pick ? ` aria-pressed="${k === l}"` : ''}>${LANGS[k]}</button>`).join('')}</div>`, 'ok');
    else {
      const noun = lem.endsWith(' ' + form), note = lem.replace(/ \([^)]*\)$/, ''), sense = note !== lem && (note === form || note.endsWith(' ' + form)),   // "Frau (Anrede)": only the entry, not "Frau → Frau (Anrede)"
        same = noun || sense || lem.toLowerCase() === form.toLowerCase();   // "Dann" at the start of a sentence: no "→ dann"
      const head = `<p class="lb-trp-w" lang="de"><b>${x(noun || sense ? lem : form)}</b>${lem && !same ? ` → ${x(lem)}` : n < 0 && !/^\d/.test(form) ? ' (Name)' : ''}</p>`;
      if (err) put(head + expl + offline(), 'err');
      else put(`${head}${n < 0 ? '' : `<p class="lb-trp-t" dir="${dir(l)}" lang="${l}">${x(tr.w[n])}</p>`}${expl}<p class="lb-trp-s" dir="${dir(l)}" lang="${l}">${x(quotes(tr.s[u]))}</p>`, 'ok');
    }
  }
  /* the tapped sentence stays visible above the panel: the panel gives way first (it scrolls inside), then the page moves */
  function place() {
    const w = S.w, p = panel(), top = (document.querySelector('header.dm-header') || document.body).getBoundingClientRect(), head = Math.max(0, Math.min(top.bottom, 90)) + 8;
    if (S.tap) {   // no words yet: only keep the tapped place visible
      p.style.maxHeight = ''; const y = S.tap.p.getBoundingClientRect().top + S.tap.y + 20 - (innerHeight - p.offsetHeight);
      if (y > 1) scrollBy({ top: y }); return;
    }
    const r = [...S.main.querySelectorAll('.lb-s-on')].map(e => e.getBoundingClientRect()), a = Math.min(...r.map(q => q.top)), b = Math.max(...r.map(q => q.bottom));
    p.style.maxHeight = p.querySelector('.lb-trp-l') ? '66vh' : `${Math.round(Math.max(Math.min(innerHeight / 2, innerHeight - head - (b - a) - 12), 150))}px`;
    const limit = innerHeight - p.offsetHeight - 10; let y = 0;
    if (b - a > limit - head) { const q = w.getBoundingClientRect(); y = q.top < head + 20 ? q.top - head - 20 : q.bottom > limit ? q.bottom - limit : 0; }   // very long sentence: at least the word
    else if (b > limit) y = b - limit; else if (a < head) y = a - head;
    if (Math.abs(y) > 1) scrollBy({ top: y, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }
  function onPanel(ev) {
    const b = ev.target.closest('button'); if (!b || !S) return;
    S.kb = ev.detail === 0;
    if (b.dataset.a === 'close') close();
    else if (!S.w) return;
    else if (b.dataset.a === 'lang') show(S.w, true);
    else { mem().lang = b.dataset.tl; DM.save(); const h = S.main.querySelector('.lb-trbar'); if (h) h.outerHTML = bar(S.id); if (S.kb) S.stop.focus({ preventScroll: true }); show(S.w); }
  }

  /* word under the finger; a tap between two words or lines takes the nearest word (up to 24 px) */
  function wordAt(ev) {
    const t = ev.target, w = t.closest('.lb-w'); if (w) return w;
    const fn = t.closest('.lb-fn'); if (fn && !ev.detail) return fn.querySelector('.lb-w');
    return inText(t) ? nearest(t.closest('.lb-text p') || t.closest('.lb-text'), ev) : null;
  }
  const inText = t => t.closest('.lb-text') && !t.closest('.lb-who,.lb-dir,.lb-doc-h,.lb-rsol,.lb-tip,a');
  function nearest(p, ev) {
    let best = null, d = 24;
    p.querySelectorAll('.lb-w').forEach(e => { for (const r of e.getClientRects()) { const q = Math.hypot(Math.max(r.left - ev.clientX, 0, ev.clientX - r.right), Math.max(r.top - ev.clientY, 0, ev.clientY - r.bottom)); if (q < d) { d = q; best = e; } } });
    return best;
  }
  /* the book file is not there yet: remember the place, answer at once, translate as soon as the words are known */
  function early(ev) {
    const t = ev.target, fn = t.closest('.lb-fn');
    if (!S.main.contains(t) || !inText(t)) { close(); return; }
    if (ev.detail && String(getSelection()).trim()) return;
    const p = t.closest('.lb-text p') || t.closest('.lb-text'), q = p.getBoundingClientRect(), key = !ev.detail && fn;
    const c = key ? fn.getBoundingClientRect() : { left: ev.clientX, top: ev.clientY };
    S.tap = { p, x: c.left - q.left, y: c.top - q.top, fn, key }; S.at = Date.now(); S.kb = !ev.detail;
    put(wait() + explain(fn), 'wait'); load();
  }
  function answer() {
    const t = S.tap; if (!t) return; S.tap = null;
    const q = t.p.getBoundingClientRect(), w = t.key ? t.fn.querySelector('.lb-w') : nearest(t.p, { clientX: q.left + t.x, clientY: q.top + t.y });
    if (w) show(w); else close();
  }
  function onTap(ev) {
    if (!S || (ev.composedPath && ev.composedPath().includes(document.getElementById('lb-trp')))) return;
    if (!S.map) { early(ev); return; }
    const w = S.main.contains(ev.target) ? wordAt(ev) : null;
    if (!w) { close(); return; }
    if (ev.detail && String(getSelection()).trim()) return;   // text is being marked, not tapped
    if (S.u != null && S.w === w && S.is !== 'err') { if (S.is === 'ok' && Date.now() - S.at > 500) close(); return; }   // a double tap must not close at once, an impatient one must not stop the loading
    S.at = Date.now(); S.kb = !ev.detail; show(w);
  }
  function onKey(ev) {
    if (ev.key === 'Escape') { close(); return; }
    if (!S || !S.stop || document.activeElement !== S.stop && !(document.activeElement.closest && document.activeElement.closest('.lb-text .lb-fn'))) return;
    const e = document.activeElement;
    if ((ev.key === 'Enter' || ev.key === ' ') && e.matches('.lb-w')) { ev.preventDefault(); e.click(); return; }
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 2, ArrowUp: -2 }[ev.key]; if (!step || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    ev.preventDefault();
    const all = [...S.main.querySelectorAll('.lb-w')], cur = e.matches('.lb-w') ? e : e.querySelector('.lb-w'), d = Math.sign(step);
    let k = all.indexOf(cur) + d;
    if (step === 2 || step === -2) { const u = cur.dataset.u; while (all[k] && all[k].dataset.u === u) k += d; if (d < 0 && all[k]) while (all[k - 1] && all[k - 1].dataset.u === all[k].dataset.u) k--; }
    else while (all[k] && stopOf(all[k]) === e) k += d;
    if (!all[k]) return;
    stop(all[k]).focus({ preventScroll: true });
    if (shown()) { S.kb = true; show(all[k]); } else S.stop.scrollIntoView({ block: 'nearest' });
  }

  function attach(main, id, n) {
    if (S && S.main !== main) { close(); S = null; }
    if (!BOOKS.includes(id)) return;
    if (!S) { S = { main, id, words: {} }; if (lang()) get(`${id}.${lang()}`).catch(() => {}); }   // loaded early, so the first tap answers at once
    S.n = n; fold(main); load();
  }
  function load() {
    const me = S;
    get(S.id).then(map => {
      if (S !== me) return;
      const paras = map.ch[S.n] || []; let at = 0;
      S.main.querySelectorAll('.lb-text').forEach(box => [...box.children].forEach(p => {
        if (p.classList.contains('lb-rsol')) return;
        const us = paras[at++]; if (us && wrap(p, us)) us.forEach(([u, ws]) => { S.words[u] = ws; });
        if (!p.dataset.tr) unfold(p);
      }));
      S.map = map;
      const w = S.main.querySelector('.lb-w'); if (w && !S.stop) stop(w);
      answer();
    }).catch(() => { if (S === me && S.tap) put(explain(S.tap.fn) + offline(), 'err'); });
  }
  const bar = id => { const l = lang(); return !BOOKS.includes(id) ? '' : `<div class="lb-trbar" data-no-i18n><p lang="de">👆 Tippe auf ein Wort. Dann siehst du die Übersetzung.</p>${l ? `<p lang="${l}" dir="${dir(l)}">${HINT[l]}</p>` : ''}</div>`; };

  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  document.addEventListener('click', onTap);
  document.addEventListener('keydown', onKey);
  addEventListener('online', () => { if (!S) return; if (!S.map) load(); else if (shown() && S.is === 'err') show(S.w); });
  /* phone turned: tapped word back above the panel (only the width counts: the height also changes when the address bar hides) */
  let wide = innerWidth, turn = 0;
  addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; clearTimeout(turn); turn = setTimeout(() => { if (S && shown()) place(); }, 150); });
  /* the router may already have built the next page when this runs: only tidy up when the old chapter is gone */
  addEventListener('hashchange', () => setTimeout(() => { if (S && !S.main.isConnected) { close(); S = null; } }, 0));
  window.LBTR = { attach, bar, has: id => BOOKS.includes(id) };
})();
