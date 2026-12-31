// Full-page "inside" views for each desk object (test build). Every link points to the real site, nothing is changed there.
import { openHeft } from './heft-buch.js?v=20261125a';
import { sound } from './werkstatt-ton.js?v=20261110b';

const SITE = 'https://deutsch-mit-dennis.de/';
const L = (h) => SITE + h;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

// ---------- Laptop: browser with level navigation ----------
const LAPTOP_TABS = [
  { id: 'start', label: 'Start', url: '#kurs', h: 'Willkommen!', p: 'Wähle dein Niveau. Dein Kurs zeigt dir immer den nächsten Schritt.', links: [['Mein Kurs', '#kurs'], ['Einstufungstest (5 Minuten)', '#einstufung'], ['Grammatik üben', '#grammatik'], ['Meine Fehler wiederholen', '#fehler'], ['Alle Lektionen', '#lernen'], ['Dennis in deiner Sprache', '#hallo']] },
  { id: 'a0', label: 'A0', url: '#kurs/A0', h: 'A0 · Ich fange an', p: 'Die ersten Wörter, das Alphabet und die Zahlen – mit Bildern und Ton.', links: [['Alle A0-Materialien', '#niveau/A0'], ['Kurs A0 starten', '#kurs/A0'], ['Erste Schritte: Bildkarten', '#erste-schritte'], ['Laute und Buchstaben', '#laute'], ['Erste Wörter: Karteikarten', '#a1-woerter'], ['Lernspiele', '#spiele']] },
  { id: 'a1', label: 'A1', url: '#kurs/A1', h: 'A1 · Erste Sätze', p: 'Sich vorstellen, einkaufen, Termine machen, kurze Texte verstehen.', links: [['Alle A1-Materialien', '#niveau/A1'], ['Kurs A1 starten', '#kurs/A1'], ['Lektionen', '#lernen/A1'], ['A1-Wörter: Karteikarten', '#a1-woerter'], ['Grammatik A1', '#grammatik'], ['Hören A1', '#hoeren/a1'], ['Lesen A1', '#lesen/a1']] },
  { id: 'a2', label: 'A2', url: '#kurs/A2', h: 'A2 · Alltag', p: 'Alltag meistern: Termine, Wohnung, Arzt, über Vergangenes sprechen.', links: [['Alle A2-Materialien', '#niveau/A2'], ['Kurs A2 starten', '#kurs/A2'], ['Lektionen', '#lernen/A2'], ['DTZ in 30 Tagen', '#dtz-30-tage'], ['DTZ-Wörter: Karteikarten', '#dtz-woerter'], ['Grammatik A2', '#grammatik'], ['Hören A2', '#hoeren/a2'], ['Lesen A2', '#lesen/a2']] },
  { id: 'b1', label: 'B1', url: '#kurs/B1', h: 'B1 · Gespräche', p: 'Meinung sagen, Briefe schreiben – und die B1-Prüfung vorbereiten.', links: [['Alle B1-Materialien', '#niveau/B1'], ['Kurs B1 starten', '#kurs/B1'], ['B1 in 30 Tagen', '#b1-30-tage'], ['B1-Wörter: Karteikarten', '#b1-woerter'], ['Lektionen', '#lernen/B1'], ['Probeprüfung DTZ', '#simulation/dtz'], ['Probeprüfung telc B1', '#simulation/telc-b1'], ['Probeprüfung DTB B1', '#simulation/dtb-b1']] },
  { id: 'b2', label: 'B2 Beruf', url: '#kurs/B2', h: 'B2 · Beruf und Prüfung', p: 'Deutsch für den Job und die B2-Prüfung: DTB B2 (Beruf) oder telc B2 (allgemein) – mit Arbeitsblättern für beide Formate.', links: [['Alle B2-Materialien', '#niveau/B2'], ['Kurs B2 starten', '#kurs/B2'], ['B2 in 30 Tagen', '#b2-30-tage'], ['B2-Wörter (Karteikarten)', '#b2-woerter'], ['Sprachbausteine üben', '#sprachbausteine'], ['Sprechen telc B2', '#telc-b2-sprechen/1'], ['DTB B2 (Beruf): Vorbereitung', '#vorbereitung/dtb-b2'], ['telc B2 (allgemein): Vorbereitung', '#vorbereitung/telc-b2'], ['Probeprüfung DTB B2', '#simulation/dtb-b2'], ['Probeprüfung telc B2', '#simulation/telc-b2']] },
  { id: 'videos', label: 'Videos', url: '#videos/alle', h: 'Erklärvideos', p: 'Grammatik und Prüfungstipps als Video.', links: [['Alle Videos', '#videos/alle']], ext: ['YouTube-Kanal', 'https://www.youtube.com/@deutsch-mit-Dennis'] },
];
function laptopView() {
  const v = el(`<div class="v-laptop"><div class="lt-bezel"><div class="lt-screen">
    <div class="lt-chrome"><i></i><i></i><i></i><span class="lt-url">deutsch-mit-dennis.de/</span></div>
    <div class="lt-app"><nav class="lt-side" aria-label="Niveaus">${LAPTOP_TABS.map(t => `<button type="button" data-t="${t.id}">${esc(t.label)}</button>`).join('')}</nav><section class="lt-main" aria-live="polite"></section></div>
  </div></div><div class="lt-base"></div></div>`);
  const main = v.querySelector('.lt-main'), url = v.querySelector('.lt-url');
  const show = id => {
    const t = LAPTOP_TABS.find(x => x.id === id);
    v.querySelectorAll('.lt-side button').forEach(b => b.setAttribute('aria-current', String(b.dataset.t === id)));
    url.textContent = 'deutsch-mit-dennis.de/' + t.url;
    main.innerHTML = `<h2>${esc(t.h)}</h2><p>${esc(t.p)}</p><div class="lt-cards">${t.links.map(([n, h]) => `<a href="${L(h)}">${esc(n)}<span>→</span></a>`).join('')}${t.ext ? `<a href="${t.ext[1]}" target="_blank" rel="noopener">${esc(t.ext[0])}<span>↗</span></a>` : ''}</div>`;
    main.classList.remove('in'); void main.offsetWidth; main.classList.add('in');
  };
  v.querySelector('.lt-side').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.t); });
  show('start'); return { node: v };
}

