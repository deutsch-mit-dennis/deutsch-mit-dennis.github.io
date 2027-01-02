/* Lernspiele – gemeinsame Grundlage (Route #spiele und #spiele/<id>).
   Jedes Spiel liegt in spiele/<id>.js und meldet sich so an:

   DMGame.register({
     id: 'zahlen', title: 'Zahlen-Ohr', icon: '🔢', level: 'A1–B1',
     desc: 'Ein Satz zur Karte',            // für die Übersicht
     intro: 'Ein, zwei Sätze Spielregel',   // Startbildschirm
     options: [{ id: 'A', label: 'A1–A2' }, { id: 'B', label: 'B1' }],   // optional: Auswahl vor dem Start (z. B. Niveau/Thema)
     cat: 'basis' | 'alltag' | 'b2' | 'lid',  // Bereich auf der Übersicht (Standard: basis)
     calm: true,                            // Spiel mit Uhr, aber ohne Bereit-Karte: Auswahl „Mit Uhr / In Ruhe“ auf der Regelseite
     start(api, option) { … }              // baut das Spiel in api.el
   });

   api:
     api.el                       – Container für das Spiel (leer)
     api.hud({ progress: 0..1, score, lives, time })   – Kopfzeile aktualisieren (nur angegebene Felder)
     api.feedback(ok, html)       – grüne/rote Rückmeldebox unter dem Spiel (html = sichere, bereits escapte Zeichenkette)
     api.clearFeedback()
     api.next(label, fn, { keep }) – zeigt den „Weiter“-Knopf (Enter löst ihn aus); fn wird beim Klick aufgerufen. Stoppt den Ton,
                                  scrollt Rückmeldung + Knopf ins Bild und danach die neue Aufgabe nach oben (keep: true = nicht nach oben scrollen)
     api.frame()                  – Spiel so scrollen, dass die Kopfzeile (Punkte/Leben/Zeit) oben unter dem Seitenkopf steht
     api.lock(ms)                 – Tippen und Zifferntasten kurz sperren (gegen Doppeltipp auf neue Antwortknöpfe)
     api.finish({ score, max, rate, wrong: [{ correct, tip, task }] })   – Ergebnisseite, speichert Highscore (je Option);
                                  rate 0..1 = Trefferquote für die Überschrift, wenn es keinen Höchstwert gibt (max 0)
     api.save({ score })          – speichert Highscore/Spielanzahl ohne Ergebnisseite (für Spiele mit eigenem Schlussbildschirm)
   Optional im Spiel: autoStart() → true = Startbildschirm überspringen (z. B. wenn schon einmal gespielt)
     api.speak(text, onend)       – liest vor (natürliche Aufnahme, falls vorhanden, sonst Gerätestimme)
     api.esc(str), api.shuffle(arr), api.pick(arr, n)
     api.timer(seconds, onTick(rest), onEnd) → { stop() }   – Countdown
     api.after(ms, fn) → { stop() }        – wie setTimeout, für Spiele mit Uhr (hält bei Pause an)
     api.loop(fn(dt)) → { stop() }         – Bewegung (fallende Karten), dt in Sekunden (hält bei Pause an)
     api.ready({ title, text, time, calm }, fn)  – Bereit-Karte: zeigt Regel + Knopf „Los geht’s“ (id sp-los); fn läuft erst nach dem Tippen.
                                  PFLICHT für jedes Spiel mit Uhr (api.timer, Countdown, fallende Karten): die Uhr startet nie von selbst.
     api.go()                     – „der Spieler hat getippt“ ohne Bereit-Karte (z. B. Memory: Stoppuhr ab der ersten Karte)
     Sicherheitsnetz: startet api.timer, bevor der Spieler getippt hat, warnt die Konsole auf localhost (console.warn).
     api.vibrate()                – kurzes Vibrieren bei Fehlern (Handy)
   „Nur meine Fehler üben“: task = beliebiger Merker für die falsch gelöste Aufgabe. Der Knopf erscheint nur, wenn es solche gibt, und
     startet das Spiel neu mit api.practice = [task, …] (sonst null). Das Spiel fragt dann genau diese Aufgaben. Dabei läuft nie eine Uhr (api.calm ist true) und es gibt keine Leben. api.pick(pool, n)
     liefert sie von selbst, wenn sie im pool liegen. Übungsrunden speichern keinen Rekord; keine Einträge ins Fehlerheft schreiben.
   „In Ruhe – ohne Uhr“: api.ready({ …, calm: 'Text ohne Uhr' }) zeigt die Auswahl; danach ist api.calm true. api.timer zählt dann nicht,
     die Zeit bleibt ausgeblendet, es gibt keinen Rekord. Das Spiel braucht selbst ein Ende (feste Zahl Aufgaben) und bewegt nichts.
   Automatische Pause: geht der Tab in den Hintergrund, halten api.timer/after/loop an und der Ton stoppt; danach „Pause“ bis zum Tippen.
     Läuft gerade nichts (Erklärung, Spiel ohne Uhr), erscheint keine Pause. onend bekommt (false, 'pause'); api.onPause = eigener Ton aus.
   Gestaltung: Klassen aus extras.css nutzen (ch-opt, ch-chip, ch-pool, ch-built, ch-feedback …), eigene Klassen mit Präfix sp-<id>-.
   Fortschritt/Highscore: localStorage 'dm-spiele' { <id>: { best, bests: { <option>: n }, plays, last, opt, calm } }. */
