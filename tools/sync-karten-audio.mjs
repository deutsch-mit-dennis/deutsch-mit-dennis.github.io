// Audio for "Wörter wischen" (spiele/karteikarten.js): lists the texts that still have no recording and - only with
// --write - adds them to tools/tts/manifest.json. Keys = fnv(text), exactly what the game plays:
//   recording 1 (front, autoplay): noun/verb/adjective = the word as shown ("die Familie"), fixed phrase = part before the gap
//   recording 2 (back, 🔊):        "<word>. <say || sentence>" (same format as b2-woerter.js)
// A text counts as covered when a recording exists for it or for the fallback the game also accepts (q / old sentence).
//
// IMPORTANT (concept "Wörter wischen", section 5): every run costs ElevenLabs credits. Before --write:
//   1. the reviewer checks the text list (default output: qa-out/karten-audio-<paket>.txt),
//   2. check the real balance and what "KI mit Dennis" still needs this month, 3. Dennis gives the cost OK.
// Entries written to the manifest are voiced by the next run of audio.yml - push them only right before the approved run,
// started with TTS_ORDER=elevenlabs (the default order in generate.py starts with Gemini). Voice: f2 = Louisa.
//
// Usage:  node tools/sync-karten-audio.mjs [--paket 1|2a|2b|2c] [--level a1,b1] [--write] [--max-chars 9500]
//   --paket 1  = recording 1 for A1–B2 (words only)       (default)
//   --paket 2a = recording 2 (sentences) for A1 + B1
//   --paket 2c = recording 2 for B2
//   --paket 2b = recording 2 for A2 (+ C1 both recordings, once spiele/karten/c1.json exists)
//   --max-chars: hard cap per run (abort when the list is longer; split the run instead)
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const WRITE = process.argv.includes('--write'), PAKET = arg('paket', '1'), MAX = Number(arg('max-chars', 15000));
const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const fnv = s => { let h = 0x811c9dc5; for (const b of Buffer.from(norm(s), 'utf8')) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return 't' + h.toString(16).padStart(8, '0'); };
const plain = (s, hide) => norm(String(s ?? '').replace(/<v>.*?<\/v>/g, m => hide ? '' : m).replace(/<\/?[a-z]+>/g, ''));
// Spoken form - keep identical to spoken() in spiele/karteikarten.js (the game looks the recording up by fnv(spoken text)):
// drop grammar hints "(aus + Dat.)" / "(WG)" and "…"; "der Kollege / die Kollegin" -> "der Kollege, die Kollegin";
// other alternatives ("in Frage / infrage stellen") -> the first one.
const spoken = s => { const t = String(s ?? '').replace(/\s*\([^)]*\)/g, '').replace(/…/g, ' ').replace(/\s+/g, ' ').trim(); const p = t.split(/\s*\/\s*/); return (p.every(x => /^(der|die|das) /.test(x)) ? p.join(', ') : p[0]).trim(); };
// A fallback recording only counts when its text is already clean (an old "kommen (aus + Dat.)" recording is re-voiced).
const clean = t => t === spoken(t);
const front = c => spoken(c.k === 'F' ? plain(c.w, true) : plain(c.w));
const backT = c => `${spoken(plain(c.w))}. ${c.say || c.b}`;

const PLAN = { '1': { levels: ['a1', 'a2', 'b1', 'b2'], rec: [1] }, '2a': { levels: ['a1', 'b1'], rec: [2] }, '2b': { levels: ['a2', 'c1'], rec: [2], c1both: true }, '2c': { levels: ['b2'], rec: [2] } };
const plan = PLAN[PAKET]; if (!plan) throw new Error('unknown --paket ' + PAKET);
const levels = (arg('level') ? arg('level').split(',') : plan.levels).filter(l => existsSync(new URL(`spiele/karten/${l}.json`, root)));
const have = new Set(Object.keys(JSON.parse(await readFile(new URL('audio/tts/v.json', root), 'utf8'))));
const man = JSON.parse(await readFile(new URL('tools/tts/manifest.json', root), 'utf8'));
const inMan = new Set(man.entries.map(e => e.key));
const todo = [], seen = new Set(); let covered = 0, total = 0;
for (const lv of levels) {
  const { cards } = JSON.parse(await readFile(new URL(`spiele/karten/${lv}.json`, root), 'utf8'));
  for (const c of cards) {
    const recs = lv === 'c1' && plan.c1both ? [1, 2] : plan.rec;
    for (const r of recs) {
      const text = r === 1 ? front(c) : backT(c);
      const alt = (r === 1 ? [c.q || '', plain(c.w)] : [`${plain(c.w)}. ${c.b}`]).filter(t => r === 1 ? clean(t) : clean(plain(c.w)));
      total++;
      if ([text, ...alt].filter(Boolean).some(t => have.has(fnv(t)))) { covered++; continue; }
      const key = fnv(text); if (seen.has(key)) continue; seen.add(key);
      todo.push({ lv, r, key, text, queued: inMan.has(key) });
    }
  }
}
const chars = todo.reduce((n, t) => n + t.text.length, 0);
console.log(`Paket ${PAKET}, Niveaus ${levels.join(', ')}: ${total} Aufnahmen nötig, ${covered} schon vorhanden, ${todo.length} fehlen (${chars} Zeichen).`);
console.log(`Schätzung ElevenLabs: multilingual_v2 ≈ ${chars} Credits, flash_v2_5 ≈ ${Math.ceil(chars / 2)} Credits. Stimme f2 (Louisa).`);
await mkdir(new URL('qa-out/', root), { recursive: true });
const list = new URL(`qa-out/karten-audio-${PAKET}.txt`, root);
await writeFile(list, todo.map(t => `${t.lv}\t${t.r}\t${t.key}\t${t.text}`).join('\n') + '\n');
console.log(`Textliste für den Gutachter: ${decodeURIComponent(list.pathname).replace(/^\/([A-Z]:)/, '$1')}`);
if (!WRITE) { console.log('Nur Liste (ohne --write): manifest.json bleibt unverändert.'); process.exit(0); }
if (chars > MAX) { console.error(`Abbruch: ${chars} Zeichen > --max-chars ${MAX}. Lauf aufteilen (--level).`); process.exit(1); }
let ord = Math.max(0, ...man.entries.map(e => e.ord || 0)), n = 0;
for (const t of todo) {
  if (t.queued) continue;
  man.entries.push({ key: t.key, prio: t.r === 1 ? 2 : 3, ord: ++ord, segments: [{ voice: 'f2', text: norm(t.text) }] }); n++;
}
await writeFile(new URL('tools/tts/manifest.json', root), JSON.stringify(man, null, 1) + '\n');
console.log(`${n} neue Einträge im Manifest (${man.entries.length} gesamt). Vertonen nur nach Kosten-OK mit TTS_ORDER=elevenlabs.`);
