/* Extra listening practice inside #hoeren (loaded with hoeren-data.js, see lazy.js):
   1. "Noch einmal genau hören": after checking the answers of a listening text, the same recording again as a gap text
      (5–6 hand-picked gaps). Data: GAPS (item id -> words in the order they occur in item.text). DM.hoerenNachCheck(item, form).
   2. "Telefonnotiz-Trainer" (#hoeren/telefonnotiz[/n], DTB B1–B2): a call from an existing exam simulation (recording
      already there, key = sim audio key), four fields and a model note. Data: CALLS (never reorder, only append).
   Progress: DM.store.done['genau:<item id>'] and DM.store.done['telnotiz:<id>'] (ids, never indexes). */
(function () {
  'use strict';
  const x = DM.esc, $ = (s, r = document) => r.querySelector(s);
  const done = () => { if (!DM.store.done || typeof DM.store.done !== 'object') DM.store.done = {}; return DM.store.done; };
  const fold = s => String(s).normalize('NFC').toLocaleLowerCase('de').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\s+/g, ' ').trim();
  const keys = () => `<p class="dk-keys" role="group" aria-label="Sonderzeichen">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(c => `<button type="button" data-c="${c}">${c}</button>`).join('')}</p>`;
  function bindKeys(root) {
    let last = root.querySelector('input,textarea');
    root.querySelectorAll('input,textarea').forEach(el => el.addEventListener('focus', () => { last = el; }));
    root.querySelectorAll('.dk-keys button').forEach(b => {
      b.onmousedown = e => e.preventDefault();
      b.onclick = () => { if (!last || last.disabled) return; const s = last.selectionStart ?? last.value.length; last.value = last.value.slice(0, s) + b.dataset.c + last.value.slice(last.selectionEnd ?? s); last.focus(); last.setSelectionRange(s + 1, s + 1); };
    });
  }
  // play a recording by key (falls back to the device voice); one shared button state
  function playBtn(btn, text, key, dialogue) {
    const idle = btn.innerHTML;
    btn.onclick = () => {
      if (btn.classList.contains('is-playing')) { DM.stopSpeaking(); btn.classList.remove('is-playing'); btn.innerHTML = idle; return; }
      btn.classList.add('is-playing'); btn.innerHTML = '<span aria-hidden="true">■</span> Stopp';
      DM.speak(text, { key, rate: 1, dialogue, onend: () => { if (!btn.isConnected) return; btn.classList.remove('is-playing'); btn.innerHTML = '<span aria-hidden="true">↺</span> Noch einmal hören'; } });
    };
  }

  /* ---------- 1. Noch einmal genau hören ---------- */
  const GAPS = {
    'telcb1-1-04': ['angemeldet', 'verschieben', 'Lüftung', 'halb', 'Kursgebühr', 'bar'],
    'telcb1-1-05': ['Abfahrt', 'fällt', 'nehmen', 'Regionalexpress', 'zusätzlich', 'Entschuldigung'],
    'dtbb1-1-04': ['technischen', 'leer', 'Spätschicht', 'später', 'Viertel', 'Stock'],
    'b2-1-01': ['Bestellung', 'Zulieferer', 'vereinbart', 'frühestens', 'Teillieferung', 'Mittag'],
    'b2-2-02': ['montieren', 'geändert', 'Schlimmes', 'Ginge', 'vormittags', 'gepflastert']
  };
  // the text in pieces: plain strings and { gap: n, w } in reading order
  function gapParts(text, gaps) {
    const out = []; let g = 0;
    String(text).split(/([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*)/u).forEach(p => {
      if (g < gaps.length && p === gaps[g]) out.push({ gap: g, w: gaps[g++] });
      else if (p) out.push(p);
    });
    return g === gaps.length ? out : null; // a gap word that is not in the text: no exercise (data error)
  }
  DM.hoerenGapParts = gapParts; // for tests
  DM.hoerenNachCheck = (item, form) => {
    const gaps = GAPS[item.id], parts = gaps && gapParts(item.text, gaps);
    if (!parts || !form || document.getElementById('hg-box')) return;
    const attr = 'lang="de" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"';
    form.insertAdjacentHTML('afterend', `<details class="dm-card hg-box" id="hg-box"><summary><b>Noch einmal genau hören</b> <small>· ${gaps.length} Lücken</small></summary>
      <p>Hör denselben Text noch einmal und schreib die fehlenden Wörter. So hörst du auch kleine Wörter genau.</p>
      <p class="dm-actions"><button type="button" class="dm-btn" id="hg-play"><span aria-hidden="true">▶</span> Abspielen</button></p>
      <form id="hg-f"><p class="hg-text" lang="de">${parts.map(p => typeof p === 'string' ? x(p) : `<input class="dk-gap hg-gap" data-g="${p.gap}" aria-label="Lücke ${p.gap + 1}" size="${Math.max(5, p.w.length + 1)}" ${attr}>`).join('')}</p>
      ${keys()}<p class="dm-actions"><button type="submit" class="dm-btn" id="hg-check">Lücken prüfen</button> <button type="button" class="dm-btn dm-btn-quiet" id="hg-reset">Neu versuchen</button></p></form>
      <div id="hg-res" role="status" aria-live="polite"></div></details>`);
    const box = $('#hg-box');
    playBtn($('#hg-play'), item.text, item.id, /\s–\s/.test(item.text));
    bindKeys(box);
    const inputs = [...box.querySelectorAll('.hg-gap')];
    $('#hg-reset').onclick = () => { inputs.forEach(i => { i.value = ''; i.disabled = false; i.classList.remove('is-ok', 'is-no'); }); $('#hg-res').innerHTML = ''; $('#hg-check').hidden = false; inputs[0].focus(); };
    $('#hg-f').onsubmit = e => {
      e.preventDefault();
      if (inputs.every(i => !i.value.trim())) { $('#hg-res').innerHTML = '<p class="dm-warn">Schreib zuerst die Wörter in die Lücken.</p>'; return; }
      let ok = 0; const notes = [];
      inputs.forEach(i => {
        const want = gaps[+i.dataset.g], got = i.value.trim(), good = got === want, almost = !good && got.toLocaleLowerCase('de') === want.toLocaleLowerCase('de');
        if (good || almost) ok++;
        if (almost) notes.push(`<li>Lücke ${+i.dataset.g + 1}: richtig, aber so geschrieben: <b lang="de">${x(want)}</b></li>`);
        else if (!good) notes.push(`<li>Lücke ${+i.dataset.g + 1}: <b lang="de">${x(want)}</b>${got ? ` <span class="dm-small">(du: <del lang="de">${x(got)}</del>)</span>` : ''}</li>`);
        i.classList.add(good || almost ? 'is-ok' : 'is-no'); i.disabled = true;
      });
      $('#hg-check').hidden = true;
      done()['genau:' + item.id] = ok; DM.save();
      $('#hg-res').innerHTML = `<p class="${ok === gaps.length ? 'dk-ok' : 'dk-no'}"><b>${ok} von ${gaps.length} Lücken richtig.${ok === gaps.length ? ' 🎉' : ''}</b></p>${notes.length ? `<ul class="hg-notes">${notes.join('')}</ul>` : ''}${ok < gaps.length ? '<p class="dm-small">Hör die Stelle noch einmal – oft hilft das Wort davor oder danach.</p>' : ''}`;
      if (ok === gaps.length && DM.celebrate) DM.celebrate(box);
    };
  };

  /* ---------- 2. Telefonnotiz-Trainer ---------- */
  // need: per field a list of groups; each group = alternatives (folded, substring); tel: the number as digits
  const CALLS = [
    { id: 'hotel', lv: 'B1', src: 'DTB B1 · Modelltest 1', kind: 'Telefongespräch', key: 'tfa7063a3', lines: [["m","Hotel Ruhrblick, guten Tag, Sie sprechen mit Yıldız."],["f","Ja, guten Tag, Kaminski hier, von der Firma Technoplast in Witten. Ich hätte gern Herrn Brandt gesprochen. Es geht um eine Veranstaltung."],["m","Oh, Herr Brandt ist heute leider nicht im Haus. Kann ich ihm etwas ausrichten?"],["f","Ja, gern. Also, wir planen eine Schulung für unsere Mitarbeiter, und zwar am sechsundzwanzigsten und siebenundzwanzigsten November. Wir bräuchten einen Seminarraum für vierzehn Personen, mit Beamer. Und Zimmer für zwei Nächte … nein, Entschuldigung, nur eine Nacht, vom sechsundzwanzigsten auf den siebenundzwanzigsten."],["m","Moment, ich schreib mit … Eine Nacht, für vierzehn Personen. Einzelzimmer?"],["f","Ja, genau, alles Einzelzimmer. Und mittags hätten wir gern ein Mittagessen, an beiden Tagen. Bitte auch mit einer vegetarischen Möglichkeit."],["m","Mhm, vegetarisch auch. Alles klar. Soll Herr Brandt Sie zurückrufen?"],["f","Er soll mir bitte bis Freitag ein Angebot schicken, per E-Mail, die Adresse hat er. Und wenn er Fragen hat, kann er mich gern anrufen. Die Nummer ist null zwei drei null zwei, achtundsiebzig, einundvierzig, fünfzehn."],["m","Ich wiederhole: null zwei drei null zwei, achtundsiebzig, einundvierzig, fünfzehn."],["f","Genau. Vielen Dank! Auf Wiederhören."]],
      sit: 'Du arbeitest an der Rezeption im Hotel Ruhrblick in Essen. Dein Kollege Herr Brandt ist heute nicht im Haus. Eine Kundin ruft an. Schreib für Herrn Brandt eine Notiz.',
      for: 'Herrn Brandt',
      model: { wer: 'Frau Kaminski, Firma Technoplast in Witten', tel: '02302 / 78 41 15 (bei Fragen)', was: 'Schulung am 26. und 27. November: Seminarraum für 14 Personen mit Beamer, 14 Einzelzimmer für eine Nacht (26. auf 27.11.), Mittagessen an beiden Tagen, auch vegetarisch', bis: 'Bis Freitag ein Angebot per E-Mail schicken' },
      need: { wer: [['kaminsk'], ['technoplast']], tel: '02302784115', was: [['schulung', 'seminar'], ['14', 'vierzehn']], bis: [['freitag']] } },
    { id: 'autohaus', lv: 'B1', src: 'DTB B1 · Modelltest 2', kind: 'Telefongespräch', key: 't9232a13f', lines: [["f","Autohaus Becker, Werkstatt, guten Tag, Sie sprechen mit Novak."],["m","Ja, guten Tag, hier ist Lehmann, von der Firma Grünwerk Gartenbau in Hattingen. Ich hätte gern Herrn Schröder gesprochen, wegen unserer Firmenwagen."],["f","Herr Schröder ist gerade in einer Besprechung. Kann ich ihm etwas ausrichten?"],["m","Ja, bitte. Also, bei uns müssen drei Transporter zur Inspektion, und bei einem davon geht auch die Klimaanlage nicht. Wir würden die Wagen gern am Montag, den achtzehnten, bringen, ganz früh, so um sieben Uhr."],["f","Drei Transporter, Montag, achtzehnter, sieben Uhr … Und bei einem die Klimaanlage. Welcher ist das?"],["m","Das ist der weiße, mit dem Kennzeichen E N, G W, vier zwei eins. Ach nee, Moment, Entschuldigung: vier zwei sieben. E N, G W, vier zwei sieben."],["f","Vier zwei sieben, okay. Brauchen Sie für die Zeit Ersatzfahrzeuge?"],["m","Ja, das wäre wichtig, mindestens zwei. Wir haben in der Woche viele Aufträge. Ein Ersatzwagen sollte eine Anhängerkupplung haben."],["f","Gut, ich notiere: zwei Ersatzwagen, einer mit Anhängerkupplung. Soll Herr Schröder Sie zurückrufen?"],["m","Ja, bitte heute noch, wenn das geht, bis sechzehn Uhr. Meine Handynummer ist null eins sieben null, drei vier, fünf sechs, neun null. Ich wiederhole: null eins sieben null, drei vier, fünf sechs, neun null."],["f","Alles klar, Herr Lehmann. Ich gebe das gleich weiter."],["m","Vielen Dank. Auf Wiederhören!"]],
      sit: 'Du arbeitest in der Werkstatt im Autohaus Becker in Essen. Dein Kollege Herr Schröder ist in einer Besprechung. Ein Kunde ruft an. Schreib für Herrn Schröder eine Notiz.',
      for: 'Herrn Schröder',
      model: { wer: 'Herr Lehmann, Firma Grünwerk Gartenbau in Hattingen', tel: 'Handy 0170 / 34 56 90', was: '3 Transporter zur Inspektion, Montag, 18., um 7 Uhr; beim weißen Wagen (EN-GW 427) geht die Klimaanlage nicht; 2 Ersatzwagen nötig, einer mit Anhängerkupplung', bis: 'Heute bis 16 Uhr zurückrufen' },
      need: { wer: [['lehman'], ['gruenwerk', 'grunwerk']], tel: '0170345690', was: [['inspektion', 'transporter'], ['klima']], bis: [['16', 'sechzehn']] } },
    { id: 'heizung', lv: 'B2', src: 'DTB B2 · Modelltest 1', kind: 'Mailbox', key: 'te5dcef51', lines: [["m","Ja, guten Tag, hier ist Frank Lindner von der Hausverwaltung Lindner und Partner in Witten. Ich hätte gern Frau Lindemann gesprochen, aber da geht keiner ran, deshalb sprech ich’s Ihnen jetzt auf. Es geht um das Mehrfamilienhaus in der Breite Straße siebzehn, also Breite Straße eins, sieben, in Witten-Annen. Da ist seit heute früh die Heizung komplett ausgefallen. Und warmes Wasser gibt’s auch nicht. Da wohnen sechs Parteien, unter anderem eine ältere Dame über neunzig, die friert jetzt natürlich. Ähm, die Anlage ist bei Ihnen in der Wartung, die letzte Wartung war im Mai, glaub ich. Wir bräuchten also dringend heute noch einen Techniker, am besten bis vier Uhr. Den Schlüssel für den Heizungskeller hat der Hausmeister, Herr Okafor. Der ist ab dreizehn Uhr im Haus. Seine Nummer ist null eins sieben sechs, dreiundzwanzig, fünfundvierzig, einundachtzig, neunzig. Also: null eins sieben sechs, zwei drei, vier fünf, acht eins, neun null. Und rufen Sie mich bitte zurück, wenn Sie wissen, wann jemand kommt. Am besten auf dem Handy: null eins sieben zwei, achtundneunzig, null eins, drei drei sechs. Ich wiederhole: null eins sieben zwei, neun acht, null eins, drei drei sechs. Ach so, und falls es heute wirklich nicht mehr geht, sagen Sie mir bitte gleich Bescheid. Dann besorg ich für die Mieter Heizlüfter. Ja, danke, tschüss!"]],
      sit: 'Du arbeitest bei der Haustechnik Brandt GmbH in Bochum. Auf der Mailbox ist eine Nachricht für deine Kollegin Frau Lindemann (Disposition). Schreib für Frau Lindemann eine Notiz.',
      for: 'Frau Lindemann',
      model: { wer: 'Herr Frank Lindner, Hausverwaltung Lindner und Partner in Witten', tel: 'Handy 0172 / 98 01 336', was: 'Breite Straße 17 in Witten-Annen: seit heute früh keine Heizung und kein warmes Wasser, 6 Parteien (darunter eine Dame über 90). Schlüssel für den Heizungskeller: Hausmeister Herr Okafor, ab 13 Uhr im Haus, Tel. 0176 / 23 45 81 90', bis: 'Heute noch einen Techniker schicken, möglichst bis 16 Uhr. Herrn Lindner zurückrufen, sobald die Uhrzeit feststeht. Geht es heute nicht mehr: sofort Bescheid geben (dann besorgt er Heizlüfter).' },
      need: { wer: [['lindner'], ['hausverwaltung']], tel: '01729801336', was: [['heizung'], ['wasser']], bis: [['16', 'sechzehn', /(^|\D)4 ?uhr/, 'vieruhr']] } },
    { id: 'pflegebetten', lv: 'B2', src: 'DTB B2 · Modelltest 3', kind: 'Mailbox', key: 't5be1db05', lines: [["f","Guten Tag, hier spricht Katrin Vogel, Pflegedienstleitung im Seniorenzentrum Lindenhof in Recklinghausen. Ich rufe wegen der Wartung unserer Pflegebetten an, die Sie für nächsten Dienstag, den elften, geplant haben. Leider passt der Termin bei uns gar nicht: Am Dienstag kommt die Heimaufsicht zur Prüfung, da brauchen wir alle Zimmer. Könnten wir die Wartung auf Donnerstag, den dreizehnten, verschieben? Am besten ab dreizehn Uhr, wenn die Bewohner Mittagsruhe hatten und viele im Gemeinschaftsraum sind. Außerdem sind es nicht mehr vierundzwanzig Betten, sondern sechsundzwanzig, wir haben im Oktober zwei neue bekommen – die bitte gleich mit prüfen. Bei drei Betten auf Station zwei funktioniert die Fernbedienung manchmal nicht, das sollte sich der Techniker auf jeden Fall ansehen. Bitte bestätigen Sie mir den neuen Termin bis Freitag, damit ich die Dienstpläne anpassen kann. Sie erreichen mich direkt unter null zwei drei sechs eins, fünf null, sieben acht, zwölf. Also: null zwei drei sechs eins, fünf null, sieben acht, eins zwei. Vielen Dank und auf Wiederhören."]],
      sit: 'Du arbeitest bei der Firma MediTech Service in Bochum. Auf der Mailbox ist eine Nachricht für deinen Kollegen Herrn Albers. Schreib für Herrn Albers eine Notiz.',
      for: 'Herrn Albers',
      model: { wer: 'Frau Katrin Vogel, Pflegedienstleitung, Seniorenzentrum Lindenhof in Recklinghausen', tel: '02361 / 50 78 12', was: 'Wartung der Pflegebetten: Dienstag, 11., passt nicht (die Heimaufsicht kommt). Neuer Termin: Donnerstag, 13., ab 13 Uhr. Jetzt 26 statt 24 Betten. Station 2: Bei 3 Betten geht die Fernbedienung manchmal nicht – bitte prüfen.', bis: 'Den neuen Termin bis Freitag bestätigen' },
      need: { wer: [['vogel'], ['lindenhof']], tel: '02361507812', was: [['wartung', 'bett'], ['donnerstag', '13']], bis: [['freitag']] } }
  ];
  const FIELDS = [
    ['wer', 'Wer?', 'Name und Firma', 1],
    ['tel', 'Rückruf unter?', 'Telefonnummer in Ziffern', 1],
    ['was', 'Worum geht es?', 'Das Wichtigste in Stichpunkten', 3],
    ['bis', 'Bis wann?', 'Was ist zu tun – und bis wann?', 2]
  ];
  // per field: true = the important information is there
  function noteCheck(c, v) {
    const r = {};
    // words: compared without spaces and punctuation ("Techno-Plast" = "technoplast"); numbers and RegExp: tested on the text with single spaces
    ['wer', 'was', 'bis'].forEach(f => {
      const sp = fold(v[f] || '').replace(/[^a-z0-9]+/g, ' ').trim(), t = sp.replace(/ /g, '');
      const hit = a => a instanceof RegExp ? a.test(sp) : /^\d+$/.test(a) ? new RegExp(`(^|\\D)${a}(\\D|$)`).test(sp) : t.includes(a);
      r[f] = !!t && c.need[f].every(g => g.some(hit));
    });
    r.tel = String(v.tel || '').replace(/\D/g, '').includes(c.need.tel);
    return r;
  }
  DM.telNotizCheck = (n, v) => noteCheck(CALLS[n], v); // for tests
  DM.telNotizCard = () => `<a class="dm-path dm-g-ink" href="/hoeren/telefonnotiz/"><span class="dm-path-icon" aria-hidden="true">📞</span><span class="dm-path-text"><span class="dm-path-meta">B1–B2 Beruf · DTB</span><b>Telefonnotiz-Trainer</b><span>${CALLS.length} Anrufe: hören und eine Notiz für die Kollegin oder den Kollegen schreiben</span>${CALLS.some(c => done()['telnotiz:' + c.id] !== undefined) ? `<span class="dm-mini-progress"><i style="width:${CALLS.filter(c => done()['telnotiz:' + c.id] !== undefined).length / CALLS.length * 100}%"></i></span>` : ''}</span></a>`;
  // the mock exam a call comes from: "DTB B1 · Modelltest 2" -> dtb-b1-2 (test 1 has no number)
  const sim = c => { const n = +((/Modelltest (\d)/.exec(c.src) || [0, 1])[1]); return 'dtb-' + c.lv.toLowerCase() + (n > 1 ? '-' + n : ''); };
  const SPK = { f: 'Frau', m: 'Mann', f2: 'Frau 2', m2: 'Mann 2', n: 'Ansage' };
  DM.telNotiz = raw => {
    const n = Math.max(0, Math.min(CALLS.length - 1, (Number(raw) || 1) - 1)), c = CALLS[n];
    const text = c.lines.map(l => l[1]).join(c.lines.length > 1 ? ' – ' : ' ');
    const attr = 'lang="de" autocomplete="off" autocorrect="off" spellcheck="false" data-no-check';
    DM.page(`${DM.crumbs([['Üben', '#ueben'], ['Hören', '#hoeren'], ['Telefonnotiz']])}
      <div class="dm-head"><h1>Telefonnotiz-Trainer</h1><p class="dm-lead">Hör einen Anruf und schreib eine kurze Notiz: Wer? Rückruf unter? Worum geht es? Bis wann? Danach vergleichst du sie mit einer Musternotiz – wie im DTB (Hören und Schreiben).</p></div>
      <nav class="dm-tabs dm-tabs-small" aria-label="Anruf wählen">${CALLS.map((q, j) => `<a href="#hoeren/telefonnotiz/${j + 1}"${j === n ? ' aria-current="page"' : ''}><b>${done()['telnotiz:' + q.id] !== undefined ? '✓ ' : ''}Anruf ${j + 1}</b><small>${q.lv}</small></a>`).join('')}</nav>
      <section class="dm-card tn-card"><p class="dm-path-meta">${c.lv} · ${x(c.kind)} · aus ${x(c.src)}</p>
        <p class="dm-task">${x(c.sit)}</p>
        <p class="dm-actions"><button type="button" class="dm-btn" id="tn-play"><span aria-hidden="true">▶</span> Anruf abspielen</button></p>
        <p class="dm-small">${c.lv === 'B1' ? 'Im DTB B1 hörst du das Gespräch zweimal.' : 'Im DTB B2 hörst du die Nachricht nur einmal.'} Hier darfst du so oft hören, wie du willst. Schreib Zahlen und Telefonnummern als Ziffern.</p>
        <form id="tn-f" class="tn-form"><h2 class="tn-h">Telefonnotiz für ${x(c.for)}</h2>
          ${FIELDS.map(([f, label, help, rows]) => `<label class="dk-l tn-field" for="tn-${f}"><b>${label}</b> <small>${help}</small></label>${rows > 1 ? `<textarea id="tn-${f}" name="${f}" rows="${rows}" ${attr}></textarea>` : `<input id="tn-${f}" name="${f}" ${f === 'tel' ? 'inputmode="tel" ' : ''}${attr}>`}<p class="tn-fb" id="tn-fb-${f}"></p>`).join('')}
          ${keys()}<p class="dm-actions"><button type="submit" class="dm-btn" id="tn-check">Notiz prüfen</button> <button type="button" class="dm-btn dm-btn-quiet" id="tn-reset">Neu schreiben</button></p></form>
        <div id="tn-res" role="status" aria-live="polite"></div></section>
      <p class="dm-actions"><a class="dm-btn dm-btn-quiet" href="#hoeren">Alle Hörtexte</a> <a class="dm-btn dm-btn-quiet" href="#simulation/${sim(c)}">Ganzer Modelltest ${(/Modelltest (\d)/.exec(c.src) || [0, 1])[1]} · DTB ${c.lv}</a></p>
      <p class="dm-small">Eigene Übungstexte im Stil der Prüfung, keine offiziellen Prüfungsaufgaben. Firmen, Personen und Nummern sind erfunden. Die Stimmen sind künstlich erzeugt (KI).</p>`, 'lh-page');
    playBtn($('#tn-play'), text, c.key, c.lines.length > 1);
    const form = $('#tn-f');
    bindKeys(form);
    const els = FIELDS.map(([f]) => $('#tn-' + f));
    $('#tn-reset').onclick = () => { els.forEach(el => { el.value = ''; el.disabled = false; }); FIELDS.forEach(([f]) => { const fb = $('#tn-fb-' + f); fb.textContent = ''; fb.className = 'tn-fb'; }); $('#tn-res').innerHTML = ''; $('#tn-check').hidden = false; els[0].focus(); };
    form.onsubmit = e => {
      e.preventDefault();
      const v = {}; FIELDS.forEach(([f]) => { v[f] = $('#tn-' + f).value; });
      if (FIELDS.every(([f]) => !v[f].trim())) { $('#tn-res').innerHTML = '<p class="dm-warn">Schreib zuerst deine Notiz.</p>'; return; }
      const r = noteCheck(c, v), ok = FIELDS.filter(([f]) => r[f]).length;
      FIELDS.forEach(([f]) => {
        const fb = $('#tn-fb-' + f);
        fb.className = 'tn-fb ' + (r[f] ? 'dk-ok' : 'dk-no');
        fb.innerHTML = r[f] ? '✓ Das Wichtigste ist da.' : `${v[f].trim() ? 'Hier fehlt noch etwas.' : 'Leer.'} Muster: <span lang="de">${x(c.model[f])}</span>`;
      });
      els.forEach(el => { el.disabled = true; });
      $('#tn-check').hidden = true;
      done()['telnotiz:' + c.id] = ok; DM.save();
      $('#tn-res').innerHTML = `<p class="${ok === 4 ? 'dk-ok' : 'dk-no'}"><b>${ok} von 4 Feldern passen.${ok === 4 ? ' 🎉' : ''}</b></p>
        <p class="dm-small">Die Seite prüft nur, ob die wichtigsten Angaben da sind. Vergleiche deine Notiz selbst mit dem Muster: Ist alles verständlich, auch ohne Rückfrage?</p>
        <div class="tn-model" lang="de"><p><b>Musternotiz für ${x(c.for)}</b></p><dl>${FIELDS.map(([f, label]) => `<dt>${label}</dt><dd>${x(c.model[f])}</dd>`).join('')}</dl></div>
        <details class="sim-det"><summary>Text zum Mitlesen</summary><div class="tn-trans">${c.lines.map(l => `<p>${c.lines.length > 1 ? `<b>${SPK[l[0]] || ''}:</b> ` : ''}${x(l[1])}</p>`).join('')}</div></details>
        <p class="dm-actions">${n < CALLS.length - 1 ? `<a class="dm-btn" id="tn-next" href="#hoeren/telefonnotiz/${n + 2}">Nächster Anruf</a>` : '<a class="dm-btn" id="tn-next" href="#hoeren">Fertig – zur Übersicht</a>'} <button type="button" class="dm-btn dm-btn-quiet" id="tn-again">Noch einmal</button></p>`;
      $('#tn-again').onclick = () => $('#tn-reset').click();
      if (ok === 4 && DM.celebrate) DM.celebrate($('.tn-card'));
      $('#tn-res').scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
  };
})();
