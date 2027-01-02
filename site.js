/* Deutsch mit Dennis – zentrale Navigation und neue Seiten.
   Wird als letztes Skript geladen. Eigene Seiten werden hier gezeichnet,
   alle übrigen Bereiche (Lektionen, Wortschatz, Prüfungstraining, Leben in Deutschland,
   Kahoot, Pinnwand) laufen weiter über die bisherigen Skripte. */
(() => {
  const T = DM.teacher;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const x = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mainEl = document.querySelector('main');
  // long overview text (SEO): since 2026-12-04 only on the exam page, folded at the bottom.
  // /pruefung/ (generated) has it as a live block, index.html keeps it inert in <template id="dm-intro-tpl">
  const introEl = window.DMIntro || document.getElementById('dm-intro');
  const introTpl = window.DMIntroTpl || document.getElementById('dm-intro-tpl'); // captured inline: app.js may clear <main> first
  // section pages (/pruefung/ … built by tools/make-share-pages.py, they have <base href="/">) keep their own <title> on the first view
  const entry = document.querySelector('base') ? { hash: location.hash, title: document.title } : null;
  const LEVELS = ['A1', 'A2', 'B1', 'B2'];
  const LEVEL_NAMES = { A1: 'Erste Sätze', A2: 'Alltag meistern', B1: 'Sicher ausdrücken', B2: 'Deutsch im Beruf' };

  /* ---------- Speicher auf dem Gerät (nur lokal, nie übertragen) ---------- */
  const KEY = 'dmd.v1';
  let mem = {};
  try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { mem = {}; }
  if (typeof mem !== 'object' || Array.isArray(mem)) mem = {};
  ['visited', 'done', 'drafts'].forEach(g => { if (mem[g] && typeof mem[g] !== 'object') mem[g] = {}; });
  mem.visited ||= {}; mem.done ||= {}; mem.drafts ||= {};
  // Consent for YouTube/Suno = time of the tap (old value true counts as 1). The revoke buttons on /datenschutz/ store their time in
  // dmd.ytOff / dmd.sunoOff: an older consent is dropped here, also from the memory of a page that was still open (other tab, back button).
  const consentOk = k => { try { if (mem[k + 'Consent'] && +mem[k + 'Consent'] <= (+localStorage.getItem(`dmd.${k}Off`) || 0)) delete mem[k + 'Consent']; } catch { /* storage blocked */ } return !!mem[k + 'Consent']; };
  const save = () => { consentOk('yt'); consentOk('suno'); try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* privater Modus: nur für diese Sitzung */ } };
  DM.store = mem;
  DM.save = save;
  DM.consentOk = consentOk;
  DM.routes ||= {};

  /* ---------- Sprachausgabe (Vorlesen) ---------- */
  const synth = window.speechSynthesis;
  let voicesDE = [];
  // Natürlich klingende Stimmen zuerst (Edge „Online (Natural)“, Chrome „Google Deutsch“, Apple „Premium/Enhanced“) – roboterhafte (eSpeak u. ä.) zuletzt
  const voiceScore = v => (/natural|neural|online/i.test(v.name) ? 40 : 0) + (/premium|enhanced|erweitert/i.test(v.name) ? 30 : 0) + (/^google/i.test(v.name) ? 20 : 0)
    + (/^(anna|petra|helena|markus|yannick|katja|conrad|amala|seraphina|florian)\b/i.test(v.name) ? 10 : 0) + (/^de-DE$/i.test(v.lang) ? 5 : 0) - (/espeak|compact|pico|robot/i.test(v.name) ? 50 : 0);
  const loadVoices = () => { if (!synth) return; voicesDE = synth.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a)); };
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
  /* Aufgenommene Hörtexte (Neural-Stimmen, erzeugt per GitHub Action, siehe tools/tts).
     Gibt es zu einem Text eine Datei, wird sie abgespielt – sonst liest die Stimme des Geräts. */
  const normT = s => String(s ?? '').replace(/\s+/g, ' ').trim();
  const fnv = s => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(normT(s))) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return 't' + h.toString(16).padStart(8, '0'); };
  let ttsFiles = {};
  // the list of recordings is big: ask the tiny version.json (written by tools/tts/generate.py with every audio run) and load
  // the slim v.json?v=<hash> (key -> file version only, ~1/4 of index.json) with normal browser caching.
  // Fallbacks: no v.json -> index.json?v=<hash>; no version.json -> the old no-cache request of index.json
  const ttsGet = (url, opt) => fetch(url, opt).then(r => { if (!r.ok) throw new Error(url); return r.json(); });
  // Since 2026-12-22 the list is not requested at start: on the start page it loads when the browser is idle, on every
  // other page right away (route()), and always on the first speak() / ttsSrc / DM.ttsReady.
  let ttsAsked = false, ttsLoaded = false, ttsDone;
  const ttsReady = new Promise(resolve => { ttsDone = resolve; });
  const loadTts = () => {
    if (ttsAsked) return ttsReady;
    ttsAsked = true;
    fetch('audio/tts/version.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null)
    .then(ver => { const v = ver && /^[\w-]{4,40}$/.test(ver.v || '') ? ver.v : '';
      const full = () => ttsGet(v ? 'audio/tts/index.json?v=' + v : 'audio/tts/index.json', v ? {} : { cache: 'no-cache' })
        .then(j => { const o = {}; for (const [k, f] of Object.entries(j.files || {})) if (f && f.v) o[k] = f.v; return o; });
      return v ? ttsGet('audio/tts/v.json?v=' + v).catch(full) : full(); })
    .then(o => { ttsFiles = o || {}; }).catch(() => {}).finally(() => { ttsLoaded = true; ttsDone(); });
    return ttsReady;
  };
  const idleTts = () => window.requestIdleCallback ? requestIdleCallback(loadTts, { timeout: 3000 }) : setTimeout(loadTts, 1500);
  if (document.readyState === 'complete') idleTts(); else window.addEventListener('load', idleTts, { once: true });
  // until the list is loaded, speak() waits for it (max. 3 s) instead of using the device voice for texts that have a recording
  let ttsGaveUp = false, speakSeq = 0;
  const ttsSrc = key => { loadTts(); return ttsFiles[key] ? `audio/tts/${key}.mp3?v=${ttsFiles[key]}` : null; };
  const hasRecording = (text, key) => !!ttsSrc(key || fnv(text));
  DM.ttsSrc = ttsSrc; Object.defineProperty(DM, 'ttsReady', { get: loadTts, enumerable: true });
  let player = null;
  function playRecording(src, rate, onend) {
    try { player?.pause(); } catch {}
    player = new Audio(src);
    player.preservesPitch = true;
    player.playbackRate = rate >= 0.9 ? 1 : 0.85;
    player.onended = () => onend?.(true);
    // reason 'load' = file not reachable; a blocked autoplay is not reported as a network problem
    let told = false;
    const fail = why => { if (!told) { told = true; onend?.(false, why); } };
    player.onerror = () => fail('load');
    player.play().catch(e => fail(e && e.name === 'NotAllowedError' ? 'blocked' : e && e.name === 'AbortError' ? 'stopped' : 'load'));
    return true;
  }
  function speak(text, opts = {}) {
    const my = ++speakSeq;
    if (!ttsLoaded && !ttsGaveUp && !ttsSrc(opts.key || fnv(text))) {
      const hash = location.hash;
      Promise.race([ttsReady, new Promise(r => setTimeout(r, 3000))]).then(() => {
        if (!ttsLoaded) ttsGaveUp = true;
        // stopped, replaced by a newer text or the page was left in the meantime: say nothing
        if (my === speakSeq && location.hash === hash) speakNow(text, opts, true);
      });
      return true;
    }
    return speakNow(text, opts);
  }
  function speakNow(text, { rate = 0.92, onend, dialogue = false, key } = {}, waited = false) {
    const src = ttsSrc(key || fnv(text));
    if (src) {
      try { synth?.cancel(); } catch {}
      // after the wait the browser may block playback (no fresh tap): then read with the device voice
      const end = waited ? (ok, why) => { if (!ok && why === 'blocked' && synth) speakNow(text, { rate, onend, dialogue, key: '-' }); else onend?.(ok, why); } : onend;
      return playRecording(src, rate, end);
    }
    if (!synth) { onend?.(false); return false; }
    synth.cancel();
    const parts = dialogue ? String(text).split(/\s+–\s+/) : [String(text)];
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = 'de-DE'; u.rate = rate;
      const v = voicesDE.length ? voicesDE[dialogue ? i % Math.min(voicesDE.length, 2) : 0] : null;
      if (v) u.voice = v;
      if (dialogue && voicesDE.length < 2) u.pitch = i % 2 ? 0.8 : 1.15;
      if (i === parts.length - 1) u.onend = () => onend?.(true);
      synth.speak(u);
    });
    return true;
  }
  const stopSpeaking = () => { speakSeq++; try { synth?.cancel(); } catch {} try { player?.pause(); } catch {} };
  function bindSpeakButtons(root = mainEl) {
    $$('[data-speak]', root).forEach(b => {
      b.onclick = () => {
        const text = b.dataset.speak, label = b.textContent;
        if (b.classList.contains('is-playing')) { stopSpeaking(); b.classList.remove('is-playing'); b.textContent = label; return; }
        $$('.is-playing', root).forEach(o => o.classList.remove('is-playing'));
        const ok = speak(text, { rate: Number(b.dataset.rate || 0.92), dialogue: b.hasAttribute('data-dialogue'), onend: () => b.classList.remove('is-playing') });
        if (ok) b.classList.add('is-playing');
        else b.insertAdjacentHTML('afterend', '<p class="dm-hint">Dein Browser kann keinen Text vorlesen. Lies den Text bitte selbst laut.</p>');
      };
    });
  }
  const speakBtn = (text, label = 'Vorlesen', extra = '') => (synth || hasRecording(text)) ? `<button type="button" class="dm-btn dm-btn-quiet dm-speak" data-speak="${x(text)}" ${extra}><span aria-hidden="true">🔊</span> ${label}</button>` : '';

  /* ---------- Videos von YouTube ---------- */
  const ID_RE = /^[A-Za-z0-9_-]{11}$/;
  const uploadsList = 'UU' + T.channelId.slice(2);
  function guessCategory(title) {
    const t = title.toLowerCase();
    if (/leben in deutschland|lid|bundestag|bundesrat|grundrecht|wahl|regiert|demokratie|orientierung/.test(t)) return 'orientierung';
    if (/dtz|prüfung|pruefung|b2|telc|dtb|экзамен|brief/.test(t)) return 'pruefung';
    return 'deutsch';
  }
  let videoPromise;
  function loadVideos() {
    if (videoPromise) return videoPromise;
    videoPromise = fetch('youtube-feed.json', { cache: 'no-cache' })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => Array.isArray(d.videos) ? d.videos : [])
      .catch(() => [])
      .then(feed => {
        const all = new Map();
        [...DM.videoSnapshot, ...feed].forEach(v => {
          if (!v || !ID_RE.test(v.id) || !v.title) return;
          all.set(v.id, { id: v.id, title: String(v.title), published: v.published || '', thumb: /^assets\/yt\/[\w-]{11}\.(jpg|webp)$/.test(v.thumb || '') ? v.thumb : '', category: DM.videoCategories[v.category] ? v.category : guessCategory(String(v.title)) });
        });
        return [...all.values()].sort((a, b) => String(b.published).localeCompare(String(a.published)));
      });
    return videoPromise;
  }
  const isRussian = t => /[А-Яа-яЁё]/.test(t);
  const fmtDate = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }); };
  const ytConsent = () => consentOk('yt');
  /* Vorschaubilder liegen auf dieser Website (assets/yt, täglich synchronisiert) – kein Abruf bei YouTube nötig */
  const vthumb = v => `<img src="${v.thumb || `assets/yt/${v.id}.jpg`}" alt="" loading="lazy" width="640" height="360" onerror="this.parentNode.classList.add('is-empty');this.remove()"><span class="dm-vthumb-ph" aria-hidden="true"><b>${x(v.title.split(/[|:–]/)[0].trim().slice(0, 60))}</b></span><span class="dm-vplay" aria-hidden="true">▶</span>`;
  function giveYtConsent() { mem.ytConsent = Date.now(); save(); }
  function videoCard(v, { big = false } = {}) {
    const thumb = vthumb(v);
    return `<button type="button" class="dm-vcard dm-cat-${v.category}" data-play="${v.id}" data-title="${x(v.title)}">
      <span class="dm-vthumb">${thumb}</span>
      <span class="dm-vmeta"><span class="dm-tag">${DM.videoCategories[v.category]}${isRussian(v.title) ? ' · Erklärung auf Russisch' : ''}</span>
      <strong>${x(v.title)}</strong>${v.published ? `<small>${fmtDate(v.published)}</small>` : ''}</span></button>`;
  }
  function playerHTML(src, title) {
    if (!ytConsent()) {
      return `<div class="dm-consent"><p><b>Videos werden von YouTube geladen.</b> Wenn du sie hier ansiehst, überträgt dein Browser Daten an YouTube (Google). Mehr dazu in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p>
      <div class="dm-row"><button type="button" class="dm-btn" data-consent>Videos hier anzeigen</button><a class="dm-btn dm-btn-quiet" href="${T.youtube}" target="_blank" rel="noopener noreferrer">Auf YouTube öffnen ↗</a></div></div>`;
    }
    return `<div class="dm-player"><iframe src="${src}" title="${x(title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
  }
  const embedFor = id => id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1` : `https://www.youtube-nocookie.com/embed/videoseries?list=${uploadsList}&rel=0`;
  function bindVideoArea(root, rerender) {
    $$('[data-consent]', root).forEach(b => b.onclick = () => { giveYtConsent(); rerender(); });
    $$('[data-play]', root).forEach(b => b.onclick = () => {
      const box = $('#dm-player-box');
      if (!box) { window.open('https://www.youtube.com/watch?v=' + b.dataset.play, '_blank', 'noopener'); return; }
      if (!ytConsent()) { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); box.querySelector('[data-consent]')?.focus(); box.dataset.pending = b.dataset.play; return; }
      box.innerHTML = playerHTML(embedFor(b.dataset.play), b.dataset.title) + `<p class="dm-player-caption">${x(b.dataset.title)} · <a href="https://www.youtube.com/watch?v=${b.dataset.play}" target="_blank" rel="noopener noreferrer">auf YouTube öffnen ↗</a></p>`;
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  async function videoSection(cat, heading, keep = () => true) {
    const box = document.createElement('section');
    box.className = 'dm-section dm-related-videos';
    box.innerHTML = `<div class="dm-section-head"><h2>${heading}</h2><a href="#videos/${cat}">Alle ansehen</a></div><div class="dm-vgrid" aria-busy="true"></div>`;
    const list = (await loadVideos()).filter(v => v.category === cat && keep(v)).slice(0, 3);
    if (!list.length) { box.remove(); return null; }
    $('.dm-vgrid', box).innerHTML = list.map(v => `<a class="dm-vcard dm-cat-${v.category}" href="#videos/${cat}/${v.id}"><span class="dm-vthumb">${vthumb(v)}</span><span class="dm-vmeta"><span class="dm-tag">${DM.videoCategories[v.category]}${isRussian(v.title) ? ' · auf Russisch' : ''}</span><strong>${x(v.title)}</strong></span></a>`).join('');
    $('.dm-vgrid', box).removeAttribute('aria-busy');
    return box;
  }

  /* ---------- Bausteine ---------- */
  const art3d = (n, anim = 'float') => `<img class="dm-3d dm-3d-${anim}" src="assets/3d/${n}.webp" alt="" width="192" height="192" aria-hidden="true">`;
  const HEAD_ART = { lernweg: ['kompass', 'swing'], wegweiser: ['kompass', 'swing'], lernen: ['buecher', 'float'], ueben: ['idee', 'glow'], 'ueben/sprechen': ['sprechblase', 'bounce'], 'ueben/schreiben': ['schreiben', 'swing'], schreiben: ['memo', 'swing'], hoeren: ['kopfhoerer', 'float'], lesen: ['buecher', 'float'], lieder: ['mikrofon', 'float'], spiele: ['spiel', 'bounce'], kahoot: ['spiel', 'bounce'], pruefung: ['pokal', 'glow'], training: ['pokal', 'glow'], videos: ['video', 'swing'], material: ['blatt', 'float'], niveau: ['buecher', 'float'], 'erste-schritte': ['sprechblase', 'bounce'], pinnwand: ['pin', 'swing'], quellen: ['register', 'float'] };
  function decorateHead() {
    const h = location.hash.slice(1).split('/'), key = HEAD_ART[h[0] + '/' + h[1]] ? h[0] + '/' + h[1] : h[0];
    let a = HEAD_ART[key]; if (h[0] === 'lieder' && h[1] && !['A1', 'A2', 'B1', 'B2', 'C1'].includes(h[1])) a = ['noten', 'float'];
    if (h[0] === 'hoeren' && h[1]) a = ['ohr', 'float'];
    const head = mainEl.querySelector('.dm-head'); if (!a || !head || head.querySelector('.dm-3d')) return;
    head.querySelector('.dm-head-emoji')?.remove();
    if (head.classList.contains('dm-head-row')) { const h1 = head.querySelector('h1'); if (h1) { h1.classList.add('dm-h1-3d'); h1.insertAdjacentHTML('afterbegin', art3d(a[0], a[1]).replace('dm-3d ', 'dm-3d dm-3d-inline ')); } return; }
    if (!head.classList.contains('dm-head-art')) { const w = document.createElement('div'); while (head.firstChild) w.appendChild(head.firstChild); head.appendChild(w); head.classList.add('dm-head-art'); }
    head.insertAdjacentHTML('beforeend', art3d(a[0], a[1]));
  }
  // short Q&A, folded at the bottom of an area page: only on the generated copies (/lieder/, /spiele/, /pruefung/ – tools/make-share-pages.py)
  const faqTpl = window.DMFaqTpl;
  // short answer + author/date line under the H1 (same generated copies): H1 gets the page title of the copy (main keyword for Google)
  const kurzTpl = window.DMKurzTpl;
  function addKurz() {
    const h1 = mainEl.querySelector('h1'); if (!h1 || mainEl.querySelector('.dm-kurz')) return;
    const t = kurzTpl.dataset.h1;
    if (t) { const tn = [...h1.childNodes].filter(n => n.nodeType === 3 && n.nodeValue.trim()); if (tn.length === 1 && !h1.querySelector('span,small,b,strong,a')) tn[0].nodeValue = t; }
    // 2026-12-21: short answer + byline at the end of the page (before the folded FAQ), so on phones the choices come first
    const box = kurzTpl.content.firstElementChild.cloneNode(true), pg = h1.closest('.dm-page') || mainEl.firstElementChild;
    const faq = pg && [...pg.children].find(c => c.classList.contains('dm-area-faq'));
    if (faq) faq.before(box); else if (pg) pg.append(box); else h1.after(box);
  }
  const page = (html, cls = '') => {
    mainEl.removeAttribute('aria-busy');   // a newly rendered page ends any loading state (lazy.js bar)
    mainEl.innerHTML = `<div class="dm-page ${cls}">${html}</div>`; decorateHead();
    if (faqTpl && location.hash.slice(1) === faqTpl.dataset.route) mainEl.firstElementChild.append(faqTpl.content.firstElementChild.cloneNode(true));
    if (kurzTpl && location.hash.slice(1) === kurzTpl.dataset.route) addKurz();
  };
  DM.addKurz = () => { if (kurzTpl && location.hash.slice(1) === kurzTpl.dataset.route) addKurz(); }; // pages with their own render (witz.js, mikula.js)
  const crumbs = items => `<nav class="dm-crumbs" aria-label="Du bist hier"><a href="#">Start</a>${items.map(([t, u], i) => u ? `<a href="${u}">${x(t)}</a>` : i === items.length - 1 ? `<span aria-current="page">${x(t)}</span>` : `<span>${x(t)}</span>`).join('')}</nav>`;
  const note = (text, sign = true) => `<aside class="dm-note"><p>${x(text)}</p>${sign ? '<span>– Dennis</span>' : ''}</aside>`;
  const pathDone = id => DM.paths[id].steps.filter(s => mem.done['weg:' + id + ':' + s[1]]).length;
  function lessonProgress(id) {
    let n = 0; for (let i = 0; i < 7; i++) if (mem.visited[`lektion/${id}/${i}`] || (i === 0 && mem.visited[`lektion/${id}`])) n++;
    return n;
  }
  const allScenes = L => [...((typeof practiceScenes !== 'undefined' && practiceScenes[L]) || []), ...(DM.extraScenes[L] || [])];

  /* ---------- Startseite ---------- */
  /* Wege auf der Startseite: passend zum gewählten Niveau zuerst (Einschätzung von Dennis' Wegen, nicht verbindlich) */
  const LEVEL_PATHS = { A0: ['start', 'sprechen'], A1: ['start', 'sprechen', 'schreiben'], A2: ['dtz', 'sprechen', 'schreiben', 'lid'], B1: ['telcb1', 'dtz', 'dtbb1', 'bridge', 'sprechen', 'schreiben', 'lid'], B2: ['telcb2', 'dtbb2', 'bridge', 'repeat', 'sprechen', 'schreiben', 'lid'] };
  const fitPaths = lv => (LEVEL_PATHS[lv] || []).filter(id => DM.paths[id]);
  const hi = () => DM.hi18n || null;
  const ht = (k, de) => (hi() ? hi().t(k) : de);
  const tr = (k, de) => { const v = ht(k, de); return !v || v === k ? de : v; };
  function levelStart(lv) {
    const k = window.DMKurs && DMKurs.next ? DMKurs.next(lv) : null;
    if (k && k.href) return { href: k.href, key: 'next_step', sub: k.title, course: k };
    if (lv === 'A0') return { href: '#erste-schritte', key: 'go_start', sub: 'Erste Schritte' };
    if (lv === 'A1') {
      const pth = DM.paths && DM.paths.start;
      if (pth) { const nx = pth.steps.find(st => !mem.done['weg:start:' + st[1]]) || pth.steps[0]; return { href: nx[1], key: 'go_start', sub: nx[0] }; }
    }
    const l = LEVELS.includes(lv) ? lv : 'A1';
    return { href: '#lernen/' + l, key: 'go_lessons', sub: l === 'B2' ? 'B2 Beruf' : 'Niveau ' + l };
  }
  /* Help texts in the learner's language (home-i18n.js): one scrollable row of language buttons */
  function langRow() {
    const H = hi(); if (!H) return '';
    // the row is wider than a phone: a fade + arrow on the right shows "swipe for more" until the end is reached (wireHome)
    return `<div class="dm-lang-wrap"><div class="dm-lang" role="group" aria-label="${x(H.t('lang_h'))}" dir="ltr"><span aria-hidden="true">🌐</span>${H.langs.map(([c, n]) => `<button type="button" class="dm-lang-b" data-lang-set="${c}" lang="${c}" aria-pressed="false">${x(n)}</button>`).join('')}</div><span class="dm-lang-more" aria-hidden="true">›</span></div>`;
  }
  let langUpd = null;
  addEventListener('resize', () => langUpd && langUpd(), { passive: true });
  function langHint(root) {
    const w = $('.dm-lang-wrap', root), r = w && $('.dm-lang', w); if (!r) return;
    const upd = langUpd = () => w.classList.toggle('is-end', r.scrollLeft + r.clientWidth >= r.scrollWidth - 4);
    r.addEventListener('scroll', upd, { passive: true }); upd();
  }
  /* Learn tile: the course of the chosen level (level choice and placement test live on #kurs) */
  // no level chosen yet: the course overview with the level bar on top (A0 … B2, ?); with a level: that course (bar on top as well)
  const learnHref = () => (mem.level && DM.kurs && DM.kurs[mem.level] ? '#kurs/' + mem.level : '#kurs');
  /* Level bar (top of #kurs, #kurs/<lv>, #niveau/<lv>): all levels as big buttons + "?" = placement test */
  const BAR_LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2'];
  function levelBar(cur, base) {
    return `<nav class="dm-lvbar" aria-label="Niveau wählen">${BAR_LEVELS.map(l => `<a href="#${base || 'kurs'}/${l}" data-lv-set="${l}"${l === cur ? ' aria-current="true"' : ''}>${l}</a>`).join('')}<a class="dm-lvbar-q" href="#einstufung" aria-label="Ich kenne mein Niveau nicht: Einstufungstest" title="Einstufungstest"><span aria-hidden="true">🎯</span><span aria-hidden="true">Test</span></a></nav>`;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('[data-lv-set]');
    if (a && mem.level !== a.dataset.lvSet) { mem.level = a.dataset.lvSet; save(); }
  });
  // at least one step of the chosen course is done: the level is clear, no hint to the placement test
  const courseBegun = () => { try { const c = mem.level && DM.kurs && DM.kurs[mem.level] ? levelStart(mem.level).course : null; return !!c && c.done > 0; } catch (e) { return false; } };
  // course progress replaces the tile's second line ("Kurs A1: Schritt 4 von 20"); redrawn after a language change
  function drawLearnTile() {
    const el = $('.dm-tile-learn small'), lv = mem.level; if (!el || !lv || !(DM.kurs && DM.kurs[lv])) return;
    let c = null; try { c = levelStart(lv).course; } catch (e) { c = null; }
    if (!c || !(c.done > 0)) return;
    el.removeAttribute('data-i18n');
    el.textContent = tr('course_of', 'Kurs {lv}: Schritt {n} von {total}').replace('{lv}', lv).replace('{n}', Math.min((c.done || 0) + 1, c.total || 1)).replace('{total}', c.total || '');
  }
  // link to the 30-day DTZ plan: shows the next day once the learner has ticked one off
  const planText = s => { const d = (s && s.done) || {}; if (!Object.keys(d).length) return 'Neu hier? 30-Tage-Plan'; let n = 1; while (n <= 30 && d[n]) n++; return n > 30 ? '30-Tage-Plan ✓' : `30-Tage-Plan: weiter mit Tag ${n}`; };
  /* ONE "today" block under the tiles (one button + at most one small link). Priority: started daily questions > due mistakes >
     due words > 3 daily questions > continue. × hides it until tomorrow. */
  const dayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  /* Back after 5+ days without practice: for this day the block offers a short warm-up (at most 5 known mistakes, else the 3 questions)
     instead of the whole review list; afterwards "Weitermachen". mem.pause = { d: day, done }. Checked before the first route() too,
     because opening a lesson overwrites mem.last. */
  const PAUSE_DAYS = 5, WARM_UP = 5;
  function backToday() {
    const d = dayKey();
    if (mem.pause && mem.pause.d === d) return mem.pause;
    const noon = k => { const t = new Date(k + 'T12:00:00').getTime(); return t > 0 ? t : 0; };
    const items = (mem.fehler && Array.isArray(mem.fehler.items) && mem.fehler.items) || [];
    const last = Math.max(0, Number(mem.last && mem.last.ts) || 0, mem.daily && mem.daily.d ? noon(mem.daily.d) : 0, ...items.map(i => Math.max(Number(i && i.last) || 0, Number(i && i.added) || 0)));
    if (!last) return null;
    const day = new Date(last), k = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
    if (Math.round((noon(d) - noon(k)) / 864e5) < PAUSE_DAYS) return null;
    mem.pause = { d }; save();
    return mem.pause;
  }
  // A0/A1 chosen by the learner: the daily questions are song, article and present tense (mini.js) instead of Leben in Deutschland and Perfekt
  const firstLevel = () => mem.level === 'A0' || mem.level === 'A1';
  /* "Weitermachen": the page opened last. A finished lesson leads on to the next open course step of the chosen level,
     without a level to the next lesson; nothing left = no link. */
  function continueAt() {
    const last = mem.last && mem.last.route && mem.last.title ? mem.last : null;
    const m = last && /^lektion\/([^/]+)/.exec(last.route), st = m && mem.lektion && mem.lektion[m[1]];
    if (!st || !st.done) return last;
    if (mem.level) {
      let c = null; try { c = levelStart(mem.level).course; } catch (e) { c = null; }
      return c && c.href && !c.allDone && c.title ? { route: c.href.replace(/^#/, ''), title: c.title } : null;
    }
    const all = typeof lessons !== 'undefined' ? lessons : [], cur = all.find(l => l.id === m[1]), same = cur ? all.filter(l => l.level === cur.level) : [], nx = same[same.indexOf(cur) + 1];
    return nx ? { route: 'lektion/' + nx.id, title: nx.title.replace(/\.$/, '') } : null;
  }
  function homeToday() {
    const t = mem.daily || {}, d = dayKey();
    if (t.hide === d) return '';
    const n = t.d === d ? t.n || 0 : 0;
    const last = continueAt();
    const count = f => { try { const v = f(); return Array.isArray(v) ? v.length : Number(v) || 0; } catch { return 0; } };
    const due = count(() => window.DMFehler && DMFehler.due ? DMFehler.due() : 0);
    const words = due ? 0 : count(() => window.DMWoerter && DMWoerter.due ? DMWoerter.due() : 0);
    const contLink = last ? `<a href="#${x(last.route)}"><span aria-hidden="true">↩</span>&nbsp;<span data-i18n="go_cont">Weitermachen</span>:&nbsp;<span lang="de">${x(last.title)}</span></a>` : '';
    const x_ = `<button type="button" class="dm-daily-x" id="dm-daily-x" aria-label="Für heute ausblenden" title="Für heute ausblenden">×</button>`;
    const started = n > 0 && n < 3, back = backToday();
    if (back && !back.done && !started && n < 3 && due >= 3) {
      const k = Math.min(due, WARM_UP);
      return `<section class="dm-daily" id="dm-daily" aria-label="Willkommen zurück" data-i18n-dir><div class="dm-daily-top">
      <a class="dm-daily-go" href="#fehler/pause"><span class="dm-daily-ic" aria-hidden="true">👋</span><span class="dm-daily-t"><b data-i18n="back_h">Schön, dass du wieder da bist!</b><small data-i18n="back_s" data-n="${k}">Zum Warmwerden: ${k} kurze Aufgaben</small></span></a>${x_}</div></section>`
        + (contLink ? `<p class="dm-hcont" data-i18n-dir>${contLink}</p>` : '');
    }
    if (!back && !started && (due > 0 || words > 0)) {
      const [href, key, k, de] = due > 0 ? ['#fehler', 'errors_n', due, 'Fehler'] : ['#meine-woerter', words === 1 ? 'words_1' : 'words_n', words, words === 1 ? 'Wort' : 'Wörter'];
      return `<section class="dm-daily" id="dm-daily" aria-label="Heute" data-i18n-dir><div class="dm-daily-top">
      <a class="dm-daily-go" href="${href}"><span class="dm-daily-ic" aria-hidden="true">🔁</span><span class="dm-daily-t"><b><span data-i18n="${key}" data-n="${k}">${k} ${de} wiederholen</span></b></span></a>${x_}</div></section>`
        + (contLink ? `<p class="dm-hcont" data-i18n-dir>${contLink}</p>` : '');
    }
    if (n < 3 && !(back && back.done)) {
      return `<section class="dm-daily" id="dm-daily" aria-label="3 Fragen für heute" data-i18n-dir><div class="dm-daily-top">
      <button type="button" class="dm-daily-go" id="dm-daily-go" aria-expanded="false" aria-controls="dm-daily-body"><span class="dm-daily-ic" aria-hidden="true">${back ? '👋' : '☀️'}</span><span class="dm-daily-t">${back ? '<b data-i18n="back_h">Schön, dass du wieder da bist!</b><small data-i18n="back_s" data-n="3">Zum Warmwerden: 3 kurze Aufgaben</small>' : `<b data-i18n="daily_h">3 Fragen für heute</b>${firstLevel() ? '<small data-i18n="daily_s1">1 Minute: Lied, Artikel, Verben</small>' : '<small data-i18n="daily_s">1 Minute: Lied, Leben in Deutschland, Verben</small>'}`}</span><span class="dm-daily-n" id="dm-daily-n">${n}/3</span></button>
      ${x_}</div>
      <div class="dm-daily-body dd-body" id="dm-daily-body" lang="de" dir="ltr" hidden></div></section>`
        + (contLink ? `<p class="dm-hcont" data-i18n-dir>${contLink}</p>` : '');
    }
    if (last) {
      return `<section class="dm-daily" id="dm-daily" aria-label="Weitermachen" data-i18n-dir><div class="dm-daily-top">
      <a class="dm-daily-go" href="#${x(last.route)}"><span class="dm-daily-ic" aria-hidden="true">↩</span><span class="dm-daily-t"><b><span data-i18n="go_cont">Weitermachen</span>:</b><small lang="de" dir="ltr">${x(last.title)}</small></span></a>${x_}</div></section>`;
    }
    return '';
  }
  function wireDaily() {
    const go = $('#dm-daily-go'), body = $('#dm-daily-body'), xb = $('#dm-daily-x'); if (xb) xb.onclick = () => { mem.daily = Object.assign({}, mem.daily, { hide: dayKey() }); save(); $('#dm-daily').remove(); const c = $('.dm-hcont', mainEl); if (c) c.remove(); }; if (!go || !body) return;
    const num = () => { const t = mem.daily || {}, n = t.d === dayKey() ? t.n || 0 : 0; $('#dm-daily-n').textContent = n >= 3 ? '✓' : n + '/3'; };
    go.onclick = () => {
      const open = go.getAttribute('aria-expanded') !== 'true';
      go.setAttribute('aria-expanded', String(open)); body.hidden = !open;
      if (!open || body.dataset.ready) return;
      body.innerHTML = '<p class="dm-small">Einen Moment …</p>';
      Promise.all(['mini', 'verben', firstLevel() ? 'wa1' : 'lidk'].map(g => DMLazy.group(g))).then(() => { body.dataset.ready = '1'; DM.daily3(body, num); },
        () => { body.innerHTML = '<p class="dm-small">Die Fragen konnten nicht geladen werden. Prüfe dein Internet.</p>'; });
    };
  }
  // also drawn as static HTML in index.html (<!--home:start-->, first paint before core.js has run): tools/build-bundle.py
  // copies these tiles there – after a change here run it. Images: assets/3d/<img>.webp (192 px) + assets/3d/96/<img>.webp
  const HOME_TILES = [
    ['music', '#lieder/playlist/alle/start', 'kopfhoerer', 'Musik hören', 'Lieder zum Mitsingen'],
    ['learn', null, 'kompass', 'Lernen', 'Kurs Schritt für Schritt'],
    ['practice', '/ueben/', 'klemmbrett', 'Üben', 'Grammatik, Diktat, Schreiben'],
    ['play', '/spiele/', 'spiel', 'Spielen', 'Lino, Mikula und mehr'],
    ['exam', '/pruefung/', 'pokal', 'Prüfung', 'DTZ · telc · Beruf · Einbürgerung'],
    ['read', '/lesen/', 'buecher', 'Lesen', '16 Bücher mit Geschichten']
  ];
  // "Stand: dd.mm.yyyy" for the author line, taken from the dateModified in the page's own JSON-LD (never hard-coded, so it cannot go stale)
  function homeStand() {
    try {
      for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
        const m = /"dateModified"\s*:\s*"(\d{4})-(\d{2})-(\d{2})/.exec(s.textContent);
        if (m) return ` · Stand: ${m[3]}.${m[2]}.${m[1]}`;
      }
    } catch (e) { /* no date: show the line without it */ }
    return '';
  }
  function home() {
    const tiles = HOME_TILES.map(([k, href, img, t, sub], i) => `<li><a class="dm-tile dm-tile-${k}" href="${href || learnHref()}"${k === 'music' ? ' data-music-go' : ''}><img src="assets/3d/${img}.webp" srcset="assets/3d/96/${img}.webp 96w, assets/3d/${img}.webp 192w" sizes="(min-width: 820px) 110px, 80px" alt="" width="96" height="96" aria-hidden="true" ${i === 0 ? 'fetchpriority="high"' : 'loading="eager"'}><b data-i18n="tile_${k}">${t}</b><small data-i18n="tile_${k}_s">${sub}</small></a></li>`).join('');
    page(`
    <header class="dm-hhead"><h1>Deutsch lernen mit Dennis</h1><p class="dm-hsub" data-i18n="free2" data-i18n-dir>Kostenlos · ohne Anmeldung</p></header>
    <nav class="dm-tiles" aria-labelledby="dm-tiles-h" data-i18n-dir><h2 id="dm-tiles-h" class="dm-vh" data-i18n="tiles_h">Was möchtest du machen?</h2><ul>${tiles}</ul></nav>
    <p class="dm-tiles-note" data-i18n-dir><span data-i18n="music_note">„Musik hören“ lädt den Player von Suno. Dabei geht deine IP-Adresse an Suno.</span> 🤖 KI-Musik · <a href="/datenschutz/">Datenschutz</a> · <a href="/lieder/">Alle Lieder</a></p>
    ${homeToday()}
    ${(mem.kurs && mem.kurs.test && mem.kurs.test.level) || courseBegun() ? '' : `<p class="dm-htest" data-i18n-dir><span data-i18n="test_hint">Du kennst dein Niveau nicht?</span> <a href="#einstufung"><span aria-hidden="true">🎯</span>&nbsp;<span data-i18n="test_l">Einstufungstest – 5 Minuten</span></a></p>`}
    ${langRow()}
    <a class="dm-htrust" href="#ueber-mich" data-i18n-dir><img src="assets/dennis-112.webp" alt="Dennis Prudnikau" width="56" height="56" loading="lazy"><span><span data-i18n="trust">Dennis – Deutschlehrer, DTZ- und telc-Prüfer</span> · <b><span data-i18n="trust_l">Über mich</span> →</b></span></a>
    <p class="small dm-byline">Von <a href="#ueber-mich">Dennis Prudnikau</a>, DaZ-Lehrer und Prüfer${homeStand()}</p>
    <div class="dm-hpkg" data-i18n-dir><p id="dm-hpkg-h"><span data-i18n="pkg_l">Lernmaterial kaufen</span>:</p><p class="dm-hpkg-b" role="group" aria-labelledby="dm-hpkg-h"><a class="dm-k-pdf" href="#lernpakete/pdf">${kindIcon('pdf')}<span data-i18n="pkg_pdf">PDF-Dateien</span></a><a class="dm-k-book" href="#lernpakete/buecher">${kindIcon('book')}<span data-i18n="pkg_book">Gedruckte Bücher</span></a></p></div>
    <p class="dm-social" aria-label="Dennis in den sozialen Netzwerken"><a class="dm-soc dm-soc-yt" href="https://www.youtube.com/@deutsch-mit-Dennis" target="_blank" rel="noopener noreferrer" aria-label="YouTube – Kanal öffnen"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.7 15.5v-7l6 3.5-6 3.5z"/></svg><span>YouTube</span></a><a class="dm-soc dm-soc-ig" href="https://www.instagram.com/deutsch_mit_dennis/" target="_blank" rel="noopener noreferrer" aria-label="Instagram – Kanal öffnen"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><span>Instagram</span></a><a class="dm-soc dm-soc-tt" href="https://www.tiktok.com/@deutsch_mit_dennis" target="_blank" rel="noopener noreferrer" aria-label="TikTok – Kanal öffnen"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M16.6 2h-3.2v13.2a2.8 2.8 0 1 1-2-2.7V9.2a6 6 0 1 0 5.2 5.9V8.6a7.4 7.4 0 0 0 4.3 1.4V6.8a4.3 4.3 0 0 1-4.3-4.8z"/></svg><span>TikTok</span></a></p>`, 'dm-home');
    wireHome();
  }
  function wireHome() {
    const H = hi();
    // start loading an area's scripts as soon as the visitor shows intent (finger down / mouse over / keyboard focus),
    // and on laptops (fine pointer, no data saver) fetch the games quietly once the start page is idle
    const pre = a => { const r = (a.getAttribute('href') || '').slice(1).split('/')[0]; if (r && window.DMLazy && !DMLazy.ready(r)) DMLazy.load(r).catch(() => {}); };
    $$('.dm-tile', mainEl).forEach(a => ['pointerdown', 'pointerenter', 'focus'].forEach(ev => a.addEventListener(ev, () => pre(a), { once: true, passive: true })));
    const saveData = navigator.connection && navigator.connection.saveData;
    if (!saveData && matchMedia('(pointer: fine)').matches) {
      const idle = window.requestIdleCallback || (f => setTimeout(f, 1500));
      idle(() => { if (window.DMLazy && !DMLazy.ready('spiele')) DMLazy.load('spiele').catch(() => {}); }, { timeout: 4000 });
    }
    // tapping "Musik hören" counts as consent for the Suno player in this browser session (notice sits right under the tiles)
    $$('[data-music-go]', mainEl).forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('dmd.sunoSession', Date.now()); } catch (e) { sunoPageOk = true; } }));
    if (H) {
      $$('[data-lang-set]', mainEl).forEach(b => b.onclick = () => { H.set(b.dataset.langSet); H.apply(document); drawLearnTile(); });
      H.apply(document);
      langHint(mainEl);
    }
    drawLearnTile();
    wireDaily();
  }
  function pathCard(id) {
    const p = DM.paths[id], g = DM.groups[p.group], done = pathDone(id);
    return `<a class="dm-path dm-g-${g.color}" href="#lernweg/${id}">
      <span class="dm-path-icon" aria-hidden="true">${p.icon}</span>
      <span class="dm-path-text"><span class="dm-path-meta">${g.label} · ${p.level}</span><b>${x(p.title)}</b><span>${x(p.who)}</span>
      ${done ? `<span class="dm-mini-progress"><i style="width:${Math.round(done / p.steps.length * 100)}%"></i></span><small>${done} von ${p.steps.length} Schritten erledigt</small>` : ''}</span>
    </a>`;
  }

  /* ---------- Lernwege ---------- */
  function paths() {
    page(`${crumbs([['Mein Lernweg']])}
      <div class="dm-head"><h1>Mein Lernweg</h1><p class="dm-lead">Jeder Weg ist eine Reihenfolge von Übungen. Hake ab, was du geschafft hast – dein Fortschritt bleibt auf deinem Gerät gespeichert.</p></div>
      ${fitPaths(mem.level).length ? `<section class="dm-section" aria-label="Wege für dein Niveau"><div class="dm-section-head"><h2>Für dein Niveau: ${x(mem.level)}</h2><p>Alle passenden Wege – dein Niveau änderst du im Kurs.</p></div><div class="dm-paths">${fitPaths(mem.level).map(pathCard).join('')}</div></section>` : ''}
      ${['start', 'alltag', 'pruefung', 'beruf'].map(gk => { const ids = DM.pathOrder.filter(id => DM.paths[id].group === gk); return ids.length ? `<section class="dm-section" aria-label="${x(DM.groups[gk].label)}"><div class="dm-section-head"><h2>${{ start: 'Neu in Deutschland', alltag: 'Deutsch im Alltag', pruefung: 'Prüfungen: DTZ, Leben in Deutschland, telc', beruf: 'Beruf: DTB B1 und B2' }[gk]}</h2><p>${{ start: 'Für den Anfang', alltag: 'Ohne Prüfungsdruck', pruefung: 'Mit Probeprüfung und echter Zeit', beruf: 'Berufssprachkurs – mit Probeprüfung' }[gk]}</p></div><div class="dm-paths">${ids.map(pathCard).join('')}</div></section>` : ''; }).join('')}
      <p class="dm-center"><a class="dm-btn" href="#simulation">Direkt zu den Prüfungssimulationen</a> <a class="dm-btn dm-btn-quiet" href="#wegweiser">Ich weiß nicht, welcher Weg passt</a></p>`);
  }
  /* Lernkarten-Rückseite eines Schritts: Tipp + passende Materialien (nur echte Seiten der Website) */
  const STEP_TIPS = {
    'Lektion': 'Lies zuerst den Dialog, dann sprich die Sätze laut nach.',
    'Wörter': 'Sag jedes Wort mit Artikel laut: „der Tisch“, nicht nur „Tisch“.',
    'Hören': 'Höre zuerst ohne Text, dann mit Text. Wiederhole schwierige Stellen.',
    'Lesen': 'Lies erst die Fragen, dann den Text – so suchst du gezielt.',
    'Sprechen': 'Sprich laut und in ganzen Sätzen. Nimm dich ruhig auf und höre dich an.',
    'Schreiben': 'Schreibe kurze, klare Sätze. Prüfe danach mit der Checkliste.',
    'Video': 'Schau das Video mit Pausen und schreibe dir 2–3 Beispielsätze auf.',
    'Spiel': 'Spiele eine Runde und wiederhole die Fragen, die du falsch hattest.',
    'Simulation': 'Übe wie in der Prüfung: Zeit stoppen, erst danach die Lösungen ansehen.',
    'Prüfung': 'Übe wie in der Prüfung: Zeit stoppen, erst danach die Lösungen ansehen.',
    'Vorbereitung': 'Übe wie in der Prüfung: Zeit stoppen, erst danach die Lösungen ansehen.'
  };
  const MAT_GRAM = ['Arbeitsblätter zur Grammatik (PDF)', '#material/grammatik'], VID = ['Erklärvideos', '#videos'], MAT_PRUEF = ['Prüfungs-Arbeitsblätter (PDF)', '#material/pruefung'];
  const STEP_EXTRA = {
    'Lektion': [MAT_GRAM, ['Wortlisten (PDF)', '#material/wortschatz'], VID],
    'Wörter': [['Wortlisten (PDF)', '#material/wortschatz'], MAT_GRAM, VID],
    'Lernen': [MAT_GRAM, ['Wortlisten (PDF)', '#material/wortschatz'], VID],
    'Hören': [['Hör- und Lese-Blätter (PDF)', '#material/lesen-hoeren'], ['Weitere Hörtexte', '#hoeren'], VID],
    'Lesen': [['Hör- und Lese-Blätter (PDF)', '#material/lesen-hoeren'], ['Weitere Lesetexte', '#lesen/training'], VID],
    'Sprechen': [['Sprech-Arbeitsblätter (PDF)', '#material/sprechen'], ['Weitere Sprechübungen', '#ueben/sprechen'], VID],
    'Schreiben': [['Schreib-Bausteine', '#schreiben'], MAT_GRAM, VID],
    'Video': [['Alle Videos', '#videos'], ['Arbeitsblätter (PDF)', '#material']],
    'Spiel': [['Alle Lernspiele', '#spiele'], ['Arbeitsblätter (PDF)', '#material']]
  };
  const stepBack = (kind, url, desc) => {
    const tip = STEP_TIPS[kind] || 'Arbeite in Ruhe. Du kannst jede Übung beliebig oft wiederholen.';
    const extra = (STEP_EXTRA[kind] || [MAT_PRUEF, ['Prüfungssimulationen', '#simulation'], VID]).filter(e => e[1] !== url);
    return `<p class="dm-back-h">Das machst du hier</p><p class="dm-back-p">${x(desc)}</p>
      <p class="dm-back-h">Tipp</p><p class="dm-back-p">${x(tip)}</p>
      <p class="dm-back-h">Dazu passt</p><ul class="dm-back-links">${extra.map(([t, h]) => `<li><a href="${h}">${x(t)} →</a></li>`).join('')}</ul>`;
  };
  async function pathPage(id) {
    const p = DM.paths[id]; if (!p) return paths();
    const g = DM.groups[p.group];
    const flipped = new Set();
    const render = () => {
      const done = pathDone(id), next = p.steps.find(s => !mem.done['weg:' + id + ':' + s[1]]);
      page(`${crumbs([['Mein Lernweg', '#lernweg'], [p.title]])}
      <div class="dm-head dm-path-head dm-g-${g.color}">
        <span class="dm-path-icon" aria-hidden="true">${p.icon}</span>
        <div><p class="dm-path-meta">${g.label} · ${p.level}</p><h1>${x(p.title)}</h1><p class="dm-lead">${x(p.intro)}</p></div>
      </div>
      <div class="dm-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${p.steps.length}" aria-valuenow="${done}" aria-label="Fortschritt"><i style="width:${Math.round(done / p.steps.length * 100)}%"></i></div>
      <p class="dm-progress-text">${done ? `${done} von ${p.steps.length} Schritten erledigt.` : 'Noch nichts erledigt – fang einfach mit Schritt 1 an.'} ${next ? `<a href="${next[1]}">Nächster Schritt: ${x(next[0])}</a>` : '<b>Super, alles geschafft!</b>'}</p>
      ${id === 'dtz' ? '<p class="dm-progress-text"><a class="dm-dtz30-link" href="#dtz-30-tage"><span aria-hidden="true">📅</span> Lieber mit festem Plan? DTZ in 30 Tagen – jeden Tag 20–40 Minuten</a></p>' : ''}
      <div class="dm-split">
        <div class="dm-steps-wrap"><p class="dm-steps-hint"><b>So geht's:</b> Tippe bei einem Schritt auf <b>„Starten“</b>. Danach kommst du hierher zurück und markierst ihn als erledigt.</p>
        <ol class="dm-steps">${p.steps.map(([title, url, desc, kind], i) => {
          const k = 'weg:' + id + ':' + url, isDone = !!mem.done[k], isNext = !!next && next[1] === url, fl = flipped.has(k);
          const actions = `<div class="dm-step-actions"><a class="dm-btn dm-step-go${isNext || !isDone ? '' : ' dm-btn-quiet'}" href="${url}">${isDone ? 'Nochmal üben' : isNext ? 'Hier weitermachen ▶' : 'Starten ▶'}</a>
            <button type="button" class="dm-step-done" data-done="${x(k)}" aria-pressed="${isDone}">${isDone ? '✓ Erledigt' : 'Als erledigt markieren'}</button></div>`;
          return `<li class="${isDone ? 'is-done' : ''}${isNext ? ' is-next' : ''}${fl ? ' is-flipped' : ''}" data-flip="${x(k)}"><div class="dm-flip">
            <div class="dm-face dm-face-front"${fl ? ' aria-hidden="true"' : ''}><span class="dm-step-no" aria-hidden="true">${isDone ? '✓' : i + 1}</span>
              <div class="dm-step-body"><span class="dm-tag">${kind}</span><a href="${url}" class="dm-step-link"><b>${x(title)}</b><span>${x(desc)}</span></a>${actions}</div>
              <button type="button" class="dm-flipbtn" data-flipbtn aria-label="Karte umdrehen: Tipp und passende Materialien zu „${x(title)}“"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg><span>Mehr</span></button></div>
            <div class="dm-face dm-face-back"${fl ? '' : ' aria-hidden="true"'}><div class="dm-back-body"><span class="dm-tag">${kind}</span><b class="dm-back-title">${x(title)}</b>${stepBack(kind, url, desc)}</div>
              <button type="button" class="dm-flipbtn" data-flipbtn aria-label="Karte zurückdrehen"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg><span>Zurück</span></button></div></div></li>`;
        }).join('')}</ol></div>
        <aside class="dm-aside">
          ${note(p.tip)}
        </aside>
      </div>
      ${['bridge', 'repeat', 'dtbb2'].includes(id) ? '<p class="dm-small">B2 Beruf: Die Übungen orientieren sich am beruflichen Deutsch und am Deutsch-Test für den Beruf B2. Wenn du eine andere B2-Prüfung machst, prüfe das Format bei deinem Anbieter.</p>' : ''}
      <div id="dm-path-videos"></div>`);
      $$('[data-flipbtn]').forEach(bt => bt.onclick = () => {
        const li = bt.closest('li'), key = li.dataset.flip, on = !li.classList.contains('is-flipped');
        li.classList.toggle('is-flipped', on); if (on) flipped.add(key); else flipped.delete(key);
        li.querySelector('.dm-face-front').setAttribute('aria-hidden', on ? 'true' : 'false'); li.querySelector('.dm-face-back').setAttribute('aria-hidden', on ? 'false' : 'true');
        (li.querySelector(on ? '.dm-face-back .dm-flipbtn' : '.dm-face-front .dm-flipbtn') || bt).focus({ preventScroll: true });
      });
      $$('[data-done]').forEach(c => c.onclick = () => { if (mem.done[c.dataset.done]) delete mem.done[c.dataset.done]; else mem.done[c.dataset.done] = Date.now(); save(); render(); });
      const cat = { dtz: 'pruefung', repeat: 'pruefung', bridge: 'deutsch', start: 'deutsch', sprechen: 'deutsch', schreiben: 'pruefung', lid: 'orientierung', telcb1: 'pruefung', telcb2: 'pruefung', dtbb1: 'pruefung', dtbb2: 'pruefung' }[id];
      videoSection(cat, 'Passende Videos').then(sec => sec && $('#dm-path-videos')?.replaceWith(sec));
    };
    render();
  }

  /* ---------- Lernstand sichern (alles lokal, nichts wird gesendet) ---------- */
  const SAVE_KEYS = ['dmd.v1', 'dmd.lang', 'dm-challenge', 'dm-spiele', 'dm-tagesmix', 'dm-nid', 'dm-mikula', 'dm-lino', 'dmd.vlang', 'dmd.eslang', 'dmd.b1fmt', 'dmd.b2fmt'];
  const b64enc = t => btoa(unescape(encodeURIComponent(t)));
  const b64dec = t => decodeURIComponent(escape(atob(t)));
  function stateBundle() {
    const data = {};
    SAVE_KEYS.forEach(k => { try { const v = localStorage.getItem(k); if (v !== null) data[k] = v; } catch { /* privater Modus */ } });
    return JSON.stringify({ app: 'deutsch-mit-dennis', v: 1, saved: new Date().toISOString(), data });
  }
  function download(name, text, type) {
    const a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type }));
    a.href = url; a.download = name; a.rel = 'noopener'; a.style.display = 'none';
    if (!('download' in a)) a.target = '_blank'; // old iOS: opens the file in a new tab instead
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 60000);
  }
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  // "only what is missing": fills empty values ('', null, undefined) of a from b, at every depth; existing entries win
  const fillIn = (a, b) => { Object.keys(b).forEach(k => { if (a[k] === undefined || a[k] === null || a[k] === '') a[k] = b[k]; else if (isObj(a[k]) && isObj(b[k])) fillIn(a[k], b[k]); }); return a; };
  // game records: like fillIn, but of two numbers the higher one stays (best, plays, points …)
  const bestOf = (a, b) => { Object.keys(b).forEach(k => { if (a[k] === undefined || a[k] === null) a[k] = b[k]; else if (isObj(a[k]) && isObj(b[k])) bestOf(a[k], b[k]); else if (typeof a[k] === 'number' && typeof b[k] === 'number') a[k] = Math.max(a[k], b[k]); }); return a; };
  // daily series (Tages-Challenge, B2-Tagesmix): the running series belongs to the device with the later day
  const seriesOf = (a, b) => {
    const newer = String(b.last || '') > String(a.last || ''), last = newer ? b.last : a.last, day = newer ? b.day : a.day;
    const streak = b.last === a.last ? Math.max(a.streak || 0, b.streak || 0) : newer ? b.streak : a.streak;
    const dates = [...new Set([...(a.doneDates || []), ...(b.doneDates || [])])].sort().slice(-30);
    bestOf(a, b);
    if (last) { a.last = last; a.streak = streak; }
    if (day) a.day = day;
    if (dates.length) a.doneDates = dates;
    return a;
  };
  // a code from somebody else must not bring HTML into the page: "<" is replaced in every text
  const clean = v => typeof v === 'string' ? v.replace(/</g, '‹') : Array.isArray(v) ? v.map(clean) : isObj(v) ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== '__proto__').map(([k, w]) => [clean(k), clean(w)])) : v;
  function restoreState(raw) {
    let obj; const t = String(raw || '').trim().replace(/^DMD1:/, '');
    if (!t) throw new Error('Bitte Datei auswählen oder Code einfügen.');
    try { obj = JSON.parse(t.startsWith('{') ? t : b64dec(t.replace(/\s+/g, ''))); } catch { throw new Error('Das ist kein gültiger Lernstand.'); }
    if (!obj || obj.app !== 'deutsch-mit-dennis' || typeof obj.data !== 'object') throw new Error('Das ist kein Lernstand von Deutsch mit Dennis.');
    let n = 0;
    Object.entries(obj.data).forEach(([k, v]) => {
      if (!SAVE_KEYS.includes(k) || typeof v !== 'string' || v.length > 2e6) return;
      if (k === 'dmd.v1') {
        let imp; try { imp = clean(JSON.parse(v)); } catch { return; } if (!isObj(imp)) return;
        // mistakes notebook: only well-formed entries (ids and boxes are written into the page)
        if (imp.fehler) {
          if (!isObj(imp.fehler) || !Array.isArray(imp.fehler.items)) imp.fehler = undefined;
          else { imp.fehler.learned = Number(imp.fehler.learned) || 0; imp.fehler.items = imp.fehler.items.filter(i => isObj(i) && /^[\w-]+$/.test(String(i.id))).map(i => ({ ...i, box: Math.min(5, Math.max(1, Math.round(Number(i.box)) || 1)) })); }
        }
        ['visited', 'done', 'drafts'].forEach(g => { mem[g] = Object.assign({}, imp[g] || {}, mem[g] || {}); });
        // course, 30-day plans, grammar, lessons, word pages …: everything that is missing here, existing entries win
        Object.keys(imp).forEach(g => { if (!['visited', 'done', 'drafts', 'mw', 'fehler', 'last', 'daily'].includes(g) && isObj(imp[g]) && isObj(mem[g])) fillIn(mem[g], imp[g]); });
        ['kurs', 'fehler', 'grammatik', 'beruf-b2', 'lektion', 'laute', 'lid', 'sim', 'diktat', 'schreibtraining'].forEach(g => { if (imp[g] && typeof imp[g] === 'object' && mem[g] && typeof mem[g] === 'object' && !Array.isArray(mem[g])) Object.keys(imp[g]).forEach(k2 => { if (mem[g][k2] === undefined) mem[g][k2] = imp[g][k2]; else if (imp[g][k2] && typeof imp[g][k2] === 'object' && !Array.isArray(imp[g][k2]) && typeof mem[g][k2] === 'object' && !Array.isArray(mem[g][k2])) mem[g][k2] = Object.assign({}, imp[g][k2], mem[g][k2]); }); });
        // word notebook and mistakes: lists are joined, entries that exist on this device win
        if (Array.isArray(imp.mw) && window.DMWoerter) DMWoerter.merge(imp.mw);
        const a = mem.fehler && mem.fehler.items, b = imp.fehler && imp.fehler.items;
        if (Array.isArray(a) && Array.isArray(b) && a !== b) { const ids = new Set(a.map(i => i && i.id)); b.forEach(i => { if (i && i.id !== undefined && !ids.has(i.id)) a.push(i); }); }
        if (imp.fehler && mem.fehler && Array.isArray(a)) mem.fehler.learned = Math.max(Number(mem.fehler.learned) || 0, Number(imp.fehler.learned) || 0);
        Object.keys(imp).forEach(g => { if (!['visited', 'done', 'drafts', 'mw'].includes(g) && mem[g] === undefined) mem[g] = imp[g]; });
        save(); n++;
      } else {
        try {
          const here = localStorage.getItem(k); let val = clean(v), game = null;
          if (/^dm-(spiele|tagesmix|challenge|mikula|lino)$/.test(k)) { try { game = clean(JSON.parse(v)); } catch { return; } if (!isObj(game)) return; val = JSON.stringify(game); }
          if (here === null) { localStorage.setItem(k, val); n++; return; }
          if (!game) return;
          // Lino merges its own backup copy when the game starts (coins need its bookkeeping, see spiele/lino.js)
          if (k === 'dm-lino') { localStorage.setItem('dm-lino-sicherung', val); n++; return; }
          let cur = {}; try { cur = JSON.parse(here); } catch { /* unreadable: replaced */ }
          const next = JSON.stringify((k === 'dm-spiele' || k === 'dm-mikula' ? bestOf : seriesOf)(isObj(cur) ? cur : {}, game));
          if (next !== here) { localStorage.setItem(k, next); n++; }
        } catch { /* privater Modus */ }
      }
    });
    if (!n) throw new Error('Es gab nichts Neues zu übernehmen.');
    return n;
  }
  function lernstand() {
    page(`${crumbs([['Lernstand sichern']])}
      <div class="dm-head"><h1>Lernstand sichern</h1><p class="dm-lead">Alles bleibt auf deinem Gerät. Nichts wird an mich gesendet.</p></div>
      <section class="dm-card dm-ls"><h2><span aria-hidden="true">💾</span> Lernstand sichern</h2>
        <p>Dein Lernstand ist nur auf diesem Gerät. Neues Handy? Speichere hier die Datei und öffne sie auf dem neuen Handy.</p>
        <p class="dm-row"><button type="button" class="dm-btn" id="ls-save">Datei speichern</button><button type="button" class="dm-btn dm-btn-quiet" id="ls-copy">Code kopieren</button><button type="button" class="dm-btn dm-btn-quiet" id="ls-share" hidden>Senden …</button></p>
        <h3>Wiederherstellen</h3>
        <p><label for="ls-file">Datei auswählen</label><br><input type="file" id="ls-file"></p>
        <p><label for="ls-code">oder Code einfügen</label><br><textarea id="ls-code" rows="3" class="dm-ls-code" spellcheck="false" data-nocheck></textarea></p>
        <p><button type="button" class="dm-btn dm-btn-quiet" id="ls-restore">Wiederherstellen</button></p>
        <p id="ls-msg" class="dm-ls-msg" role="status" aria-live="polite"></p>
        <p class="dm-small">Beim Wiederherstellen bleiben deine vorhandenen Daten erhalten. Es kommt nur dazu, was fehlt.</p></section>`);
    const msg = t => { $('#ls-msg').textContent = t; };
    if (navigator.share) {
      const sh = $('#ls-share'); sh.hidden = false;
      sh.onclick = async () => { try { await navigator.share({ title: 'Mein Lernstand – Deutsch mit Dennis', text: 'DMD1:' + b64enc(stateBundle()) }); msg('✓ Gesendet. Bewahre die Nachricht auf. Der Code darin stellt deinen Lernstand wieder her.'); } catch (e) { if (e && e.name !== 'AbortError') msg('Senden hat nicht geklappt. Nimm „Code kopieren“.'); } };
    }
    $('#ls-save').onclick = () => { download(`deutsch-mit-dennis-lernstand-${new Date().toISOString().slice(0, 10)}.json`, stateBundle(), 'application/json'); msg('✓ Die Datei wird gespeichert (Ordner „Downloads“). Bewahre sie gut auf. Wenn nichts passiert: „Code kopieren“ nehmen.'); };
    $('#ls-copy').onclick = async () => {
      const code = 'DMD1:' + b64enc(stateBundle());
      try { await navigator.clipboard.writeText(code); msg('✓ Code kopiert. Schicke ihn dir selbst, zum Beispiel per WhatsApp oder E-Mail.'); }
      catch { const ta = $('#ls-code'); ta.value = code; ta.select(); msg('Bitte den Code im Feld markieren und kopieren.'); }
    };
    $('#ls-file').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { $('#ls-code').value = String(r.result).slice(0, 2e6); msg('Datei gelesen. Jetzt auf „Wiederherstellen“ tippen.'); }; r.readAsText(f); };
    $('#ls-restore').onclick = () => {
      try { const n = restoreState($('#ls-code').value); msg(`✓ Fertig: ${n} Bereiche übernommen. Die Seite lädt neu …`); setTimeout(() => location.reload(), 1200); }
      catch (err) { msg(err.message); }
    };
  }

  /* ---------- Dennis begrüßt dich in deiner Sprache (Text; Audio erscheint, sobald Dateien in assets/hallo/ liegen) ---------- */
  async function hallo() {
    const list = DM.hallo || [];
    let files = {}; try { const r = await fetch('assets/hallo/manifest.json?v=' + Math.floor(Date.now() / 36e5), { cache: 'no-cache' }); if (r.ok) files = (await r.json()).files || {}; } catch { /* ohne Audio */ }
    const RTL = ['ar', 'fa'], any = list.some(([c]) => files[c] && (files[c].src || files[c].video));
    page(`${crumbs([['Dennis in deiner Sprache']])}
      <div class="dm-head"><h1>Dennis in deiner Sprache</h1><p class="dm-lead">Hallo! Hier sagt Dennis dir in deiner Sprache, wie es losgeht. Danach lernst du Schritt für Schritt Deutsch.</p></div>
      <p class="dm-row"><a class="dm-btn" href="#kurs">▶ Niveau wählen und Kurs starten</a><a class="dm-btn dm-btn-quiet" href="#" data-tour-start>▶ Auf Deutsch: Dennis zeigt dir die Seite (Video)</a></p>
      <div class="dm-hallo-grid">${list.map(([c, name, text]) => { const f = files[c]; return `<article class="dm-card dm-hallo" lang="${c}" dir="${RTL.includes(c) ? 'rtl' : 'ltr'}"><header><img src="assets/avatar/dennis-avatar-klein.jpg" alt="" width="64" height="80" loading="lazy" decoding="async"><h2>${x(name)}</h2></header><p class="dm-hallo-t">${x(text)}</p>${f && f.video ? `<video controls playsinline preload="none" poster="assets/avatar/dennis-avatar.jpg" src="${x(f.video)}">${f.vtt ? `<track kind="captions" srclang="${c}" label="${x(name)}" src="${x(f.vtt)}" default>` : ''}</video>` : f && f.src ? `<audio controls preload="none" src="${x(f.src)}"></audio>` : ''}</article>`; }).join('')}</div>
      ${any ? '<p class="dm-small">🤖 Stimme mit KI erstellt (Stimmklon von Dennis). Die Texte wurden übersetzt, bitte melde Fehler über die Pinnwand.</p>' : '<p class="dm-small">Die Texte wurden übersetzt. Bitte melde Fehler über die Pinnwand.</p>'}`);
    // one greeting at a time
    const media = $$('.dm-hallo-grid video, .dm-hallo-grid audio');
    media.forEach(m => m.addEventListener('play', () => media.forEach(o => { if (o !== m) o.pause(); })));
  }

  /* ---------- Wegweiser ---------- */
  function wegweiser() {
    const w = DM.wegweiser;
    page(`${crumbs([['Welcher Weg passt?']])}
      <div class="dm-head"><h1>Welcher Weg passt zu mir?</h1><p class="dm-lead">Zwei kurze Fragen. Danach bekommst du einen Vorschlag. Das ist kein Test – nur eine Orientierung.</p></div>
      <form id="dm-ww" class="dm-card dm-form">
        <fieldset><legend>1. ${x(w.level.q)}</legend>${w.level.options.map(([v, t]) => `<label class="dm-option"><input type="radio" name="lvl" value="${v}" required><span><span class="dm-lvl">${v === 'A0' ? 'Start' : v}</span>${x(t)}</span></label>`).join('')}</fieldset>
        <fieldset><legend>2. ${x(w.goal.q)}</legend>${w.goal.options.map(([v, t]) => `<label class="dm-option"><input type="radio" name="goal" value="${v}" required><span>${x(t)}</span></label>`).join('')}</fieldset>
        <button class="dm-btn">Vorschlag zeigen</button>
        <div id="dm-ww-result" role="status" aria-live="polite"></div>
      </form>`);
    $('#dm-ww').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target), lvl = f.get('lvl'), goal = f.get('goal');
      if (!lvl || !goal) return;
      let pathId = goal, extra = '';
      if (lvl === 'A0' || lvl === 'A1') {
        pathId = 'start';
        extra = goal === 'start' ? '' : `Dein Ziel („${x(DM.paths[goal]?.title || '')}“) bleibt wichtig. Mit A1 legst du dafür das Fundament.`;
      } else if (['bridge', 'repeat', 'telcb2', 'dtbb2'].includes(goal) && lvl === 'A2') {
        extra = 'Für B2 brauchst du zuerst B1. Übe parallel die B1-Lektionen.';
      }
      const lessonLevel = lvl === 'A0' ? 'A1' : lvl;
      const p = DM.paths[pathId];
      $('#dm-ww-result').innerHTML = `<div class="dm-result"><h2>Mein Vorschlag für dich</h2>
        <a class="dm-path dm-g-${DM.groups[p.group].color}" href="#lernweg/${pathId}"><span class="dm-path-icon" aria-hidden="true">${p.icon}</span><span class="dm-path-text"><span class="dm-path-meta">${p.level}</span><b>${x(p.title)}</b><span>${x(p.who)}</span></span></a>
        ${extra ? `<p>${extra}</p>` : ''}
        <p>Passende Lektionen: <a href="#lernen/${lessonLevel}">Niveau ${lessonLevel}</a>.</p></div>`;
      mem.suggested = pathId; save();
      $('#dm-ww-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
  }

  /* ---------- Lektionen ---------- */
  function lessonsPage(sel) {
    if (!LEVELS.includes(sel)) sel = mem.level && LEVELS.includes(mem.level) ? mem.level : 'A1';
    if (!mem.level) { mem.level = sel; save(); }
    const imgFor = l => typeof platformImage === 'function' ? platformImage(l) : 'alltag';
    page(`${crumbs([['Lektionen']])}
      <div class="dm-head"><h1>Lektionen</h1><p class="dm-lead">Jede Lektion hat sieben kurze Schritte – von den ersten Wörtern bis zum Merkblatt.</p></div>
      <div class="dm-filter">
        <nav class="dm-tabs" aria-label="Niveau">${LEVELS.map(k => `<a href="#lernen/${k}" ${k === sel ? 'aria-current="page"' : ''}><b>${k === 'B2' ? 'B2 Beruf' : k}</b><small>${LEVEL_NAMES[k]}</small></a>`).join('')}</nav>
        <label class="dm-search"><span class="dm-sr">Thema suchen</span><input type="search" id="dm-q" placeholder="Thema suchen, z. B. Arzt, Wohnung, Beschwerde …"></label>
      </div>
      <p id="dm-count" class="dm-small" role="status"></p>
      <div class="dm-lessons" id="dm-lessons"></div>
      ${materialLinks('grammatik', 'Arbeitsblätter zur Grammatik')}
      <p class="dm-small">Die Lektionen vertiefen ausgewählte Themen. Sie ersetzen keinen vollständigen Sprachkurs.</p>`);
    const draw = () => {
      const q = $('#dm-q').value.trim().toLocaleLowerCase('de').normalize('NFD').replace(/\p{M}/gu, '').replace(/ß/g, 'ss');
      const hay = l => { const u = typeof platformUnits !== 'undefined' ? platformUnits[l.id] : null; return `${l.title} ${l.goal} ${l.rule} ${l.text} ${l.task} ${(l.words || []).join(' ')} ${u ? JSON.stringify(u) : ''} ${typeof vwords === 'function' && typeof lessonWords !== 'undefined' && lessonWords[l.id] ? vwords(l).map(w => w.word + ' ' + (w.example || '')).join(' ') : ''}`.toLocaleLowerCase('de').normalize('NFD').replace(/\p{M}/gu, '').replace(/ß/g, 'ss'); };
      const list = lessons.filter(l => q ? hay(l).includes(q) : l.level === sel);
      $('#dm-count').textContent = q ? `${list.length} Lektionen zu „${$('#dm-q').value}“ (alle Niveaus)` : `${list.length} Lektionen auf ${sel === 'B2' ? 'B2 Beruf' : sel}`;
      $('#dm-lessons').innerHTML = list.map(l => {
        const n = lessonProgress(l.id), i = lessons.filter(o => o.level === l.level).indexOf(l) + 1, done = (typeof platformDone !== 'undefined' && platformDone.has(l.id)) || mem.done['lektion:' + l.id];
        return `<a class="dm-lesson" href="#lektion/${l.id}">
          <span class="dm-lesson-img"><img src="assets/${imgFor(l)}-klein.webp" alt="" loading="lazy" onerror="this.parentNode.classList.add('is-empty');this.remove()"></span>
          <span class="dm-lesson-text"><span class="dm-path-meta">${l.level} · Lektion ${i}${done ? ' · ✓ bearbeitet' : n ? ` · ${n} von 7 Schritten` : ''}</span><b>${x(l.title)}</b><span>${x(l.goal)}</span></span></a>`;
      }).join('') || '<p class="dm-empty">Kein Thema gefunden. Versuche ein anderes Wort, zum Beispiel „Termin“ oder „Arbeit“.</p>';
    };
    $('#dm-q').oninput = draw; draw();
  }

  /* ---------- Üben: Übersicht ---------- */
  function practiceHub() {
    // Since 2026-12-18: 5 areas only (Lesen, Lernspiele, Kahoot, Bild, Beruf B2 have their own area / sit under Prüfung)
    page(`${crumbs([['Üben']])}
      <div class="dm-head"><h1>Üben</h1><p class="dm-lead">Grammatik, Wörter, Sprechen, Schreiben und Hören – ohne Prüfungsdruck.</p></div>
      <div class="dm-hub">
        <section class="dm-card dm-hub-card"><h2>🧩 Grammatik</h2><p>Ein Thema wählen, kurze Regel lesen, dann üben. Oder Sätze aus Liedern und Hörtexten in die richtige Reihenfolge bringen.</p><p class="dm-row"><a class="dm-btn" href="#grammatik">Grammatik nach Thema</a> <a class="dm-btn dm-btn-quiet" href="#satzpuzzle">Satz-Puzzle: Sätze ordnen</a></p></section>
        <section class="dm-card dm-hub-card"><h2>🔤 Wörter und Verben</h2><p>Unregelmäßige Verben nachschlagen und üben. Eigene Wörter merken und wiederholen.</p><div class="dm-pills"><a href="#verben"><b>Verben</b></a><a href="#meine-woerter"><b>Meine Wörter</b></a><a href="#spiele/karteikarten"><b>Wörter wischen</b><small>A1–C1</small></a></div></section>
        <section class="dm-card dm-hub-card"><h2>💬 Sprechen</h2><p>Kurze Situationen aus dem Alltag und Beruf. Mit Satzanfängen, Rückfrage und Beispiel zum Anhören.</p>${levelLinks('ueben/sprechen')}<a class="dm-inline-link" href="#laute">🗣️ Aussprache üben: Laute und Satzmelodie</a></section>
        <section class="dm-card dm-hub-card"><h2>✍️ Schreiben</h2><p>Plane deinen Text, schreib ihn und vergleiche mit einem Muster. Dein Entwurf bleibt auf deinem Gerät gespeichert.</p>${levelLinks('ueben/schreiben')}<a class="dm-inline-link" href="#schreiben/bausteine">Schreib-Bausteine: Anrede, Gruß, Verbindungswörter</a></section>
        <section class="dm-card dm-hub-card"><h2>👂 Hören und Diktat</h2><p>Satz hören und schreiben – das Diktat gibt es für jedes Niveau. Dazu Hörtexte mit natürlichen Stimmen.</p><div class="dm-pills">${LEVELS.map(k => `<a href="#diktat/${k}"><b>${k}</b></a>`).join('')}</div><p class="dm-row"><a class="dm-btn dm-btn-quiet" href="#hoeren">🎧 Alle Hörtexte</a></p></section>
      </div>`);
  }
  const levelLinks = base => `<div class="dm-pills">${LEVELS.map(k => `<a href="#${base}/${k}"><b>${k}</b><small>${{ A1: 'Erste Sätze', A2: 'Alltag', B1: 'Begründen', B2: 'Beruf' }[k]}</small></a>`).join('')}</div>`;

  /* ---------- Sprechen & Schreiben ---------- */
  // Exam tasks are marked by their title prefix ("telc B2 · Teil …", "DTB B2 · Teil …"); the scene bar gets a small group label.
  const EXAM_GROUP = { 'telc B2': 'telc B2 Mündlich', 'DTB B2': 'DTB B2 Sprechen' };
  const examGroup = t => (/^(telc B2|DTB B2) ·/.exec(t || '') || [])[1] || '';
  function practice(mode, sel, raw) {
    if (!['sprechen', 'schreiben'].includes(mode)) mode = 'sprechen';
    if (!LEVELS.includes(sel)) sel = 'A1';
    const scenes = allScenes(sel);
    if (!scenes.length) return practiceHub();
    const writing = mode === 'schreiben';
    // Oral exam parts (telc/DTB) are speaking-only: hide them in writing mode. Links and drafts keep the original scene index.
    const vis = scenes.map((_, i) => i).filter(i => !(writing && examGroup(scenes[i].title)));
    const n0 = Math.max(0, Math.min(scenes.length - 1, Number(raw) || 0)), n = vis.includes(n0) ? n0 : vis[0], s = scenes[n];
    const pos = vis.indexOf(n), firstWrite = scenes.findIndex(sc => !examGroup(sc.title)), writeIdx = examGroup(s.title) ? Math.max(0, firstWrite) : n;
    const key = `${mode}/${sel}/${n}`;
    const goals = { A1: '2–3 kurze Sätze.', A2: 'Eine kurze Nachricht mit 4–6 Sätzen.', B1: 'Ein zusammenhängender Text mit etwa 6–9 Sätzen.', B2: 'Ein klar gegliederter Text: Anliegen, Begründung, Lösung, Abschluss.' };
    const checks = writing ? s.checks : (sel === 'A1' ? ['Ich sage einen passenden Satz.', 'Ich antworte auf eine Frage.'] : ['Ich gehe auf die Situation ein.', 'Ich spreche möglichst frei.', 'Ich reagiere auf mein Gegenüber.', 'Ich stelle selbst eine Frage.']);
    page(`${crumbs([['Üben', '#ueben'], [writing ? 'Schreiben' : 'Sprechen'], [`${sel}: ${s.title}`]])}
      <div class="dm-head dm-head-row"><div><h1>${writing ? 'Schreiben' : 'Sprechen'} · ${sel}</h1><p class="dm-lead">${writing ? 'Planen, schreiben, vergleichen, verbessern.' : 'Erst mit Hilfen, dann frei. Allein oder zu zweit.'}</p></div>
        <div class="dm-switch" role="group" aria-label="Übungsart"><a href="#ueben/sprechen/${sel}/${n}" ${!writing ? 'aria-current="page"' : ''}>💬 Sprechen</a><a href="#ueben/schreiben/${sel}/${writeIdx}" ${writing ? 'aria-current="page"' : ''}>✍️ Schreiben</a></div></div>
      <nav class="dm-tabs dm-tabs-small" aria-label="Niveau">${LEVELS.map(k => `<a href="#ueben/${mode}/${k}" ${k === sel ? 'aria-current="page"' : ''}><b>${k}</b></a>`).join('')}</nav>
      <nav class="dm-scenes" aria-label="Situation wählen">${vis.map((i, k) => { const sc = scenes[i], g = examGroup(sc.title), head = g && g !== examGroup(k ? scenes[vis[k - 1]].title : '') ? `<span class="dm-scenes-group" style="flex:none;align-self:center;font-size:14px;font-weight:700;padding:0 2px 0 8px;white-space:nowrap">${EXAM_GROUP[g]}:</span>` : ''; return `${head}<a href="#ueben/${mode}/${sel}/${i}" ${i === n ? 'aria-current="page"' : ''}>${x(sc.title)}</a>`; }).join('')}</nav>
      ${writing && ['A2', 'B1'].includes(sel) && DM.schreibPlus ? `<p class="dm-row st-quick"><a class="dm-btn dm-btn-quiet" href="#ueben/schreiben/${sel}/verbessern">✏️ Verbessere den Satz</a><a class="dm-btn dm-btn-quiet" href="#ueben/schreiben/${sel}/antworten">💬 Antworte auf eine Nachricht</a>${sel === 'B1' ? '<a class="dm-btn dm-btn-quiet" href="#ueben/schreiben/B1/korrigieren">🔎 Korrigier den Brief</a>' : ''}</p>` : ''}
      ${writing && sel === 'B2' && DM.schreibPlus ? '<p class="dm-row st-quick"><a class="dm-btn dm-btn-quiet" href="#ueben/schreiben/B2/amtsdeutsch">📄 Amtsdeutsch und Klartext</a></p>' : ''}
      <div class="dm-practice">
        <section class="dm-card">
          <p class="dm-path-meta">Situation ${pos + 1} von ${vis.length}</p>
          <h2>${x(s.title)}</h2>
          <figure class="dm-scene-img"><img src="assets/${x(s.image)}.webp" alt="" loading="lazy" onerror="this.parentNode.remove()"></figure>
          <p class="dm-task">${x(!writing && s.speak || s.task)}</p>
          <h3>${writing ? '1. Plane deinen Text' : '1. Sprich laut'}</h3>
          <ul class="dm-list">${s.prompts.map(t => `<li>${x(t)}</li>`).join('')}</ul>
          <details ${sel === 'A1' ? 'open' : ''}><summary>Satzanfänge helfen</summary><ul class="dm-starters">${s.starters.map(t => `<li>${x(t)}</li>`).join('')}</ul></details>
          ${writing ? '' : `<h3>2. Antworte auf eine Rückfrage</h3><details><summary>Die andere Person sagt …</summary><p class="dm-model">${x(s.reply)}</p>${speakBtn(s.reply, 'Rückfrage anhören')}<p>${sel === 'A1' ? 'Antworte mit einem Satz.' : 'Reagiere darauf. Stelle danach selbst eine Frage.'}</p></details><p class="dm-small">${sel === 'A1' ? 'Übt zu zweit. Tauscht die Rollen.' : 'Allein: Sprich beide Rollen. Zu zweit: Tauscht die Rollen und verändert ein Detail.'}</p>`}
        </section>
        <section class="dm-card">
          <h2>${writing ? '2. Schreib deinen Entwurf' : 'Deine Stichwörter'}</h2>
          <p>${writing ? goals[sel] : 'Notiere Wörter. Sprich danach möglichst frei.'}</p>
          <label class="dm-sr" for="dm-draft">${writing ? 'Mein Text' : 'Meine Notizen'}</label>
          <textarea id="dm-draft" rows="${sel === 'A1' ? 5 : 10}" placeholder="${writing ? 'Schreib hier deinen Text …' : 'Stichwörter …'}">${x(mem.drafts[key] || '')}</textarea>
          <p class="dm-small" id="dm-words" aria-live="polite"></p>
          <div class="dm-row"><button type="button" class="dm-btn dm-btn-quiet" id="dm-dl">Text herunterladen</button>${writing ? speakBtn('', 'Meinen Text vorlesen', 'id="dm-read-own"') : ''}<button type="button" class="dm-btn dm-btn-quiet" id="dm-clear">Leeren</button></div>
          <h3>${writing ? '3. Vergleiche und verbessere' : '3. Hör dir ein Beispiel an'}</h3>
          <details><summary>Eine mögliche Lösung</summary><p class="dm-model">${x(s.model)}</p>${speakBtn(s.model.replace(/\n/g, ' '), 'Beispiel anhören')}<p class="dm-small">Andere passende Sätze sind auch richtig.</p></details>
          <fieldset class="dm-checks"><legend>${writing ? 'Prüfe deinen Text' : 'Prüfe deine Antwort'}</legend>${checks.map(t => `<label class="dm-check"><input type="checkbox"> <span>${x(t)}</span></label>`).join('')}</fieldset>
          <p>${writing ? 'Verbessere mindestens eine Stelle. Lies den Text danach laut.' : 'Zweite Runde: Schließ das Beispiel. Sprich noch einmal und ändere eine Information.'}</p>
          <p class="dm-small">Dein Text bleibt auf diesem Gerät gespeichert. Mit „Text prüfen“ bekommst du sofort Hinweise zu Rechtschreibung und Grammatik.</p>
        </section>
      </div>
      ${writing ? '' : speechCoach()}
      <div class="dm-row dm-next">
        <a class="dm-btn" href="#ueben/${mode}/${sel}/${vis[(pos + 1) % vis.length]}">Nächste Situation</a>
        <a class="dm-btn dm-btn-quiet" href="#ueben/${writing ? 'sprechen' : 'schreiben'}/${sel}/${writing ? n : writeIdx}">${writing ? 'Diese Situation sprechen' : 'Diese Situation schreiben'}</a>
        ${s.lesson ? `<a href="#lektion/${s.lesson}">Passende Lektion</a>` : ''}${writing ? ' · <a href="#schreiben/bausteine">Schreib-Bausteine</a>' : ''}
      </div>`);
    const curScene = $('.dm-scenes [aria-current]');
    if (curScene) { const bar = curScene.parentNode; bar.scrollLeft += curScene.getBoundingClientRect().left - bar.getBoundingClientRect().left - 16; }
    const box = $('#dm-draft'), words = $('#dm-words');
    const count = () => { const n = (box.value.match(/[\p{L}\p{N}]+/gu) || []).length; words.textContent = n ? `${n} Wörter · automatisch gespeichert` : ''; const r = $('#dm-read-own'); if (r) r.dataset.speak = box.value; };
    let t; box.oninput = () => { clearTimeout(t); t = setTimeout(() => { if (box.value.trim()) mem.drafts[key] = box.value; else delete mem.drafts[key]; save(); count(); }, 300); };
    count();
    $('#dm-dl').onclick = () => { const blob = new Blob([`${s.title}\n\n${box.value}`], { type: 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mein-deutsch-text.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
    $('#dm-clear').onclick = () => { if (!box.value || confirm('Text wirklich löschen?')) { box.value = ''; delete mem.drafts[key]; save(); count(); box.focus(); } };
    bindSpeakButtons();
    if (!writing) bindSpeechCoach();
  }


  /* ---------- Sprech-Coach: einsprechen, mitschreiben lassen, korrigieren ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const speechCoach = () => `<section class="dm-card dm-coach" id="dm-coach" aria-labelledby="coach-h">
      <div class="dm-coach-top"><img class="dm-coach-ico" src="assets/3d/studiomikro.webp" alt="" width="192" height="192" aria-hidden="true"><div><h2 id="coach-h">Einsprechen und korrigieren lassen</h2>
      <p>Sprich deine Antwort laut ins Mikrofon. Die Seite schreibt mit, was sie verstanden hat, und zeigt dir danach Fehler in Grammatik und Wortformen.</p></div></div>
      <div class="dm-coach-stage">
        <button type="button" class="dm-coach-rec" id="dm-coach-rec" aria-pressed="false"><span class="dm-coach-dot" aria-hidden="true"></span><span class="dm-coach-label">Aufnahme starten</span></button>
        <div class="dm-coach-meter" aria-hidden="true">${'<i></i>'.repeat(24)}</div>
        <span class="dm-coach-time" id="dm-coach-time" role="timer">00:00</span>
      </div>
      <p class="dm-coach-live" id="dm-coach-live" aria-live="polite"></p>
      <div id="dm-coach-result" hidden>
        <audio controls id="dm-coach-audio"></audio>
        <p class="dm-coach-stats" id="dm-coach-stats"></p>
        <label for="dm-coach-text"><b>Das hat das Mikrofon verstanden</b> <small>(stimmt ein Wort nicht? Dann hast du es vielleicht undeutlich gesprochen – du kannst es auch korrigieren)</small></label>
        <textarea id="dm-coach-text" data-speech="1" rows="4"></textarea>
      </div>
      <p class="dm-small dm-coach-privacy">Zuerst fragt dein Browser, ob die Seite das Mikrofon benutzen darf. ${SR ? 'Für das Live-Mitschreiben nutzt dein Browser seine eigene Spracherkennung – in Chrome und Edge wird der Ton dafür an Google bzw. Microsoft übertragen. ' : ''}Nach der Aufnahme wird sie für eine genauere Erkennung an die KI-Spracherkennung Whisper bei Cloudflare geschickt und dort nicht gespeichert. Die Korrektur nutzt LanguageTool und eigene Regeln für typische Lernerfehler. <a href="/datenschutz/">Datenschutz</a></p>
    </section>`;
  function bindSpeechCoach() {
    const btn = $('#dm-coach-rec'); if (!btn) return;
    let rec = null, recog = null, stream = null, ctx = null, raf = 0, t0 = 0, tick = 0, chunks = [], finalText = '', on = false, url = null, waitRec = false, waitSr = false, guard = 0;
    const bars = [...document.querySelectorAll('.dm-coach-meter i')], live = $('#dm-coach-live'), timeEl = $('#dm-coach-time');
    const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const stop = () => {
      if (!on) return; on = false; btn.classList.remove('is-on'); btn.setAttribute('aria-pressed', 'false'); btn.querySelector('.dm-coach-label').textContent = 'Noch einmal aufnehmen';
      cancelAnimationFrame(raf); clearInterval(tick); bars.forEach(b => b.style.transform = '');
      waitRec = !!(rec && rec.state !== 'inactive'); waitSr = !!recog;
      try { recog && recog.stop(); } catch {} try { waitRec && rec.stop(); } catch {}
      stream && stream.getTracks().forEach(t => t.stop()); ctx && ctx.close().catch(() => {});
      clearTimeout(guard); guard = setTimeout(() => { waitRec = waitSr = false; done(); }, 2500); done();
    };
    let finished = true;
    const done = () => { if (finished || waitRec || waitSr) return; finished = true; clearTimeout(guard); finish(); };
    let lastBlob = null;
    const finish = async () => {
      $('#dm-coach-audio').hidden = !url;
      const M = window.DMMitschrift;
      if (lastBlob && M?.whisper) {
        $('#dm-coach-result').hidden = true; live.textContent = '🔍 Ich höre mir deine Aufnahme noch einmal genau an …';
        try { const w = await M.whisper(lastBlob); if (w) { finalText = w; live.dataset.interim = w; } } catch {}
      }
      const secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
      const text = (live.dataset.interim || finalText || '').replace(/\s+/g, ' ').trim();
      const ta = $('#dm-coach-text'); ta.value = text ? text.charAt(0).toUpperCase() + text.slice(1) + (/[.!?]$/.test(text) ? '' : '.') : '';
      const words = (text.match(/[\p{L}\p{N}]+/gu) || []).length;
      $('#dm-coach-result').hidden = false;
      $('#dm-coach-stats').innerHTML = `<span>⏱ ${fmt(secs)} gesprochen</span><span>💬 ${words} Wörter</span>${words ? `<span>🚀 ${Math.round(words / secs * 60)} Wörter pro Minute</span>` : ''}`;
      live.textContent = text ? '' : 'Ich habe leider nichts verstanden. Sprich lauter und näher am Mikrofon – oder schreib unten, was du gesagt hast.';
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      if (text) setTimeout(() => { const b = ta.parentNode.querySelector('.sc-btn'); if (b) b.click(); }, 150);
    };
    btn.onclick = async () => {
      if (on) { stop(); return; }
      if (!navigator.mediaDevices?.getUserMedia) { live.textContent = 'Dein Browser erlaubt hier keine Aufnahme. Versuche es mit Chrome, Edge oder Safari.'; return; }
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch { live.textContent = 'Das Mikrofon ist nicht freigegeben. Erlaube den Zugriff in der Adresszeile (Schloss-Symbol) und versuche es noch einmal.'; return; }
      on = true; finished = false; finalText = ''; live.dataset.interim = ''; chunks = []; lastBlob = null; t0 = Date.now(); rec = null; recog = null;
      btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); btn.querySelector('.dm-coach-label').textContent = 'Aufnahme beenden';
      $('#dm-coach-result').hidden = true; live.textContent = SR ? 'Ich höre zu … Sprich jetzt.' : 'Aufnahme läuft … Sprich jetzt.';
      tick = setInterval(() => { timeEl.textContent = fmt(Math.round((Date.now() - t0) / 1000)); if (Date.now() - t0 > 180000) stop(); }, 250);
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)(); const an = ctx.createAnalyser(); an.fftSize = 64; ctx.createMediaStreamSource(stream).connect(an);
        const data = new Uint8Array(an.frequencyBinCount);
        const draw = () => { an.getByteFrequencyData(data); bars.forEach((b, i) => { b.style.transform = `scaleY(${0.12 + (data[i % data.length] / 255) * 0.88})`; }); raf = requestAnimationFrame(draw); }; draw();
      } catch {}
      if (window.MediaRecorder) {
        rec = new MediaRecorder(stream); rec.ondataavailable = e => e.data.size && chunks.push(e.data);
        rec.onstop = () => { if (url) URL.revokeObjectURL(url); lastBlob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }); url = URL.createObjectURL(lastBlob); $('#dm-coach-audio').src = url; waitRec = false; done(); };
        rec.start();
      }
      if (SR && window.DMMitschrift) {
        recog = DMMitschrift.start((fin, interim, ended, err) => {
          finalText = fin; live.dataset.interim = (fin + ' ' + interim).trim();
          if (err) live.textContent = 'Die Spracherkennung ist in diesem Browser gesperrt. Deine Aufnahme läuft trotzdem.';
          else if (on) live.textContent = live.dataset.interim ? '„' + live.dataset.interim + ' …“' : 'Ich höre zu … Sprich jetzt.';
          if (ended && !on) { waitSr = false; done(); }
        });
      }
    };
    window.addEventListener('hashchange', stop, { once: true });
  }

  /* ---------- Schreib-Bausteine ---------- */
  function toolkit() {
    page(`${crumbs([['Üben', '#ueben'], ['Schreib-Bausteine']])}
      <div class="dm-head"><h1>Schreib-Bausteine</h1><p class="dm-lead">Feste Formulierungen für Nachrichten, Briefe und E-Mails. Lerne sie als ganze Sätze.</p></div>
      <div class="dm-toolkit">${DM.toolkit.map(b => `<section class="dm-card"><p class="dm-path-meta">${b.level}</p><h2>${x(b.title)}</h2>${b.groups.map(([h, items]) => `<h3>${x(h)}</h3><ul class="dm-phrases">${items.map(i => `<li>${x(i)}</li>`).join('')}</ul>`).join('')}<p class="dm-tipline">${x(b.note)}</p></section>`).join('')}</div>
      <div class="dm-row dm-next"><a class="dm-btn" href="#ueben/schreiben/A2">Jetzt schreiben üben</a><a class="dm-btn dm-btn-quiet" href="#training/dtz-schreiben">DTZ-Brief üben</a><a class="dm-btn dm-btn-quiet" href="/dtz-schreiben/">DTZ-Vorbereitungspaket</a><a class="dm-btn dm-btn-quiet" href="#training/dtb-schreiben">B2-Kundenantwort üben</a></div>`);
  }

  /* Wrong answers of a fully answered Hören / Lesen exercise go into "Meine Fehler" (silently, once per page view) */
  function noteWrong(questions, form, seen, extra) {
    questions.forEach((q, i) => {
      if (seen.has(i) || Number(form.get('q' + i)) === q.answer) return;
      seen.add(i);
      window.DMFehler?.add({ q: q.q, a: q.options[q.answer], opts: q.options, hint: q.why, ...extra });
    });
  }

  /* ---------- Hören ---------- */
  const listenSet = id => (DM.listening || {})[id] || (DM.listeningExam || {})[id];
  const setCard = (id, set, color) => { const done = set.items.filter((_, i) => mem.done[`hoeren:${id}:${i}`] !== undefined).length;
    return `<a class="dm-path dm-g-${color}" href="${(DM.listening || {})[id] ? `/hoeren/${id}/` : `#hoeren/${id}`}"><span class="dm-path-icon" aria-hidden="true">🎧</span><span class="dm-path-text"><span class="dm-path-meta">${set.level} · ${set.exam}</span><b>${x(set.title)}</b><span>${set.items.length} Hörtexte: ${x([...new Set(set.items.map(i => i.type))].slice(0, 3).join(', '))} …</span>${done ? `<span class="dm-mini-progress"><i style="width:${Math.round(done / set.items.length * 100)}%"></i></span><small>${done} von ${set.items.length} bearbeitet</small>` : ''}</span></a>`; };
  function listeningHub() {
    const ex = DM.listeningExam || {};
    const group = g => Object.entries(ex).filter(([, s]) => s.group === g);
    page(`${crumbs([['Üben', '#ueben'], ['Hören']])}
      <div class="dm-head dm-head-art"><div><h1>Hören</h1><p class="dm-lead">Ansagen, Mailbox-Nachrichten, Gespräche und Radiobeiträge – mit Fragen und Lösungen. Die Texte sind mit natürlich klingenden KI-Stimmen vertont, verschiedene Figuren sprechen.</p></div><span class="dm-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></div>
      <section class="dm-section"><div class="dm-section-head"><h2>Für den Anfang: kurze Hörtexte</h2><p>A1 bis B1 · Alltag und Beruf · ohne Prüfungsdruck</p></div>
        <div class="dm-paths">${Object.entries(DM.listening).map(([id, set]) => setCard(id, set, id === 'beruf' ? 'sky' : 'mint')).join('')}</div></section>
      <section class="dm-section"><div class="dm-section-head"><h2>DTZ Hören – Übungssätze</h2><p>A2–B1 · Sätze 1–4 mit allen vier Teilen wie in der Prüfung, Satz 5 wird noch ergänzt</p></div>
        <div class="dm-paths">${group('dtz').map(([id, s]) => setCard(id, s, 'sun')).join('')}</div></section>
      ${group('telcb1').length ? `<section class="dm-section"><div class="dm-section-head"><h2>telc B1 Hören – allgemein</h2><p>B1 · Radiomeldungen, Interview, Durchsagen – richtig oder falsch</p></div>
        <div class="dm-paths">${group('telcb1').map(([id, s]) => setCard(id, s, 'sky')).join('')}</div></section>` : ''}
      ${group('dtbb1').length ? `<section class="dm-section"><div class="dm-section-head"><h2>DTB B1 Hören – Beruf</h2><p>B1 Beruf · Mailbox, Durchsagen im Betrieb, Gespräche im Team</p></div>
        <div class="dm-paths">${group('dtbb1').map(([id, s]) => setCard(id, s, 'ink')).join('')}${DM.telNotizCard ? DM.telNotizCard() : ''}</div></section>` : ''}
      <section class="dm-section"><div class="dm-section-head"><h2>DTB B2 Hören – Beruf</h2><p>B2 · Mailbox, Besprechung, Kundengespräch, Radio</p></div>
        <div class="dm-paths">${group('b2').map(([id, s]) => setCard(id, s, 'ink')).join('')}</div></section>
      <p class="dm-small">Alle Hörtexte sind eigene Übungstexte im Stil der Prüfungen, keine offiziellen Prüfungsaufgaben. Die Stimmen sind künstlich erzeugt (KI).</p>`);
  }
  function listening(setId, raw) {
    const set = listenSet(setId); if (!set) return listeningHub();
    const n = Math.max(0, Math.min(set.items.length - 1, Number(raw) || 0)), item = set.items[n];
    const plays = { count: 0 };
    // DTZ sets: in the exam every text is played only once – say so right at the player
    const howTo = /^dtz/.test(setId) ? 'Lies zuerst die Fragen. Zum Üben kannst du den Text zweimal hören. Im DTZ hörst du ihn nur einmal.' : 'Lies zuerst die Fragen. Dann hör den Text – du kannst ihn zweimal hören.';
    const got = i => mem.done[`hoeren:${setId}:${i}`], max = i => set.items[i].questions.length;
    const tab = i => got(i) === undefined ? '' : got(i) >= max(i) ? 'is-done' : 'is-part';
    const tabText = i => `${i + 1}. ${x(set.items[i].type)}${tab(i) === 'is-part' ? ` <small>${Number(got(i)) || 0}/${max(i)}</small>` : ''}`;
    // all texts answered: result of the whole set (points are saved per text)
    const total = () => set.items.length > 1 && set.items.every((it, i) => got(i) !== undefined) ? `${set.title}: ${set.items.reduce((s, it, i) => s + (Number(got(i)) || 0), 0)} von ${set.items.reduce((s, it, i) => s + max(i), 0)} richtig` : '';
    const rec = hasRecording(item.text, item.id);
    const canPlay = rec || !!synth;
    const transcript = item.segments ? item.segments.map(g => `<p class="dm-line dm-v-${g.voice[0]}"><b>${g.voice[0] === 'f' ? '♀' : '♂'}</b> ${x(g.text)}</p>`).join('') : `<p class="dm-model">${x(item.text)}</p>`;
    page(`${crumbs([['Üben', '#ueben'], ['Hören', '#hoeren'], [set.title]])}
      <div class="dm-head"><h1>${x(set.title)}</h1><p class="dm-lead">${x(set.intro)}</p></div>
      <nav class="dm-scenes" aria-label="Hörtext wählen">${set.items.map((it, i) => `<a href="#hoeren/${setId}/${i}" ${i === n ? 'aria-current="page"' : ''} class="${tab(i)}">${tabText(i)}</a>`).join('')}</nav>
      <div class="dm-practice">
        <section class="dm-card dm-listen">
          <p class="dm-path-meta">${item.teil ? x(item.teil) + ' · ' : ''}Hörtext ${n + 1} von ${set.items.length}</p>
          <h2>${x(item.type)}</h2>
          ${item.situation ? `<p class="dm-task">${x(item.situation)}</p>` : ''}
          ${canPlay ? `<div class="dm-player-audio">
            <button type="button" class="dm-play" id="dm-play" aria-describedby="dm-plays"><span aria-hidden="true">▶</span> Abspielen</button>
            <label class="dm-tempo">Tempo <select id="dm-rate"><option value="0.92">normal</option><option value="0.75">langsamer</option></select></label>
            <span class="dm-eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
          </div><p class="dm-small" id="dm-plays">${howTo}</p>` : '<p class="dm-warn">Dein Browser kann keine Texte vorlesen. Du kannst den Text unten lesen.</p>'}
          <details id="dm-transcript" ${canPlay ? '' : 'open'}><summary>Text zum Mitlesen</summary><div class="dm-transcript">${transcript}</div></details>
          <p class="dm-small">${rec ? '🎙 Gesprochen mit KI-Stimmen.' : 'Computerstimme deines Geräts. Eine natürliche Aufnahme folgt in Kürze.'}</p>
        </section>
        <section class="dm-card">
          <h2>Fragen</h2>
          <form id="dm-lq">${item.questions.map((q, i) => `<fieldset><legend>${i + 1}. ${x(q.q)}</legend>${q.options.map((o, j) => `<label class="dm-option"><input type="radio" name="q${i}" value="${j}"><span>${x(o)}</span></label>`).join('')}<p class="dm-feedback" id="dm-f${i}"></p></fieldset>`).join('')}
            <div class="dm-row"><button class="dm-btn">Antworten prüfen</button><button type="button" class="dm-btn dm-btn-quiet" id="dm-lq-reset">Neu versuchen</button></div>
            <p id="dm-lq-score" role="status" aria-live="polite"></p><p id="dm-lq-total" class="dm-lq-total" role="status"></p></form>
        </section>
      </div>
      <div class="dm-row dm-next">${n < set.items.length - 1 ? `<a class="dm-btn" href="#hoeren/${setId}/${n + 1}">Nächster Hörtext</a>` : `<a class="dm-btn" href="#hoeren">Fertig – zur Übersicht</a>`}${n ? `<a class="dm-btn dm-btn-quiet" href="#hoeren/${setId}/${n - 1}">Vorheriger Hörtext</a>` : ''}</div>`);
    const btn = $('#dm-play');
    let run = 0, failed = false;
    if (btn) btn.onclick = () => {
      const card = btn.closest('.dm-listen');
      if (btn.classList.contains('is-playing')) { run++; plays.count--; stopSpeaking(); btn.classList.remove('is-playing'); card.classList.remove('is-playing'); btn.innerHTML = '<span aria-hidden="true">▶</span> Abspielen'; return; }
      plays.count++; const my = ++run; if (failed) { failed = false; $('#dm-plays').textContent = howTo; }
      btn.classList.add('is-playing'); card.classList.add('is-playing'); btn.innerHTML = '<span aria-hidden="true">■</span> Stopp';
      const isDialogue = /\s–\s/.test(item.text);
      speak(item.text, { key: item.id, rate: Number($('#dm-rate').value), dialogue: isDialogue, onend: (ok, why) => {
        if (!btn.isConnected || my !== run) return; // learner went on, or pressed play again
        btn.classList.remove('is-playing'); card.classList.remove('is-playing');
        if (ok === false) { plays.count--; btn.innerHTML = '<span aria-hidden="true">▶</span> Abspielen'; if (why !== 'stopped') { failed = true; $('#dm-plays').textContent = 'Kein Ton. Prüfe Internet und Lautstärke.'; } return; }
        btn.innerHTML = plays.count >= 2 ? '<span aria-hidden="true">↺</span> Noch einmal hören' : '<span aria-hidden="true">▶</span> Zum zweiten Mal hören';
        $('#dm-plays').textContent = plays.count >= 2 ? 'Du hast den Text zweimal gehört. Beantworte jetzt die Fragen.' : 'Lies die Fragen noch einmal. Dann hör den Text ein zweites Mal.';
      } });
    };
    const noted = new Set();
    $('#dm-lq').onsubmit = e => {
      e.preventDefault(); const f = new FormData(e.target); let ok = 0, filled = 0;
      item.questions.forEach((q, i) => { const v = f.get('q' + i), el = $('#dm-f' + i), good = v !== null && Number(v) === q.answer; if (v !== null) filled++; if (good) ok++; el.className = 'dm-feedback ' + (v === null ? '' : good ? 'good' : 'bad'); el.textContent = v === null ? 'Wähle bitte eine Antwort.' : `${good ? 'Richtig.' : 'Noch nicht richtig.'} ${q.why}`; });
      $('#dm-lq-score').textContent = filled === item.questions.length ? `${ok} von ${item.questions.length} richtig.${ok < item.questions.length ? ' Lies den Text mit und hör noch einmal.' : ' 🎉'}` : 'Bitte beantworte alle Fragen.';
      if (filled === item.questions.length) { noteWrong(item.questions, f, noted, { src: `Hören: ${set.title}`, listen: item.text, lkey: item.id, speak: false }); mem.done[`hoeren:${setId}:${n}`] = ok; save(); const a = $$('.dm-scenes a')[n]; if (a) { a.className = tab(n); a.innerHTML = tabText(n); } $('#dm-lq-total').textContent = total(); if (ok === item.questions.length) celebrate(e.target); DM.hoerenNachCheck?.(item, e.target); }
    };
    $('#dm-lq-reset').onclick = () => { $('#dm-lq').reset(); $$('.dm-feedback').forEach(el => { el.textContent = ''; el.className = 'dm-feedback'; }); $('#dm-lq-score').textContent = ''; };
  }
  /* Three text sizes on reading pages (Lesetraining and book chapters), remembered on this device */
  const FONT_KEY = 'dmd.fontStep';
  function fontButton(before) {
    const page = before?.closest('.dm-page'); if (!page) return;
    let step = 0; try { step = Number(localStorage.getItem(FONT_KEY)) % 3 || 0; } catch { /* storage blocked */ }
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dm-fontbtn';
    const show = () => { page.dataset.fs = step; b.textContent = step === 2 ? 'A−' : 'A+'; b.setAttribute('aria-label', step === 2 ? 'Schrift wieder normal' : 'Schrift größer'); };
    b.onclick = () => { step = (step + 1) % 3; show(); try { localStorage.setItem(FONT_KEY, step); } catch { /* storage blocked */ } };
    show(); before.before(b);
  }

  /* ---------- Leseverstehen ---------- */
  const readSets = () => DM.reading || [];
  // #lesen shows the bookshelf (lesebuch.js); the exam-style reading texts live on #lesen/training (old #lesen/<set> addresses stay)
  const trainingLink = () => { const n = readSets().reduce((a, s) => a + s.items.length, 0);
    return `<a class="lb-train" href="#lesen/training"><span aria-hidden="true">📝</span><span><b>Lesetraining wie in der Prüfung</b><small>${n ? n + ' kurze Texte mit Fragen · ' : ''}A1, A2, DTZ, DTB</small></span></a>`; };
  function readingHub() {
    const sets = readSets().slice().sort((a, b) => (/^a[12]$/.test(b.id) - /^a[12]$/.test(a.id)) || 0);
    page(`${crumbs([['Lesen', '#lesen'], ['Lesetraining']])}
      <div class="dm-head"><h1>Lesetraining</h1><p class="dm-lead">Schilder, Nachrichten, Anzeigen, E-Mails und Artikel verstehen – von A1 bis B2, wie im Alltag, im DTZ und im DTB B2. Jede Woche kommt ein neuer Text dazu.</p></div>
      <div class="dm-paths">${DM.signs ? `<a class="dm-path dm-g-sun" href="#lesen/schilder"><span class="dm-path-icon" aria-hidden="true">🪧</span><span class="dm-path-text"><span class="dm-path-meta">A0–A1 · Für den Anfang</span><b>Schilder verstehen</b><span>10 Schilder mit Bildern: Ziehen, Außer Betrieb, Nur Barzahlung …</span>${mem.done['lesen:schilder'] !== undefined ? `<small>${mem.done['lesen:schilder']} von ${DM.signs.items.length} richtig</small>` : ''}</span></a>` : ''}${sets.map((st, k) => { const done = st.items.filter(it => mem.done['lesen:' + it.id] !== undefined).length;
        return `<a class="dm-path dm-g-${k ? 'ink' : 'sun'}" href="#lesen/${st.id}"><span class="dm-path-icon" aria-hidden="true">📖</span><span class="dm-path-text"><span class="dm-path-meta">${x(st.level)} · ${x(st.exam)}</span><b>${x(st.title)}</b><span>${st.items.length} Lesetexte: ${x([...new Set(st.items.map(i => i.type))].slice(0, 3).join(', '))} …</span>${done ? `<span class="dm-mini-progress"><i style="width:${Math.round(done / st.items.length * 100)}%"></i></span><small>${done} von ${st.items.length} bearbeitet</small>` : ''}</span></a>`; }).join('')}</div>
      <p class="dm-small">Alle Lesetexte sind eigene Übungstexte im Stil der Prüfungen, keine offiziellen Prüfungsaufgaben.</p>`);
  }
  function reading(setId, raw) {
    const st = readSets().find(s => s.id === setId); if (!st || !st.items.length) return readingHub();
    const n = Math.max(0, Math.min(st.items.length - 1, Number(raw) || 0)), it = st.items[n];
    page(`${crumbs([['Lesen', '#lesen'], ['Lesetraining', '#lesen/training'], [st.title]])}
      <div class="dm-head"><h1>${x(st.title)}</h1><p class="dm-lead">${x(st.intro)}</p></div>
      <nav class="dm-scenes" aria-label="Lesetext wählen">${st.items.map((t, i) => `<a href="#lesen/${setId}/${i}" ${i === n ? 'aria-current="page"' : ''} class="${mem.done['lesen:' + t.id] !== undefined ? 'is-done' : ''}">${i + 1}. ${x(t.type)}</a>`).join('')}</nav>
      <div class="dm-practice">
        <section class="dm-card dm-read">
          <p class="dm-path-meta">${x(it.type)} · Text ${n + 1} von ${st.items.length}</p>
          <h2>${x(it.title)}</h2>
          ${it.situation ? `<p class="dm-task">${x(it.situation)}</p>` : ''}
          <div class="dm-read-text">${it.text.split('\n').map(p => `<p>${x(p)}</p>`).join('')}</div>
        </section>
        <section class="dm-card">
          <h2>Fragen</h2>
          <form id="dm-rq">${it.questions.map((q, i) => `<fieldset><legend>${i + 1}. ${x(q.q)}</legend>${q.options.map((o, j) => `<label class="dm-option"><input type="radio" name="q${i}" value="${j}"><span>${x(o)}</span></label>`).join('')}<p class="dm-feedback" id="dm-rf${i}"></p></fieldset>`).join('')}
            <div class="dm-row"><button class="dm-btn">Antworten prüfen</button><button type="button" class="dm-btn dm-btn-quiet" id="dm-rq-reset">Neu versuchen</button></div>
            <p id="dm-rq-score" role="status" aria-live="polite"></p></form>
        </section>
      </div>
      <div class="dm-row dm-next">${n < st.items.length - 1 ? `<a class="dm-btn" href="#lesen/${setId}/${n + 1}">Nächster Text</a>` : `<a class="dm-btn" href="#lesen/training">Fertig – zur Übersicht</a>`}${n ? `<a class="dm-btn dm-btn-quiet" href="#lesen/${setId}/${n - 1}">Vorheriger Text</a>` : ''}</div>`);
    fontButton($('.dm-read-text'));
    const noted = new Set();
    $('#dm-rq').onsubmit = e => {
      e.preventDefault(); const f = new FormData(e.target); let ok = 0, filled = 0;
      it.questions.forEach((q, i) => { const v = f.get('q' + i), el = $('#dm-rf' + i), good = v !== null && Number(v) === q.answer; if (v !== null) filled++; if (good) ok++; el.className = 'dm-feedback ' + (v === null ? '' : good ? 'good' : 'bad'); el.textContent = v === null ? 'Wähle bitte eine Antwort.' : `${good ? 'Richtig.' : 'Noch nicht richtig.'} ${q.why}`; });
      $('#dm-rq-score').textContent = filled === it.questions.length ? `${ok} von ${it.questions.length} richtig.${ok < it.questions.length ? ' Lies die markierte Stelle im Text noch einmal.' : ' 🎉'}` : 'Bitte beantworte alle Fragen.';
      if (filled === it.questions.length) { noteWrong(it.questions, f, noted, { src: `Lesen: ${st.title}`, ctx: `${it.title}\n${it.text}` }); mem.done['lesen:' + it.id] = ok; save(); if (ok === it.questions.length) celebrate(e.target); }
    };
    $('#dm-rq-reset').onclick = () => { $('#dm-rq').reset(); $$('.dm-feedback').forEach(el => { el.textContent = ''; el.className = 'dm-feedback'; }); $('#dm-rq-score').textContent = ''; };
  }
  /* Kleine Konfetti-Animation bei allen richtigen Antworten */
  function celebrate(el) {
    if (!window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) return;
    const box = document.createElement('div'); box.className = 'dm-confetti'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = Array.from({ length: 28 }, (_, i) => `<i style="--x:${(Math.random() * 2 - 1) * 180}px;--y:${-80 - Math.random() * 160}px;--r:${Math.random() * 720}deg;--d:${i * 12}ms;--c:${['#2341B5', '#F4B740', '#2E9E6B', '#E4572E', '#7B61FF'][i % 5]}"></i>`).join('');
    el.style.position ||= 'relative'; el.append(box); setTimeout(() => box.remove(), 1600);
  }

  /* ---------- Deutsch mit Liedern ---------- */
  const SONG_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  // mem.sunoConsent: explicit consent on a song/playlist page (stored). The start-page tap only counts for this browser session
  // (value = time of the tap; the revoke button on /datenschutz/ stores its own time in dmd.sunoOff, so older taps in every open tab stop counting).
  let sunoPageOk = false;   // fallback when sessionStorage is blocked: allowed for this page view only
  const sunoSession = () => { try { return sunoPageOk || +sessionStorage.getItem('dmd.sunoSession') > (+localStorage.getItem('dmd.sunoOff') || 0); } catch (e) { return sunoPageOk; } };
  const sunoConsent = () => consentOk('suno') || sunoSession();
  // store consent permanently only where the consent box was shown (not after the session-only start-page tap)
  const sunoKeep = () => { if (!sunoSession()) { mem.sunoConsent = Date.now(); save(); } };
  function songOfDay(lv) { const songs = (DM.songs || []).filter(sg => sg.suno), want = lv || (mem.level === 'A0' ? 'A1' : mem.level), fit = songs.filter(sg => sg.level === want), all = fit.length ? fit : songs; if (!all.length) return null; const d = new Date(); return all[(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % all.length]; }
  function songStage(isHub, lv) {
    const all = DM.songs || [], sod = songOfDay(lv);
    return `<section class="dm-stage${isHub ? ' dm-stage-hub' : ''}" aria-labelledby="stage-h">
      <div class="dm-stage-lights" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="dm-stage-notes" aria-hidden="true"><span>♪</span><span>♫</span><span>♩</span><span>♬</span><span>♪</span></div>
      <div class="dm-stage-copy">
        ${isHub ? '<h1 id="stage-h">Deutsch mit Liedern</h1>' : '<h2 id="stage-h">Deutsch mit Liedern</h2>'}
        <div class="dm-row dm-stage-go"><a class="dm-btn dm-btn-sun" href="#lieder/playlist/alle/start" data-music-go>▶ Musik hören</a>${sod ? `<a class="dm-btn dm-btn-ghost" href="#lieder/${sod.id}">Lied des Tages: „${x(sod.title)}“</a>` : ''}${isHub ? '' : '<a class="dm-btn dm-btn-ghost" href="#lieder">Alle Lieder ansehen</a>'}</div>
        <p class="dm-small dm-stage-note">Beim Tippen auf „Musik hören“ lädt der Player von Suno – dabei gehen Daten wie deine IP-Adresse an Suno. <a href="/datenschutz/">Datenschutz</a></p>
      </div>
      <div class="dm-stage-art" aria-hidden="true"><span class="dm-stage-disc"><i></i></span>${art3d('mikrofon', 'float')}<span class="dm-stage-eq"><i></i><i></i><i></i><i></i><i></i></span></div>
    </section>`;
  }
  const songIsNew = sg => sg.added && Date.now() - new Date(sg.added) < 21 * 864e5;
  function songCard(sg) {
    const done = mem.done['lied:' + sg.id];
    return `<a class="dm-song dm-lv-${sg.level.toLowerCase()}" href="/lieder/${sg.id}/"><span class="dm-song-disc" aria-hidden="true"><i></i></span>
      <span class="dm-song-text"><span class="dm-path-meta">${sg.level}${songIsNew(sg) && !done ? ' · <em class="dm-song-new">Neu</em>' : ''}${done ? ' · ✓ geübt' : ''}</span><b>${x(sg.title)}</b><span>${x(sg.theme)}</span></span></a>`;
  }
  function songsHub(sel) {
    if (!SONG_LEVELS.includes(sel)) sel = mem.songLevel && SONG_LEVELS.includes(mem.songLevel) ? mem.songLevel : 'A1';
    mem.songLevel = sel; save();
    const newestLv = ((DM.songs || []).filter(songIsNew).sort((a, b) => new Date(b.added) - new Date(a.added))[0] || {}).level;   // only the level of the newest song gets the chip badge
    const list = (DM.songs || []).filter(sg => sg.level === sel).sort((a, b) => (songIsNew(b) ? 1 : 0) - (songIsNew(a) ? 1 : 0));
    page(`${crumbs([['Deutsch mit Liedern']])}
      ${songStage(true, SONG_LEVELS.includes(sel) ? sel : '')}
      <nav class="dm-tabs" aria-label="Niveau">${SONG_LEVELS.map(k => `<a href="#lieder/${k}" ${k === sel ? 'aria-current="page"' : ''}><b>${k}</b><small>${(DM.songs || []).filter(sg => sg.level === k).length} Lieder${k === newestLv ? ' · <em class="dm-song-new">neu</em>' : ''}</small></a>`).join('')}</nav>
      <div class="dm-songs">${list.map(songCard).join('')}</div>
      <aside class="dm-card dm-song-how"><p>${(DM.songs || []).length} eigene Lieder von A1 bis C1 – über Wohnung, Arzt, Arbeit, Gefühle und Grammatik. Hör zu, sing mit und lerne die Wörter mit Aufgaben und Lösungen.</p><p class="dm-small">🤖 Texte von mir, Musik und Gesang mit KI erstellt (Suno).</p><h2>So lernst du mit einem Lied</h2><ol class="dm-list"><li>Hör das Lied einmal nur zu. Worum geht es?</li><li>Lies die wichtigen Wörter und mach die Lückenaufgabe.</li><li>Hör noch einmal und lies den Text mit.</li><li>Sing mit – das trainiert Aussprache und Satzmelodie.</li><li>Lade das PDF herunter: Liedtext, Aufgaben und Lösungen.</li></ol><p><a href="/lieder/alle/">Alle Liedtexte als Liste (A1–C1)</a></p></aside>
      `);
    // like the start-page tile: tapping "Musik hören" (notice right below it) counts as consent for this browser session
    $$('[data-music-go]', mainEl).forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('dmd.sunoSession', Date.now()); } catch (e) { sunoPageOk = true; } }));
  }
  function songPage(id) {
    const all = DM.songs || [], i = all.findIndex(sg => sg.id === id);
    if (i < 0) return songsHub(SONG_LEVELS.includes(id) ? id : undefined);
    const sg = all[i], prev = all[i - 1], next = all[i + 1];
    const lyr = sg.lyrics.split('\n').map(l => { const m = l.match(/^\[(.+)\]$/); return m ? songTag(m[1]) : l.trim() ? `<p>${x(l)}</p>` : ''; }).join('');
    const lg = songGapLyrics(sg);   // "Lücken-Lied": the gap task inside the lyrics (replaces the separate gap list)
    const player = !sg.suno ? `<div class="dm-song-soon"><span aria-hidden="true">🎵</span><p><b>Die Aufnahme folgt in Kürze.</b> Den Text und die Aufgaben kannst du schon jetzt bearbeiten.</p></div>`
      : sunoConsent() ? `<div class="dm-suno"><iframe src="https://suno.com/embed/${x(sg.suno)}" title="${x(sg.title)}" loading="lazy" allow="autoplay; encrypted-media"></iframe></div><a class="dm-btn dm-btn-sun dm-pl-from" href="#lieder/playlist/alle/${x(sg.id)}">♫ Ab hier automatisch weiterhören</a><p class="dm-small"><a href="https://suno.com/song/${x(sg.suno)}" target="_blank" rel="noopener noreferrer">Bei Suno öffnen ↗</a></p>`
      : `<div class="dm-consent"><p><b>Das Lied wird von Suno geladen.</b> Beim Abspielen überträgt dein Browser Daten (zum Beispiel deine IP-Adresse) an Suno. Mehr in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p><div class="dm-row"><button type="button" class="dm-btn" id="dm-suno-ok">▶ Lied hier abspielen</button><a class="dm-btn dm-btn-quiet" href="https://suno.com/song/${x(sg.suno)}" target="_blank" rel="noopener noreferrer">Bei Suno öffnen ↗</a></div></div>`;
    const gap = sg.gap, tf = Array.isArray(sg.tf) && sg.tf.length ? sg.tf : null, gram = sg.gram && Array.isArray(sg.gram.items) ? sg.gram : null;
    const gramItems = gram ? gram.items.map((it, k) => songGramItem(it, gram.solutions[k] || '', (gram.also || [])[k])) : [];
    page(`${crumbs([['Deutsch mit Liedern', '#lieder/' + sg.level], [sg.title]])}
      <div class="dm-head"><p class="dm-path-meta">Niveau ${sg.level} · ${x(sg.theme)}</p><h1>${x(sg.title)}</h1><p class="dm-lead">${x(sg.intro)}</p><p class="dm-small"><b>Grammatik:</b> ${x(sg.grammar)}</p></div>
      <div class="dm-practice">
        <section class="dm-card dm-song-player">${player}<p class="dm-small">🤖 Text: Dennis Prudnikau · Musik und Gesang mit KI erstellt (Suno)</p>
          ${lg ? `<h2>Lücken-Lied</h2><p class="dm-small">Hör das Lied und schreib die fehlenden Wörter direkt in den Text. Richtige Wörter werden grün.</p>
          <form id="dm-lg" class="dm-gap dm-lg"><div class="dm-lyrics">${lg.html}</div><p id="dm-lg-res" class="dm-lg-res" role="status">0 von ${lg.n} Lücken</p>
            <div class="dm-row"><button class="dm-btn">Prüfen</button><button type="button" class="dm-btn dm-btn-quiet" id="dm-lg-show">Lösungen zeigen</button></div></form>
          <details><summary>Ganzen Text ohne Lücken zeigen</summary><div class="dm-lyrics">${lyr}</div></details>`
          : `<h2>Liedtext</h2><details><summary>Text zum Mitlesen (erst nach der Lückenaufgabe öffnen)</summary><div class="dm-lyrics">${lyr}</div></details>`}
          <div class="dm-row"><a class="dm-btn dm-btn-quiet" href="material/lieder/${sg.id}.pdf" download>PDF: Text, Aufgaben, Lösungen</a></div>
        </section>
        <section class="dm-card">
          <h2>Wichtige Wörter</h2><dl class="dm-vocab">${sg.vocab.map(([w, d]) => `<dt>${x(w)}</dt><dd>${x(d)}</dd>`).join('')}</dl>
          ${gap && !lg ? `<h2>Lückentext</h2><p>${x(gap.instruction)}</p><form id="dm-gap" class="dm-gap">${gap.items.map((it, k) => `<p>${k + 1}. ${x(it).replace('___', `<input type="text" data-k="${k}" aria-label="Lücke ${k + 1}" autocomplete="off" spellcheck="false" data-nocheck>`)}</p>`).join('')}
            <div class="dm-row"><button class="dm-btn">Prüfen</button><button type="button" class="dm-btn dm-btn-quiet" id="dm-gap-show">Lösungen zeigen</button></div><p id="dm-gap-res" role="status"></p></form>` : ''}
          ${tf ? `<h2>Richtig oder falsch?</h2><p>Lies die Aussagen zum Lied. Sind sie richtig oder falsch?</p><ol class="dm-song-tf">${tf.map((t, k) => `<li data-k="${k}"><p>${x(t[0])}</p><div class="dm-row"><button type="button" class="dm-btn dm-btn-quiet" data-tf="1">richtig</button><button type="button" class="dm-btn dm-btn-quiet" data-tf="0">falsch</button></div><p class="dm-small dm-tf-res" role="status"></p></li>`).join('')}</ol>` : ''}
          ${gram ? `<h2>${x(gram.title)}</h2><p>${x(gram.instruction)}</p><form id="dm-gram" class="dm-gap">${gramItems.map((g, k) => g.task
            ? `<p>${k + 1}. ${g.ctx ? `${x(g.ctx)} → ` : ''}${g.task.split('___').map((t, j) => x(t) + (j < g.ans.length ? `<input type="text"${(g.ans[j] || '').length > 14 ? ' class="dm-gap-lang"' : ''} data-k="${k}" data-j="${j}" aria-label="Aufgabe ${k + 1}, Lücke ${j + 1}" autocomplete="off" spellcheck="false" data-nocheck>` : '')).join('')}${g.hint ? ` <span class="dm-small">(${x(g.hint)})</span>` : ''}</p>`
            : `<p>${k + 1}. ${x(g.item)}<br><input type="text" class="dm-gram-free" data-k="${k}" aria-label="Aufgabe ${k + 1}: dein Satz" autocomplete="off" spellcheck="false" data-nocheck></p>`).join('')}
            <div class="dm-row"><button class="dm-btn">Prüfen</button><button type="button" class="dm-btn dm-btn-quiet" id="dm-gram-show">Lösungen zeigen</button></div><p id="dm-gram-res" role="status"></p><ol id="dm-gram-sol" class="dm-small" hidden>${gram.solutions.map(t => `<li>${x(t)}</li>`).join('')}</ol></form>` : ''}
        </section>
      </div>
      <div class="dm-row dm-next">${next ? `<a class="dm-btn" href="#lieder/${next.id}">Nächstes Lied: „${x(next.title)}“</a>` : ''}${prev ? `<a class="dm-btn dm-btn-quiet" href="#lieder/${prev.id}">Vorheriges Lied</a>` : ''}<a class="dm-btn dm-btn-quiet" href="#lieder/${sg.level}">Alle Lieder ${sg.level}</a></div>`);
    $('#dm-suno-ok') && ($('#dm-suno-ok').onclick = () => { mem.sunoConsent = Date.now(); save(); songPage(id); });
    // marks one input: 'good', 'case' (only capital/small letters differ) or 'bad'; returns the result
    const mark = (inp, ...answers) => {
      const rs = answers.map(a => songCmp(inp.value, a)), r = rs.includes('good') ? 'good' : rs.includes('case') ? 'case' : 'bad';
      inp.classList.toggle('is-good', r === 'good'); inp.classList.toggle('is-case', r === 'case'); inp.classList.toggle('is-bad', r === 'bad' && !!inp.value.trim());
      return r;
    };
    const caseTip = n => n ? ` Achte auf große und kleine Buchstaben (${n}×).` : '';
    const lf = $('#dm-lg');
    if (lf && lg) {
      const ins = $$('input', lf), sol = inp => gap.solutions[inp.dataset.k] || '';
      const count = () => { const ok = ins.filter(i => i.classList.contains('is-good')).length; $('#dm-lg-res').textContent = ok === ins.length ? `${ok} von ${ins.length} Lücken – super!` : `${ok} von ${ins.length} Lücken`;
        if (ok === ins.length && !lf.dataset.done) { lf.dataset.done = '1'; mem.done['lied:' + sg.id] = Date.now(); save(); celebrate(lf); } };
      // typing the right word is enough: it turns green and the cursor jumps to the next gap (no extra tap while the song runs)
      ins.forEach((inp, k) => {
        inp.addEventListener('input', () => { inp.classList.remove('is-bad', 'is-case'); if (songCmp(inp.value, sol(inp)) === 'good') { inp.classList.add('is-good'); inp.readOnly = true; const nx = ins.slice(k + 1).concat(ins.slice(0, k)).find(i => !i.readOnly); if (nx) nx.focus({ preventScroll: true }); count(); } });
        inp.addEventListener('change', () => { if (!inp.readOnly && inp.value.trim()) mark(inp, sol(inp)); });
      });
      lf.onsubmit = e => { e.preventDefault(); let cs = 0; ins.forEach(inp => { if (!inp.readOnly && mark(inp, sol(inp)) === 'case') cs++; }); count();
        const ok = ins.filter(i => i.classList.contains('is-good')).length; if (ok < ins.length) $('#dm-lg-res').textContent += '.' + (caseTip(cs) || ' Hör noch einmal genau hin.'); };
      $('#dm-lg-show').onclick = () => ins.forEach(inp => { if (!inp.classList.contains('is-good')) { inp.value = sol(inp); inp.classList.remove('is-bad', 'is-case'); inp.classList.add('is-shown'); inp.readOnly = true; } });
    }
    const f = $('#dm-gap');
    if (f && gap) {
      f.onsubmit = e => { e.preventDefault(); let ok = 0, cs = 0; $$('input', f).forEach(inp => { const r = mark(inp, gap.solutions[inp.dataset.k] || ''); if (r === 'good') ok++; if (r === 'case') cs++; });
        $('#dm-gap-res').textContent = `${ok} von ${gap.items.length} richtig.${ok === gap.items.length ? ' Super!' : caseTip(cs) + (ok + cs < gap.items.length ? ' Hör noch einmal genau hin.' : '')}`; if (ok === gap.items.length) { mem.done['lied:' + sg.id] = Date.now(); save(); celebrate(f); } };
      $('#dm-gap-show').onclick = () => $$('input', f).forEach(inp => { inp.value = gap.solutions[inp.dataset.k] || ''; inp.classList.remove('is-bad', 'is-case'); inp.classList.add('is-shown'); });
    }
    $$('.dm-song-tf li').forEach(li => $$('[data-tf]', li).forEach(btn => btn.onclick = () => {
      const t = tf[li.dataset.k], said = btn.dataset.tf === '1', right = said === !!t[1];
      $$('[data-tf]', li).forEach(o => o.classList.toggle('is-chosen', o === btn));
      li.classList.toggle('is-good', right); li.classList.toggle('is-bad', !right);
      $('.dm-tf-res', li).textContent = (right ? '✓ Genau. ' : '✗ Nein. ') + (t[1] ? 'Die Aussage ist richtig.' : `Die Aussage ist falsch. ${t[2] || ''}`);
    }));
    const g = $('#dm-gram');
    if (g && gram) {
      g.onsubmit = e => { e.preventDefault(); let ok = 0, cs = 0, n = 0, free = 0;
        $$('input', g).forEach(inp => { const it = gramItems[inp.dataset.k];
          // free sentences can be right in another word order: only an exact match is marked (green), never red
          if (!it.task) { if (inp.value.trim()) free++; if (mark(inp, ...it.sols) === 'bad') inp.classList.remove('is-bad'); return; }
          n++; const j = inp.dataset.j, r = mark(inp, it.ans[j], ...(it.alt ? [it.alt[j]] : [])); if (r === 'good') ok++; if (r === 'case') cs++; });
        $('#dm-gram-res').textContent = ((n ? `${ok} von ${n} Lücken richtig.${ok === n ? ' Super!' : caseTip(cs)}` : '') + (free || !n ? ' Vergleiche deine Sätze mit der Lösung.' : '')).trim();
        if (free || !n) $('#dm-gram-sol').hidden = false; };
      $('#dm-gram-show').onclick = () => { $$('input', g).forEach(inp => { const it = gramItems[inp.dataset.k]; if (it.task) { inp.value = it.ans[inp.dataset.j] || ''; inp.classList.remove('is-bad', 'is-case'); inp.classList.add('is-shown'); } }); $('#dm-gram-sol').hidden = false; };
    }
  }
  const songTag = t => `<p class="dm-lyr-tag">${x(t.replace('Verse', 'Strophe').replace('Pre-Chorus', 'Vor-Refrain').replace('Chorus', 'Refrain').replace('Outro', 'Schluss').replace('Intro', 'Anfang'))}</p>`;
  /* "Lücken-Lied": the lyrics with an input where a word of the gap task (sg.gap, the song's target grammar) is missing –
     in every line the task comes from, also in repeated choruses. Returns null if one task line is not found in the lyrics. */
  function songGapLyrics(sg) {
    const g = sg.gap; if (!g || !Array.isArray(g.items) || !g.items.length) return null;
    const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const hit = new Set(); let n = 0;
    const html = sg.lyrics.split('\n').map(l => {
      const m = l.match(/^\[(.+)\]$/); if (m) return songTag(m[1]);
      if (!l.trim()) return '';
      for (let k = 0; k < g.items.length; k++) {
        const it = g.items[k], sol = g.solutions[k] || '';
        if (!sol || !it.includes('___') || !songStrip(l).includes(songStrip(it.replace('___', sol)))) continue;
        const pre = songStrip(it.split('___')[0]).split(' ').filter(Boolean).pop() || '', re = new RegExp(`(^|[^\\p{L}])(${reEsc(sol)})(?![\\p{L}])`, 'gu');
        let mm, at = -1;
        while ((mm = re.exec(l))) { const i = mm.index + mm[1].length; if (!pre || songStrip(l.slice(0, i)).endsWith(pre)) { at = i; break; } }
        if (at < 0) continue;
        hit.add(k); n++;
        return `<p>${x(l.slice(0, at))}<input type="text" class="dm-lyr-in" data-k="${k}" aria-label="Lücke ${n}" autocomplete="off" autocapitalize="off" spellcheck="false" data-nocheck>${x(l.slice(at + sol.length))}</p>`;
      }
      return `<p>${x(l)}</p>`;
    }).join('');
    return hit.size === g.items.length ? { html, n } : null;
  }
  /* Song exercises (lieder-data.js: gap, tf, gram). Answers are compared without punctuation;
     capital/small letters count, but only-case mistakes get their own hint ('case'). */
  const songStrip = v => String(v || '').replace(/[.,!?;:„“”"‚‘»«]/g, '').replace(/\s+/g, ' ').trim();
  function songCmp(v, want) {
    const a = songStrip(v), b = songStrip(want);
    if (!a || !b) return 'bad';
    return a === b ? 'good' : a.toLowerCase() === b.toLowerCase() ? 'case' : 'bad';
  }
  // grammar item 'context → task with ___ (hint)' + solution sentence → the words for each gap (also for '(auch: …)' variants);
  // items without ___ (or not matching the solution) are free sentences, compared with the whole solution.
  // also (gram.also[k], optional): a second right answer for the one gap, e.g. two words 'der steigenden' next to 'steigender'
  function songGramItem(item, sol, also) {
    const main = sol.replace(/\s*\(auch:[^)]*\)\s*$/, '').trim(), alsoW = ((sol.match(/\(auch:\s*([^)]*)\)/) || [])[1] || '').split(/\s+/).filter(Boolean);
    const alt = alsoW.length ? main.split(' ').map(w => { const o = alsoW.find(a => a.slice(0, 3).toLowerCase() === w.slice(0, 3).toLowerCase()); return o ? o + (w.match(/[.!?]$/) || [''])[0] : w; }).join(' ') : '';
    const free = { item, sols: [main, ...(alt ? [alt] : [])] };
    if (!item.includes('___')) return free;
    const at = item.lastIndexOf('→ '), rest = at >= 0 ? item.slice(at + 2) : item;
    const hint = (rest.match(/\(([^()]*)\)\s*$/) || [])[1] || '', task = rest.replace(/\s*\([^()]*\)\s*$/, '').trim();
    const re = new RegExp('^' + task.split('___').map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')).join('(.+?)') + '$');
    const m = main.match(re), m2 = alt && alt.match(re);
    if (!m) return free;
    return { item, task, hint, ctx: at >= 0 ? item.slice(0, at).trim() : '', ans: m.slice(1), alt: also ? [also] : m2 ? m2.slice(1) : null };
  }


  /* ---------- Lieder-Playlist: alle Lieder am Stück (zusätzlich zu den Liedseiten) ----------
     Suno gibt die Audiodateien nicht frei, deshalb spielt die Playlist die Suno-Einbettung mit autoplay
     und wechselt nach der Länge des Lieds (Sekunden, von suno.com/song/<id>). Neue Lieder ohne Länge: 200 s. */
  const SONG_SEC = {"5f6894ce-ea2c-4dcf-b078-2eece4cea615":156.81,"ebaf3df0-8981-4f1d-9371-48ba1f589e3b":188.41,"336e1982-ce74-4709-8ac8-343afdc3f7cd":190.01,"946fde45-68d5-4aef-899e-760594f5a798":206.81,"107f6dc9-2e19-4b58-aee7-1e37aef8fd47":188.36,"a948fc6d-4ab3-44e8-9baf-8b5ebd35b0e3":202.48,"d3726ec3-9d2f-4d58-b917-ecc2daa9770a":212.36,"efb1da42-350b-40c0-8ff9-8719a3931907":131.96,"0f7035b2-7028-4621-88c8-b567ad3be968":188.88,"8aa6a7ba-6645-400e-b591-2e5aac3a3d44":203.2,"b3c9cfe8-d1d3-46e0-8609-c02e5a5b4214":242,"e56a5e64-5f9e-4b7b-bbb0-fa6e95f4b479":212.24,"eb2430b2-525c-492b-8de2-b02a4c3b7a16":222.8,"b2db38a6-1429-4663-b12b-e8c76e5617da":239.96,"a0f19fe1-9db8-4cda-9737-aa7ebc7d45ff":237.56,"7b712317-4b88-48ba-9127-ebe6b27bfc58":225.28,"4b223d92-c937-48fb-bd42-a9adfafc2a57":229.16,"bb33182c-de62-424a-b0c5-a783be32d02d":172.8,"795d6dc6-af02-4227-a663-e42c8cc50b32":203.08,"b2106848-a2b2-4e17-a449-ce6f045c74bd":193.4,"46870790-f2cd-4165-acb0-3d25c00fb43f":217.8,"5d96bd22-4cf6-484c-8555-f2197e78d4bb":211.32,"ba3fc9d7-a4e6-419d-8a69-3bcb243aa00c":211.2,"9a6bdd05-518c-4630-898d-ad2066c90791":187.56,"75117d8d-5353-4d91-b993-69c05f2f4412":238.4,"e361d340-c181-4481-97f9-b3d76e18e8fc":223.04,"b8f2e748-5ca1-414c-b82b-c99150f19dee":236.8,"2c9636d5-1ab1-4db5-baa9-44e7c44ff1b8":178.8,"3f963aaf-ac2a-4d88-bf10-06cdcd9fb59c":213.96,"018564e0-c83d-43a7-a116-c8b317d71c5f":182.72,"0f07ffdb-0a97-4ece-aa73-2c75dd32df2e":208.8,"0f889433-a74b-4cd6-88a1-a9da11d0de29":182.36,"1946ba08-31af-4d8e-abc5-201fd9fc48d2":186,"1aa82f83-35c2-4bcd-8f22-fb3f2b776ee0":177.2,"1aedc905-0a38-4d92-b06f-c1c020ad656f":168.44,"1c673ea8-5bca-4174-94e2-79b77a8987c1":131.1,"229490ca-7263-4a9d-a051-1ac6c514d775":204.44,"24cb7e9e-ba11-4dd1-8bf8-90b9e273f31f":164.4,"293f8eb2-e7e9-4b61-a91e-9b947a309743":207.16,"2f5f7692-f67a-4a0a-bef1-219e4e5191ef":122.4,"39346fc5-7cbb-448c-80e8-d6ba300fbf91":139.6,"39bbc327-f3fb-420d-a1f5-dc241fe946bd":194.5,"3c8c1d2b-830b-476e-a8db-80b9ab4af632":192.16,"3dd7269b-2bcd-410c-846e-a0f1da483ff5":222.84,"447c5516-e1c7-4cd5-8862-a8ca98f2b443":193.16,"4b7dd70f-7896-4953-a910-821437e1f6d7":90.6,"4f76df7f-b281-422d-b745-7e66c3b13c47":213.2,"50d78103-1bce-4995-9efb-41f17aa49674":163.16,"5a31ebb4-d8c5-4698-ade6-a374b3aa67a7":156.3,"5e0e1288-61e6-4c9d-bda3-3dfa96adfa36":201.2,"628f6d58-8504-459c-81c9-75510edc139c":151.28,"64f12bae-7c1d-4803-9b88-b715b163025d":168.4,"6c9d3ac3-84f9-4b25-988d-85ff256835f8":186.8,"7886b066-3b92-45da-a619-5dfd5efdb970":218.36,"794b6a6b-8b28-4223-b2a0-04b302fbe879":161.2,"869ec488-cc69-41dd-b5bf-41113a5687d7":212.8,"8d74b826-5bfd-440e-933b-976eec4dd73c":192.5,"8dd8c503-044e-4b08-9c83-d742288997e3":175.16,"8e461d53-a562-4696-8ed4-dcf271947b39":219.6,"935183d3-2d09-40ab-a86f-ecea73ea8f3c":177.6,"94b001e6-4ae1-41f2-a548-29fb787956cc":206.4,"967c84df-bfdc-455a-87db-c0676a2eaaa2":128.8,"99e30532-15e0-4f58-8144-fdba6c74f7a7":159.88,"9e3baa40-62d9-4b26-abd8-660b39d8ab83":201.8,"9f4bec0d-f888-4521-b306-049f3c77e96a":222.16,"a29b858c-53db-4642-8e0e-e4106da6fa98":154.64,"a7313861-3b9c-4bff-bec1-5162bce1fb3b":130.8,"ae3f2989-09b4-4168-87f5-8a90bebc2ecd":186.5,"af9c2420-6465-4fff-9afc-af5d8f413b0d":176.24,"b9010843-4f7c-451e-b9d7-34936d5a47d9":199.2,"bb891ec8-c67c-467a-ac03-f2dd19a5e58c":217.6,"bbd6bf59-6380-477f-ab90-64d6079e5d5e":212.44,"bef4dfe6-ff4b-438c-a9b5-af5ffef8d661":208.76,"c00763c1-034d-4f3f-85cc-f9518b66156b":242.56,"c05bebb0-328c-407b-b09b-a1bf387246b3":217.68,"c707abbf-7fc5-4b43-ae6f-4969d31d8fe0":212.2,"d3e270a5-1fa6-4e88-b01e-060542104ec6":157.2,"e4f74ce2-820a-4249-91ea-8de3a2a578cc":206.0,"f7bbd7d0-beeb-45d7-bea2-67a19e458265":219.6,"498fc09e-3318-4182-b59d-9a83454ea58e":154.76,"83b77b56-1999-4fd6-93e7-6fcd96e18a75":155.0,"eedce661-1b5c-47b1-a766-f9a5ec45b69d":193.6,"346f3c1b-d11b-4cbe-b01c-e1b721778eed":187.96,"c97dc12b-0050-42d0-9343-14257ac682cb":183.6,"cf1cb2fc-e619-44a6-9d90-441938584639":219.72,"480189c5-f2bd-48f3-816c-f74482f3911a":186.0,"1cf706fe-af3e-465e-873f-a4cfcc9bc46e":194.0,"cbdc0db2-e9ab-4d50-bfc7-29ea637890b0":241.4,"d4512388-dc3a-4dc0-9998-af2f7c251ba9":210.52,"0d0bb132-aede-4710-b3a2-ce153b1c1505":156.4,"4c0d4a4c-a89d-43f1-b8eb-722ac6a7b8bf":222.4,"702384e6-1888-487d-8293-a689616fb23b":210.8,"a6b4b86d-4b20-415e-a712-f61deb9f14db":215.2,"8b904cd5-7bb3-43af-84f0-e2f35ab74b49":171.32};
  const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  let plActive = null;   // the playlist that is playing: { mini(), stop() }. In the mini window it goes on while the learner uses other pages.
  function songPlaylist(sel, startId) {
    if (plActive && !plActive.mini()) plActive.stop();
    const filt = ['alle', ...SONG_LEVELS].includes(sel) ? sel : (mem.plLevel || 'alle');
    mem.plLevel = filt; save();
    const base = (DM.songs || []).filter(sg => sg.suno && (filt === 'alle' || sg.level === filt));
    let order = base.map((_, i) => i);
    if (mem.plShuffle && (!startId || startId === 'start')) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const list = order.map(i => base[i]);
    const total = list.reduce((a, sg) => a + (SONG_SEC[sg.suno] || 200), 0);
    let cur = -1, left = 0, endAt = 0, paused = false, loading = false, tapped = false;
    // Mini-Player (Document Picture-in-Picture, Chrome/Edge am Computer): kleines Fenster, das sichtbar bleibt.
    // In einem Hintergrund-Tab startet der Suno-Player das nächste Lied nicht – im Mini-Fenster schon.
    // Chrome blocks sound in this new window until someone clicks INSIDE it (a click in the tab does not count).
    // So the window opens with its own start button; the tab keeps playing until that click.
    let pip = null, pipStage = null, pipNow = null, pipWin = null;   // pipWin = window is open, pip = it has taken over the music
    let timer = null, timerWin = window, dead = false;
    const stopTimer = () => { if (timer) timerWin.clearInterval(timer); timer = null; };
    const here = () => document.body.contains(now);   // is this playlist page still on screen?
    const me = { mini: () => !!pip, stop: () => { dead = true; stopTimer(); pipWin?.close(); if (plActive === me) plActive = null; } };
    const canPip = 'documentPictureInPicture' in window && matchMedia('(any-pointer: fine)').matches;
    const stage = () => pipStage || $('#dm-pl-stage');
    const W = () => pip || window;   // Timer im sichtbaren Fenster laufen ungebremst
    // Zurück im Tab: sofort prüfen, ob das nächste Lied dran ist
    const onVis = () => { if (dead || (!here() && !pip)) return document.removeEventListener('visibilitychange', onVis); if (!document.hidden && cur >= 0 && !paused && !loading && endAt && Date.now() >= endAt) play(cur + 1); };
    document.addEventListener('visibilitychange', onVis);
    page(`${crumbs([['Deutsch mit Liedern', '#lieder'], ['Playlist']])}
      <div class="dm-head"><h1>Playlist: alle Lieder am Stück</h1><p class="dm-path-meta">${filt === 'alle' ? 'Alle Niveaus' : 'Niveau ' + filt} · ${list.length} Lieder · ca. ${Math.round(total / 60)} Minuten</p></div>
      <div class="dm-pl">
        <section class="dm-card dm-pl-player" aria-labelledby="pl-now">
          <div id="dm-pl-stage">${sunoConsent() ? `<div class="dm-pl-start"><button type="button" class="dm-btn dm-btn-sun" id="dm-pl-go">▶ Playlist starten</button></div>`
            : `<div class="dm-pl-start"><button type="button" class="dm-btn dm-btn-sun" id="dm-pl-go">▶ Playlist starten</button><p class="dm-pl-consent">Der Player lädt von Suno – dabei gehen Daten wie deine IP-Adresse an Suno. <a href="/datenschutz/">Datenschutz</a></p></div>`}</div>
          <p class="dm-pl-now" id="pl-now" aria-live="polite"></p>
          ${canPip ? '<div class="dm-pl-mini"><button type="button" class="dm-btn dm-btn-quiet" id="dm-pl-mini">🗗 Mini-Player</button><span class="dm-small" id="dm-pl-mini-t" role="status">Musik läuft weiter, auch wenn du etwas anderes machst.</span></div>' : ''}
          <details class="dm-pl-more"><summary>Mehr: Niveau, Zufall, PDF</summary>
          <p class="dm-small">Starte einmal – danach läuft ein Lied nach dem anderen. Zum Lernen mit Text und Aufgaben öffnest du ein Lied über „Text &amp; Aufgaben“.</p>
      <nav class="dm-tabs" aria-label="Niveau">${['alle', ...SONG_LEVELS].map(k => `<a href="#lieder/playlist/${k}" ${k === filt ? 'aria-current="page"' : ''}><b>${k === 'alle' ? 'Alle' : k}</b><small>${(DM.songs || []).filter(sg => sg.suno && (k === 'alle' || sg.level === k)).length} Lieder</small></a>`).join('')}</nav>
          <p class="dm-row dm-pl-pdfrow"><a class="dm-btn dm-btn-sun" id="dm-pl-pdf" href="material/lieder/liederheft.pdf" target="_blank" rel="noopener">📄 PDF: Liedtexte + Aufgaben</a></p>
          <div class="dm-row dm-pl-ctrl">
            <button type="button" class="dm-btn dm-btn-quiet" id="dm-pl-prev" aria-label="Vorheriges Lied">⏮ Zurück</button>
            <button type="button" class="dm-btn dm-btn-quiet" id="dm-pl-next" aria-label="Nächstes Lied">Weiter ⏭</button>
            <button type="button" class="dm-btn dm-btn-quiet" id="dm-pl-pause" aria-pressed="false">⏸ Automatisch weiter: an</button>
            <label class="dm-pl-shuffle"><input type="checkbox" id="dm-pl-shuffle" ${mem.plShuffle ? 'checked' : ''}> Zufällige Reihenfolge</label>
          </div>
          <p class="dm-small">Hältst du ein Lied im Player an, schalte auch „Automatisch weiter“ aus. Auf manchen Handys musst du jedes Lied selbst starten.</p>
          </details>
        </section>
        <ol class="dm-pl-list" id="dm-pl-list">${list.map((sg, k) => `<li class="dm-lv-${sg.level.toLowerCase()}" data-k="${k}"><button type="button" class="dm-pl-item" data-k="${k}"><span class="dm-song-disc" aria-hidden="true"><i></i></span><span class="dm-pl-t"><span class="dm-pl-badge" aria-hidden="true"><i></i><i></i><i></i> Läuft gerade</span><b>${x(sg.title)}</b><small>${sg.level} · ${x(sg.theme)}</small></span><span class="dm-pl-len">${mmss(SONG_SEC[sg.suno] || 200)}</span></button><a class="dm-pl-open" href="#lieder/${sg.id}">Text &amp; Aufgaben</a></li>`).join('')}</ol>
      </div>
      <div class="dm-row dm-next"><a class="dm-btn dm-btn-quiet" href="#lieder">Zurück zu allen Liedern</a></div>`);
    const now = $('#pl-now'), btnP = $('#dm-pl-pause');
    const show = () => {
      if (cur < 0) return;
      const sg = list[cur];
      const st = paused ? ' · angehalten' : loading ? ' · wird geladen …' : ` · nächstes Lied in ${mmss(Math.max(0, left))}`;
      now.innerHTML = `<b>${cur + 1}/${list.length}: ${x(sg.title)}</b> <span>(${sg.level})</span>${st}`;
      if (pipNow) pipNow.textContent = `${cur + 1}/${list.length}: ${sg.title}${st}`;
    };
    const play = k => {
      if (!list.length) return;
      if (plActive && plActive !== me) plActive.stop();   // never two playlists at once
      plActive = me; dead = false;
      cur = (k + list.length) % list.length;
      const sg = list[cur];
      const len = (SONG_SEC[sg.suno] || 200) + 2;
      const pdf = here() && $('#dm-pl-pdf'); if (pdf) { pdf.href = `material/lieder/${sg.id}.pdf`; pdf.textContent = `📄 PDF zu „${sg.title}“`; }
      left = len; endAt = 0; loading = true; tapped = false;   // Countdown startet erst, wenn der Player geladen ist
      paused = false; btnP.textContent = '⏸ Automatisch weiter: an'; btnP.setAttribute('aria-pressed', 'false');
      stage().innerHTML = `<div class="dm-suno"><iframe src="https://suno.com/embed/${x(sg.suno)}?autoplay=1" title="${x(sg.title)}" allow="autoplay; encrypted-media"></iframe></div>`;
      const fr = stage().querySelector('iframe');
      // Uhrzeit-basiert: bleibt genau, auch wenn der Browser Timer im Hintergrund-Tab bremst
      let loadedAt = 0;
      fr.onload = () => { if (loadedAt) return; loadedAt = Date.now(); loading = false; endAt = loadedAt + len * 1000; show(); };   // nur das erste Laden zählt
      W().setTimeout(() => { if (fr.isConnected && loading) { loadedAt = Date.now(); loading = false; endAt = loadedAt + len * 1000; show(); } }, 15000);
      if (here()) $$('#dm-pl-list li').forEach(li => { const on = +li.dataset.k === cur; li.classList.toggle('is-now', on); li.querySelector('.dm-pl-item').setAttribute('aria-current', on ? 'true' : 'false'); });
      // Nur bei zwei Spalten: sonst schiebt das Scrollen den Player aus dem Bild
      if (here() && matchMedia('(min-width: 861px)').matches) $(`#dm-pl-list li[data-k="${cur}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      show();
      stopTimer(); timerWin = W();
      timer = timerWin.setInterval(() => {
        if (!here() && !pip) return me.stop();
        // Tippt jemand im Player auf ▶ (z. B. auf dem Handy, wenn Autoplay blockiert ist), beginnt das Lied erst jetzt
        // Nur in den ersten 30 s: Autoplay war blockiert und jemand startet das Lied selbst. Spätere Klicks (Pause, Spulen) ändern nichts.
        if (!tapped && fr.ownerDocument.activeElement === fr) { tapped = true; if (loadedAt && Date.now() - loadedAt < 30000) endAt = Date.now() + len * 1000; }
        if (paused) { endAt += 1000; return; }
        if (loading) return;
        left = Math.ceil((endAt - Date.now()) / 1000); show();
        if (left <= 0) play(cur + 1);
      }, 1000);
    };
    // '#lieder/playlist/<level>/start' (button on the start page): play the first song right away
    // 'alle' + start: begin with the learner's own level if it is known (A0 counts as A1)
    const ownLv = mem.level === 'A0' ? 'A1' : mem.level, ownK = filt === 'alle' && !mem.plShuffle ? list.findIndex(sg => sg.level === ownLv) : -1;
    const startK = startId === 'start' ? Math.max(0, ownK) : startId ? list.findIndex(sg => sg.id === startId) : -1;
    if (startK >= 0 && sunoConsent()) setTimeout(() => { play(startK); $('.dm-pl-player')?.scrollIntoView({ block: startId === 'start' ? 'start' : 'nearest', behavior: 'smooth' }); }, 50);
    $('#dm-pl-go').onclick = () => { sunoKeep(); play(Math.max(0, cur)); $('.dm-pl-player').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    $('#dm-pl-next').onclick = () => { if (sunoConsent()) play(cur + 1); };
    $('#dm-pl-prev').onclick = () => { if (sunoConsent()) play(cur - 1); };
    btnP.onclick = () => { if (cur < 0) return; paused = !paused; btnP.textContent = paused ? '▶ Automatisch weiter: aus' : '⏸ Automatisch weiter: an'; btnP.setAttribute('aria-pressed', String(paused)); show(); };
    $$('.dm-pl-item').forEach(b => b.onclick = () => { sunoKeep(); play(+b.dataset.k); });
    const btnM = $('#dm-pl-mini'), miniT = $('#dm-pl-mini-t');
    if (btnM) btnM.onclick = async () => {
      if (pipWin) return pipWin.close();
      if (plActive && plActive !== me) plActive.stop();   // a mini player opened earlier
      let w;
      try { w = await documentPictureInPicture.requestWindow({ width: 440, height: 300 }); }
      catch (e) { miniT.textContent = 'Das kleine Fenster lässt sich gerade nicht öffnen. Lade die Seite neu und versuch es noch einmal.'; return; }
      pipWin = w;
      const d = w.document, css = d.createElement('style');
      d.title = 'Deutsch mit Liedern – Playlist'; d.documentElement.lang = 'de';
      css.textContent = 'body{margin:0;font:15px/1.4 system-ui,sans-serif;background:#1B1446;color:#fff}#s{min-height:240px;display:grid;align-items:center}#s iframe{display:block;width:100%;height:240px;border:0}#g{justify-self:center;min-height:56px;padding:0 26px;border:0;border-radius:999px;background:#FFD400;color:#1B1446;font:700 18px system-ui,sans-serif;cursor:pointer}#b{display:flex;gap:6px;align-items:center;padding:6px 8px}#b button{min-height:36px;min-width:44px;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:inherit;cursor:pointer}#n{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}';
      d.head.append(css);
      d.body.innerHTML = '<div id="s"><button type="button" id="g">▶ Musik starten</button></div><div id="b"><button type="button" id="p" aria-label="Vorheriges Lied">⏮</button><span id="n"></span><button type="button" id="w" aria-label="Nächstes Lied">⏭</button></div>';
      btnM.textContent = '🗗 Mini-Player schließen';
      miniT.textContent = 'Klick im kleinen Fenster auf „▶ Musik starten“.';
      // first click inside the window: the music moves from the tab to the window
      const go = k => {
        if (!pip) {
          sunoKeep();
          pip = w; pipStage = d.getElementById('s'); pipNow = d.getElementById('n');
          if (here()) $('#dm-pl-stage').innerHTML = '<div class="dm-pl-start"><p style="color:#fff;text-align:center;padding:0 16px;margin:0">Die Musik läuft jetzt im Mini-Player.<br>Du kannst auf der Seite weiterlernen oder in anderen Tabs arbeiten.</p></div>';
          miniT.textContent = 'Lass diesen Tab offen, dann läuft die Musik weiter.';
        }
        play(k);
      };
      d.getElementById('g').onclick = () => go(Math.max(0, cur));
      d.getElementById('p').onclick = () => go(cur - 1);
      d.getElementById('w').onclick = () => go(cur + 1);
      w.addEventListener('pagehide', () => {
        const had = !!pip;
        pip = pipStage = pipNow = pipWin = null;
        btnM.textContent = '🗗 Mini-Player'; miniT.textContent = 'Musik läuft weiter, auch wenn du etwas anderes machst.';
        if (!had) return;                       // closed before the start: the tab was never interrupted
        stopTimer();
        if (dead || !here()) return me.stop();
        play(Math.max(0, cur));                 // back to the tab
      });
    };
    $('#dm-pl-shuffle').onchange = e => { mem.plShuffle = e.target.checked; save(); songPlaylist(filt); };
  }

  /* ---------- Kahoot (wird täglich mit dem Kahoot-Profil synchronisiert) ---------- */
  let kahootPromise;
  const loadKahoots = () => kahootPromise ||= fetch('kahoot-feed.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(d => d.kahoots || []).catch(() => [])
    .then(feed => feed.length ? feed : (typeof kahootQuizzes !== 'undefined' ? kahootQuizzes.map(q => ({ title: q.title, url: q.url, qr: `material/kahoot/kahoot-${q.n}.png` })) : []));
  async function kahootPage() {
    page(`${crumbs([['Spielen', '#spiele'], ['Kahoot-Quiz']])}
      <div class="dm-head dm-head-art"><div><h1>Kahoot-Quiz</h1><p class="dm-lead">Spiel allein oder im Kurs: Öffne ein Quiz oder scanne den QR-Code mit dem Handy.</p></div><span class="dm-head-emoji" aria-hidden="true">🎲</span></div>
      <div class="dm-kgrid" id="dm-kgrid" aria-busy="true"><p class="dm-hint">Quiz werden geladen …</p></div>
      <div class="dm-row"><a class="dm-btn dm-btn-quiet" href="https://create.kahoot.it/profiles/28070f1f-b266-41cd-a90f-0e8f04c31f07" target="_blank" rel="noopener noreferrer">Mein Kahoot-Profil ↗</a><a class="dm-btn dm-btn-quiet" href="material/kahoot/alle-kahoot-qr-codes.pdf" download>QR-Codes als PDF</a></div>
      <p class="dm-small">Für eine gemeinsame Runde startet die Lehrkraft das Spiel bei Kahoot und teilt die Spiel-PIN. Kahoot ist ein Angebot der Kahoot! ASA; beim Öffnen gelten deren Datenschutzbestimmungen.</p>`);
    const list = await loadKahoots(), box = $('#dm-kgrid'); if (!box) return;
    box.removeAttribute('aria-busy');
    const week = Date.now() - 14 * 864e5;
    box.innerHTML = list.map((k, i) => `<article class="dm-kcard dm-c${i % 5}">
      <a class="dm-kcover" href="${x(k.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">${k.cover ? `<img src="${x(k.cover)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span>${x(k.title.slice(0, 1))}</span></a>
      <div class="dm-kbody">${i === 0 && k.created && Date.parse(k.created) > week ? '<span class="dm-new">Neu</span>' : ''}<h2>${x(k.title.replace(/_/g, ' '))}</h2>
      ${k.description ? `<p>${x(k.description)}</p>` : ''}${k.questions ? `<p class="dm-small">${k.questions} Fragen</p>` : ''}
      <div class="dm-row"><a class="dm-btn" href="${x(k.url)}" target="_blank" rel="noopener noreferrer">Quiz öffnen ↗</a></div></div>
      ${k.qr ? `<img class="dm-kqr" src="${x(k.qr)}" alt="QR-Code: ${x(k.title)}" width="120" height="120" loading="lazy">` : ''}
    </article>`).join('') || '<p class="dm-empty">Gerade sind keine Quiz verfügbar.</p>';
    revealCards();
  }

  /* ---------- Prüfung ---------- */
  // exam picker strip (#pruefung and #lid): the LiD tab leads to #lid (own hub), the others to #pruefung/<key>
  const EXAM_TABS = [['dtz', 'DTZ'], ['lid', 'Einbürgerung / LiD'], ['telcb1', 'telc B1'], ['telcb2', 'telc B2'], ['dtbb1', 'DTB B1'], ['dtbb2', 'DTB B2']];
  function examTabs(cur) {
    return `<nav class="dm-examtabs dm-exampick" aria-label="Welche Prüfung?">${EXAM_TABS.map(([k, label]) => `<a href="${k === 'lid' ? '#lid' : '#pruefung/' + k}"${k === cur ? ' aria-current="page"' : ''}>${x(label)}</a>`).join('')}</nav>`;
  }
  function exam(tab) {
    /* Since 2026-12-09: 1) "Modelltests" – every model test of the chosen exam; a tap shows "Schriftlich" / "Mündlich",
       the next tap starts the exam with the clock (#simulation/<id>/schriftlich|muendlich, simulation.js).
       2) "Üben" – the trainings, grouped by exam part (no clock). Infos, PDFs and videos stay folded at the bottom. */
    const hs = (id, fb) => listenSet(id) ? '#hoeren/' + id : '#hoeren/' + fb;
    const pv = (id, n) => `#vorbereitung/${id}/${n}`;   // one part of the prep page, opened (strategy + mini exercise)
    const readN = i => (readSets()[i] || { items: [] }).items.length;
    // practice groups: [icon, label, [[url, title, desc], …]]
    const T = {
      dtz: { label: 'DTZ', h: 'DTZ – Deutsch-Test für Zuwanderer', p: 'g.a.s.t. · A2–B1 · am Ende des Integrationskurses', path: 'dtz', color: 'sun', sim: 'dtz',
        w: 'Hören, Lesen, Schreiben', m: 'Drei Sprechteile',
        groups: () => [
          ['🎧', 'Hören', [['#hoeren/dtz-1', 'DTZ-Hörtraining', 'Übungssätze mit allen vier Teilen']]],
          ['📖', 'Lesen', [['#lesen/alltag', 'Mitteilungen verstehen', `${readN(0)} Lesetexte mit Fragen`]]],
          ['✍️', 'Schreiben', [['#training/dtz-schreiben', 'Einen Brief schreiben', 'Vier Leitpunkte, mit Muster'], ['/dtz-schreiben/', 'Vorbereitungspaket Schreiben', 'Neue A2-Regel: Übungen, Muster, Timer']]],
          ['🗣', 'Sprechen', [['#training/dtz-vorstellen', 'Teil 1: Sich vorstellen', 'Steckbrief und Nachfragen'], ['#training/dtz-bild', 'Teil 2: Bild beschreiben', 'Beschreiben und erzählen'], ['#bild', 'Teil 2: Bild-Trainer', '4 Bilder Schritt für Schritt – mit Musterbeschreibung'], ['#training/dtz-sprechen', 'Teil 3: Gemeinsam planen', 'Vorschlagen und einigen']]],
          ['🔤', 'Wörter', [['#dtz-woerter', 'DTZ-Wörter: Karteikarten', '8 Prüfungsthemen · Artikel, Plural, Beispielsatz']]],
          ['📅', 'Lernplan', [['#dtz-30-tage', 'DTZ in 30 Tagen', 'Fester Lernplan, jeden Tag 20–40 Minuten'], ['#lernweg/dtz', 'Mein Lernweg DTZ', 'Schritt für Schritt zur Prüfung']]]] },
      telcb1: { label: 'telc B1', h: 'telc Deutsch B1 (Zertifikat Deutsch)', p: 'B1 allgemein · zum Beispiel für Einbürgerung, Ausbildung oder Arbeit', path: 'telcb1', color: 'sky', sim: 'telc-b1',
        w: 'Lesen, Sprachbausteine, Hören, Brief', m: 'Paarprüfung',
        groups: () => [
          ['📖', 'Lesen', [['#lesen/alltag', 'Lesen üben', 'Anzeigen, Mitteilungen, Artikel'], [pv('telc-b1', 0), 'Leseverstehen Teil 1–3', 'Strategie, Fallen und Mini-Übung']]],
          ['🧩', 'Sprachbausteine', [[pv('telc-b1', 3), 'Sprachbausteine Teil 1 und 2', 'Strategie, Fallen und Mini-Übung']]],
          ['🎧', 'Hören', [[hs('telcb1-1', 'alltag'), 'Hören üben', 'Radio, Interview, Durchsagen'], [pv('telc-b1', 5), 'Hörverstehen Teil 1–3', 'Strategie und Mini-Übung mit Audio']]],
          ['✍️', 'Schreiben', [['#ueben/schreiben/B1/2', 'Einen Brief schreiben', 'Leitpunkte bearbeiten, mit Mustertext']]],
          ['🗣', 'Sprechen', [[pv('telc-b1', 9), 'Teil 1: Einander kennenlernen', 'Fragen und Redemittel'], [pv('telc-b1', 10), 'Teil 2: Über ein Thema sprechen', 'Strategie und Redemittel'], ['#ueben/sprechen/B1/0', 'Teil 3: Gemeinsam etwas planen', 'Vorschläge machen und sich einigen']]],
          ['🔤', 'Wörter', [['#b1-woerter', 'B1-Wörter: Karteikarten', '8 Prüfungsthemen · Artikel, Plural, Beispielsatz']]],
          ['📅', 'Lernplan und Tipps', [['#vorbereitung/telc-b1', 'Aufbau und Strategien', 'Jeder Teil mit Fallen, Mini-Übung und Lernplan'], ['#b1-30-tage/telc', 'B1 in 30 Tagen', 'Jeden Tag 30–60 Minuten, mit Generalprobe'], ['#material/pruefung/B1', 'telc B1 als PDF', 'Arbeitsblätter mit Lösungen']]]] },
      telcb2: { label: 'telc B2', h: 'telc Deutsch B2', p: 'B2 allgemein · zum Beispiel für Arbeit, Anerkennung oder Studium', path: 'telcb2', color: 'sky', sim: 'telc-b2',
        w: 'Lesen, Sprachbausteine, Hören, E-Mail', m: 'Paarprüfung',
        groups: () => [
          ['📖', 'Lesen', [[pv('telc-b2', 0), 'Leseverstehen Teil 1–3', 'Strategie, Fallen und Mini-Übung']]],
          ['🧩', 'Sprachbausteine', [['#sprachbausteine/telcb2', 'Lückentexte mit Erklärung', 'Teil 1 (a/b/c) und Teil 2 (Wörter a–o)'], [pv('telc-b2', 3), 'Strategie für Teil 1 und 2', 'Fallen und Mini-Übung']]],
          ['🎧', 'Hören', [[pv('telc-b2', 5), 'Hörverstehen Teil 1–3', 'Strategie und Mini-Übung mit Audio']]],
          ['✍️', 'Schreiben', [['#ueben/schreiben/B2/2', 'Halbformelle E-Mail', 'Bitte um Information oder Beschwerde'], ['#ueben/schreiben/B2/3', 'Meinung vertreten', 'Argumente sammeln und gewichten']]],
          ['🗣', 'Sprechen', [['#telc-b2-sprechen/1', 'Teil 1: Präsentation', 'Thema wählen, 1,5 Minuten frei sprechen'], ['#telc-b2-sprechen/2', 'Teil 2: Diskussion', 'Zeitungsmeldung, Meinung begründen'], ['#telc-b2-sprechen/3', 'Teil 3: Gemeinsam planen', 'Vorschläge machen, auf Partner reagieren']]],
          ['🔤', 'Wörter', [['#b2-woerter', 'B2-Wörter: Karteikarten', 'Die Prüfungsthemen mit Beispielsätzen'], ['#spiele/b2', 'Lernspiele B2', 'Nomen-Verb, Präpositionen, Konnektoren']]],
          ['📅', 'Lernplan und Tipps', [['#vorbereitung/telc-b2', 'Aufbau und Strategien', 'Jeder Teil mit Fallen, Mini-Übung und Lernplan'], ['#b2-30-tage/telc', 'B2 in 30 Tagen', 'Jeden Tag 30–60 Minuten, mit Generalprobe'], ['#material/pruefung/B2', 'telc B2 als PDF', 'Arbeitsblätter mit Lösungen']]]] },
      dtbb1: { label: 'DTB B1', h: 'DTB B1 – Deutsch-Test für den Beruf', p: 'Berufssprachkurs B1 · Deutsch im Berufsalltag', path: 'dtbb1', color: 'ink', sim: 'dtb-b1',
        w: 'Lesen, Hören, Sprachbausteine, Schreiben', m: 'Drei Sprechteile',
        groups: () => [
          ['📖', 'Lesen', [['#lesen/beruf', 'Lesen im Beruf', 'Regelungen, E-Mails, Anzeigen'], [pv('dtb-b1', 0), 'Lesen Teil 1–4', 'Strategie, Fallen und Mini-Übung']]],
          ['🎧', 'Hören', [[hs('dtbb1-1', 'beruf'), 'Hören im Beruf', 'Mailbox, Durchsagen, Gespräche im Team'], [pv('dtb-b1', 6), 'Hören Teil 1–4', 'Strategie und Mini-Übung mit Audio']]],
          ['🧩', 'Sprachbausteine', [[pv('dtb-b1', 12), 'Auf Anfragen reagieren', 'Strategie, Fallen und Mini-Übung']]],
          ['✍️', 'Schreiben', [['#training/dtb-schreiben', 'Antwort an Kunden', 'Mit internen Informationen'], [pv('dtb-b1', 11), 'Gesprächsnotiz und Team-Chat', 'Strategie und Fallen']]],
          ['🗣', 'Sprechen', [['#training/dtb-thema', 'Teil 1: Über ein Thema sprechen', 'Training im B2-Format – für B1 etwas kürzer'], ['#training/dtb-kollegen', 'Teil 2: Mit Kollegen sprechen', 'Eingehen und nachfragen'], ['#training/dtz-sprechen', 'Teil 3: Gemeinsam etwas planen', 'Vorschlagen und einigen'], ['#lektion/arbeit/3', 'Über die eigene Arbeit sprechen', 'Dialog lesen, eigene Erfahrungen ergänzen']]],
          ['🔤', 'Wörter', [['#b1-woerter', 'B1-Wörter: Karteikarten', 'Arbeit, Kunden, Gesundheit, Kommunikation'], ['#spiele/b2', 'Spiele für den Beruf', 'Telefonieren, formell oder informell']]],
          ['📅', 'Lernplan und Tipps', [['#vorbereitung/dtb-b1', 'Aufbau und Strategien', 'Jeder Teil mit Fallen, Mini-Übung und Lernplan'], ['#pruefungsinfo/dtb-digital', 'Der DTB wird digital', 'Ab 01.05.2027 nur noch am Computer – was man üben sollte'], ['#b1-30-tage/dtb', 'B1 in 30 Tagen', 'Jeden Tag 30–60 Minuten, mit Generalprobe'], ['#material/pruefung/B1', 'DTB B1 als PDF', 'Arbeitsblätter mit Lösungen']]]] },
      dtbb2: { label: 'DTB B2', h: 'DTB B2 – Deutsch-Test für den Beruf', p: 'Berufssprachkurs B2 · Vorbereitung und Wiederholung', path: 'dtbb2', color: 'ink', sim: 'dtb-b2',
        w: 'Lesen, Hören, Sprachbausteine, Schreiben', m: 'Drei Sprechteile',
        groups: () => [
          ['📖', 'Lesen', [['#lesen/beruf', 'Regelungen und E-Mails', `${readN(1)} Lesetexte mit Fragen`], [pv('dtb-b2', 0), 'Lesen Teil 1–4', 'Strategie, Fallen und Mini-Übung']]],
          ['🎧', 'Hören', [['#hoeren/b2-1', 'DTB-B2-Hörtraining', 'Mailbox, Besprechung, Kundengespräch, Radio'], [pv('dtb-b2', 6), 'Hören Teil 1–4', 'Strategie und Mini-Übung mit Audio']]],
          ['🧩', 'Sprachbausteine', [['#sprachbausteine/dtbb2', 'Lückentexte mit Erklärung', 'Mitarbeiterinfo (Wörter a–j) und E-Mail (a/b/c)']]],
          ['✍️', 'Schreiben', [['#training/dtb-schreiben', 'Kundenantwort', 'Mit internen Informationen'], ['#ueben/schreiben/B2/3', 'Beitrag im Mitarbeiterforum', 'Meinung vertreten, Argumente gewichten']]],
          ['🗣', 'Sprechen', [['#training/dtb-thema', 'Teil 1: Über ein Thema sprechen', 'Strukturieren und Beispiele geben'], ['#training/dtb-kollegen', 'Teil 2: Mit Kollegen sprechen', 'Eingehen und nachfragen'], ['#training/dtb-sprechen', 'Teil 3: Lösungen diskutieren', 'Abwägen und vereinbaren']]],
          ['🔤', 'Wörter', [['#beruf-b2', 'Deutsch im Beruf B2', '8 Themen: Wörter, Sätze, Aufgaben'], ['#b2-woerter', 'B2-Wörter: Karteikarten', 'Arbeit, Kunden, Medien, Gesundheit'], ['#spiele/b2', 'Lernspiele B2', 'Nomen-Verb, Präpositionen, Konnektoren']]],
          ['📅', 'Lernplan und Tipps', [['#vorbereitung/dtb-b2', 'Aufbau und Strategien', 'Jeder Teil mit Fallen, Mini-Übung und Lernplan'], ['#pruefungsinfo/dtb-digital', 'Der DTB wird digital', 'Ab 01.05.2027 nur noch am Computer – was man üben sollte'], ['#b2-30-tage/dtb', 'B2 in 30 Tagen', 'Jeden Tag 30–60 Minuten, mit Generalprobe'], ['#material/pruefung/B2', 'DTB B2 als PDF', '13 Blätter zu allen Teilen – mit Lösungen']]]] }
    };
    if (tab === 'lid') { location.replace('#lid'); return; }   // LiD has its own hub (lid-trainer.js, with the Bundesland choice); only an explicit #pruefung/lid is sent there
    if (!T[tab]) tab = T[mem.examTab] ? mem.examTab : 'dtz';   // unknown tab or old stored 'lid' -> DTZ
    if (mem.examTab !== tab) { mem.examTab = tab; save(); }
    const t = T[tab], S = DM.sim;   // DM.sim: simulation.js (lazy group "sim", loaded for this route)
    // materials and videos only exist for some exams; match them by the exam name in the title
    const mine = m => ({ dtz: /DTZ/, telcb1: /telc.*B1/i, telcb2: /telc.*B2/i, dtbb1: /DTB/, dtbb2: /DTB/ })[tab].test(m.title);

    /* Block 1: ONE main button = the next model test (the part the learner is in the middle of, else the first one not yet done).
       Block 2: "Üben ohne Uhr" (folded). Block 3: "Mehr" (folded): all model tests, infos, PDFs, videos, overview. */
    const fam = S ? S.family(t.sim) : [t.sim], min = S ? S.minutes(t.sim) : null;
    const st = id => S ? S.status(id) : {};
    const tick = ok => ok ? '<i class="dm-mt-ok" aria-label="gemacht">✓</i>' : '';
    const k = s => (s.runWritten || s.runOral) ? 0 : !(s.written && s.oral) ? 1 : 2;
    const pick = fam.map(st).reduce((b, s, i, a) => k(s) < k(a[b]) ? i : b, 0);
    const minsOf = g => !min ? '' : g === 'written' ? `${min.written} Min.` : `${min.oral} Min.${min.oralPrep ? ` (mit ${min.oralPrep} Min. Vorbereitung)` : ''}`;
    const btn = (id, g, s) => {
      const run = g === 'written' ? s.runWritten : s.runOral, done = g === 'written' ? s.written : s.oral, mins = minsOf(g);
      return `<a class="dm-mt-btn" href="#simulation/${id}/${g === 'written' ? 'schriftlich' : 'muendlich'}"><span aria-hidden="true">${g === 'written' ? '📝' : '🗣'}</span><b>${g === 'written' ? 'Schriftlich' : 'Mündlich'}${tick(done)}</b>
        <small>${x(g === 'written' ? t.w : t.m)}${mins ? ' · ' + mins : ''}</small>${run ? `<em>⏸ Angefangen – weiter, noch ${S.mmss(run.left)} Min.</em>` : ''}</a>`;
    };
    // main button: the part in progress, else the part not yet done (a half-done test continues with its missing part)
    const ps = st(fam[pick]);
    const pickMode = ps.runWritten ? 'schriftlich' : ps.runOral ? 'muendlich' : !ps.written ? 'schriftlich' : !ps.oral ? 'muendlich' : 'schriftlich';
    const pickG = pickMode === 'schriftlich' ? 'written' : 'oral', pickRun = pickG === 'written' ? ps.runWritten : ps.runOral;
    const pickSub = pickRun ? `⏸ Angefangen – weiter, noch ${S.mmss(pickRun.left)} Min.` : `${pickG === 'written' ? t.w : t.m}${minsOf(pickG) ? ' · ' + minsOf(pickG) : ''}`;
    const mainBtn = `<a class="dm-mt-btn dm-mt-solo" href="#simulation/${fam[pick]}/${pickMode}"><span aria-hidden="true">⏱</span><b>Modelltest ${pick + 1} starten</b><small>${x(pickSub)}</small></a>
      <p class="dm-small dm-mt-note"><a href="#simulation/${fam[pick]}/${pickMode === 'schriftlich' ? 'muendlich' : 'schriftlich'}">${pickMode === 'schriftlich' ? '🗣 Mündlich' : '📝 Schriftlich'}</a>${tab === 'dtz' ? ` · <a href="#dtz-30-tage">${planText(mem.dtz30)}</a>` : ''}</p>`;
    const tests = `<div class="dm-mt-list">${fam.map((id, i) => {
      const s = st(id), state = s.runWritten || s.runOral ? '⏸ angefangen' : s.written && s.oral ? '✓ schriftlich und mündlich gemacht' : s.written ? '✓ schriftlich gemacht' : s.oral ? '✓ mündlich gemacht' : 'noch nicht gemacht';
      return `<details class="dm-mt-item" name="dm-mt"${i === pick ? ' open' : ''}>
        <summary><span class="dm-mt-no" aria-hidden="true">${i + 1}</span><span class="dm-mt-t"><b>Modelltest ${i + 1}</b><small>${state}</small></span></summary>
        <div class="dm-mt-pick">${btn(id, 'written', s)}${btn(id, 'oral', s)}</div>
        <p class="dm-mt-more"><a href="#simulation/${id}">Mehr: einzelne Teile, als PDF ausdrucken, deine Ergebnisse</a></p></details>`;
    }).join('')}</div>`;

    /* practice, grouped by exam part: one training = direct link, several = folded list */
    const row = (ic, label, inner) => `<span class="dm-pr-ic" aria-hidden="true">${ic}</span><span class="dm-pr-t"><b>${x(label)}</b><small>${inner}</small></span>`;
    // the 📅 group (plans, strategies, PDFs) is not a training: not counted, labelled "Angebote"
    const groups = t.groups(), isPlan = ic => ic === '📅', nTrain = groups.reduce((a, g) => a + (isPlan(g[0]) ? 0 : g[2].length), 0);
    const practice = groups.map(([ic, label, items]) => items.length === 1
      ? `<a class="dm-pr-row" href="${items[0][0]}">${row(ic, label, `${x(items[0][1])}`)}</a>`
      : `<details class="dm-pr-row dm-pr-group"><summary>${row(ic, label, `${items.length} ${isPlan(ic) ? 'Angebote' : 'Trainings'}`)}</summary>
          <ul class="dm-pr-list">${items.map(([u, ti, d]) => `<li><a href="${u}"><b>${x(ti)}</b><small>${x(d)}</small></a></li>`).join('')}</ul></details>`).join('');
    const openPr = (location.hash.split('/')[2] || '').split('?')[0] === 'ueben';   // #pruefung/<tab>/ueben opens block 2

    page(`${crumbs([['Prüfungstraining']])}
      <div class="dm-head"><h1>Prüfungstraining</h1></div>
      ${examTabs(tab)}
      <section class="dm-exam-block dm-g-${t.color}" aria-labelledby="ex-h">
        <div class="dm-exam-head"><h2 id="ex-h">${x(t.h)}</h2><p>${x(t.p)}</p></div>
        ${mainBtn}
        <details class="dm-more dm-ex3-practice"${openPr ? ' open' : ''}><summary>Üben ohne Uhr<small>${nTrain} Trainings, nach Prüfungsteil</small></summary><div class="dm-pr">${practice}</div></details>
      </section>
      <details class="dm-more dm-exam-info dm-ex3-more"><summary>Mehr: alle Modelltests, Infos, Videos<small>Modelltests · offizielle Links · PDFs · Prüfungen im Vergleich</small></summary>
      <h3 class="dm-exam-sub" id="mt-h">Alle Modelltests mit Uhr<small>Test wählen, dann schriftlich oder mündlich</small></h3>
      ${tests}
      <p class="dm-center"><a class="dm-btn dm-btn-quiet" href="#simulation">Alle Probeprüfungen im Überblick</a></p>
      <section class="dm-card dm-official"><h2>Offizielle Informationen und Modelltests</h2><p>Prüfungsaufbau, Bewertung und offizielle Übungssätze findest du bei den Prüfungsanbietern. Die Links haben wir für dich gesammelt.</p><a class="dm-btn dm-btn-quiet" href="#quellen">Prüfungsinfos und Quellen</a></section>
      ${materialLinks('pruefung', 'Arbeitsblätter zur Prüfung', mine)}
      <div id="dm-exam-videos"></div>
      <details class="dm-more dm-exam-overview"><summary>Prüfungen im Überblick<small>DTZ · telc · DTB · Leben in Deutschland</small></summary></details></details>
      <p class="dm-small">Eigene Übungsaufgaben im Stil der Prüfung – keine offiziellen Aufgaben von g.a.s.t., telc oder BAMF.</p>`);
    // details name="…" is exclusive in new browsers; older ones: close the other model tests by hand
    $$('.dm-mt-item').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.dm-mt-item').forEach(o => { if (o !== d) o.open = false; }); }));
    const ov = introEl || (introTpl && introTpl.content.firstElementChild && introTpl.content.firstElementChild.cloneNode(true));
    if (ov) $('.dm-exam-overview')?.append(ov);
    videoSection('pruefung', 'Videos zur Prüfung', mine).then(sec => sec && $('#dm-exam-videos')?.replaceWith(sec));
  }

  /* ---------- Videos ---------- */
  async function videos(cat = 'alle', id) {
    if (!DM.videoCategories[cat]) cat = 'alle';
    const render = async () => {
      const list = await loadVideos();
      const shown = cat === 'alle' ? list : list.filter(v => v.category === cat);
      const current = id && list.find(v => v.id === id);
      page(`${crumbs([['Videos']])}
        <div class="dm-head dm-head-row"><div><h1>Videos</h1><p class="dm-lead">Erklärvideos von Dennis auf YouTube. Neue Videos erscheinen hier automatisch.</p></div>
          <div class="dm-row"><a class="dm-btn dm-btn-quiet" href="${T.youtube}?sub_confirmation=1" target="_blank" rel="noopener noreferrer">Kanal abonnieren ↗</a><a class="dm-btn dm-btn-quiet" href="${T.instagram}" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a class="dm-btn dm-btn-quiet" href="${T.tiktok}" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div></div>
        <section class="dm-video-stage">
          <div id="dm-player-box">${current ? playerHTML(embedFor(current.id), current.title) + `<p class="dm-player-caption">${x(current.title)}</p>` : playerHTML(embedFor(null), 'Neueste Videos von Deutsch mit Dennis') + (ytConsent() ? '<p class="dm-player-caption">Die neuesten Videos des Kanals – über das Listensymbol oben rechts im Player wählst du weitere aus.</p>' : '')}</div>
        </section>
        <nav class="dm-tabs dm-tabs-small" aria-label="Videothema">${Object.entries(DM.videoCategories).map(([k, t]) => `<a href="#videos/${k}" ${k === cat ? 'aria-current="page"' : ''}><b>${t}</b><small>${k === 'alle' ? list.length : list.filter(v => v.category === k).length}</small></a>`).join('')}</nav>
        <div class="dm-vgrid">${shown.map(v => videoCard(v)).join('') || '<p class="dm-empty">Zu diesem Thema gibt es noch keine Videos.</p>'}</div>
        <p class="dm-small">Einige ältere Videos erklären Deutsch auf Russisch. Das ist am Titel markiert.</p>`);
      bindVideoArea(mainEl, () => { const pending = $('#dm-player-box')?.dataset.pending; videos(cat, pending || id); });
    };
    return render();
  }

  /* ---------- Über mich, Impressum, Datenschutz ---------- */
  const teachYears = () => { const d = new Date(), y = d.getFullYear() - 2017 - (d.getMonth() < 9 ? 1 : 0); return y; };
  function about() {
    const C = DM.credentials || [];
    page(`${crumbs([['Über mich']])}
      <section class="dm-about">
        <figure class="dm-about-photo"><img src="assets/dennis.webp" alt="Dennis, Deutschlehrer" width="626" height="1004"><figcaption class="dm-badge-stack"><span>✓ DTZ-Prüfer</span><span>✓ telc-Prüfer</span><span>✓ Vom BAMF zugelassene Lehrkraft</span></figcaption></figure>
        <div class="dm-about-text">
          <h1>Hallo, ich bin Dennis.</h1>
          <p class="dm-lead">Seit Oktober 2017 bringe ich Menschen Deutsch bei – vom ersten Satz bis zur Hochschulprüfung. Und ich bin zugelassener Prüfer.</p>
          <p>In ${teachYears()} Jahren Unterricht habe ich <b>Deutsch als Fremdsprache von A1 bis B2</b> unterrichtet, <b>Integrationskurse</b> geleitet und Lernende auf die <b>DSH</b> und den <b>TestDaF</b> vorbereitet – also auf die Sprachprüfungen für das Studium in Deutschland.</p>
          <p>Ich habe einen Master in Germanistik. Ich bin <b>lizenzierter Prüfer für den DTZ</b> (Deutsch-Test für Zuwanderer) und <b>telc-Prüfer für Deutsch B1–B2</b>. Dazu habe ich die <b>Prüfendenlizenz für den DTB B2–C1</b> (Deutsch-Test für den Beruf). Das Bundesamt für Migration und Flüchtlinge (BAMF) hat mich als <b>Lehrkraft für Integrationskurse</b> und für <b>Berufssprachkurse bis zum Niveau C2</b> zugelassen.</p>
          <p>Ich kenne die Prüfungen also von beiden Seiten: aus dem Unterricht und als Prüfer. Deshalb weiß ich genau, worauf es ankommt – und wo die größten Stolpersteine liegen.</p>
          <p>Auf dieser Seite findest du, was sich in meinem Unterricht bewährt hat: Lektionen, Übungen zum Sprechen und Schreiben, Prüfungstraining und meine Erklärvideos. Alle Übungen sind kostenlos und ohne Anmeldung.</p>
          <ul class="dm-facts">
            <li><b>seit 2017</b><span>im Unterricht</span></li>
            <li><b>DTZ</b><span>Prüferlizenz g.a.s.t.</span></li>
            <li><b>B1–B2</b><span>telc-Prüferlizenz</span></li>
            <li><b>bis C2</b><span>BAMF-Zulassung als Lehrkraft</span></li>
          </ul>
          <h2>Meine Erfahrung im Unterricht</h2>
          <ul class="dm-exp">
            <li><b>DaF A1–B2</b><span>Deutsch als Fremdsprache für Erwachsene – Grammatik, Wortschatz, Sprechen</span></li>
            <li><b>Integrationskurse</b><span>Alltag, Beruf, Behörden – und die Vorbereitung auf den DTZ</span></li>
            <li><b>DSH und TestDaF</b><span>Akademisches Deutsch: Lesen, Hören, Schreiben für das Studium</span></li>
          </ul>
          <h2>So unterrichte ich</h2>
          <ul class="dm-list">
            <li>Grammatik erkläre ich auf Deutsch – einfach und mit vielen Beispielen.</li>
            <li>Wir üben echte Situationen: beim Arzt, mit dem Vermieter, im Job.</li>
            <li>Sprechen kommt zuerst. Fehler gehören zum Lernen.</li>
          </ul>
          ${note('Du hast eine Frage oder einen Wunsch für ein neues Thema? Schreib mir!', true)}
          <div class="dm-row"><a class="dm-btn" href="mailto:${T.email}">E-Mail schreiben</a><a class="dm-btn dm-btn-quiet" href="${T.youtube}" target="_blank" rel="noopener noreferrer">YouTube-Kanal ↗</a><a class="dm-btn dm-btn-quiet" href="${T.instagram}" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a class="dm-btn dm-btn-quiet" href="${T.tiktok}" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div>
          <p class="dm-small">Oder schreib mir unter <a href="#pinnwand">„Deine Meinung“</a> einen Zettel.</p>
        </div>
      </section>
      <section class="dm-section dm-wall" id="nachweise" aria-labelledby="wall-h">
        <div class="dm-section-head"><h2 id="wall-h">Meine Zulassungen und Nachweise</h2><p>Klicke auf ein Dokument, um es groß zu sehen. Persönliche Daten sind geschwärzt.</p></div>
        <div class="dm-wall-grid">${C.map((c, i) => `<button type="button" class="dm-cert dm-c${i % 5}" data-cert="${i}">
          <span class="dm-cert-pin" aria-hidden="true"></span>
          <span class="dm-cert-frame"><img src="assets/nachweise/${c.id}-klein.webp" alt="${x(c.kind)}: ${x(c.title)}" loading="lazy" width="420" height="560"></span>
          <span class="dm-cert-label"><span class="dm-tag">${c.icon} ${x(c.kind)}</span><b>${x(c.title)}</b><small>${x(c.org)}</small></span></button>`).join('')}</div>
        <dialog class="dm-lightbox" id="dm-lightbox"><form method="dialog"><button class="dm-lb-close" aria-label="Schließen">×</button></form><figure><img alt="" id="dm-lb-img"><figcaption id="dm-lb-cap"></figcaption></figure><div class="dm-row"><button type="button" class="dm-btn dm-btn-quiet" id="dm-lb-prev">← Zurück</button><button type="button" class="dm-btn dm-btn-quiet" id="dm-lb-next">Weiter →</button></div></dialog>
      </section>
      ${musicCard()}
      <section class="dm-section dm-thanks"><div><h2>Diese Seite unterstützen ☕</h2><p>Alle Übungen auf dieser Seite bleiben kostenlos. Wenn sie dir geholfen haben, freue ich mich über einen Kaffee – ganz freiwillig, per PayPal.</p></div><a class="dm-btn dm-btn-sun" href="${T.donate}" target="_blank" rel="noopener noreferrer">☕ Unterstützen</a></section>`);
    const lb = $('#dm-lightbox'); let cur = 0;
    const show = i => { cur = (i + C.length) % C.length; const c = C[cur]; $('#dm-lb-img').src = `assets/nachweise/${c.id}.webp`; $('#dm-lb-img').alt = `${c.kind}: ${c.title}`; $('#dm-lb-cap').innerHTML = `<b>${x(c.title)}</b> · ${x(c.org)}<br><span>${x(c.desc)}</span>`; };
    $$('[data-cert]').forEach(b => b.onclick = () => { show(Number(b.dataset.cert)); lb.showModal ? lb.showModal() : lb.setAttribute('open', ''); });
    $('#dm-lb-prev').onclick = () => show(cur - 1); $('#dm-lb-next').onclick = () => show(cur + 1);
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  }
  /* Empfehlung: Musikkanal zum konzentrierten Lernen */
  const MUSIC_PICKS = [
    ['9HdVzoCe3r0', 'Peaceful Winter Solitude', 'Ruhiges Orchester · 1:31 Std.'],
    ['PzKUZsS9Xp8', 'Timeless Elegance', 'Klavier und Streicher · 2 Std.'],
    ['UWai9rpPr6U', 'Entspannte Handpan-Musik', 'Handpan · 1:24 Std.']
  ];
  const musicCard = () => `<section class="dm-section dm-music" aria-labelledby="music-h">
      <div class="dm-music-art" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div><p class="dm-path-meta">Tipp von Dennis</p><h2 id="music-h">Mit Musik fokussiert Deutsch lernen</h2>
      <p>Ruhige Musik ohne Gesang hilft vielen beim Konzentrieren – beim Vokabellernen, Schreiben oder Wiederholen. Diese Stücke habe ich selbst gemacht, alle sind rein instrumental:</p>
      <ul class="dm-music-list">${MUSIC_PICKS.map(([id, t, d]) => `<li><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer"><b>▶ ${x(t)}</b><small>${x(d)} · ohne Gesang</small></a></li>`).join('')}</ul>
      <ul class="dm-music-list" data-music-feed="3"></ul>
      <p class="dm-music-more"><a class="dm-btn" href="#musik">Alle Musikstücke ansehen</a></p></div></section>`;
  /* Hintergrundmusik vom zweiten Musikkanal – nur instrumentale Stücke mit deutschem Titel (music-feed.json, täglich aktualisiert) */
  let musicPromise;
  const loadMusic = () => musicPromise ||= fetch('music-feed.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(d => (d.videos || []).filter(v => v.instrumental && v.de && /^[\w-]{11}$/.test(v.id))).catch(() => []);
  const fmtLen = l => { if (!l) return ''; const p = l.split(':').map(Number); const sec = p.reduce((a, n) => a * 60 + n, 0); return sec >= 3600 ? `${Math.floor(sec / 3600)}:${String(Math.floor(sec % 3600 / 60)).padStart(2, '0')} Std.` : `${Math.round(sec / 60)} Min.`; };
  const musicItem = v => `<li><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" lang="de"><b>▶ ${x(v.de)}</b><small>${v.len ? fmtLen(v.len) + ' · ' : ''}ohne Gesang</small></a></li>`;
  function fillMusic(root = document) {
    const boxes = $$('[data-music-feed]', root); if (!boxes.length) return;
    loadMusic().then(list => boxes.forEach(ul => { const n = +ul.dataset.musicFeed || list.length; ul.innerHTML = list.slice(0, n).map(musicItem).join(''); ul.hidden = !list.length; }));
  }
  function musicPage() {
    page(`${crumbs([['Musik zum Lernen']])}
      <div class="dm-head"><h1>Musik zum Lernen</h1><p class="dm-lead">Ruhige Musik ohne Gesang hilft vielen beim Konzentrieren – beim Vokabellernen, Schreiben oder Wiederholen. Alle Stücke hat Dennis selbst gemacht. Sie öffnen sich auf YouTube.</p></div>
      <section class="dm-section dm-music dm-music-page">
        <div class="dm-music-art" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div><h2>Entspannt und fokussiert</h2>
        <ul class="dm-music-list">${MUSIC_PICKS.map(([id, t, d]) => `<li><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer"><b>▶ ${x(t)}</b><small>${x(d)} · ohne Gesang</small></a></li>`).join('')}</ul>
        <h2>Slawische Klänge – Gusli, Hirtenflöte und Natur</h2>
        <p>Lange Stücke als ruhiger Hintergrund. Neue Stücke ohne Gesang erscheinen hier automatisch, mit deutschem Titel.</p>
        <ul class="dm-music-list" data-music-feed="0"><li><small>Wird geladen …</small></li></ul></div>
      </section>`);
    fillMusic(mainEl);
  }
  /* Impressum and Datenschutz are real pages now (/impressum/, /datenschutz/ – text in tools/legal/, built by tools/make-seo-pages.py).
     Old links like /#impressum still work: they forward to the page. */
  const legalForward = (path, name) => () => {
    page(`<div class="dm-head"><h1>${name}</h1><p class="dm-lead"><a href="${path}">Weiter zu „${name}“</a></p></div>`);
    location.replace(path);
  };

  /* ---------- Hilfe-Texte an die neue Navigation anpassen (Deutsch, Englisch) ---------- */
  try {
    const de = siteHelpText.de.answers, en = siteHelpText.en.answers;
    siteHelpText.de.titles[1] = 'Navigation'; siteHelpText.de.titles[5] = 'Audio & Vorlesen'; siteHelpText.en.titles[1] = 'Navigation'; siteHelpText.en.titles[5] = 'Audio & read aloud';
    de[0] = 'Du lernst ohne Anmeldung. Unter „Mein Lernweg“ findest du Wege für Anfänger, für mehr Sprechen, für besseres Schreiben, für den DTZ und für B2 Beruf. Der „Wegweiser“ hilft dir beim Auswählen.';
    de[1] = 'Oben findest du das Menü: Musik hören, Lernen, Üben, Spielen, Prüfung, Lesen, Videos, Materialien und Shop. Im Shop findest du PDF-Dateien und gedruckte Bücher. Auf dem Handy öffnest du es mit „Menü ☰“. Mit 🌐 wählst du deine Sprache. Jede Lektion hat sieben Lernschritte mit „Weiter“ und „Zurück“.';
    de[5] = 'Starte ein Hörbeispiel mit der Wiedergabetaste. Die Texte unter „Hören“ sind mit KI-Stimmen aufgenommen. Andere Texte liest zum Teil die Stimme deines Geräts. Wenn nichts zu hören ist, prüfe die Lautstärke deines Geräts.';
    de[8] = 'Unter „Videos“ siehst du alle Videos von Dennis. Neue Videos erscheinen automatisch. Wenn der Player nicht funktioniert, öffne das Video direkt auf YouTube.';
    en[0] = 'No account is needed. “Mein Lernweg” offers paths for beginners, for speaking more, for better writing, for the DTZ and for B2 at work. The “Wegweiser” helps you choose.';
    en[1] = 'Use the menu at the top: Musik hören, Lernen, Üben, Spielen, Prüfung, Lesen, Videos, Materialien and Shop. The shop has PDF files and printed books. On phones, open it with “Menü ☰”. Choose your language with 🌐. Each lesson has seven steps with “Weiter” and “Zurück”.';
    en[5] = 'Press play to start an audio example. The texts under “Hören” are recorded with AI voices. Some other texts are read by your device voice. If you hear nothing, check your device volume.';
    en[8] = 'All of Dennis’ videos are under “Videos”. New videos appear automatically. If the player does not work, open the video directly on YouTube.';
  } catch { /* Hilfe nicht geladen */ }

  /* ---------- Materialien zum Herunterladen ---------- */
  function materials(cat, lvl) {
    const C = DM.materialCats, all = DM.materials || [];
    if (!C[cat]) cat = 'alle';
    if (!LEVELS.includes(lvl) && lvl !== 'C1') lvl = 'alle';
    const size = kb => kb >= 1024 ? (kb / 1024).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' MB' : kb + ' KB';
    page(`${crumbs([['Materialien']])}
      <div class="dm-head"><h1>Materialien</h1><p class="dm-lead">Arbeitsblätter, Wortlisten und ganze Unterrichtsstunden als PDF – zum Ausdrucken und Üben, kostenlos.</p></div>
      <div class="dm-filter dm-mat-filter">
        <nav class="dm-tabs dm-tabs-small" aria-label="Thema">${[['alle', 'Alle']].concat(Object.entries(C)).map(([k, t]) => `<a href="#material/${k}/${lvl}" ${k === cat ? 'aria-current="page"' : ''}><b>${t}</b><small>${k === 'alle' ? all.length : all.filter(m => m.cat === k).length}</small></a>`).join('')}</nav>
      </div>
      <div class="dm-filter">
        <nav class="dm-tabs dm-tabs-small" aria-label="Niveau">${['alle', 'A1', 'A2', 'B1', 'B2', ...(lvl === 'C1' ? ['C1'] : [])].map(k => `<a href="#material/${cat}/${k}" ${k === lvl ? 'aria-current="page"' : ''}><b>${k === 'alle' ? 'Alle Niveaus' : k}</b></a>`).join('')}</nav>
        <label class="dm-search"><span class="dm-sr">Material suchen</span><input type="search" id="dm-mq" placeholder="Suchen, z. B. Dativ, Uhrzeit, Brief …"></label>
      </div>
      <p id="dm-mcount" class="dm-small" role="status"></p>
      <div id="dm-mlist"></div>
      <section class="dm-section dm-card dm-mat-lid"><div><h2>Leben in Deutschland</h2><p>18 illustrierte Merkblätter zum Orientierungskurs – von Politik und Wahlen über Rechtsstaat und Sozialstaat bis zu Geschichte und Europa – findest du im Bereich „Deutschland verstehen“.</p></div><a class="dm-btn dm-btn-quiet" href="#orientierungskurs">Zu den Merkblättern</a></section>
      <p class="dm-small">Alle Materialien sind von Dennis für seinen Unterricht erstellt. Du darfst sie zum Lernen und im Unterricht nutzen. Bitte veröffentliche sie nicht unter deinem Namen.</p>`);
    const norm = t => t.toLocaleLowerCase('de').normalize('NFD').replace(/\p{M}/gu, '').replace(/ß/g, 'ss');
    const open = new Set(), PER = 8;
    const draw = () => {
      const q = norm($('#dm-mq').value.trim());
      const list = all.filter(m => (cat === 'alle' || m.cat === cat) && (lvl === 'alle' || m.level.includes(lvl)) && (!q || norm(`${m.title} ${m.desc} ${(m.topics || []).join(' ')} ${C[m.cat]}`).includes(q)));
      $('#dm-mcount').textContent = `${list.length} ${list.length === 1 ? 'Material' : 'Materialien'}`;
      const groups = cat === 'alle' ? Object.keys(C) : [cat];
      $('#dm-mlist').innerHTML = groups.map(g => {
        const found = list.filter(m => m.cat === g); if (!found.length) return '';
        const items = q || open.has(g) ? found : found.slice(0, PER);
        return `<section class="dm-mat-group">${cat === 'alle' ? `<h2>${C[g]}</h2>` : ''}<ul class="dm-mat-list">${items.map(m => `<li><a class="dm-mat" href="${m.file}" download target="_blank" rel="noopener"><span class="dm-mat-icon" aria-hidden="true">PDF</span><span class="dm-mat-text"><b>${x(m.title)}</b><span>${x(m.desc)}</span>${m.topics ? `<ul class="dm-mat-topics">${m.topics.map(t => `<li>${x(t)}</li>`).join('')}</ul>` : ''}<small>${m.level} · ${m.pages} ${m.pages === 1 ? 'Seite' : 'Seiten'} · ${size(m.kb)}${m.loes ? ' · <span class="dm-mat-loes">✓ mit Lösungen</span>' : ''}</small></span><span class="dm-mat-dl">Herunterladen</span></a></li>`).join('')}</ul>${items.length < found.length ? `<p class="dm-center"><button type="button" class="dm-btn dm-btn-quiet" data-more="${g}">Alle ${found.length} anzeigen</button></p>` : ''}</section>`;
      }).join('') || '<p class="dm-empty">Nichts gefunden. Versuche ein anderes Wort oder wähle „Alle“.</p>';
      $$('[data-more]', $('#dm-mlist')).forEach(b => b.onclick = () => { open.add(b.dataset.more); draw(); });
    };
    $('#dm-mq').oninput = draw; draw();
  }
  function materialLinks(cat, heading, keep = () => true) {
    const items = (DM.materials || []).filter(m => m.cat === cat && keep(m)).slice(0, 6);
    if (!items.length) return '';
    return `<section class="dm-section"><div class="dm-section-head"><h2>${heading}</h2><a href="#material/${cat}">Alle ansehen</a></div><ul class="dm-mat-list dm-mat-compact">${items.map(m => `<li><a class="dm-mat" href="${m.file}" download target="_blank" rel="noopener"><span class="dm-mat-icon" aria-hidden="true">PDF</span><span class="dm-mat-text"><b>${x(m.title)}</b><small>${m.level} · ${m.pages} ${m.pages === 1 ? 'Seite' : 'Seiten'}${m.loes ? ' · ✓ mit Lösungen' : ''}</small></span></a></li>`).join('')}</ul></section>`;
  }

  /* Download-Links zu Dateien, die (noch) nicht auf dem Server liegen, ausblenden */
  const fileOk = new Map();
  // only links that scroll into view are checked, max. 4 HEAD requests at a time, results cached per session
  const headQ = []; let headBusy = 0;
  const headNext = () => {
    while (headBusy < 4 && headQ.length) {
      const [href, done] = headQ.shift(); headBusy++;
      fetch(href, { method: 'HEAD' }).then(r => r.ok).catch(() => true).then(ok => { headBusy--; try { sessionStorage.setItem('dm-fok:' + href, ok ? '1' : '0'); } catch {} done(ok); headNext(); });
    }
  };
  const checkFile = href => {
    if (!fileOk.has(href)) {
      let c = null; try { c = sessionStorage.getItem('dm-fok:' + href); } catch {}
      fileOk.set(href, c !== null ? Promise.resolve(c === '1') : new Promise(res => { headQ.push([href, res]); headNext(); }));
    }
    return fileOk.get(href);
  };
  function hideMissingDownloads() {
    const hide = a => { a.hidden = true; a.setAttribute('aria-hidden', 'true'); };
    const io = window.IntersectionObserver ? new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const a = e.target; checkFile(a.getAttribute('href')).then(ok => { if (!ok) hide(a); });
    }), { rootMargin: '300px' }) : null;
    $$('main a[href^="material/"], main a[href^="./material/"]').forEach(a => {
      if (io) io.observe(a); else checkFile(a.getAttribute('href')).then(ok => { if (!ok) hide(a); });
    });
  }


  /* ---------- Shop (#lernpakete): PDF files (Digistore24, by e-mail) and printed books (Amazon, by post) ----------
     One label for both kinds everywhere (cards, buy box, result screens): icon + words + colour, never colour alone. */
  const KIND = {
    pdf: ['PDF-Datei', 'per E-Mail', '<path d="M10 3h20l10 10v32H10z" fill="#fff" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M30 3v10h10" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><rect x="5" y="20" width="34" height="16" rx="3" fill="currentColor"/><path d="M11 32v-8h3a2.5 2.5 0 0 1 0 5h-3M19.5 24v8h1.8a4 4 0 0 0 0-8zM29 32v-8h5M29 28h4" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'],
    book: ['Gedrucktes Buch', 'mit der Post', '<path d="M8 8a5 5 0 0 1 5-5h27v32H13a5 5 0 0 0-5 5z" fill="currentColor"/><path d="M8 40a5 5 0 0 1 5-5h27v10H13a5 5 0 0 1-5-5z" fill="#fff" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M17 12h15M17 19h15" stroke="#fff" stroke-width="3" stroke-linecap="round"/>']
  };
  const kindIcon = k => `<svg class="dm-kind-i" viewBox="0 0 48 48" width="24" height="24" aria-hidden="true" focusable="false">${KIND[k][2]}</svg>`;
  DM.kindBadge = k => `<span class="dm-kind dm-k-${k}">${kindIcon(k)}<b class="dm-kind-t">${KIND[k][0]} ${KIND[k][1].replace(/ /g, '&nbsp;')}</b></span>`; // one text = one translation line (word order!)

  const AZ_REL = 'target="_blank" rel="sponsored nofollow noopener"';
  const az = u => x(DM.amazonUrl ? DM.amazonUrl(u) : u);      // adds the partner tag (affiliate.js)
  const azStar = () => (DM.amazonTag ? '*' : '');             // asterisk marks paid links only once a tag is set
  const BOOK_LANG = { uk: ['Українська', 'Ukrainisch'], ru: ['Русский', 'Russisch'], ar: ['العربية', 'Arabisch'], fa: ['فارسی', 'Persisch'], tr: ['Türkçe', 'Türkisch'], en: ['English', 'Englisch'], es: ['Español', 'Spanisch'], it: ['Italiano', 'Italienisch'], de: ['Deutsch', ''] };
  // the same book in several languages = one card: DM.books ids <book>-<language> (new editions join by themselves)
  function bookCards() {
    const groups = new Map(), lang = hi() ? hi().get() : 'de';
    (DM.books || []).filter(b => b.amazon).forEach(b => {
      const m = /^(.+)-(uk|ru|ar|fa|tr|en|es|it|de)$/.exec(b.id), g = m ? m[1] : b.id;
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push({ b, l: m ? m[2] : '' });
    });
    const ed = e => 'Deutsch' + (BOOK_LANG[e.l][1] ? '–' + BOOK_LANG[e.l][1] : '');
    return [...groups.values()].map(list => {
      const mine = list.find(e => e.l && e.l === lang), all = mine ? [mine, ...list.filter(e => e !== mine)] : list, { b, l } = all[0];
      const multi = !!l, num = all.map(e => e.b.pages), lo = Math.min(...num), hi2 = Math.max(...num), prices = new Set(all.map(e => e.b.price));
      const pages = mine || lo === hi2 ? b.pages : `${lo}–${hi2}`;
      const title = multi ? b.title.replace(/ \(Deutsch – [^)]+\)$/, '').replace(/ – Deutsch[–-]\S+$/, '').replace(/ – \S+$/, '') : b.title;
      const cover = `<img src="${b.img}" alt="" width="560" height="792" loading="lazy">`;
      const buy = multi
        ? `<p class="dm-shop-lab"><b><span>Buch bei Amazon kaufen${azStar()}</span></b><span>Wähle deine Sprache:</span></p>
          <div class="dm-shop-langs" data-no-i18n>${all.map(e => `<a class="dm-btn dm-btn-book${e === mine ? '' : ' dm-btn-line'}" href="${az(e.b.amazon)}" ${AZ_REL} aria-label="${BOOK_LANG[e.l][0]}${azStar()} – Buch bei Amazon kaufen: ${ed(e)} (Werbelink)"><bdi lang="${e.l}">${BOOK_LANG[e.l][0]}${azStar()}</bdi>${prices.size > 1 ? ` · ${x(e.b.price)}` : ''}</a>`).join('')}</div>`
        : `<a class="dm-btn dm-btn-book" href="${az(b.amazon)}" ${AZ_REL}><span>Buch bei Amazon kaufen${azStar()}</span></a>`;
      return `<article class="dm-card dm-pkg dm-pkg-row dm-k-book">
        ${multi && !mine ? `<div class="dm-shop-cover">${cover}</div>` : `<a class="dm-shop-cover" href="${az(b.amazon)}" ${AZ_REL} tabindex="-1" aria-hidden="true">${cover}</a>`}
        <div class="dm-pkg-body"><p class="dm-shop-kind">${DM.kindBadge('book')}</p>
          <h3 class="dm-shop-t">${x(title)}</h3><p class="dm-pkg-meta">${x(b.level)} · ${pages} Seiten</p>
          <div class="dm-pkg-buy">${prices.size > 1 ? '' : `<span class="dm-pkg-price">${x(b.price)}</span>`}${buy}</div>
          <details class="dm-shop-more"><summary><span>Mehr Infos</span></summary><p class="dm-small">${multi ? `<b>Ausgabe ${ed(all[0])}:</b> ` : ''}${x(b.desc)}</p></details></div></article>`;
    }).join('');
  }
  function booksBlock() {
    const cards = bookCards(); if (!cards) return '';
    const tips = DM.bookTips || [], cats = [...new Set(tips.map(t => t.cat))];
    const tipsHtml = tips.length ? `<details class="dm-shop-tips"><summary><span>Bücher von anderen Verlagen (${tips.length})</span></summary>${cats.map(c => `<h3 class="dm-shop-h">${x(c)}</h3>
      <div class="dm-books-grid">${tips.filter(t => t.cat === c).map(t => `<article class="dm-card dm-k-book"><p class="dm-shop-kind">${DM.kindBadge('book')}</p><h4 class="dm-shop-t">${x(t.title)}</h4><p class="dm-pkg-meta">${x(t.publisher)}</p><p class="dm-small">${x(t.why)}</p>
        <a class="dm-btn dm-btn-book" href="${az(t.amazon)}" ${AZ_REL}><span>Buch bei Amazon kaufen${azStar()}</span></a></article>`).join('')}</div>`).join('')}</details>` : '';
    return `<section class="dm-shop-sec" id="buecher" aria-labelledby="books-h">
      <h2 id="books-h">Gedruckte Bücher</h2>
      <div class="dm-pkg-grid" id="dm-shop-books">${cards}</div>
      ${tipsHtml}
      ${DM.amazonNote ? `<p class="dm-small">${x(DM.amazonNote)} Bei meinen eigenen Büchern verdiene ich außerdem am Verkauf (Tantieme von Amazon).</p>` : ''}</section>`;
  }
  // a new language in the 🌐 menu puts the matching edition of each book first (event from home-i18n.js)
  document.addEventListener('dm:lang', () => { const g = document.getElementById('dm-shop-books'); if (g) g.innerHTML = bookCards(); });

  // keyboard and screen reader go on at the headline of the part, not at the top of the page (app.js puts the focus on <main> after every new address)
  function shopFocus(id) {
    const el = document.getElementById(id), h = el && (/^H\d$/.test(el.tagName) ? el : el.querySelector('h2'));
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  // translations arrive a moment later and push the page down: aim again, unless the visitor scrolls or taps
  function shopJump(id) {
    let off = false; const at = location.hash, stop = () => { off = true; };
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(t => window.addEventListener(t, stop, { passive: true, once: true, capture: true }));
    shopFocus(id);
    [0, 350, 1000].forEach(ms => setTimeout(() => { if (!off && location.hash === at) document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' }); }, ms));
  }
  function packages(jump) {
    const P = DM.packages || [];
    const card = k => `<article class="dm-card dm-pkg dm-pkg-row dm-k-pdf" id="paket-${k.id}">
      ${k.img ? `<a class="dm-pkg-thumb" href="/lernpakete/${k.id}/" tabindex="-1" aria-hidden="true"><img src="${k.img}" alt="" loading="lazy" width="800" height="800"></a>` : ''}
      <div class="dm-pkg-body"><p class="dm-shop-kind">${DM.kindBadge('pdf')}</p>
        <h4 class="dm-shop-t"><a href="/lernpakete/${k.id}/">${x(k.title)}</a></h4>
        <p class="dm-pkg-meta">${x(k.level)} · ${k.pages} Seiten</p>
        <div class="dm-pkg-buy">
          ${k.buy && k.price ? `<span class="dm-pkg-price">${x(k.price)}</span>${k.save ? `<small class="dm-pkg-save">${x(k.save.replace(/ gegenüber.*$/, ''))}</small>` : ''}` : '<span class="dm-pkg-lock">🔒 Bald erhältlich</span>'}
          <a class="dm-btn" href="/lernpakete/${k.id}/" aria-label="${k.buy ? 'Infos und kaufen' : 'Details ansehen'}: ${x(k.title)}"><span>${k.buy ? 'Infos und kaufen' : 'Details ansehen'}</span></a>
          ${k.preview ? `<a class="dm-pkg-probe" href="${x(k.preview)}" target="_blank" rel="noopener"><span>Leseprobe (PDF)</span></a>` : ''}
        </div>
      </div></article>`;
    const way = (k, yes, no, shop, cta, id) => `<div class="dm-way dm-k-${k}">${kindIcon(k)}<h2>${KIND[k][0]}</h2>
        <ul>${yes.map(t => `<li><i class="dm-way-y" aria-hidden="true">✓</i><span>${t}</span></li>`).join('')}<li><i class="dm-way-n" aria-hidden="true">✕</i><span>${no}</span></li></ul>
        <p class="dm-small dm-way-shop">${shop}</p><a class="dm-way-go" href="#lernpakete/${id}"><span>${cta}&nbsp;↓</span></a></div>`;
    page(`${crumbs([['Shop']])}
      <div class="dm-head"><h1>PDF oder Buch?</h1></div>
      <div class="dm-ways">${way('pdf', ['für Handy und Computer', 'sofort per E-Mail'], 'kein Paket mit der Post', 'Kauf bei Digistore24', 'Zu den PDFs', 'pdf')}${way('book', ['aus Papier', 'kommt mit der Post'], 'keine PDF-Datei', 'Kauf bei Amazon', 'Zu den Büchern', 'buecher')}</div>
      <p class="dm-small dm-ways-free">Beides kostet Geld. Die Übungen auf der Website sind kostenlos.</p>
      <section class="dm-shop-sec" id="pdf" aria-labelledby="pdf-h"><div class="dm-shop-top"><h2 id="pdf-h">PDF-Dateien</h2><a href="#lernpakete/pdf" data-jump="pk-lehrende"><span>Für Lehrkräfte ↓</span></a></div>
        <h3 class="dm-shop-h" id="pk-lernende">Für Lernende</h3><div class="dm-pkg-grid">${P.filter(k => k.group !== 'lehrende').map(card).join('')}</div>
        <h3 class="dm-shop-h" id="pk-lehrende">Für Lehrkräfte</h3><div class="dm-pkg-grid">${P.filter(k => k.group === 'lehrende').map(card).join('')}</div>
        <section class="dm-card dm-pkg-info"><h3>So kaufst du ein PDF</h3>
          <ol><li>Wähle ein PDF.</li><li>Bezahle bei Digistore24.</li><li>Du bekommst eine E-Mail mit dem Link. Dann lädst du die Datei herunter.</li></ol>
          <p class="dm-small">Selbstlernmaterial und Unterrichtsmaterial ohne individuelle Betreuung oder Korrektur. Unabhängiges Lernangebot – kein Angebot von g.a.s.t., telc oder BAMF, keine offiziellen Prüfungsaufgaben. Fragen? <a href="mailto:${T.email}">${T.email}</a></p></section></section>
      ${booksBlock()}`, 'dm-shop');
    $$('[data-jump]', mainEl).forEach(a => a.onclick = e => { e.preventDefault(); shopFocus(a.dataset.jump); document.getElementById(a.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    // a second tap on the same way: the address does not change, so the router would not run
    $$('.dm-way-go', mainEl).forEach(a => a.onclick = e => { if (a.getAttribute('href') === location.hash) { e.preventDefault(); shopJump(a.hash.split('/')[1]); } });
    // "Zurück" to this address restores the old scroll position (scrollKeep): then no jump
    if (jump) setTimeout(() => { if (scrollKeep.restored) shopFocus(jump); else shopJump(jump); }, 60);
  }

  /* Result screens (simulation.js, lid-trainer.js): one calm box with the paid Lernpaket for the weakest part.
     Table: exam base id -> { min: show only if the weakest part is below this % , <skill key>: package id from DM.packages }.
     A part without a package (e.g. DTZ Hören/Lesen) shows nothing. */
  const PKG_FOR_WEAK = {
    dtz: { min: 75, s: 'dtz-schreiben-20-briefe', m: 'dtz-sprechen-schreiben-8' },
    'dtb-b2': { min: 60, schreiben: 'b2-beruf-redemittel', sprechen: 'b2-beruf-redemittel' },
    lid: { min: 17 / 33 * 100, lid: 'lid-lernheft', say: 'Für die Einbürgerung brauchst du 17 richtige Antworten.' }
  };
  /* LiD booklet: its 10 state questions are for NRW only – say so when the learner chose another Bundesland */
  const lidPkgNote = id => {
    const land = id === 'lid-lernheft' && ((DM.store && DM.store.lid) || {}).land;
    return land && land !== 'nw' ? `<p class="dm-small dm-pkg-land"><b>Die 10 Landesfragen im Heft sind nur für Nordrhein-Westfalen (NRW).</b> <a href="#lid">Die Fragen für dein Bundesland übst du kostenlos im LiD-Trainer.</a></p>` : '';
  };
  DM.weakPkgHTML = (exam, sk) => {
    const map = PKG_FOR_WEAK[exam], parts = Object.entries(sk || {}).filter(([, v]) => v && v.max);
    if (!map || !parts.length) return '';
    const pc = v => v.got / v.max * 100;
    const [key, v] = parts.reduce((a, b) => pc(b[1]) < pc(a[1]) ? b : a);
    const k = map[key] && (DM.packages || []).find(p => p.id === map[key]);
    if (!k || !k.buy || pc(v) >= map.min) return '';
    const lead = map.say || (parts.length > 1 ? `${x(v.label)} ist dein schwächster Teil.` : `Mehr Übung für ${x(v.label)}:`);
    return `<aside class="dm-card dm-weakpkg" aria-label="Passende PDF-Datei"><p class="dm-weakpkg-k">${DM.kindBadge('pdf')}${k.price ? `<span>· ${x(k.price)}</span>` : ''}</p>
      <p>${lead}${map.say || parts.length > 1 ? ' Mehr Übung:' : ''}</p><a class="dm-weakpkg-a" href="/lernpakete/${x(k.id)}/">${x(k.title)} →</a>${lidPkgNote(k.id)}</aside>`;
  };

  function packagePage(id) {
    const P = DM.packages || [], k = P.find(q => q.id === id);
    if (id === 'buecher' || id === 'pdf') return packages(id);
    if (!k) return packages();
    const days = (DM.shop && DM.shop.refundDays) || 14, teach = k.group === 'lehrende';
    const buyBox = k.buy
      ? `<p class="dm-shop-kind">${DM.kindBadge('pdf')}</p><p class="dm-pkg-bigprice">${x(k.price || '')}<small>Endpreis inkl. MwSt. · einmalige Zahlung</small></p>${k.save ? `<p class="dm-pkg-save">💶 ${x(k.save)}</p>` : ''}
         <a class="dm-btn dm-btn-big dm-btn-two" href="${x(k.buy)}" target="_blank" rel="noopener"><span>Jetzt kaufen</span><small>PDF bei Digistore24</small></a>${lidPkgNote(k.id)}
         <p class="dm-shop-mail">Du bekommst den Link per E-Mail. Es kommt kein Paket mit der Post.</p>
         <p class="dm-small">Sichere Bezahlung über Digistore24 (PayPal, Kreditkarte, SEPA-Lastschrift u. a.).</p>`
      : `<p class="dm-shop-kind">${DM.kindBadge('pdf')}</p><p><span class="dm-pkg-lock">🔒 Bald erhältlich</span></p>${k.price ? `<p class="dm-pkg-bigprice">${x(k.price)}<small>Endpreis inkl. MwSt. · einmalige Zahlung · Kauf in Kürze möglich</small></p>` : ''}
         ${k.order ? `<p>Digistore24 prüft diese PDF-Datei noch. Danach kannst du sie hier kaufen.</p>
         <p><a class="dm-btn dm-btn-quiet dm-btn-two" href="${x(k.order)}" target="_blank" rel="nofollow noopener"><span>Kaufen</span><small>bald bei Digistore24</small></a></p>` : ''}
         <a class="dm-btn" href="mailto:${T.email}?subject=${encodeURIComponent('Lernpaket: ' + k.title)}&body=${encodeURIComponent('Hallo Dennis,\nbitte gib mir Bescheid, wenn dieses Lernpaket erhältlich ist.\n')}">Benachrichtigen, wenn verfügbar</a>`;
    page(`${crumbs([['Shop', '#lernpakete'], [k.title]])}
      <div class="dm-pkg-detail">
        <div class="dm-pkg-media">${k.img ? `<img src="${k.img}" alt="Vorschau: ${x(k.title)}" width="800" height="800">` : ''}
          ${k.preview ? `<a class="dm-btn dm-btn-quiet" href="${x(k.preview)}" target="_blank" rel="noopener"><span>Leseprobe (PDF)</span></a>` : ''}</div>
        <div class="dm-pkg-main">
          <p class="dm-pkg-meta">${teach ? 'PDF-Datei für Lehrkräfte' : 'PDF-Datei'} · ${x(k.level)}${teach ? '' : ' · ' + x(k.target)}</p>
          <h1>${x(k.title)}</h1>
          <section class="dm-card dm-pkg-buybox">${buyBox}</section>
          <p class="dm-lead">${x(k.desc)}</p>
          <h2>Das ist drin</h2>
          <ul class="dm-pkg-list">${k.contents.map(c => `<li>${x(c)}</li>`).join('')}</ul>
          ${k.note ? `<p class="dm-small dm-pkg-note">${x(k.note)}</p>` : ''}
          <h2>So bekommst du die PDF-Datei</h2>
          <ul class="dm-pkg-facts">
            <li><b>Format:</b> PDF${k.pages ? ` mit ${k.pages} Seiten` : ''} (A4), zum Lesen am Bildschirm und zum Ausdrucken.</li>
            <li><b>Lieferung:</b> Sofort nach dem Kauf erscheint der Download auf der Bestätigungsseite, und du bekommst den Link per E-Mail. Es wird nichts verschickt.</li>
            <li><b>Geld zurück:</b> Du hast ${days} Tage Geld-zurück-Garantie. Schreib einfach an Digistore24 oder an mich – du bekommst den vollen Preis zurück.</li>
            <li><b>Nutzung:</b> ${teach ? 'Sie dürfen die Kopiervorlagen für Ihren eigenen Unterricht (eine Lehrkraft) beliebig oft kopieren und digital an Ihre Kursteilnehmenden weitergeben. Weiterverkauf, Veröffentlichung im Internet oder Weitergabe an andere Lehrkräfte sind nicht erlaubt.' : 'Für deinen persönlichen Gebrauch. Bitte nicht weitergeben oder im Internet veröffentlichen.'}</li>
          </ul>
          <p class="dm-small">Verkäufer und Vertragspartner ist die Digistore24 GmbH (St.-Godehard-Straße 32, 31139 Hildesheim). Es gelten deren <a href="https://www.digistore24.com/page/terms/1/de" target="_blank" rel="noopener noreferrer">AGB</a> und <a href="https://www.digistore24.com/page/privacy/1/de" target="_blank" rel="noopener noreferrer">Datenschutzerklärung</a>. Inhalt und Support: Dzianis Prudnikau, siehe <a href="/impressum/">Impressum</a>. ${k.id === 'lid-lernheft' ? 'Die Fragen stammen aus dem öffentlichen Fragenkatalog zum Test „Leben in Deutschland“. Unabhängiges Lernmaterial, keine Verbindung zum BAMF.' : 'Unabhängiges Lernmaterial: keine Verbindung zu g.a.s.t., telc oder BAMF, keine offiziellen Prüfungsaufgaben.'}</p>
          <p class="dm-row"><a href="#lernpakete">← Alle PDFs und Bücher</a> <button type="button" class="dm-btn dm-btn-quiet" id="dm-share" data-url="https://deutsch-mit-dennis.de/lernpakete/${k.id}/" data-title="${x(k.title)}">🔗 Link teilen</button></p>
        </div>
      </div>`);
    document.title = k.title + ' – Deutsch mit Dennis';
    bindShare();
  }
  function bindShare() {
    const b = $('#dm-share'); if (!b) return;
    b.onclick = async () => {
      const url = b.dataset.url, title = b.dataset.title;
      try { if (navigator.share) { await navigator.share({ title, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(url); b.textContent = '✓ Link kopiert'; } catch { prompt('Link kopieren:', url); }
    };
  }

  /* ---------- Feedback & Wünsche (ersetzt die Pinnwand) ---------- */
  /* ---------- Pinnwand: Lob, Wünsche, Kritik, Fragen ---------- */
  const PIN_TYPES = { lob: ['⭐', 'Das gefällt mir'], wunsch: ['💡', 'Mein Wunsch'], kritik: ['🛠️', 'Das kann besser werden'], frage: ['❓', 'Meine Frage'], dennis: ['📌', 'Von Dennis'] };
  let pinCache = null;
  function feedback(filter) {
    const f = PIN_TYPES[filter] ? filter : 'alle';
    page(`${crumbs([['Deine Meinung']])}
      <div class="dm-head"><h1>Deine Meinung</h1><p class="dm-lead">Was gefällt dir? Was wünschst du dir? Was nervt? Was möchtest du wissen? Schreib einen Zettel – Dennis liest jeden und hängt ihn hier an die Wand.</p></div>
      <nav class="dm-pin-filter" aria-label="Zettel filtern">${['alle', 'lob', 'wunsch', 'kritik', 'frage'].map(k => `<a href="#pinnwand${k === 'alle' ? '' : '/' + k}" ${k === f ? 'aria-current="page"' : ''}>${k === 'alle' ? '🗂️ Alle' : PIN_TYPES[k][0] + ' ' + PIN_TYPES[k][1]}</a>`).join('')}</nav>
      <div class="dm-pin-layout">
        <section class="dm-cork" aria-label="Zettel von Lernenden"><div class="dm-cork-grid" id="dm-cork" aria-busy="true"><p class="dm-hint">Zettel werden geladen …</p></div></section>
        <form class="dm-card dm-pin-form" id="dm-pin-form" novalidate>
          <h2>📌 Zettel schreiben</h2>
          <fieldset><legend>Was möchtest du anpinnen?</legend><div class="dm-pin-kinds">${['lob', 'wunsch', 'kritik', 'frage'].map((k, i) => `<label class="dm-pin-kind dm-pk-${k}"><input type="radio" name="type" value="${k}" ${i === 0 ? 'checked' : ''}><span>${PIN_TYPES[k][0]}</span>${PIN_TYPES[k][1]}</label>`).join('')}</div></fieldset>
          <label for="dm-pin-text">Dein Zettel</label>
          <textarea id="dm-pin-text" name="text" rows="5" maxlength="600" required placeholder="Zum Beispiel: Die Lieder helfen mir beim Lernen. / Ich wünsche mir mehr Übungen zu …"></textarea>
          <span class="dm-pin-count" id="dm-pin-count">0 / 600</span>
          <label for="dm-pin-name">Dein Vorname <small>(freiwillig – sonst „anonym“)</small></label>
          <input id="dm-pin-name" name="name" maxlength="40" autocomplete="given-name">
          <label for="dm-pin-mail">Deine E-Mail <small>(freiwillig – nur wenn du eine Antwort möchtest, wird nicht veröffentlicht)</small></label>
          <input id="dm-pin-mail" name="email" type="email" maxlength="80" autocomplete="email">
          <label class="dm-pin-ok"><input type="checkbox" name="ok" id="dm-pin-ok"> Mein Zettel darf hier öffentlich erscheinen (mit Vorname oder anonym). Bitte keine privaten Daten wie Adresse oder Telefonnummer.</label>
          <input type="text" name="_honey" class="dm-pin-honey" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button class="dm-btn" type="submit">Zettel abschicken</button>
          <p class="dm-small" id="dm-pin-status" role="status"></p>
          <p class="dm-small">Dein Zettel geht per E-Mail an Dennis (über den Dienst FormSubmit) und erscheint erst nach Prüfung. Mehr in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p>
        </form>
      </div>
      <section class="dm-section dm-pin-other"><h2>Lieber direkt schreiben?</h2><div class="dm-row"><a class="dm-btn dm-btn-quiet" href="mailto:${T.email}?subject=${encodeURIComponent('Meine Meinung')}">✉️ E-Mail</a><a class="dm-btn dm-btn-quiet" href="${T.youtube}" target="_blank" rel="noopener noreferrer">▶ YouTube-Kommentar</a></div></section>`);
    const draw = notes => {
      const box = $('#dm-cork'); if (!box) return; box.removeAttribute('aria-busy');
      const list = notes.filter(n => f === 'alle' || n.type === f);
      box.innerHTML = list.length ? list.map((n, i) => `<article class="dm-note-pin dm-pin-${x(n.type)}" style="--tilt:${((i * 37) % 7) - 3}deg;--d:${i * 60}ms">
        <span class="dm-pin-head" aria-hidden="true"></span>
        <p class="dm-pin-type">${(PIN_TYPES[n.type] || PIN_TYPES.dennis)[0]} ${x((PIN_TYPES[n.type] || PIN_TYPES.dennis)[1])}</p>
        <p class="dm-pin-text">${x(n.text)}</p>
        ${n.answer ? `<p class="dm-pin-answer"><b>Dennis:</b> ${x(n.answer)}</p>` : ''}
        <p class="dm-pin-meta">– ${x(n.name || 'anonym')}${n.date ? ' · ' + fmtDate(n.date) : ''}</p></article>`).join('')
        : `<p class="dm-pin-empty">Noch keine Zettel in dieser Spalte. Schreib den ersten!</p>`;
    };
    (pinCache ? Promise.resolve(pinCache) : fetch('pinnwand.json?v=' + Date.now(), { cache: 'no-store' }).then(r => r.json()).then(j => (pinCache = j.notes || [])).catch(() => [])).then(draw);
    const form = $('#dm-pin-form'), ta = $('#dm-pin-text');
    ta.oninput = () => { $('#dm-pin-count').textContent = `${ta.value.length} / 600`; };
    form.onsubmit = async e => {
      e.preventDefault(); const st = $('#dm-pin-status'), fd = new FormData(form);
      if (fd.get('_honey')) return;
      if ((fd.get('text') || '').trim().length < 5) { st.textContent = 'Bitte schreib ein paar Worte auf deinen Zettel.'; ta.focus(); return; }
      const type = fd.get('type'), name = (fd.get('name') || '').trim() || 'anonym', ok = $('#dm-pin-ok').checked;
      const body = { _subject: `Deine Meinung: ${PIN_TYPES[type][1]} von ${name}`, _template: 'table', _captcha: 'false', Art: PIN_TYPES[type][1], Zettel: fd.get('text').trim(), Name: name, 'Darf veröffentlicht werden': ok ? 'ja' : 'nein' };
      if (fd.get('email')) body._replyto = body['E-Mail'] = fd.get('email');
      st.textContent = 'Wird gesendet …'; form.querySelector('button').disabled = true;
      try {
        const r = await fetch(`https://formsubmit.co/ajax/e030a6e811e14a42f5b87082aeb17628`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
        if (!r.ok) throw 0;
        form.reset(); $('#dm-pin-count').textContent = '0 / 600';
        st.innerHTML = '<b>Danke! Dein Zettel ist bei Dennis angekommen.</b> ' + (ok ? 'Nach kurzer Prüfung hängt er hier an der Wand.' : 'Er bleibt privat, weil du die Veröffentlichung nicht erlaubt hast.');
        celebrate(form.querySelector('button'));
      } catch {
        const mail = `mailto:${T.email}?subject=${encodeURIComponent(body._subject)}&body=${encodeURIComponent(body.Zettel + '\n\n– ' + name + (ok ? '\n(Darf öffentlich erscheinen.)' : ''))}`;
        st.innerHTML = `Das Senden hat gerade nicht geklappt. <a href="${mail}">Schick den Zettel per E-Mail</a> – er ist schon ausgefüllt.`;
      } finally { form.querySelector('button').disabled = false; }
    };
  }


  /* ---------- Prüfungsmodus: Zeit wie in der Prüfung, Wortzähler, Selbstaufnahme ---------- */
  const EXAM_TIMES = {
    'dtz-vorstellen': { min: 3, kind: 'sprechen', label: 'DTZ Sprechen Teil 1: ca. 3 Minuten pro Person' },
    'dtz-bild': { min: 3, kind: 'sprechen', label: 'DTZ Sprechen Teil 2: ca. 3 Minuten pro Person' },
    'dtz-sprechen': { min: 5, kind: 'sprechen', label: 'DTZ Sprechen Teil 3: ca. 5 Minuten zu zweit' },
    'dtz-schreiben': { min: 30, kind: 'schreiben', label: 'DTZ Schreiben: 30 Minuten für einen Brief' },
    'dtz-lesen': { min: 10, kind: 'lesen', label: 'Übungszeit für einen Lesetext: 10 Minuten' },
    'dtb-thema': { min: 5, kind: 'sprechen', label: 'DTB B2 Sprechen Teil 1 (1A–1C): ca. 4–5 Minuten pro Person' },
    'dtb-kollegen': { min: 3, kind: 'sprechen', label: 'DTB B2 Sprechen Teil 2: ca. 3 Minuten zu zweit' },
    'dtb-sprechen': { min: 5, kind: 'sprechen', label: 'DTB B2 Sprechen Teil 3: ca. 4–5 Minuten zu zweit' },
    'dtb-schreiben': { min: 30, kind: 'schreiben', label: 'DTB B2 Schreiben: Übungszeit 30 Minuten' },
    'dtb-lesen': { min: 10, kind: 'lesen', label: 'Übungszeit für einen Lesetext: 10 Minuten' }
  };
  const CHECK_WRITE = ['Habe ich alle Leitpunkte bearbeitet?', 'Passen Anrede und Gruß (Sie oder du)?', 'Habe ich Sätze verbunden (weil, deshalb, aber, dass)?', 'Steht das Verb an Position 2 bzw. am Ende im Nebensatz?', 'Nomen groß, Satzende mit Punkt, Text noch einmal gelesen?'];
  const CHECK_SPEAK = ['Habe ich die ganze Zeit gesprochen, ohne lange Pausen?', 'Habe ich Beispiele und Gründe genannt?', 'Habe ich auf meinen Partner reagiert und nachgefragt?', 'Habe ich laut und deutlich gesprochen?'];
  let examT = { id: null, left: 0, total: 0, run: null, rec: null, chunks: [], url: null, mit: null, text: '', live: '', t0: 0, secs: 0 };
  const examBox = document.createElement('section');
  examBox.className = 'dm-examtimer'; examBox.setAttribute('aria-label', 'Prüfungsmodus');
  const fmtT = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  function words() { const t = $('main textarea'); return t ? (t.value.trim().match(/\S+/g) || []).length : 0; }
  function drawExamBox() {
    const c = EXAM_TIMES[examT.id]; if (!c) return;
    const running = !!examT.run, done = examT.total && examT.left <= 0;
    const pct = examT.total ? Math.round((1 - examT.left / examT.total) * 100) : 0;
    const checks = (c.kind === 'schreiben' ? CHECK_WRITE : c.kind === 'sprechen' ? CHECK_SPEAK : []);
    examBox.innerHTML = `<div class="dm-et-row"><span class="dm-et-badge">⏱ Prüfungsmodus</span><span class="dm-et-label">${x(c.label)}</span>
      <span class="dm-et-time ${examT.total && examT.left < 60 && !done ? 'is-low' : ''}" role="timer">${fmtT(examT.total ? examT.left : c.min * 60)}</span></div>
      <span class="dm-et-bar"><i style="width:${pct}%"></i></span>
      <div class="dm-et-row">
        <button type="button" class="dm-btn" data-et="go">${running ? 'Pause' : examT.total && !done ? 'Weiter' : 'Zeit starten'}</button>
        ${examT.total ? '<button type="button" class="dm-btn dm-btn-quiet" data-et="reset">Neu starten</button>' : ''}
        ${c.kind === 'schreiben' ? `<span class="dm-et-words">Wörter: <b id="dm-et-w">${words()}</b></span>` : ''}
        ${c.kind === 'sprechen' && navigator.mediaDevices?.getUserMedia && window.MediaRecorder ? `<button type="button" class="dm-btn dm-btn-quiet" data-et="rec">${examT.rec ? '■ Aufnahme stoppen' : '🎙 Mich aufnehmen'}</button>${examT.url ? `<audio controls src="${examT.url}"></audio>` : ''}` : ''}
      </div>

      ${done ? `<div class="dm-et-done" role="status"><b>Die Zeit ist um.</b> ${c.kind === 'schreiben' ? `Du hast ${words()} Wörter geschrieben.` : ''} Prüfe dich selbst:<ul>${checks.map(t => `<li><label><input type="checkbox"> ${x(t)}</label></li>`).join('')}</ul></div>` : ''}
      ${c.kind === 'sprechen' && !done ? '<p class="dm-et-hint">Tipp: Nimm dich auf, lies die Mitschrift und lass sie auf Fehler prüfen. Für die Mitschrift nutzt dein Browser seine Spracherkennung (Chrome/Edge: Google bzw. Microsoft); nach dem Stoppen wird die Aufnahme für eine genauere Erkennung an Whisper bei Cloudflare geschickt und nicht gespeichert. <a href="/datenschutz/">Datenschutz</a></p>' : ''}`;
    $$('[data-et]', examBox).forEach(b => b.onclick = () => examAction(b.dataset.et));
    const rows = $$('.dm-et-row', examBox);
    if (c.kind === 'sprechen') { rows[rows.length - 1].after(examMit); if (!examMit.dataset.state) drawMitBox(); } else examMit.remove();
  }
  /* Mitschrift: eigenes Element, damit Bearbeitungen und die Fehlerprüfung beim Neuzeichnen der Uhr erhalten bleiben */
  const examMit = document.createElement('div');
  function drawMitBox() {
    const M = window.DMMitschrift;
    let state = examT.rec ? 'live' : examT.url ? 'done' : 'empty';
    examMit.dataset.state = state;
    if (state === 'live') {
      examMit.innerHTML = M?.ok ? `<div class="dm-et-mit is-live"><b>Mitschrift <span class="dm-et-mitdot" aria-hidden="true"></span></b><p id="dm-et-mit" aria-live="polite"></p></div>`
        : '<p class="dm-et-hint">Aufnahme läuft … Nach dem Stoppen erscheint hier dein Text.</p>';
      drawMit(); return;
    }
    if (state === 'empty') { examMit.innerHTML = ''; return; }
    if (examT.wbusy && !examT.text) { examMit.innerHTML = '<p class="dm-et-hint" role="status">🔍 Dein Text wird erkannt …</p>'; return; }
    if (!examT.text) { examMit.innerHTML = '<p class="dm-et-hint">Ich habe leider nichts verstanden. Sprich lauter und näher am Mikrofon.</p>'; return; }
    const w = M.words(examT.text), mins = examT.secs / 60;
    examMit.innerHTML = `<div class="dm-et-mit"><label for="dm-et-text"><b>Das hast du gesagt</b></label>
      ${examT.wbusy ? '<p class="dm-et-mitstats" role="status">🔍 Genauere Erkennung läuft …</p>' : ''}<p class="dm-et-mitstats">💬 ${w} Wörter${mins > 0.2 ? ` · 🚀 ${Math.round(w / mins)} Wörter pro Minute` : ''} · Stimmt ein Wort nicht? Dann hast du es vielleicht undeutlich gesprochen – du kannst es hier verbessern.</p>
      <textarea id="dm-et-text" class="dm-et-text" data-speech="1" rows="4"></textarea>
      <button type="button" class="dm-btn dm-btn-quiet" id="dm-et-copy">Text kopieren</button></div>`;
    const ta = $('#dm-et-text', examMit); ta.value = M.nice(examT.text);
    ta.oninput = () => { examT.text = ta.value; examT.edited = true; };
    $('#dm-et-copy', examMit).onclick = async e => { try { await navigator.clipboard.writeText(ta.value); e.target.textContent = '✓ Kopiert'; } catch { e.target.textContent = 'Kopieren ging nicht'; } };
    window.DMSchreibcheck?.attach(ta);
  }
  function drawMit() {
    const el = $('#dm-et-mit', examMit); if (!el) return;
    el.innerHTML = examT.text || examT.live ? `${x(examT.text)} <i>${x(examT.live)}</i>` : '<i>Sprich jetzt – hier erscheint, was du sagst …</i>';
  }
  function examTick() {
    examT.left--; 
    const t = $('.dm-et-time', examBox), w = $('#dm-et-w', examBox), bar = $('.dm-et-bar i', examBox);
    if (examT.left <= 0) { clearInterval(examT.run); examT.run = null; examT.left = 0; drawExamBox(); try { navigator.vibrate?.(300); } catch {} return; }
    if (t) { t.textContent = fmtT(examT.left); t.classList.toggle('is-low', examT.left < 60); }
    if (w) w.textContent = words();
    if (bar) bar.style.width = Math.round((1 - examT.left / examT.total) * 100) + '%';
  }
  async function examAction(a) {
    const c = EXAM_TIMES[examT.id];
    if (a === 'go') {
      if (examT.run) { clearInterval(examT.run); examT.run = null; }
      else { if (!examT.total || examT.left <= 0) { examT.total = examT.left = c.min * 60; } examT.run = setInterval(examTick, 1000); }
    }
    if (a === 'reset') { clearInterval(examT.run); examT.run = null; examT.total = examT.left = c.min * 60; examT.run = setInterval(examTick, 1000); }
    if (a === 'rec') {
      if (examT.rec) { examT.rec.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        examT.chunks = []; const r = new MediaRecorder(stream); examT.rec = r;
        r.ondataavailable = e => examT.chunks.push(e.data);
        r.onstop = () => { stream.getTracks().forEach(t => t.stop()); try { examT.mit?.stop(); } catch {} examT.mit = null; examT.live = ''; examT.secs = Math.round((Date.now() - examT.t0) / 1000); if (examT.url) URL.revokeObjectURL(examT.url); const blob = new Blob(examT.chunks, { type: r.mimeType }); examT.url = URL.createObjectURL(blob); examT.rec = null;
          const id = examT.id, M = window.DMMitschrift;
          if (M?.whisper) { examT.wbusy = true; M.whisper(blob).then(w => { if (examT.id === id && w && !examT.edited) { examT.text = w; examT.wdone = true; } }).catch(() => {}).finally(() => { if (examT.id !== id) return; examT.wbusy = false; drawMitBox(); }); }
          drawExamBox(); drawMitBox(); };
        examT.text = ''; examT.live = ''; examT.edited = false; examT.wbusy = false; examT.wdone = false; examT.t0 = Date.now();
        r.start();
        examT.mit = window.DMMitschrift?.start((fin, live, ended) => { if (examT.wdone || (examT.wbusy && !examT.rec)) return; examT.text = fin; examT.live = ended ? '' : live; if (examT.rec) drawMit(); else drawMitBox(); }) || null;
        drawMitBox();
        if (!examT.run) examAction('go');
      } catch { examBox.insertAdjacentHTML('beforeend', '<p class="dm-et-hint">Das Mikrofon ist nicht erlaubt. Du kannst trotzdem mit der Uhr üben.</p>'); return; }
    }
    drawExamBox();
  }
  function placeExamBox() {
    if (!examT.id || !mainEl.firstElementChild || mainEl.contains(examBox)) return;
    const anchor = $('main .lesson-head, main .oral-heading, main .oral-tabs');
    const after = $('main .oral-tabs') || anchor;
    if (after) after.after(examBox); else mainEl.prepend(examBox);
  }
  new MutationObserver(placeExamBox).observe(mainEl, { childList: true });
  function setupExamBox(p) {
    const id = p[0] === 'training' ? p[1] : null;
    if (id !== examT.id) { clearInterval(examT.run); try { examT.rec?.stop(); } catch {} try { examT.mit?.stop(); } catch {} examMit.innerHTML = ''; delete examMit.dataset.state; examT = { id, left: 0, total: 0, run: null, rec: null, chunks: [], url: null, mit: null, text: '', live: '', t0: 0, secs: 0 }; }
    if (!EXAM_TIMES[id]) { examBox.remove(); examT.id = null; return; }
    drawExamBox(); placeExamBox();
  }

  /* ---------- Nach dem Laden einer bisherigen Seite ---------- */
  function afterLegacy(p) {
    setupExamBox(p);
    if (p[0] === 'quellen') {
      const sec = $$('main section').find(s => /Deine Eingaben/.test(s.querySelector('h2')?.textContent || ''));
      const lidSec = document.createElement('section'); lidSec.className = 'panel'; lidSec.id = 'quelle-lid';
      lidSec.innerHTML = '<h2>Fragen zum Test „Leben in Deutschland“</h2><p>Die Fragen im LiD-Trainer, in den LiD-Spielen, in der Tages-Challenge und im Lernheft stammen aus dem Gesamtfragenkatalog zum Test „Leben in Deutschland“ und zum Einbürgerungstest. Herausgeber ist das Bundesamt für Migration und Flüchtlinge (BAMF): <a href="https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Einbuergerung/gesamtfragenkatalog-lebenindeutschland.pdf?__blob=publicationFile" target="_blank" rel="noopener">Gesamtfragenkatalog als PDF (bamf.de) ↗</a>. Der Katalog unterliegt nicht dem Urheberrecht und darf für Lernplattformen verwendet werden (Auskunft des BAMF-Service-Centers, Oktober 2026).</p><p><b>Wichtig:</b> „Deutsch mit Dennis“ ist ein privates, unabhängiges Lernangebot. Es wird nicht vom BAMF unterstützt und nicht im Auftrag des BAMF oder der Bundesrepublik Deutschland betrieben. Die Erklärungen, Übungen und Spiele rund um die Fragen sind eigene Materialien.</p>';
      if (!$('#quelle-lid')) (sec || $$('main section').pop())?.after(lidSec);
      if (sec) sec.innerHTML = '<h2>Deine Eingaben</h2><p>In „Üben“ (Sprechen, Schreiben, Hören) und in „Mein Lernweg“ bleiben deine Texte und dein Fortschritt im Speicher deines Browsers – nur auf diesem Gerät. Auch dein Fortschritt in den Lektionen, im Kurs und im Fehlerheft bleibt auf diesem Gerät gespeichert. Sichere ihn unter „Lernstand sichern“, bevor du das Gerät wechselst. Freie Texte und die Aussprache werden nicht automatisch bewertet.</p><p>Mehr dazu in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p>';
    }
    if (p[0] === 'orientierungskurs' && !p[1]) videoSection('orientierung', 'Videos: Leben in Deutschland').then(sec => sec && mainEl.append(sec));
    if (p[0] === 'lektion' && p[1] && lessons.some(l => l.id === p[1])) {
      $$('#pl-complete, [data-pl-finish]').forEach(b => b.addEventListener('click', () => { mem.done['lektion:' + p[1]] = Date.now(); save(); }));
    }
  }

  /* Einheitlicher Seitenkopf: ältere Seiten bekommen die gleiche Brotkrumen-Zeile wie alle anderen */
  const CRUMB_FOR = {
    witz: [['Witz des Tages']],
    mikula: [['Mikula lernt Deutsch']],
    quellen: [['Prüfungstraining', '#pruefung'], ['Prüfungsinfos & Quellen']],
    orientierungskurs: [['Prüfungstraining', '#pruefung'], ['Leben in Deutschland']],
    training: [['Prüfungstraining', '#pruefung'], ['Training']],
  };
  function unifyHead(p) {
    const items = CRUMB_FOR[p[0]];
    if (!items || mainEl.querySelector('.dm-crumbs')) return;
    if (p[0] === 'orientierungskurs' && p[1]) return; // Unterseiten haben eigene Navigation
    const h1 = mainEl.querySelector('h1');
    if (!h1) return;
    if (p[0] === 'quellen') {
      h1.textContent = 'Prüfungsinfos & Quellen';
      mainEl.querySelector(':scope > .eyebrow')?.remove();
    }
    const box = h1.closest('.lesson-head, .lid-heading, .wz-page') || h1;
    box.insertAdjacentHTML('beforebegin', crumbs(items));
  }
  /* The navigation and footer of index.html use real addresses (/pruefung/, /lieder/ …) so that Google can follow them.
     Inside the app a click is caught and routed as before (#pruefung …) – no page reload. Ctrl/Cmd/middle click and
     "open in new tab" still use the real address. Pages that are not part of the app (dtz-schreiben, impressum …) load normally. */
  const SECTION_LINK = /^\/(pruefung|simulation|lid|lieder|ueben|hoeren|lesen|spiele|bild|challenge|diktat|verben|berufe|lernpakete|ueber-mich|vorbereitung|kurs|grammatik|beruf-b2|pruefungsinfo|laute|material|b2-30-tage|b2-woerter|sprachbausteine|telc-b2-sprechen|b1-30-tage|b1-woerter|a1-woerter|c1-woerter|dtz-woerter|dtz-30-tage|kahoot|videos|witz|mikula|lernpakete\/[\w-]+|vorbereitung\/[\w-]+|niveau\/a[0-2]|niveau\/b[12]|material\/[ab][12]|ueben\/sprechen\/b2|spiele\/[\w-]+|lesen\/buch\/[\w-]+|lieder\/[a-c][12]-\d\d-[\w-]+|simulation\/[\w-]+|hoeren\/(?:a1|a2|alltag|beruf|telefonnotiz))\/$/;
  /* readable pages use lower-case levels (/niveau/b2/), the app routes use upper case (#niveau/B2, #material/alle/B2) */
  const appRoute = r => r.replace(/^(niveau|ueben\/sprechen)\/(\w\d)$/, (_, a, l) => a + '/' + l.toUpperCase()).replace(/^material\/(\w\d)$/, (_, l) => 'material/alle/' + l.toUpperCase());
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href^="/"]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const m = SECTION_LINK.exec(a.getAttribute('href'));
    if (!m) return;
    e.preventDefault();
    const r = appRoute(m[1]);
    if (location.hash === '#' + r) window.scrollTo({ top: 0, behavior: 'smooth' }); else location.hash = '#' + r;
  });
  /* ---------- Router ---------- */
  /* one dispatch for the whole app: OWN (below), DM.routes (game/exam/grammar … files) and LEGACY (pages built by the
     older files app.js, vocab.js, lid.js, platform.js …). No other file defines or wraps route(). */
  const LEGACY = {
    lektion: p => platformLesson(p[1], p[2]),
    wortschatz: p => vocabBook(p[1], p[2]),
    wort: p => wordBook(p[1], p.slice(2).join('/')),
    orientierungskurs: p => training(p[1] ? 'lid-' + p[1] : 'lid'),
    training: p => { if (!p[1]) return notFound(); training(p[1]); updateDownloadButtons(); },
    quellen: () => info()
  };
  const NAV = { '': 'start', lieder: 'music', musik: 'music', lernen: 'learn', lektion: 'learn', wortschatz: 'learn', wort: 'learn', niveau: 'learn', 'erste-schritte': 'learn', laute: 'learn', kurs: 'learn', einstufung: 'learn', lernweg: 'learn', wegweiser: 'learn', fehler: 'learn', satzpuzzle: 'practice', diktat: 'practice', verben: 'practice', berufe: 'practice', 'meine-woerter': 'practice', ueben: 'practice', schreiben: 'practice', hoeren: 'practice', kahoot: 'play', grammatik: 'practice', 'beruf-b2': 'practice', 'a1-woerter': 'practice', 'c1-woerter': 'practice', challenge: 'play', spiele: 'play', mikula: 'play', bild: 'exam', pruefung: 'exam', training: 'exam', orientierungskurs: 'exam', lid: 'exam', quellen: 'exam', simulation: 'exam', vorbereitung: 'exam', pruefungsinfo: 'exam', sprachbausteine: 'exam', 'telc-b2-sprechen': 'exam', 'dtz-30-tage': 'exam', 'b1-30-tage': 'exam', 'b2-30-tage': 'exam', 'dtz-woerter': 'exam', 'b1-woerter': 'exam', 'b2-woerter': 'exam', lesen: 'read', 'mikula-buch': 'read', videos: 'videos', material: 'material', lernpakete: 'pakete' };
  const TITLES = { '': 'Deutsch lernen mit Dennis', satzpuzzle: 'Satz-Puzzle', suche: 'Suche', diktat: 'Diktat', verben: 'Verben', berufe: 'Berufe A1', 'meine-woerter': 'Meine Wörter', lernstand: 'Lernstand sichern', hallo: 'Dennis in deiner Sprache', lernweg: 'Mein Lernweg', wegweiser: 'Welcher Weg passt?', lernen: 'Lektionen', lektion: 'Lektion', wortschatz: 'Wortschatz', wort: 'Wortkarte', ueben: 'Üben', schreiben: 'Schreib-Bausteine', hoeren: 'Hören', lesen: 'Lesen', kahoot: 'Kahoot-Quiz', challenge: 'Tages-Challenge', spiele: 'Lernspiele', bild: 'Bild beschreiben', pruefung: 'Prüfungstraining', training: 'Prüfungstraining', orientierungskurs: 'Deutschland verstehen', lid: 'Leben in Deutschland – 310 Fragen', quellen: 'Prüfungsinfos & Quellen', simulation: 'Prüfungssimulationen', vorbereitung: 'Gezielte Vorbereitung', videos: 'Videos', 'ueber-mich': 'Über mich', impressum: 'Impressum', datenschutz: 'Datenschutz', pinnwand: 'Deine Meinung', material: 'Materialien', lernpakete: 'Shop: PDF und Bücher', lieder: 'Deutsch mit Liedern', musik: 'Musik zum Lernen', niveau: 'Materialien nach Niveau', 'erste-schritte': 'Erste Schritte', kurs: 'Mein Kurs', einstufung: 'Einstufungstest', fehler: 'Meine Fehler', grammatik: 'Grammatik üben', 'beruf-b2': 'Deutsch im Beruf B2', laute: 'Laute und Buchstaben', pruefungsinfo: 'Prüfungsinfos' };
  const OWN = {
    '': () => home(),
    lernweg: p => p[1] ? pathPage(p[1]) : paths(),
    wegweiser: () => wegweiser(),
    lernen: p => lessonsPage(p[1]),
    ueben: p => p[1] === 'schreiben' && DM.schreibPlus && Object.prototype.hasOwnProperty.call(DM.schreibPlus, p[3] || '') ? DM.schreibPlus[p[3]](String(p[2] || '').toUpperCase(), p[4]) : p[1] ? practice(p[1], p[2], p[3]) : practiceHub(),
    schreiben: () => toolkit(),
    hoeren: p => p[1] === 'telefonnotiz' && DM.telNotiz ? DM.telNotiz(p[2]) : p[1] ? listening(p[1], p[2]) : listeningHub(),
    lesen: p => p[1] === 'buch' && DM.lesebuch ? DM.lesebuch.route(p)?.then(() => { if (!$('.dm-fontbtn', mainEl)) fontButton($('.lb-text', mainEl)); }) : p[1] === 'training' ? readingHub() : p[1] === 'schilder' && DM.signs?.route ? DM.signs.route() : p[1] ? reading(p[1], p[2]) : DM.lesebuch ? DM.lesebuch.shelf(trainingLink()) : readingHub(),
    pruefung: p => exam(p[1]),
    videos: p => videos(p[1], p[2]),
    musik: () => musicPage(),
    'ueber-mich': p => { about(); fillMusic(mainEl); if (p[1] === 'nachweise') setTimeout(() => $('#nachweise')?.scrollIntoView({ behavior: 'smooth' }), 60); },
    impressum: legalForward('/impressum/', 'Impressum'),
    datenschutz: legalForward('/datenschutz/', 'Datenschutzerklärung'),
    pinnwand: p => feedback(p[1]),
    material: p => materials(p[1], p[2]),
    lernpakete: p => p[1] ? packagePage(p[1]) : packages(),
    kahoot: () => kahootPage(),
    lernstand: () => lernstand(),
    hallo: () => hallo(),
    lieder: p => p[1] === 'playlist' ? songPlaylist(p[2], p[3]) : p[1] && !SONG_LEVELS.includes(p[1]) ? songPage(p[1]) : songsHub(p[1])
  };
  const ALIAS = { meinung: 'pinnwand', buch: 'lernen', themen: 'lernen', sprechen: 'ueben', vokabeln: 'meine-woerter', woerter: 'meine-woerter', suchen: 'suche', search: 'suche', spiel: 'spiele', test: 'einstufung', hilfe: 'hallo', fehlerheft: 'fehler', einstufungstest: 'einstufung', lektionen: 'lernen', cover: '', praxis: 'ueben', pruefungen: 'pruefung', start: '' };

  /* Zurück-Pfeil und Startseite auf jeder Unterseite */
  let navDepth = 0;
  window.addEventListener('hashchange', () => { navDepth++; });
  function parentOf(p) {
    const legacy = $('main a.back')?.getAttribute('href');
    if (legacy) return legacy;
    const links = $$('main .dm-crumbs a[href]').map(a => a.getAttribute('href'));
    if (links.length > 1) return links[links.length - 1];
    // word cards and vocab pages have no index page of their own
    if (p[0] === 'wort' && p[1]) return '#wortschatz/' + p[1] + '/0';
    if (p[0] === 'wortschatz' && p[1]) return '#lektion/' + p[1];
    if (p.length > 2) return '#' + p.slice(0, -1).join('/');
    if (p.length === 2) return '#' + p[0];
    return '#';
  }
  const backBar = document.createElement('nav');
  backBar.className = 'dm-backbar'; backBar.setAttribute('aria-label', 'Zurück'); backBar.hidden = true;
  mainEl.before(backBar);
  function addBackBar(p) {
    backBar.hidden = p[0] === '';
    if (backBar.hidden) return;
    backBar.innerHTML = `<div class="dm-backbar-in"><a class="dm-back" href="${x(parentOf(p))}"><span aria-hidden="true">←</span> Zurück</a><a class="dm-home" href="#"><span aria-hidden="true">⌂</span> Startseite</a></div>`;
    backBar.querySelector('.dm-back').onclick = e => { if (navDepth > 0) { e.preventDefault(); navDepth -= 2; history.back(); } };
  }

  /* Back/forward returns to the place in the list where the learner was (songs, worksheets, listening …); every new page starts at the top.
     Each history entry gets an id in history.state; its scroll position is kept for this browser tab. */
  // scrollKeep.restored: true when this page was opened with back/forward and an old position is used
  const scrollKeep = (() => {
    const S = 'dm-scroll'; let pos = {}, key = '', frozen = 0, goal = null, tick = 0;
    try { history.scrollRestoration = 'manual'; pos = JSON.parse(sessionStorage.getItem(S) || '{}') || {}; } catch { /* old browser or private mode */ }
    const idOf = () => { try { return (history.state && history.state.dmScroll) || ''; } catch { return ''; } };
    window.addEventListener('scroll', () => { if (key && !goal && Date.now() > frozen) pos[key] = Math.round(scrollY); }, { passive: true });
    // a tap on a link may move the page before the new one is drawn ("#"): keep the position from before the tap
    document.addEventListener('click', e => { if (key && !goal && e.target.closest && e.target.closest('a[href]')) { pos[key] = Math.round(scrollY); frozen = Date.now() + 600; } }, true);
    window.addEventListener('pagehide', () => { try { const k = Object.keys(pos).slice(-60); sessionStorage.setItem(S, JSON.stringify(Object.fromEntries(k.map(i => [i, pos[i]])))); } catch { /* private mode */ } });
    const stop = () => { goal = null; clearInterval(tick); };
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(t => window.addEventListener(t, stop, { passive: true, capture: true }));
    return function keep() {
      const id = idOf(), same = id && id === key;
      frozen = 0;
      if (!same) stop();
      if (!id) { key = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); try { history.replaceState({ ...(history.state || {}), dmScroll: key }, ''); } catch { /* keep the entry as it is */ } }
      else if (!same) { key = id; if (pos[id] > 0) goal = pos[id]; }
      keep.restored = !!goal;
      window.scrollTo({ top: goal || 0, behavior: 'instant' });
      if (!goal || same) return;
      // lists that load their data later grow step by step: try again for a moment, unless the learner scrolls
      const end = Date.now() + 3000;
      clearInterval(tick);
      tick = setInterval(() => {
        if (goal === null || Date.now() > end) { stop(); return; }
        if (Math.abs(scrollY - goal) > 2) window.scrollTo({ top: goal, behavior: 'instant' });
      }, 100);
    };
  })();

  /* unknown or outdated address: clear page instead of an endless loading placeholder */
  function notFound() {
    page(`<div class="dm-head"><h1>Diese Seite gibt es nicht (mehr)</h1><p class="dm-lead">Vielleicht ist der Link alt oder falsch geschrieben. Hier geht es weiter:</p></div>
      <p class="dm-actions dm-row"><a class="dm-btn" href="#">🏠 Startseite</a> <a class="dm-btn dm-btn-quiet" href="#kurs">🧭 Mein Kurs</a> <a class="dm-btn dm-btn-quiet" href="#pruefung">📝 Prüfung</a> <a class="dm-btn dm-btn-quiet" href="#spiele">🎮 Spiele</a></p>`);
  }

  window.route = function () {
    let raw = location.hash.slice(1);
    try { raw = decodeURIComponent(raw); } catch { /* a single % in the address */ }
    raw = raw.replace(/^\/+/, '');
    let p = raw.split('/');
    p[0] = p[0].toLowerCase();
    if (p[0] in ALIAS) { p[0] = ALIAS[p[0]]; if (p[0] === '') p = ['']; if (p[0] === 'lernen' && p[1] === 'beruf') p[1] = 'B2'; }
    if (p[0] === 'lektion' && !p[1]) p = ['lernen'];
    if (p[0] === 'wortschatz' && !p[1]) p = ['meine-woerter'];
    if (p[0] === 'lernweg' && p[1] === 'everyday') p[1] = 'sprechen';
    if (p[0] === 'lernweg' && p[1] === 'writing') p[1] = 'schreiben';
    // games, listening/reading data etc. load only when needed (lazy.js); build the page once they are there
    if (window.DMLazy && !DMLazy.ready(p[0])) {
      mainEl.setAttribute('aria-busy', 'true');
      const at = location.hash, stay = () => location.hash === at;
      DMLazy.load(p[0]).then(() => { if (stay()) { mainEl.removeAttribute('aria-busy'); window.route(); } }, () => {
        if (!stay()) return;
        mainEl.removeAttribute('aria-busy');
        page('<div class="dm-head"><h1>Keine Verbindung</h1><p class="dm-lead">Diese Seite konnte nicht geladen werden. Prüfe dein Internet.</p></div><p class="dm-actions"><button type="button" class="dm-btn" id="dm-retry">Noch einmal versuchen</button> <a class="dm-btn dm-btn-quiet" href="#">Startseite</a></p>');
        $('#dm-retry').onclick = () => window.route();
      });
      return;
    }
    // any page but the start page needs the recording list now; listening pages are drawn again once it is there
    if (p[0] && !ttsLoaded) {
      loadTts();
      if (p[0] === 'hoeren' || p[0] === 'ueben') { const at = location.hash; ttsReady.then(() => { if (location.hash === at) window.route(); }); }
    }
    stopSpeaking();
    $$('audio').forEach(a => a.pause());
    document.body.dataset.learningLevel = '';
    document.body.dataset.area = p[0] || 'start';
    const own = OWN[p[0]] || DM.routes[p[0]];
    let built;
    if (own) { built = own(p); setupExamBox(p); }
    else if (LEGACY[p[0]]) { try { LEGACY[p[0]](p); } catch (e) { console.error(e); home(); } afterLegacy(p); }
    else notFound();
    hideMissingDownloads();
    unifyHead(p);
    addBackBar(p);
    const nav = NAV[p[0]] ?? '';
    $$('#main-navigation a[data-nav]').forEach(a => { const on = a.dataset.nav === nav; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const setTitle = () => { const h1 = $('main h1')?.textContent.trim();
      if (entry && location.hash === entry.hash) { document.title = entry.title; return; }
      document.title = (p[0] === '' ? 'Deutsch mit Dennis – kostenlos Deutsch lernen von A0 bis B2' : `${h1 && h1.length < 60 ? h1 : TITLES[p[0]] || 'Deutsch lernen'} – Deutsch mit Dennis`); };
    setTitle();
    // pages that build asynchronously (e.g. videos load the feed first): set the title again once they are ready
    if (built && typeof built.then === 'function') { const h = location.hash; built.then(() => { if (location.hash === h) setTitle(); }).catch(() => {}); }
    $('header')?.classList.remove('menu-open');
    $('#pl-menu')?.setAttribute('aria-expanded', 'false');
    scrollKeep();
    revealCards();
    // Weitermachen merken: nur Lernseiten
    const routeStr = p.filter(Boolean).join('/');
    try { window.DMKurs && DMKurs.visit && DMKurs.visit(routeStr); } catch (e) { console.error(e); }
    if (['erste-schritte', 'grammatik', 'beruf-b2', 'laute', 'lesen', 'lektion', 'wortschatz', 'ueben', 'hoeren', 'training', 'lernweg', 'orientierungskurs', 'lid', 'lieder', 'challenge', 'bild', 'spiele', 'vorbereitung', 'simulation', 'diktat', 'verben', 'berufe', 'satzpuzzle', 'dtz-30-tage', 'b1-30-tage', 'b2-30-tage', 'a1-woerter', 'dtz-woerter', 'b1-woerter', 'b2-woerter', 'c1-woerter'].includes(p[0]) && routeStr && p[2] !== 'run' && p[2] !== 'ergebnis') {
      mem.visited[routeStr] = Date.now();
      const at = location.hash, remember = () => { if (location.hash !== at) return; mem.last = { route: routeStr, title: ((routeStr === 'verben/ueben' ? 'Verben üben' : p[0] === 'simulation' && p[1] && DM.simName ? DM.simName(p[1]) : '') || $("main h1")?.textContent.trim() || TITLES[p[0]] || '').replace(/\.$/, '').slice(0, 48), ts: Date.now() }; save(); };
      // practice exams load first: until then the headline is still the one of the page before
      if (p[0] !== 'simulation' && built && typeof built.then === 'function') { save(); built.then(remember).catch(() => {}); } else remember();
    }
  };

  /* Bilder, die nicht geladen werden können, ausblenden statt ein kaputtes Symbol zu zeigen */
  document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.closest('main')) { const f = t.closest('figure'); (f || t).hidden = true; } }, true);

  /* Menü: Schließen beim Klick außerhalb */
  document.addEventListener('click', e => { const hd = $('header'); if (hd?.classList.contains('menu-open') && !hd.contains(e.target)) { hd.classList.remove('menu-open'); $('#pl-menu')?.setAttribute('aria-expanded', 'false'); } });

  /* Sanftes Einblenden von Karten beim Scrollen (nur ohne „weniger Bewegung“) */
  const motionOK = window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window;
  const io = motionOK ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('dm-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -40px 0px' }) : null;
  function revealCards() {
    if (!io) return;
    $$('main .dm-card, main .dm-exam, main .lid-block, main .dm-mat, main .dm-pkg, main .card, main .oral-card').forEach((el, i) => {
      if (el.dataset.rv || el.closest('.dm-shop')) return; el.dataset.rv = 1; // shop: jumps land on cards that must be visible at once
      if (el.getBoundingClientRect().top < innerHeight) return; // sichtbare Karten nicht verstecken
      el.classList.add('dm-rv'); el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el);
    });
  }

  /* analogue clock as SVG ("7:15"): Erste Schritte (clock cards) and the grammar trainer (topic Uhrzeit) */
  DM.clockSvg = (time, size = 96, cls = 'es-clock') => {
    const [h, m] = String(time).split(':').map(Number), ha = ((h % 12) + m / 60) * 30, ma = m * 6, r = d => d * Math.PI / 180;
    const ticks = Array.from({ length: 12 }, (_, i) => { const a = r(i * 30), r1 = i % 3 ? 40 : 36;
      return `<line x1="${50 + r1 * Math.sin(a)}" y1="${50 - r1 * Math.cos(a)}" x2="${50 + 44 * Math.sin(a)}" y2="${50 - 44 * Math.cos(a)}" stroke="currentColor" stroke-width="${i % 3 ? 1.5 : 3}" stroke-linecap="round"/>`; }).join('');
    return `<svg class="${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="Uhr: ${x(time)}"><circle cx="50" cy="50" r="47" fill="var(--es-clock-bg,#fff)" stroke="currentColor" stroke-width="3"/>${ticks}<line x1="50" y1="50" x2="${50 + 24 * Math.sin(r(ha))}" y2="${50 - 24 * Math.cos(r(ha))}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${50 + 36 * Math.sin(r(ma))}" y2="${50 - 36 * Math.cos(r(ma))}" stroke="#d7263d" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3.5" fill="currentColor"/></svg>`;
  };

  /* Footer-Jahr */
  const y = $('#dm-year'); if (y) y.textContent = new Date().getFullYear();

  DM.levelBar = levelBar; DM.page = page; DM.celebrate = celebrate; DM.art3d = art3d; DM.speechCoach = speechCoach; DM.bindSpeechCoach = bindSpeechCoach; DM.crumbs = crumbs; DM.note = note; DM.esc = x; DM.examTabs = examTabs;
  backToday();
  route();
  DM.speak = speak; DM.stopSpeaking = stopSpeaking; DM.loadVideos = loadVideos;
  // footer link groups: folded on phones, open on larger screens
  const fq = matchMedia('(max-width:600px)'), fold = () => document.querySelectorAll('.dm-fgroup').forEach(d => { d.open = !fq.matches; });
  fold(); fq.addEventListener && fq.addEventListener('change', fold);
})();
