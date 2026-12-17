"""Voice the sentences of ONE game locally with ElevenLabs (uses the key from the local .env, never prints it).
   Use when the nightly workflow should not wait or its ElevenLabs month budget is used up.
   Usage (repo root):  py -X utf8 tools/tts/voice_local.py mikula        -> voices spiele/tts-mikula.json
                       py -X utf8 tools/tts/voice_local.py grammatik:a1-trennbare-verben,a2-trennbare-verben
                       py -X utf8 tools/tts/voice_local.py sim:dtb-b2-5   -> listening texts and speaking prompts of one model test
                       py -X utf8 tools/tts/voice_local.py keys:qa-out/list.json -> entries whose keys are listed
                       add --replace to re-voice gemini/google takes of those entries with ElevenLabs
                       py -X utf8 tools/tts/voice_local.py mikula --dry  -> only counts characters (no cost)
   Writes audio/tts/<key>.mp3 and updates audio/tts/index.json + usage.json. Needs ffmpeg."""
import glob, json, os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
# ffmpeg from winget is often not on PATH in Git Bash / PowerShell sessions
for d in glob.glob(os.path.expandvars(r'%LOCALAPPDATA%\Microsoft\WinGet\Packages\*FFmpeg*\*\bin')):
    os.environ['PATH'] = d + os.pathsep + os.environ['PATH']
envf = os.path.join(ROOT, '.env')
if os.path.exists(envf):
    for line in open(envf, encoding='utf-8'):
        if line.startswith('ELEVENLABS_API_KEY='): os.environ['ELEVENLABS_API_KEY'] = line.split('=', 1)[1].strip().strip('"')
if not os.environ.get('ELEVENLABS_API_KEY'): sys.exit('ELEVENLABS_API_KEY fehlt in .env')
import generate as g

name = sys.argv[1] if len(sys.argv) > 1 else 'mikula'; dry = '--dry' in sys.argv
def fnv(s):
    import re; h = 0x811c9dc5
    for b in re.sub(r'\s+', ' ', s).strip().encode('utf-8'): h ^= b; h = (h * 0x01000193) & 0xffffffff
    return 't%08x' % h
if name.startswith('grammatik:'):  # grammar topics, see tools/sync-grammatik-audio.mjs
    import subprocess
    out = subprocess.run(['node', os.path.join(ROOT, 'tools', 'sync-grammatik-audio.mjs'), '--list', *name[10:].split(',')], capture_output=True, check=True).stdout
    keys = {it['key'] for it in json.loads(out.decode('utf-8'))}
elif name.startswith('sim:'):  # one model test, see tools/sim/sync-sim-audio.mjs (run that first)
    import subprocess
    js = "global.window={};require('./sim/%s.js');const o=[];Object.values(window.SIM)[0].sections.forEach(s=>s.parts.forEach(p=>{(p.audio||[]).forEach(a=>o.push(a.lines.map(l=>l.t).join(' ')));(p.prompts||[]).forEach(t=>o.push(t))}));process.stdout.write(JSON.stringify(o))" % name[4:]
    out = subprocess.run(['node', '-e', js], capture_output=True, check=True, cwd=ROOT).stdout
    keys = {fnv(t) for t in json.loads(out.decode('utf-8'))}
elif name.startswith('keys:'):  # JSON list of {key, text} (e.g. dictation sentences with fixed keys)
    keys = {it['key'] for it in json.load(open(os.path.join(ROOT, name[5:]), encoding='utf-8'))}
else:
    keys = {fnv(it['text']) for it in json.load(open(os.path.join(ROOT, 'spiele', f'tts-{name}.json'), encoding='utf-8'))}
entries = [e for e in json.load(open(g.MANIFEST, encoding='utf-8'))['entries'] if e['key'] in keys]
try: index = json.load(open(g.INDEX, encoding='utf-8'))
except Exception: index = {'files': {}}
files = {k: {**v, 'sig': v.get('sig') or v.get('v')} for k, v in index.get('files', {}).items()}
if '--replace' in sys.argv:  # replace gemini/google takes of these entries (never voicestudio/manual takes chosen by Dennis)
    for e in entries:
        if files.get(e['key'], {}).get('engine') in ('gemini', 'google', 'piper'): files.pop(e['key'], None)
todo = [e for e in entries if not (os.path.exists(os.path.join(g.OUT, e['key'] + '.mp3')) and files.get(e['key'], {}).get('sig') == g.signature(e, 'elevenlabs'))]
chars = sum(len((s.get('say') or s['text']).strip()) for e in todo for s in e['segments'])
print(f'{name}: {len(entries)} Sätze im Manifest, {len(todo)} zu vertonen, {chars} Zeichen (≈ {chars} ElevenLabs-Credits)')
if dry or not todo: sys.exit(0)
month = time.strftime('%Y-%m', time.gmtime())
try: usage = json.load(open(g.USAGE, encoding='utf-8'))
except Exception: usage = {}
used = usage.get(month, {}).get('elevenlabs', 0)
os.environ['TTS_MONTHLY_LIMIT_ELEVENLABS'] = str(used + chars + 500)   # this run only: allow exactly what this game needs
r = g.run_engine('elevenlabs', entries, files, usage, month, time.time())
json.dump(usage, open(g.USAGE, 'w', encoding='utf-8'), indent=1)
g.write_index(files)
print(f"Fertig: {r['created']} erzeugt, {r['open']} offen, Fehler: {len(r['errors'])}")
for e in r['errors'][:5]: print('  ', e)
