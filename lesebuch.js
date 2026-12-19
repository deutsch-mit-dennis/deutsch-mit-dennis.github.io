/* Reading books "Holunderhof 7" (#lesen, #lesen/buch/<id>, #lesen/buch/<id>/<n>, #lesen/buch/<id>/loesungen).
   Loaded lazily with the "lesen" group (lazy.js). Book data: lesebuch/<id>.json (fetched only on the book pages),
   pictures: assets/lesebuch/ (tools/make-lesebuch.py), PDFs: material/lesebuch/<id>.pdf (tools/pdf/build_lesebuch.py).
   Footnote markup in the text: [[Wort|Erklärung]]. Progress: DM.store.lesebuch = { <id>: last chapter }. */
(function () {
  'use strict';
  const DM = window.DM; const x = DM.esc;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const BOOKS = [
    { id: 'a1a2', level: 'A1–A2', title: 'Neu im Holunderhof', sub: 'Erste Schritte im deutschen Alltag' },
    { id: 'b1', level: 'B1', title: 'Alltag im Holunderhof', sub: 'Arbeit, Ämter und Feste' },
    { id: 'b2', level: 'B2', title: 'Stürmische Zeiten im Holunderhof', sub: 'Konflikte, Beruf und Medien' },
    { id: 'c1', level: 'C1', title: 'Lebenswege am Holunderhof', sub: 'Gesellschaft, Biografien, Entscheidungen' },
    { id: 'ck-a1a2', series: 'ck', level: 'A1–A2', title: 'Ein Kaffee, bitte!', sub: 'Erste Gespräche im neuen Alltag' },
    { id: 'ck-b1', series: 'ck', level: 'B1', title: 'Stammgäste', sub: 'Arbeit, Ämter und Nachbarn' },
    { id: 'ck-b2', series: 'ck', level: 'B2', title: 'Krach im Café Komma', sub: 'Konflikte, Verhandlungen, Meinungen' },
    { id: 'ck-c1', series: 'ck', level: 'C1', title: 'Letzte Runde?', sub: 'Debatten, Lebenswege, eine große Entscheidung' }
  ];
  /* series: books without "series" belong to Holunderhof 7; audio only where MP3s exist (AUDIO) */
  const SERIES = [
    { key: 'hh', name: 'Holunderhof 7', lead: 'Geschichten aus einem Haus in Essen.' },
    { key: 'ck', name: 'Café Komma', lead: 'Viele Dialoge: Gespräche in einem Café in Dortmund.' }
  ];
  const ser = b => b.series || 'hh';
  const AUDIO = { a1a2: 1, b1: 1, b2: 1, c1: 1, 'ck-a1a2': 'ck', 'ck-b1': 'ck' };  /* 1 = one ElevenLabs voice, 'ck' = several ElevenLabs voices, 'vs' = VoiceStudio (Dennis' clone voice + role voices) */
  const AUDIO_NOTE = { 1: 'KI-Stimme (ElevenLabs)', ck: 'KI-Stimmen (ElevenLabs), eine Stimme pro Figur', vs: 'KI-Stimmen: Erzähler = Dennis’ geklonte Stimme, Figuren = KI-Stimmen (VoiceStudio)' };
  const SCENE = { hh: 'eine Szene aus dem Haus Am Holunderhof 7', ck: 'eine Szene aus dem Café Komma' };
  const meta = id => BOOKS.find(b => b.id === id);
  const cache = {};
  const load = id => cache[id] || (cache[id] = fetch(`lesebuch/${id}.json?v=20261219b`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { delete cache[id]; throw e; }));
  const mem = () => { const m = DM.store || {}; if (!m.lesebuch || typeof m.lesebuch !== 'object') m.lesebuch = {}; return m; };
  const pdf = id => `material/lesebuch/${id}.pdf`;
  const norm = t => String(t || '').toLocaleLowerCase('de').replace(/[.,!?;:„“"'»«…]/g, '').replace(/\s+/g, ' ').trim();

  const css = `
.lb-page .lb-lead{margin:.3em 0 0;color:var(--dm-muted)}
.lb-shelf{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.lb-shelf li{margin:0;min-width:0}
.lb-book{display:flex;flex-direction:column;height:100%;box-sizing:border-box;border:2px solid var(--dm-line);border-radius:var(--dm-r);background:var(--dm-surface);text-decoration:none;color:var(--dm-ink);overflow:hidden;transition:transform .15s ease}
.lb-book:hover,.lb-book:focus-visible{border-color:var(--dm-tinte);transform:translateY(-2px)}
.lb-book:focus-visible{outline:3px solid var(--dm-tinte);outline-offset:3px}
.lb-book img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;object-position:50% 90%;background:#efe9f3}
.lb-book span{display:block;padding:8px 10px 12px}
.lb-book i{display:inline-block;font-style:normal;font-weight:800;font-size:.85rem;color:#fff;background:var(--dm-tinte);border-radius:8px;padding:2px 8px}
.lb-book b{display:block;margin-top:6px;font-size:1.02rem;line-height:1.25;overflow-wrap:anywhere}
.lb-book small{display:block;margin-top:2px;color:var(--dm-muted);font-size:.85rem;line-height:1.3}
@media (min-width:760px){.lb-shelf{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}}
@media (prefers-reduced-motion:reduce){.lb-book{transition:none}.lb-book:hover,.lb-book:focus-visible{transform:none}}
.lb-train{display:flex;align-items:center;gap:12px;margin:26px 0 0;padding:14px 16px;min-height:64px;box-sizing:border-box;border:2px dashed var(--dm-line);border-radius:var(--dm-r);background:var(--dm-paper);text-decoration:none;color:var(--dm-ink)}
.lb-train:hover,.lb-train:focus-visible{border-color:var(--dm-tinte)}
.lb-train>span:first-child{font-size:28px;flex:none}
.lb-train b{display:block;font-size:1.05rem}
.lb-train small{display:block;color:var(--dm-muted)}
.lb-top{display:grid;grid-template-columns:120px minmax(0,1fr);gap:14px;align-items:start;margin:6px 0 0}
.lb-top img{width:120px;height:auto;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.lb-top h1{margin:4px 0 2px;font-size:1.5rem;line-height:1.2}
.lb-top p{margin:4px 0}
@media (min-width:600px){.lb-top{grid-template-columns:180px minmax(0,1fr)}.lb-top img{width:180px}}
.lb-intro{margin:12px 0;font-size:1.05rem;line-height:1.55}
.lb-actions{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
.lb-actions .dm-btn{min-height:48px}
.lb-chs{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:8px}
.lb-chs a{display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 14px;box-sizing:border-box;border:2px solid var(--dm-line);border-radius:12px;background:var(--dm-surface);color:var(--dm-ink);text-decoration:none;font-weight:700;font-size:1.05rem}
.lb-chs a:hover,.lb-chs a:focus-visible{border-color:var(--dm-tinte)}
.lb-chs a>span:first-child{flex:none;display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:var(--dm-tinte);color:#fff;font-size:.95rem}
.lb-chs a>span:nth-child(2){flex:1;min-width:0;overflow-wrap:anywhere}
.lb-chs a.is-done>span:first-child{background:var(--dm-gruen)}
.lb-chs a .lb-ok{flex:none;color:var(--dm-gruen)}
.lb-fig{margin:10px 0 14px}
.lb-fig img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:var(--dm-r);background:#efe9f3}
.lb-fig figcaption{font-size:.8rem;color:var(--dm-muted);margin-top:4px}
.lb-audio{margin:0 0 14px;padding:10px 12px;border:2px solid var(--dm-line);border-radius:var(--dm-r);background:var(--dm-surface)}
.lb-audio p{margin:0 0 6px;font-weight:600}
.lb-audio audio{display:block;width:100%;min-height:44px}
.lb-audio .lb-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:6px}
.lb-audio small{color:var(--dm-muted);font-size:.8rem}
.lb-text p{font-size:1.1rem;line-height:1.65;margin:0 0 .9em}
.lb-page{padding-bottom:72px}
.lb-fn{display:inline;padding:0 1px;margin:0;border:0;border-bottom:2px dotted var(--dm-tinte);background:color-mix(in srgb,var(--dm-marker) 45%,transparent);color:inherit;font:inherit;cursor:pointer;border-radius:3px}
.lb-fn sup{font-size:.7em;color:var(--dm-tinte);font-weight:800;margin-left:1px}
.lb-fn[aria-expanded=true]{background:var(--dm-marker)}
.lb-fn:focus-visible{outline:3px solid var(--dm-tinte);outline-offset:1px}
.lb-tip{display:block;margin:6px 0 8px;padding:8px 12px;border-left:4px solid var(--dm-tinte);background:#eef1fb;border-radius:8px;font-size:1rem;line-height:1.45}
.lb-tip[hidden]{display:none}
.lb-notes{margin:18px 0 0;padding:12px 16px 12px 36px;border-top:2px solid var(--dm-line);font-size:.95rem;line-height:1.45;color:var(--dm-ink)}
.lb-notes li{margin:4px 0}
.lb-ex{margin:18px 0}
.lb-ex h3{margin:0 0 4px;font-size:1.1rem}
.lb-ex .lb-task{margin:0 0 8px;color:var(--dm-muted)}
.lb-ex fieldset{border:0;margin:0 0 10px;padding:0;min-width:0}
.lb-ex legend{font-weight:700;padding:0;margin:6px 0 2px}
.lb-tf{display:flex;gap:8px;flex-wrap:wrap}
.lb-tf .dm-option{flex:1 1 120px;margin:4px 0}
.lb-ex .dm-option.is-good{border-color:var(--dm-gruen);background:#eef7f1}
.lb-ex .dm-option.is-bad{border-color:var(--dm-rot);background:#fbeeed}
.lb-in{width:100%;box-sizing:border-box;min-height:46px;padding:8px 12px;border:2px solid var(--dm-line);border-radius:10px;font:inherit;font-size:1rem;background:var(--dm-surface);color:var(--dm-ink)}
.lb-in.is-good{border-color:var(--dm-gruen)}
.lb-ans{margin:4px 0 0;color:var(--dm-gruen);font-weight:700}
.lb-ans[hidden]{display:none}
.lb-order{margin:4px 0 8px;padding-left:0;list-style:none}
.lb-order li{margin:4px 0;padding:8px 12px;border:1px solid var(--dm-line);border-radius:10px;background:var(--dm-surface)}
.lb-next{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 8px}
.lb-next .dm-btn{min-height:52px;font-size:1.05rem}
.lb-sol h2{margin-top:22px}
.lb-sol ol{padding-left:22px}
.lb-sol li{margin:3px 0}
.lb-ai{font-size:.85rem;color:var(--dm-muted)}
.lb-ser{margin:34px 0 0;font-size:1.25rem}
.lb-ser-lead{margin:2px 0 0;color:var(--dm-muted)}
.lb-text p.lb-say{margin:0 0 .55em;padding:6px 0 6px 12px;border-left:4px solid var(--dm-line)}
.lb-text p.lb-say.lb-alt{border-left-color:var(--dm-tinte)}
.lb-who{font-weight:800;color:var(--dm-tinte)}
.lb-dir{font-style:italic;color:var(--dm-muted);font-size:.95em}
.lb-phr{margin:18px 0;padding:12px 16px;border:2px solid var(--dm-tinte);border-radius:var(--dm-r);background:var(--dm-paper)}
.lb-phr h2{margin:0 0 6px;font-size:1.1rem}
.lb-phr ul{margin:0;padding-left:20px}
.lb-phr li{margin:5px 0;line-height:1.4}
.lb-phr small{display:block;color:var(--dm-muted)}
`;
  if (!document.getElementById('lb-css')) { const s = document.createElement('style'); s.id = 'lb-css'; s.textContent = css; document.head.appendChild(s); }

  /* text with footnotes: [[Wort|Erklärung]] -> button + hidden explanation; collects notes for the list below */
  function richText(t, notes) {
    let out = '', last = 0; const re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g; let m;
    while ((m = re.exec(t))) {
      out += x(t.slice(last, m.index));
      notes.push([m[1], m[2]]); const k = notes.length;
      out += `<button type="button" class="lb-fn" aria-expanded="false" aria-controls="lb-tip-${k}">${x(m[1])}<sup aria-hidden="true">${k}</sup><span class="dm-vh"> (Erklärung ${k})</span></button><span class="lb-tip" id="lb-tip-${k}" role="note" hidden>${x(m[1])}: ${x(m[2])}</span>`;
      last = re.lastIndex;
    }
    return out + x(t.slice(last));
  }
  const plain = t => String(t).replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1');
  /* dialogue line "Name: text" or "Name (direction): text" – only names listed in the book's cast */
  function speaker(d, p) {
    if (!d.cast) return null;
    const m = /^([^:()[\]]{1,40}?)(?: \(([^)]{1,60})\))?: (.+)$/.exec(p);
    return m && d.cast.includes(m[1]) ? { who: m[1], dir: m[2] || '', text: m[3] } : null;
  }

  function shelf(trainingHtml) {
    const m = mem().lesebuch;
    const card = b => `<li><a class="lb-book" href="#lesen/buch/${b.id}/${m[b.id] || 1}"><img src="assets/lesebuch/${b.id}-cover-s.webp" alt="" width="360" height="537" loading="lazy"><span><i>${x(b.level)}</i><b>${x(b.title)}</b><small>${m[b.id] ? `▶ Weiterlesen: Kapitel ${m[b.id]}` : '▶ Kapitel 1 lesen'}</small></span></a><a class="lb-all" href="#lesen/buch/${b.id}">Alle Kapitel · PDF</a></li>`;
    DM.page(`<div class="dm-head"><h1>Lesen</h1><p class="dm-lead lb-lead">${BOOKS.length} Bücher in ${SERIES.length} Reihen. Wähle dein Niveau.</p></div>
      ${SERIES.map(s => `<h2 class="lb-ser">${x(s.name)}</h2><p class="lb-ser-lead">${x(s.lead)}</p><ul class="lb-shelf" aria-label="Bücher: ${x(s.name)}">${BOOKS.filter(b => ser(b) === s.key).map(card).join('')}</ul>`).join('')}
      ${trainingHtml || ''}
      <p class="lb-ai">Bilder in den Büchern: KI-generiert (Gemini). Alle Figuren sind erfunden.</p>`, 'lb-page');
  }

  function loading(id, h) {
    DM.page(`${DM.crumbs([['Lesen', '#lesen'], [meta(id).title]])}<h1>${x(h || meta(id).title)}</h1><p class="dm-small" role="status">Buch wird geladen …</p>`, 'lb-page');
  }
  function failed(p) {
    DM.page(`<h1>Keine Verbindung</h1><p class="dm-lead">Das Buch konnte nicht geladen werden. Prüfe dein Internet.</p><p class="dm-row"><button type="button" class="dm-btn" id="lb-retry">Noch einmal versuchen</button> <a class="dm-btn dm-btn-quiet" href="#lesen">Zu den Büchern</a></p>`, 'lb-page');
    $('#lb-retry').onclick = () => window.route();
  }

  function book(d) {
    const last = mem().lesebuch[d.id], st = DM.store.done || {};
    DM.page(`${DM.crumbs([['Lesen', '#lesen'], [d.title]])}
      <div class="lb-top"><img src="assets/lesebuch/${d.id}-cover-s.webp" alt="Buchcover „${x(d.title)}“ (KI-Bild)" width="360" height="537"><div><p><span class="dm-path-meta">Niveau ${x(d.level)} · 10 Kapitel</span></p><h1>${x(d.title)}</h1><p class="dm-small">${x(d.subtitle)}</p></div></div>
      <p class="lb-intro">${x(d.intro)}</p>
      <div class="lb-actions"><a class="dm-btn" href="#lesen/buch/${d.id}/${last || 1}">${last ? `▶ Weiterlesen: Kapitel ${last}` : '▶ Kapitel 1 lesen'}</a><a class="dm-btn dm-btn-quiet" href="${pdf(d.id)}" download>📄 PDF herunterladen</a></div>
      <h2>Kapitel</h2>
      <ol class="lb-chs">${d.chapters.map(c => { const done = st[`lb:${d.id}:${c.n}`]; return `<li><a href="#lesen/buch/${d.id}/${c.n}" class="${done ? 'is-done' : ''}"><span aria-hidden="true">${c.n}</span><span>${x(c.title)}</span>${done ? '<span class="lb-ok" aria-label="gelesen">✓</span>' : ''}</a></li>`; }).join('')}</ol>
      <p class="lb-next"><a class="dm-btn dm-btn-quiet" href="#lesen/buch/${d.id}/loesungen">✅ Alle Lösungen</a></p>
      <p class="lb-ai">Illustrationen: KI-generiert (Gemini). Alle Figuren und Orte sind erfunden.</p>`, 'lb-page');
  }

  function exercise(e, i, k) {
    const id = `lb-e${k}`;
    const head = `<h3>Übung ${i + 1}</h3><p class="lb-task">${x(e.task)}</p>`;
    if (e.type === 'mc' || e.type === 'tf') {
      return `<section class="dm-card lb-ex" data-kind="choice">${head}${e.items.map((it, j) => {
        const opts = e.type === 'tf' ? ['richtig', 'falsch'] : it.options;
        return `<fieldset><legend>${j + 1}. ${x(it.q)}</legend><div class="${e.type === 'tf' ? 'lb-tf' : ''}">${opts.map(o => `<label class="dm-option"><input type="radio" name="${id}-${j}" value="${x(o)}" data-ok="${o === it.answer ? 1 : 0}"><span>${x(o)}</span></label>`).join('')}</div><p class="dm-feedback" aria-live="polite"></p></fieldset>`;
      }).join('')}</section>`;
    }
    if (e.type === 'order') {
      return `<section class="dm-card lb-ex">${head}${e.items.map((it, j) => `<ul class="lb-order">${it.q.split(/\s+(?:–\s+)?(?=[A-H][:)]\s)/).map(s => `<li>${x(s)}</li>`).join('')}</ul><label class="dm-vh" for="${id}-${j}">Deine Reihenfolge</label><input class="lb-in" id="${id}-${j}" placeholder="Deine Reihenfolge, z. B. B – A – C – D" autocomplete="off"><p class="lb-ans" hidden>Lösung: ${x(it.answer)}</p>`).join('')}<p><button type="button" class="dm-btn dm-btn-quiet lb-show">Lösung zeigen</button></p></section>`;
    }
    // gap / open
    return `<section class="dm-card lb-ex">${head}${e.items.map((it, j) => `<p class="lb-q"><label for="${id}-${j}"><b>${j + 1}.</b> ${x(it.q)}</label></p>${e.type === 'open' ? `<textarea class="lb-in" id="${id}-${j}" rows="2"></textarea>` : `<input class="lb-in" id="${id}-${j}" data-answer="${x(it.answer)}" autocomplete="off" autocapitalize="off" spellcheck="false">`}<p class="lb-ans" hidden>${e.type === 'open' ? 'Mögliche Antwort' : 'Lösung'}: ${x(it.answer)}</p>`).join('')}<p><button type="button" class="dm-btn dm-btn-quiet lb-show">Lösung zeigen</button></p></section>`;
  }

  function chapter(d, n) {
    const c = d.chapters.find(c => c.n === n) || d.chapters[0]; n = c.n;
    const M = mem(); M.lesebuch[d.id] = n; M.done[`lb:${d.id}:${n}`] = 1; DM.save();
    const notes = []; let prev = '', alt = false;
    const text = c.paragraphs.map(p => {
      const s = speaker(d, p);
      if (!s) { prev = ''; return `<p>${richText(p, notes)}</p>`; }
      if (s.who !== prev) { alt = !alt; prev = s.who; }
      return `<p class="lb-say${alt ? ' lb-alt' : ''}"><span class="lb-who">${x(s.who)}</span>${s.dir ? ` <span class="lb-dir">(${x(s.dir)})</span>` : ''}: ${richText(s.text, notes)}</p>`;
    }).join('');
    const phr = (c.phrases || []).length ? `<aside class="lb-phr" aria-labelledby="lb-phr-h"><h2 id="lb-phr-h">💬 So sagt man das</h2><ul>${c.phrases.map(q => `<li><b>${x(q.phrase)}</b><small>${x(q.use)}</small></li>`).join('')}</ul></aside>` : '';
    const audio = AUDIO[d.id] ? `<section class="lb-audio" aria-label="Kapitel anhören"><p>🎧 Kapitel anhören</p><audio controls preload="none" src="audio/lesebuch/${d.id}-k${String(n).padStart(2, '0')}.mp3?v=20261211b"></audio><div class="lb-row"><button type="button" class="dm-btn dm-btn-quiet lb-slow" aria-pressed="false">🐢 Langsamer</button><small>${AUDIO_NOTE[AUDIO[d.id]]}. Tipp: Hören und mitlesen.</small></div></section>` : '';
    const total = d.chapters.length, next = n < total ? n + 1 : 0;
    DM.page(`${DM.crumbs([['Lesen', '#lesen'], [d.title, `#lesen/buch/${d.id}`], [`Kapitel ${n}`]])}
      <p class="dm-path-meta">${x(d.title)} · Kapitel ${n} von ${total} · ${x(d.level)}</p>
      <h1>${n}. ${x(c.title)}</h1>
      <figure class="lb-fig"><img src="assets/lesebuch/${d.id}-k${String(n).padStart(2, '0')}.webp" alt="${c.img_alt ? x(c.img_alt) : `Bild zur Geschichte „${x(c.title)}“: ${SCENE[ser(meta(d.id))]}`}" width="1200" height="805" loading="lazy" decoding="async"><figcaption>KI-Bild (Gemini)</figcaption></figure>
      ${audio}
      <p class="dm-small">Tipp: Tippe auf ein <span class="lb-fn" style="cursor:default">markiertes Wort</span>. Dann siehst du die Erklärung.</p>
      <div class="lb-text" lang="de">${text}</div>
      ${notes.length ? `<h2 class="dm-vh">Wörter</h2><ol class="lb-notes" aria-label="Wörter erklärt">${notes.map(([w, e]) => `<li><b>${x(w)}</b>: ${x(e)}</li>`).join('')}</ol>` : ''}
      ${phr}
      <h2>Übungen</h2>
      ${c.exercises.map((e, i) => exercise(e, i, i)).join('')}
      <nav class="lb-next" aria-label="Weiter">${next ? `<a class="dm-btn" href="#lesen/buch/${d.id}/${next}">Nächstes Kapitel →</a>` : `<a class="dm-btn" href="#lesen/buch/${d.id}/loesungen">✅ Alle Lösungen</a>`}<a class="dm-btn dm-btn-quiet" href="#lesen/buch/${d.id}">Alle Kapitel</a></nav>`, 'lb-page');
    const main = $('main .dm-page');
    main.addEventListener('click', ev => {
      const b = ev.target.closest('.lb-fn[aria-controls]');
      if (b) { const tip = document.getElementById(b.getAttribute('aria-controls')), open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', open); tip.hidden = !open; return; }
      const sl = ev.target.closest('.lb-slow');
      if (sl) { const a = $('.lb-audio audio', main), on = sl.getAttribute('aria-pressed') !== 'true'; a.playbackRate = on ? 0.8 : 1; a.defaultPlaybackRate = a.playbackRate; sl.setAttribute('aria-pressed', on); sl.textContent = on ? '🐇 Normal' : '🐢 Langsamer'; return; }
      const s = ev.target.closest('.lb-show');
      if (s) {
        const box = s.closest('.lb-ex');
        $$('.lb-ans', box).forEach(a => { a.hidden = false; });
        $$('input.lb-in[data-answer]', box).forEach(i => { if (i.value.trim()) i.classList.toggle('is-good', norm(i.value) === norm(i.dataset.answer)); });
        s.hidden = true;
      }
    });
    main.addEventListener('keydown', ev => {
      if (ev.key !== 'Escape') return;
      const b = ev.target.closest && ev.target.closest('.lb-fn[aria-expanded=true]');
      if (b) { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).hidden = true; }
    });
    main.addEventListener('change', ev => {
      const r = ev.target; if (r.type !== 'radio' || !r.closest('.lb-ex')) return;
      const fs = r.closest('fieldset'), ok = r.dataset.ok === '1', fb = $('.dm-feedback', fs);
      $$('.dm-option', fs).forEach(l => l.classList.remove('is-good', 'is-bad'));
      r.closest('.dm-option').classList.add(ok ? 'is-good' : 'is-bad');
      const right = $$('input', fs).find(i => i.dataset.ok === '1');
      fb.className = 'dm-feedback ' + (ok ? 'good' : 'bad');
      fb.textContent = ok ? 'Richtig! 🎉' : `Leider falsch. Richtig ist: ${right ? right.value : ''}`;
      if (!ok && right) right.closest('.dm-option').classList.add('is-good');
    });
  }

  function solutions(d) {
    const ans = (e, it) => e.type === 'order' ? x(it.answer) : `${x(it.q)} <b>→ ${x(it.answer)}</b>`;
    DM.page(`${DM.crumbs([['Lesen', '#lesen'], [d.title, `#lesen/buch/${d.id}`], ['Lösungen']])}
      <h1>Lösungen: ${x(d.title)}</h1><p class="dm-small">Bei Schreibaufgaben ist die Lösung nur ein Beispiel – andere passende Antworten sind auch richtig.</p>
      <div class="lb-sol">${d.chapters.map(c => `<h2>Kapitel ${c.n}: ${x(c.title)}</h2>${c.exercises.map((e, i) => `<h3>Übung ${i + 1}</h3><ol>${e.items.map(it => `<li>${ans(e, it)}</li>`).join('')}</ol>`).join('')}`).join('')}</div>
      <nav class="lb-next" aria-label="Weiter"><a class="dm-btn" href="#lesen/buch/${d.id}">Zurück zum Buch</a><a class="dm-btn dm-btn-quiet" href="#lesen">Alle Bücher</a></nav>`, 'lb-page');
  }

  /* #lesen/buch/<id>[/<n>|/loesungen] – returns a promise (site.js sets the title when the page is ready) */
  function route(p) {
    const id = p[2], b = meta(id);
    if (!b) { shelf(); return; }
    const sub = p[3];
    if (!cache[id + ':ok']) loading(id);
    return load(id).then(d => {
      cache[id + ':ok'] = 1;
      if (location.hash.slice(1).split('/')[2] !== id) return;
      if (sub === 'loesungen') solutions(d);
      else if (sub && /^\d+$/.test(sub)) chapter(d, Number(sub));
      else book(d);
    }, () => failed(p));
  }

  DM.lesebuch = { books: BOOKS, shelf, route, plain };
})();
