/* Short writing drills, opened from the writing page #ueben/schreiben/<A2|B1>:
   #ueben/schreiben/<lv>/verbessern  "Verbessere den Satz": a wrong sentence (from the graded samples in muster-data.js) ->
                                     the learner rewrites it -> word comparison with the model (DM.diktatDiff, diktat.js).
   #ueben/schreiben/<lv>/antworten   "Antworte auf diese Nachricht" (DTZ): message bubble -> tap what the person wants
                                     to know -> write the answer -> compare with a model and tick the points.
   #ueben/schreiben/B1/korrigieren   "Korrigier den Brief" (own examples): find 6 typical mistakes in a whole letter -> rule and solution.
   #ueben/schreiben/B2/amtsdeutsch   "Amtsdeutsch und Klartext": own file amtsdeutsch.js.
   Lazy-loaded with diktat.js for the route "ueben" (lazy.js, group "schreibplus"); site.js calls DM.schreibPlus.
   Progress: DM.store.schreibtraining = { vb: { <id>: 1 }, an: { <id>: 1 }, br: { <id>: 1 } } – ids, never indexes. Only append tasks. */
(function () {
  'use strict';
  const x = DM.esc, $ = s => document.querySelector(s);
  const obj = v => v && typeof v === 'object' && !Array.isArray(v);
  const st = (part, write) => { let s = obj(DM.store.schreibtraining) ? DM.store.schreibtraining : {}; if (write) DM.store.schreibtraining = s; if (!obj(s[part])) s[part] = {}; return s[part]; };
  const shuffle = a => a.map(i => [Math.random(), i]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const focusH = () => { const h = $('main h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
  const attr = 'lang="de" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false"';
  const crumbs = (lv, t) => DM.crumbs([['Üben', '#ueben'], ['Schreiben', `#ueben/schreiben/${lv}`], [t]]);

  /* ---------- Verbessere den Satz ----------
     bad/good pairs from the graded sample texts (muster-data.js, "So wird es besser"), only grammar, no style questions;
     a few were shortened to one full sentence. alt: other correct versions. */
  const VB = {
    A2: [
      { id: 'a2-samstag', bad: 'Leider ich kann nicht kommen am Samstag, weil ich muss arbeiten.', good: 'Leider kann ich am Samstag nicht kommen, weil ich arbeiten muss.', alt: ['Am Samstag kann ich leider nicht kommen, weil ich arbeiten muss.', 'Ich kann am Samstag leider nicht kommen, weil ich arbeiten muss.', 'Ich kann leider am Samstag nicht kommen, weil ich arbeiten muss.', 'Leider kann ich am Samstag nicht kommen, denn ich muss arbeiten.'], hint: 'Das Verb steht auf Platz 2. Im weil-Satz steht das Verb am Ende.' },
      { id: 'a2-deshalb', bad: 'Deshalb ich kann heute und morgen nicht arbeiten.', good: 'Deshalb kann ich heute und morgen nicht arbeiten.', alt: ['Ich kann deshalb heute und morgen nicht arbeiten.'], hint: 'Nach „deshalb“ kommt sofort das Verb.' },
      { id: 'a2-laerm', bad: 'Seit drei Wochen sie machen jede Nacht Lärm.', good: 'Seit drei Wochen machen sie jede Nacht Lärm.', alt: ['Sie machen seit drei Wochen jede Nacht Lärm.'], hint: 'Das Verb steht auf Platz 2.' },
      { id: 'a2-stock', bad: 'Ich wohne 5 Stock.', good: 'Ich wohne im 5. Stock.', alt: ['Ich wohne im fünften Stock.'], hint: 'Es fehlt ein kleines Wort: in + dem.' },
      { id: 'a2-heizung', bad: 'Seit eine Woche die Heizung im Kinderzimmer funktioniert nicht.', good: 'Seit einer Woche funktioniert die Heizung im Kinderzimmer nicht.', alt: ['Die Heizung im Kinderzimmer funktioniert seit einer Woche nicht.'], hint: '„seit“ + Dativ. Das Verb steht auf Platz 2.' },
      { id: 'a2-schwester', bad: 'Leider ich kann nicht kommen, weil meine Schwester besucht uns.', good: 'Leider kann ich nicht kommen, weil meine Schwester uns besucht.', alt: ['Ich kann leider nicht kommen, weil meine Schwester uns besucht.', 'Leider kann ich nicht kommen, weil uns meine Schwester besucht.', 'Leider kann ich nicht kommen, denn meine Schwester besucht uns.'], hint: 'Das Verb steht auf Platz 2. Im weil-Satz steht das Verb am Ende.' },
      { id: 'a2-anfangen', bad: 'Der Deutschkurs fängt um 9 Uhr.', good: 'Der Deutschkurs fängt um 9 Uhr an.', hint: '„anfangen“ ist ein trennbares Verb: Der Teil „an“ steht am Ende.' },
      { id: 'a2-schicht', bad: 'Am Samstag ich habe Frühschicht.', good: 'Am Samstag habe ich Frühschicht.', alt: ['Ich habe am Samstag Frühschicht.'], hint: 'Das Verb steht auf Platz 2.' },
      { id: 'a2-sprache', bad: 'Ich spreche ukrainisch und bisschen Deutsch.', good: 'Ich spreche Ukrainisch und ein bisschen Deutsch.', hint: 'Sprachen schreibt man hier groß. Und es fehlt ein Wort.' },
      { id: 'a2-wohnung', bad: 'Die Heizung in meine Wohnung ist kaputt seit Montag.', good: 'Die Heizung in meiner Wohnung ist seit Montag kaputt.', alt: ['Seit Montag ist die Heizung in meiner Wohnung kaputt.'], hint: 'Wo? „in“ + Dativ. „kaputt“ steht am Ende.' },
    ],
    B1: [
      { id: 'b1-aufzug', bad: 'Ich schreibe Ihnen, weil der Aufzug ist kaputt seit eine Woche.', good: 'Ich schreibe Ihnen, weil der Aufzug seit einer Woche kaputt ist.', alt: ['Ich schreibe Ihnen, denn der Aufzug ist seit einer Woche kaputt.'], hint: 'Im weil-Satz steht das Verb am Ende. „seit“ + Dativ.' },
      { id: 'b1-raum', bad: 'Wenn der Raum ist nicht frei, wir gehen in den Park.', good: 'Wenn der Raum nicht frei ist, gehen wir in den Park.', alt: ['Wenn der Raum nicht frei ist, dann gehen wir in den Park.', 'Wir gehen in den Park, wenn der Raum nicht frei ist.'], hint: 'Im wenn-Satz steht das Verb am Ende. Danach kommt sofort das nächste Verb.' },
      { id: 'b1-jacke', bad: 'Am 2. Mai ich habe bei Ihnen eine blaue Jacke bestellt.', good: 'Am 2. Mai habe ich bei Ihnen eine blaue Jacke bestellt.', alt: ['Ich habe am 2. Mai bei Ihnen eine blaue Jacke bestellt.', 'Am 2. Mai habe ich eine blaue Jacke bei Ihnen bestellt.'], hint: 'Das Verb steht auf Platz 2.' },
      { id: 'b1-nachbarn', bad: 'Ich schreibe Ihnen, weil meine Nachbarn sind seit drei Wochen sehr laut.', good: 'Ich schreibe Ihnen, weil meine Nachbarn seit drei Wochen sehr laut sind.', alt: ['Ich schreibe Ihnen, denn meine Nachbarn sind seit drei Wochen sehr laut.'], hint: 'Im weil-Satz steht das Verb am Ende.' },
      { id: 'b1-schlafen', bad: 'Meine Nachbarn sind nachts sehr laut, deshalb ich schlafe zu wenig.', good: 'Meine Nachbarn sind nachts sehr laut, deshalb schlafe ich zu wenig.', alt: ['Weil meine Nachbarn nachts sehr laut sind, schlafe ich zu wenig.'], hint: 'Nach „deshalb“ kommt sofort das Verb.' },
      { id: 'b1-laptop', bad: 'Ich möchte wissen, ob ich brauche einen Laptop.', good: 'Ich möchte wissen, ob ich einen Laptop brauche.', hint: 'Im ob-Satz steht das Verb am Ende.' },
      { id: 'b1-spaetschicht', bad: 'Ab 1. Dezember ich arbeite in der Spätschicht, deshalb ich kann am Abend nicht kommen.', good: 'Ab dem 1. Dezember arbeite ich in der Spätschicht, deshalb kann ich am Abend nicht kommen.', alt: ['Ab 1. Dezember arbeite ich in der Spätschicht, deshalb kann ich am Abend nicht kommen.'], hint: 'Zwei Mal: Das Verb steht auf Platz 2.' },
      { id: 'b1-pruefung', bad: 'Ich möchte fragen, ob ich kann die Prüfung trotzdem machen.', good: 'Ich möchte fragen, ob ich die Prüfung trotzdem machen kann.', alt: ['Ich möchte fragen, ob ich trotzdem die Prüfung machen kann.'], hint: 'Im ob-Satz steht das Modalverb ganz am Ende.' },
      { id: 'b1-chef', bad: 'Ich komme später, weil mein Chef hat mir eine andere Schicht gegeben.', good: 'Ich komme später, weil mein Chef mir eine andere Schicht gegeben hat.', alt: ['Ich komme später, denn mein Chef hat mir eine andere Schicht gegeben.', 'Ich komme später, weil mir mein Chef eine andere Schicht gegeben hat.'], hint: 'Im weil-Satz steht „hat“ ganz am Ende.' },
      { id: 'b1-kurs', bad: 'Ich habe gelesen, dass Sie haben einen Computerkurs für Anfänger.', good: 'Ich habe gelesen, dass Sie einen Computerkurs für Anfänger haben.', alt: ['Ich habe gelesen, dass Sie einen Computerkurs für Anfänger anbieten.'], hint: 'Im dass-Satz steht das Verb am Ende.' },
    ],
  };

  function verbessern(lv) {
    const all = VB[lv], done = st('vb'), N = 5;
    const round = shuffle(all.filter(t => !done[t.id])).concat(shuffle(all.filter(t => done[t.id]))).slice(0, N);
    let n = 0, right = 0;
    const step = () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (n >= round.length) return end();
      const t = round[n];
      DM.page(`${crumbs(lv, 'Verbessere den Satz')}
        <section class="dm-card dk-card"><h1 class="dk-h">Verbessere den Satz · ${n + 1} von ${round.length}</h1><div class="dk-bar" aria-hidden="true"><i style="width:${n / round.length * 100}%"></i></div>
        <p class="dm-small">Dieser Satz hat Fehler:</p><p class="st-bad" lang="de"><span aria-hidden="true">✗ </span>${x(t.bad)}</p>
        <details class="st-hint"><summary>Tipp</summary><p>${x(t.hint)}</p></details>
        <form id="st-f"><label class="dk-l">Schreib den Satz richtig<textarea id="st-t" rows="3" data-no-check ${attr}>${x(t.bad)}</textarea></label>
        <p class="dm-actions"><button type="submit" class="dm-btn" id="st-check">Prüfen</button> <button type="button" class="dm-btn dm-btn-quiet" id="st-skip">Überspringen</button></p></form>
        <div id="st-res" role="status" aria-live="polite"></div></section>`, 'lh-page');
      const ta = $('#st-t');
      ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!e.repeat) $('#st-f').requestSubmit(); } };
      $('#st-skip').onclick = () => { n++; step(); focusH(); };
      let checked = false;
      $('#st-f').onsubmit = e => {
        e.preventDefault();
        if (checked) return;
        if (!ta.value.trim()) { $('#st-res').innerHTML = '<p class="dm-warn">Schreib zuerst den Satz.</p>'; return; }
        checked = true;
        // compare with the closest correct version
        const best = [t.good, ...(t.alt || [])].map(s => ({ s, d: DM.diktatDiff(s, ta.value) })).sort((p, q) => p.d.filter(w => !w.ok).length - q.d.filter(w => !w.ok).length)[0];
        // punctuation is ignored, but an ordinal needs its point ("im 5. Stock")
        const noPoint = (t.good.match(/\d+(?=\.\s)/g) || []).find(n => new RegExp(`(^|\\D)${n}(?!\\d|\\.)`).test(ta.value));
        const ok = best.d.every(w => w.ok) && !noPoint;
        const finish = good => {
          if (good) { right++; st('vb', true)[t.id] = 1; }
          else if (window.DMFehler) DMFehler.add({ q: `Verbessere den Satz: ${t.bad}`, a: t.good, src: 'Schreiben: Verbessere den Satz', level: lv, hint: t.hint });
          DM.save();
        };
        ta.disabled = true; $('#st-check').hidden = $('#st-skip').hidden = true;
        const others = [t.good, ...(t.alt || [])].filter(s => s !== best.s).slice(0, 2); // two at most: short on a phone
        $('#st-res').innerHTML = `<p class="${ok ? 'dk-ok' : 'dk-no'}"><b>${ok ? '✓ Richtig!' : 'Vergleiche mit dem Muster.'}</b></p>
          ${ok ? '' : `<p class="dk-diff" lang="de">${best.d.map(w => w.extra ? `<del><span class="dm-sr">falsch: </span>${x(w.extra)}</del>` : w.ok ? x(w.w) : `${w.bad ? `<del><span class="dm-sr">falsch: </span>${x(w.bad)}</del> ` : ''}<mark><span class="dm-sr">richtig: </span>${x(w.w)}</mark>`).join(' ')}</p>`}
          ${noPoint ? `<p class="dm-small">Nach einer Ordnungszahl steht ein Punkt: <b>${noPoint}.</b> – zum Beispiel „im 5. Stock“, „am 2. Mai“.</p>` : ''}<p class="dm-small">Richtig:</p><p class="dk-sol" lang="de">${x(best.s)}</p>
          ${others.length ? `<p class="dm-small">Auch richtig: ${others.map(s => `<span lang="de">${x(s)}</span>`).join(' · ')}</p>` : ''}
          ${ok ? '' : '<p class="dm-small">Satzzeichen zählen hier nicht. Ist dein Satz trotzdem richtig, zum Beispiel mit einer anderen Wortstellung? Dann tippe auf „Mein Satz ist auch richtig“.</p>'}
          <p class="dm-actions"><button type="button" class="dm-btn" id="st-next">Weiter</button>${ok ? '' : ' <button type="button" class="dm-btn dm-btn-quiet" id="st-self">Mein Satz ist auch richtig</button>'}</p>`;
        let counted = false;
        const go = good => { if (!counted) { counted = true; finish(good); } n++; step(); focusH(); };
        $('#st-next').onclick = () => go(ok);
        if ($('#st-self')) $('#st-self').onclick = () => go(true);
        $('#st-next').focus({ preventScroll: true });
        $('#st-next').scrollIntoView({ block: 'nearest' });
      };
    };
    const end = () => {
      DM.page(`${crumbs(lv, 'Verbessere den Satz')}<section class="dm-card lh-card"><h1>${right === round.length ? 'Super!' : 'Gut geübt!'}</h1><p class="lh-big">${right} von ${round.length} richtig</p>
        <p class="dm-actions"><button type="button" class="dm-btn" id="st-new">Neue Sätze</button> <a class="dm-btn dm-btn-quiet" href="#ueben/schreiben/${lv}">Zurück zum Schreiben</a></p></section>`, 'lh-page');
      if (right === round.length && DM.celebrate) DM.celebrate($('.lh-card'));
      $('#st-new').onclick = () => { verbessern(lv); focusH(); };
    };
    step();
  }

  /* ---------- Antworte auf diese Nachricht (DTZ style, own examples) ----------
     ask: what the person wants to know (all must be tapped), not: things that are not asked (distractors). */
  const AN = {
    A2: [
      { id: 'a2-geburtstag', from: 'Jana', role: 'Du bist Mira. Deine Tochter heißt Lina. Jana ist die Mutter von Emil.',
        msg: 'Hallo Mira! Am Samstag feiert Emil seinen Geburtstag. Kommt Lina auch? Wann holst du sie ab? Und isst sie Fleisch? Liebe Grüße, Jana',
        ask: ['Kommt Lina zur Feier?', 'Wann hole ich Lina ab?', 'Isst Lina Fleisch?'], not: ['Was wünscht sich Emil?', 'Wo wohnt Jana?'],
        model: 'Hallo Jana,\ndanke für die Einladung! Lina kommt gern. Ich hole sie um 18 Uhr ab. Sie isst kein Fleisch.\nLiebe Grüße\nMira' },
      { id: 'a2-handwerker', from: 'Herr Schulz (Vermieter)', role: 'Du bist Leyla Ahmadi. Dein Vermieter schreibt dir eine E-Mail.',
        msg: 'Guten Tag Frau Ahmadi, am Dienstag kommt ein Handwerker und repariert Ihre Heizung. Sind Sie am Vormittag zu Hause? Wenn nicht: Bei welchem Nachbarn kann er den Schlüssel holen? Und funktioniert die Heizung im Bad noch? Viele Grüße, Peter Schulz',
        ask: ['Bin ich am Dienstagvormittag zu Hause?', 'Bei welchem Nachbarn ist der Schlüssel?', 'Funktioniert die Heizung im Bad?'], not: ['Was kostet die Reparatur?', 'Wann kommt der Handwerker?'],
        model: 'Guten Tag Herr Schulz,\nvielen Dank für Ihre Nachricht. Leider bin ich am Dienstagvormittag nicht zu Hause, weil ich arbeiten muss. Den Schlüssel kann der Handwerker bei Familie Berger im zweiten Stock holen. Die Heizung im Bad funktioniert noch.\nMit freundlichen Grüßen\nLeyla Ahmadi' },
      { id: 'a2-spaetschicht', from: 'Sarah (Kollegin)', role: 'Du bist Anna. Du arbeitest mit Sarah im Supermarkt.',
        msg: 'Hallo! Leider bin ich krank. Kannst du morgen meine Spätschicht übernehmen? Dafür arbeite ich am Freitag für dich. Weißt du, wo der Schlüssel für das Lager ist? Und sagst du dem Chef Bescheid, oder soll ich ihn anrufen? Danke! Sarah',
        ask: ['Übernehme ich morgen die Spätschicht?', 'Wo ist der Schlüssel für das Lager?', 'Wer sagt dem Chef Bescheid?'], not: ['Wer arbeitet am Sonntag?', 'Wann beginnt die Spätschicht?'],
        model: 'Hallo Sarah,\ngute Besserung! Ja, ich übernehme morgen gern deine Spätschicht. Der Schlüssel für das Lager liegt im Büro in der obersten Schublade. Ich sage dem Chef Bescheid, du musst ihn nicht anrufen.\nViele Grüße\nAnna' },
      { id: 'a2-picknick', from: 'Frau Roth (Kursleiterin)', role: 'Du bist Olena Kovalenko. Du besuchst einen Deutschkurs. Du hast zwei Kinder.',
        msg: 'Liebe Kursteilnehmerinnen und Kursteilnehmer, am Freitag machen wir ein Picknick im Park. Wer kommt mit? Können Sie etwas zum Essen mitbringen? Bitte schreiben Sie mir auch, ob Ihre Kinder mitkommen. Viele Grüße, Barbara Roth',
        ask: ['Komme ich mit?', 'Was bringe ich zum Essen mit?', 'Kommen meine Kinder mit?'], not: ['Wo ist der Park?', 'Wann beginnt das Picknick?'],
        model: 'Liebe Frau Roth,\nvielen Dank für die Einladung. Ich komme gern zum Picknick mit. Ich bringe einen Nudelsalat mit. Meine zwei Kinder kommen auch mit.\nViele Grüße\nOlena Kovalenko' },
    ],
    B1: [
      { id: 'b1-sommerfest', from: 'Frau Keller (Nachbarin)', role: 'Du bist Ayşe Yilmaz. Deine Nachbarin schreibt dir.',
        msg: 'Liebe Frau Yilmaz, nächsten Samstag feiern wir im Hof ein Sommerfest für alle Nachbarn. Haben Sie Lust mitzufeiern? Könnten Sie vielleicht etwas zum Buffet beitragen? Außerdem suchen wir noch Helfer für den Aufbau ab 14 Uhr. Hätten Sie Zeit? Herzliche Grüße, Monika Keller',
        ask: ['Feiere ich mit?', 'Was bringe ich zum Buffet mit?', 'Helfe ich ab 14 Uhr beim Aufbau?'], not: ['Wo findet das Fest statt?', 'Wer bezahlt die Getränke?'],
        model: 'Liebe Frau Keller,\nvielen Dank für die Einladung! Ich feiere sehr gern mit. Zum Buffet bringe ich einen Bulgursalat mit, den mögen fast alle. Beim Aufbau kann ich leider erst ab 15 Uhr helfen, weil ich vorher meine Tochter vom Sport abholen muss. Ist das in Ordnung?\nHerzliche Grüße\nAyşe Yilmaz' },
      { id: 'b1-zoo', from: 'Frau Brandt (Kita)', role: 'Du bist Fatima Haidari. Dein Sohn Amir geht in die Kita.',
        msg: 'Liebe Eltern, am 12. Juni machen wir einen Ausflug in den Zoo. Bitte teilen Sie uns mit, ob Ihr Kind mitfahren darf. Hat Ihr Kind eine Allergie oder muss es Medikamente nehmen? Wir suchen außerdem zwei Mütter oder Väter, die uns begleiten. Könnten Sie mitkommen? Viele Grüße, Lisa Brandt',
        ask: ['Darf mein Kind mitfahren?', 'Hat mein Kind eine Allergie oder braucht es Medikamente?', 'Komme ich als Begleitung mit?'], not: ['Was kostet der Eintritt?', 'Wann fährt der Bus ab?'],
        model: 'Liebe Frau Brandt,\nvielen Dank für die Information. Amir darf gern mit in den Zoo fahren. Er hat eine Allergie gegen Nüsse, bitte achten Sie beim Essen darauf. Medikamente muss er nicht nehmen. Leider kann ich nicht mitkommen, weil ich an diesem Tag arbeiten muss.\nViele Grüße\nFatima Haidari' },
      { id: 'b1-urlaub', from: 'Herr Hoffmann (Teamleiter)', role: 'Du bist Marek Novak und arbeitest im Lager.',
        msg: 'Hallo Herr Novak, wir planen die Urlaubszeiten für den Sommer. In welchen Wochen möchten Sie Urlaub nehmen? Wäre es möglich, dass Sie im August zwei Wochen lang die Frühschicht übernehmen? Und noch eine Frage: Möchten Sie im Herbst an der Schulung für den Gabelstaplerschein teilnehmen? Viele Grüße, Jens Hoffmann',
        ask: ['In welchen Wochen nehme ich Urlaub?', 'Übernehme ich im August die Frühschicht?', 'Nehme ich an der Schulung teil?'], not: ['Wie viele Urlaubstage habe ich noch?', 'Wann beginnt die Frühschicht?'],
        model: 'Hallo Herr Hoffmann,\nvielen Dank für Ihre Nachricht. Ich möchte gern in der 28. und 29. Kalenderwoche Urlaub nehmen, weil meine Kinder dann Schulferien haben. Im August übernehme ich gern die Frühschicht. An der Schulung nehme ich sehr gern teil, denn mit dem Gabelstaplerschein kann ich im Lager mehr Aufgaben übernehmen.\nViele Grüße\nMarek Novak' },
      { id: 'b1-umzug', from: 'Tomasz (Freund)', role: 'Du bist Nina. Tomasz ist ein guter Freund.',
        msg: 'Hallo Nina, ich habe eine neue Stelle in Hamburg und ziehe Anfang März um. Kannst du mir am Samstag beim Packen helfen? Hast du vielleicht noch Umzugskartons für mich? Und noch etwas: Du hast doch letztes Jahr lange eine Wohnung gesucht. Wie hast du sie am Ende gefunden? Liebe Grüße, Tomasz',
        ask: ['Helfe ich am Samstag beim Packen?', 'Habe ich Umzugskartons für Tomasz?', 'Wie habe ich meine Wohnung gefunden?'], not: ['Warum zieht Tomasz um?', 'Wann zieht Tomasz um?'],
        model: 'Hallo Tomasz,\nherzlichen Glückwunsch zur neuen Stelle! Am Samstag helfe ich dir gern beim Packen. Ich kann ab 10 Uhr bei dir sein. Umzugskartons habe ich leider keine mehr, aber im Baumarkt kann man günstig welche kaufen. Meine Wohnung habe ich am Ende über eine Kollegin gefunden. Frag also ruhig auch deine neuen Kollegen in Hamburg!\nLiebe Grüße\nNina' },
    ],
  };
  const WORDS = { A2: 'etwa 25 bis 45 Wörter', B1: 'etwa 45 bis 70 Wörter' };

  function antworten(lv, num) {
    const list = AN[lv], done = st('an');
    let i = Number(num) - 1;
    if (!(i >= 0 && i < list.length)) { i = list.findIndex(t => !done[t.id]); if (i < 0) i = 0; }
    const t = list[i], who = t.from.replace(/ \(.*\)$/, ''), opts = shuffle(t.ask.concat(t.not));
    const base = `#ueben/schreiben/${lv}/antworten`;
    DM.page(`${crumbs(lv, 'Antworte auf eine Nachricht')}
      <div class="dm-head"><h1>Antworte auf diese Nachricht</h1><p class="dm-lead">Lies die Nachricht. Finde alle Fragen. Schreib dann eine Antwort auf alle Punkte – das zählt auch in der Prüfung.</p></div>
      <nav class="dm-tabs dm-tabs-small" aria-label="Nachricht wählen">${list.map((q, j) => `<a href="${base}/${j + 1}"${j === i ? ' aria-current="page"' : ''}><b>${done[q.id] ? '✓ ' : ''}${j + 1}</b></a>`).join('')}</nav>
      <section class="dm-card st-card"><p class="dm-small">${x(t.role)}</p>
        <div class="st-bubble" lang="de"><b>${x(t.from)}</b><p>${x(t.msg)}</p></div>
        <p class="dm-actions"><button type="button" class="dm-btn dm-btn-quiet" id="st-say"><span aria-hidden="true">🔊</span> Nachricht anhören</button></p>
        <h2 class="st-h">1. Was möchte ${x(who)} von dir wissen?</h2><p class="dm-small">Tippe alle passenden Punkte an.</p>
        <div class="st-chips" role="group" aria-label="Punkte">${opts.map((o, k) => `<button type="button" class="st-chip" aria-pressed="false" data-k="${k}">${x(o)}</button>`).join('')}</div>
        <p class="dm-actions"><button type="button" class="dm-btn" id="st-pts">Prüfen</button></p>
        <div id="st-pres" role="status" aria-live="polite"></div>
        <div id="st-write" hidden>
          <h2 class="st-h">2. Schreib deine Antwort</h2><p class="dm-small">Antworte auf alle ${t.ask.length} Punkte, ${WORDS[lv]}. Denk an Anrede und Gruß.</p>
          <label class="dm-sr" for="st-a">Deine Antwort</label><textarea id="st-a" rows="8" ${attr}></textarea>
          <p class="dm-small" id="st-wc" aria-live="polite"></p>
          <p class="dm-actions"><button type="button" class="dm-btn" id="st-cmp">Mit dem Muster vergleichen</button></p>
          <div id="st-model"></div>
        </div></section>`, 'lh-page');
    const chips = [...document.querySelectorAll('.st-chip')];
    chips.forEach(c => { c.onclick = () => { if (c.disabled) return; c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }; });
    $('#st-say').onclick = e => { const btn = e.currentTarget; if (btn.classList.contains('is-playing')) { DM.stopSpeaking(); btn.classList.remove('is-playing'); return; } if (DM.speak(t.msg, { onend: () => btn.classList.remove('is-playing') })) btn.classList.add('is-playing'); };
    $('#st-pts').onclick = () => {
      const picked = chips.filter(c => c.getAttribute('aria-pressed') === 'true');
      if (!picked.length) { $('#st-pres').innerHTML = '<p class="dm-warn">Tippe zuerst einen Punkt an.</p>'; return; }
      let hit = 0, wrong = 0;
      chips.forEach(c => {
        const asked = t.ask.includes(opts[+c.dataset.k]), on = c.getAttribute('aria-pressed') === 'true';
        c.disabled = true;
        c.classList.add(asked ? (on ? 'is-ok' : 'is-miss') : on ? 'is-no' : 'is-off');
        const sr = asked ? (on ? 'richtig' : 'übersehen') : on ? 'wird nicht gefragt' : '';
        if (sr) c.insertAdjacentHTML('beforeend', ` <span class="st-mark">${asked ? (on ? '✓' : '!') : '✗'}<span class="dm-sr"> ${sr}</span></span>`);
        if (asked && on) hit++; if (!asked && on) wrong++;
      });
      const all = hit === t.ask.length && !wrong;
      $('#st-pts').hidden = true;
      $('#st-pres').innerHTML = `<p class="${all ? 'dk-ok' : 'dk-no'}"><b>${all ? `✓ Richtig! ${x(who)} fragt nach ${t.ask.length} Punkten.` : `${x(who)} fragt nach ${t.ask.length} Punkten. Du hast ${hit} gefunden.`}</b></p>
        ${wrong ? '<p class="dm-small">Rot markiert: Danach fragt die Person nicht.</p>' : ''}
        <p class="dm-small">Darauf antwortest du:</p><ul class="dm-list">${t.ask.map(a => `<li>${x(a)}</li>`).join('')}</ul>`;
      $('#st-write').hidden = false;
      const box = $('#st-a'), wc = $('#st-wc');
      box.oninput = () => { const n = (box.value.match(/[\p{L}\p{N}]+/gu) || []).length; wc.textContent = n ? `${n} Wörter` : ''; };
      $('#st-cmp').onclick = () => {
        if (!box.value.trim()) { $('#st-model').innerHTML = '<p class="dm-warn">Schreib zuerst deine Antwort.</p>'; box.focus(); return; }
        st('an', true)[t.id] = 1; DM.save();
        $('#st-cmp').hidden = true;
        const next = list.findIndex((q, j) => j > i && !st('an')[q.id]), nx = next >= 0 ? next : (i + 1) % list.length;
        $('#st-model').innerHTML = `<h2 class="st-h">3. Vergleiche</h2><p class="dm-small">Eine mögliche Antwort:</p><p class="dm-model" lang="de">${x(t.model)}</p>
          <fieldset class="dm-checks"><legend>Hast du auf alle Punkte geantwortet?</legend>${t.ask.map(a => `<label class="dm-check"><input type="checkbox"> <span>${x(a)}</span></label>`).join('')}<label class="dm-check"><input type="checkbox"> <span>Anrede und Gruß passen.</span></label></fieldset>
          <p class="dm-small">Andere Antworten sind auch richtig. Fehlt ein Punkt? Ergänze ihn in deinem Text.</p>
          <p class="dm-actions"><a class="dm-btn" href="${base}/${nx + 1}">Nächste Nachricht</a> <a class="dm-btn dm-btn-quiet" href="#ueben/schreiben/${lv}">Zurück zum Schreiben</a></p>`;
        $('#st-model').scrollIntoView({ block: 'start', behavior: 'smooth' });
      };
      $('#st-write').scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
  }

  /* ---------- Korrigier den Brief (B1, own examples, invented names) ----------
     text: paragraphs split by \n; {n} = mistake n. bad: the words that are wrong stand between *…*, the rest of the phrase
     only gives the hint "nah dran". Every word outside {n} must be correct German. */
  const BR = {
    B1: [
      { id: 'b1-licht', title: 'Brief an die Hausverwaltung',
        text: 'Sehr geehrte Frau Winter,\nich wohne {1} in der Gartenstraße 12. Ich schreibe Ihnen, {2}.\nAm Abend ist es dort sehr dunkel. {3} die Stufen nicht gesehen. Letzte Woche {4}. Das ist gefährlich, besonders für Kinder und ältere Menschen.\nIch habe schon {5} gesprochen, aber das Licht funktioniert immer noch nicht. Können Sie es bitte bis Freitag reparieren lassen?\nIch {6}.\nMit freundlichen Grüßen\nSamir Haddad',
        err: [
          { bad: 'seit drei *Jahre*', good: 'seit drei Jahren', rule: 'Nach „seit“ steht der Dativ. Im Dativ Plural hat das Nomen meistens ein -n: seit drei Jahren.' },
          { bad: 'weil das Licht im Treppenhaus *ist* kaputt', good: 'weil das Licht im Treppenhaus kaputt ist', rule: 'Im Nebensatz mit „weil“ steht das Verb am Ende. Mit „denn“ bleibt das Verb auf Platz 2: denn das Licht ist kaputt.' },
          { bad: 'Gestern *ich* *habe*', good: 'Gestern habe ich', rule: 'Das Verb steht im Hauptsatz auf Platz 2. „Gestern“ ist Platz 1, dann kommt sofort das Verb.' },
          { bad: '*hat* meine Nachbarin auf der Treppe gestürzt', good: 'ist meine Nachbarin auf der Treppe gestürzt', rule: '„stürzen“ bildet das Perfekt hier mit „sein“, genau wie „fallen“: Sie ist gestürzt.' },
          { bad: 'mit *unser* Hausmeister', good: 'mit unserem Hausmeister', rule: 'Nach „mit“ steht immer der Dativ: der Hausmeister → mit unserem Hausmeister.' },
          { bad: 'warte *für* Ihre Antwort', good: 'warte auf Ihre Antwort', rule: 'Verb und Präposition gehören zusammen: warten auf + Akkusativ.' },
        ] },
      { id: 'b1-elternabend', title: 'E-Mail an die Lehrerin',
        text: 'Liebe Frau Albrecht,\nvielen Dank {1} zum Elternabend am Dienstag. {2} nicht kommen. Ich {3}.\n{4} Ihr Unterricht sehr gut. Er spricht schon {5}!\nIch würde gern mit Ihnen über seine Noten sprechen. Deshalb möchte ich fragen, {6}. Am Donnerstag und am Freitag habe ich ab 15 Uhr Zeit. Sie können mich auch gern anrufen.\nViele Grüße\nOksana Melnyk',
        err: [
          { bad: 'für *Ihren* Einladung', good: 'für Ihre Einladung', rule: '„Einladung“ ist feminin (die Einladung). Nach „für“ steht der Akkusativ: für Ihre Einladung.' },
          { bad: 'Leider *ich* *kann*', good: 'Leider kann ich', rule: 'Das Verb steht im Hauptsatz auf Platz 2. „Leider“ ist Platz 1, dann kommt sofort das Verb.' },
          { bad: 'muss an diesem Tag bis 20 Uhr *zu* arbeiten', good: 'muss an diesem Tag bis 20 Uhr arbeiten', rule: 'Nach Modalverben (müssen, können, wollen …) steht der Infinitiv ohne „zu“.' },
          { bad: '*Mein* Sohn Daniel gefällt', good: 'Meinem Sohn Daniel gefällt', rule: '„gefallen“ hat den Dativ: Wem gefällt der Unterricht? Meinem Sohn.' },
          { bad: 'besser Deutsch *wie* ich', good: 'besser Deutsch als ich', rule: 'Nach dem Komparativ (besser, größer, mehr) steht „als“. „wie“ steht bei „so … wie“.' },
          { bad: 'ob *gibt* es einen anderen Termin', good: 'ob es einen anderen Termin gibt', rule: 'Im Nebensatz mit „ob“ steht das Verb am Ende.' },
        ] },
    ],
  };

  function korrigieren(lv, num) {
    const list = BR[lv], i = Math.min(Math.max((Number(num) || 1) - 1, 0), list.length - 1), t = list[i], N = t.err.length;
    const base = `#ueben/schreiben/${lv}/korrigieren`, done = st('br'), found = new Set();
    let wrong = 0, over = false;
    // every word is a button, punctuation stays outside; data-e = mistake number, data-h = this word is wrong
    const words = (s, e) => s.split(/(\s+)/).map(p => {
      if (!p.trim()) return p;
      const hit = /^\*.*\*$/.test(p), m = p.replace(/\*/g, '').match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u);
      return m[2] ? `${x(m[1])}<button type="button" class="st-w"${e ? ` data-e="${e}"${hit ? ' data-h' : ''}` : ''}>${x(m[2])}</button>${x(m[3])}` : x(p);
    }).join('');
    const para = p => p.split(/(\{\d\})/).map(s => { const m = s.match(/^\{(\d)\}$/); return m ? `<span class="st-e" data-n="${m[1]}">${words(t.err[m[1] - 1].bad, m[1])}</span>` : words(s); }).join('');
    DM.page(`${crumbs(lv, 'Korrigier den Brief')}
      <div class="dm-head"><h1>Korrigier den Brief</h1><p class="dm-lead">In diesem Text sind ${N} Fehler. Tippe die falschen Wörter an.</p></div>
      <nav class="dm-tabs dm-tabs-small" aria-label="Brief wählen">${list.map((q, j) => `<a href="${base}/${j + 1}"${j === i ? ' aria-current="page"' : ''}><b>${done[q.id] ? '✓ ' : ''}${j + 1}</b></a>`).join('')}</nav>
      <section class="dm-card st-card"><h2 class="st-h">${x(t.title)}</h2>
        <div class="st-letter" lang="de">${t.text.split('\n').map(p => `<p>${para(p)}</p>`).join('')}</div>
        <div class="st-fb" id="st-fb"><b id="st-n">0 von ${N} gefunden</b><div id="st-msg" role="status" aria-live="polite"></div></div>
        <p class="dm-actions" id="st-act"><button type="button" class="dm-btn dm-btn-quiet" id="st-show">Alle Fehler zeigen</button></p>
        <div id="st-end"></div></section>`, 'lh-page');
    const letter = $('.st-letter');
    const fix = (n, own) => { // replace the wrong phrase by wrong -> right
      const el = letter.querySelector(`.st-e[data-n="${n}"]`), e = t.err[n - 1];
      el.classList.add(own ? 'is-ok' : 'is-miss');
      el.innerHTML = `<del><span class="dm-sr">falsch: </span>${x(e.bad.replace(/\*/g, ''))}</del> <ins><span class="dm-sr">richtig: </span>${x(e.good)}</ins>`;
    };
    // whole sentence for the mistakes notebook: only mistake n is still wrong, the others are corrected
    const sentence = (n, right) => {
      const s = t.text.split('\n').flatMap(l => l.replace(/([.!?])\s+(?=\p{Lu}|\{)/gu, '$1\u0002').split('\u0002')).find(l => l.includes(`{${n}}`));
      const r = s.replace(/\{(\d)\}/g, (_, k) => +k === n && !right ? t.err[k - 1].bad.replace(/\*/g, '') : t.err[k - 1].good);
      return r[0].toLocaleUpperCase('de') + r.slice(1); // the first sentence after the greeting starts small in the letter
    };
    const finish = () => {
      over = true;
      t.err.forEach((e, k) => {
        if (found.has(k + 1)) return;
        fix(k + 1, false);
        if (window.DMFehler) DMFehler.add({ q: `Korrigiere: ${sentence(k + 1)}`, a: sentence(k + 1, true), src: 'Schreiben: Korrigier den Brief', level: lv, hint: e.rule });
      });
      letter.querySelectorAll('.st-w').forEach(b => { b.disabled = true; });
      const all = found.size === N;
      if (all) st('br', true)[t.id] = 1;
      DM.save();
      $('#st-fb').hidden = $('#st-act').hidden = true;
      $('#st-end').innerHTML = `<h2 class="st-h" id="st-eh" tabindex="-1">${all ? 'Super! Alle' : `${found.size} von`} ${N} Fehler${all ? '' : 'n'} gefunden</h2>
        ${wrong ? `<p class="dm-small">${wrong === 1 ? 'Ein Wort war richtig, du hast es aber angetippt.' : `${wrong} Wörter waren richtig, du hast sie aber angetippt.`}</p>` : ''}
        <ol class="st-rules">${t.err.map((e, k) => `<li class="${found.has(k + 1) ? 'is-ok' : 'is-miss'}"><b lang="de">${x(e.good)}</b>${found.has(k + 1) ? '' : ' <span class="dm-small">(nicht gefunden)</span>'}<br>${x(e.rule)}</li>`).join('')}</ol>
        <p class="dm-small">Tipp für die Prüfung: Lies deinen Text am Ende noch einmal. Prüfe zuerst alle Verben, dann die Wörter nach „mit“, „seit“ und „für“.</p>
        <p class="dm-actions"><a class="dm-btn" href="${base}/${(i + 1) % list.length + 1}">Nächster Brief</a> <a class="dm-btn dm-btn-quiet" href="#ueben/schreiben/${lv}">Zurück zum Schreiben</a></p>`;
      $('#st-eh').focus({ preventScroll: true });
      $('#st-eh').scrollIntoView({ block: 'start' });
    };
    letter.onclick = ev => {
      const b = ev.target.closest('.st-w');
      if (!b || over || b.disabled) return;
      const n = Number(b.dataset.e), msg = $('#st-msg');
      if (n && b.dataset.h !== undefined) {
        found.add(n); fix(n, true);
        if (!ev.detail) { const el = letter.querySelector(`.st-e[data-n="${n}"]`); el.tabIndex = -1; el.focus({ preventScroll: true }); } // keyboard: stay in the letter
        $('#st-n').textContent = `${found.size} von ${N} gefunden`;
        msg.innerHTML = `<p class="dk-ok"><b>✓ ${x(t.err[n - 1].good)}</b></p><p>${x(t.err[n - 1].rule)}</p>`;
        if (found.size === N) { over = true; st('br', true)[t.id] = 1; DM.save(); $('#st-show').textContent = 'Ergebnis ansehen'; $('#st-show').classList.remove('dm-btn-quiet'); $('#st-show').focus({ preventScroll: true }); }
      } else if (n) {
        msg.innerHTML = `<p><b>Nah dran!</b> In diesem Satzteil ist ein Fehler. Tippe noch ein anderes Wort an.</p>`;
      } else {
        wrong++; b.disabled = true; b.classList.add('is-fine');
        msg.innerHTML = `<p>„${x(b.textContent)}“ ist hier richtig. Such weiter.</p>`;
      }
    };
    $('#st-show').onclick = finish;
  }

  DM.schreibPlusData = { VB, AN, BR }; // for tests and tools
  // called by site.js for #ueben/schreiben/<lv>/<name>[/<n>]
  // unknown level in a deep link (e.g. A1, B2): show the nearest level and correct the address to match
  // own file (lazy.js, group "amt"), only level B2; the page is built when the file is there and the learner is still on this address
  const amtsdeutsch = (lv, p) => {
    if (lv !== 'B2') history.replaceState(null, '', `#ueben/schreiben/B2/amtsdeutsch${p ? '/' + p : ''}`);
    if (DM.amtsdeutschPage) return DM.amtsdeutschPage(p);
    const at = location.hash;
    DM.page(`<div class="dm-head"><h1>Amtsdeutsch und Klartext</h1><p class="dm-lead" role="status">Einen Moment …</p></div>`, 'lh-page');
    DMLazy.group('amt').then(() => { if (location.hash === at) DM.amtsdeutschPage(p); }, () => { if (location.hash === at) $('main .dm-lead').textContent = 'Die Übung konnte nicht geladen werden. Bitte lade die Seite neu.'; });
  };
  const fixLv = (lv, data, name, p) => {
    if (data[lv]) return lv;
    const to = /^B|^C/.test(lv) || !data.A2 ? 'B1' : 'A2';
    history.replaceState(null, '', `#ueben/schreiben/${to}/${name}${p ? '/' + p : ''}`);
    return to;
  };
  DM.schreibPlus = {
    amtsdeutsch,
    verbessern: lv => verbessern(fixLv(lv, VB, 'verbessern')),
    antworten: (lv, p) => antworten(fixLv(lv, AN, 'antworten', p), p),
    korrigieren: (lv, p) => korrigieren(fixLv(lv, BR, 'korrigieren', p), p),
  };
})();
