"""Narrate the reading books (lesebuch/<id>.json) with ElevenLabs -> audio/lesebuch/<id>-kNN.mp3.

One MP3 per chapter: chapter title + all paragraphs (footnote markup [[Wort|Erklärung]] -> Wort).
Key: ELEVENLABS_API_KEY in .env (never printed). Existing MP3s are skipped, so the script can be re-run.
Usage: py -X utf8 tools/tts/lesebuch_audio.py [book_id[:chapter]] ...   (no args = all books)
"""
import json, re, subprocess, sys, time, urllib.request, urllib.error
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'audio' / 'lesebuch'
VOICE = 'zKHQdbB8oaQ7roNTiDTK'          # Laura - warm German native narrator (also used in tools/tts/generate.py)
MODEL = 'eleven_flash_v2_5'             # 0.5 credits per character
FMT = 'mp3_44100_64'
BOOKS = ['a1a2', 'b1', 'b2', 'c1']
MAX = 2400                              # characters per request (paragraph groups)


def key():
    for line in (ROOT / '.env').read_text(encoding='utf-8').splitlines():
        if line.startswith('ELEVENLABS_API_KEY'):
            return line.split('=', 1)[1].strip().strip('"')
    sys.exit('ELEVENLABS_API_KEY missing in .env')


def clean(t):
    t = re.sub(r'\[\[([^|\]]+)\|[^\]]*\]\]', r'\1', t)
    return re.sub(r'\s+', ' ', t).strip()


def chunks(parts):
    out, cur = [], ''
    for p in parts:
        if cur and len(cur) + len(p) + 1 > MAX:
            out.append(cur); cur = p
        else:
            cur = f'{cur}\n{p}' if cur else p
    return out + [cur] if cur else out


def tts(k, text, prev, nxt):
    body = {'text': text, 'model_id': MODEL, 'language_code': 'de', 'apply_text_normalization': 'on',
            'previous_text': prev[-600:], 'next_text': nxt[:600],
            'voice_settings': {'stability': 0.55, 'similarity_boost': 0.8, 'style': 0.0, 'use_speaker_boost': True, 'speed': 0.95}}
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format={FMT}',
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


def main():
    k = key(); OUT.mkdir(parents=True, exist_ok=True)
    targets = sys.argv[1:] or BOOKS
    used = 0
    for tgt in targets:
        bid, _, only = tgt.partition(':')
        book = json.loads((ROOT / 'lesebuch' / f'{bid}.json').read_text(encoding='utf-8'))
        for c in book['chapters']:
            if only and str(c['n']) != only:
                continue
            f = OUT / f"{bid}-k{c['n']:02d}.mp3"
            if f.exists():
                continue
            parts = [f"Kapitel {c['n']}. {clean(c['title'])}."] + [clean(p) for p in c['paragraphs']]
            cs = chunks(parts)
            audio = b''
            for i, t in enumerate(cs):
                audio += tts(k, t, cs[i - 1] if i else '', cs[i + 1] if i + 1 < len(cs) else '')
                used += len(t)
            if len(cs) > 1:   # parts have their own MP3 headers -> re-encode once into one clean file (no credits)
                tmp = f.with_suffix('.raw.mp3'); tmp.write_bytes(audio)
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-c:a', 'libmp3lame', '-b:a', '64k', '-ar', '44100', '-ac', '1', str(f)], check=True)
                tmp.unlink()
            else:
                f.write_bytes(audio)
            print(f'{f.name}: {sum(map(len, cs))} chars, {len(cs)} parts', flush=True)
    print(f'total chars sent: {used} (~{used // 2} credits)')


if __name__ == '__main__':
    main()
