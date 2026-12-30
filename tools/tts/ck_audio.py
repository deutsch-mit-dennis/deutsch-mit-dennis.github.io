"""Multi-voice audio for the dialogue books "Café Komma" (lesebuch/ck-*.json) -> audio/lesebuch/<id>-kNN.mp3.

Every dialogue line "Name (direction): text" is spoken by that character's voice, all other text by the narrator.
Stage directions are not spoken. Consecutive pieces of the same voice are merged.

  py -X utf8 tools/tts/ck_audio.py plan ck-b1            -> writes tools/tts/ck-plan/<id>.json (segments per chapter, no cost)
  py -X utf8 tools/tts/ck_audio.py eleven ck-a1a2[:N] ... [--budget 16000] [--dry]
        ElevenLabs (eleven_flash_v2_5, 0.5 credits per character). Key ELEVENLABS_API_KEY from .env, never printed.
        Existing MP3s are skipped; stops before a chapter that would exceed --budget (credits).
  py -X utf8 tools/tts/ck_audio.py vsjobs ck-b2 ck-c1    -> VoiceStudio job list (sentence takes) for chapters without MP3
        then overnight: WORK=<VoiceStudio-Test>/work/cafe-komma bash tools/tts/voicestudio/run_night.sh
        (its finish.py step does not apply here and only reports; join instead with:)
  py -X utf8 tools/tts/ck_audio.py vsjoin ck-b2 ck-c1    -> chapters whose takes are complete -> MP3
Needs ffmpeg.
"""
import glob, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'audio' / 'lesebuch'
PLAN = Path(__file__).resolve().parent / 'ck-plan'
for d in glob.glob(os.path.expandvars(r'%LOCALAPPDATA%\Microsoft\WinGet\Packages\*FFmpeg*\*\bin')):
    os.environ['PATH'] = d + os.pathsep + os.environ['PATH']

SAY = re.compile(r'^([^:()\[\]]{1,40}?)(?: \(([^)]{1,60})\))?: (.+)$')
# role -> voice key; unknown names fall back by title (Frau/Herr) or to 'x_m'
ROLE = {'Erzähler': 'narr', 'Sabine': 'sabine', 'Joy': 'joy', 'Ana': 'ana', 'Mariam': 'mariam', 'Henryk': 'henryk',
        'Tarek': 'tarek', 'Lev': 'lev', 'Marko': 'marko', 'Luka': 'luka', 'Frau Dr. Brandt': 'x_f'}
ELEVEN = {  # German voices of the account (see creative_list_voices); library voices marked (lib)
    'narr': 'zKHQdbB8oaQ7roNTiDTK',    # Laura – narrator (same as Holunderhof books)
    'sabine': 'NkMe1eztMQReztnhYfeX',  # Irene – friendly, middle-aged
    'joy': 'SJJe86Va82zRzg6zi2dX',     # Ela – young, warm
    'ana': '1iF3vHdwHKuVKSPDK23Z',     # Louisa
    'mariam': 'otF9rqKzRHFgfwf6serQ',  # Dana
    'henryk': 'yR6YPi6ytQSGBZ0uKFQl',  # Heribert – older man
    'tarek': 'aTTiK3YzK3dXETpuDE2h',   # Ben – young man
    'lev': 'GOQyavldnHYf6e6LW6vx',     # Markus – young man (lib)
    'marko': 'z1EhmmPwF0ENGYE8dBE6',   # Christian
    'luka': 'audVuvAPzte98bJzmu6p',    # Quirky – animated, child-like (lib)
    'x_f': 'fBs1tCpaSMsPcbMkLQlk',     # Yvonne – other women
    'x_fo': '2u6kiLUHZQyWv9FSjahn',    # Bärbel – older women
    'x_m': 'f64OyGck4gc2zk7QOs55',     # Leo – other men
}
OLD_F = {'Frau Pohl', 'Frau Hoffmeister', 'Gesine', 'Frau Esser'}
GAP_MS = 380


