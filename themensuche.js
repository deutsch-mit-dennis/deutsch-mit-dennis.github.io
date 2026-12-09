/* Area search ("Was möchtest du lernen/üben?") on #kurs, #kurs/<lv> and #grammatik.
   DM.themenSuche.html(opts) -> markup, DM.themenSuche.wire(items) -> live results while typing.
   items: [{ t: title, s: small line, h: href, k: extra keywords (lower weight), g: group name (unit/topic area), x: fallback text (e.g. a rule) }]
   x is only searched with the typed words (no synonyms) and only when nothing matches t/k.
   Matching runs on the device: case-insensitive, ä/ae, ö/oe, ü/ue, ß/ss are the same, small typos are allowed,
   and SYN maps everyday words to the titles (uhr -> Uhrzeit, gestern -> Perfekt …). */
(function () {
  'use strict';
  const DM = window.DM || (window.DM = {});
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // one canonical spelling: lower case, no accents, ß -> ss, ae/oe/ue -> a/o/u (so "Prüfung", "Pruefung", "Prufung" meet)
  const canon = t => String(t || '').toLocaleLowerCase('de').replace(/ß/g, 'ss').normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/([aou])e/g, '$1').replace(/[^a-z0-9]+/g, ' ').trim();
  // "Konjunktiv II" = "konjunktiv 2" = "konjunktiv2", "Futur I" = "futur 1": roman I/II/III and digits are the same word
  const ROMAN = { i: '1', ii: '2', iii: '3' };
  const words = t => canon(t).replace(/([a-z]{3,})(\d)/g, '$1 $2').split(' ').filter(Boolean).map(w => ROMAN[w] || w);

  /* everyday words -> words that appear in titles; every word of a group finds the others */
  const SYN = [
    'uhrzeit uhr uhrzeiten termin termine',
    'zahl zahlen nummer rechnen',
    'kleidung kleider anziehen hose jacke schuhe',
    'einkaufen kaufen einkauf supermarkt laden geschaft markt',
    'perfekt vergangenheit gestern',
    'prateritum vergangenheit',
    'artikel genus',
    'familie eltern mutter vater kinder',
    'essen trinken lebensmittel restaurant kochen',
    'wohnung wohnen mobel miete zimmer haus',
    'stadt wegbeschreibung verkehr verkehrsmittel unterwegs strasse strassen bahnhof bus haltestelle fahrkarte ticket',
    'arzt gesundheit krank korper doktor apotheke besserung',
    'arbeit beruf berufe job stelle bewerbung betrieb',
    'wetter jahreszeiten sommer winter',
    'tage wochentage tageszeiten datum monat morgen abend',
    'wortschatz worter wort vokabeln vokabel',
    'freizeit hobby hobbys sport gern',
    'alphabet buchstaben laute aussprache abc',
    'begrussen hallo tschuss vorstellen',
    'amt behorde formular brief',
    'farben farbe',
    'plural mehrzahl',
    'negation nicht verneinung',
    'modalverben modalverb konnen mussen durfen wollen mochten',
    'imperativ befehl aufforderung',
    'akkusativ dativ nominativ kasus fall falle',
    'praposition prapositionen',
    // one way ("a b > c d"): a, b find c, d, but c, d do not find a, b or each other ("dass" must not open "weil").
    // Nebensätze: dass, weil, wenn, als, Relativsatz (und, aber, oder, denn verbinden Hauptsätze: eigene Gruppe)
    'nebensatz nebensatze > dass weil wenn relativsatz',
    'konnektoren konnektor verbinden',
    'reflexiv reflexive',
    'komparativ vergleich vergleichen superlativ',
    'konjunktiv wunsch hoflich',
    'futur zukunft',
    'possessiv gehort',
    'trennbare trennbar aufstehen',
    'relativsatz relativsatze',
    'adjektiv adjektive adjektivendungen endungen',
    'fragen frage fragewort',
    'hören horen zuhoren',
    'lesen text texte',
    'prufung probeprufung',
    'grammatik regel'
  ].map(g => {
    const [a, b] = g.split('>'), on = [...new Set(words(a))].filter(w => w.length >= 3);
    return { on, to: b ? [...new Set(words(b))] : on };
  });

  /* optimal string alignment distance (a typo, a missing letter, two swapped letters = 1) */
  function dist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const d = [];
    for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      let low = max + 1;
      for (let j = 1; j <= b.length; j++) {
        const c = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, d[i - 2][j - 2] + 1);
        d[i][j] = v;
        if (v < low) low = v;
      }
      if (low > max) return max + 1;
    }
    return d[a.length][b.length];
  }
  // no typo guessing below 5 letters: "weil" must not find "weit…" or "teil…"
  const tol = q => q.length >= 7 ? 2 : q.length >= 5 ? 1 : 0;
  /* how well one query word fits one text word: 6 same, 5 beginning, 3 end of a compound, 2 typo, 0 no */
  function fit(q, w, strict) {
    if (w === q) return 6;
    if (w.startsWith(q)) return 5;
    if (q.length >= 4 && w.indexOf(q) >= 4) return 3; // end of a compound: Wechsel|präpositionen (not er|zählen, ge|gessen)
    const k = strict ? 0 : tol(q);
    if (k && (dist(q, w, k) <= k || (w.length > q.length && dist(q, w.slice(0, q.length), k) <= k))) return 2;
    return 0;
  }
  const best = (q, ws, strict) => { let b = 0; for (const w of ws) { const f = fit(q, w, strict); if (f > b) b = f; if (b === 6) break; } return b; };
  /* keywords count only when a word is really there (no typo guessing): fewer surprising hits */
  const kbest = (q, ws) => { let b = 0; for (const w of ws) { const f = w === q ? 6 : w.startsWith(q) ? 5 : 0; if (f > b) b = f; } return b; };
  /* a synonym put in for a typed word: whole word or word beginning only ("strasse" -> stadt group must not find "wegen") */
  const sbest = (q, ws) => kbest(q, ws);

  /* query -> list of word lists to try: the words as typed, then synonyms for each word */
  function variants(q) {
    const qs = words(q);
    if (!qs.length) return [];
    const out = [{ ws: qs, f: 1 }];
    qs.forEach((qw, i) => {
      if (qw.length < 3) return;
      SYN.forEach(g => {
        // a synonym group opens only on an exact word, a word beginning, or one typo with the same first letter
        // in a word of 7+ letters (no wider guessing: "gestern" must not reach "eltern", "schule" not "schuhe")
        if (!g.on.some(s => s === qw || (s.startsWith(qw) && qw.length >= 3) || (qw.startsWith(s) && s.length >= 4)
          || (qw.length >= 7 && qw[0] === s[0] && dist(qw, s, 1) <= 1))) return;
        g.to.forEach(s => { if (s !== qw) out.push({ ws: qs.slice(0, i).concat([s], qs.slice(i + 1)), f: 0.7, si: i }); });
      });
    });
    return out;
  }
  /* strict: no typo guessing (used to see whether a hit rests only on a guessed typo) */
  function score(it, vs, strict) {
    let top = 0;
    for (const v of vs) {
      let s = 0;
      for (let j = 0; j < v.ws.length; j++) {
        const q = v.ws[j], a = (j === v.si ? sbest(q, it._t) : best(q, it._t, strict)) * 2, b = kbest(q, it._k);
        if (!a && !b) { s = 0; break; }
        s += Math.max(a, b);
      }
      if (s && it._t[0] && it._t[0].startsWith(v.ws[0])) s += 3; // "Modalverben: …" before "Passiv mit Modalverb"
      if (s) s += 2 / it._t.length; // short, specific titles first
      s *= v.f;
      // the words name the group itself (unit "Einkaufen"): typed exactly 11 (beats a synonym in a title),
      // with one typo 10 ("Einkaufn"), reached through a synonym 9 ("kaufen" -> unit Einkaufen)
      const gq = v.ws.join(' ');
      if (it._g) {
        if (gq === it._g) s = Math.max(s, v.f === 1 ? 11 : 9);
        else if (v.f === 1 && !strict && gq.length >= 5 && gq[0] === it._g[0] && dist(gq, it._g, 1) <= 1) s = Math.max(s, 10);
      }
      if (s > top) top = s;
    }
    return top;
  }

  function html(o) {
    const id = o.id || 'ts';
    return `<form class="ts" role="search" id="${id}-f" onsubmit="return false"><label class="dm-sr" for="${id}-q">${esc(o.label)}</label>`
      + `<span class="ts-box"><span class="ts-ic" aria-hidden="true">🔎</span><input type="search" id="${id}-q" placeholder="${esc(o.label)}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" enterkeyhint="go" aria-describedby="${id}-st" aria-controls="${id}-r"></span>`
      + `<p class="dm-sr" id="${id}-st" role="status" aria-live="polite"></p><ul class="ts-list" id="${id}-r" hidden></ul></form>`;
  }

  function wire(o) {
    const id = o.id || 'ts', inp = document.getElementById(id + '-q'), box = document.getElementById(id + '-r'), st = document.getElementById(id + '-st');
    if (!inp || !box) return;
    let items = null, fitems = null, t;
    const pre = list => (typeof list === 'function' ? list() : list).map(it => Object.assign({}, it, { _t: words(it.t), _k: words(it.k || '').concat(words(it.g || '')), _g: words(it.g || '').join(' '), _x: words(it.x || '') }));
    const prep = () => items || (items = pre(o.items));
    const prepF = () => fitems || (fitems = pre(o.fallback));
    // fallback: the typed words (no synonyms, no typos) all appear in the extra text
    const xscore = (it, qs) => { let s = 0; for (const q of qs) { const b = kbest(q, it._x); if (!b) return 0; s += b; } return s; };
    const rank = list => list.filter(p => p[0] > 0).sort((a, b) => b[0] - a[0]);
    const draw = () => {
      const q = inp.value.trim();
      if (canon(q).length < 2) { box.hidden = true; box.innerHTML = ''; st.textContent = ''; return; }
      const vs = variants(q);
      const find = (list, strict, seen = new Set()) => rank(list.map(it => [score(it, vs, strict), it]))
        .filter((p, i, arr) => p[0] >= arr[0][0] * 0.65)
        // o.prefer (e.g. the open course level): among the good hits these come first, the order stays otherwise
        .map((p, i) => [o.prefer && o.prefer(p[1]) ? 0 : 1, i, p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(p => p[2])
        .filter(it => !seen.has(it.h) && seen.add(it.h)).slice(0, o.max || 8);
      let hits = find(prep()), alt = false;
      // o.fallback: other items (e.g. grammar topics on the course page), shown instead of "nothing found"
      // and also when the course hits rest only on a guessed typo while the fallback has a real hit ("weil")
      if (o.fallback && (!hits.length || (!find(prep(), true).length && find(prepF(), true).length))) {
        const f = find(prepF()); if (f.length) { hits = f; alt = true; }
      }
      const more = hits.length ? [] : rank(prep().map(it => [xscore(it, vs[0].ws), it])).map(p => p[1]).slice(0, 3);
      const li = it => `<li><a href="${esc(it.h)}"><b>${esc(it.t)}</b>${it.s ? `<small>${esc(it.s)}</small>` : ''}</a></li>`;
      const all = `<li class="ts-all"><a href="#suche/${encodeURIComponent(q)}">Auf der ganzen Website suchen: „${esc(q)}“&nbsp;<span aria-hidden="true">›</span></a></li>`;
      box.innerHTML = hits.length
        ? (alt && o.fallbackNote ? `<li class="ts-none ts-note">${esc(o.fallbackNote)}</li>` : '') + hits.map(li).join('') + (hits.length < 3 ? all : '')
        : `<li class="ts-none">Nichts gefunden. Versuch ein anderes Wort.</li>${all}`
          + (more.length ? `<li class="ts-none ts-note">Das Wort steht in diesen Regeln:</li>${more.map(li).join('')}` : '');
      box.hidden = false;
      st.textContent = hits.length ? `${hits.length} Treffer` : 'Nichts gefunden';
    };
    inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(draw, 120); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault(); clearTimeout(t); draw();
        const a = box.querySelector('a');
        if (a) location.hash = a.getAttribute('href');
      } else if (e.key === 'Escape') { inp.value = ''; draw(); }
    });
  }

  if (!document.getElementById('ts-css')) {
    const s = document.createElement('style');
    s.id = 'ts-css';
    s.textContent = '.ts{margin:12px 0 16px;position:relative}'
      + '.ts-box{display:flex;align-items:center;gap:8px;min-height:52px;padding:0 14px;border:2px solid var(--dm-tinte,#2341B5);border-radius:14px;background:var(--dm-surface,#fff);box-sizing:border-box}'
      + '.ts-box:focus-within{box-shadow:0 0 0 3px var(--dm-tinte-soft,#E8ECFA)}'
      + '.ts-ic{font-size:18px;flex:none}'
      + '.ts-box input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:var(--dm-ink,#172036);font:inherit;font-size:18px;min-height:48px;padding:0}'
      + '.ts-box input::placeholder{color:var(--dm-muted,#566078);opacity:1}'
      + '.ts-list{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}'
      + '.ts-list a{display:grid;gap:2px;min-height:44px;padding:10px 14px;border:1px solid var(--dm-line,#DADFEA);border-radius:12px;background:var(--dm-surface,#fff);color:var(--dm-ink,#172036);text-decoration:none;box-sizing:border-box}'
      + '.ts-list a:hover,.ts-list a:focus-visible{border-color:var(--dm-tinte,#2341B5)}'
      + '.ts-list b{color:var(--dm-tinte,#2341B5);overflow-wrap:anywhere}'
      + '.ts-list small{color:var(--dm-muted,#566078);font-size:15px;overflow-wrap:anywhere}'
      + '.ts-list .ts-all a{display:block;border-style:dashed;font-size:15px;color:var(--dm-muted,#566078)}'
      + '.ts-none{padding:6px 2px;color:var(--dm-muted,#566078)}';
    document.head.appendChild(s);
  }

  DM.themenSuche = { html, wire, canon };
})();