// ---------- Headphones: music player ----------
const TRACKS = [
  ['Hören – alle Übungen', 'Dialoge aus dem Alltag mit Aufgaben', '#hoeren'],
  ['DTZ-Hörtraining', 'Hören im Stil des Deutsch-Tests für Zuwanderer', '#hoeren/dtz-1'],
  ['B2-Hörtraining', 'Gespräche aus dem Berufsleben', '#hoeren/b2-1'],
  ['Lieder-Playlist', 'Deutsch mit Liedern bis C1', '#lieder/playlist'],
];
function playerView() {
  const v = el(`<div class="v-player"><div class="pl-now"><div class="pl-cover"><img src="../assets/3d/kopfhoerer.webp" alt=""></div>
    <div class="pl-eq" aria-hidden="true">${'<i></i>'.repeat(14)}</div><h2 class="pl-title"></h2><p class="pl-sub"></p>
    <div class="pl-ctrl"><button type="button" class="pl-prev" aria-label="Vorheriger">⏮</button><a class="pl-play" aria-label="Öffnen">▶</a><button type="button" class="pl-next" aria-label="Nächster">⏭</button></div></div>
    <ol class="pl-list">${TRACKS.map((t, i) => `<li><button type="button" data-i="${i}"><b>${esc(t[0])}</b><span>${esc(t[1])}</span></button></li>`).join('')}</ol></div>`);
  let cur = 0;
  const show = i => { cur = (i + TRACKS.length) % TRACKS.length; const t = TRACKS[cur];
    v.querySelector('.pl-title').textContent = t[0]; v.querySelector('.pl-sub').textContent = t[1]; v.querySelector('.pl-play').href = L(t[2]);
    v.querySelectorAll('.pl-list button').forEach((b, j) => b.setAttribute('aria-current', String(j === cur))); };
  v.querySelector('.pl-list').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
  v.querySelector('.pl-prev').onclick = () => show(cur - 1); v.querySelector('.pl-next').onclick = () => show(cur + 1);
  show(0); return { node: v };
}

