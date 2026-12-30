/* Loads page-specific scripts only when a page needs them (the start page stays light).
   GROUPS: script files in their original order. NEED: route (first part of #hash) -> groups.
   The router in site.js waits for DMLazy.load(route) before it builds such a page.
   New game in spiele/? Add it to GROUPS.spiele (not to index.html).
   Moved here from index.html (2026-11-22, start page lighter): simulation.js, lid-trainer.js, witz.js, mikula.js,
   mikula-buch.js, dtz30.js, lieder-data.js – bump their ?v= numbers HERE, not in index.html.
   Moved here from core.js (2026-12-18, start page ~1/3 lighter): the pure data files vocab-data.js, lid-data.js,
   ukrainian.js (vdata), platform-data.js (pdata), oral-data.js (odata), lid-katalog.js (lidk), challenge-data.js (chal)
   and the 8 other languages of home-i18n.js / ui-i18n.js (i18n). Code in core.js may use their globals only inside
   functions that run on a route listed in NEED (or after DMLazy.group(…)), never while core.js loads. */
window.DMLazy = (() => {
  const GROUPS = {
  "spiele": [
    "lid-katalog.js?v=20261218p",
    "challenge-data.js?v=20261218p",
    "spiele/zahlen.js?v=20261223g",
    "spiele/wowohin.js?v=20261223g",
    "spiele/dialog.js?v=20261223g",
    "spiele/brief.js?v=20261223g",
    "spiele/verben.js?v=20261223h",
    "spiele/artikel.js?v=20261223g",
    "spiele/karteikarten.js?v=20261222q",
    "spiele/memory.js?v=20261223g",
    "spiele/kit.js?v=20261223g",
    "spiele/arcade.js?v=20261223g",
    "spiele/b2.js?v=20261223h",
    "spiele/beruf.js?v=20261223h",
    "spiele/alltag.js?v=20261227k",
    "spiele/nid.js?v=20261223g",
    "spiele/mikula.js?v=20261223g",
    "spiele/endungen.js?v=20261223h",
    "spiele/satzbau.js?v=20261223f",
    "berufe-data.js?v=20261126b",
    "spiele/berufe-a1.js?v=20261223g",
    "spiele/uhrzeit.js?v=20261223g",
    "spiele/planen.js?v=20261223g",
    "spiele/tagesmix.js?v=20261223g",
    "spiele/lid-spiele.js?v=20261223g",
    "spiele/lino-extra.js?v=20261223a",
    "spiele/lino.js?v=20261223a"
  ],
  "hoeren": [
    "hoeren-data.js?v=20261225a",
    "hoeren-extra.js?v=20261225s"
  ],
  "lesen": [
    "lesen-data.js?v=20261216a",
    "schilder-data.js?v=20261227b",
    "schilder.js?v=20261227a",
    "lesebuch-tr.js?v=20261230d",
    "lesebuch.js?v=20261230d"
  ],
  "erste": [
    "erste-schritte-data.js?v=20261227k",
    "erste-schritte.js?v=20261227v"
  ],
  "bild": [
    "bild-data.js?v=20261008e",
    "bild.js?v=20261113q"
  ],
  "grammatik": [
    "grammatik-data.js?v=20261227r",
    "grammatik-links.js?v=20261227r",
    "grammatik.js?v=20261227u"
  ],
  "beruf2": [
    "beruf-b2-data.js?v=20261216a",
    "beruf-b2-sprechen.js?v=20261227a",
    "grammatik.js?v=20261227u"
  ],
  "laute": [
    "laute.js?v=20261218r"
  ],
  "lidx": [
    "lid-laender.js?v=20261111m",
    "lid-warum.js?v=20261111m"
  ],
  "muster": [
    "muster-data.js?v=20261227k"
  ],
  "fakten": [
    "pruefung-fakten.js?v=20261225s"
  ],
  "b230": [
    "b2-30.js?v=20261113g2"
  ],
  "b2t": [
    "sprachbausteine-data.js?v=20261225a",
    "telc-b2-sprechen-data.js?v=20261217a",
    "b2-training.js?v=20261227n"
  ],
  "b130": [
    "b1-30.js?v=20261117w"
  ],
  "wcore": [
    "b2-woerter.js?v=20261227u"
  ],
  "wb2": [
    "b2-woerter-data.js?v=20261117w"
  ],
  "wb1": [
    "b1-woerter-data.js?v=20261220a"
  ],
  "wdtz": [
    "dtz-woerter-data.js?v=20261117w"
  ],
  "wa1": [
    "a1-woerter-data.js?v=20261117w"
  ],
  "wc1": [
    "c1-woerter-data.js?v=20261227v"
  ],
  "sim": [
    "lid-katalog.js?v=20261218p",
    "simulation.js?v=20261227n"
  ],
  "lidt": [
    "lid-katalog.js?v=20261218p",
    "lid-trainer.js?v=20261225a"
  ],
  "witz": [
    "witz.js?v=20261211kz1"
  ],
  "mikula": [
    "mikula.js?v=20261225a"
  ],
  "mikulab": [
    "mikula-buch.js?v=20261107d"
  ],
  "d30": [
    "dtz30.js?v=20261112a"
  ],
  "lieder": [
    "lieder-data.js?v=20261227u"
  ],
  "diktat": [
    "diktat-data.js?v=20261217sd",
    "diktat.js?v=20261218m"
  ],
  "schreibplus": [
    "diktat.js?v=20261218m",
    "schreibtraining.js?v=20261227u"
  ],
  "amt": [
    "amtsdeutsch.js?v=20261227a"
  ],
  "verben": [
    "verben-data.js?v=20261218m",
    "verbliste.js?v=20261222k"
  ],
  "suche": [
    "suche.js?v=20261227o"
  ],
  "vdata": [
    "vocab-data.js?v=20261225a",
    "lid-data.js?v=20261218p",
    "ukrainian.js?v=20261218p"
  ],
  "pdata": [
    "platform-data.js?v=20261227k"
  ],
  "odata": [
    "oral-data.js?v=20261218p"
  ],
  "lidk": [
    "lid-katalog.js?v=20261218p"
  ],
  "chal": [
    "challenge-data.js?v=20261218p"
  ],
  "i18n": [
    "home-i18n-more.js?v=20261227q",
    "ui-i18n-rows.js?v=20261230d"
  ],
  "mini": [
    "mini-data.js?v=20261227k",
    "mini.js?v=20261227n"
  ],
  "berufe": [
    "berufe-data.js?v=20261126b",
    "berufe.js?v=20261227n"
  ]
};
  const NEED = { spiele: ['lidk', 'chal', 'spiele'], hoeren: ['hoeren'], lesen: ['lesen'], pruefung: ['hoeren', 'lesen', 'sim'], training: ['hoeren', 'lesen', 'vdata', 'odata', 'lidk'], lektion: ['pdata', 'vdata'], wortschatz: ['vdata'], wort: ['vdata'], orientierungskurs: ['vdata', 'lidk'], challenge: ['chal', 'vdata', 'lidk'], fehler: ['lidk'], bild: ['bild'], 'erste-schritte': ['erste'], niveau: ['erste', 'hoeren', 'lesen'], grammatik: ['grammatik'], 'beruf-b2': ['beruf2'], laute: ['laute'], lid: ['lidk', 'lidx', 'lidt'], simulation: ['lidk', 'lidx', 'muster', 'lidt', 'sim'], vorbereitung: ['lidk', 'lidx', 'muster', 'lidt', 'sim'], ueben: ['muster', 'schreibplus'], pruefungsinfo: ['fakten'], 'b2-30-tage': ['b230'], 'b1-30-tage': ['b130'], 'b2-woerter': ['wb2', 'wcore'], 'b1-woerter': ['wb1', 'wcore'], 'dtz-woerter': ['wdtz', 'wcore'], 'a1-woerter': ['wa1', 'wcore'], 'c1-woerter': ['wc1', 'wcore'], sprachbausteine: ['b2t'], 'telc-b2-sprechen': ['b2t'], witz: ['witz'], mikula: ['mikula'], 'mikula-buch': ['mikulab'], 'dtz-30-tage': ['d30'], lieder: ['lieder'], diktat: ['diktat'], verben: ['verben'], suche: ['suche'], berufe: ['berufe'], satzpuzzle: ['mini'] };
  const done = {}, busy = {}, loaded = {};
  // one failed request is tried again twice (short delay) so one dropped file does not blank a whole area on a flaky connection
  const one1 = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = () => res(); s.onerror = () => { s.remove(); rej(new Error('not loaded: ' + src)); }; document.head.appendChild(s); });
  const one = (src, n = 2) => one1(src).catch(e => n > 0 ? new Promise(r => setTimeout(r, 700)).then(() => one(src, n - 1)) : Promise.reject(e));
  // all scripts of a group are inserted at once with async=false: the browser downloads them in parallel
  // and still runs them in list order (before: one after another, ~25 round trips for the games hub)
  const pend = {};
  const load1 = src => loaded[src] ? Promise.resolve() : (pend[src] || (pend[src] = one(src).then(() => { loaded[src] = true; }, e => { delete pend[src]; throw e; })));
  const group = g => busy[g] || (busy[g] = Promise.all(GROUPS[g].map(load1)).then(() => { done[g] = true; }, e => { delete busy[g]; throw e; }));
  // SOFT: fetched in the background when the page opens, the page does not wait (lesson search also finds words and tasks)
  const SOFT = { lernen: ['pdata', 'vdata'] };
  const soft = route => (SOFT[route] || []).forEach(g => { if (!done[g]) group(g).catch(() => {}); });
  // a chosen language other than German: its texts (group i18n) must be there before a page is built.
  // If that file cannot be loaded, the page is built in German anyway (tried), never an endless wait.
  const tried = {};
  const lang = () => { try { return (window.DM && DM.hi18n && DM.hi18n.get()) || 'de'; } catch (e) { return 'de'; } };
  const extra = () => lang() !== 'de' && !tried.i18n ? ['i18n'] : [];
  return {
    ready: route => { soft(route); return (NEED[route] || []).every(g => done[g]) && extra().every(g => done[g]); },
    load: route => Promise.all([...(NEED[route] || []).map(group), ...extra().map(g => group(g).catch(() => { tried[g] = true; }))]),
    group,
  };
})();
