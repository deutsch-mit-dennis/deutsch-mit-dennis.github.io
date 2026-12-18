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
    "spiele/zahlen.js?v=20261008e",
    "spiele/wowohin.js?v=20261028a",
    "spiele/dialog.js?v=20261008e",
    "spiele/brief.js?v=20261008e",
    "spiele/verben.js?v=20261008e",
    "spiele/artikel.js?v=20261111m",
    "spiele/karteikarten.js?v=20261218c1",
    "spiele/memory.js?v=20261111m",
    "spiele/kit.js?v=20261014d",
    "spiele/arcade.js?v=20261028f",
    "spiele/b2.js?v=20261122a",
    "spiele/beruf.js?v=20261103b",
    "spiele/alltag.js?v=20261027a",
    "spiele/nid.js?v=20261203b",
    "spiele/mikula.js?v=20261203b",
    "spiele/endungen.js?v=20261118a",
    "spiele/satzbau.js?v=20261217a",
    "berufe-data.js?v=20261126b",
    "spiele/berufe-a1.js?v=20261126c",
    "spiele/uhrzeit.js?v=20261118a",
    "spiele/planen.js?v=20261118a",
    "spiele/tagesmix.js?v=20261204d",
    "spiele/lid-spiele.js?v=20261107e",
    "spiele/lino-extra.js?v=20261203b",
    "spiele/lino.js?v=20261203b"
  ],
  "hoeren": [
    "hoeren-data.js?v=20261216a",
    "hoeren-extra.js?v=20261217hu"
  ],
  "lesen": [
    "lesen-data.js?v=20261216a",
    "lesebuch.js?v=20261211b"
  ],
  "erste": [
    "erste-schritte-data.js?v=20261208uz1",
    "erste-schritte.js?v=20261218c1"
  ],
  "bild": [
    "bild-data.js?v=20261008e",
    "bild.js?v=20261113q"
  ],
  "grammatik": [
    "grammatik-data.js?v=20261217gr",
    "grammatik-links.js?v=20261217gr",
    "grammatik.js?v=20261217gr"
  ],
  "beruf2": [
    "beruf-b2-data.js?v=20261216a",
    "grammatik.js?v=20261217gr"
  ],
  "laute": [
    "laute.js?v=20261218r"
  ],
  "lidx": [
    "lid-laender.js?v=20261111m",
    "lid-warum.js?v=20261111m"
  ],
  "muster": [
    "muster-data.js?v=20261215mt5"
  ],
  "fakten": [
    "pruefung-fakten.js?v=20261217sd"
  ],
  "b230": [
    "b2-30.js?v=20261113g2"
  ],
  "b2t": [
    "sprachbausteine-data.js?v=20261117y",
    "telc-b2-sprechen-data.js?v=20261217a",
    "b2-training.js?v=20261117z"
  ],
  "b130": [
    "b1-30.js?v=20261117w"
  ],
  "wcore": [
    "b2-woerter.js?v=20261218c1"
  ],
  "wb2": [
    "b2-woerter-data.js?v=20261117w"
  ],
  "wb1": [
    "b1-woerter-data.js?v=20261117w"
  ],
  "wdtz": [
    "dtz-woerter-data.js?v=20261117w"
  ],
  "wa1": [
    "a1-woerter-data.js?v=20261117w"
  ],
  "wc1": [
    "c1-woerter-data.js?v=20261218c1"
  ],
  "sim": [
    "lid-katalog.js?v=20261218p",
    "simulation.js?v=20261217st3"
  ],
  "lidt": [
    "lid-katalog.js?v=20261218p",
    "lid-trainer.js?v=20261118c"
  ],
  "witz": [
    "witz.js?v=20261211kz1"
  ],
  "mikula": [
    "mikula.js?v=20261211kz1"
  ],
  "mikulab": [
    "mikula-buch.js?v=20261107d"
  ],
  "d30": [
    "dtz30.js?v=20261112a"
  ],
  "lieder": [
    "lieder-data.js?v=20261217a"
  ],
  "diktat": [
    "diktat-data.js?v=20261217sd",
    "diktat.js?v=20261218m"
  ],
  "schreibplus": [
    "diktat.js?v=20261218m",
    "schreibtraining.js?v=20261217sc"
  ],
  "verben": [
    "verben-data.js?v=20261218m",
    "verbliste.js?v=20261218r"
  ],
  "suche": [
    "suche.js?v=20261209bf1"
  ],
  "vdata": [
    "vocab-data.js?v=20261218p",
    "lid-data.js?v=20261218p",
    "ukrainian.js?v=20261218p"
  ],
  "pdata": [
    "platform-data.js?v=20261218s"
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
    "home-i18n-more.js?v=20261218q",
    "ui-i18n-rows.js?v=20261218r"
  ],
  "mini": [
    "mini-data.js?v=20261218m",
    "mini.js?v=20261218n"
  ],
  "berufe": [
    "berufe-data.js?v=20261126b",
    "berufe.js?v=20261217a"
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
