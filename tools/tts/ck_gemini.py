"""Café Komma B2/C1 with Gemini voices (AI Studio web page, no API key): one take = many lines of ONE voice.

  python3 tools/tts/ck_gemini.py takes ck-b2 ck-c1   -> <work>/takes.json + one text file per take
Lines are separated by blank lines, the style text asks for a pause of two seconds; cut.py separates them again.
"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import ck_audio as ck

WORK = Path.home() / 'Dennis-Projekte/02_Website-und-Unterricht/_buch-audio-gemini'
VOICE = {'narr': 'Aoede', 'sabine': 'Gacrux', 'joy': 'Leda', 'ana': 'Callirrhoe', 'mariam': 'Vindemiatrix', 'henryk': 'Algieba', 'tarek': 'Puck',
         'lev': 'Enceladus', 'marko': 'Charon', 'luka': 'Zephyr', 'x_f': 'Kore', 'x_fo': 'Sulafat', 'x_m': 'Iapetus'}
MAX = 2600   # characters per take


def main(books):
    WORK.mkdir(exist_ok=True); lines = {}
    for b in books:
        d = ck.load(b)
        for c in d['chapters']:
            for i, (v, t) in enumerate(ck.segments(d, c)):
                lines.setdefault((b, v), []).append({'key': f"{b}-k{c['n']:02d}-s{i:03d}", 'text': ck.say(t)})
    takes = []
    for (b, v), ls in lines.items():
        cur = []
        for l in ls + [None]:
            if cur and (l is None or sum(len(x['text']) for x in cur) + len(l['text']) > MAX):
                takes.append({'name': f'{b}-{v}-{sum(t["name"].startswith(f"{b}-{v}-") for t in takes) + 1:02d}', 'voice': VOICE[v], 'lines': cur}); cur = []
            if l:
                cur.append(l)
    (WORK / 'takes.json').write_text(json.dumps(takes, ensure_ascii=False, indent=1), encoding='utf-8')
    for t in takes:
        (WORK / f"{t['name']}.txt").write_text('\n\n'.join(l['text'] for l in t['lines']), encoding='utf-8')
    print(len(takes), 'takes', sum(len(l['text']) for t in takes for l in t['lines']), 'chars', max(sum(len(l['text']) for l in t['lines']) for t in takes), 'longest')


if __name__ == '__main__':
    main(sys.argv[2:])
