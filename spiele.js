/* Lernspiele – gemeinsame Grundlage (Route #spiele und #spiele/<id>).
   Jedes Spiel liegt in spiele/<id>.js und meldet sich so an:

   DMGame.register({
     id: 'zahlen', title: 'Zahlen-Ohr', icon: '🔢', level: 'A1–B1',
     desc: 'Ein Satz zur Karte',            // für die Übersicht
     intro: 'Ein, zwei Sätze Spielregel',   // Startbildschirm
     options: [{ id: 'A', label: 'A1–A2' }, { id: 'B', label: 'B1' }],   // optional: Auswahl vor dem Start (z. B. Niveau/Thema)
     cat: 'basis' | 'alltag' | 'b2' | 'lid',  // Bereich auf der Übersicht (Standard: basis)
     start(api, option) { … }              // baut das Spiel in api.el
   });

   api:
     api.el                       – Container für das Spiel (leer)
     api.hud({ progress: 0..1, score, lives, time })   – Kopfzeile aktualisieren (nur angegebene Felder)
     api.feedback(ok, html)       – grüne/rote Rückmeldebox unter dem Spiel (html = sichere, bereits escapte Zeichenkette)
     api.clearFeedback()
     api.next(label, fn)          – zeigt den „Weiter“-Knopf (Enter löst ihn aus); fn wird beim Klick aufgerufen
     api.finish({ score, max, wrong: [{ correct, tip }] })   – Ergebnisseite, speichert Highscore
     api.save({ score })          – speichert Highscore/Spielanzahl ohne Ergebnisseite (für Spiele mit eigenem Schlussbildschirm)
   Optional im Spiel: autoStart() → true = Startbildschirm überspringen (z. B. wenn schon einmal gespielt)
     api.speak(text, onend)       – liest vor (natürliche Aufnahme, falls vorhanden, sonst Gerätestimme)
     api.esc(str), api.shuffle(arr), api.pick(arr, n)
     api.timer(seconds, onTick(rest), onEnd) → { stop() }   – Countdown
     api.ready({ title, text, time }, fn)  – Bereit-Karte: zeigt Regel + Knopf „Los geht’s“ (id sp-los); fn läuft erst nach dem Tippen.
                                  PFLICHT für jedes Spiel mit Uhr (api.timer, Countdown, fallende Karten): die Uhr startet nie von selbst.
     api.go()                     – „der Spieler hat getippt“ ohne Bereit-Karte (z. B. Memory: Stoppuhr ab der ersten Karte)
     Sicherheitsnetz: startet api.timer, bevor der Spieler getippt hat, warnt die Konsole auf localhost (console.warn).
     api.vibrate()                – kurzes Vibrieren bei Fehlern (Handy)
   Gestaltung: Klassen aus extras.css nutzen (ch-opt, ch-chip, ch-pool, ch-built, ch-feedback …), eigene Klassen mit Präfix sp-<id>-.
   Fortschritt/Highscore: localStorage 'dm-spiele' { <id>: { best, plays, last } }. */
