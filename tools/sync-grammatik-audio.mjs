// Adds the sentences of selected grammar topics (examples + every task that has a listen button, see fullSentence()
// in grammatik.js) to tools/tts/manifest.json. Keys = fnv(text), the same keys DM.speak plays, so no code change is needed.
// Run:   node tools/sync-grammatik-audio.mjs a1-trennbare-verben a2-trennbare-verben
// Then:  py -X utf8 tools/tts/voice_local.py grammatik:a1-trennbare-verben,a2-trennbare-verben [--dry]
// Push manifest and MP3s together, otherwise audio.yml voices the new entries itself.
// --list prints the sentences as JSON and writes nothing.
import { readFile, writeFile } from 'node:fs/promises';
import vm from 'node:vm';
const root = new URL('../', import.meta.url);
const args = process.argv.slice(2), list = args.includes('--list'), ids = args.filter(a => !a.startsWith('--'));
const norm = s => String(s ?? '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
const fnv = s => { let h = 0x811c9dc5; for (const b of Buffer.from(s, 'utf8')) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return 't' + h.toString(16).padStart(8, '0'); };
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(await readFile(new URL('grammatik-data.js', root), 'utf8'), ctx);
// keep in step with fullSentence() in grammatik.js
const full = it => {
  if (it.t === 'order') return it.sol;
  if (it.t === 'fix') return it.good;
  const ans = it.t === 'mc' ? it.opts[it.a] : it.a[0], q = it.q.replace(/\s*\([^)]*\)\s*$/, '');
  if (/[→:„“]/.test(q) || / – /.test(q) || /…/.test(ans) || (q.match(/___/g) || []).length !== 1) return null;
  return q.replace('___', ans);
};
// spoken text: digits as words, so no voice reads them in English
const NUM = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const say = s => s.replace(/\b(\d{1,2}) Uhr\b/g, (m, n) => (n === '1' ? 'ein' : NUM[n] || n) + ' Uhr');
const texts = new Set();
for (const id of ids) {
  const t = ctx.window.DMGrammatik.find(t => t.id === id); if (!t) throw new Error('unknown topic ' + id);
  for (const s of [...t.beispiele, ...t.items.map(full)]) if (norm(s)) texts.add(norm(s));
}
if (list) console.log(JSON.stringify([...texts].map(text => ({ key: fnv(text), text }))));
else {
  const file = new URL('tools/tts/manifest.json', root), man = JSON.parse(await readFile(file, 'utf8'));
  const have = new Set(man.entries.map(e => e.key)), voices = ['f1', 'm1', 'f2', 'm2'];
  let ord = Math.max(0, ...man.entries.map(e => e.ord || 0)), n = 0;
  for (const text of texts) {
    const key = fnv(text); if (have.has(key)) continue;
    const s = say(text); if (/\d/.test(s)) console.log('digit left in:', s);
    man.entries.push({ key, prio: 1, ord: ++ord, segments: [{ voice: voices[n % 4], text, ...(s !== text ? { say: s } : {}) }] }); have.add(key); n++;
  }
  await writeFile(file, JSON.stringify(man, null, 1) + '\n');
  console.log(`${texts.size} Sätze, ${n} neue Einträge, ${man.entries.length} gesamt`);
}