def clean(t):
    t = re.sub(r'\[\[([^|\]]+)\|[^\]]*\]\]', r'\1', t)
    return re.sub(r'\s+', ' ', t).strip()


def voice_of(name, cast):
    if name in ROLE:
        return ROLE[name]
    if name in OLD_F:
        return 'x_fo'
    return 'x_f' if name.startswith('Frau') or name in ('Birgit', 'Zosia') else 'x_m'


def segments(book, ch):
    cast = {c if isinstance(c, str) else c.get('name') for c in book.get('cast', [])}
    segs = [['narr', f"Kapitel {ch['n']}. {clean(ch['title'])}."]]
    for p in ch['paragraphs']:
        m = SAY.match(p)
        v, t = (voice_of(m.group(1), cast), clean(m.group(3))) if m and m.group(1) in cast else ('narr', clean(p))
        if segs[-1][0] == v:
            segs[-1][1] += ' ' + t
        else:
            segs.append([v, t])
    return segs


def load(bid):
    return json.loads((ROOT / 'lesebuch' / f'{bid}.json').read_text(encoding='utf-8'))


def key():
    for line in (ROOT / '.env').read_text(encoding='utf-8').splitlines():
        if line.startswith('ELEVENLABS_API_KEY'):
            return line.split('=', 1)[1].strip().strip('"')
    sys.exit('ELEVENLABS_API_KEY missing in .env')


def tts(k, voice, text, prev, nxt):
    body = {'text': text, 'model_id': 'eleven_flash_v2_5', 'language_code': 'de', 'apply_text_normalization': 'on',
            'previous_text': prev[-400:], 'next_text': nxt[:400],
            'voice_settings': {'stability': 0.5, 'similarity_boost': 0.8, 'style': 0.0, 'use_speaker_boost': True, 'speed': 0.95}}
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_64',
                                 data=json.dumps(body).encode(), method='POST',
                                 headers={'xi-api-key': k, 'content-type': 'application/json', 'accept': 'audio/mpeg'})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'replace')[:300]
            if e.code in (429, 500, 502, 503) and attempt < 3:
                time.sleep(5 * (attempt + 1)); continue
            sys.exit(f'HTTP {e.code}: {msg}')


def join(files, out):
    """Concatenate audio files with a short pause between speakers -> 64 kbit/s mono MP3."""
    inp, flt = [], ''
    for i, f in enumerate(files):
        inp += ['-i', str(f)]
        flt += f'[{i}:a]aresample=44100,aformat=channel_layouts=mono,apad=pad_dur={GAP_MS / 1000}[a{i}];'
    flt += ''.join(f'[a{i}]' for i in range(len(files))) + f'concat=n={len(files)}:v=0:a=1,loudnorm=I=-16:TP=-2,aresample=44100,alimiter=limit=0.7:level=false:attack=5,aresample=192000,alimiter=limit=0.7:level=false:attack=1,aresample=44100[o]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', flt, '-map', '[o]',
                    '-c:a', 'libmp3lame', '-b:a', '64k', '-ar', '44100', '-ac', '1', str(out)], check=True)


def cmd_plan(bids):
    PLAN.mkdir(exist_ok=True)
    for bid in bids:
        b = load(bid)
        plan = {'id': bid, 'chapters': [{'n': c['n'], 'segments': segments(b, c)} for c in b['chapters']]}
        (PLAN / f'{bid}.json').write_text(json.dumps(plan, ensure_ascii=False, indent=1), encoding='utf-8')
        print(bid, sum(len(s[1]) for c in plan['chapters'] for s in c['segments']), 'chars')


