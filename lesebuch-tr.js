/* Tap-to-translate in the reading books A1-B1 (loaded with the "lesen" group, used by lesebuch.js -> chapter()).
   A tap on a word opens a panel at the bottom: dictionary form + translation, second button: the whole sentence.
   "Satz für Satz" goes through the chapter with the keyboard or the thumb. All translations are finished files
   (no online translator, nothing is sent anywhere):
     lesebuch-tr/<book>.json          { de: [sentence …], lem: [dictionary form …], ch: { "1": [ [unit no., [word -> lem no. | -1 = name]] … per paragraph ] } }
     lesebuch-tr/<book>.<lang>.json   { s: [sentence …], w: [word …] }      same order as de / lem
   Built by tools/lesebuch-tr/build.py. WORD must count the same words as WORD in tools/lesebuch-tr/extract.py.
   Chosen language: DM.store.lesebuch.lang (own choice, otherwise the language of the site). */
(function () {
  'use strict';
  const DM = window.DM, x = DM.esc, V = '20261230e';
  const BOOKS = ['a1a2', 'b1', 'ck-a1a2', 'ck-b1', 'fb-a1a2', 'fb-b1'];
  const LANGS = { en: 'English', uk: 'Українська', ru: 'Русский', ar: 'العربية', fa: 'فارسی', tr: 'Türkçe', es: 'Español', it: 'Italiano' };
  const RTL = { ar: 1, fa: 1 };
  const WORD = /[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu;
  const css = `
.lb-trbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 14px;padding:10px 12px;border:2px solid var(--dm-line);border-radius:var(--dm-r);background:var(--dm-surface)}
.lb-trbar p{flex:1 1 100%;margin:0;font-weight:600}
.lb-trbar .dm-btn{min-height:44px;margin:0}
.lb-trbar select,.lb-trp select{width:auto;min-width:0;flex:0 1 auto;margin:0;min-height:44px;max-width:100%;padding:6px 10px;border:2px solid var(--dm-line);border-radius:10px;background:var(--dm-surface);color:var(--dm-ink);font:inherit;font-size:1rem}
.lb-w{cursor:pointer;border-radius:3px}
.lb-s-on{background:color-mix(in srgb,var(--dm-tinte) 10%,transparent)}
.lb-w.lb-w-on{background:var(--dm-tinte);color:#fff}
@media (hover:hover){.lb-w:hover{background:color-mix(in srgb,var(--dm-tinte) 18%,transparent)}.lb-w.lb-w-on:hover{background:var(--dm-tinte)}}
.lb-trp{position:fixed;left:0;right:0;bottom:0;z-index:1110;box-sizing:border-box;max-width:680px;max-height:66vh;margin:0 auto;overflow:auto;padding:10px 14px 0;border:2px solid var(--dm-tinte);border-bottom:0;border-radius:16px 16px 0 0;background:var(--dm-surface);color:var(--dm-ink);box-shadow:0 -6px 24px rgba(0,0,0,.18)}
.lb-trp[hidden]{display:none}
.lb-trp-top{display:flex;align-items:flex-start;gap:8px}
.lb-trp-w{flex:1;min-width:0;margin:0;padding-top:8px;font-size:1.1rem;line-height:1.4;overflow-wrap:anywhere}
.lb-trp-w b{color:var(--dm-tinte)}
.lb-trp-w [dir],.lb-trp-t{font-size:1.15rem;font-weight:700}
.lb-trp-w [dir]{display:block}
.lb-trp-x{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--dm-paper);color:var(--dm-ink);font-size:1.3rem;line-height:1;cursor:pointer}
.lb-trp-de{margin:8px 0 4px;line-height:1.9}
.lb-trp-de button{display:inline;margin:0;padding:3px 1px;border:0;border-bottom:2px dotted var(--dm-tinte);background:none;color:inherit;font:inherit;cursor:pointer}
.lb-trp-de button[aria-pressed=true]{background:var(--dm-tinte);color:#fff;border-radius:3px}
.lb-trp-t{margin:6px 0;padding-top:6px;border-top:1px solid var(--dm-line);line-height:1.5}
.lb-trp-row{position:sticky;bottom:0;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 0 calc(12px + env(safe-area-inset-bottom,0px));background:var(--dm-surface)}
.lb-trp-de span{white-space:nowrap}
.lb-trp-row .dm-btn{min-height:44px;margin:0}
@media (max-width:480px){.lb-trp-row{flex-wrap:nowrap}.lb-trp-row .dm-btn{flex:none;white-space:nowrap;padding-left:12px;padding-right:12px}.lb-trp-row select{flex:1 1 0}}
.lb-trp button:focus-visible,.lb-w:focus-visible{outline:3px solid var(--dm-tinte);outline-offset:2px}
.lb-page.lb-tr-open{padding-bottom:66vh}
body.lb-tr-on #site-helper,body.lb-tr-on .lw{display:none}
`;
  const cache = {};
  const get = f => cache[f] || (cache[f] = fetch(`lesebuch-tr/${f}.json?v=${V}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { delete cache[f]; throw e; }));
  const mem = () => { const m = DM.store; if (!m.lesebuch || typeof m.lesebuch !== 'object') m.lesebuch = {}; return m.lesebuch; };
  const lang = () => { const l = mem().lang || (DM.hi18n && DM.hi18n.get()) || ''; return LANGS[l] ? l : ''; };
  const options = l => `${l ? '' : '<option value="" selected>Sprache wählen</option>'}${Object.keys(LANGS).map(k => `<option value="${k}" lang="${k}"${k === l ? ' selected' : ''}>${LANGS[k]}</option>`).join('')}`;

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
        const s = document.createElement('span'); s.className = 'lb-w'; s.dataset.u = want[k][0]; s.dataset.i = want[k][1]; s.textContent = m[0]; k++;
        f.append(s); last = m.index + m[0].length;
      }
      f.append(n.data.slice(last)); n.replaceWith(f);
    });
    p.dataset.tr = '1';
    return true;
  }

  let S = null;   // state of the open chapter
  const panel = () => {
    let p = document.getElementById('lb-trp');
    if (!p) { p = document.createElement('section'); p.id = 'lb-trp'; p.className = 'lb-trp'; p.hidden = true; p.setAttribute('aria-label', 'Übersetzung'); p.dataset.noI18n = ''; document.body.append(p); p.addEventListener('click', onPanel); p.addEventListener('change', onLang); }
    return p;
  };
  function close(focus) {
    const p = document.getElementById('lb-trp'); if (!p || p.hidden) return;
    p.hidden = true; document.body.classList.remove('lb-tr-on');
    document.querySelectorAll('.lb-tr-open').forEach(e => e.classList.remove('lb-tr-open'));
    mark(null);
    if (focus && S && S.back && S.back.isConnected) S.back.focus({ preventScroll: true });
  }
  function mark(u, i) {
    document.querySelectorAll('.lb-w-on,.lb-s-on').forEach(e => e.classList.remove('lb-w-on', 'lb-s-on'));
    if (u == null) return null;
    const ws = [...S.main.querySelectorAll(`.lb-w[data-u="${u}"]`)];
    ws.forEach(w => { w.classList.add('lb-s-on'); if (i != null && +w.dataset.i === i) w.classList.add('lb-w-on'); });
    return ws[i || 0] || null;
  }
  /* sentences that are on the page now (text behind a riddle comes later) */
  const units = () => { const out = []; S.main.querySelectorAll('.lb-w').forEach(w => { const u = +w.dataset.u; if (out[out.length - 1] !== u) out.push(u); }); return out; };
  const wordsOf = u => S.words[u] || [];

  function sentence(u, i) {
    let k = 0;   // a word stays on one line with its quotation marks, commas and full stops
    return S.map.de[u].split(' ').map(t => { let out = '', last = 0; for (const m of t.matchAll(WORD)) { out += x(t.slice(last, m.index)) + `<button type="button" data-w="${k}" aria-pressed="${k === i}">${x(m[0])}</button>`; last = m.index + m[0].length; k++; } return `<span>${out}${x(t.slice(last))}</span>`; }).join(' ');
  }
  async function show(u, i, scroll) {
    const me = S, p = panel(), l = lang(); S.u = u; S.i = i;
    const el = mark(u, i);
    const top = body => `<div class="lb-trp-top"><div class="lb-trp-w" role="status">${body}</div><button type="button" class="lb-trp-x" data-a="close" aria-label="Übersetzung schließen">✕</button></div>`;
    const pick = `<label class="dm-vh" for="lb-trp-l">Sprache der Übersetzung</label><select id="lb-trp-l">${options(l)}</select>`;
    const was = p.contains(document.activeElement) && document.activeElement.dataset;
    const key = was && (was.a ? `[data-a="${was.a}"]` : was.w ? `[data-w="${was.w}"]` : '');
    let tr = null, err = false;
    if (l) { try { tr = await get(`${S.id}.${l}`); } catch (e) { err = true; } }
    if (S !== me || S.u !== u || S.i !== i) return;
    let body;
    if (!l) body = 'In welche Sprache soll ich übersetzen?';
    else if (err) body = 'Die Übersetzung lädt gerade nicht. Prüf bitte dein Internet und tippe noch einmal.';
    else if (i == null) body = 'Satz für Satz: Tippe auf ein Wort im Satz.';
    else {
      const n = wordsOf(u)[i], form = (S.map.de[u].match(WORD) || [])[i] || '';
      const lem = n < 0 ? '' : S.map.lem[n];
      body = `<span lang="de"><b>${x(form)}</b>${lem && lem !== form ? ` → ${x(lem)}` : ''}</span>${n < 0 ? '<span> (Name oder Zahl)</span>' : `<span dir="${RTL[l] ? 'rtl' : 'ltr'}" lang="${l}">${x(tr.w[n])}</span>`}`;
    }
    const all = units(), at = all.indexOf(u);
    p.innerHTML = top(body) + (tr && S.sent ? `<p class="lb-trp-t" dir="${RTL[l] ? 'rtl' : 'ltr'}" lang="${l}" role="status">${x(tr.s[u])}</p><p class="lb-trp-de" lang="de">${sentence(u, i)}</p>` : '')
      + `<div class="lb-trp-row">${tr ? (S.sent ? `<button type="button" class="dm-btn dm-btn-quiet" data-a="prev" aria-label="Satz zurück"${at < 1 ? ' disabled' : ''}>←</button><button type="button" class="dm-btn" data-a="next"${at >= all.length - 1 ? ' disabled' : ''}>Nächster Satz →</button>` : '<button type="button" class="dm-btn" data-a="sent">Ganzen Satz übersetzen</button>') : ''}${pick}</div>`;
    p.hidden = false; document.body.classList.add('lb-tr-on'); S.main.classList.add('lb-tr-open');
    if (key) { const b = p.querySelector(key); (b && !b.disabled ? b : p.querySelector('.lb-trp-x')).focus({ preventScroll: true }); }
    else if (scroll === 'focus') (p.querySelector(tr ? '[data-a="next"]:not([disabled])' : 'select') || p.querySelector('.lb-trp-x')).focus({ preventScroll: true });
    if (el) requestAnimationFrame(() => {   // keep the sentence visible above the panel, and the German explanation of a marked word (opened by the same tap in lesebuch.js)
      if (S !== me || S.u !== u || p.hidden) return;
      const ws = S.main.querySelectorAll('.lb-s-on'); if (!ws.length) return;
      const r = { top: ws[0].getBoundingClientRect().top, bottom: ws[ws.length - 1].getBoundingClientRect().bottom }, limit = innerHeight - p.offsetHeight - 16;
      const fn = i != null && el.closest('.lb-fn[aria-expanded=true]'), tip = fn && document.getElementById(fn.getAttribute('aria-controls'));
      if (tip) { const t = tip.getBoundingClientRect(); r.bottom = Math.max(r.bottom, t.bottom); if (r.bottom - r.top > limit - 80) { r.top = Math.max(r.top, Math.min(el.getBoundingClientRect().top, t.bottom - limit + 80)); r.bottom = t.bottom; } }
      if (r.bottom > limit || r.top < 80) scrollBy({ top: r.bottom > limit ? r.bottom - limit + 8 : r.top - 140, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    });
  }
  function onPanel(ev) {
    const b = ev.target.closest('button'); if (!b || !S) return;
    if (b.dataset.w) { show(S.u, +b.dataset.w); return; }
    const a = b.dataset.a;
    if (a === 'close') close(true);
    else if (a === 'sent') { S.sent = true; document.activeElement.blur(); show(S.u, S.i, 'focus'); }
    else { const all = units(), u = all[all.indexOf(S.u) + (a === 'next' ? 1 : -1)]; if (u != null) show(u, null); }
  }
  function onLang(ev) {
    if (ev.target.tagName !== 'SELECT' || !ev.target.value || !S) return;
    mem().lang = ev.target.value; DM.save();
    document.querySelectorAll('.lb-trbar select').forEach(s => { s.innerHTML = options(lang()); });
    if (S.u != null && !panel().hidden) show(S.u, S.i).then(() => { const s = panel().querySelector('select'); if (s && ev.currentTarget !== S.bar) s.focus({ preventScroll: true }); });
  }

  /* main = page element, from = number of the first paragraph inside the .lb-text box */
  function attach(main, id, n) {
    if (S && S.main !== main) { S = null; close(); }
    if (!BOOKS.includes(id)) return;
    const first = !S;
    if (first) S = { main, id, n, words: {}, sent: false, u: null, i: null };
    const me = S;
    get(id).then(map => {
      if (S !== me) return;
      S.map = map;
      const paras = map.ch[n] || []; let at = 0;
      main.querySelectorAll('.lb-text').forEach(box => [...box.children].forEach(p => {
        if (p.classList.contains('lb-rsol')) return;
        const us = paras[at++]; if (us && wrap(p, us)) us.forEach(([u, ws]) => { S.words[u] = ws; });
      }));
    }).catch(() => { const b = main.querySelector('.lb-trbar'); if (b) b.hidden = true; });
    if (!first) return;
    main.addEventListener('click', ev => {
      const go = ev.target.closest('.lb-trgo');
      if (go) { const u = units()[0]; if (u != null) { S.back = go; S.sent = true; show(u, null, 'focus'); } return; }
      const w = ev.target.closest('.lb-w'); if (!w || String(getSelection()).trim()) return;
      S.back = null; show(+w.dataset.u, +w.dataset.i);
    });
    S.bar = main.querySelector('.lb-trbar'); if (S.bar) S.bar.addEventListener('change', onLang);
  }
  const bar = id => !BOOKS.includes(id) ? '' : `<div class="lb-trbar"><p>🌐 Übersetzen: Tippe auf ein Wort.</p><label class="dm-vh" for="lb-tr-l">Sprache der Übersetzung</label><select id="lb-tr-l">${options(lang())}</select><button type="button" class="dm-btn dm-btn-quiet lb-trgo">Satz für Satz</button></div>`;

  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') close(true); });
  /* the router may already have built the next page when this runs: only tidy up when the old chapter is gone */
  addEventListener('hashchange', () => setTimeout(() => { if (S && !S.main.isConnected) { close(); S = null; } }, 0));
  window.LBTR = { attach, bar, has: id => BOOKS.includes(id) };
})();