(() => {
  const KEY = 'dm-spiele', games = [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const get = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
  const put = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
  const $ = (s, r = document) => r.querySelector(s);
  let live = null;   // clocks, movement and sound of the open game (built in play)
  const stopAll = () => { live?.end(); live = null; try { window.speechSynthesis?.cancel(); } catch {} try { window.DM?.stopSpeaking?.(); } catch {} };
  // records per option (ladder and marathon are not comparable); an old single record belongs to the option played last
  const bestsOf = (g, s) => s.bests || (s.best != null ? { [(g.options.find(o => o.id === s.opt) || g.options[0]).id]: s.best } : {});
  const bestOf = (g, s, opt) => g.options && g.options.length ? bestsOf(g, s)[opt] : s.best;
  const store = (g, opt, score) => {
    const all = get(), s = all[g.id] || {}, r = { ...s, best: Math.max(score, s.best ?? 0), plays: (s.plays || 0) + 1, last: Date.now(), opt };
    if (g.options && g.options.length && opt != null) { const b = bestsOf(g, s); r.bests = { ...b, [opt]: Math.max(score, b[opt] ?? 0) }; }
    all[g.id] = r; put(all);
    return s;
  };
  // bottom edge of the sticky page header
  const headBottom = () => Math.max(0, document.querySelector('header.dm-header')?.getBoundingClientRect().bottom || 0);
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // choice "with clock / without clock", remembered per game
  const saveCalm = (g, on) => { const all = get(), s = all[g.id] || {}; if (!!s.calm === on) return; s.calm = on; all[g.id] = s; put(all); };
  const calmChoice = on => `<fieldset class="ch-level sp-calm"><legend class="dm-sr">Mit oder ohne Uhr?</legend><label><input type="radio" name="sp-calm" value=""${on ? '' : ' checked'}><span>Mit Uhr</span></label><label><input type="radio" name="sp-calm" value="1"${on ? ' checked' : ''}><span>In Ruhe – ohne Uhr</span></label></fieldset>`;
  const calmPicked = () => !!$('input[name=sp-calm]:checked')?.value;

  const crumbs = g => DM.crumbs([['Spielen', '#spiele'], [g.title]]);

  const CATS = [
    { id: 'dtz', icon: '🎯', t: 'Prüfung DTZ', d: 'Für den Deutsch-Test für Zuwanderer: gemeinsam etwas planen und die passenden Redemittel finden.' },
    { id: 'abenteuer', icon: '🏃', t: 'Abenteuer', d: 'Spiele mit Geschichte: laufen und springen mit Lino oder neu in einer deutschen Stadt ankommen – Deutsch lernen nebenbei.' },
    { id: 'basis', icon: '🧩', t: 'Wörter und Grammatik', d: 'Zahlen, Artikel, Verben, Memory und Briefe – für A1 bis B1.' },
    { id: 'alltag', icon: '🛒', t: 'Alltag: Reisen, Einkaufen, Ämter', d: 'Wortschatz für Bahnhof, Supermarkt, Arzt, Wohnung und Behörden – ganz ohne Prüfungsdruck.' },
    { id: 'b2', icon: '💼', t: 'Beruf und Prüfung B1–B2', d: 'Für DTB B1, DTB B2 und telc B2: Telefonieren, Berufswortschatz, formelle E-Mails, Nominalstil, Redemittel, Präpositionen und Konnektoren.' },
    { id: 'lid', icon: '🇩🇪', t: 'Test „Leben in Deutschland“', d: 'Prüfungsfragen, Geschichte und Staat – spielerisch wiederholen.' }
  ];
  const catOf = g => g.cat || 'basis';
  const card = (g, s) => `<a class="sp-card" href="/spiele/${g.id}/"><span class="sp-ic" aria-hidden="true">${g.icon}</span><span class="sp-t"><b>${esc(g.title)}</b><span>${esc(g.desc)}</span><small>${esc(g.level || '')}${s[g.id]?.best != null ? ` · Rekord: ${Number(s[g.id].best) || 0}` : ''}</small></span></a>`;
  const BILD = '<a class="sp-card" href="/bild/"><span class="sp-ic" aria-hidden="true">🖼</span><span class="sp-t"><b>Bild beschreiben</b><span>Endungen und Relativsätze an Bildern – wie im DTZ.</span><small>A2–B1</small></span></a>';

  /* level filter of the game list: starts with the learner's own level (A0 = A1) */
  const LV = ['A1', 'A2', 'B1', 'B2'];
  let levelPick = null, allOpen = false;
  /* #spiele first screen: three big choices; the full list (all categories, level filter) folds into "Alle Spiele" */
  const BIG = [
    ['lino', '/spiele/lino/', '🏃', 'Lino läuft', 'Laufen, springen, Deutsch lernen'],
    ['mikula', '/spiele/mikula/', '🧔', 'Mikula sucht den Weg', 'Abenteuer in deutschen Städten'],
    ['karteikarten', '/spiele/karteikarten/', '🃏', 'Wörter wischen', 'Karteikarten A1–C1 mit Wiederholung'],   // 'Der, die, das' moved to "Alle Spiele" (2026-12-18)
    ['challenge', '#challenge/start', '⚡', 'Tages-Challenge', '10 Aufgaben, 3 Minuten – jeden Tag neu'],
    ['kahoot', '#kahoot', '🎲', 'Gemeinsam spielen', 'Für den Kurs oder zu Hause – mit Freunden spielen']   // Kahoot quizzes (not a registered game)
  ];
  const FEAT = new Set(BIG.map(b => b[0]));   // featured on the first screen: left out of "Weitere Spiele"
  const bigOk = id => id === 'kahoot' || (id === 'challenge' && window.DMChallenge) || games.some(g => g.id === id);
  const fits = (g, lv) => { const m = String(g.level || '').match(/[ABC][12]/g); if (!m) return true; const all = [...LV, 'C1', 'C2'], i = all.indexOf(lv); return all.indexOf(m[0]) <= i && i <= all.indexOf(m[m.length - 1]); };
  function hub(only) {
    stopAll();
    const own = DM.store && DM.store.level === 'A0' ? 'A1' : DM.store && DM.store.level;
    const pickLv = levelPick || own, lv = !only && LV.includes(pickLv) ? pickLv : '';
    const s = get(), c = CATS.find(x => x.id === only);
    const tabCats = CATS.filter(k => games.some(g => catOf(g) === k.id));   // no empty tabs (e.g. 'dtz' without games)
    const section = k => {
      const list = games.filter(g => catOf(g) === k.id && (!lv || fits(g, lv)) && (c || !FEAT.has(g.id)));
      if (!list.length) return '';
      return `<section class="sp-cat" id="sp-cat-${k.id}" aria-labelledby="sp-h-${k.id}">
        <h2 id="sp-h-${k.id}"><span aria-hidden="true">${k.icon}</span> ${esc(k.t)}</h2><p class="sp-cat-d">${esc(k.d)}</p>
        <div class="sp-grid">${list.map(g => card(g, s)).join('')}${k.id === 'basis' && (!lv || lv === 'A2' || lv === 'B1') ? BILD : ''}</div>${k.id === 'lid' && window.LID_QUELLE_HTML ? window.LID_QUELLE_HTML : ''}</section>`;
    };
    DM.page(`${DM.crumbs([['Spielen', c ? '#spiele' : null], ...(c ? [[c.t]] : [])])}
      <div class="dm-head"><h1>${c ? esc(c.t) : 'Lernspiele'}</h1>${c ? `<p class="dm-lead">${esc(c.d)}</p>` : ''}</div>
      ${!c ? `<ul class="sp-big">${BIG.filter(([id]) => bigOk(id)).map(([, href, ic, t, sub]) => `<li><a class="sp-bigtile" href="${href}"><span class="sp-ic" aria-hidden="true">${ic}</span><span><b>${t}</b><small>${sub}</small></span><span class="sp-go" aria-hidden="true">▶</span></a></li>`).join('')}</ul>
      <details class="dm-more sp-all"${allOpen ? ' open' : ''}><summary>Weitere Spiele (${games.filter(g => !FEAT.has(g.id)).length})<small>Nach Bereich und Niveau</small></summary>
      <p class="dm-lead">Kurz, schnell und mit sofortiger Rückmeldung – auf dem Handy und am Computer. Ohne Anmeldung.</p>` : ''}
      <div class="sp-filter-wrap"><nav class="sp-tabs" aria-label="Bereiche"><a href="#spiele"${!c ? ' aria-current="page"' : ''}>Alle</a>${tabCats.map(k => `<a href="#spiele/${k.id}"${c === k ? ' aria-current="page"' : ''}><span aria-hidden="true">${k.icon}</span> ${esc(k.t.split(':')[0].replace('Test „Leben in Deutschland“', 'Leben in Deutschland'))}</a>`).join('')}</nav></div>
      ${!c ? `<div class="lh-chips sp-lv-filter" role="group" aria-label="Niveau">${['Alle', ...LV].map(l => `<button type="button" data-lv="${l}" aria-pressed="${l === (lv || 'Alle')}">${l === 'Alle' ? 'Alle Niveaus' : l}</button>`).join('')}</div>` : ''}
      ${(c ? [c] : CATS).map(section).join('')}${!c ? '</details>' : ''}`, 'sp-page');
    allOpen = false;
    document.querySelectorAll('.sp-lv-filter button').forEach(b => { b.onclick = () => { levelPick = b.dataset.lv; allOpen = true; const y = window.scrollY; hub(); window.scrollTo(0, y); }; });
    const tabs = document.querySelector('.sp-tabs'), wrap = tabs && tabs.parentElement;
    if (tabs) {
      const upd = () => wrap.classList.toggle('is-end', tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 4);
      tabs.addEventListener('scroll', upd, { passive: true });
      const cur = tabs.querySelector('[aria-current]'); if (cur && cur.offsetLeft > tabs.clientWidth - 60) tabs.scrollLeft = cur.offsetLeft - 16;
      upd();
    }
  }

  // default option without a start screen: last choice, else the option matching the learner's level, else the first
  const defOpt = g => {
    if (!g.options || !g.options.length) return undefined;
    const s = get()[g.id] || {};
    if (g.options.some(o => o.id === s.opt)) return s.opt;
    const own = DM.store && DM.store.level === 'A0' ? 'A1' : DM.store && DM.store.level;
    const m = own && g.options.find(o => String(o.label || '').includes(own) || String(o.id).toUpperCase() === own);
    return (m || g.options[0]).id;
  };
  function intro(g, force) {
    stopAll();
    if (!force) {
      try { if (g.autoStart?.()) return play(g); } catch {}
      return play(g, defOpt(g));
    }
    const s = get()[g.id] || {};
    DM.page(`${crumbs(g)}
      <section class="ch-card sp-intro"><span class="sp-ic sp-ic-big" aria-hidden="true">${g.icon}</span><h1>${esc(g.title)}</h1><p class="sp-lead">${esc(g.intro || g.desc)}</p>
        <p class="sp-best" id="sp-best" hidden></p>
        ${g.options ? `<fieldset class="ch-level"><legend>${esc(g.optionsLabel || 'Wähle')}</legend>${g.options.map((o, i) => `<label><input type="radio" name="sp-opt" value="${esc(o.id)}"${(g.options.some(x => x.id === s.opt) ? s.opt === o.id : i === 0) ? ' checked' : ''}><span>${esc(o.label)}</span></label>`).join('')}</fieldset>` : ''}
        ${g.calm ? calmChoice(!!s.calm) : ''}
        <div class="ch-actions"><button type="button" class="dm-btn ch-go" id="sp-start">Spiel starten</button></div>
        ${catOf(g) === 'lid' && window.LID_QUELLE_HTML ? window.LID_QUELLE_HTML : ''}
        <p class="dm-small"><a href="#spiele/${catOf(g)}">← Weitere Spiele: ${esc((CATS.find(k => k.id === catOf(g)) || CATS[0]).t)}</a></p>
      </section>`, 'sp-page');
    const showBest = () => {
      const b = bestOf(g, s, document.querySelector('input[name=sp-opt]:checked')?.value), p = $('#sp-best');
      p.hidden = b == null; p.innerHTML = b == null ? '' : `🏆 Dein Rekord: <b>${b}</b> · ${s.plays || 0}× gespielt`;
    };
    showBest();
    document.querySelectorAll('input[name=sp-opt]').forEach(i => i.addEventListener('change', showBest));
    $('#sp-start').onclick = () => {
      const opt = document.querySelector('input[name=sp-opt]:checked')?.value;
      const all = get(), old = all[g.id] || {}; all[g.id] = { ...old, ...(g.options && old.best != null ? { bests: bestsOf(g, old) } : {}), opt }; put(all);
      if (g.calm) saveCalm(g, calmPicked());
      play(g, opt);
    };
  }

  // practice: tasks answered wrong in the last round (button "Nur meine Fehler üben"), otherwise null
  function play(g, opt, practice = null) {
    stopAll();
    DM.page(`${crumbs(g)}
      <section class="ch-card sp-play sp-${g.id}">
        <div class="sp-play-top"><h1 class="sp-play-h"><span aria-hidden="true">${g.icon}</span> ${esc(g.title)}</h1><a class="sp-rules" href="#spiele/${g.id}/regeln">ⓘ Regeln${g.options ? ' und Auswahl' : ''}</a></div>
        <div class="ch-top sp-hud"><span class="sp-prog-n"></span><div class="ch-bar"><i style="width:0%"></i></div><span class="sp-time" hidden></span><span class="sp-lives" hidden></span><span class="ch-score">⭐ 0</span></div>
        <div class="sp-area"></div>
        <div class="ch-feedback" hidden></div>
        <p class="sp-sr" role="status" aria-live="polite"></p>
        <div class="ch-actions"><button type="button" class="dm-btn" id="sp-next" hidden>Weiter</button></div>
      </section>`, 'sp-page');
    window.scrollTo({ top: 0, behavior: 'instant' });
    const root = $('.sp-play'), area = $('.sp-area', root);
    // "Regeln" while the address already is …/regeln (started from there): no hashchange, so draw the rules directly
    const rl = $('.sp-rules', root);
    rl.addEventListener('click', e => { if (location.hash === rl.getAttribute('href')) { e.preventDefault(); intro(g, true); window.scrollTo({ top: 0, behavior: 'instant' }); } });
    // short lock against double taps: only real taps (detail > 0), keyboard and scripts pass
    let lockUntil = 0;
    root.addEventListener('click', e => { if (performance.now() < lockUntil && e.detail > 0 && !e.target.closest('.sp-rules')) { e.preventDefault(); e.stopPropagation(); } }, true);
    let tapUntil = 0;   // the second tap of a double tap on the pause must not hit the game (some games react to pointerdown)
    root.addEventListener('pointerdown', e => { if (performance.now() < tapUntil) { e.preventDefault(); e.stopPropagation(); } }, true);
    root._locked = () => performance.now() < lockUntil;
    const own = g.id === 'lino';   // Lino scrolls and stops its sound itself
    // feedback and "Weiter" must be visible without scrolling by hand
    const reveal = () => requestAnimationFrame(() => {
      if (own || !root.isConnected || root.matches('.ar-live, .ar-whack')) return;
      const n = $('#sp-next', root), fb = $('.ch-feedback', root), last = n.hidden ? fb : n;
      if (last.hidden) return;
      const over = last.getBoundingClientRect().bottom + 12 - innerHeight;
      if (over <= 0) return;
      const room = (fb.hidden ? last : fb).getBoundingClientRect().top - headBottom() - 8;   // never push the feedback under the header
      if (room > 0) window.scrollBy({ top: Math.min(over, room), behavior: calm() ? 'instant' : 'smooth' });
    });
    const dev = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    // everything that runs by itself in a timed game is a job here, so the pause can hold all of it at once
    const jobs = new Set();
    let held = false, dead = false, said = null, again = null, picked = null;
    const add = j => { if (!dead) { jobs.add(j); if (!held) j.go(); } return j; };
    const wait = (ms, fn) => {
      let left = ms, at = 0, id = 0;
      const j = {
        go() { at = performance.now(); id = setTimeout(() => { jobs.delete(j); fn(); }, Math.max(0, left)); },
        hold() { clearTimeout(id); left -= performance.now() - at; },
        stop() { clearTimeout(id); jobs.delete(j); }
      };
      return add(j);
    };
    const pauseKey = e => {
      e.stopImmediatePropagation();
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Tab') e.preventDefault();
      else if (!e.repeat && ['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); resume(); }
    };
    let back = null;
    function resume() {
      if (!held) return;
      held = false;
      window.removeEventListener('keydown', pauseKey, true);
      $('.sp-pause')?.remove();
      if (back?.isConnected) back.focus({ preventScroll: true });
      api.lock(400); tapUntil = performance.now() + 400;
      jobs.forEach(j => j.go());
      if (again) { const a = again; again = null; api.speak(a.text, a.onend); }
    }
    const mine = live = {
      end() { dead = true; jobs.forEach(j => j.stop()); jobs.clear(); if (held) { $('.sp-pause')?.remove(); window.removeEventListener('keydown', pauseKey, true); } },
      show() { if (held) $('.sp-pause button')?.focus({ preventScroll: true }); },
      pause() {
        if (own || dead || held || !root.isConnected) return;   // Lino pauses itself
        try { api.onPause?.(); } catch {}
        const cut = said; said = null;
        if (cut) cut.off = true;
        try { DM.stopSpeaking?.(); } catch {}
        if (!jobs.size) { cut?.onend?.(false, 'pause'); return; }   // no clock is running: nothing to continue, no overlay
        again = cut;
        held = true; jobs.forEach(j => j.hold());
        back = document.activeElement;
        document.body.insertAdjacentHTML('beforeend', '<div class="sp-pause" role="dialog" aria-modal="true" aria-labelledby="sp-pause-t" aria-describedby="sp-pause-d"><div><p class="sp-pause-t" id="sp-pause-t"><span aria-hidden="true">⏸</span> Pause</p><p id="sp-pause-d">Das Spiel wartet auf dich. Tippe, wenn du bereit bist.</p><button type="button" class="dm-btn ch-go">Weiter</button></div></div>');
        $('.sp-pause').onclick = resume;
        window.addEventListener('keydown', pauseKey, true);
        mine.show();
      }
    };
    const api = {
      practice: practice && practice.length ? practice : null,
      calm: !!(practice && practice.length) || (!!g.calm && !!(get()[g.id] || {}).calm),   // practising mistakes: never a clock, every mistake is asked
      el: area, esc, shuffle,
      pick: (a, n) => api.practice?.every(t => a.includes(t)) ? shuffle(api.practice) : (picked = shuffle(a).slice(0, n)),
      hud(o) {
        if (o.progress != null) { $('.ch-bar i', root).style.width = Math.round(o.progress * 100) + '%'; }
        if (o.step != null) $('.sp-prog-n', root).textContent = o.step;
        if (o.score != null) $('.ch-score', root).textContent = '⭐ ' + o.score;
        if (o.lives != null) { const l = $('.sp-lives', root); l.hidden = false; l.textContent = '❤️'.repeat(Math.max(0, o.lives)) + '🤍'.repeat(Math.max(0, (o.maxLives || 3) - o.lives)); l.setAttribute('aria-label', o.lives + ' Leben'); }
        if (o.time != null && !api.calm) { const t = $('.sp-time', root); t.hidden = false; t.textContent = '⏱ ' + o.time; t.classList.toggle('is-low', o.time <= 5); }
      },
      feedback(ok, html) { const f = $('.ch-feedback', root); f.hidden = false; f.className = 'ch-feedback ' + (ok ? 'is-ok' : 'is-bad'); f.innerHTML = html; const sr = $('.sp-sr', root); if (sr) sr.textContent = f.textContent.replace(/\s+/g, ' ').trim(); if (!ok) { api.vibrate(); reveal(); } },
      clearFeedback() { const f = $('.ch-feedback', root); f.hidden = true; f.innerHTML = ''; const sr = $('.sp-sr', root); if (sr) sr.textContent = ''; $('#sp-next').hidden = true; },
      next(label, fn, o = {}) {
        const b = $('#sp-next'); b.textContent = label || 'Weiter'; b.hidden = false;
        b.onclick = () => {
          b.hidden = true;
          if (!own) { api.lock(350); said = null; try { DM.stopSpeaking?.(); } catch {} }
          fn();
          if (!own && !o.keep && root.isConnected && $('.sp-hud', root).getBoundingClientRect().top < headBottom()) api.frame();
        };
        b.focus({ preventScroll: true }); reveal();
      },
      lock(ms = 400) { lockUntil = performance.now() + ms; },
      frame() { if (root.isConnected) window.scrollBy({ top: $('.sp-hud', root).getBoundingClientRect().top - headBottom() - 8, behavior: 'instant' }); },
      speak(text, onend) {
        if (!DM.speak) { onend?.(false); return false; }
        if (own) return DM.speak(text, { onend });
        if (document.hidden) { setTimeout(() => onend?.(false, 'pause')); return true; }   // never start to talk in the background
        const my = said = { text, onend };
        return DM.speak(text, { onend: (...a) => { if (my.off) return; if (said === my) said = null; onend?.(...a); } });
      },
      ready(o, fn) {
        o = o || {};
        if (api.practice && o.calm) o = { ...o, text: 'Übe nur deine Fehler. Du hast so viel Zeit, wie du brauchst.', calm: null, time: null };
        const title = o.title && api.practice ? `${o.title} – nur deine Fehler (${api.practice.length})` : o.title;
        api.hud({ step: 'Bereit?', ...(o.time ? { time: o.time } : {}) });
        area.innerHTML = `<div class="sp-ready">${title ? `<p class="sp-ready-t"><b>${esc(title)}</b></p>` : ''}${o.text ? `<p class="sp-ready-d" aria-live="polite"></p>` : ''}${o.calm ? calmChoice(!!(get()[g.id] || {}).calm) : ''}${o.calm ? '' : '<p class="dm-small">Das Spiel startet erst, wenn du tippst.</p>'}<button type="button" class="dm-btn ch-go" id="sp-los">Los geht\u2019s</button></div>`;
        const b = $('#sp-los', area), paint = () => {
          const off = !!o.calm && calmPicked();
          if (o.text) $('.sp-ready-d', area).textContent = off ? o.calm : o.text;
          if (o.time) $('.sp-time', root).hidden = off;
        };
        paint();
        area.querySelectorAll('input[name=sp-calm]').forEach(i => i.addEventListener('change', paint));
        b.onclick = () => { if (!area.isConnected || api._ready) return;
          if (o.calm) { api.calm = calmPicked(); saveCalm(g, api.calm); }
          api.go(); area.innerHTML = ''; api.hud({ step: '' });
          // small screens: title and breadcrumbs scroll away, the whole game is visible before anything moves
          if (!own && (innerWidth <= 900 || innerHeight <= 800)) api.frame();
          fn(); };
        b.focus({ preventScroll: true });
      },
      go() { api._ready = true; },
      after(ms, fn) { if (!api.calm) return wait(ms, fn); const id = setTimeout(fn, ms); return { stop() { clearTimeout(id); } }; },
      loop(fn) {
        let last = 0, id = 0;
        const tick = now => { const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now; id = requestAnimationFrame(tick); fn(dt); };
        return add({ go() { last = performance.now(); id = requestAnimationFrame(tick); }, hold() { cancelAnimationFrame(id); }, stop() { cancelAnimationFrame(id); jobs.delete(this); } });
      },
      timer(sec, onTick, onEnd) {
        if (api.calm) return { stop() {} };   // "In Ruhe – ohne Uhr"
        if (!api._ready && dev) console.warn(`[spiele] ${g.id}: api.timer started before the player tapped "Los geht’s" (use api.ready)`);
        let rest = sec, off = false, j = null;
        const step = () => { rest--; onTick?.(rest); if (off || dead) return; if (rest <= 0) onEnd?.(); else j = wait(1000, step); };
        onTick?.(rest); j = wait(1000, step);
        return { stop() { off = true; j.stop(); } };
      },
      vibrate() { try { navigator.vibrate?.(60); } catch {} },
      finish(r) {
        if (!root.isConnected) return;   // page already left: never overwrite it
        stopAll();
        // sentence tasks from api.pick (Satz-Baumeister) are found again by their text
        const plain = t => String(t).toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
        const from = api.practice || picked || [];
        (r?.wrong || []).forEach(w => { w.task ??= from.find(t => Array.isArray(t?.sols) && t.sols.some(x => plain(x) === plain(w.correct))); });
        result(g, opt, r, api);
      },
      save({ score = 0 } = {}) { if (!api.practice && !api.calm) store(g, opt, score); }
    };
    try { g.start(api, opt); } catch (e) { console.error(e); area.innerHTML = '<p>Das Spiel konnte nicht starten. Bitte lade die Seite neu.</p>'; }
  }

  // after a game: one step closer to the exam (a game can set its own g.next = [[href, label], …])
  const NEXT = {
    basis: [['#grammatik', 'Grammatik üben'], ['#challenge', 'Tages-Challenge']],
    alltag: [['#hoeren', 'Hören üben'], ['#pruefung/dtz', 'Prüfungstraining DTZ']],
    dtz: [['#training/dtz-sprechen', 'DTZ Sprechen Teil 3 üben'], ['#simulation/dtz', 'DTZ-Probeprüfung']],
    b2: [['#sprachbausteine', 'Sprachbausteine üben'], ['#pruefung/dtbb2', 'Prüfungstraining B2']],
    lid: [['#lid', 'Alle LiD-Fragen'], ['#simulation/lid', 'LiD-Test simulieren']],
    abenteuer: [['#challenge', 'Tages-Challenge'], ['#spiele', 'Alle Lernspiele']],
  };
  function result(g, opt, { score = 0, max = 0, rate = null, wrong = [] } = {}, { practice, calm: quiet } = {}) {
    const free = !!practice || !!quiet;   // practice rounds and rounds without a clock never touch the record
    const tasks = [...new Set(wrong.map(w => w.task).filter(t => t != null))];
    const s = free ? get()[g.id] || {} : store(g, opt, score), old = bestOf(g, s, opt);
    const pct = max ? score / max : rate;   // null = points only, no rating possible
    // a record only counts as one when it beats an earlier round and is a decent score (no confetti for 1 of 10)
    const isBest = free || old == null || score > old, isRecord = !free && old != null && score > old && (!max || pct >= 0.5);
    DM.page(`${crumbs(g)}
      <section class="ch-card ch-result sp-result"><p class="ch-kicker">${esc(g.title)}</p>
        <h1>${practice && !wrong.length ? 'Super – alle Fehler verbessert!' : isRecord ? 'Neuer Rekord! 🏆' : pct == null && score > 0 ? 'Runde geschafft!' : pct >= 0.9 ? 'Ausgezeichnet!' : pct >= 0.6 ? 'Gut gemacht!' : 'Weiter üben – du schaffst das!'}</h1>
        <p class="ch-big">${score}${max ? ` <small>von ${max}</small>` : ' <small>Punkte</small>'}</p>
        ${!isBest ? `<p class="sp-best">Dein Rekord: <b>${old}</b></p>` : ''}
        ${free ? `<p class="sp-best">${practice ? 'Übungsrunde' : 'Runde ohne Uhr'} – ohne Rekord</p>` : ''}
        <div class="ch-actions"><button type="button" class="dm-btn ch-go" id="sp-again">${esc(g.againLabel || (practice ? 'Neue Runde spielen' : 'Nochmal spielen'))}</button>${tasks.length ? `<button type="button" class="dm-btn dm-btn-quiet" id="sp-errors">Nur meine Fehler üben (${tasks.length})</button>` : ''}<a class="dm-btn dm-btn-quiet" href="#spiele/${catOf(g)}">Andere Spiele</a></div>
        ${(g.next || NEXT[catOf(g)] || []).length ? `<p class="sp-next-step">Nächster Schritt: ${(g.next || NEXT[catOf(g)]).map(([h, t]) => `<a href="${esc(h)}">${esc(t)} →</a>`).join(' · ')}</p>` : ''}
        ${wrong.length ? `<details class="ch-review" open><summary>Das solltest du dir merken (${wrong.length})</summary><ul>${wrong.slice(0, 15).map(w => `<li><b>${esc(w.correct)}</b>${w.tip ? ` – ${esc(w.tip)}` : ''}</li>`).join('')}</ul></details>` : ''}
      </section>`, 'sp-page');
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (isRecord || (pct != null && pct >= 0.9)) DM.celebrate?.($('.sp-result'));
    $('#sp-again').onclick = () => play(g, opt);
    const er = $('#sp-errors'); if (er) er.onclick = () => play(g, opt, tasks);
  }

  // Tastatur: Enter = Weiter, 1–4 = Antwortknopf (.ch-opt[data-k])
  document.addEventListener('keydown', e => {
    const pl = document.querySelector('.sp-play'); if (!pl || e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = document.activeElement?.tagName;
    if (e.key === 'Enter') { const n = document.getElementById('sp-next'); if (n && !n.hidden && document.activeElement !== n && tag !== 'TEXTAREA') { e.preventDefault(); n.click(); } }
    else if (/^[1-4]$/.test(e.key) && !e.repeat && !pl._locked?.() && tag !== 'INPUT' && tag !== 'TEXTAREA') { const b = document.querySelector(`.sp-play .ch-opt[data-k="${+e.key - 1}"]`); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  });
  // app or tab in the background: hold the clock, stop the sound (see "Automatische Pause" above)
  document.addEventListener('visibilitychange', () => document.hidden ? live?.pause() : live?.show());
  window.addEventListener('pagehide', () => live?.pause());
  window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#spiele/')) stopAll(); });

  window.DMGame = { register: g => { const i = games.findIndex(x => x.id === g.id); i >= 0 ? games.splice(i, 1, g) : games.push(g); }, list: () => games };
  DM.routes ||= {};
  // #spiele/<id>/regeln = rules + choice; #spiele/<id>/<option> (option id or g.routeOpts) starts that option directly
  DM.routes.spiele = p => {
    const g = games.find(x => x.id === p[1]);
    if (g && p[2] && p[2] !== 'regeln' && (g.routeOpts || (g.options || []).map(o => o.id)).includes(p[2])) return play(g, p[2]);
    g ? intro(g, p[2] === 'regeln') : hub(CATS.some(k => k.id === p[1]) ? p[1] : null);
  };
})();