// ---------- Books: shelf ----------
const BOOKS = [
  ['Lesen', 'Alle Lesetexte mit Aufgaben', '#lesen', '#2341B5'],
  ['Lesen im Alltag', 'Texte aus dem Alltag', '#lesen/alltag', '#1D7A45'],
  ['Lesen im Beruf', 'Texte aus der Arbeitswelt', '#lesen/beruf', '#E8A800'],
  ['Leben in Deutschland', 'Fragen zum Lesen und Üben', '#lid', '#C2362B'],
  ['Shop', 'PDF-Dateien und gedruckte Bücher', '#lernpakete', '#7A4FD8'],
  ['Mikula lernt Deutsch', 'Die Geschichte von Mikula', '#mikula', '#2B9A78'],
];
function shelfView() {
  const v = el(`<div class="v-shelf"><div class="sh-board">${BOOKS.map((b, i) => `<button type="button" class="sh-book" data-i="${i}" style="--c:${b[3]};--h:${78 + (i % 3) * 8}%"><span>${esc(b[0])}</span></button>`).join('')}<div class="sh-plant" aria-hidden="true"></div></div>
    <div class="sh-open" aria-live="polite"><p class="sh-hint">Zieh ein Buch aus dem Regal ↑</p></div></div>`);
  v.querySelector('.sh-board').addEventListener('click', e => { const b = e.target.closest('.sh-book'); if (!b) return; const k = BOOKS[+b.dataset.i];
    v.querySelectorAll('.sh-book').forEach(x => x.classList.toggle('out', x === b));
    v.querySelector('.sh-open').innerHTML = `<div class="sh-card" style="--c:${k[3]}"><h2>${esc(k[0])}</h2><p>${esc(k[1])}</p><a class="btn" href="${L(k[2])}">Aufschlagen →</a></div>`; });
  return { node: v };
}

// ---------- Microphone: studio ----------
const TAKES = [
  ['Sprechen üben', 'Antwort einsprechen – die Mitschrift zeigt, was verstanden wurde.', '#ueben/sprechen'],
  ['Bild beschreiben (DTZ)', 'Ein Bild beschreiben wie in der Prüfung.', '#bild'],
  ['Prüfungstraining', 'Sprechen-Teile der Prüfungen trainieren.', '#pruefung'],
];
function studioView() {
  const v = el(`<div class="v-studio"><div class="st-wave" aria-hidden="true">${'<i></i>'.repeat(32)}</div>
    <button type="button" class="st-rec" aria-pressed="false"><span>REC</span></button><p class="st-say">Tippe auf REC und sag: „Ich heiße …"</p>
    <div class="st-takes">${TAKES.map((t, i) => `<a href="${L(t[2])}" class="st-take"><b>Take ${i + 1}: ${esc(t[0])}</b><span>${esc(t[1])}</span></a>`).join('')}</div></div>`);
  const rec = v.querySelector('.st-rec');
  rec.onclick = () => { const on = rec.getAttribute('aria-pressed') !== 'true'; rec.setAttribute('aria-pressed', String(on)); v.classList.toggle('live', on);
    v.querySelector('.st-say').textContent = on ? 'Super! Übe jetzt richtig – wähle einen Take ↓' : 'Tippe auf REC und sag: „Ich heiße …"'; };
  return { node: v };
}

