/* Dictation trainer: #diktat, #diktat/<A1|A2|B1|B2>. Sentences: diktat-data.js (all with finished recordings).
   Also the typo trainer #diktat/tippfehler[/<n>] (work e-mails, DM.tippfehler in diktat-data.js).
   Two modes: gaps (two or three missing words) and the whole sentence. Wrong sentences go to the mistakes notebook.
   After checking, "Nachsprechen" lets the learner repeat the sentence aloud (speech recognition or record and compare). */
(function () {
  'use strict';
  const x = DM.esc, $ = (s, r = document) => r.querySelector(s), N = 5;
  const LV = { A1: 'Kurze Sätze', A2: 'Alltag', B1: 'Längere Sätze', B2: 'Beruf und komplexe Sätze' };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v);
  // reading never creates the entry (the backup restore relies on that)
  const st = write => { let s = obj(DM.store.diktat) ? DM.store.diktat : {}; if (write) DM.store.diktat = s; if (!obj(s.ok)) s.ok = {}; return s; };
  const shuffle = a => a.map(i => [Math.random(), i]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  // punctuation never counts, hyphens inside a word do
  const toks = s => String(s).normalize('NFC').replace(/[.,!?;:„“"”‚‘()…]/g, ' ').replace(/\s[–-]\s/g, ' ').trim().split(/\s+/).filter(Boolean);
  const low = s => s.toLocaleLowerCase('de');
  // Sie/sie, Ihr/ihr … sound the same: both spellings count inside a sentence
  const POLITE = /^(Sie|Ihr|Ihre|Ihrem|Ihren|Ihrer|Ihres|Ihnen)$/;
  /* word alignment (edit distance; a wrong word is one substitution) */
  function diff(target, typed, strict) { // strict: Sie/sie count as different words (typo trainer)
    const a = toks(target), b = toks(typed), m = a.length, n = b.length, same = (i, j) => low(a[i]) === low(b[j]);
    const D = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m; i >= 0; i--) for (let j = n; j >= 0; j--) {
      if (i === m) D[i][j] = n - j;
      else if (j === n) D[i][j] = m - i;
      else D[i][j] = Math.min(D[i + 1][j + 1] + (same(i, j) ? 0 : 1), D[i + 1][j] + 1, D[i][j + 1] + 1);
    }
    const out = [];
    let i = 0, j = 0;
    while (i < m || j < n) {
      if (i < m && j < n && same(i, j) && D[i][j] === D[i + 1][j + 1]) { const ok = a[i] === b[j] || (!strict && i > 0 && POLITE.test(a[i])); out.push({ w: a[i], ok, cs: !ok, bad: ok ? '' : b[j] }); i++; j++; }
      else if (i < m && j < n && D[i][j] === D[i + 1][j + 1] + 1) { out.push({ w: a[i], bad: b[j] }); i++; j++; }
      else if (i < m && D[i][j] === D[i + 1][j] + 1) { out.push({ w: a[i], miss: true }); i++; }
      else { out.push({ extra: b[j] }); j++; }
    }
    return out;
  }
  DM.diktatDiff = diff; // for tests
  /* spelling mistakes the grammar topic "rechtschreibung" explains: upper/lower case, das/dass, ss/ß */
  const RULE = '#grammatik/rechtschreibung';
  const ssKey = s => low(s).replace(/ß/g, 'ss');
  function spellHint(d) {
    const cs = d.some(t => t.cs);
    const other = d.some(t => t.bad && t.bad !== '___' && low(t.bad) !== low(t.w) &&
      ((/^dass?$/.test(low(t.w)) && /^dass?$/.test(low(t.bad))) || ssKey(t.w) === ssKey(t.bad)));
    if (!cs && !other) return '';
    return `<p class="dm-small">${cs ? 'Achte auf große und kleine Buchstaben. ' : ''}<a href="${RULE}">Regel ansehen: das/dass, groß/klein, ss/ß</a></p>`;
  }
  DM.diktatSpellHint = spellHint; // for tests
  // "almost right": every mistake is only capital/small letters or ss/ß (no missing, extra or other wrong word) -> number of such words
  function almost(d) {
    if (d.some(t => t.extra || t.miss || (t.bad && (t.bad === '___' || ssKey(t.bad) !== ssKey(t.w))))) return 0;
    return d.filter(t => !t.ok).length;
  }
  DM.diktatAlmost = almost; // for tests

  /* ---------- "Hören und nachsprechen": after checking a sentence, repeat it aloud ----------
     With speech recognition (Chrome, Edge, Safari): shows "Das habe ich verstanden: …" and the words to practise, no grade
     (recognition makes mistakes). Always also: record and compare (MediaRecorder, the recording stays on the device). */
  const SRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let sayState = null; // the running recognition/recording of the visible sentence
  function sayStop() {
    const s = sayState; sayState = null;
    if (!s) return;
    clearTimeout(s.timer);
    try { s.rec && s.rec.state !== 'inactive' && s.rec.stop(); } catch { /* ignore */ }
    try { s.sr && s.sr.abort(); } catch { /* ignore */ }
    if (s.stream) s.stream.getTracks().forEach(t => t.stop());
  }
  window.addEventListener('hashchange', sayStop);
  // words of the sentence the recognition heard differently (digits are skipped: "drei" may come back as "3")
  function sayHint(text, heard) {
    // also skipped: words with digits ("18:30") and "Uhr" next to them – "halb sieben" for "18:30 Uhr" is not a mistake
    const timeUhr = /\d\s*Uhr\b/.test(text);
    const miss = diff(text, heard).filter(t => !t.extra && !t.ok && !t.cs && !(t.bad && /\d/.test(t.bad)) && !/\d/.test(t.w) && !(timeUhr && t.w === 'Uhr')).map(t => t.w);
    return [...new Set(miss)].slice(0, 3);
  }
  DM.diktatSayHint = sayHint; // for tests
  const sayHTML = (open = false) => `<details class="dk-say" id="dk-say"${open ? ' open' : ''}><summary>🎤 Nachsprechen</summary>
      <p>Hör den Satz und sprich ihn laut nach.</p>
      <p class="dm-actions">${SRec ? '<button type="button" class="dm-btn" id="dk-sr">🎤 Sprechen</button> ' : ''}<button type="button" class="dm-btn dm-btn-quiet" id="dk-rec">⏺ Aufnehmen</button> <button type="button" class="dm-btn dm-btn-quiet" id="dk-cmp" disabled>Vergleichen</button></p>
      <p class="dk-heard" id="dk-heard" role="status" aria-live="polite"></p>
      <p class="dm-small">${SRec ? '„Sprechen“: Die Seite zeigt, was sie verstanden hat – ohne Note, denn die Erkennung irrt sich manchmal. Dafür kann dein Browser deine Stimme an seinen Anbieter senden (Chrome: Google, Edge: Microsoft, Safari: Apple). ' : ''}„Aufnehmen“: Deine Aufnahme bleibt auf deinem Gerät. Du hörst zuerst das Vorbild, dann dich. <a href="/datenschutz/">Datenschutz</a></p></details>`;
  function bindSay(text, key, onGood) {
    const box = $('#dk-say'), out = $('#dk-heard'), srBtn = $('#dk-sr'), recBtn = $('#dk-rec'), cmpBtn = $('#dk-cmp');
    if (!box) return;
    let url = null;
    const tell = (h, cls = '') => { if (out.isConnected) { out.className = 'dk-heard ' + cls; out.innerHTML = h; } };
    const idle = () => { if (srBtn) srBtn.textContent = '🎤 Sprechen'; recBtn.textContent = '⏺ Aufnehmen'; };
    if (srBtn) srBtn.onclick = () => {
      if (sayState && sayState.sr) {
        // "■ Fertig": stop() (not abort()) so the recognition still delivers what it heard; onend resets the state
        const s = sayState;
        if (s.stopping) return;
        s.stopping = true;
        try { s.sr.stop(); } catch { sayStop(); idle(); return; }
        srBtn.textContent = '… Einen Moment';
        s.timer = setTimeout(() => { if (sayState === s) { sayStop(); idle(); if (!s.got) tell('Ich habe nichts verstanden. Probiere es noch einmal.', 'dk-no'); } }, 5000);
        return;
      }
      if (sayState) { sayStop(); idle(); }
      if (DM.stopSpeaking) DM.stopSpeaking();
      let sr;
      try { sr = new SRec(); } catch { tell('Die Spracherkennung geht in diesem Browser nicht. Nutze „Aufnehmen“.', 'dk-no'); return; }
      sr.lang = 'de-DE'; sr.interimResults = false; sr.continuous = false; sr.maxAlternatives = 1;
      const me = sayState = { sr, got: false };
      sr.onresult = e => {
        const heard = Array.from(e.results).map(r => r[0].transcript).join(' ').replace(/\s+/g, ' ').trim();
        if (!heard || sayState !== me) return;
        me.got = true;
        const miss = sayHint(text, heard);
        if (!miss.length && onGood) onGood();
        tell(`Das habe ich verstanden: <q lang="de">${x(heard)}</q>${miss.length ? `<br>Übe ${miss.length === 1 ? 'das Wort' : 'die Wörter'} ${miss.map(w => `<b lang="de">${x(w)}</b>`).join(', ')} noch einmal.` : '<br>Das passt zum Satz. 👍'}`);
      };
      sr.onerror = e => {
        if (sayState !== me) return;
        me.got = true;
        const why = e && e.error;
        tell(why === 'no-speech' ? 'Ich habe nichts gehört. Sprich lauter oder näher am Mikrofon.'
          : why === 'not-allowed' || why === 'service-not-allowed' ? 'Das Mikrofon oder die Spracherkennung ist nicht erlaubt. Erlaube es im Browser (Schloss-Symbol oben) – oder nutze „Aufnehmen“.'
          : 'Die Spracherkennung geht gerade nicht (zum Beispiel ohne Internet). Nutze „Aufnehmen“ und vergleiche selbst.', 'dk-no');
      };
      sr.onend = () => { if (sayState === me) { clearTimeout(me.timer); sayState = null; idle(); if (!me.got) tell('Ich habe nichts verstanden. Probiere es noch einmal.', 'dk-no'); } };
      try { sr.start(); } catch { sayState = null; tell('Die Spracherkennung geht in diesem Browser nicht. Nutze „Aufnehmen“.', 'dk-no'); return; }
      srBtn.textContent = '■ Fertig';
      tell('Ich höre zu … Sprich jetzt den Satz.');
    };
    recBtn.onclick = async () => {
      if (sayState) { const was = sayState.rec; sayStop(); idle(); if (was) return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { tell('Dein Browser kann hier nicht aufnehmen. Kein Problem: Hör den Satz und sprich laut nach.', 'dk-no'); return; }
      if (DM.stopSpeaking) DM.stopSpeaking();
      let stream, rec;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch { tell('Das Mikrofon ist nicht erlaubt. Erlaube es im Browser (Schloss-Symbol oben). Oder übe ohne Aufnahme: Hör zu und sprich laut nach.', 'dk-no'); return; }
      if (!box.isConnected) { stream.getTracks().forEach(t => t.stop()); return; }
      try { rec = new MediaRecorder(stream); } catch { stream.getTracks().forEach(t => t.stop()); tell('Die Aufnahme geht in diesem Browser leider nicht. Sprich einfach laut nach.', 'dk-no'); return; }
      const chunks = [], me = sayState = { rec, stream };
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        if (sayState === me) sayState = null;
        idle();
        if (!box.isConnected) return;
        if (!chunks.length) { tell('Ich habe nichts gehört. Probiere es noch einmal.', 'dk-no'); return; }
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
        cmpBtn.disabled = false;
        tell('Fertig! Tippe jetzt auf „Vergleichen“.', 'dk-ok');
      };
      rec.start();
      me.timer = setTimeout(() => { if (sayState === me) { sayStop(); } }, 10000);
      recBtn.textContent = '■ Stopp';
      tell('Aufnahme läuft … Sprich jetzt. Tippe dann auf „Stopp“.');
    };
    cmpBtn.onclick = () => {
      if (!url) return;
      sayStop(); idle();
      const mine = () => {
        if (!box.isConnected) return;
        tell('Jetzt du: deine Aufnahme.');
        const a = new Audio(url);
        a.onended = a.onerror = () => tell('Klingt es gleich? Wenn nicht: Hör den Satz noch einmal und sprich langsam nach.');
        a.play().catch(() => a.onerror());
      };
      tell('Zuerst das Vorbild …');
      DM.speak(text, { key, rate: 1, onend: () => setTimeout(mine, 300) });
    };
  }

  const crumbs = lv => DM.crumbs([['Üben', '#ueben'], ['Diktat', '#diktat'], [lv]]);
  function hub() {
    DM.page(`${DM.crumbs([['Üben', '#ueben'], ['Diktat']])}
      <div class="dm-head"><h1>Diktat</h1><p class="dm-lead">Hör den Satz. Schreib, was du hörst. Du siehst sofort, welches Wort falsch ist.</p></div>
      <div class="lh-levels">${Object.keys(LV).map(l => { const all = DM.diktat[l], ok = all.filter(([, k]) => st().ok[k]).length; return `<a class="dm-card" href="#diktat/${l}"><b>${l}</b><span>${LV[l]}</span><small>${ok} von ${all.length} Sätzen richtig</small></a>`; }).join('')}</div>
      <p class="dm-small">Die Sätze sind mit KI-Stimmen aufgenommen.</p><p class="dm-small">Satzzeichen zählen nicht, große und kleine Buchstaben schon.</p>`, 'lh-page');
  }
  const SPEAK = ['B1', 'B2']; // levels with the microphone dictation (#diktat/B1/sprechen)
  function setup(lv) {
    let mode = st().mode || (lv === 'A1' ? 'gap' : 'full');
    if (mode === 'speak' && !SPEAK.includes(lv)) mode = lv === 'A1' ? 'gap' : 'full';
    DM.page(`${crumbs(lv)}
      <div class="dm-head"><h1>Diktat ${lv}</h1><p class="dm-lead">Du kannst jeden Satz so oft hören, wie du willst.</p><p>Schreib Zahlen als Wörter.</p></div>
      <fieldset class="dm-card lh-mode"><legend>Wie möchtest du üben?</legend>
        <label><input type="radio" name="lh-m" value="gap"${mode === 'gap' ? ' checked' : ''}> <span>Leicht: nur ein paar Wörter schreiben</span></label>
        <label><input type="radio" name="lh-m" value="full"${mode === 'full' ? ' checked' : ''}> <span>Schwer: den ganzen Satz schreiben</span></label>${SPEAK.includes(lv) ? `<label><input type="radio" name="lh-m" value="speak"${mode === 'speak' ? ' checked' : ''}> <span>🎤 Mit Mikrofon: hören und nachsprechen</span></label>` : ''}</fieldset>
      <p class="dm-actions"><button type="button" class="dm-btn" id="dk-go">Diktat starten</button> <a class="dm-btn dm-btn-quiet" href="#diktat">Anderes Niveau</a></p>
      ${(lv === 'B1' || lv === 'B2') && DM.tippfehler ? '<section class="dm-card tf-teaser"><h2>Finde die Tippfehler</h2><p>Arbeits-Mails ohne Rechtschreibhilfe verbessern – wie im digitalen DTB.</p><a class="dm-btn dm-btn-quiet" href="#diktat/tippfehler">Mails verbessern</a></section>' : ''}`, 'lh-page');
    $('#dk-go').onclick = () => { st(true).mode = $('input[name=lh-m]:checked').value; DM.save(); run(lv, st().mode); const h = $('main h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
  }
  function run(lv, mode, only) {
    const all = DM.diktat[lv], fresh = shuffle(all.filter(([, k]) => !st().ok[k])), old = shuffle(all.filter(([, k]) => st().ok[k]));
    const round = only || fresh.concat(old).slice(0, N), wrong = [];
    const focusH = () => { const h = $('main h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
    let n = 0, right = 0, skipped = 0;
    const step = () => {
      sayStop();
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (n >= round.length) return end();
      const [text, key] = round[n], words = text.split(' ');
      if (mode === 'speak') return speakStep(text, key);
      let gaps = [];
      if (mode === 'gap') {
        const cand = words.map((w, i) => i).filter(i => toks(words[i]).length === 1 && toks(words[i])[0].length > 2);
        gaps = shuffle(cand.length ? cand : [0]).slice(0, words.length > 8 ? 3 : 2).sort((a, b) => a - b);
      }
      const attr = 'lang="de" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"';
      const field = mode === 'gap'
        ? `<p class="dk-line" lang="de">${words.map((w, i) => gaps.includes(i) ? `<span class="dk-w"><input class="dk-gap" data-i="${i}" aria-label="Lücke ${gaps.indexOf(i) + 1}" size="${Math.max(4, toks(w)[0].length + 1)}" ${attr}>${x(w.replace(toks(w)[0], ''))}</span>` : `<span>${x(w)}</span>`).join(' ')}</p>`
        : `<label class="dk-l">Dein Satz<textarea id="dk-t" data-no-check rows="3" ${attr}></textarea></label>`;
      DM.page(`${crumbs(lv)}
        <section class="dm-card dk-card"><h1 class="dk-h">Satz ${n + 1} von ${round.length}</h1><div class="dk-bar" aria-hidden="true"><i style="width:${n / round.length * 100}%"></i></div>
        <p class="dm-actions"><button type="button" class="dm-btn" id="dk-play">▶ Anhören</button> <button type="button" class="dm-btn dm-btn-quiet" id="dk-slow">Langsam</button></p><p class="dm-small" id="dk-au" role="status"></p>
        <form id="dk-f">${field}<p class="dk-keys" role="group" aria-label="Sonderzeichen">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(c => `<button type="button" data-c="${c}">${c}</button>`).join('')}</p>
        <p class="dm-actions"><button type="submit" class="dm-btn" id="dk-check">Prüfen</button> <button type="button" class="dm-btn dm-btn-quiet" id="dk-skip">Überspringen</button></p></form>
        <div id="dk-res" role="status" aria-live="polite"></div></section>`, 'lh-page');
      const note = t => { const el = $('#dk-au'); if (el && n === at) el.textContent = t; };
      const at = n;
      const play = rate => {
        note('');
        // recording not reachable: try the voice of the device (a key without a file makes DM.speak use it)
        DM.speak(text, { key, rate, onend: (ok, why) => {
          if (ok !== false || why === 'blocked' || why === 'stopped' || n !== at || !$('#dk-au')) return;
          const de = window.speechSynthesis && speechSynthesis.getVoices().some(v => /^de/i.test(v.lang));
          if (de) { DM.speak(text, { key: 'device-voice', rate }); note('Ersatz: Stimme deines Geräts.'); } else note('Kein Ton. Prüfe Internet und Lautstärke.');
        } });
      };
      $('#dk-skip').onclick = () => { skipped++; n++; step(); focusH(); };
      $('#dk-play').onclick = () => play(1);
      $('#dk-slow').onclick = () => play(0.8);
      const fields = [...document.querySelectorAll('.dk-gap,#dk-t')];
      let last = fields[0];
      fields.forEach(el => { el.onfocus = () => { last = el; }; });
      document.querySelectorAll('.dk-keys button').forEach(b => {
        b.onmousedown = e => e.preventDefault();
        b.onclick = () => {
          const s = last.selectionStart ?? last.value.length;
          last.value = last.value.slice(0, s) + b.dataset.c + last.value.slice(last.selectionEnd ?? s);
          last.focus(); last.setSelectionRange(s + 1, s + 1);
        };
      });
      const ta = $('#dk-t');
      if (ta) ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!e.repeat) $('#dk-f').requestSubmit(); } };
      (DM.ttsReady || Promise.resolve()).then(() => { if ($('#dk-play')) play(1); });
      let checked = false;
      $('#dk-f').onsubmit = e => {
        e.preventDefault();
        if (checked) return;
        if (fields.every(f => !f.value.trim())) { $('#dk-res').innerHTML = '<p class="dm-warn">Schreib zuerst etwas.</p>'; return; }
        checked = true;
        // an empty gap must stay visible as a missing word in its place
        const typed = mode === 'gap' ? words.map((w, i) => { const g = $(`.dk-gap[data-i="${i}"]`); return g ? g.value.trim() || '___' : w; }).join(' ') : ta.value;
        const d = diff(text, typed), ok = d.every(t => t.ok);
        if (ok) { right++; st(true).ok[key] = 1; }
        else {
          wrong.push(round[n]);
          if (window.DMFehler) DMFehler.add({ q: 'Diktat: Hör zu und schreib den Satz.', a: text, src: 'Diktat ' + lv, level: lv, listen: text, lkey: key });
        }
        DM.save();
        fields.concat(...document.querySelectorAll('.dk-keys button')).forEach(el => { el.disabled = true; });
        $('#dk-check').hidden = $('#dk-skip').hidden = true;
        const near = ok ? 0 : almost(d);
        $('#dk-res').innerHTML = `<p class="${ok ? 'dk-ok' : near ? 'dk-near' : 'dk-no'}"><b>${ok ? '✓ Richtig!' : near ? `Fast richtig – nur ${near} Rechtschreibfehler.` : 'Noch nicht ganz richtig.'}</b></p>
          ${ok ? '' : `<p class="dk-diff" lang="de">${d.map(t => t.extra ? `<del><span class="dm-sr">falsch: </span>${x(t.extra)}</del>` : t.ok ? x(t.w) : `${t.bad && t.bad !== '___' ? `<del><span class="dm-sr">falsch: </span>${x(t.bad)}</del> ` : ''}<mark><span class="dm-sr">richtig: </span>${x(t.w)}</mark>`).join(' ')}</p>${spellHint(d)}`}
          <p class="dm-small">Richtiger Satz:</p><p class="dk-sol" lang="de">${x(text)}</p>${sayHTML()}<p class="dm-actions"><button type="button" class="dm-btn" id="dk-next">Weiter</button></p>`;
        bindSay(text, key);
        $('#dk-next').onkeydown = e => { if (e.repeat) e.preventDefault(); };
        $('#dk-next').onclick = () => { n++; step(); focusH(); };
        $('#dk-next').focus({ preventScroll: true });
        const show = () => $('#dk-next')?.scrollIntoView({ block: 'nearest' });
        show(); setTimeout(show, 250); // again when the translations under the German text are in
      };
    };
    /* Microphone dictation: hear the sentence, say it, see what the browser understood; the text is shown on request */
    const speakStep = (text, key) => {
      const at = n;
      let good = false;
      DM.page(`${crumbs(lv)}
        <section class="dm-card dk-card"><h1 class="dk-h">Satz ${n + 1} von ${round.length}</h1><div class="dk-bar" aria-hidden="true"><i style="width:${n / round.length * 100}%"></i></div>
        <p class="dm-small">Hör den Satz. Sprich ihn dann laut nach.</p>
        <p class="dm-actions"><button type="button" class="dm-btn" id="dk-play">▶ Anhören</button> <button type="button" class="dm-btn dm-btn-quiet" id="dk-slow">Langsam</button></p>
        ${sayHTML(true)}
        <p class="dm-actions"><button type="button" class="dm-btn dm-btn-quiet" id="dk-show" aria-expanded="false" aria-controls="dk-sol">Satz zeigen</button></p>
        <p class="dk-sol" id="dk-sol" lang="de" hidden>${x(text)}</p>
        <p class="dm-actions"><button type="button" class="dm-btn" id="dk-next">Weiter</button></p></section>`, 'lh-page');
      const play = rate => DM.speak(text, { key, rate });
      $('#dk-play').onclick = () => play(1);
      $('#dk-slow').onclick = () => play(0.8);
      $('#dk-show').onclick = () => { const s = $('#dk-sol'); s.hidden = !s.hidden; $('#dk-show').setAttribute('aria-expanded', String(!s.hidden)); };
      bindSay(text, key, () => { if (!good && n === at) { good = true; right++; } });
      $('#dk-next').onclick = () => { if (!good) wrong.push(round[n]); n++; step(); focusH(); };
      (DM.ttsReady || Promise.resolve()).then(() => { if ($('#dk-play') && n === at) play(1); });
    };
    const end = () => {
      sayStop();
      if (DM.stopSpeaking) DM.stopSpeaking();
      st(true).day = new Date().toDateString();
      DM.save();
      DM.page(`${crumbs(lv)}<section class="dm-card lh-card"><h1>${right === round.length || (mode === 'speak' && !SRec) ? 'Super!' : 'Gut geübt!'}</h1><p class="lh-big">${mode === 'speak' && !SRec ? `${round.length} Sätze nachgesprochen` : `${right} von ${round.length} ${mode === 'speak' ? 'gut verstanden' : 'richtig'}`}</p>${mode === 'speak' && SRec ? '<p class="dm-small">„Gut verstanden“ heißt: Die Spracherkennung hat deinen Satz erkannt. Sie irrt sich manchmal – das ist keine Note.</p>' : ''}${skipped ? `<p>${skipped} übersprungen</p>` : ''}
        ${wrong.length && mode !== 'speak' ? '<p>Die falschen Sätze findest du in „<a href="#fehler">Meine Fehler</a>“.</p>' : ''}
        <p class="dm-actions">${wrong.length ? `<button type="button" class="dm-btn" id="dk-again">${mode === 'speak' ? 'Diese Sätze noch einmal' : 'Falsche Sätze noch einmal'}</button> ` : ''}<button type="button" class="dm-btn${wrong.length ? ' dm-btn-quiet' : ''}" id="dk-new">Neue Sätze</button> <a class="dm-btn dm-btn-quiet" href="#diktat">Anderes Niveau</a></p></section>`, 'lh-page');
      if (right === round.length && DM.celebrate) DM.celebrate($('.lh-card'));
      $('#dk-new').onclick = () => run(lv, mode);
      const ag = $('#dk-again');
      if (ag) ag.onclick = () => run(lv, mode, wrong);
    };
    step();
  }
  /* ---------- "Finde die Tippfehler": correct a work e-mail without spell check (digital DTB, B1–B2) ----------
     Mails: DM.tippfehler in diktat-data.js ({ id, lv, title, wrong, right }). Error spots = the words in which
     "wrong" differs from "right" (neighbouring words form one spot, e.g. word order). The learner's text is compared
     word by word with "right": a spot is found when all its words are right now; words that were right before and
     are wrong now are new mistakes. Progress: DM.store.diktat.tf[id] = 1 (ids, never indexes). */
  const tfStore = write => { const s = st(write); if (!obj(s.tf)) s.tf = {}; return s.tf; };
  // per word of "right": is it wrong in "typed", and what was written there (incl. extra words before it)
  function tfMarks(right, typed) {
    const n = toks(right).length, bad = new Array(n).fill(false), got = Array.from({ length: n }, () => []);
    let i = 0;
    diff(right, typed, true).forEach(t => {
      if (t.extra) { const k = Math.min(i, n - 1); bad[k] = true; got[k].push(t.extra); return; }
      if (!t.ok) bad[i] = true;
      if (!t.miss) got[i].push(t.ok ? t.w : t.bad);
      i++;
    });
    return { bad, got };
  }
  const runs = flags => { const out = []; flags.forEach((f, k) => { if (!f) return; const l = out[out.length - 1]; if (l && l[l.length - 1] === k - 1) l.push(k); else out.push([k]); }); return out; };
  function tfCheck(m, typed) {
    const spots = runs(tfMarks(m.right, m.wrong).bad), me = tfMarks(m.right, typed);
    const inSpot = new Set(spots.flat());
    const found = spots.filter(g => g.every(k => !me.bad[k])), missed = spots.filter(g => g.some(k => me.bad[k]));
    const fresh = runs(me.bad.map((b, k) => b && !inSpot.has(k)));
    return { spots, found, missed, fresh, got: me.got };
  }
  DM.tippfehlerCheck = tfCheck; // for tests
  // the correct mail with marks: found (green), missed (marker + what is still written), new mistakes (red)
  function tfRender(m, r) {
    const cls = {}, del = {};
    r.found.forEach(g => g.forEach(k => { cls[k] = 'tf-ok'; }));
    [[r.missed, 'tf-miss'], [r.fresh, 'tf-new']].forEach(([list, c]) => list.forEach(g => {
      g.forEach(k => { cls[k] = c; });
      const w = g.flatMap(k => r.got[k]).join(' ');
      if (w) del[g[0]] = w;
    }));
    const SR = { 'tf-ok': 'gefunden: ', 'tf-miss': 'übersehen, richtig: ', 'tf-new': 'neuer Fehler, richtig: ' };
    let k = 0;
    return m.right.split(/(\s+)/).map(part => {
      if (!part) return '';
      if (/^\s+$/.test(part)) return part.includes('\n') ? '<br>'.repeat((part.match(/\n/g) || []).length) : ' ';
      const idx = toks(part).map(() => k++), c = idx.map(i => cls[i]).find(Boolean), d = idx.map(i => del[i]).find(Boolean);
      if (!c) return x(part);
      return `${d ? `<del><span class="dm-sr">du hast geschrieben: </span>${x(d)}</del> ` : ''}<span class="${c}"><span class="dm-sr">${SR[c]}</span>${x(part)}</span>`;
    }).join('');
  }
  function tippfehler(num) {
    const list = DM.tippfehler || [], done = tfStore();
    let i = Number(num) - 1;
    if (!(i >= 0 && i < list.length)) { i = list.findIndex(m => !done[m.id]); if (i < 0) i = 0; }
    const m = list[i], count = runs(tfMarks(m.right, m.wrong).bad).length;
    const attr = 'lang="de" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" data-no-check';
    DM.page(`${DM.crumbs([['Üben', '#ueben'], ['Diktat', '#diktat'], ['Tippfehler']])}
      <div class="dm-head"><h1>Finde die Tippfehler</h1><p class="dm-lead">Eine E-Mail aus dem Arbeitsalltag mit ${count} Fehlern. Verbessere sie direkt im Text – ohne Rechtschreibhilfe, wie in der digitalen Prüfung (DTB).</p></div>
      <nav class="dm-tabs dm-tabs-small" aria-label="Mail wählen">${list.map((q, j) => `<a href="#diktat/tippfehler/${j + 1}"${j === i ? ' aria-current="page"' : ''}><b>${done[q.id] ? '✓ ' : ''}Mail ${j + 1}</b></a>`).join('')}</nav>
      <section class="dm-card tf-card"><p class="dm-path-meta">${x(m.lv)} · ${x(m.title)}</p>
        <form id="tf-f"><label class="dk-l">Die E-Mail – verbessere ${count} Fehler<textarea id="tf-t" class="tf-text" rows="12" ${attr}>${x(m.wrong)}</textarea></label>
        <p class="dk-keys" role="group" aria-label="Sonderzeichen">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(c => `<button type="button" data-c="${c}">${c}</button>`).join('')}</p>
        <p class="dm-actions"><button type="submit" class="dm-btn" id="tf-check">Prüfen</button> <button type="button" class="dm-btn dm-btn-quiet" id="tf-reset">Mail zurücksetzen</button></p></form>
        <p class="dm-small">Achte auf die Rechtschreibung und die Groß- und Kleinschreibung. Satzzeichen zählen nicht.</p>
        <div id="tf-res" role="status" aria-live="polite"></div></section>
      <p class="dm-actions"><a class="dm-btn dm-btn-quiet" href="#diktat/B2">Diktat B2</a> <a class="dm-btn dm-btn-quiet" href="#pruefungsinfo/dtb-digital">Der DTB wird digital</a></p>`, 'lh-page');
    const ta = $('#tf-t');
    document.querySelectorAll('.tf-card .dk-keys button').forEach(b => {
      b.onmousedown = e => e.preventDefault();
      b.onclick = () => { const s = ta.selectionStart ?? ta.value.length; ta.value = ta.value.slice(0, s) + b.dataset.c + ta.value.slice(ta.selectionEnd ?? s); ta.focus(); ta.setSelectionRange(s + 1, s + 1); };
    });
    $('#tf-reset').onclick = () => { ta.value = m.wrong; $('#tf-res').innerHTML = ''; ta.disabled = false; $('#tf-check').hidden = false; ta.focus(); };
    $('#tf-f').onsubmit = e => {
      e.preventDefault();
      const r = tfCheck(m, ta.value), all = r.found.length === r.spots.length && !r.fresh.length;
      if (all) { tfStore(true)[m.id] = 1; DM.save(); }
      ta.disabled = true; $('#tf-check').hidden = true;
      const next = list.findIndex((q, j) => j > i && !tfStore()[q.id]), nx = next >= 0 ? next : (i + 1) % list.length;
      $('#tf-res').innerHTML = `<p class="${all ? 'dk-ok' : 'dk-no'}"><b>${all ? '✓ Super! Alle Fehler gefunden.' : `Du hast ${r.found.length} von ${r.spots.length} Fehlern gefunden.`}</b></p>
        ${r.fresh.length ? `<p class="dk-no">${r.fresh.length === 1 ? 'Ein Wort war vorher richtig und ist jetzt falsch.' : `${r.fresh.length} Wörter waren vorher richtig und sind jetzt falsch.`}</p>` : ''}
        <p class="dm-small tf-legend"><span class="tf-ok">grün</span> = gefunden${r.missed.length ? ' · <span class="tf-miss">gelb</span> = übersehen' : ''}${r.fresh.length ? ' · <span class="tf-new">rot</span> = neuer Fehler' : ''}</p>
        <p class="dm-small">So ist die Mail richtig:</p><div class="dk-sol tf-sol" lang="de">${tfRender(m, r)}</div>
        <p class="dm-actions"><a class="dm-btn" id="tf-next" href="#diktat/tippfehler/${nx + 1}">Nächste Mail</a> <button type="button" class="dm-btn dm-btn-quiet" id="tf-again">Noch einmal</button></p>`;
      if (all && DM.celebrate) DM.celebrate($('.tf-card'));
      $('#tf-again').onclick = () => $('#tf-reset').click();
      $('#tf-next').focus({ preventScroll: true });
      $('#tf-res').scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
  }
  DM.routes.diktat = p => { if (p[1] === 'tippfehler' && DM.tippfehler) return tippfehler(p[2]); const lv = String(p[1] || '').toUpperCase(); if (DM.diktat[lv] && p[2] === 'sprechen' && SPEAK.includes(lv)) { st(true).mode = 'speak'; DM.save(); setup(lv); } else if (DM.diktat[lv]) setup(lv); else hub(); };
})();