def cmd_eleven(targets, budget, dry):
    k = None if dry else key()
    OUT.mkdir(parents=True, exist_ok=True)
    spent = 0
    for tgt in targets:
        bid, _, only = tgt.partition(':')
        b = load(bid)
        for c in b['chapters']:
            if only and str(c['n']) != only:
                continue
            f = OUT / f"{bid}-k{c['n']:02d}.mp3"
            if f.exists():
                continue
            segs = segments(b, c)
            cost = sum(len(s[1]) for s in segs) // 2 + 1
            if budget and spent + cost > budget:
                print(f'stop before {f.name}: needs ~{cost} credits, budget left {budget - spent}'); return
            spent += cost
            if dry:
                print(f'{f.name}: {len(segs)} segments, ~{cost} credits'); continue
            with tempfile.TemporaryDirectory() as td:
                files = []
                for i, (v, t) in enumerate(segs):
                    p = Path(td) / f'{i:03d}.mp3'
                    p.write_bytes(tts(k, ELEVEN[v], t, segs[i - 1][1] if i else '', segs[i + 1][1] if i + 1 < len(segs) else ''))
                    files.append(p)
                join(files, f)
            print(f'{f.name}: {len(segs)} segments, ~{cost} credits', flush=True)
    print(f'total ~{spent} credits')


# ---------- VoiceStudio (Confucius4-TTS, local, Apache-2.0) ----------
VS = Path(r'C:/Users/denni/Documents/Claude Neues/VoiceStudio-Test')
WORK = VS / 'work' / 'cafe-komma'
REF = VS / 'referenz'
# voice key -> (reference clip, pitch shift in semitones). Narrator = Dennis' clone voice; figures = CC0/PD role voices.
VSREF = {'narr': ('dennis_ref.wav', 0), 'sabine': ('rollen/f3_evak.wav', 0), 'joy': ('rollen/f2_nelson.wav', 0),
         'ana': ('rollen/f2_nelson.wav', 2), 'mariam': ('rollen/f3_evak.wav', -2), 'henryk': ('rollen/m2_schmelz.wav', -2),
         'tarek': ('rollen/m1_thorsten.wav', 0), 'lev': ('rollen/m1_thorsten.wav', 2), 'marko': ('rollen/m2_schmelz.wav', 0),
         'luka': ('rollen/f2_nelson.wav', 5), 'x_f': ('rollen/f3_evak.wav', 2), 'x_fo': ('rollen/f3_evak.wav', -3),
         'x_m': ('rollen/m2_schmelz.wav', 2)}
# Confucius4 reads digits in English -> every number of the books written out (checked: no digit may remain)
SAYMAP = [('35-Stunden-Woche', 'Fünfunddreißig-Stunden-Woche'), ('35 Stunden', 'fünfunddreißig Stunden'),
          ('1. Mai', 'ersten Mai'), ('3. Februar', 'dritten Februar'), ('B1', 'B eins'), ('B2', 'B zwei'),
          ('1978', 'neunzehnhundertachtundsiebzig'), ('1979', 'neunzehnhundertneunundsiebzig'),
          ('1982', 'neunzehnhundertzweiundachtzig'), ('1983', 'neunzehnhundertdreiundachtzig'),
          ('1987', 'neunzehnhundertsiebenundachtzig'), ('1990', 'neunzehnhundertneunzig'),
          ('2023', 'zweitausenddreiundzwanzig'), ('2024', 'zweitausendvierundzwanzig'),
          ('620', 'sechshundertzwanzig'), ('680', 'sechshundertachtzig'), ('780', 'siebenhundertachtzig'),
          ('Station 3', 'Station drei'), ('Zimmer 12', 'Zimmer zwölf'), ('Rabenstraße 12', 'Rabenstraße zwölf')]


KAP = ['eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn']


def say(t):
    t = re.sub(r'^Kapitel (\d+)\.', lambda m: f'Kapitel {KAP[int(m.group(1)) - 1]}.', t)
    for a, b in SAYMAP:
        t = t.replace(a, b)
    t = t.replace('–', ',').replace('„', '').replace('“', '')
    if re.search(r'\d', t):
        sys.exit(f'digit left in spoken text: {t[:120]}')
    return t