// ---------- Gamepad: arcade menu ----------
const GAMES = [
  ['DER, DIE, DAS – WISCH!', '#spiele/artikel'], ['VERB-RENNEN', '#spiele/verben'], ['WORT-MEMORY', '#spiele/memory'], ['WO ODER WOHIN?', '#spiele/wowohin'],
  ['ZAHLEN-OHR', '#spiele/zahlen'], ['LINO – JUMP’N’RUN', '#spiele/lino'], ['MIKULA SUCHT DEN WEG', '#spiele/mikula'], ['ENDUNGS-BLITZ', '#spiele/endungen'], ['SATZ-BAUMEISTER', '#spiele/satzbau'], ['UHRZEIT-OHR', '#spiele/uhrzeit'], ['DTZ-PLANUNGSDUELL', '#spiele/planen'], ['B2-TAGESMIX', '#spiele/tagesmix'], ['BERUF-SPIELE B1–B2', '#spiele/b2'], ['TAGES-CHALLENGE', '#challenge'], ['KAHOOT-QUIZ', '#kahoot'], ['ALLE SPIELE', '#spiele'],
];
function arcadeView() {
  const v = el(`<div class="v-arcade"><div class="ar-crt"><p class="ar-blink">PRESS START</p><h2>LERNSPIELE</h2><ul class="ar-menu" role="listbox">${GAMES.map((g, i) => `<li role="option" data-i="${i}">${esc(g[0])}</li>`).join('')}</ul><p class="ar-help">▲▼ WÄHLEN · A STARTEN</p></div>
    <div class="ar-pad"><div class="ar-dpad"><button type="button" data-k="up" aria-label="hoch">▲</button><button type="button" data-k="down" aria-label="runter">▼</button></div><button type="button" class="ar-a" data-k="a">A</button></div></div>`);
  let cur = 0; const items = [...v.querySelectorAll('.ar-menu li')];
  const show = i => { cur = (i + GAMES.length) % GAMES.length; items.forEach((li, j) => li.setAttribute('aria-selected', String(j === cur))); items[cur].scrollIntoView({ block: 'nearest' }); };
  const go = () => { const h = GAMES[cur][1]; if (window.dmOpenRoute) window.dmOpenRoute(h.slice(1)); else location.href = L(h); };
  v.querySelector('.ar-menu').addEventListener('click', e => { const li = e.target.closest('li'); if (!li) return; if (+li.dataset.i === cur) go(); else show(+li.dataset.i); });
  v.querySelector('.ar-pad').addEventListener('click', e => { const k = e.target.closest('button')?.dataset.k; if (k === 'up') show(cur - 1); if (k === 'down') show(cur + 1); if (k === 'a') go(); });
  const key = e => { if (e.key === 'ArrowUp') { e.preventDefault(); show(cur - 1); } if (e.key === 'ArrowDown') { e.preventDefault(); show(cur + 1); } if (e.key === 'Enter') go(); };
  addEventListener('keydown', key); show(0);
  return { node: v, dispose: () => removeEventListener('keydown', key) };
}

// ---------- Exam sheet ----------
const EXAMS = [
  ['DTZ', 'Deutsch-Test für Zuwanderer (A2–B1)', '#simulation/dtz'], ['telc B1', 'Probeprüfung telc Deutsch B1', '#simulation/telc-b1'],
  ['telc B2', 'Probeprüfung telc Deutsch B2', '#simulation/telc-b2'], ['DTB B1', 'Deutsch-Test für den Beruf B1', '#simulation/dtb-b1'],
  ['DTB B2', 'Deutsch-Test für den Beruf B2', '#simulation/dtb-b2'], ['Leben in Deutschland', 'Test mit 33 Fragen', '#simulation/lid'],
  ['Prüfungstraining', 'Alle Prüfungsteile einzeln üben', '#pruefung'], ['Prüfungsinfos & Quellen', 'Ablauf und offizielle Infos', '#quellen'],
];
function examView() {
  const v = el(`<div class="v-exam"><div class="ex-clip" aria-hidden="true"></div><div class="ex-sheet"><p class="ex-name">Name: <span>du</span></p><h2>Probeprüfung – kreuze an:</h2>
    <ul class="ex-list">${EXAMS.map((x, i) => `<li><button type="button" data-i="${i}"><i class="ex-box"></i><b>${esc(x[0])}</b><span>${esc(x[1])}</span></button></li>`).join('')}</ul>
    <div class="ex-go" aria-live="polite"></div><p class="ex-foot">Im Stil der Prüfung · kein Angebot von telc, g.a.s.t. oder BAMF · <a href="${L('#vorbereitung')}">Vorbereitung telc &amp; DTB</a></p></div></div>`);
  v.querySelector('.ex-list').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const x = EXAMS[+b.dataset.i];
    v.querySelectorAll('.ex-list button').forEach(o => o.classList.toggle('on', o === b));
    v.querySelector('.ex-go').innerHTML = `<a class="btn" href="${L(x[2])}">${esc(x[0])} starten →</a><span class="ex-stamp">Viel Erfolg!</span>`; });
  return { node: v };
}

