/* Prüfungssimulationen (#simulation) und gezielte Vorbereitung (#vorbereitung).
   Inhalte: sim/<id>.js (Format: tools/sim/SCHEMA.md), werden erst bei Bedarf geladen.
   LiD-Simulation: Fragen aus window.LID_KATALOG (BAMF-Gesamtfragenkatalog).
   Fortschritt und Antworten bleiben nur im Browser (DM.store.sim). */
(() => {
  const V = '20261230y';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const e = s => DM.esc(s);
  const para = s => String(s ?? '').split(/\n+/).map(t => t.trim()).filter(Boolean).map(t => `<p>${e(t)}</p>`).join('');
  const mmss = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const words = t => (String(t || '').trim().match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) || []).length;
  const store = () => { const m = DM.store; m.sim ||= {}; return m.sim; };
  const save = () => DM.save();
  const main = () => $('main');

  /* ---------- Übersicht der Prüfungen ---------- */
  const META = {
    dtz: { short: 'DTZ', title: 'DTZ – Deutsch-Test für Zuwanderer', who: 'g.a.s.t. · A2–B1 · Integrationskurs', g: 'sun', total: 'ca. 2 Std.', secs: [['Hören', 25], ['Lesen', 45], ['Schreiben', 30], ['Sprechen', 16]] },
    lid: { short: 'LiD', title: 'Test „Leben in Deutschland“', who: 'Orientierungskurs · Einbürgerung', g: 'mint', total: '60 Min.', secs: [['33 Fragen', 60]] },
    'telc-b1': { short: 'telc B1', title: 'telc Deutsch B1 (Zertifikat Deutsch)', who: 'telc · B1 allgemein', g: 'sky', total: 'ca. 3 Std.', secs: [['Lesen + Sprachbausteine', 90], ['Hören', 30], ['Schreiben', 30], ['Sprechen', 15, 20]] },
    'dtb-b1': { short: 'DTB B1', title: 'DTB B1 – Deutsch-Test für den Beruf', who: 'telc · B1 Beruf', g: 'ink', total: 'ca. 2 Std.', secs: [['Lesen', 40], ['Lesen + Schreiben', 20], ['Hören', 20], ['Hören + Schreiben', 5], ['Sprachbausteine + Schreiben', 10], ['Sprechen', 16]] },
    'telc-b2': { short: 'telc B2', title: 'telc Deutsch B2', who: 'telc · B2 allgemein', g: 'sky', total: 'ca. 3 Std.', secs: [['Lesen + Sprachbausteine', 90], ['Hören', 20], ['Schreiben', 30], ['Sprechen', 15, 20]] },
    'dtb-b2': { short: 'DTB B2', title: 'DTB B2 – Deutsch-Test für den Beruf', who: 'telc · B2 Beruf', g: 'ink', total: 'ca. 2,5 Std.', secs: [['Lesen', 45], ['Lesen + Schreiben', 20], ['Hören', 20], ['Hören + Schreiben', 5], ['Sprachbausteine + Schreiben', 35], ['Sprechen', 16]] }
  };
  const ORDER = ['dtz', 'lid', 'telc-b1', 'dtb-b1', 'telc-b2', 'dtb-b2'];
  /* More model tests: sim/<id>-<n>.js, own route and saved state, share META and prep page with <id> */
  const TESTS = { dtz: 3, 'dtb-b1': 4, 'dtb-b2': 5 };   // number of model tests per exam, default 2
  const count = id => TESTS[id] || 2;
  const base = id => id.replace(/-[2-9]$/, '');
  ORDER.filter(id => id !== 'lid').forEach(id => { for (let n = 2; n <= count(id); n++) META[`${id}-${n}`] = { ...META[id], short: `${META[id].short} · Test ${n}` }; });
  const testTabs = id => id === 'lid' ? '' : `<nav class="dm-tabs dm-tabs-small" aria-label="Modelltest">${Array.from({ length: count(base(id)) }, (_, i) => i ? `${base(id)}-${i + 1}` : base(id)).map((v, i) => `<a href="#simulation/${v}"${v === id ? ' aria-current="page"' : ''}><b><span class="sim-tab-long">Modelltest</span><span class="sim-tab-short">Test</span> ${i + 1}${knownTest(v) ? ' <span class="sim-tab-done" title="schon gemacht">✓</span>' : ''}</b></a>`).join('')}</nav>`;
  /* Which model tests has the learner finished? store().done[<id>] = { written|oral: timestamp } (+ history as fallback) */
  const family = id => Array.from({ length: count(base(id)) }, (_, i) => i ? `${base(id)}-${i + 1}` : base(id));
  const testNo = id => family(id).indexOf(id) + 1;
  // short name for "Weitermachen" on the start page (site.js)
  DM.simName = id => !META[id] ? '' : id === 'lid' ? 'Probetest Leben in Deutschland' : `${META[base(id)].short} Modelltest ${testNo(id)}`;
  const TOTAL_TESTS = () => ORDER.filter(id => id !== 'lid').reduce((a, id) => a + count(id), 0);
  function knownTest(id, mode) {
    const d = store().done?.[id] || {}, h = store()[id + '_hist'] || [];
    const has = m => !!d[m] || h.some(x => x.mode === m || x.mode === 'full' || (m === 'written' && x.mode === 'paper'));
    return mode ? has(mode) : has('written') || has('oral');
  }
  function markDone(id, mode) {
    if (id === 'lid' || !['written', 'oral', 'full'].includes(mode)) return;
    const d = (store().done ||= {})[id] ||= {};
    (mode === 'full' ? ['written', 'oral'] : [mode]).forEach(m => { d[m] = Date.now(); });
  }
  /* Finished runs stay readable: the last one of each kind is kept when the next exam starts.
     The newest run lives in store()[id], older ones in store()[id + '_res'][mode]. */
  const RES = { written: 'schriftlich', oral: 'muendlich', full: 'teil-fuer-teil', single: 'einzeln' };
  function keepResult(id) { const st = store()[id]; if (st?.done && RES[st.mode]) (store()[id + '_res'] ||= {})[st.mode] = st; }
  const finishedRun = (id, mode) => { const st = store()[id]; return st?.done && st.mode === mode ? st : store()[id + '_res']?.[mode] || null; };
  // same run? older entries have no exact time stamp in common, they were written within milliseconds
  const sameRun = (h, st) => !!st?.finished && Math.abs(st.finished - h.date) < 2000;
  /* address of the full result behind a line of the history ('' = answers are not stored any more) */
  function resultHref(id, h) {
    if (!h) return '';
    if (/^paper/.test(h.mode || '')) return sameRun(h, store()[id + '_paper']) ? `#simulation/${id}/ergebnis-papier` : '';
    const mode = h.mode || (h.single ? 'single' : 'full');
    return sameRun(h, finishedRun(id, mode)) ? `#simulation/${id}/ergebnis/${RES[mode]}` : '';
  }
  const infoLink = id => `<p class="sim-infolink"><a href="#pruefungsinfo${id ? '/' + base(id) : ''}">Prüfungsinfos: Dauer, Punkte, Anmeldung →</a></p>`;
  const PREP = ['telc-b1', 'telc-b2', 'dtb-b1', 'dtb-b2'];
  /* Paper practice: PDFs + listening MP3 (built by tools/pdf/build_sim_pdf.py and tools/sim/build_listening_mp3.py) */
  const DL = 'material/simulation/';
  const downloads = id => id === 'lid'
    ? [[`${DL}lid-test-1.pdf`, '📄 Probetest 1 (PDF)'], [`${DL}lid-test-2.pdf`, '📄 Probetest 2 (PDF)']]
    : [[`${DL}${id}-schriftlich.pdf`, '📄 Schriftliche Prüfung (PDF)'], [`${DL}${id}-hoeren.pdf`, '📄 Nur Hörverstehen (PDF)'], [`${DL}${id}-hoeren.mp3`, '🎧 Hörverstehen als MP3', 'mp3'], ...(base(id) === 'dtz' ? [['material/dtz-uebung-sprechen-schreiben.pdf', '📄 Übungsheft Sprechen Teil 2 + 3 und Schreiben (PDF)']] : [])];
  const MP3_INFO = { 'dtb-b1-2': [17, 8], 'dtb-b1-3': [13, 6], 'dtb-b1-4': [14, 7], 'dtb-b1': [17, 8], 'dtb-b2-2': [15, 7], 'dtb-b2-3': [13, 6], 'dtb-b2-4': [13, 6], 'dtb-b2-5': [14, 7], 'dtb-b2': [18, 9], 'dtz-2': [12, 6], 'dtz-3': [11, 5], dtz: [14, 7], 'telc-b1-2': [13, 6], 'telc-b1': [18, 8], 'telc-b2-2': [8, 4], 'telc-b2': [10, 5] };   // [minutes, MB] – written by tools/sim/build_listening_mp3.py
  const hasPaper = id => id === 'lid' || id in MP3_INFO;
  const dlLink = ([href, label, kind]) => `<a class="dm-btn dm-btn-quiet" href="${href}?v=${V}" download${kind === 'mp3' ? '' : ' target="_blank" rel="noopener"'}>${label}</a>`;
  /* compact row (running exam) */
  /* all downloads sit behind ONE calm button */
  const printBox = (id, extra = '') => `<details class="sim-print"><summary class="dm-btn dm-btn-quiet">🖨 Zum Ausdrucken</summary><div class="sim-pdf">${downloads(id).map(dlLink).join('')}${extra}</div></details>`;
  const pdfLinks = id => printBox(id, `<a class="dm-btn dm-btn-quiet" href="#simulation/${id}/pruefen">✓ Papier-Antworten prüfen</a>`);
  const leftTxt = s => s.noClock ? 'ohne Uhr' : `noch ${mmss(s.left)} Min.`;
  /* How often each listening text runs in the MP3 – derived from the plays values (same rule as tools/sim/build_listening_mp3.py) */
  const playsText = ex => {
    const ps = (ex?.sections || []).filter(s => !s.parts.some(p => p.kind === 'speak')).flatMap(s => s.parts.filter(p => p.audio && p.audio.length));
    const two = ps.filter(p => p.plays === 2);
    if (!two.length) return 'Hörtext (jeder Text nur einmal – wie in der Prüfung)';
    if (two.length === ps.length) return 'Hörtext (jeder Text zweimal – wie in der Prüfung)';
    return `Hörtext (wie in der Prüfung: meist einmal, zweimal nur bei ${e(two.map(p => p.title.split(':')[0]).join(', '))})`;
  };
  /* full card (start page) */
  const paperCard = (id, ex) => `<section class="dm-card sim-paper" id="sim-paper"><h2>📄 Auf Papier üben</h2>
      ${ex.digital ? '<p><b>Nur als Zusatz:</b> Die Prüfung ist ab dem 01.05.2027 am Computer.</p>' : ''}<p>${id === 'lid' ? 'Zwei feste Probetests zum Ausdrucken. Danach trägst du deine Kreuze hier ein und bekommst sofort dein Ergebnis.' : `Drucke das Heft aus und übe ohne Bildschirm. Das Hörverstehen gibt es als eine MP3 – sie läuft wie in der Prüfung: Signalton, Zeit zum Lesen, ${playsText(ex)}. Im Heft steht bei jedem Hörtext, ab welcher Minute er beginnt.`}</p>
      ${printBox(id, id === 'lid' ? '' : `<small>MP3: ca. ${MP3_INFO[id][0]} Minuten, ca. ${MP3_INFO[id][1]} MB – am besten im WLAN laden.</small>`)}
      <a class="dm-btn" href="#simulation/${id}/pruefen">✓ Papier-Antworten eintragen und prüfen lassen</a></section>`;

  /* ---------- Daten laden ---------- */
  const loading = {};
  function load(id) {
    window.SIM ||= {};
    if (id === 'lid') return Promise.resolve(lidBase());
    if (SIM[id]) return Promise.resolve(SIM[id]);
    return loading[id] ||= new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = `sim/${id}.js?v=${V}`;
      s.onload = () => SIM[id] ? res(SIM[id]) : rej(new Error('leer'));
      s.onerror = () => { delete loading[id]; rej(new Error('Laden fehlgeschlagen')); };
      document.head.append(s);
    });
  }
  /* Nummern, Schlüssel und Skill-Summen einmal vorbereiten */
  function prepare(ex) {
    if (ex._ready) return ex;
    let n = 0;
    ex.sections.forEach((s, si) => s.parts.forEach((p, pi) => {
      p._key = `${si}.${pi}`; p._si = si;
      (p.items || []).forEach(it => { it._n = ++n; });
    }));
    ex._count = n; ex._ready = true;
    return ex;
  }

  /* ---------- LiD aus dem BAMF-Katalog ---------- */
  const LID_IMG = 'assets/lid-fragen/';
  function lidBase() {
    return {
      id: 'lid', title: 'Test „Leben in Deutschland“', short: 'LiD', provider: 'BAMF-Fragenkatalog', level: 'Orientierungskurs', rule: 'lid',
      intro: '33 Fragen aus dem offiziellen Gesamtfragenkatalog: 30 allgemeine Fragen und 3 Fragen zum Bundesland. Pro Frage ist genau eine Antwort richtig.',
      skills: { lid: { label: 'Richtige Antworten', max: 33 } },
      sections: [{ id: 'test', title: 'Test „Leben in Deutschland“', minutes: 60, parts: [{ title: '33 Fragen', skill: 'lid', pts: 1, instr: 'Kreuzen Sie bei jeder Frage die richtige Antwort an. Nur eine Antwort ist richtig.', items: [] }] }]
    };
  }
  function lidPick() {
    const K = window.LID_KATALOG || [];
    // state questions: the Bundesland chosen in the LiD trainer (DM.store.lid.land, lid-trainer.js); fallback NRW from the catalogue
    const gen = K.filter(q => typeof q.nr === 'number'), land = ((window.DM && DM.lidLand && DM.lidLand()) || {}).fragen || K.filter(q => typeof q.nr !== 'number');
    const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    return [...shuf(gen).slice(0, 30), ...shuf(land).slice(0, 3)].map(q => q.id);
  }
  function lidExam(st) {
    const K = window.LID_KATALOG || [];
    const by = Object.fromEntries([...K, ...Object.values(window.LID_LAENDER || {}).flatMap(l => l.fragen)].map(q => [q.id, q]));
    const ex = lidBase();
    ex.sections[0].parts[0].items = (st?.lidQs || []).map(id => by[id]).filter(Boolean).map(q => {
      const pic = q.img.length === 4 && /^Bild \d$/.test(q.a[0]);
      const nr = typeof q.nr === 'number' ? `Frage ${q.nr} aus dem Katalog` : window.DM && DM.lidLabel ? DM.lidLabel(q) : q.nr.replace('NRW', 'Frage NRW');
      const warum = (window.LID_WARUM || {})[q.id]; // lid-warum.js (own explanations, not from BAMF)
      return { lid: q.id, q: q.q, opts: q.a, a: q.s, why: `${nr}. Richtig: ${q.a[q.s].replace(/\.$/, '')}.${warum ? ` Warum? ${warum}` : ''}`, img: pic ? [] : q.img, optImg: pic ? q.img : null, nr };
    });
    return prepare(ex);
  }

  /* ---------- Stimmen (Gerät) bzw. Aufnahmen (MP3, falls vorhanden) ---------- */
  const synth = window.speechSynthesis;
  const FEM = /anna|petra|helena|katja|amala|seraphina|marlene|vicki|hedda|katharina|elke|female|frau|google deutsch$/i;
  const MAL = /markus|yannick|conrad|florian|stefan|killian|ralf|jonas|bernd|hans|male|mann/i;
  function pickVoices() {
    const vs = synth ? synth.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang)) : [];
    const good = v => (/natural|neural|online/i.test(v.name) ? 3 : 0) + (/premium|enhanced/i.test(v.name) ? 2 : 0) + (/^google/i.test(v.name) ? 1 : 0);
    vs.sort((a, b) => good(b) - good(a));
    const f = vs.filter(v => FEM.test(v.name) && !MAL.test(v.name)), m = vs.filter(v => MAL.test(v.name));
    const any = vs[0] || null;
    return {
      n: { v: f[0] || any, p: 1 }, f: { v: f[0] || any, p: f[0] ? 1 : 1.15 }, f2: { v: f[1] || f[0] || any, p: f[1] ? 1 : 1.25 },
      m: { v: m[0] || any, p: m[0] ? 1 : 0.8 }, m2: { v: m[1] || m[0] || any, p: m[1] ? 1 : 0.9 }
    };
  }
  const normT = s => String(s ?? '').replace(/\s+/g, ' ').trim();
  const fnv = s => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(normT(s))) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return 't' + h.toString(16).padStart(8, '0'); };
  let playing = null;
  function stopAudio() {
    if (playing) { playing.cancelled = true; try { playing.audio?.pause(); } catch {} }
    playing = null;
    try { synth?.cancel(); } catch {}
  }
  function playLines(lines, done) {
    stopAudio();
    const job = { cancelled: false };
    playing = job;
    const finish = () => { if (playing === job) playing = null; done?.(!job.cancelled); };
    const src = DM.ttsSrc?.(fnv(lines.map(l => l.t).join(' ')));
    if (src) {
      job.audio = new Audio(src);
      // a file that cannot be loaded reports twice (error event + rejected play()): start the device voice only once
      let fell = false; const fall = () => { if (fell || job.cancelled) return; fell = true; job.audio = null; viaSynth(); };
      job.audio.onended = finish; job.audio.onerror = fall;
      job.audio.play().catch(fall);
      return;
    }
    viaSynth();
    function viaSynth() {
      if (!synth) { finish(); return; }
      const V = pickVoices();
      const chunks = [];
      lines.forEach(l => String(l.t).replace(/([.!?…])\s+/g, '$1\u0002').split('\u0002').reduce((acc, s) => { if (acc.length && (acc[acc.length - 1] + ' ' + s).length < 180) acc[acc.length - 1] += ' ' + s; else acc.push(s); return acc; }, []).forEach((t, i) => chunks.push({ s: l.s, t, pause: i === 0 })));
      let i = 0;
      const next = () => {
        if (job.cancelled) return;
        if (i >= chunks.length) { finish(); return; }
        const c = chunks[i++], cfg = V[c.s] || V.n;
        const u = new SpeechSynthesisUtterance(c.t);
        u.lang = 'de-DE'; u.rate = 0.95; u.pitch = cfg.p; if (cfg.v) u.voice = cfg.v;
        let moved = false;
        const go = ms => { if (moved) return; moved = true; clearTimeout(guard); setTimeout(next, ms); };
        const guard = setTimeout(() => go(0), 4000 + c.t.length * 110); // falls das Gerät kein Ende meldet
        u.onend = () => go(c.pause && i < chunks.length && chunks[i].pause ? 350 : 60);
        u.onerror = () => go(60);
        synth.speak(u);
      };
      try { synth.cancel(); } catch {}
      setTimeout(next, 120);
    }
  }
  /* Hinweis, solange zu Hörtexten noch keine Aufnahmen (MP3) vorhanden sind */
  const hasMp3 = a => !!DM.ttsSrc?.(fnv(a.lines.map(l => l.t).join(' ')));
  let voiceNo = 0;
  function voiceNote(s) {
    const clips = s.parts.flatMap(p => p.audio || []);
    if (!clips.length) return '';
    // the list of recordings may still be loading (page opened or reloaded here): decide once it is there
    const id = `sim-voice-${++voiceNo}`;
    Promise.resolve(DM.ttsReady).then(() => { const el = document.getElementById(id); if (el && !clips.every(hasMp3)) el.hidden = false; });
    return `<p class="dm-small sim-voice" id="${id}" hidden>🔈 Einige Hörtexte liest noch die Stimme deines Geräts vor – die Aufnahmen mit natürlichen Stimmen folgen. Am natürlichsten klingt es in Chrome oder Edge.</p>`;
  }
  const SPK = { n: 'Sprecher/in', f: 'Frau', f2: 'Frau 2', m: 'Mann', m2: 'Mann 2' };
  const transcript = a => `<div class="sim-trans">${a.lines.map(l => `<p><b>${SPK[l.s] || ''}:</b> ${e(l.t)}</p>`).join('')}</div>`;

  /* ---------- Bausteine: Material, Hörtexte, Aufgaben ---------- */
  function materialHTML(p, { local = false } = {}) {
    if (!p.material?.length) return '';
    const gapNo = k => { const it = p.items?.[k - 1]; return it ? (local ? k : it._n) : k; };
    const body = m => para(m.t).replace(/\{(\d+)\}/g, (_, k) => `<b class="sim-gap">(${gapNo(+k)})</b> ____`);
    const gaps = p.material.some(m => /\{\d+\}/.test(m.t));
    const box = gaps || p.material.length > 3 ? ' sim-mat-scroll' : '';
    return `<div class="sim-mat${box}${p.material.length > 3 ? ' sim-mat-grid' : ''}">${p.material.map(m => `<article class="sim-text">${m.h ? `<h4>${e(m.h)}</h4>` : ''}${body(m)}</article>`).join('')}</div>`;
  }
  const optsOf = (p, it) => it.opts || p.opts || [];
  function itemHTML(p, it, st, mode) {
    const opts = optsOf(p, it), n = mode === 'mini' ? it._mini : it._n;
    const chosen = st.ans[n];
    const review = mode === 'review' || (mode === 'mini' && chosen != null);
    const ok = chosen === it.a;
    const shared = !it.opts && p.opts && p.opts.length > 4;
    let ctl;
    if (shared && !review) {
      ctl = `<select class="sim-sel" data-n="${n}" aria-label="Antwort zu Aufgabe ${n}"><option value="">– wählen –</option>${opts.map((o, i) => `<option value="${i}" ${chosen === i ? 'selected' : ''}>${e(o)}</option>`).join('')}</select>`;
    } else if (shared && review) {
      ctl = `<p class="sim-rv">${chosen == null ? '<span class="sim-bad">keine Antwort</span>' : `Deine Antwort: <span class="${ok ? 'sim-good' : 'sim-bad'}">${e(opts[chosen])}</span>`}${ok ? '' : ` · Richtig: <span class="sim-good">${e(opts[it.a])}</span>`}</p>`;
    } else {
      ctl = `<div class="sim-opts${it.optImg ? ' sim-opts-pic' : ''}${opts.length === 2 ? ' sim-opts-2' : ''}" role="group">${opts.map((o, i) => {
        let c = 'sim-opt';
        if (review) { if (i === it.a) c += ' is-right'; else if (i === chosen) c += ' is-wrong'; }
        else if (i === chosen) c += ' is-on';
        const label = it.optImg ? `<img src="${LID_IMG}${e(it.optImg[i])}" alt="${e(o)}" loading="lazy"><span>${e(o)}</span>` : `<span>${e(o)}</span>`;
        return `<button type="button" class="${c}" data-n="${n}" data-i="${i}" ${review ? 'disabled' : ''} aria-pressed="${i === chosen}">${opts.length > 2 && !/^[a-z]\)/i.test(o) ? `<b>${'abcdefghijklmno'[i]}</b>` : ''}${label}</button>`;
      }).join('')}</div>`;
    }
    const img = it.img?.length ? `<figure class="sim-qimg">${it.img.map(f => `<img src="${LID_IMG}${e(f)}" alt="Abbildung zur Frage" loading="lazy">`).join('')}</figure>` : '';
    const why = review && it.why ? `<p class="sim-why">${ok && mode !== 'review' ? '✓ ' : ''}${e(it.why)}</p>` : '';
    const mark = review ? (ok ? '<span class="sim-mark is-ok" aria-label="richtig">✓</span>' : '<span class="sim-mark is-no" aria-label="falsch">✗</span>') : '';
    return `<div class="sim-item${review ? (ok ? ' rv-ok' : ' rv-no') : ''}" data-item="${n}"><p class="sim-q"><span class="sim-n">${mode === 'mini' ? it._lbl : n}</span>${mark}<span>${e(it.q || (/\{\d+\}/.test((p.material || []).map(m => m.t).join('')) ? `Lücke ${mode === 'mini' ? it._lbl : n}` : ''))}</span></p>${img}${ctl}${why}</div>`;
  }
  const playsLabel = left => left > 0 ? `noch ${left}× hören` : 'schon gehört';
  function clipHTML(p, a, ai, st, mode) {
    const key = `${p._key || 'm'}.${ai}`;
    const used = st.plays[key] || 0, max = mode === 'run' ? (p.plays || 1) : 99;
    const left = max - used;
    const label = mode === 'run' ? playsLabel(left) : '';
    return `<div class="sim-clip" data-clip="${key}" data-max="${max}"><button type="button" class="sim-play" ${left <= 0 ? 'disabled' : ''}><span aria-hidden="true">▶</span> ${e(a.h || 'Hörtext')}</button>${label ? `<small>${label}</small>` : ''}</div>`;
  }
  function partHTML(p, st, mode) {
    const items = p.items || [];
    const clipItems = new Set();
    let audio = '';
    if (p.audio?.length && p.kind !== 'write') {
      audio = `<div class="sim-audio">${p.audio.map((a, ai) => {
        const its = items.filter(it => it.au === ai); its.forEach(it => clipItems.add(it));
        return `<div class="sim-clipbox">${clipHTML(p, a, ai, st, mode)}${mode === 'review' ? `<details class="sim-det"><summary>Transkript</summary>${transcript(a)}</details>` : ''}${its.map(it => itemHTML(p, it, st, mode)).join('')}</div>`;
      }).join('')}</div>`;
    }
    const rest = items.filter(it => !clipItems.has(it));
    const shared = p.opts && p.opts.length > 4 && !items.some(it => it.opts);
    const interleave = shared && !p.audio?.length && p.material && p.material.length === rest.length && !p.material.some(m => /\{\d+\}/.test(m.t));
    const listAll = `<div class="sim-optlist"><b>Auswahl</b>${(p.opts || []).map(o => `<span>${e(o)}</span>`).join('')}</div>`;
    const optList = shared && mode !== 'review' && (interleave || p.audio?.length || !p.material?.some(m => /^[a-z]$/i.test(m.h || ''))) ? listAll : '';
    let body;
    if (interleave && mode !== 'review') {
      body = rest.map((it, i) => `<article class="sim-text">${p.material[i].h ? `<h4>${e(p.material[i].h)}</h4>` : ''}${para(p.material[i].t)}</article>${itemHTML(p, it, st, mode)}`).join('');
    } else {
      const mat = mode === 'review' && p.material?.length ? `<details class="sim-det"><summary>Text anzeigen</summary>${materialHTML(p)}</details>` : materialHTML(p, { local: mode === 'mini' });
      body = mat + rest.map(it => itemHTML(p, it, st, mode)).join('');
    }
    return optList + audio + body;
  }

  const blockTimes = m => {
    const oral = m.secs.filter(([t]) => /^Sprechen/.test(t)), wr = m.secs.filter(([t]) => !/^Sprechen/.test(t));
    const sum = a => a.reduce((x, [, min, prep]) => x + min + (prep || 0), 0);
    return oral.length ? `📝 schriftlich ${sum(wr)} Min. · 🗣 mündlich ${sum(oral)} Min.` : `⏱ ${sum(wr)} Min.`;
  };
  /* ---------- Übersicht #simulation ---------- */
  function hub() {
    const S = store();
    const card = id => {
      const m = META[id], st = S[id], last = (S[id + '_hist'] || []).slice(-1)[0];
      const status = st && !st.done ? `<span class="sim-badge">⏸ angefangen</span>` : last ? `<span class="sim-badge ${last.pass ? 'ok' : ''}">Letztes Ergebnis: ${last.pct} %</span>` : '';
      return `<a class="sim-card dm-g-${m.g}" href="/simulation/${id}/"><span class="dm-tag">${e(m.who)}</span><b>${e(m.title)}</b><span class="sim-dur">${blockTimes(m)}</span><span class="sim-tests">${id === 'lid' ? 'Fragen jedes Mal neu gemischt' : `${count(id)} Modelltests${family(id).some(v => knownTest(v)) ? ` · ${family(id).filter(v => knownTest(v)).length} schon gemacht` : ''}`}</span><span class="sim-secs">${m.secs.map(([t, min, prep]) => `<i>${e(t)} · ${min} Min.${prep ? ` (+${prep} Vorb.)` : ''}</i>`).join('')}</span>${status}</a>`;
    };
    DM.page(`${DM.crumbs([['Prüfungstraining', '#pruefung'], ['Prüfungssimulationen']])}
      <div class="dm-head"><h1>Prüfungssimulationen</h1><p class="dm-lead"><b>${ORDER.length} Prüfungen · ${TOTAL_TESTS()} Modelltests.</b> Der DTB B2 hat fünf Modelltests, der DTB B1 vier, der DTZ drei, telc B1 und telc B2 je zwei. Beim Test „Leben in Deutschland“ werden die Fragen jedes Mal neu gemischt. Alles mit der echten Zeit für jeden Prüfungsteil. Am Ende siehst du deine Punkte, ob du bestanden hättest und alle Lösungen mit Erklärung.</p></div>
      ${infoLink()}
      <div class="sim-grid">${ORDER.map(card).join('')}</div>
      <section class="dm-card sim-how"><h2>So läuft eine Simulation</h2>
        <ul class="sim-list">
          <li><b>⏱ Schriftlich und mündlich getrennt:</b> Du startest die schriftliche oder die mündliche Prüfung – ab dann läuft eine Uhr für die ganze schriftliche bzw. mündliche Prüfung. Ist die Zeit um, wird automatisch abgegeben.</li>
          <li><b>🏁 Gesamtergebnis:</b> Hast du beide Teile gemacht, siehst du, ob du die ganze Prüfung bestanden hättest.</li>
          <li><b>🔒 Wie in der Prüfung:</b> Nach der Abgabe kannst du nicht mehr zurück. Hörtexte hörst du nur so oft wie in der Prüfung.</li>
          <li><b>✍️ Schreiben:</b> mit Wortzähler. Danach vergleichst du mit dem Mustertext und bewertest dich mit einer Checkliste.</li>
          <li><b>🗣 Sprechen:</b> Die Prüferin bzw. die Partnerin wird vorgelesen. Du kannst dich aufnehmen und danach anhören.</li>
          <li><b>💾 Pause:</b> Dein Stand bleibt in diesem Browser gespeichert. Verlässt du die Seite, hält die Uhr an.</li>
        </ul>
        <p class="dm-small">Eigene Übungsaufgaben im Stil der Prüfungen – keine offiziellen Prüfungsaufgaben. Unabhängiges Angebot, nicht von g.a.s.t., telc oder BAMF. Kopfhörer und ein ruhiger Ort helfen.</p></section>
      <section class="dm-card"><h2>Erst gezielt vorbereiten?</h2><p>Für telc B1, telc B2, DTB B1 und DTB B2 gibt es Strategien für jeden Prüfungsteil, typische Fallen, Redemittel und einen 4-Wochen-Lernplan.</p><a class="dm-btn dm-btn-quiet" href="#vorbereitung">Zur gezielten Vorbereitung</a></section>`, 'sim-page');
  }

  /* ---------- Schriftliche und mündliche Prüfung ---------- */
  const isOralSec = s => s.parts.some(p => p.kind === 'speak');
  const groupIdx = (ex, g) => ex.sections.map((s, i) => i).filter(i => (g === 'oral') === isOralSec(ex.sections[i]));
  const groupMin = (ex, g) => groupIdx(ex, g).reduce((a, i) => a + ex.sections[i].minutes + (ex.sections[i].prepMinutes || 0), 0);
  const GROUP = { written: { ic: '📝', name: 'Schriftliche Prüfung' }, oral: { ic: '🗣', name: 'Mündliche Prüfung' } };
  const isBlock = st => st.mode === 'written' || st.mode === 'oral';
  const modeLabel = m => ({ full: 'Teil für Teil', written: 'schriftlich', oral: 'mündlich', single: 'einzelner Teil', paper: 'auf Papier', 'paper-hoeren': 'Hören auf Papier' }[m] || '');

  /* ---------- Startseite einer Simulation ---------- */
  async function intro(id, openChoice) {
    const direct = !!openChoice;   // came from a direct start link: "back" must skip the running exam
    let ex;
    try { ex = prepare(await load(id)); } catch { return failPage(); }
    const st = store()[id];
    const m = META[id];
    const rows = ex.sections.map((s, si) => {
      const parts = s.parts.map(p => p.kind === 'write' ? `${p.title} (Schreiben)` : p.kind === 'speak' ? p.title : `${p.title}${id === 'lid' ? '' : ` · ${(p.items || []).length} Aufg.`}`);
      return `<li class="sim-step"><span class="sim-stepno">${si + 1}</span><div><b>${e(s.title)}</b> <span class="sim-min">⏱ ${s.minutes} Min.${s.prepMinutes ? ` + ${s.prepMinutes} Min. Vorbereitung` : ''}</span><ul>${parts.map(t => `<li>${e(t)}</li>`).join('')}</ul>${ex.id === 'lid' || ex.sections.length < 2 ? '' : `<button type="button" class="dm-btn dm-btn-quiet sim-single" data-single="${si}">Nur diesen Teil üben</button>`}</div></li>`;
    }).join('');
    const running = st && !st.done;
    const parked = store()[id + '_park'];
    const curSec = running ? ex.sections[st.secs[Math.min(st.k, st.secs.length - 1)]] : null;
    const runTitle = running ? (isBlock(st) ? GROUP[st.mode].name : st.only != null ? curSec.parts[st.only].title : curSec.title) : '';
    const hist = store()[id + '_hist'] || [];
    const hasOral = groupIdx(ex, 'oral').length > 0;
    const startCard = g => {
      const idx = groupIdx(ex, g), mins = groupMin(ex, g), prep = idx.reduce((a, i) => a + (ex.sections[i].prepMinutes || 0), 0);
      const last = [...hist].reverse().find(h => h.mode === g);
      return `<div class="sim-startcard dm-card"><h3>${GROUP[g].ic} ${id === 'lid' ? 'Test „Leben in Deutschland“' : GROUP[g].name}</h3>
        <p class="sim-startmin">⏱ <b>${mins} Minuten</b>${prep ? ` <span>(davon ${prep} Min. Vorbereitung)</span>` : ''}</p>
        <ul>${idx.map(i => `<li><span>${ex.sections[i].minutes}${ex.sections[i].prepMinutes ? ` + ${ex.sections[i].prepMinutes}` : ''} Min. ·</span> ${e(ex.sections[i].title)}</li>`).join('')}</ul>
        ${last ? `<p class="dm-small">Zuletzt: <b>${last.pct} %</b> am ${new Date(last.date).toLocaleDateString('de-DE')}${resultHref(id, last) ? `<br><a class="sim-reslink" href="${resultHref(id, last)}">Ergebnis und Fehler ansehen</a>` : ''}</p>` : ''}
        ${running && st.mode === g ? '<p class="dm-small sim-startnote">Angefangen – deine Antworten sind gespeichert. Oben kannst du weitermachen.</p>'
        : parked && parked.mode === g ? `<button type="button" class="dm-btn" data-unpark>▶ Fortsetzen · ${leftTxt(parked)}</button><p class="dm-small sim-startnote">Angefangen und pausiert – deine Antworten sind gespeichert.</p>`
        : `<button type="button" class="dm-btn" data-start="${g}" aria-haspopup="true">▶ ${id === 'lid' ? 'Test' : GROUP[g].name} starten</button>${running ? `<p class="dm-small sim-startnote">Angefangen: ${e(runTitle)} (${leftTxt(st)}). Sie wird pausiert und bleibt gespeichert – du kannst sie danach fortsetzen.</p>` : ''}`}
        ${g === 'oral' && parked?.only != null ? `<details class="sim-partpick" open><summary>Nur einen Teil üben</summary><div class="sim-partbtns">${idx.flatMap(si => ex.sections[si].parts.map((p, pi) => p.kind !== 'speak' ? '' : parked?.only === pi && parked.secs[0] === si ? `<button type="button" class="dm-btn" data-unpark>▶ ${e(p.title)} fortsetzen <small>· ${leftTxt(parked)}</small></button>` : '')).join('')}</div>${ex.sections[idx[0]]?.prepMinutes ? `<p class="dm-small">Mit ${prepMin(ex.sections[idx[0]], { only: 0 })} Minuten Vorbereitung vorher.</p>` : ''}</details>` : ''}
</div>`;
    };
    const combo = combined(id, ex);
    DM.page(`${DM.crumbs([['Prüfungstraining', '#pruefung'], ['Simulationen', '#simulation'], [m.short]])}
      <div class="dm-head"><span class="dm-tag">${e(m.who)}</span><h1>Simulation: ${e(ex.title)}</h1></div>
      <div id="sim-known"></div>
      ${running ? `<aside class="dm-card sim-resume"><b>Du bist mitten in der Simulation.</b> <span>${e(runTitle)} – ${leftTxt(st)}${st.phase === 'break' ? ' (Pause vor dem nächsten Teil)' : ''}</span><div class="dm-row"><a class="dm-btn" href="#simulation/${id}/run">▶ Fortsetzen</a><button type="button" class="dm-btn dm-btn-quiet" id="sim-new">Neu beginnen</button></div></aside>` : ''}
      <h2 class="dm-vh">Prüfung starten</h2>
      <div class="sim-startgrid">${startCard('written')}${hasOral ? startCard('oral') : ''}</div>
      <div id="sim-choice"></div>
      <p class="sim-startlead">${hasOral ? 'Starte die schriftliche und die mündliche Prüfung getrennt – wie am Prüfungstag. Mit Uhr gilt <b>eine Zeit für die gesamte schriftliche bzw. mündliche Prüfung</b>; die Zeit teilst du dir selbst ein, und ist sie um, wird automatisch abgegeben. Ohne Uhr wird nichts von allein abgegeben.' : 'Mit Uhr läuft die Uhr für den gesamten Test; ist sie um, wird automatisch abgegeben. Ohne Uhr wird nichts von allein abgegeben.'}</p>
      <p class="dm-lead">${e(ex.intro)}</p>${ex.digital ? `<div class="dm-card" style="margin:16px 0"><h3>${e(ex.digital.h)}</h3><ul>${ex.digital.list.map(t => `<li>${e(t)}</li>`).join('')}</ul><p><a href="#pruefungsinfo/dtb-digital">Der DTB wird digital: Was ändert sich?</a></p></div>` : ''}
      ${testTabs(id)}
      ${id === 'lid' ? '' : `<p class="sim-testno">Du bist bei <b>Test ${testNo(id)} von ${count(base(id))}</b>.${knownTest(id) ? ' Diesen Test hast du schon gemacht.' : ''}</p>`}
      ${infoLink(id)}
      ${combo ? `<aside class="dm-card sim-combo ${combo.verdict.pass ? 'ok' : combo.verdict.open ? '' : 'no'}"><b>Gesamtergebnis (schriftlich + mündlich): ${e(combo.verdict.head)}</b>${combo.verdict.lines.map(l => `<span>${e(l)}</span>`).join('')}<small>Aus deiner letzten schriftlichen (${combo.wDate}) und mündlichen Prüfung (${combo.oDate}).</small></aside>` : ''}
      ${hasPaper(id) ? paperCard(id, ex) : ''}
      ${ruleBox(ex)}
      ${id === 'lid' ? (window.DM && DM.lidLandPicker ? DM.lidLandPicker() : '') : ''}
      ${ex.sections.length > 1 ? `<details class="sim-more dm-card"><summary>Andere Möglichkeiten: Teil für Teil oder nur einen Teil üben</summary>
        <p>Bei <b>Teil für Teil</b> mit Uhr hat jeder Prüfungsteil seine eigene Uhr, mit Pause dazwischen – oder du übst ohne Uhr. Du kannst auch nur einen einzelnen Teil üben.</p>
        <button type="button" class="dm-btn dm-btn-quiet" id="sim-go">▶ Ganze Prüfung Teil für Teil (${e(m.total)})</button>
        <ol class="sim-steps">${rows}</ol></details>` : ''}
      ${PREP.includes(base(id)) ? `<div class="dm-row sim-start"><a class="dm-btn dm-btn-quiet" href="#vorbereitung/${base(id)}">Gezielte Vorbereitung</a></div>` : ''}
      ${hist.length ? `<section class="dm-card"><h2>Deine Ergebnisse</h2><ul class="sim-hist">${hist.slice(-6).reverse().map(h => `<li><span>${new Date(h.date).toLocaleDateString('de-DE')}</span><span class="sim-hmode">${e(modeLabel(h.mode || (h.single ? 'single' : 'full')))}${h.noClock ? ' · ohne Uhr' : ''}</span><b>${h.pct} %</b><span>${h.pass === true ? '✓ bestanden' : h.pass === false && (h.mode === 'full' || !h.mode) && !h.single ? '✗ noch nicht bestanden' : h.open ? `${h.open.some(k => k === 's' || k === 'schreiben') ? 'Schreiben' : 'Sprechen'} noch nicht bewertet` : ''}</span>${resultHref(id, h) ? `<a class="sim-reslink" href="${resultHref(id, h)}" aria-label="Ergebnis vom ${new Date(h.date).toLocaleDateString('de-DE')} ansehen (${e(modeLabel(h.mode || (h.single ? 'single' : 'full')))})">Ansehen</a>` : ''}</li>`).join('')}</ul></section>` : ''}
      ${id === 'lid' ? (window.LID_QUELLE_HTML || '') + (window.LID_WARUM ? '<p class="dm-small">Erklärungen: Deutsch mit Dennis – nicht vom BAMF.</p>' : '') : '<p class="dm-small">Eigene Übungsaufgaben im Stil der Prüfung – keine offiziellen Aufgaben.</p>'}`, 'sim-page');
    /* Already finished this model test? Offer the next new one first – repeating is still possible. */
    const startOrAsk = (mode, noClock) => {
      const m = mode === 'full' ? 'written' : mode;
      const fresh = id === 'lid' ? null : family(id).find(v => v !== id && !knownTest(v, m));
      if (!fresh || !knownTest(id, m)) return begin(id, ex, mode, undefined, undefined, direct, noClock);
      const box = $('#sim-known');
      box.innerHTML = `<aside class="dm-card sim-known" role="alert"><b>Diesen Test kennst du schon.</b><p>Neu für dich: <b>Test ${testNo(fresh)}</b>. Mit neuen Aufgaben siehst du besser, was du wirklich kannst.</p><div class="dm-row"><a class="dm-btn" href="#simulation/${fresh}">Neu für dich: Test ${testNo(fresh)} ▶</a><button type="button" class="dm-btn dm-btn-quiet" id="sim-repeat">Diesen Test noch einmal machen</button></div></aside>`;
      $('#sim-repeat').onclick = () => begin(id, ex, mode, undefined, undefined, direct, noClock);
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      box.querySelector('a').focus({ preventScroll: true });
    };
    $('#sim-go')?.addEventListener('click', () => {
      const box = $('#sim-choice');
      box.innerHTML = `<aside class="dm-card sim-choicebox" role="group" aria-labelledby="sim-go-h"><h2 id="sim-go-h">Ganze Prüfung Teil für Teil: Wie möchtest du üben?</h2>
        <div class="sim-choicebtns"><button type="button" class="dm-btn" id="sim-go-free">Ohne Uhr</button><button type="button" class="dm-btn dm-btn-quiet" id="sim-go-clock">Mit Uhr</button></div>
        <p class="dm-small">Ohne Uhr gibt es keinen Zeitdruck und nichts wird von allein abgegeben.</p><p><button type="button" class="dm-btn dm-btn-quiet" id="sim-go-x">Abbrechen</button></p></aside>`;
      $('#sim-go-free').onclick = () => startOrAsk('full', true);
      $('#sim-go-clock').onclick = () => startOrAsk('full', false);
      $('#sim-go-x').onclick = () => { box.innerHTML = ''; $('#sim-go')?.focus({ preventScroll: true }); };
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      $('#sim-go-free').focus({ preventScroll: true });
    });
    /* LiD without a chosen Bundesland: ask first (3 of the 33 questions depend on it), like the LiD trainer */
    const askLand = g => {
      if (!DM.lidLand || DM.lidLand() || !window.LID_LAENDER) return false;
      const box = $('#sim-choice');
      box.innerHTML = `<section class="dm-lid-pick lid-land-pick is-ask is-need" id="lid-land"><label for="lid-land-first"><b>Wo wohnst du?</b><small>Im Test sind 3 Fragen zu deinem Bundesland.</small></label><select id="lid-land-first"><option value="">Bundesland wählen …</option>${Object.entries(window.LID_LAENDER).map(([c, l]) => `<option value="${c}">${e(l.name)}</option>`).join('')}</select></section>`;
      const sel = $('#lid-land-first');
      sel.onchange = () => {
        if (!sel.value || !DM.lidSetLand(sel.value)) return;
        const low = $('#lid-land-sel'); if (low) low.value = sel.value;
        choose(g);
      };
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      sel.focus({ preventScroll: true });
      return true;
    };
    /* Calm start: before any clock runs, ask what the learner wants (part first). */
    const choose = (g, whole) => {
      if (id === 'lid' && askLand(g)) return;
      const idx = groupIdx(ex, g), mins = groupMin(ex, g);
      const picks = ex.sections.length < 2 ? '' : idx.flatMap(si => {
        const s = ex.sections[si];
        return isOralSec(s) ? s.parts.map((p, pi) => p.kind !== 'speak' ? '' : `<button type="button" class="dm-btn dm-btn-quiet" data-cpart="${si}.${pi}">${e(p.title)}${p.minutes ? ` (${p.minutes}&nbsp;Min.)` : ''}</button>`)
          : [`<button type="button" class="dm-btn dm-btn-quiet" data-csec="${si}">${e(s.title)} (${s.minutes}&nbsp;Min.)</button>`];
      }).join('');
      // whole = came from "Modelltest … starten": the whole test stands first and is the main button
      const full = `<button type="button" class="dm-btn${picks && !whole ? ' dm-btn-quiet' : ''}" id="sim-c-free">Ganzer Test ohne Uhr</button>
          <button type="button" class="dm-btn dm-btn-quiet" id="sim-c-clock">Ganzer Test mit Uhr (${mins}&nbsp;Min.)</button>`;
      const box = $('#sim-choice');
      box.innerHTML = `<aside class="dm-card sim-choicebox" role="group" aria-labelledby="sim-ch-h"><h2 id="sim-ch-h">${id === 'lid' ? 'Test „Leben in Deutschland“' : e(GROUP[g].name)}: Wie möchtest du üben?</h2>
        <div class="sim-choicebtns">
          ${whole ? full : ''}${picks ? `<button type="button" class="dm-btn${whole ? ' dm-btn-quiet' : ''}" id="sim-c-part" aria-expanded="false" aria-controls="sim-c-parts">Nur einen Teil üben</button><div id="sim-c-parts" class="sim-partbtns" hidden>${picks}</div>` : ''}${whole ? '' : full}
        </div><p class="dm-small">Ohne Uhr gibt es keinen Zeitdruck und nichts wird von allein abgegeben. Mit Uhr läuft die Zeit wie in der Prüfung.</p>
        <p><button type="button" class="dm-btn dm-btn-quiet" id="sim-c-x">Abbrechen</button></p></aside>`;
      const pb = $('#sim-c-part');
      if (pb) pb.onclick = () => { const l = $('#sim-c-parts'); l.hidden = !l.hidden; pb.setAttribute('aria-expanded', String(!l.hidden)); if (!l.hidden) l.querySelector('button')?.focus({ preventScroll: true }); };
      $$('[data-csec]', box).forEach(b => { b.onclick = () => begin(id, ex, 'single', +b.dataset.csec, undefined, direct, true); });
      $$('[data-cpart]', box).forEach(b => { b.onclick = () => { const [si, pi] = b.dataset.cpart.split('.').map(Number); begin(id, ex, 'single', si, pi, direct, true); }; });
      $('#sim-c-free').onclick = () => startOrAsk(g, true);
      $('#sim-c-clock').onclick = () => startOrAsk(g, false);
      $('#sim-c-x').onclick = () => { box.innerHTML = ''; $(`[data-start="${g}"]`)?.focus({ preventScroll: true }); };
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (whole ? $('#sim-c-free') : pb || $('#sim-c-free')).focus({ preventScroll: true });
    };
    $$('[data-start]').forEach(b => b.addEventListener('click', () => choose(b.dataset.start)));
    if (openChoice && $(`[data-start="${openChoice}"]`)) choose(openChoice, true);
    $('#sim-new')?.addEventListener('click', ev => { const b = ev.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Wirklich? Dein Stand wird gelöscht.'; return; } delete store()[id]; save(); intro(id); });
    $$('[data-unpark]').forEach(b => b.addEventListener('click', () => unpark(id)));
    $$('[data-part]').forEach(b => b.addEventListener('click', () => { const [si, pi] = b.dataset.part.split('.').map(Number); begin(id, ex, 'single', si, pi); }));
    $$('[data-single]').forEach(b => { b.addEventListener('click', () => begin(id, ex, 'single', +b.dataset.single)); });
  }
  function ruleBox(ex) {
    const R = {
      dtz: 'Bewertet werden Hören und Lesen zusammen (45 Punkte), Schreiben (20) und Sprechen (100). Für B1: ab 33 Punkten in Hören/Lesen, ab 15 im Schreiben, ab 75 im Sprechen. Seit 1.11.2026 gilt für B1: Sprechen B1, ein weiterer Teil B1 und der dritte Teil mindestens A2. Ein leeres Blatt beim Schreiben reicht also nicht mehr.',
      telc: 'Insgesamt 300 Punkte. Bestanden hast du mit mindestens 60 % in der schriftlichen Prüfung (135 von 225 Punkten) und mindestens 60 % in der mündlichen Prüfung (45 von 75 Punkten).',
      dtb: 'Insgesamt 240 Punkte, je 60 für Lesen, Hören, Schreiben und Sprechen. Bestanden: mindestens 144 Punkte (60 %), dabei in drei Fertigkeiten mindestens 60 % und in der schwächsten mindestens 40 %.',
      lid: '33 Fragen, 60 Minuten. Mit mindestens 15 richtigen Antworten ist der Test bestanden (Orientierungskurs). Für die Einbürgerung brauchst du mindestens 17 richtige Antworten.'
    };
    return `<aside class="dm-card sim-rule"><b>So wird bewertet</b><p>${e(R[ex.rule])}</p></aside>`;
  }
  function failPage() {
    DM.page(`${DM.crumbs([['Prüfungstraining', '#pruefung'], ['Simulationen', '#simulation'], ['Fehler']])}<div class="dm-head"><h1>Die Simulation lädt nicht.</h1><p class="dm-lead">Bitte prüfe deine Internetverbindung und lade die Seite neu.</p></div><a class="dm-btn" href="#simulation">Zur Übersicht</a>`);
  }

  /* ---------- Ablauf ---------- */
  /* A running exam is parked (paused, kept) when another one is started, so the written
     and the oral part can be done in any order without losing answers. One parking slot. */
  function park(id) {
    const st = store()[id];
    if (st && !st.done) { st.paused = true; store()[id + '_park'] = st; }
    keepResult(id);
    delete store()[id];
  }
  /* replace: from a direct start link (#simulation/<id>/schriftlich) – "back" must not land on the start link again */
  const goRun = (id, replace) => { const h = `#simulation/${id}/run`; if (replace) location.replace(h); else location.hash = h; };
  function unpark(id, replace) {
    const p = store()[id + '_park']; if (!p) return;
    const st = store()[id];
    keepResult(id);
    delete store()[id + '_park'];
    if (st && !st.done) { st.paused = true; store()[id + '_park'] = st; }
    store()[id] = p; save();
    goRun(id, replace);
  }
  function begin(id, ex, mode, si, only, replace, noClock) {
    stopAll();
    park(id);
    const secs = mode === 'full' ? ex.sections.map((_, i) => i) : mode === 'written' || mode === 'oral' ? groupIdx(ex, mode) : [si];
    const st = { v: 1, mode, secs, k: 0, left: 0, phase: '', ans: {}, write: {}, rate: {}, plays: {}, prompt: {}, notes: {}, started: Date.now(), done: false };
    if (only != null) st.only = only;
    if (noClock) st.noClock = true;
    if (id === 'lid') { st.lidQs = lidPick(); }
    if (isBlock(st)) { st.phase = 'work'; st.left = groupMin(ex, mode) * 60; st.total = st.left; }
    else startSection(ex, st);
    store()[id] = st; save();
    goRun(id, replace);
  }
  /* Direct start from the exam overview (#pruefung): #simulation/<id>/schriftlich | /muendlich.
     A started exam of the same kind is continued, not restarted. */
  async function direct(id, g) {
    let ex;
    try { ex = prepare(await load(id)); } catch { return failPage(); }
    if (!groupIdx(ex, g).length) return intro(id);
    const st = store()[id], parked = store()[id + '_park'];
    if (st && !st.done && st.mode === g) return goRun(id, true);
    if (parked && parked.mode === g) return unpark(id, true);
    return intro(id, g);   // calm start: choice first, the clock only runs after it
  }
  /* single speaking/writing part (st.only = part index within the one section) */
  const onlyOK = (st, pi) => st.only == null || pi === st.only;
  const secParts = (s, st) => s.parts.filter((p, pi) => onlyOK(st, pi));
  const workMin = (s, st) => st.only != null && s.parts[st.only]?.minutes ? s.parts[st.only].minutes : s.minutes;
  const prepMin = (s, st) => !s.prepMinutes ? 0 : st.only != null ? Math.max(5, Math.round(s.prepMinutes / s.parts.length)) : s.prepMinutes;
  function startSection(ex, st) {
    const s = ex.sections[st.secs[st.k]];
    if (prepMin(s, st)) { st.phase = 'prep'; st.left = prepMin(s, st) * 60; }
    else { st.phase = 'work'; st.left = workMin(s, st) * 60; }
  }
  let timer = null, lastTick = 0, cur = null;
  function stopAll() { clearInterval(timer); timer = null; stopAudio(); stopRec(); cur = null; closeAsk(); $('#sim-pausebox')?.remove(); main()?.removeAttribute('inert'); }
  window.addEventListener('hashchange', () => {
    if (cur && !/^#simulation\/[^/]+\/run/.test(location.hash)) { save(); stopAll(); }
    stopAudio();
    if (!/^#\/?(simulation|vorbereitung)(\/|$)/.test(location.hash)) { const m = main(); if (m) { m.onclick = null; m.onchange = null; m.oninput = null; } miniCtx = null; }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && cur) save(); });

  async function run(id) {
    let ex;
    try { ex = await load(id); } catch { return failPage(); }
    const st = store()[id];
    if (!st || st.done) { location.replace(`#simulation/${id}`); return; }
    if (id === 'lid') ex = lidExam(st); else prepare(ex);
    stopAll();
    cur = { id, ex, st };
    draw();
  }
  function draw() {
    if (isBlock(cur.st)) return drawBlock();
    const { id, ex, st } = cur;
    const s = ex.sections[st.secs[st.k]];
    const total = st.secs.length;
    if (st.phase === 'break') return drawBreak();
    const isPrep = st.phase === 'prep';
    const parts = secParts(s, st);
    const chips = parts.map((p, pi) => `<a href="#" data-goto="sim-p${pi}" class="sim-chip">${e(shortTitle(p.title))}<small data-count="${pi}"></small></a>`).join('');
    DM.page(`<div class="sim-bar" role="region" aria-label="Prüfungsuhr">
        <div class="sim-bar-t"><small>${e(META[id].short)} · ${total > 1 ? `Teil ${st.k + 1} von ${total}` : 'einzelner Teil'}</small><b>${isPrep ? 'Vorbereitung: ' : ''}${e(st.only != null ? parts[0].title : s.title)}</b></div>
        ${st.noClock ? '' : '<button type="button" class="sim-pausebtn" id="sim-pause" aria-label="Pause – Uhr anhalten" title="Pause">⏸</button>'}
        ${st.noClock ? '<div class="sim-clock sim-noclock" id="sim-clock">ohne Uhr</div>' : `<div class="sim-clock" id="sim-clock" aria-live="off">${mmss(st.left)}</div>`}
        <button type="button" class="dm-btn sim-submit" id="sim-submit">${isPrep ? 'Vorbereitung beenden' : 'Abgeben'}</button>
      </div>
      ${parts.length > 1 && !isPrep ? `<nav class="sim-chips" aria-label="Teile">${chips}</nav>` : ''}
      ${s.note && !isPrep ? `<p class="sim-note">${e(s.note)}</p>` : ''}${isPrep ? '' : voiceNote(s)}
      ${isPrep ? `<aside class="dm-card sim-rule"><b>Vorbereitungszeit (${prepMin(s, st)} Min.)</b><p>Lies alle Aufgaben und mach dir Notizen. In der Prüfung darfst du die Notizen benutzen – aber keine ganzen Sätze vorlesen. Danach beginnt das Gespräch.</p></aside>` : ''}
      <div class="sim-parts" data-nocheck>${parts.map((p, pi) => `<section class="sim-part" id="sim-p${pi}" data-key="${p._key}"><h2>${e(p.title)}${p.kind === 'speak' ? ` <small>ca. ${p.minutes} Min.</small>` : ''}</h2><p class="sim-instr">${e(instrOf(p))}</p>${p.kind === 'write' ? writeHTML(p, st) : p.kind === 'speak' ? speakHTML(p, st, isPrep) : partHTML(p, st, 'run')}</section>`).join('')}</div>
      <div class="sim-end"><button type="button" class="dm-btn" id="sim-submit2">${isPrep ? 'Vorbereitung beenden – Gespräch beginnen' : `${e(s.title)} abgeben`}</button><p class="dm-small" id="sim-open"></p></div>`, 'sim-page sim-run');
    bindRun();
    counts();
    stickTop();
    tickStart();
  }
  /* Schriftliche bzw. mündliche Prüfung: alle Teile auf einer Seite, eine Uhr für alles */
  function drawBlock() {
    const { id, ex, st } = cur;
    const g = GROUP[st.mode], secs = st.secs.map(i => ex.sections[i]);
    const name = id === 'lid' ? 'Test „Leben in Deutschland“' : g.name;
    const plan = secs.length > 1 ? `<p class="sim-note">⏱ <b>${st.noClock ? `Richtwert ${Math.round(st.total / 60)} Minuten` : `Gesamtzeit ${Math.round(st.total / 60)} Minuten`}</b> – ${st.noClock ? 'ohne Uhr: nimm dir Zeit' : 'teile sie dir selbst ein'}. Empfehlung wie in der Prüfung: ${secs.map(s => `${e(s.title)} ${s.minutes}${s.prepMinutes ? ` (+${s.prepMinutes} Vorbereitung)` : ''} Min.`).join(' · ')}</p>` : '';
    const prepBox = st.mode === 'oral' && secs.some(s => s.prepMinutes) ? `<aside class="dm-card sim-rule"><b>Erst vorbereiten, dann sprechen</b><p>Die ersten ${secs.reduce((a, s) => a + (s.prepMinutes || 0), 0)} Minuten sind Vorbereitungszeit: Lies alle Aufgaben und schreib Stichpunkte in die Notizfelder. Danach führst du die Gespräche – die Notizen darfst du benutzen, aber keine ganzen Sätze vorlesen.</p></aside>` : '';
    const chips = st.secs.flatMap(si => ex.sections[si].parts.map((p, pi) => `<a href="#" data-goto="sim-p${si}-${pi}" class="sim-chip">${e(shortTitle(p.title))}<small data-count="${si}-${pi}"></small></a>`)).join('');
    const body = st.secs.map(si => {
      const s = ex.sections[si];
      return `<div class="sim-blocksec">${secs.length > 1 ? `<h2 class="sim-sechead">${e(s.title)} <small>empfohlen ${s.minutes}${s.prepMinutes ? ` + ${s.prepMinutes}` : ''} Min.</small></h2>` : ''}${s.note ? `<p class="sim-note">${e(s.note)}</p>` : ''}${voiceNote(s)}
        ${s.parts.map((p, pi) => `<section class="sim-part" id="sim-p${si}-${pi}" data-key="${p._key}"><h2>${e(p.title)}${p.kind === 'speak' ? ` <small>ca. ${p.minutes} Min.</small>` : ''}</h2><p class="sim-instr">${e(instrOf(p))}</p>${p.kind === 'write' ? writeHTML(p, st) : p.kind === 'speak' ? speakHTML(p, st, false, !!s.prepMinutes) : partHTML(p, st, 'run')}</section>`).join('')}</div>`;
    }).join('');
    DM.page(`<div class="sim-bar" role="region" aria-label="Prüfungsuhr">
        <div class="sim-bar-t"><small>${e(META[id].short)} · ${g.ic} ${st.noClock ? 'ohne Uhr' : `Gesamtzeit ${Math.round(st.total / 60)} Min.`}</small><b>${e(name)}</b></div>
        ${st.noClock ? '' : '<button type="button" class="sim-pausebtn" id="sim-pause" aria-label="Pause – Uhr anhalten" title="Pause">⏸</button>'}
        ${st.noClock ? '<div class="sim-clock sim-noclock" id="sim-clock">ohne Uhr</div>' : `<div class="sim-clock" id="sim-clock" aria-live="off">${mmss(st.left)}</div>`}
        <button type="button" class="dm-btn sim-submit" id="sim-submit">Abgeben</button>
      </div>
      <div class="sim-progress" aria-hidden="true"><i id="sim-prog"></i></div>
      ${st.mode === 'written' && hasPaper(id) ? pdfLinks(id) : ''}
      ${chips && st.secs.reduce((a, si) => a + ex.sections[si].parts.length, 0) > 1 ? `<nav class="sim-chips" aria-label="Teile">${chips}</nav>` : ''}
      ${plan}${prepBox}
      <div class="sim-parts" data-nocheck>${body}</div>
      <div class="sim-end"><button type="button" class="dm-btn" id="sim-submit2">${e(name)} abgeben</button><p class="dm-small" id="sim-open"></p></div>`, 'sim-page sim-run');
    bindRun();
    counts();
    stickTop();
    tickStart();
  }
  /* „Lücken 1–10“ in der Anweisung an die echte Nummerierung anpassen (z. B. 21–30) */
  function instrOf(p) {
    const its = p.items || [];
    if (!its.length || its[0]._n === 1) return p.instr;
    const a = its[0]._n, b = its[its.length - 1]._n;
    return String(p.instr).replace(/\b1\s*[–-]\s*(\d+)\b/g, (m, n) => +n === its.length ? `${a}–${b}` : m);
  }
  function stickTop() {
    const h = document.querySelector('header.dm-header');
    const top = h && getComputedStyle(h).position === 'sticky' ? Math.round(h.getBoundingClientRect().height) : 0;
    main()?.style.setProperty('--sim-top', top + 'px');
  }
  const shortTitle = t => String(t).replace(/^(Leseverstehen|Hörverstehen|Sprachbausteine)\s+/i, (m, a) => ({ leseverstehen: 'Lesen ', hörverstehen: 'Hören ', sprachbausteine: 'SB ' }[a.toLowerCase()])).replace(/:.*$/, '').slice(0, 24);
  function drawBreak() {
    const { id, ex, st } = cur;
    const prev = ex.sections[st.secs[st.k - 1]], next = ex.sections[st.secs[st.k]];
    DM.page(`<div class="sim-break dm-card"><p class="sim-big">✓</p><h1>${e(prev.title)} abgegeben</h1>
      <p class="dm-lead">Als Nächstes: <b>${e(next.title)}</b> – ${next.minutes} Minuten${next.prepMinutes ? ` (vorher ${next.prepMinutes} Minuten Vorbereitung)` : ''}.</p>
      ${next.parts.some(p => p.audio) ? `<p>🎧 Setz am besten Kopfhörer auf. Jeden Hörtext darfst du nur so oft hören wie in der Prüfung.</p>${voiceNote(next)}` : ''}
      ${next.parts.some(p => p.kind === 'speak') ? '<p>🗣 Die Prüferin bzw. Partnerin wird vorgelesen. Sprich laut – am besten nimmst du dich auf.</p>' : ''}
      <p class="dm-small">Die Uhr startet erst, wenn du weitermachst. Kurze Pause? Trink etwas Wasser.</p>
      <button type="button" class="dm-btn" id="sim-next">Weiter: ${e(next.title)}</button></div>`, 'sim-page');
    $('#sim-next').onclick = () => { startSection(ex, st); save(); draw(); };
  }
  /* ---------- Pause ---------- */
  function pauseRun() {
    if (!cur || cur.st.paused) return;
    const { st } = cur;
    clearInterval(timer); timer = null;
    stopAudio(); stopRec();
    st.paused = true; st.pauses = (st.pauses || 0) + 1; st.pauseAt = Date.now();
    save(); showPause();
  }
  function showPause() {
    $('#sim-pausebox')?.remove();
    const { st } = cur;
    const box = document.createElement('div');
    box.id = 'sim-pausebox'; box.className = 'sim-pausebox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'sim-pause-h');
    box.innerHTML = `<div class="sim-pausecard dm-card"><p class="sim-big" aria-hidden="true">⏸</p><h2 id="sim-pause-h">Pause</h2>
      <p>Die Uhr ist angehalten bei <b>${mmss(st.left)}</b>. Deine Antworten sind gespeichert – du kannst die Seite auch schließen und später weitermachen.</p>
      <p class="dm-small">Ein unterbrochener Hörtext zählt nicht als gehört. In der echten Prüfung gibt es keine Pause – im Ergebnis steht, wie oft du pausiert hast.</p>
      <button type="button" class="dm-btn" id="sim-resume">▶ Weiter</button></div>`;
    document.body.append(box);
    main()?.setAttribute('inert', '');
    const r = $('#sim-resume'); r.onclick = resumeRun; r.focus();
  }
  function resumeRun() {
    if (!cur) return;
    const { st } = cur;
    st.paused = false; delete st.pauseAt; save();
    $('#sim-pausebox')?.remove(); main()?.removeAttribute('inert');
    const y = scrollY; draw(); scrollTo(0, y);
  }
  function tickStart() {
    clearInterval(timer);
    if (cur?.st.noClock) { cur.st.paused = false; timer = null; return; }   // no clock: nothing runs, nothing is submitted by itself
    if (cur?.st.paused) { paintClock(); showPause(); return; }
    lastTick = Date.now(); let n = 0;
    timer = setInterval(() => {
      if (!cur) return;
      const now = Date.now(), d = Math.floor((now - lastTick) / 1000);
      if (d < 1) return;
      lastTick += d * 1000;
      cur.st.left = Math.max(0, cur.st.left - d);
      paintClock();
      if (++n % 5 === 0) save();
      if (cur.st.left <= 0) timeUp();
    }, 250);
    paintClock();
  }
  function paintClock() {
    const c = $('#sim-clock'); if (!c || !cur || cur.st.noClock) return;
    const l = cur.st.left;
    c.textContent = mmss(l);
    const pr = $('#sim-prog'); if (pr && cur.st.total) pr.style.width = Math.max(0, Math.min(100, 100 - l / cur.st.total * 100)) + '%';
    c.classList.toggle('is-warn', l <= 300 && l > 60);
    c.classList.toggle('is-alarm', l <= 60);
    if (l === 300 || l === 60) toast(l === 300 ? 'Noch 5 Minuten.' : 'Noch 1 Minute.');
  }
  function timeUp() {
    const { st } = cur;
    clearInterval(timer);
    if (st.phase === 'prep') { toast('Die Vorbereitungszeit ist vorbei. Jetzt beginnt das Gespräch.'); endPrep(); return; }
    toast(isBlock(st) ? `Die Zeit ist um. ${GROUP[st.mode].name} wurde abgegeben.` : 'Die Zeit ist um. Dieser Teil wurde abgegeben.');
    finishSection();
  }
  function endPrep() {
    const { ex, st } = cur; const s = ex.sections[st.secs[st.k]];
    st.phase = 'work'; st.left = workMin(s, st) * 60; save(); draw();
  }
  // written parts handed in without a single answer or word: no step in the course
  function handedInEmpty(ex, st) {
    const ps = st.secs.flatMap(si => ex.sections[si].parts).filter(p => (p.items || []).length || p.kind === 'write');
    return ps.length > 0 && !ps.some(p => (p.items || []).some(it => st.ans[it._n] != null) || words(st.write[p._key]?.text) > 0);
  }
  function finishSection() {
    const { id, ex, st } = cur;
    stopAudio(); stopRec(); closeAsk();
    st.k = isBlock(st) ? st.secs.length : st.k + 1;
    if (st.k >= st.secs.length) {
      st.done = true; st.finished = Date.now();
      markDone(id, st.mode);
      const r = score(ex, st);
      const hist = store()[id + '_hist'] ||= [];
      hist.push({ date: st.finished, mode: st.mode, noClock: !!st.noClock, pauses: st.pauses || 0, pct: r.pct, pass: r.verdict ? (r.verdict.pass ?? null) : null, single: st.mode === 'single', sk: skMap(r.sk), ...openMap(r) });
      if (hist.length > 20) hist.splice(0, hist.length - 20);
      save(); clearInterval(timer); cur = null;
      if (st.mode !== 'single' && !handedInEmpty(ex, st)) { try { window.DMKurs?.complete?.('simulation/' + id); } catch { /* the course is optional here */ } }
      location.hash = `#simulation/${id}/ergebnis`;
      return;
    }
    st.phase = 'break'; save(); clearInterval(timer); draw();
  }
  /* parts on the page with the id suffix of their <section id="sim-p…"> */
  function partList() {
    const { ex, st } = cur;
    return isBlock(st) ? st.secs.flatMap(si => ex.sections[si].parts.map((p, pi) => [p, `${si}-${pi}`])) : secParts(ex.sections[st.secs[st.k]], st).map((p, pi) => [p, String(pi)]);
  }
  /* What is still missing: unanswered tasks, empty or very short texts. Speaking cannot be checked. */
  function missing() {
    const { st } = cur;
    return partList().flatMap(([p, k]) => {
      const its = p.items || [], open = its.filter(it => st.ans[it._n] == null);
      if (open.length) return [{ p, k, open: open.length, n: open[0]._n, text: open.length === its.length ? 'noch nichts beantwortet' : `${open.length} Aufgabe${open.length === 1 ? '' : 'n'} ohne Antwort` }];
      if (p.kind !== 'write') return [];
      const w = words(st.write[p._key]?.text);
      if (!w) return [{ p, k, empty: true, text: 'noch kein Text' }];
      return p.minWords && w < p.minWords * 0.5 ? [{ p, k, text: `erst ${w} ${w === 1 ? 'Wort' : 'Wörter'} (${p.minStrict ? 'mindestens' : 'Richtwert ca.'} ${p.minWords})` }] : [];
    });
  }
  function counts() {
    if (!cur) return;
    const { st } = cur;
    partList().forEach(([p, k]) => {
      const its = p.items || [], el = $(`[data-count="${k}"]`);
      if (el) el.textContent = its.length ? ` ${its.filter(it => st.ans[it._n] != null).length}/${its.length}` : p.kind === 'write' ? ` ${words(st.write[p._key]?.text)} W.` : '';
    });
    const o = $('#sim-open'); if (!o) return;
    if (st.phase === 'prep') { o.textContent = ''; return; }
    const miss = missing(), open = miss.reduce((a, x) => a + (x.open || 0), 0), empty = miss.filter(x => x.empty).length;
    o.textContent = [open ? `Noch ${open} Aufgabe${open === 1 ? '' : 'n'} ohne Antwort.` : '', empty ? (empty === 1 ? 'Ein Text ist noch leer.' : `${empty} Texte sind noch leer.`) : ''].filter(Boolean).join(' ')
      || (miss.length ? (miss.length === 1 ? 'Dein Text ist noch sehr kurz.' : 'Deine Texte sind noch sehr kurz.') : partList().some(([p]) => p.items?.length || p.kind === 'write') ? 'Alle Aufgaben beantwortet.' : '');
  }
  function closeAsk(back) {
    const box = $('#sim-ask'); if (!box) return;
    box.remove(); main()?.removeAttribute('inert'); document.body.classList.remove('sim-asking');
    if (back) back.focus({ preventScroll: true });
  }
  /* Something is missing: say what, offer the way there. The clock keeps running, as in the exam. */
  function askSubmit(miss, btn) {
    closeAsk();
    const box = document.createElement('div');
    box.id = 'sim-ask'; box.className = 'sim-pausebox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'sim-ask-h');
    const short = miss.every(x => !x.open && !x.empty), one = miss.length === 1;   // short: only texts that are too short
    const head = !short ? 'Es fehlt noch etwas' : one ? 'Dein Text ist noch sehr kurz' : 'Deine Texte sind noch sehr kurz';
    const lead = `${short ? 'Für einen sehr kurzen Text gibt es nur wenige Punkte.' : 'Ohne Antwort gibt es keinen Punkt.'} ${one ? 'Tippe unten auf den Teil, dann kommst du direkt dorthin.' : 'Tippe auf einen Teil, dann kommst du direkt dorthin.'}`;
    box.innerHTML = `<div class="sim-pausecard sim-askcard dm-card" tabindex="-1"><h2 id="sim-ask-h">${head}</h2>
      <p>${lead}</p>
      <ul>${miss.map((x, i) => `<li><button type="button" data-miss="${i}"><b>${e(x.p.title.replace(/:.*$/, ''))}</b><span>${e(x.text)}</span></button></li>`).join('')}</ul>
      ${cur.st.noClock ? '' : '<p class="dm-small">Die Uhr läuft weiter.</p>'}
      <button type="button" class="dm-btn" id="sim-ask-back">Weiter bearbeiten</button>
      <button type="button" class="dm-btn dm-btn-quiet" id="sim-ask-go">Trotzdem abgeben</button></div>`;
    document.body.append(box); document.body.classList.add('sim-asking');   // time warning moves to the top, away from the buttons
    main()?.setAttribute('inert', '');
    $('#sim-ask-back').onclick = () => closeAsk(btn);
    $('#sim-ask-go').onclick = () => { closeAsk(); if (cur) finishSection(); };
    $$('[data-miss]', box).forEach(b => { b.onclick = () => {
      const x = miss[+b.dataset.miss], sec = $('#sim-p' + x.k);
      closeAsk();
      const item = x.n != null ? sec?.querySelector(`[data-item="${x.n}"]`) : null, field = item ? item.querySelector('button,select') : sec?.querySelector('textarea');
      (item || field || sec)?.scrollIntoView({ block: 'center' });
      field?.focus({ preventScroll: true });
    }; });
    box.onkeydown = ev => {
      if (ev.key === 'Escape') { ev.preventDefault(); closeAsk(btn); return; }
      if (ev.key !== 'Tab') return;
      const all = $$('button', box), first = all[0], last = all[all.length - 1];
      if (ev.shiftKey && (document.activeElement === first || !all.includes(document.activeElement))) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    };
    $('#sim-ask-back').focus({ preventScroll: true });
  }
  function bindRun() {
    const m = main();
    const submit = btn => {
      const { st } = cur;
      if (st.phase === 'prep') { endPrep(); return; }
      const miss = missing();
      if (miss.length) { askSubmit([...miss.filter(x => x.empty), ...miss.filter(x => !x.empty)], btn); return; }   // empty texts first: they cost the most points
      if (!btn.dataset.sure) {
        const btns = $$('#sim-submit,#sim-submit2'), old = btns.map(b => b.textContent);
        btns.forEach(b => { b.dataset.sure = 1; b.textContent = 'Wirklich abgeben?'; b.classList.add('dm-btn-sun'); });
        setTimeout(() => btns.forEach((b, i) => { if (!b.isConnected) return; delete b.dataset.sure; b.textContent = old[i]; b.classList.remove('dm-btn-sun'); }), 5000);
        return;
      }
      finishSection();
    };
    const pb = $('#sim-pause'); if (pb) pb.onclick = pauseRun;
    $('#sim-submit').onclick = ev => submit(ev.currentTarget);
    $('#sim-submit2').onclick = ev => submit(ev.currentTarget);
    m.onclick = ev => {
      const t = ev.target;
      const go = t.closest('[data-goto]');
      if (go) { ev.preventDefault(); $('#' + go.dataset.goto)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      const opt = t.closest('.sim-opt');
      if (opt && !opt.disabled) { choose(+opt.dataset.n, +opt.dataset.i, opt); return; }
      const play = t.closest('.sim-play');
      if (play && !play.disabled) { playClip(play); return; }
      const ask = t.closest('.sim-ask');
      if (ask) { askNext(ask); return; }
      const rec = t.closest('.sim-recbtn');
      if (rec) { toggleRec(rec); return; }
    };
    m.onchange = ev => {
      const t = ev.target;
      if (t.matches('.sim-sel')) { choose(+t.dataset.n, t.value === '' ? null : +t.value); }
      if (t.matches('[data-wopt]')) { const key = t.dataset.wopt; (cur.st.write[key] ||= {}).opt = +t.value; save(); $$(`[data-wtask="${key}"]`).forEach(el => { el.hidden = +el.dataset.i !== +t.value; }); }
    };
    m.oninput = ev => {
      const t = ev.target;
      if (t.matches('[data-w]')) { const key = t.dataset.w; (cur.st.write[key] ||= {}).text = t.value; const wc = $(`[data-wc="${key}"]`); if (wc) wc.textContent = words(t.value); throttleSave(); counts(); }
      if (t.matches('[data-notes]')) { cur.st.notes[t.dataset.notes] = t.value; throttleSave(); }
    };
  }
  let sv = null; const throttleSave = () => { clearTimeout(sv); sv = setTimeout(save, 800); };
  function choose(n, i, btn) {
    const { st } = cur;
    if (i == null) delete st.ans[n]; else st.ans[n] = i;
    if (btn) $$(`.sim-opt[data-n="${n}"]`).forEach(b => { const on = +b.dataset.i === i; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    throttleSave(); counts();
  }
  function findClip(ex, key) { const [si, pi, ai] = key.split('.').map(Number); return ex.sections[si]?.parts[pi]?.audio?.[ai]; }
  function playClip(btn) {
    const box = btn.closest('.sim-clip'), key = box.dataset.clip, max = +box.dataset.max;
    const ctx = cur || miniCtx; if (!ctx) return;
    // button + label of a text that is not running (any more)
    const rest = b => {
      const bx = b.closest('.sim-clip'), mx = +bx.dataset.max, left = mx - (ctx.st.plays[bx.dataset.clip] || 0), sm = bx.querySelector('small');
      b.classList.remove('is-playing'); b.firstElementChild.textContent = '▶';
      if (mx < 99) { b.disabled = left <= 0; if (sm) sm.textContent = playsLabel(left); }
    };
    if (btn.classList.contains('is-playing')) { stopAudio(); rest(btn); return; }
    const a = ctx.clip ? ctx.clip(key) : findClip(ctx.ex, key); if (!a) return;
    const st = ctx.st;
    $$('.sim-play.is-playing').forEach(rest);
    btn.classList.add('is-playing'); btn.firstElementChild.textContent = '■';
    const small = box.querySelector('small');
    // a text counts as heard only when it has run to the end: stop, pause, another page or a reload do not use it up
    playLines(a.lines, () => {
      st.plays[key] = (st.plays[key] || 0) + 1; if (cur) save();
      rest(btn);
    });
    if (small && max < 99) small.textContent = 'läuft …';
  }

  /* ---------- Schreiben ---------- */
  function writeHTML(p, st) {
    const w = st.write[p._key] || {};
    const sel = w.opt ?? 0;
    const audio = p.audio?.length ? `<div class="sim-audio">${p.audio.map((a, ai) => `<div class="sim-clipbox">${clipHTML(p, a, ai, st, 'run')}</div>`).join('')}</div>` : '';
    const choose = p.options.length > 1 ? `<fieldset class="sim-wchoose"><legend>Wähle eine Aufgabe</legend>${p.options.map((o, i) => `<label><input type="radio" name="w-${p._key}" value="${i}" data-wopt="${p._key}" ${i === sel ? 'checked' : ''}> ${e(o.h || `Aufgabe ${'AB'[i]}`)}</label>`).join('')}</fieldset>` : '';
    const tasks = p.options.map((o, i) => `<div class="sim-wtask dm-card" data-wtask="${p._key}" data-i="${i}" ${i === sel ? '' : 'hidden'}>${o.h && p.options.length > 1 ? `<h3>${e(o.h)}</h3>` : ''}${o.situation ? `<div class="sim-situation">${para(o.situation)}</div>` : ''}${para(o.task)}${o.points?.length ? `<ul class="sim-points">${o.points.map(x => `<li>${e(x)}</li>`).join('')}</ul>` : ''}</div>`).join('');
    return `${materialHTML(p)}${audio}${choose}${tasks}
      <label class="sim-wlabel" for="w-${p._key}">Dein Text</label>
      <textarea id="w-${p._key}" class="sim-textarea" data-w="${p._key}" rows="12" spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="sentences">${e(w.text || '')}</textarea>
      <p class="sim-wc">Wörter: <b data-wc="${p._key}">${words(w.text)}</b>${p.minWords ? ` · ${p.minStrict ? 'mindestens' : 'Richtwert ca.'} ${p.minWords}` : ''}</p>`;
  }

  /* ---------- Sprechen ---------- */
  const recs = {}, recTexts = {};
  const recId = (id, st, key) => `${id || ''}-${st?.started || ''}-${key}`;   // a recording belongs to one run of one test
  let recorder = null, recKey = null, recChunks = [], recMit = null;
  function stopRec() { try { recorder?.state === 'recording' && recorder.stop(); } catch {} }
  function bindMit(box) {
    const ta = box.querySelector('.sim-mittext'); if (!ta) return;
    ta.oninput = () => { const t = recTexts[ta.dataset.mit]; if (t) { t.edit = ta.value; t.edited = true; } };
    window.DMSchreibcheck?.attach(ta);
  }
  function mitBox(id, ended) {
    const M = window.DMMitschrift, t = recTexts[id];
    if (!t) return '';
    if (!ended && !M?.ok) return '<p class="dm-small">Aufnahme läuft … Nach dem Stoppen erscheint hier dein Text.</p>';
    if (ended && t.busy && !t.fin) return '<p class="dm-small" role="status">🔍 Dein Text wird erkannt …</p>';
    if (!ended) return `<b>Mitschrift</b><p aria-live="polite">${e(t.fin)} <i>${e(t.live || (t.fin ? '' : 'Sprich jetzt – hier erscheint, was du sagst …'))}</i></p>`;
    return t.fin ? `${t.busy ? '<p class="dm-small" role="status">🔍 Genauere Erkennung läuft …</p>' : ''}<label for="mit-${id.replace(/[^\w-]/g, '_')}"><b>Das hast du gesagt</b></label><p class="dm-small">💬 ${M.words(t.fin)} Wörter · Stimmt ein Wort nicht? Dann hast du es vielleicht undeutlich gesprochen – du kannst es hier verbessern.</p><textarea id="mit-${id.replace(/[^\w-]/g, '_')}" class="sim-textarea sim-mittext" data-speech="1" data-mit="${e(id)}" rows="3">${e(t.edit ?? M.nice(t.fin))}</textarea>`
      : '<p class="dm-small">Ich habe leider nichts verstanden. Sprich lauter und näher am Mikrofon.</p>';
  }
  async function toggleRec(btn) {
    const key = btn.dataset.rec;
    if (recorder && recorder.state === 'recording') { const same = recKey === key; stopRec(); if (same) return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { toast('Aufnehmen geht in diesem Browser leider nicht.'); return; }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { toast('Kein Zugriff auf das Mikrofon.'); return; }
    recChunks = []; recKey = key;
    recorder = new MediaRecorder(stream);
    const tid = recId(cur?.id, cur?.st, key); recTexts[tid] = { fin: '', live: '' }; let recOn = true;
    const showMit = () => { const b = $(`[data-mitbox="${key}"]`); if (b) { b.innerHTML = mitBox(tid, !recOn); bindMit(b); } };
    try { recMit?.stop(); } catch {}
    recMit = window.DMMitschrift?.start((fin, live) => { const T = recTexts[tid]; if (T.busy || T.whisperDone) return; T.fin = fin; T.live = recOn ? live : ''; showMit(); }) || null;
    showMit();
    recorder.ondataavailable = ev => ev.data.size && recChunks.push(ev.data);
    recorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      recOn = false; try { recMit?.stop(); } catch {} recMit = null;
      const blob = new Blob(recChunks, { type: recorder.mimeType || 'audio/webm' });
      const T = recTexts[tid] || (recTexts[tid] = { fin: '', live: '' }); T.live = '';
      if (window.DMMitschrift?.whisper) { T.busy = true; window.DMMitschrift.whisper(blob).then(w => { if (w && !T.edited) { T.fin = w; T.whisperDone = true; delete T.edit; } }).catch(() => {}).finally(() => { T.busy = false; showMit(); }); }
      showMit();
      const url = URL.createObjectURL(blob);
      recs[tid] = url;
      const box = $(`[data-recbox="${key}"]`);
      if (box) box.innerHTML = `<audio controls src="${url}"></audio>`;
      $$(`.sim-recbtn[data-rec="${key}"]`).forEach(b => { b.textContent = '🎙 Neu aufnehmen'; b.classList.remove('is-rec'); });
    };
    recorder.start();
    btn.textContent = '■ Aufnahme stoppen'; btn.classList.add('is-rec');
  }
  function speakHTML(p, st, isPrep, withNotes = false) {
    const key = p._key, n = st.prompt[key] || 0, total = (p.prompts || []).length;
    const canRec = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
    const url = recs[recId(cur?.id, st, key)];
    const notes = `<label class="sim-wlabel" for="n-${key}">Deine Notizen (Stichpunkte)</label><textarea id="n-${key}" class="sim-textarea sim-notes" data-notes="${key}" rows="4">${e(st.notes[key] || '')}</textarea>`;
    const photo = p.img ? `<figure class="sim-photo"><img src="${e(p.img.src)}?v=${V}" alt="${e(p.img.alt)}" width="1536" height="1024"><figcaption>KI-erstelltes Übungsbild</figcaption></figure>` : '';
    return `${photo}<div class="sim-taskcard">${para(p.task)}</div>${materialHTML(p)}${withNotes && !isPrep ? notes : ''}
      ${isPrep ? `<label class="sim-wlabel" for="n-${key}">Deine Notizen (Stichpunkte)</label><textarea id="n-${key}" class="sim-textarea sim-notes" data-notes="${key}" rows="4">${e(st.notes[key] || '')}</textarea>`
        : `${st.notes[key] && !withNotes ? `<details class="sim-det"><summary>Deine Notizen</summary><p class="sim-pre">${e(st.notes[key])}</p></details>` : ''}
        ${total ? `<div class="sim-prompts"><button type="button" class="dm-btn dm-btn-quiet sim-ask" data-key="${key}" ${n >= total ? 'disabled' : ''}>${n === 0 ? '▶ Gespräch beginnen' : n >= total ? 'Alle Fragen gestellt' : `▶ Nächste Äußerung (${n + 1}/${total})`}</button><p class="sim-said" data-said="${key}">${n ? `<b>Gesprächspartner/in:</b> ${e(p.prompts[n - 1])}` : 'Die Prüferin oder deine Partnerin spricht. Antworte laut.'}</p></div>` : ''}
        <div class="sim-recrow">${canRec ? `<button type="button" class="dm-btn dm-btn-quiet sim-recbtn" data-rec="${key}">${url ? '🎙 Neu aufnehmen' : '🎙 Mich aufnehmen'}</button>` : '<span class="dm-small">Aufnehmen ist in diesem Browser nicht möglich.</span>'}<span data-recbox="${key}">${url ? `<audio controls src="${url}"></audio>` : ''}</span></div>${canRec && !url ? '<p class="dm-small sim-recnote">🔒 Beim Aufnehmen wandelt dein Browser die Sprache in Text um (Chrome/Edge: über Google bzw. Microsoft). Danach geht die Aufnahme zur genaueren Erkennung an meinen Server und wird nicht gespeichert. <a href="/datenschutz/">Mehr im Datenschutz</a></p>' : ''}
        <div class="sim-mit" data-mitbox="${key}">${url ? mitBox(recId(cur?.id, st, key), true) : ''}</div>`}
      ${p.redemittel?.length ? `<details class="sim-det"><summary>Hilfe: Redemittel</summary><ul class="sim-chiplist">${p.redemittel.map(r => `<li>${e(r)}</li>`).join('')}</ul></details>` : ''}`;
  }
  function askNext(btn) {
    const key = btn.dataset.key;
    const [si, pi] = key.split('.').map(Number);
    const p = cur.ex.sections[si].parts[pi];
    const st = cur.st; const n = st.prompt[key] || 0;
    if (n >= p.prompts.length) return;
    const text = p.prompts[n];
    st.prompt[key] = n + 1; save();
    const said = $(`[data-said="${key}"]`); if (said) said.innerHTML = `<b>Gesprächspartner/in:</b> ${e(text)}`;
    const left = p.prompts.length - n - 1;
    btn.textContent = left ? `▶ Nächste Äußerung (${n + 2}/${p.prompts.length})` : 'Alle Fragen gestellt';
    btn.disabled = !left;
    playLines([{ s: 'f', t: text }]);
  }

  /* ---------- Auswertung ---------- */
  function partScore(p, st) {
    if (p.kind === 'write' || p.kind === 'speak') {
      const r = st.rate[p._key];
      if (!r) return { got: 0, max: p.pts, rated: false };
      const ok = r.filter(Boolean).length;
      let got = p.pts * ok / p.check.length;
      if (p.kind === 'write' && p.minWords && !(st.paper && !st.write[p._key]?.text) && words(st.write[p._key]?.text) < p.minWords * 0.5) got = Math.min(got, p.pts * 0.25);
      return { got, max: p.pts, rated: true };
    }
    const its = p.items || [];
    const ok = its.filter(it => st.ans[it._n] === it.a).length;
    return { got: ok * p.pts, max: its.length * p.pts, rated: true, ok, n: its.length };
  }
  function score(ex, st) {
    const sk = {}, raw = {}, open = {};   // open: skills with a handed-in text or a speaking part that is not rated yet (DTZ, telc, DTB)
    let unrated = 0;
    st.secs.forEach(si => ex.sections[si].parts.forEach((p, pi) => {
      if (!onlyOK(st, pi)) return;
      const r = partScore(p, st);
      if (!r.rated) unrated++;
      if (!r.rated && /^(dtz|telc|dtb)$/.test(ex.rule) && (p.kind === 'speak' || st.paper || words(st.write[p._key]?.text) > 0)) open[p.skill] = true;
      raw[p.skill] ||= { got: 0, max: 0 };
      raw[p.skill].got += r.got; raw[p.skill].max += r.max;
    }));
    for (const [k, v] of Object.entries(ex.skills)) {
      if (!raw[k]) continue;
      const full = st.mode === 'full' || isBlock(st);
      const max = full ? v.max : raw[k].max;
      const got = full && raw[k].max ? raw[k].got / raw[k].max * v.max : raw[k].got;
      sk[k] = { label: v.label, got: Math.round(got * 2) / 2, max };
    }
    const sum = Object.values(sk).reduce((a, b) => a + b.got, 0), mx = Object.values(sk).reduce((a, b) => a + b.max, 0);
    const pct = mx ? Math.round(sum / mx * 100) : 0;
    const all = Object.keys(ex.skills).every(k => sk[k]);
    const verdict = st.mode === 'full' || (isBlock(st) && all) ? judge(ex.rule, sk, open) : isBlock(st) ? judgePart(ex.rule, sk, st.mode, open) : null;
    return { sk, pct, verdict, unrated, open, sum, mx };
  }
  /* A text or a speaking part without a self-rating is "noch nicht bewertet", not failed */
  const NOTYET = 'noch nicht bewertet', RATE_IT = 'hake unten die Checkliste ab.';
  const waiting = open => open.schreiben || open.s ? 'deinen Text' : 'dein Sprechen';
  function judge(rule, sk, open = {}) {
    const g = k => sk[k]?.got || 0, isOpen = Object.keys(open).length > 0;
    if (rule === 'lid') {
      const n = g('lid');
      return { pass: n >= 15, head: n >= 17 ? 'Bestanden – auch für die Einbürgerung' : n >= 15 ? 'Bestanden (Orientierungskurs)' : 'Noch nicht bestanden', lines: [`${n} von 33 richtig. Bestanden ab 15 richtigen Antworten, für die Einbürgerung ab 17.`] };
    }
    if (rule === 'telc') {
      const w = g('lesen') + g('sb') + g('hoeren') + g('schreiben'), m = g('muendlich');
      if (isOpen) return { pass: null, open: true, head: `Noch kein Ergebnis: Bewerte zuerst ${waiting(open)}`, lines: [
        open.schreiben ? `Schriftliche Prüfung: Schreiben ${NOTYET}` : `Schriftliche Prüfung: ${fmt(w)} von 225 Punkten (nötig: 135) ${w >= 135 ? '✓' : '✗'}`,
        open.muendlich ? `Mündliche Prüfung: ${NOTYET}` : `Mündliche Prüfung: ${fmt(m)} von 75 Punkten (nötig: 45) ${m >= 45 ? '✓' : '✗'}`] };
      const pass = w >= 135 && m >= 45;
      return { pass, head: pass ? 'Bestanden' : 'Noch nicht bestanden', lines: [`Schriftliche Prüfung: ${fmt(w)} von 225 Punkten (nötig: 135) ${w >= 135 ? '✓' : '✗'}`, `Mündliche Prüfung: ${fmt(m)} von 75 Punkten (nötig: 45) ${m >= 45 ? '✓' : '✗'}`] };
    }
    if (rule === 'dtb') {
      const ks = ['lesen', 'hoeren', 'schreiben', 'sprechen'], vals = ks.map(g), tot = vals.reduce((a, b) => a + b, 0);
      if (isOpen) return { pass: null, open: true, head: `Noch kein Ergebnis: Bewerte zuerst ${waiting(open)}`, lines: ks.map(k => `${sk[k]?.label || k}: ${open[k] ? NOTYET : `${fmt(g(k))} von 60 (60 % = 36) ${g(k) >= 36 ? '✓' : '✗'}`}`) };
      const strong = vals.filter(v => v >= 36).length, weakest = Math.min(...vals);
      const pass = tot >= 144 && strong >= 3 && weakest >= 24;
      return { pass, head: pass ? 'Bestanden' : 'Noch nicht bestanden', lines: [`Gesamt: ${fmt(tot)} von 240 Punkten (nötig: 144) ${tot >= 144 ? '✓' : '✗'}`, `Fertigkeiten mit mindestens 60 %: ${strong} von 4 (nötig: 3) ${strong >= 3 ? '✓' : '✗'}`, `Schwächste Fertigkeit: ${fmt(weakest)} von 60 (nötig: 24) ${weakest >= 24 ? '✓' : '✗'}`] };
    }
    if (rule === 'dtz') {
      const lv = (v, b1, a2) => v >= b1 ? 'B1' : v >= a2 ? 'A2' : 'unter A2';
      const hl = lv(g('hl'), 33, 20), s = lv(g('s'), 15, 7), m = lv(g('m'), 75, 35);
      if (isOpen) return { pass: null, open: true, head: `Noch kein Ergebnis: Bewerte zuerst ${waiting(open)}`, lines: [`Hören und Lesen: ${fmt(g('hl'))} von 45 → ${hl}`,
        `Schreiben: ${open.s ? NOTYET : `${fmt(g('s'))} von 20 → ${s}`}`, `Sprechen: ${open.m ? NOTYET : `${fmt(g('m'))} von 100 → ${m}`}`] };
      const rank = { B1: 2, A2: 1, 'unter A2': 0 };
      // rule since 1 Nov 2026: B1 = speaking B1 + one more part B1 + the third part at least A2
      const b1 = rank[m] === 2 && ((rank[hl] === 2 && rank[s] >= 1) || (rank[s] === 2 && rank[hl] >= 1));
      const total = b1 ? 2 : (rank[m] >= 1 && Math.max(rank[hl], rank[s]) >= 1) ? 1 : 0;
      const res = ['unter A2', 'A2', 'B1'][total];
      return { pass: total >= 1, head: total === 2 ? 'Ergebnis: B1' : total === 1 ? 'Ergebnis: A2' : 'Noch kein Zertifikat', lines: [`Hören und Lesen: ${fmt(g('hl'))} von 45 → ${hl}`, `Schreiben: ${fmt(g('s'))} von 20 → ${s}`, `Sprechen: ${fmt(g('m'))} von 100 → ${m}`, `Gesamtergebnis: ${res} (für B1: Sprechen B1, ein weiterer Teil B1, der dritte mindestens A2 – Regel seit 1.11.2026).`] };
    }
    return null;
  }
  const fmt = n => String(Math.round(n * 2) / 2).replace('.', ',');
  /* Ergebnis nur der schriftlichen bzw. mündlichen Prüfung */
  function judgePart(rule, sk, mode, open = {}) {
    const g = k => sk[k]?.got || 0, mark = ok => ok ? '✓' : '✗';
    const other = mode === 'written' ? 'mündliche' : 'schriftliche';
    const tail = `Für das Gesamtergebnis mach auch die ${other} Prüfung.`;
    if (rule === 'telc') {
      if (open.schreiben || open.muendlich) return { pass: null, open: true, head: `Noch kein Ergebnis: Bewerte zuerst ${waiting(open)}`, lines: [`${mode === 'written' ? 'Schreiben' : 'Sprechen'}: ${NOTYET} – ${RATE_IT}`, tail] };
      if (mode === 'written') { const w = g('lesen') + g('sb') + g('hoeren') + g('schreiben'); return { pass: w >= 135, head: w >= 135 ? 'Schriftliche Prüfung bestanden' : 'Schriftliche Prüfung noch nicht bestanden', lines: [`${fmt(w)} von 225 Punkten (nötig: 135) ${mark(w >= 135)}`, tail] }; }
      const m = g('muendlich'); return { pass: m >= 45, head: m >= 45 ? 'Mündliche Prüfung bestanden' : 'Mündliche Prüfung noch nicht bestanden', lines: [`${fmt(m)} von 75 Punkten (nötig: 45) ${mark(m >= 45)}`, tail] };
    }
    if (rule === 'dtb') {
      const ks = mode === 'written' ? ['lesen', 'hoeren', 'schreiben'] : ['sprechen'];
      const lines = ks.map(k => `${sk[k]?.label || k}: ${open[k] ? `${NOTYET} – ${RATE_IT}` : `${fmt(g(k))} von 60 (60 % = 36) ${mark(g(k) >= 36)}`}`);
      if (ks.some(k => open[k])) return { pass: null, open: true, head: `Noch kein Ergebnis: Bewerte zuerst ${waiting(open)}`, lines: [...lines, tail] };
      const tot = ks.reduce((a, k) => a + g(k), 0);
      return { pass: null, head: `${mode === 'written' ? 'Schriftlicher' : 'Mündlicher'} Teil: ${fmt(tot)} von ${ks.length * 60} Punkten`, lines: [...lines, 'Beim DTB zählen alle vier Fertigkeiten zusammen (mind. 144 von 240, drei Fertigkeiten mit 60 %, die schwächste mit 40 %). ' + tail] };
    }
    if (rule === 'dtz') {
      const lv = (v, b1, a2) => v >= b1 ? 'B1' : v >= a2 ? 'A2' : 'unter A2';
      if (open.s) { const hl = lv(g('hl'), 33, 20); return { pass: null, open: true, head: `Noch kein Ergebnis: Bewerte zuerst ${waiting(open)}`, lines: [`Hören und Lesen: ${fmt(g('hl'))} von 45 → ${hl}`, `Schreiben: ${NOTYET} – ${RATE_IT}`, tail] }; }
      if (open.m) return { pass: null, open: true, head: `Noch kein Ergebnis: Bewerte zuerst ${waiting(open)}`, lines: [`Sprechen: ${NOTYET} – ${RATE_IT}`, tail] };
      if (mode === 'written') { const hl = lv(g('hl'), 33, 20), s = lv(g('s'), 15, 7); return { pass: null, head: `Schriftlich: Hören/Lesen ${hl}, Schreiben ${s}`, lines: ['Für B1 brauchst du Sprechen B1, einen weiteren Teil B1 und im dritten Teil mindestens A2 (seit 1.11.2026). ' + tail] }; }
      const m = lv(g('m'), 75, 35); return { pass: null, head: `Sprechen: ${m}`, lines: [tail] };
    }
    return null;
  }
  const openMap = r => (Object.keys(r.open).length ? { open: Object.keys(r.open) } : {});
  const skMap = sk => Object.fromEntries(Object.entries(sk).map(([k, v]) => [k, v.got]));
  /* Gesamtergebnis aus der letzten schriftlichen und der letzten mündlichen Prüfung */
  function combined(id, ex) {
    const hist = store()[id + '_hist'] || [];
    const w = [...hist].reverse().find(h => h.mode === 'written' && h.sk), o = [...hist].reverse().find(h => h.mode === 'oral' && h.sk);
    if (!w || !o) return null;
    const sk = {};
    for (const [k, v] of Object.entries(ex.skills)) sk[k] = { label: v.label, max: v.max, got: (w.sk[k] ?? 0) + (o.sk[k] ?? 0) };
    const d = h => new Date(h.date).toLocaleDateString('de-DE');
    return { verdict: judge(ex.rule, sk, Object.fromEntries([...(w.open || []), ...(o.open || [])].map(k => [k, true]))), wDate: d(w), oDate: d(o) };
  }

  /* Free practice for the weakest rated part (under 60 %): one link, matched to exam and level. Not for LiD. */
  const PRACTICE = {
    dtz: { hoeren: '#hoeren/dtz-1', lesen: '#lesen/alltag', s: '/dtz-schreiben/', m: '#training/dtz-sprechen' },
    'telc-b1': { lesen: '#lesen/alltag', sb: '#vorbereitung/telc-b1/3', hoeren: '#hoeren/telcb1-1', schreiben: '#ueben/schreiben/B1/2', muendlich: '#ueben/sprechen/B1/0' },
    'telc-b2': { lesen: '#vorbereitung/telc-b2/0', sb: '#sprachbausteine/telcb2', hoeren: '#vorbereitung/telc-b2/5', schreiben: '#ueben/schreiben/B2/2', muendlich: '#telc-b2-sprechen/1' },
    'dtb-b1': { lesen: '#lesen/beruf', hoeren: '#hoeren/dtbb1-1', schreiben: '#training/dtb-schreiben', sprechen: '#training/dtb-thema' },
    'dtb-b2': { lesen: '#lesen/beruf', hoeren: '#hoeren/b2-1', schreiben: '#training/dtb-schreiben', sprechen: '#training/dtb-sprechen' }
  };
  const PRACTICE_NAME = { hoeren: 'Hören', lesen: 'Lesen', sb: 'Sprachbausteine', s: 'Schreiben', schreiben: 'Schreiben', m: 'Sprechen', muendlich: 'Sprechen', sprechen: 'Sprechen' };
  function practiceLink(ex, st, id) {
    const map = PRACTICE[base(id)]; if (!map) return '';
    const got = {}, skip = new Set();
    st.secs.forEach(si => ex.sections[si].parts.forEach((p, pi) => {
      if (!onlyOK(st, pi)) return;
      // DTZ scores listening and reading together: tell them apart by the audio clips
      const k = p.skill === 'hl' ? (p.audio ? 'hoeren' : 'lesen') : p.skill, r = partScore(p, st);
      if (!r.rated) { skip.add(k); return; }
      got[k] ||= [0, 0]; got[k][0] += r.got; got[k][1] += r.max;
    }));
    const weak = Object.entries(got).filter(([k, [g, max]]) => !skip.has(k) && map[k] && max && g / max < 0.6)
      .sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
    return weak ? `<p class="dm-row sim-practice"><a class="dm-btn" href="${map[weak[0]]}">Das jetzt üben: ${PRACTICE_NAME[weak[0]]} →</a></p>` : '';
  }

  /* Wrong choice tasks of this test as entries for "Meine Fehler". Matching tasks (shared list) and LiD stay out. */
  function wrongForNotebook(ex, st, id) {
    if (id === 'lid') return [];
    const out = [];
    st.secs.forEach(si => secParts(ex.sections[si], st).forEach(p => {
      if (p.kind) return;
      const mats = p.material || [], gaps = mats.some(m => /\{\d+\}/.test(m.t));
      const ctx = mats.map(m => `${m.h ? m.h + '\n' : ''}${m.t.replace(/\{(\d+)\}/g, '($1) ____')}`).join('\n\n');
      const title = p.title.replace(/:.*$/, '');
      (p.items || []).forEach((it, i) => {
        const opts = it.opts || (p.opts?.length === 2 ? p.opts : null), v = st.ans[it._n];
        if (!opts || v == null || v === it.a) return;
        const clip = p.audio ? p.audio[it.au ?? (p.audio.length === 1 ? 0 : -1)] : null;
        if (p.audio && !clip) return;
        const q = it.q || (gaps ? `Was passt in Lücke ${i + 1}? (${META[id].short}, ${title})` : '');
        if (!q) return;
        const entry = { q, a: opts[it.a], opts, hint: it.why, src: `Modelltest ${META[id].short}: ${title}` };
        if (ctx) entry.ctx = ctx;
        if (clip) { const text = clip.lines.map(l => l.t).join(' '); Object.assign(entry, { listen: text, lkey: fnv(text), speak: false }); }
        out.push(entry);
      });
    }));
    return out;
  }

  async function result(id, paper = false, mode = '') {
    let ex;
    try { ex = await load(id); } catch { return failPage(); }
    const st = mode ? finishedRun(id, mode) : store()[paper ? id + '_paper' : id];
    if (!st) { location.replace(paper ? `#simulation/${id}/pruefen` : `#simulation/${id}`); return; }
    if (!st.done) { location.replace(`#simulation/${id}/run`); return; }
    if (id === 'lid') ex = lidExam(st); else prepare(ex);
    // LiD: feed this result into the LiD trainer's error list (DM.store.lid, lid-trainer.js) once per run
    let lidWrong = 0, lidOpen = 0; // lidOpen: unanswered, counts as not correct
    if (id === 'lid') {
      const its = ex.sections[0].parts[0].items, L = (DM.store.lid ||= {});
      its.forEach(it => { const v = st.ans[it._n]; if (v == null) lidOpen++; else if (v !== it.a) lidWrong++; });
      if (!st.lidSynced) {
        its.forEach(it => { const v = st.ans[it._n]; if (v == null || !it.lid) return; const s2 = (L[it.lid] ||= { r: 0, f: 0, last: null }); const ok = v === it.a; ok ? s2.r++ : s2.f++; s2.last = ok; });
        // best score + test history (DM.store.lid._best / _tests = array of {d, s}, same shape as lid-trainer.js); unanswered counts as not correct
        const right = its.filter(it => st.ans[it._n] === it.a).length;
        L._best = Math.max(L._best || 0, right); (L._tests ||= []).push({ d: Date.now(), s: right }); L._tests = L._tests.slice(-20);
        st.lidSynced = true; save();
      }
    }
    stopAll();
    // looking back while another exam of this test is running: start buttons lead to the start page, nothing gets lost
    const busy = !paper && !!store()[id] && !store()[id].done;
    const other = st.mode === 'written' ? 'oral' : 'written';
    const paint = () => {
      const r = score(ex, st);
      const bars = Object.entries(r.sk).map(([k, v]) => { const pc = v.max ? Math.round(v.got / v.max * 100) : 0; return `<li><span>${e(v.label)}</span><span class="sim-barbg"><i style="width:${pc}%" class="${pc >= 60 ? 'ok' : pc >= 40 ? 'mid' : 'low'}"></i></span><b>${r.open[k] ? '–' : fmt(v.got)} / ${v.max}</b></li>`; }).join('');
      $('#sim-sum').innerHTML = `${r.verdict ? `<div class="sim-verdict ${r.verdict.pass === true ? 'ok' : r.verdict.pass === false ? 'no' : ''}"><b>${e(r.verdict.head)}</b>${r.verdict.lines.map(l => `<span>${e(l)}</span>`).join('')}${r.verdict.open ? '<span><button type="button" class="dm-btn" id="sim-ratenow">Jetzt bewerten ↓</button></span>' : ''}</div>` : `<div class="sim-verdict"><b>${r.pct} % richtig</b><span>Einzelner Prüfungsteil – für ein Gesamtergebnis mach die schriftliche und die mündliche Prüfung.</span></div>`}
        <ul class="sim-bars">${bars}</ul>
        ${r.verdict && r.verdict.open ? '' : r.unrated ? `<p class="sim-hint">✍️ Noch ${r.unrated} Schreib- bzw. Sprechaufgabe${r.unrated === 1 ? '' : 'n'} ohne Bewertung (zählt bis dahin mit 0 Punkten). Bewerte dich unten mit der Checkliste.</p>` : id === 'lid' ? (lidWrong ? `<p class="dm-row"><a class="dm-btn" href="#lid/fehler">🔁 Diese ${lidWrong} Fehler jetzt üben</a></p>` : `<p class="dm-small">${lidOpen ? `${lidOpen === 1 ? 'Eine Frage hast' : `${lidOpen} Fragen hast`} du nicht beantwortet. Ohne Antwort gibt es keinen Punkt.` : 'Keine Fehler – stark!'} Übe weiter im <a href="#lid">LiD-Trainer</a>.</p>`) : '<p class="dm-small">Schreiben und Sprechen hast du selbst bewertet – das ist eine Schätzung. Sei ehrlich streng, dann ist das Ergebnis realistisch.</p>'}`;
      const now = $('#sim-ratenow');
      if (now) now.onclick = () => { const box = [...document.querySelectorAll('.sim-review .sim-check')].find(f => !st.rate[f.querySelector('[data-rate]')?.dataset.rate.split('|')[0]]); if (!box) return; const d = box.closest('details'); if (d) d.open = true; box.scrollIntoView({ behavior: 'instant', block: 'center' }); box.querySelector('input').focus({ preventScroll: true }); };
      const hist = store()[id + '_hist']; const h = [...(hist || [])].reverse().find(x => (paper ? /^paper/.test(x.mode || '') : (x.mode || st.mode) === st.mode) && sameRun(x, st)); if (h) { h.pct = r.pct; h.pass = r.verdict ? (r.verdict.pass ?? null) : null; h.sk = skMap(r.sk); delete h.open; Object.assign(h, openMap(r)); h.mode ||= st.mode; }
      const combo = !paper && isBlock(st) && ex.rule !== 'lid' ? combined(id, ex) : null;
      const other = st.mode === 'written' ? 'oral' : 'written';
      $('#sim-combo').innerHTML = combo ? `<div class="sim-verdict ${combo.verdict.pass ? 'ok' : combo.verdict.open ? '' : 'no'}"><b>Gesamtergebnis: ${e(combo.verdict.head)}</b>${combo.verdict.lines.map(l => `<span>${e(l)}</span>`).join('')}<span class="dm-small">Aus deiner letzten schriftlichen (${combo.wDate}) und mündlichen Prüfung (${combo.oDate}).</span></div>` : '';
      // paid package for the weakest part (table PKG_FOR_WEAK in site.js); not while self-ratings are missing
      $('#sim-pkg').innerHTML = !r.unrated && DM.weakPkgHTML ? DM.weakPkgHTML(base(id), r.sk) : '';
      $('#sim-practice').innerHTML = practiceLink(ex, st, id);
      const nb = $('#sim-nextblock'); if (nb) nb.hidden = paper || busy || !(isBlock(st) && groupIdx(ex, other).length && ex.rule !== 'lid');
    };
    /* "vollständig" only when nothing was left open */
    const doneText = () => {
      const parts = st.secs.flatMap(si => secParts(ex.sections[si], st));
      const open = parts.reduce((a, p) => a + (p.items || []).filter(it => st.ans[it._n] == null).length, 0), empty = parts.filter(p => p.kind === 'write' && !words(st.write[p._key]?.text)).length;
      const what = st.mode === 'full' ? 'Simulation' : isBlock(st) ? (id === 'lid' ? 'Test' : GROUP[st.mode].name) : 'Einzelner Prüfungsteil';
      if (!open && !empty) return isBlock(st) || st.mode === 'full' ? `${what} vollständig.` : `${what}.`;
      return `${what}${isBlock(st) || st.mode === 'full' ? ' abgegeben' : ''}. ${[open ? `${open} Aufgabe${open === 1 ? '' : 'n'} ohne Antwort.` : '', empty ? (empty === 1 ? 'Ein Text ist leer.' : `${empty} Texte sind leer.`) : ''].filter(Boolean).join(' ')}`;
    };
    const mistakes = wrongForNotebook(ex, st, id), heftSig = JSON.stringify(st.ans);
    const sections = st.secs.map(si => {
      const s = ex.sections[si];
      return `<details class="sim-rsec" open><summary><h2>${e(s.title)}</h2></summary>${secParts(s, st).map(p => {
        const ps = partScore(p, st);
        const head = `<h3>${e(p.title)} ${ps.n != null ? `<small>${ps.ok} von ${ps.n} richtig</small>` : ''}</h3>${p.kind ? '' : `<p class="sim-instr">${e(instrOf(p))}</p>`}`;
        if (p.kind === 'write') return `<section class="sim-part">${head}${reviewWrite(p, st, id)}</section>`;
        if (p.kind === 'speak') return `<section class="sim-part">${head}${reviewSpeak(p, st, id)}</section>`;
        return `<section class="sim-part">${head}${partHTML(p, st, 'review')}</section>`;
      }).join('')}</details>`;
    }).join('');
    DM.page(`${DM.crumbs([['Prüfungstraining', '#pruefung'], ['Simulationen', '#simulation'], [META[id].short, `#simulation/${id}`], ['Ergebnis']])}
      <div class="dm-head"><h1>Dein Ergebnis: ${e(META[id].short)}</h1><p class="dm-lead">${mode && st.finished ? `Abgegeben am ${new Date(st.finished).toLocaleDateString('de-DE')}. ` : ''}${paper ? `Auswertung deiner Antworten aus dem PDF${st.lidSet ? ` (Probetest ${st.lidSet})` : ''}. ` : ''}${paper ? '' : doneText()} Unten findest du alle Lösungen mit Erklärung.${st.pauses ? ` <span class="sim-pausenote">⏸ ${st.pauses}× pausiert – in der echten Prüfung läuft die Uhr ohne Pause.</span>` : ''}</p></div>
      <section class="dm-card sim-sum" id="sim-sum" aria-live="polite"></section>
      <div id="sim-combo"></div>
      <div id="sim-practice"></div>
      <div id="sim-pkg"></div>
      <div class="dm-row sim-tools" id="sim-nextblock" hidden><button type="button" class="dm-btn" id="sim-other">${GROUP[other].ic} ${GROUP[other].name} starten (${groupMin(ex, other)} Min.)</button></div>
      <div class="dm-row sim-tools"><label class="sim-toggle"><input type="checkbox" id="sim-only"> Nur Fehler zeigen</label>${mistakes.length && window.DMFehler ? `<button type="button" class="dm-btn dm-btn-quiet" id="sim-heft" ${st.heft === heftSig ? 'disabled' : ''}>${st.heft === heftSig ? `✓ ${mistakes.length} im Fehlerheft` : 'Fehler ins Fehlerheft'}</button>` : ''}<button type="button" class="dm-btn dm-btn-quiet" id="sim-again">${paper ? '✎ Antworten ändern' : busy ? 'Zurück zum Modelltest' : 'Neue Simulation'}</button><a class="dm-btn dm-btn-quiet" href="#simulation">Alle Simulationen</a>${PREP.includes(base(id)) ? `<a class="dm-btn dm-btn-quiet" href="#vorbereitung/${base(id)}">Gezielt üben</a>` : ''}</div>
      <div class="sim-review">${sections}</div>
      ${id === 'lid' ? (window.LID_QUELLE_HTML || '') + (window.LID_WARUM ? '<p class="dm-small">Erklärungen: Deutsch mit Dennis – nicht vom BAMF.</p>' : '') : '<p class="dm-small">Eigene Übungsaufgaben im Stil der Prüfung – keine offiziellen Aufgaben. Die Bewertung ist eine Schätzung.</p>'}`, 'sim-page');
    paint();
    $('#sim-only').onchange = ev => main().classList.toggle('sim-only-wrong', ev.target.checked);
    const heft = $('#sim-heft');
    if (heft) heft.onclick = () => {
      const n = mistakes.filter(m => DMFehler.add(m)).length;
      st.heft = heftSig; save();
      heft.disabled = true; heft.textContent = `✓ ${n} im Fehlerheft`;
    };
    $('#sim-again').onclick = () => paper ? (location.hash = `#simulation/${id}/pruefen`) : busy ? (location.hash = `#simulation/${id}`) : begin(id, ex, st.mode, st.secs[0], st.only);
    $('#sim-other').onclick = () => begin(id, ex, other);
    main().onclick = ev => {
      const play = ev.target.closest('.sim-play');
      if (play) { miniCtx = { st: { plays: {} }, clip: key => findClip(ex, key) }; playClip(play); }
    };
    main().onchange = ev => {
      const t = ev.target;
      if (t.matches('[data-rate]')) {
        const [key, i] = t.dataset.rate.split('|');
        const p = findPart(ex, key);
        const arr = st.rate[key] ||= p.check.map(() => false);
        arr[+i] = t.checked; paint(); save();
      }
    };
    $$('.sim-play', main()).forEach(b => b.disabled = false);
  }
  // printing must show the whole letter, not only the visible rows of the field
  window.addEventListener('beforeprint', () => document.querySelectorAll('.sim-yours textarea').forEach(t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; }));
  window.addEventListener('afterprint', () => document.querySelectorAll('.sim-yours textarea').forEach(t => { t.style.height = ''; }));
  const findPart = (ex, key) => { const [si, pi] = key.split('.').map(Number); return ex.sections[si].parts[pi]; };
  function checklist(p, st) {
    const r = st.rate[p._key] || [];
    return `<fieldset class="sim-check"><legend>Bewerte dich ehrlich (${p.pts} Punkte möglich)</legend>${p.check.map((c, i) => `<label><input type="checkbox" data-rate="${p._key}|${i}" ${r[i] ? 'checked' : ''}> ${e(c)}</label>`).join('')}</fieldset>`;
  }
  function reviewWrite(p, st, id) {
    const w = st.write[p._key] || {}, o = p.options[w.opt ?? 0], n = words(w.text);
    /* task data (target words, Leitpunkte with keywords, graded samples) comes from muster-data.js – optional */
    const mKey = `${id}/${p._key}/${w.opt ?? 0}`, mTask = window.DMMuster?.task(mKey);
    const hints = w.text && window.DMSchreibcheck?.taskHints ? DMSchreibcheck.taskHints(w.text, { target: p.minWords, need: mTask?.need, leitpunkte: mTask?.leitpunkte || [] }) : '';
    return `${p.options.length > 1 ? `<p class="dm-small">Gewählt: ${e(o.h || '')}</p>` : ''}
      ${p.audio?.length ? `<details class="sim-det"><summary>Transkript</summary>${p.audio.map(transcript).join('')}</details>` : ''}
      <div class="sim-yours"><b>Dein Text (${n} Wörter${p.minWords && n < p.minWords ? `${p.minStrict ? ' – zu kurz, mindestens ' : ' – eher kurz, Richtwert ca. '}${p.minWords}` : ''})</b>${w.text ? `<textarea class="sim-textarea" rows="8" aria-label="Dein Text – hier kannst du ihn prüfen und verbessern" autocomplete="off">${e(w.text)}</textarea>` : `<p class="sim-pre">${st.paper ? '<i>Dein Text steht in deinem Heft. Vergleiche ihn mit dem Mustertext und bewerte dich mit der Checkliste.</i>' : '<i>Kein Text geschrieben.</i>'}</p>`}</div>
      ${hints}
      <details class="sim-det" open><summary>Mustertext</summary><div class="sim-muster">${para(o.muster)}</div></details>
      ${window.DMMuster?.html(mKey) || ''}
      ${checklist(p, st)}`;
  }
  function reviewSpeak(p, st, id) {
    const url = recs[recId(id, st, p._key)];
    return `${url ? `<div class="sim-yours"><b>Deine Aufnahme</b><audio controls src="${url}"></audio></div>` : '<p class="dm-small">Keine Aufnahme (Aufnahmen bleiben nur, solange die Seite offen ist).</p>'}
      <details class="sim-det" open><summary>Musterlösung</summary><div class="sim-muster">${para(p.muster)}</div></details>
      ${p.redemittel?.length ? `<details class="sim-det"><summary>Redemittel</summary><ul class="sim-chiplist">${p.redemittel.map(r => `<li>${e(r)}</li>`).join('')}</ul></details>` : ''}
      ${checklist(p, st)}`;
  }

  /* ---------- Gezielte Vorbereitung #vorbereitung ---------- */
  let miniCtx = null;
  function prepHub() {
    const card = (href, tag, title, text, g) => `<a class="sim-card dm-g-${g}" href="${href}"><span class="dm-tag">${e(tag)}</span><b>${e(title)}</b><span>${e(text)}</span></a>`;
    DM.page(`${DM.crumbs([['Prüfungstraining', '#pruefung'], ['Gezielte Vorbereitung']])}
      <div class="dm-head"><h1>Gezielte Vorbereitung</h1><p class="dm-lead">Für jede Prüfung: Aufbau und Zeiten, eine Strategie für jeden Prüfungsteil, typische Fallen, Mini-Übungen, Redemittel und ein Lernplan für 4 Wochen. Von einem lizenzierten Prüfer.</p></div>
      <h2 class="sim-h2">Allgemeine Prüfungen (telc)</h2>
      <div class="sim-grid">${card('#vorbereitung/telc-b1', 'B1 · Alltag', 'telc Deutsch B1', 'Zertifikat Deutsch: Lesen, Sprachbausteine, Hören, Brief, Sprechen', 'sky')}${card('#vorbereitung/telc-b2', 'B2 · Alltag', 'telc Deutsch B2', 'Lesen, Sprachbausteine, Hören, halbformelle E-Mail, Diskussion', 'sky')}</div>
      <h2 class="sim-h2">Deutsch-Test für den Beruf (DTB)</h2>
      <div class="sim-grid">${card('#vorbereitung/dtb-b1', 'B1 · Beruf', 'DTB B1', 'Berufssprachkurs B1: Kunden-E-Mail, Notiz, Gespräche im Team', 'ink')}${card('#vorbereitung/dtb-b2', 'B2 · Beruf', 'DTB B2', 'Beschwerde beantworten, Telefonnotiz, Forumsbeitrag, Lösungen finden', 'ink')}</div>
      <h2 class="sim-h2">Integrationskurs</h2>
      <div class="sim-grid">${card('#lernweg/dtz', 'A2–B1', 'DTZ', 'Lernweg mit allen Prüfungsteilen', 'sun')}${card('#lid', 'Orientierungskurs', 'Leben in Deutschland', 'Alle 310 Fragen mit Fehlertraining', 'mint')}</div>
      <section class="dm-card"><h2>Bereit für den Ernstfall?</h2><p>Teste dich unter echten Bedingungen – mit Zeitvorgabe und Auswertung.</p><a class="dm-btn" href="#simulation">Zu den Prüfungssimulationen</a></section>`, 'sim-page');
  }
  async function prepPage(id, open) {
    if (!PREP.includes(id)) { prepHub(); return; }
    let ex;
    try { ex = prepare(await load(id)); } catch { return failPage(); }
    const P = ex.prep, m = META[id];
    const st = { ans: {}, plays: {} };
    miniCtx = { st, clip: key => { const [pi, ai] = key.split('.').map(Number); return P.parts[pi]?.mini?.audio?.[ai]; } };
    const plan = (store().plan ||= {})[id] ||= {};
    const aufbau = ex.sections.map(s => `<tr><th scope="row">${e(s.title)}</th><td>${s.minutes} Min.${s.prepMinutes ? ` + ${s.prepMinutes} Vorb.` : ''}</td><td>${s.parts.flatMap(p => [p.kind === 'write' ? `${p.title}: Text schreiben${p.minWords ? ` (${p.minStrict ? 'mindestens' : 'Richtwert ca.'} ${p.minWords} Wörter)` : ''}` : p.kind === 'speak' ? `${p.title} (ca. ${p.minutes} Min.)` : `${p.title}: ${(p.items || []).length} Aufgabe${(p.items || []).length === 1 ? '' : 'n'}`, p.also]).filter(Boolean).map(e).join('<br>')}</td></tr>`).join('');
    let mini = 0;
    const parts = P.parts.map((q, qi) => {
      let miniHTML = '';
      if (q.mini?.items?.length) {
        const mp = { ...q.mini, _key: `${qi}` };
        mp.items = q.mini.items.map((it, i) => ({ ...it, _mini: `m${++mini}`, _lbl: i + 1 }));
        miniHTML = `<div class="sim-mini"><h4>Mini-Übung</h4><p class="sim-instr">${e(mp.instr)}</p><div data-mini="${qi}">${partHTML(mp, st, 'mini')}</div></div>`;
        q._mp = mp;
      }
      const group = q.skill && q.skill !== P.parts[qi - 1]?.skill ? `<h3 class="sim-prep-g">${e(q.skill)}</h3>` : '';
      return `${group}<details class="sim-prep dm-card" id="teil-${qi}"><summary><span class="sim-prep-n" aria-hidden="true">${qi + 1}</span><span class="sim-prep-t"><b>${e(q.name)}</b>${q.time ? `<small>${e(q.time)}</small>` : ''}</span></summary>
        <p>${e(q.what)}</p>
        <div class="sim-cols"><div><h4>So gehst du vor</h4><ol>${q.steps.map(s => `<li>${e(s)}</li>`).join('')}</ol></div><div><h4>Achtung, Falle!</h4><ul class="sim-traps">${q.traps.map(s => `<li>${e(s)}</li>`).join('')}</ul></div></div>
        ${DM.note(q.tip)}${miniHTML}</details>`;
    }).join('');
    const weeks = P.plan.map((w, wi) => `<div class="sim-week dm-card"><h3>${e(w.w)}</h3>${w.tasks.map((t, ti) => `<label><input type="checkbox" data-plan="${wi}.${ti}" ${plan[`${wi}.${ti}`] ? 'checked' : ''}> ${e(t)}</label>`).join('')}</div>`).join('');
    DM.page(`${DM.crumbs([['Prüfungstraining', '#pruefung'], ['Vorbereitung', '#vorbereitung'], [m.short]])}
      <div class="dm-head"><span class="dm-tag">${e(m.who)}</span><h1>Gezielte Vorbereitung: ${e(ex.title)}</h1><p class="dm-lead">${e(P.lead)}</p></div>
      <dl class="sim-facts">${P.facts.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
      <nav class="sim-anchors" aria-label="Auf dieser Seite"><a href="#" data-goto="v-aufbau">Aufbau</a><a href="#" data-goto="v-teile">Prüfungsteile</a><a href="#" data-goto="v-redemittel">Redemittel</a><a href="#" data-goto="v-fehler">Typische Fehler</a><a href="#" data-goto="v-plan">Lernplan</a><a href="#simulation/${id}">⏱ Simulation</a></nav>
      <section id="v-aufbau"><h2 class="sim-h2">Aufbau der Prüfung</h2><div class="sim-table-wrap"><table class="sim-table"><thead><tr><th>Teil</th><th>Zeit</th><th>Aufgaben</th></tr></thead><tbody>${aufbau}</tbody></table></div></section>
      <section id="v-teile"><h2 class="sim-h2">Jeder Prüfungsteil – Strategie, Fallen, Übung</h2><p class="dm-small">Tippe auf einen Teil, um ihn zu öffnen.</p>${P.digital ? `<div class="dm-card"><h3>${e(P.digital.h)}</h3><p>${e(P.digital.p)}</p><p><a href="#pruefungsinfo/dtb-digital">Der DTB wird digital: Was ändert sich? Was üben?</a></p><p class="dm-small">Stand dieses Hinweises: ${e(P.digital.stand)}</p></div>` : ''}${parts}</section>
      <section id="v-redemittel"><h2 class="sim-h2">Redemittel</h2><div class="sim-redegrid">${P.redemittel.map(g => `<div class="dm-card"><h3>${e(g.h)}</h3><ul>${g.list.map(r => `<li>${e(r)}</li>`).join('')}</ul></div>`).join('')}</div></section>
      <section id="v-fehler"><h2 class="sim-h2">Typische Fehler – und wie es richtig ist</h2><div class="sim-errs">${P.fehler.map(([f, r, w]) => `<div class="dm-card"><p class="sim-bad">✗ ${e(f)}</p><p class="sim-good">✓ ${e(r)}</p><p class="dm-small">${e(w)}</p></div>`).join('')}</div></section>
      <section id="v-plan"><h2 class="sim-h2">Dein Lernplan: 4 Wochen</h2><p class="dm-small">Hake ab, was du geschafft hast – das bleibt auf diesem Gerät gespeichert.</p><div class="sim-weeks">${weeks}</div></section>
      <section class="dm-card sim-cta"><h2>Teste dich unter echten Bedingungen</h2><p>Komplette Simulation mit Zeit für jeden Teil – oder nur einen Teil üben.</p><div class="dm-row"><a class="dm-btn" href="#simulation/${id}">⏱ Simulation ${e(m.short)}</a>${moreLinks(id)}</div></section>
      <p class="dm-small">Eigene Übungsaufgaben und Tipps – kein offizielles Material von telc. Offizielle Modelltests findest du unter <a href="#quellen">Prüfungsinfos & Quellen</a>.</p>`, 'sim-page');
    const m2 = main();
    m2.onclick = ev => {
      const t = ev.target;
      const go = t.closest('[data-goto]');
      if (go) { ev.preventDefault(); const el = $('#' + go.dataset.goto); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      const opt = t.closest('.sim-opt');
      if (opt && !opt.disabled) { const box = opt.closest('[data-mini]'); const q = P.parts[+box.dataset.mini]; st.ans[opt.dataset.n] = +opt.dataset.i; box.innerHTML = partHTML(q._mp, st, 'mini'); return; }
      const play = t.closest('.sim-play');
      if (play) playClip(play);
    };
    m2.onchange = ev => {
      const t = ev.target;
      if (t.matches('.sim-sel')) { const box = t.closest('[data-mini]'); const q = P.parts[+box.dataset.mini]; if (t.value === '') return; st.ans[t.dataset.n] = +t.value; box.innerHTML = partHTML(q._mp, st, 'mini'); }
      if (t.matches('[data-plan]')) { plan[t.dataset.plan] = t.checked; if (!t.checked) delete plan[t.dataset.plan]; save(); }
    };
    $$('details.sim-prep').forEach(d => d.addEventListener('toggle', () => { if (!d.open) stopAudio(); }));
    /* #vorbereitung/<id>/<n>: open part n (deep link from the practice list on #pruefung) */
    const want = open != null && /^\d+$/.test(open) ? $('#teil-' + open) : null;
    if (want) { want.open = true; requestAnimationFrame(() => want.scrollIntoView({ block: 'start' })); }
  }
  function moreLinks(id) {
    const L = {
      'dtb-b2': [['#training/dtb-schreiben', 'Kundenantwort üben'], ['#hoeren/beruf', 'Hören im Beruf'], ['#lesen/beruf', 'Lesen im Beruf'], ['#spiele/b2', 'B2-Lernspiele']],
      'dtb-b1': [['#hoeren/beruf', 'Hören im Beruf'], ['#lesen/beruf', 'Lesen im Beruf'], ['#ueben', 'Sprechen & Schreiben']],
      'telc-b1': [['#ueben', 'Sprechen & Schreiben'], ['#lesen', 'Leseverstehen'], ['#hoeren', 'Hörtraining']],
      'telc-b2': [['#ueben', 'Sprechen & Schreiben'], ['#lesen', 'Leseverstehen'], ['#spiele/b2', 'B2-Lernspiele']]
    };
    return (L[id] || []).map(([h, t]) => `<a class="dm-btn dm-btn-quiet" href="${h}">${e(t)}</a>`).join('');
  }

  /* ---------- Hinweis-Toast ---------- */
  function toast(msg) {
    let t = $('#sim-toast');
    if (!t) { t = document.createElement('div'); t.id = 'sim-toast'; t.className = 'sim-toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 3500);
  }

  /* ---------- Papier-Antworten prüfen #simulation/<id>/pruefen ---------- */
  // Labels match the PDFs: "a)"-prefixed options keep their letter, others get a, b, c …
  const optLabel = (o, i, n) => { const m = /^([a-z0-9]{1,2})\)/i.exec(o); return m ? m[1] : n === 2 ? String(o).split(/\s/)[0] : 'abcdefghijklmno'[i]; };
  let lidSets = null;
  const loadLidSets = () => lidSets ? Promise.resolve(lidSets) : fetch(`${DL}lid-sets.json?v=${V}`).then(r => r.json()).then(j => (lidSets = j));
  async function paperCheck(id) {
    let ex;
    try { ex = await load(id); } catch { return failPage(); }
    const draft = store()[id + '_paperdraft'] ||= { ans: {}, write: {}, scope: 'written', lidSet: '1' };
    if (id === 'lid') {
      try { await loadLidSets(); } catch { return failPage(); }
      ex = lidExam({ lidQs: lidSets[draft.lidSet] || lidSets['1'] });
    } else prepare(ex);
    const written = groupIdx(ex, 'written');
    const hoerIdx = written.filter(i => ex.sections[i].parts.some(p => p.audio?.length));
    const secs = draft.scope === 'hoeren' && id !== 'lid' ? hoerIdx : written;
    const ctl = (p, it) => {
      const opts = optsOf(p, it), n = it._n, v = draft.ans[n];
      if (!it.opts && opts.length > 4) {
        return `<select class="sim-sel pc-sel" data-pn="${n}" aria-label="Antwort zu Aufgabe ${n}"><option value="">–</option>${opts.map((o, i) => `<option value="${i}" ${v === i ? 'selected' : ''}>${e(o)}</option>`).join('')}</select>`;
      }
      return `<div class="pc-opts" role="group" aria-label="Antwort zu Aufgabe ${n}">${opts.map((o, i) => `<button type="button" class="pc-opt${v === i ? ' is-on' : ''}" data-pn="${n}" data-i="${i}" aria-pressed="${v === i}" title="${e(o)}">${e(optLabel(o, i, opts.length))}</button>`).join('')}</div>`;
    };
    const body = secs.map(si => {
      const s = ex.sections[si];
      return `<section class="dm-card pc-sec"><h2>${e(s.title)}</h2>${s.parts.map(p => {
        if (p.kind === 'write') {
          const w = draft.write[p._key] || {};
          return `<div class="pc-part"><h3>${e(p.title)}</h3>
            ${p.options.length > 1 ? `<fieldset class="sim-wchoose"><legend>Welche Aufgabe hast du gewählt?</legend>${p.options.map((o, i) => `<label><input type="radio" name="pw-${p._key}" value="${i}" data-pwopt="${p._key}" ${(w.opt ?? 0) === i ? 'checked' : ''}> ${e(o.h || `Aufgabe ${'AB'[i]}`)}</label>`).join('')}</fieldset>` : ''}
            <label class="sim-wlabel" for="pw-${p._key}">Deinen Text abtippen (freiwillig) – du bekommst Mustertext und Checkliste</label>
            <textarea id="pw-${p._key}" class="sim-textarea" data-pw="${p._key}" rows="5" spellcheck="false">${e(w.text || '')}</textarea></div>`;
        }
        const its = p.items || [];
        return `<div class="pc-part"><h3>${e(p.title)}</h3><ol class="pc-grid">${its.map(it => `<li><span class="pc-n">${id === 'lid' ? it._n : it._n}</span>${ctl(p, it)}</li>`).join('')}</ol></div>`;
      }).join('')}</section>`;
    }).join('');
    const total = secs.reduce((a, si) => a + ex.sections[si].parts.reduce((b, p) => b + (p.items || []).length, 0), 0);
    DM.page(`${DM.crumbs([['Prüfungstraining', '#pruefung'], ['Simulationen', '#simulation'], [META[id].short, `#simulation/${id}`], ['Papier-Antworten prüfen']])}
      <div class="dm-head"><h1>Papier-Antworten prüfen: ${e(META[id].short)}</h1>
      <p class="dm-lead">Du hast ${id === 'lid' ? 'einen Probetest' : 'das Heft'} auf Papier gemacht? Tippe hier deine Antworten an – die Seite zählt die Punkte, sagt dir, ob du bestanden hättest, und zeigt alle Lösungen mit Erklärung.</p></div>
      <section class="dm-card pc-scope">
        ${id === 'lid' ? `<fieldset class="sim-wchoose"><legend>Welchen Probetest hast du gemacht?</legend>${['1', '2'].map(k => `<label><input type="radio" name="pc-set" value="${k}" ${draft.lidSet === k ? 'checked' : ''}> Probetest ${k}</label>`).join('')}</fieldset>`
        : `<fieldset class="sim-wchoose"><legend>Was hast du gemacht?</legend><label><input type="radio" name="pc-scope" value="written" ${draft.scope !== 'hoeren' ? 'checked' : ''}> Ganze schriftliche Prüfung</label><label><input type="radio" name="pc-scope" value="hoeren" ${draft.scope === 'hoeren' ? 'checked' : ''}> Nur Hörverstehen</label></fieldset>`}
        <p class="dm-small">Die Nummern sind dieselben wie im PDF. Deine Eingaben bleiben gespeichert, bis du sie löschst.</p>
        ${printBox(id)}
      </section>
      ${body}
      <div class="sim-end"><p class="pc-count" id="pc-count"></p><div class="dm-row"><button type="button" class="dm-btn" id="pc-go">✓ Auswerten</button><button type="button" class="dm-btn dm-btn-quiet" id="pc-clear">Eingaben löschen</button></div></div>
      ${id === 'lid' ? (window.LID_QUELLE_HTML || '') + (window.LID_WARUM ? '<p class="dm-small">Erklärungen: Deutsch mit Dennis – nicht vom BAMF.</p>' : '') : '<p class="dm-small">Eigene Übungsaufgaben im Stil der Prüfung – keine offiziellen Aufgaben. Die Bewertung ist eine Schätzung.</p>'}`, 'sim-page');
    const m = main();
    const count = () => {
      const filled = secs.reduce((a, si) => a + ex.sections[si].parts.reduce((b, p) => b + (p.items || []).filter(it => draft.ans[it._n] != null).length, 0), 0);
      $('#pc-count').textContent = `${filled} von ${total} Antworten eingetragen.`;
    };
    count();
    m.onclick = ev => {
      const b = ev.target.closest('.pc-opt');
      if (b) {
        const n = +b.dataset.pn, i = +b.dataset.i, off = draft.ans[n] === i;
        if (off) delete draft.ans[n]; else draft.ans[n] = i;
        $$(`.pc-opt[data-pn="${n}"]`).forEach(x => { const on = !off && +x.dataset.i === i; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
        throttleSave(); count();
      }
    };
    m.onchange = ev => {
      const t = ev.target;
      if (t.matches('.pc-sel')) { const n = +t.dataset.pn; if (t.value === '') delete draft.ans[n]; else draft.ans[n] = +t.value; save(); count(); }
      if (t.matches('[data-pwopt]')) { (draft.write[t.dataset.pwopt] ||= {}).opt = +t.value; save(); }
      if (t.name === 'pc-scope') { draft.scope = t.value; save(); paperCheck(id); }
      if (t.name === 'pc-set') { draft.lidSet = t.value; draft.ans = {}; save(); paperCheck(id); }
    };
    m.oninput = ev => { const t = ev.target; if (t.matches('[data-pw]')) { (draft.write[t.dataset.pw] ||= {}).text = t.value; throttleSave(); } };
    $('#pc-clear').onclick = ev => {
      const b = ev.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Wirklich alle Eingaben löschen?'; return; }
      store()[id + '_paperdraft'] = { ans: {}, write: {}, scope: draft.scope, lidSet: draft.lidSet }; save(); paperCheck(id);
    };
    $('#pc-go').onclick = () => {
      const hoer = draft.scope === 'hoeren' && id !== 'lid';
      const st = { v: 1, paper: true, mode: hoer ? 'single' : 'written', secs, k: secs.length, left: 0, phase: '', ans: { ...draft.ans }, write: JSON.parse(JSON.stringify(draft.write)), rate: {}, plays: {}, prompt: {}, notes: {}, started: Date.now(), done: true, finished: Date.now() };
      if (id === 'lid') { st.lidQs = lidSets[draft.lidSet]; st.lidSet = draft.lidSet; }
      const r = score(ex, st);
      const hist = store()[id + '_hist'] ||= [];
      hist.push({ date: Date.now(), mode: hoer ? 'paper-hoeren' : 'paper', pct: r.pct, pass: r.verdict ? (r.verdict.pass ?? null) : null, sk: skMap(r.sk), ...openMap(r) });
      if (hist.length > 20) hist.splice(0, hist.length - 20);
      store()[id + '_paper'] = st; save();
      location.hash = `#simulation/${id}/ergebnis-papier`;
    };
  }

  /* ---------- Routen ---------- */
  DM.routes ||= {};
  // Pages load their data asynchronously: the router sets the title before the h1 exists -> set it again afterwards.
  const fixTitle = r => { const h = location.hash; Promise.resolve(r).then(() => { if (location.hash !== h) return; const t = document.querySelector('main h1')?.textContent.trim(); if (t) document.title = `${t.length < 70 ? t : 'Prüfungssimulation'} – Deutsch mit Dennis`; }).catch(() => {}); return r; };
  DM.routes.simulation = p => {
    const id = p[1];
    if (!id || !META[id]) { stopAll(); return hub(); }
    if (p[2] === 'run') return fixTitle(run(id));
    if (p[2] === 'ergebnis') return fixTitle(result(id, false, p[3] ? Object.keys(RES).find(m => RES[m] === p[3]) || '' : ''));
    if (p[2] === 'ergebnis-papier') { stopAll(); return fixTitle(result(id, true)); }
    if (p[2] === 'pruefen') { stopAll(); return fixTitle(paperCheck(id)); }
    if (p[2] === 'schriftlich' || p[2] === 'muendlich') { stopAll(); return direct(id, p[2] === 'schriftlich' ? 'written' : 'oral'); }
    stopAll(); return fixTitle(intro(id));
  };
  DM.routes.vorbereitung = p => { stopAll(); return p[1] ? prepPage(p[1], p[2]) : prepHub(); };
  /* for the exam overview in site.js (#pruefung): model tests, minutes, progress */
  const minutes = id => {
    const m = META[id], sum = a => a.reduce((x, [, min, prep]) => x + min + (prep || 0), 0);
    const oral = m.secs.filter(([t]) => /^Sprechen/.test(t)), wr = m.secs.filter(([t]) => !/^Sprechen/.test(t));
    return { written: sum(wr), oral: sum(oral), oralPrep: oral.reduce((x, sec) => x + (sec[2] || 0), 0) };
  };
  const status = id => {
    const st = store()[id], pk = store()[id + '_park'], hist = store()[id + '_hist'] || [];
    const open = g => st && !st.done && st.mode === g ? st : pk && pk.mode === g ? pk : null;
    return { written: knownTest(id, 'written'), oral: knownTest(id, 'oral'), runWritten: open('written'), runOral: open('oral'), last: hist[hist.length - 1] || null };
  };
  DM.sim = { META, ORDER, load, prepare, score, fnv, family: id => id === 'lid' ? ['lid'] : family(id), minutes, status, mmss };
})();
