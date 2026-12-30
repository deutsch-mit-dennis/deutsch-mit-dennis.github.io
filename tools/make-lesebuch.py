#!/usr/bin/env python3
"""Imports the reading books (series: Holunderhof 7, Café Komma, Fundbüro Gleis 9, Neue Nachricht von Fehroog) into the website.

Source (default C:/Claude/lesebuecher, or first argument): <id>.json + bilder/<id>-cover.webp, bilder/<id>-k01..k10.webp,
a series with an id prefix has its own folder below the source (FOLDER).
Output:
  lesebuch/<id>.json                  book data without the image prompts (loaded only on the book pages, lesebuch.js)
  assets/lesebuch/<id>-cover.webp     cover, max. 1200 px
  assets/lesebuch/<id>-cover-s.webp   small cover for the shelf (360 px wide)
  assets/lesebuch/<id>-kNN.webp       chapter pictures, max. 1200 px
Run in the repo folder:  py -X utf8 tools/make-lesebuch.py [source-folder] [id ...]      (repeatable: a replaced picture or
corrected text -> same command with the id of that book). On the Mac:
  ~/Dennis-Projekte/.venv-web/bin/python tools/make-lesebuch.py ~/Dennis-Projekte/03_Werkzeuge/lesebuecher fb-a1a2
Then build the PDFs:      py -X utf8 tools/pdf/build_lesebuch.py [id ...]"""
import json, os, sys
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else 'C:/Claude/lesebuecher'
FOLDER = {'': '', 'ck': 'cafe-komma', 'fb': 'fundbuero', 'fe': 'reihe4'}   # id prefix of the series -> folder below the source
IDS = [(p + '-' if p else '') + lv for p in FOLDER for lv in ('a1a2', 'b1', 'b2', 'c1')]
ONLY = sys.argv[2:]   # optional: only these ids
os.makedirs(os.path.join(R, 'lesebuch'), exist_ok=True)
os.makedirs(os.path.join(R, 'assets', 'lesebuch'), exist_ok=True)

def img(src, out, maxside, width=None):
    im = Image.open(src).convert('RGB')
    if width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    else: im.thumbnail((maxside, maxside), Image.LANCZOS)
    im.save(out, 'WEBP', quality=78, method=6)
    return im.size

for i in IDS:
    if ONLY and i not in ONLY: continue
    src = os.path.join(SRC, FOLDER[i.split('-')[0] if '-' in i else ''])
    d = json.load(open(os.path.join(src, i + '.json'), encoding='utf-8'))
    d.pop('cover_prompt', None)
    for c in d['chapters']:
        c.pop('image_prompt', None)
        for e in c['exercises']: e.pop('focus', None)   # only information for the authors
    with open(os.path.join(R, 'lesebuch', i + '.json'), 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
    b = os.path.join(src, 'bilder')
    img(os.path.join(b, f'{i}-cover.webp'), os.path.join(R, 'assets', 'lesebuch', f'{i}-cover.webp'), 1200)
    img(os.path.join(b, f'{i}-cover.webp'), os.path.join(R, 'assets', 'lesebuch', f'{i}-cover-s.webp'), 0, 360)
    for c in d['chapters']:
        img(os.path.join(b, f'{i}-k{c["n"]:02d}.webp'), os.path.join(R, 'assets', 'lesebuch', f'{i}-k{c["n"]:02d}.webp'), 1200)
    print(i, len(d['chapters']), 'chapters')