// ---------- Globe: Leben in Deutschland ----------
function globeView() {
  const v = el(`<div class="v-globe"><div class="gl-ball" aria-hidden="true"><div class="gl-map"></div><span class="gl-pin"></span></div>
    <div class="gl-panel"><p class="kicker">Leben in Deutschland</p><h2>Wohin geht die Reise?</h2>
    <div class="gl-routes"><a href="${L('#lid')}"><b>Fragen üben</b><span>Alle Fragen nach Themen</span></a><a href="${L('#simulation/lid')}"><b>Test simulieren</b><span>33 Fragen wie im echten Test</span></a><a href="${L('#spiele/lid')}"><b>LiD-Lernspiele</b><span>Spielerisch wiederholen</span></a><a href="${L('#orientierungskurs')}"><b>Orientierungskurs</b><span>Deutschland verstehen</span></a></div>
    <p class="gl-note">Unabhängiges Lernangebot – nicht vom BAMF.</p></div></div>`);
  return { node: v };
}

// ---------- Radio: songs ----------
const STATIONS = [['Deutsch mit Liedern', '#lieder', 88.5], ['Lieder-Playlist', '#lieder/playlist', 94.2], ['Musik zum Lernen', '#musik', 98.0], ['Erklärvideos', '#videos/alle', 101.7], ['YouTube-Kanal', 'https://www.youtube.com/@deutsch-mit-Dennis', 106.3]];
function radioView() {
  const v = el(`<div class="v-radio"><div class="rd-body"><div class="rd-speaker" aria-hidden="true"></div><div class="rd-panel">
    <div class="rd-scale"><span>88</span><span>94</span><span>100</span><span>106</span><i class="rd-needle"></i></div>
    <p class="rd-name" aria-live="polite"></p><label class="rd-tune">Sender suchen<input type="range" min="0" max="${STATIONS.length - 1}" step="1" value="0"></label>
    <a class="btn rd-on" href="#">Einschalten ♪</a></div></div><div class="rd-notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></div></div>`);
  const range = v.querySelector('input'), show = i => { const s = STATIONS[i]; v.querySelector('.rd-name').textContent = `${s[2].toFixed(1)} MHz · ${s[0]}`;
    v.querySelector('.rd-needle').style.left = `${8 + (s[2] - 88) / 18.5 * 84}%`; const a = v.querySelector('.rd-on'); a.href = s[1].startsWith('http') ? s[1] : L(s[1]); a.target = s[1].startsWith('http') ? '_blank' : ''; };
  range.oninput = () => show(+range.value); show(0); return { node: v };
}