(() => {
  const KEY = 'dm-spiele', games = [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
  const put = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
  const $ = (s, r = document) => r.querySelector(s);
  let activeTimer = null, keyHandler = null;
  const stopAll = () => { if (activeTimer) activeTimer.stop(); activeTimer = null; try { window.speechSynthesis?.cancel(); } catch {} };

  const crumbs = g => DM.crumbs([['Üben', '#ueben'], ['Lernspiele', '#spiele'], [g.title]]);

  const CATS = [
    { id: 'dtz', icon: '🎯', t: 'Prüfung DTZ', d: 'Für den Deutsch-Test für Zuwanderer: gemeinsam etwas planen und die passenden Redemittel finden.' },
    { id: 'abenteuer', icon: '🏃', t: 'Abenteuer', d: 'Spiele mit Geschichte: laufen und springen mit Lino oder neu in einer deutschen Stadt ankommen – Deutsch lernen nebenbei.' },
    { id: 'basis', icon: '🧩', t: 'Wörter und Grammatik', d: 'Zahlen, Artikel, Verben, Memory und Briefe – für A1 bis B1.' },
    { id: 'alltag', icon: '🛒', t: 'Alltag: Reisen, Einkaufen, Ämter', d: 'Wortschatz für Bahnhof, Supermarkt, Arzt, Wohnung und Behörden – ganz ohne Prüfungsdruck.' },
    { id: 'b2', icon: '💼', t: 'Beruf und Prüfung B1–B2', d: 'Für DTB B1, DTB B2 und telc B2: Telefonieren, Berufswortschatz, formelle E-Mails, Nominalstil, Redemittel, Präpositionen und Konnektoren.' },
    { id: 'lid', icon: '🇩🇪', t: 'Test „Leben in Deutschland“', d: 'Prüfungsfragen, Geschichte und Staat – spielerisch wiederholen.' }
  ];
  const catOf = g => g.cat || 'basis';
  const card = (g, s) => `<a class="sp-card" href="#spiele/${g.id}"><span class="sp-ic" aria-hidden="true">${g.icon}</span><span class="sp-t"><b>${esc(g.title)}</b><span>${esc(g.desc)}</span><small>${esc(g.level || '')}${s[g.id]?.best != null ? ` · Rekord: ${s[g.id].best}` : ''}</small></span></a>`;
  const BILD = '<a class="sp-card" href="#bild"><span class="sp-ic" aria-hidden="true">🖼</span><span class="sp-t"><b>Bild beschreiben</b><span>Endungen und Relativsätze an Bildern – wie im DTZ.</span><small>A2–B1</small></span></a>';

  /* level filter of the game list: starts with the learner's own level (A0 = A1) */
  const LV = ['A1', 'A2', 'B1', 'B2'];
  let levelPick = null, allOpen = false;
  /* #spiele first screen: three big choices; the full list (all categories, level filter) folds into "Alle Spiele" */
  const BIG = [
    ['lino', '#spiele/lino', '🏃', 'Lino läuft', 'Laufen, springen, Deutsch lernen'],
    ['mikula', '#spiele/mikula', '🧔', 'Mikula sucht den Weg', 'Abenteuer in deutschen Städten'],
    ['karteikarten', '#spiele/karteikarten', '🃏', 'Wörter wischen', 'Karteikarten A1–C1 mit Wiederholung'],   // 'Der, die, das' moved to "Alle Spiele" (2026-12-18)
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
    DM.page(`${DM.crumbs([['Üben', '#ueben'], ['Lernspiele', c ? '#spiele' : null], ...(c ? [[c.t]] : [])])}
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
        ${s.best != null ? `<p class="sp-best">🏆 Dein Rekord: <b>${s.best}</b> · ${s.plays || 0}× gespielt</p>` : ''}
        ${g.options ? `<fieldset class="ch-level"><legend>${esc(g.optionsLabel || 'Wähle')}</legend>${g.options.map((o, i) => `<label><input type="radio" name="sp-opt" value="${esc(o.id)}"${(g.options.some(x => x.id === s.opt) ? s.opt === o.id : i === 0) ? ' checked' : ''}><span>${esc(o.label)}</span></label>`).join('')}</fieldset>` : ''}
        <div class="ch-actions"><button type="button" class="dm-btn ch-go" id="sp-start">Spiel starten</button></div>
        ${catOf(g) === 'lid' && window.LID_QUELLE_HTML ? window.LID_QUELLE_HTML : ''}
        <p class="dm-small"><a href="#spiele/${catOf(g)}">← Weitere Spiele: ${esc((CATS.find(k => k.id === catOf(g)) || CATS[0]).t)}</a></p>
      </section>`, 'sp-page');
    $('#sp-start').onclick = () => {
      const opt = document.querySelector('input[name=sp-opt]:checked')?.value;
      const all = get(); all[g.id] = { ...(all[g.id] || {}), opt }; put(all);
      play(g, opt);
    };
  }

  function play(g, opt) {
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
    const dev = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    const api = {
      el: area, esc, shuffle, pick: (a, n) => shuffle(a).slice(0, n),
      hud(o) {
        if (o.progress != null) { $('.ch-bar i', root).style.width = Math.round(o.progress * 100) + '%'; }
        if (o.step != null) $('.sp-prog-n', root).textContent = o.step;
        if (o.score != null) $('.ch-score', root).textContent = '⭐ ' + o.score;
        if (o.lives != null) { const l = $('.sp-lives', root); l.hidden = false; l.textContent = '❤️'.repeat(Math.max(0, o.lives)) + '🤍'.repeat(Math.max(0, (o.maxLives || 3) - o.lives)); l.setAttribute('aria-label', o.lives + ' Leben'); }
        if (o.time != null) { const t = $('.sp-time', root); t.hidden = false; t.textContent = '⏱ ' + o.time; t.classList.toggle('is-low', o.time <= 5); }
      },
      feedback(ok, html) { const f = $('.ch-feedback', root); f.hidden = false; f.className = 'ch-feedback ' + (ok ? 'is-ok' : 'is-bad'); f.innerHTML = html; const sr = $('.sp-sr', root); if (sr) sr.textContent = f.textContent.replace(/\s+/g, ' ').trim(); if (!ok) api.vibrate(); },
      clearFeedback() { const f = $('.ch-feedback', root); f.hidden = true; f.innerHTML = ''; const sr = $('.sp-sr', root); if (sr) sr.textContent = ''; $('#sp-next').hidden = true; },
      next(label, fn) { const b = $('#sp-next'); b.textContent = label || 'Weiter'; b.hidden = false; b.onclick = () => { b.hidden = true; fn(); }; b.focus({ preventScroll: true }); },
      speak(text, onend) { if (DM.speak) return DM.speak(text, { onend }); onend?.(false); return false; },
      ready(o, fn) {
        o = o || {};
        api.hud({ step: 'Bereit?', ...(o.time ? { time: o.time } : {}) });
        area.innerHTML = `<div class="sp-ready">${o.title ? `<p class="sp-ready-t"><b>${esc(o.title)}</b></p>` : ''}${o.text ? `<p>${esc(o.text)}</p>` : ''}<p class="dm-small">Das Spiel startet erst, wenn du tippst.</p><button type="button" class="dm-btn ch-go" id="sp-los">Los geht\u2019s</button></div>`;
        const b = $('#sp-los', area);
        b.onclick = () => { if (!area.isConnected || api._ready) return; api.go(); area.innerHTML = ''; api.hud({ step: '' }); fn(); };
        b.focus({ preventScroll: true });
      },
      go() { api._ready = true; },
      timer(sec, onTick, onEnd) {
        if (!api._ready && dev) console.warn(`[spiele] ${g.id}: api.timer started before the player tapped "Los geht’s" (use api.ready)`);
        let rest = sec; onTick?.(rest);
        const id = setInterval(() => { rest--; onTick?.(rest); if (rest <= 0) { clearInterval(id); activeTimer = null; onEnd?.(); } }, 1000);
        const t = { stop() { clearInterval(id); } }; activeTimer = t; return t;
      },
      vibrate() { try { navigator.vibrate?.(60); } catch {} },
      finish(r) { stopAll(); result(g, opt, r); },
      save({ score = 0 } = {}) { const all = get(), s = all[g.id] || {}; all[g.id] = { ...s, best: Math.max(score, s.best ?? 0), plays: (s.plays || 0) + 1, last: Date.now(), opt }; put(all); }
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
  function result(g, opt, { score = 0, max = 0, wrong = [] } = {}) {
    const all = get(), s = all[g.id] || {};
    all[g.id] = { ...s, best: Math.max(score, s.best ?? 0), plays: (s.plays || 0) + 1, last: Date.now(), opt }; put(all);
    const pct = max ? score / max : 0;
    // a record only counts as one when it beats an earlier round and is a decent score (no confetti for 1 of 10)
    const isBest = s.best == null || score > s.best, isRecord = s.best != null && score > s.best && (!max || pct >= 0.5);
    DM.page(`${crumbs(g)}
      <section class="ch-card ch-result sp-result"><p class="ch-kicker">${esc(g.title)}</p>
        <h1>${isRecord ? 'Neuer Rekord! 🏆' : pct >= 0.9 ? 'Ausgezeichnet!' : pct >= 0.6 ? 'Gut gemacht!' : 'Weiter üben – du schaffst das!'}</h1>
        <p class="ch-big">${score}${max ? ` <small>von ${max}</small>` : ' <small>Punkte</small>'}</p>
        ${!isBest ? `<p class="sp-best">Dein Rekord: <b>${s.best}</b></p>` : ''}
        <div class="ch-actions"><button type="button" class="dm-btn ch-go" id="sp-again">${esc(g.againLabel || 'Nochmal spielen')}</button><a class="dm-btn dm-btn-quiet" href="#spiele/${catOf(g)}">Andere Spiele</a></div>
        ${(g.next || NEXT[catOf(g)] || []).length ? `<p class="sp-next-step">Nächster Schritt: ${(g.next || NEXT[catOf(g)]).map(([h, t]) => `<a href="${esc(h)}">${esc(t)} →</a>`).join(' · ')}</p>` : ''}
        ${wrong.length ? `<details class="ch-review" open><summary>Das solltest du dir merken (${wrong.length})</summary><ul>${wrong.slice(0, 15).map(w => `<li><b>${esc(w.correct)}</b>${w.tip ? ` – ${esc(w.tip)}` : ''}</li>`).join('')}</ul></details>` : ''}
      </section>`, 'sp-page');
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (isRecord || pct >= 0.9) DM.celebrate?.($('.sp-result'));
    $('#sp-again').onclick = () => play(g, opt);
  }

  // Tastatur: Enter = Weiter, 1–4 = Antwortknopf (.ch-opt[data-k])
  document.addEventListener('keydown', e => {
    if (!document.querySelector('.sp-play') || e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = document.activeElement?.tagName;
    if (e.key === 'Enter') { const n = document.getElementById('sp-next'); if (n && !n.hidden && document.activeElement !== n && tag !== 'TEXTAREA') { e.preventDefault(); n.click(); } }
    else if (/^[1-4]$/.test(e.key) && tag !== 'INPUT' && tag !== 'TEXTAREA') { const b = document.querySelector(`.sp-play .ch-opt[data-k="${+e.key - 1}"]`); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  });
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