def vs_chunks(text):
    sys.path.insert(0, str(Path(__file__).resolve().parent / 'voicestudio'))
    from dialogs import chunks
    return chunks(text)


def cmd_vsjobs(bids):
    """Writes WORK/jobs.json (one take per sentence group) + refs.json (pitch variants made with ffmpeg)."""
    (WORK / 'refs').mkdir(parents=True, exist_ok=True)
    refs = {}
    for v, (src, st) in VSREF.items():
        dst = WORK / 'refs' / f'{v}.wav'
        if not dst.exists():
            r = 2 ** (st / 12)
            af = f'asetrate={int(24000 * r)},aresample=24000,atempo={1 / r:.5f}' if st else 'anull'
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(REF / src), '-af', af, '-ar', '24000', '-ac', '1', str(dst)], check=True)
        refs[v] = str(dst)
    jobs = []
    for bid in bids:
        b = load(bid)
        for c in b['chapters']:
            if (OUT / f"{bid}-k{c['n']:02d}.mp3").exists():
                continue
            for si, (v, t) in enumerate(segments(b, c)):
                for ti, piece in enumerate(vs_chunks(say(t))):
                    jobs.append({'key': f"{bid}-k{c['n']:02d}-s{si:03d}-t{ti:02d}", 'voice': v, 'text': piece, 'show': piece})
    (WORK / 'jobs.json').write_text(json.dumps(jobs, ensure_ascii=False, indent=1), encoding='utf-8')
    (WORK / 'refs.json').write_text(json.dumps(refs, ensure_ascii=False, indent=1), encoding='utf-8')
    print(len(jobs), 'takes,', sum(len(j['text']) for j in jobs), 'chars ->', WORK / 'jobs.json')


def cmd_vsjoin(bids):
    """Chapters whose takes are all there -> cleaned, joined MP3 (takes 150 ms apart, speakers GAP_MS apart)."""
    sys.path.insert(0, str(Path(__file__).resolve().parent / 'voicestudio'))
    from dialogs import clean as vclean
    wav = WORK / 'wav'
    jobs = json.loads((WORK / 'jobs.json').read_text(encoding='utf-8'))
    for bid in bids:
        chaps = {}
        for j in jobs:
            if j['key'].startswith(bid + '-k'):
                chaps.setdefault(j['key'][len(bid) + 2:len(bid) + 4], []).append(j['key'])
        for n, keys in sorted(chaps.items()):
            f = OUT / f'{bid}-k{n}.mp3'
            if f.exists() or not all((wav / f'{k}.wav').exists() for k in keys):
                continue
            with tempfile.TemporaryDirectory() as td:
                segs = {}
                for k in keys:
                    c = Path(td) / f'{k}.c.wav'
                    vclean(str(wav / f'{k}.wav'), str(c), k)
                    segs.setdefault(k.rsplit('-t', 1)[0], []).append(c)
                files = []
                for s, parts in segs.items():
                    out = Path(td) / f'{s.rsplit("-", 1)[1]}.wav'
                    inp = sum((['-i', str(p)] for p in parts), [])
                    flt = ''.join(f'[{i}:a]apad=pad_dur=0.15[a{i}];' for i in range(len(parts))) + \
                        ''.join(f'[a{i}]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=0:a=1[o]'
                    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', flt, '-map', '[o]', str(out)], check=True)
                    files.append(out)
                join(files, f)
            print(f.name, 'joined from', len(keys), 'takes', flush=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    budget = int(a[a.index('--budget') + 1]) if '--budget' in a else 0
    rest = [x for i, x in enumerate(a[1:], 1) if not x.startswith('--') and a[i - 1] != '--budget']
    {'plan': lambda: cmd_plan(rest), 'vsjobs': lambda: cmd_vsjobs(rest), 'vsjoin': lambda: cmd_vsjoin(rest),
     'eleven': lambda: cmd_eleven(rest, budget, '--dry' in a)}[a[0]]()