// ---------- Notebook: the 3D Heft from idea 1 ----------
const SPREADS = [
  { t: 'Schlag das Heft auf', links: [] },
  { t: 'Seite 1 · Lektionen', links: [['Lektionen', '#lernen'], ['Mein Lernweg', '#lernweg'], ['Über mich', '#ueber-mich']] },
  { t: 'Seite 2–3 · Hören, Lesen, Sprechen, Schreiben', links: [['Hören', '#hoeren'], ['Lesen', '#lesen'], ['Sprechen', '#ueben/sprechen'], ['Schreiben', '#ueben/schreiben']] },
  { t: 'Seite 4–5 · Spiele & Lieder', links: [['Lernspiele', '#spiele'], ['Neu: Endungs-Blitz', '#spiele/endungen'], ['Neu: Satz-Baumeister', '#spiele/satzbau'], ['der · die · das', '#spiele/artikel'], ['Verben', '#spiele/verben'], ['Zahlen', '#spiele/zahlen'], ['Lino', '#spiele/lino'], ['Lieder', '#lieder']] },
  { t: 'Seite 6–7 · Prüfung & LiD', links: [['Probeprüfungen', '#simulation'], ['DTZ', '#simulation/dtz'], ['telc B1', '#simulation/telc-b1'], ['DTB B1', '#simulation/dtb-b1'], ['Leben in Deutschland', '#lid'], ['LiD-Test', '#simulation/lid'], ['Materialien', '#material'], ['Lernpakete', '#lernpakete']] },
];
function heftView(ctx = {}) {
  const v = el(`<div class="v-heft"><div class="hf-host"></div>
    <div class="hf-spots" aria-label="Themen im Heft"></div>
    <button type="button" class="hf-corner hf-corner-prev" aria-label="Zurückblättern" title="Zurückblättern" hidden><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M18 3.5H8.5L4 8v12.5h14z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 3.5V8H4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14.5 14h-7m3-3l-3 3 3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button type="button" class="hf-corner hf-corner-next" aria-label="Weiterblättern" title="Weiterblättern" hidden><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M6 3.5h9.5L20 8v12.5H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M15.5 3.5V8H20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.5 14h7m-3-3l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button type="button" class="hf-snd" aria-pressed="false"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="snd-w" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="snd-x" d="M16.5 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="hf-snd-t"></span></button>
    <div class="hf-bar"><button type="button" class="hf-prev" aria-label="Zurückblättern">←</button>
    <div class="hf-mid"><b class="hf-t" aria-live="polite"></b><small class="hf-hint">Tippe auf ein Thema im Heft – oder blättere weiter.</small><div class="hf-links"></div></div><button type="button" class="hf-next" aria-label="Weiterblättern">→</button></div></div>`);
  let ctl = null, x0 = null, shownKey = '', openedAt = 0, hinted = false; // hinted: the sound switch pulses once when a page turns while the sound is off
  const spotsBox = v.querySelector('.hf-spots'), cNext = v.querySelector('.hf-corner-next'), cPrev = v.querySelector('.hf-corner-prev');
  const paint = n => { const s = SPREADS[n]; v.querySelector('.hf-t').textContent = s.t;
    v.querySelector('.hf-links').innerHTML = s.links.map(([a, h]) => `<a href="${L(h)}">${esc(a)}</a>`).join('');
    v.querySelector('.hf-prev').disabled = n === 0; v.querySelector('.hf-next').disabled = n === SPREADS.length - 1; };
  const step = d => ctl && ctl.goTo(ctl.stage + d);
  const openRoute = r => { if (r && window.dmOpenRoute) { window.dmOpenRoute(r, { stay: true }); try { localStorage.setItem('dmd.3d.heftHint', '1'); } catch {} v.querySelector('.hf-hint').hidden = true; } };
  try { if (localStorage.getItem('dmd.3d.heftHint')) v.querySelector('.hf-hint').hidden = true; } catch {}
  v.querySelector('.hf-prev').onclick = () => step(-1); v.querySelector('.hf-next').onclick = () => step(1);
  cNext.onclick = () => step(1); cPrev.onclick = () => step(-1);
  // sound switch inside the notebook (the header button is hidden while a window is open)
  const snd = v.querySelector('.hf-snd'), sndShow = () => { snd.setAttribute('aria-pressed', String(sound.on)); snd.title = sound.on ? 'Ton ausschalten' : 'Ton einschalten'; snd.querySelector('.hf-snd-t').textContent = sound.on ? 'Ton an' : 'Ton aus'; };
  snd.onclick = () => { sound.set(!sound.on); sndShow(); sound.play('page'); }; sndShow();
  // clickable areas: real links laid over the pages (projected from the 3D page every frame)
  let R = { left: 0, top: 0 }; // the notebook area: positions are given relative to it (the window sits below the title bar and may be transformed)
  const place = (n, r) => { n.style.left = (r.x - R.left) + 'px'; n.style.top = (r.y - R.top) + 'px'; n.style.width = r.w + 'px'; n.style.height = r.h + 'px'; };
  const syncOverlay = () => {
    const inView = v.closest('.view') && v.closest('.view').classList.contains('in') && performance.now() - openedAt > 900;
    const lay = ctl && inView ? ctl.layout() : null; R = v.getBoundingClientRect();
    if (!lay || !lay.settled) { if (shownKey) { spotsBox.textContent = ''; shownKey = ''; } cNext.hidden = cPrev.hidden = true; return; }
    const spots = lay.spots.filter(sp => sp.h >= 18 && sp.w >= 30); // rows too small for a finger are left out here: the same targets are big buttons in the bar below
    const key = lay.stage + ':' + spots.length;
    if (key !== shownKey) { // new spread: build the links once, then only move them
      shownKey = key; spotsBox.textContent = '';
      spots.forEach(sp => { const a = document.createElement('a'); a.className = 'hf-spot'; a.href = '#' + sp.route; // plain hash link: the global handler for site links must not open it a second time a.setAttribute('aria-label', sp.label); a.title = sp.label;
        a.innerHTML = `<span>${esc(sp.label)}</span>`; a.dataset.route = sp.route; a.addEventListener('click', e => { e.preventDefault(); openRoute(sp.route); }); spotsBox.append(a); });
      spotsBox.classList.remove('pulse'); void spotsBox.offsetWidth; spotsBox.classList.add('pulse');
    }
    [...spotsBox.children].forEach((a, i) => { const sp = spots[i]; if (sp) place(a, sp); });
    const put = (b, q) => { b.hidden = !q; if (q) { const h = q.s / 2; b.style.width = b.style.height = q.s + 'px'; b.style.margin = -h + 'px 0 0 ' + -h + 'px'; b.style.left = (Math.min(innerWidth - h - 4, Math.max(h + 4, q.x)) - R.left) + 'px'; b.style.top = (Math.min(innerHeight - h - 4, Math.max(h + 4, q.y)) - R.top) + 'px'; } };
    put(cNext, lay.next); put(cPrev, lay.prev);
  };
  const host = v.querySelector('.hf-host');
  host.addEventListener('pointerdown', e => { x0 = e.clientX; });
  host.addEventListener('pointerup', e => { // swipe = turn; tap on paper outside the links = turn towards that side (like a book)
    if (x0 == null) return; const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { step(dx < 0 ? 1 : -1); return; }
    if (!ctl) return;
    step(ctl.stage === 0 || e.clientX >= innerWidth / 2 ? 1 : -1);
  });
  const key = e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
  addEventListener('keydown', key); paint(0);
  return {
    node: v,
    async onOpen() { openedAt = performance.now(); ctl = await openHeft(host, { maxStage: SPREADS.length - 1, onStage: paint, renderer: ctx.renderer, onSound: n => { if (n === 'page' && !sound.on && !hinted) { hinted = true; snd.classList.add('hint'); setTimeout(() => snd.classList.remove('hint'), 3000); } sound.play(n); } }); window.dmHeft = ctl; setTimeout(() => ctl && ctl.stage === 0 && ctl.goTo(1), 700); },
    tick() { if (!ctl) return; ctl.tick(); syncOverlay(); },
    dispose() { removeEventListener('keydown', key); ctl && ctl.dispose(); ctl = null; },
  };
}

// ---------- Sticky note: daily challenge ----------
function noteView() {
  let s = {}; try { s = JSON.parse(localStorage.getItem('dm-challenge') || '{}') || {}; } catch {}
  const f = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const now = new Date(), y = new Date(now); y.setDate(now.getDate() - 1);
  const streak = (s.last === f(now) || s.last === f(y)) ? s.streak || 0 : 0, done = s.last === f(now);
  const v = el(`<div class="v-note"><div class="nt-paper"><p class="nt-k">Tages-Challenge</p>
    <b class="nt-big">${streak ? `${streak} ${streak === 1 ? 'Tag' : 'Tage'} in Folge` : 'Starte deine Serie!'}</b>
    <p class="nt-t">10 Aufgaben · etwa 3 Minuten · jeden Tag neu</p>${done ? '<p class="nt-done">✓ Heute geschafft – bis morgen!</p>' : ''}
    <a class="btn" href="${L('#challenge')}">${done ? 'Nochmal üben' : '▶ Challenge starten'}</a></div></div>`);
  return { node: v };
}

// ---------- Mug: break ----------
function mugView() {
  const v = el(`<div class="v-mug"><div class="mg-cup" aria-hidden="true"><i class="mg-steam"></i><i class="mg-steam"></i><i class="mg-steam"></i><span>Pause</span></div>
    <div class="mg-cards"><a href="${L('#witz')}"><b>Witz des Tages</b><span>Lachen und Deutsch lernen</span></a><a href="${L('#challenge')}"><b>Tages-Challenge</b><span>10 Aufgaben, jeden Tag neu</span></a><a href="${L('#pinnwand')}"><b>Deine Meinung</b><span>Schreib Dennis, was du dir wünschst</span></a></div></div>`);
  return { node: v };
}

// ---------- Book stand: own books (Amazon) + PDF learning packages (Digistore24) ----------
const AMAZON_TAG = 'deutschmitden-21';
const amazon = u => u.includes('tag=') ? u : u + (u.includes('?') ? '&' : '?') + 'tag=' + AMAZON_TAG;
function shopView() {
  const DM = window.DM || {}, packs = DM.packages || [];
  let visited = []; try { visited = Object.keys((JSON.parse(localStorage.getItem('dmd.v1') || '{}') || {}).visited || {}); } catch {}
  const rec = visited.some(r => /dtz|bild/.test(r)) ? 'DTZ' : visited.some(r => /dtb/.test(r)) ? 'DTB' : '';
  const isRec = b => rec && String(b.target || '').includes(rec);
  const books = (DM.books || []).filter(b => b.amazon).sort((a, b) => isRec(b) - isRec(a));
  const img = p => '../' + String(p || '').split('?')[0];
  const v = el(`<div class="v-shop">
    <section><h2>Gedruckte Bücher – mit der Post, bei Amazon</h2><p class="sp-note sp-ad">Anzeige · Die Amazon-Knöpfe sind Werbelinks.</p><div class="sp-books">${books.map(b => `<article class="sp-book">
      <div class="sp-cover">${isRec(b) ? '<span class="sp-rec">★ Empfohlen für dich</span>' : ''}<img src="${img(b.img)}" alt="Cover: ${esc(b.title)}" loading="lazy"></div>
      <span class="sp-fit">Passt zu: ${esc(b.target || 'Alltag')}${b.level ? ' · ' + esc(b.level) : ''}</span>
      <h3>${esc(b.title)}</h3><p>${esc(b.level || '')}${b.pages ? ` · ${b.pages} Seiten` : ''}${b.price ? ` · <b>${esc(b.price)}</b>` : ''}</p>
      <div class="sp-btns"><a class="btn" href="${amazon(b.amazon)}" target="_blank" rel="sponsored nofollow noopener">Buch bei Amazon kaufen*</a><a class="sp-more" href="${L('#lernpakete/buecher')}">Mehr erfahren</a></div></article>`).join('')}</div>
      <p class="sp-note">* Werbelink: Als Amazon-Partner verdiene ich an qualifizierten Verkäufen.</p></section>
    <section><h2>PDF-Dateien – per E-Mail, bei Digistore24</h2><div class="sp-packs">${packs.map(p => `<a class="sp-pack" href="${L('#lernpakete')}"><img src="${img(p.img)}" alt="" loading="lazy">
      <span><b>${esc(p.title || '')}</b><small>${esc(p.level || '')}${p.pages ? ` · ${p.pages} Seiten` : ''}${p.price ? ` · ${esc(p.price)}` : ''}</small></span></a>`).join('')}</div></section></div>`);
  return { node: v };
}

// build the notebook while the visitor is still on the desk, so the first opening is instant (kept in heft-buch's cache)
export async function prewarmHeft(renderer) {
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:0;top:0;width:10px;height:10px;visibility:hidden;pointer-events:none';
  document.body.append(host);
  try { const c = await openHeft(host, { maxStage: 4, renderer }); c && c.dispose(); } catch {} finally { host.remove(); }
}

export const VIEWS = { zettel: noteView, shop: shopView, tasse: mugView, laptop: laptopView, kopfhoerer: playerView, buecher: shelfView, mikrofon: studioView, gamepad: arcadeView, pruefung: examView, globus: globeView, radio: radioView, heft: heftView };
