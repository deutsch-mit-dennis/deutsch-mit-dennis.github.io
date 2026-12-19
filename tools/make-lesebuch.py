#!/usr/bin/env python3
"""Imports the reading books "Holunderhof 7" into the website.

Source (default C:/Claude/lesebuecher, or first argument): <id>.json + bilder/<id>-cover.webp, bilder/<id>-k01..k10.webp
Output:
  lesebuch/<id>.json                  book data without the image prompts (loaded only on the book pages, lesebuch.js)
  assets/lesebuch/<id>-cover.webp     cover, max. 1200 px
  assets/lesebuch/<id>-cover-s.webp   small cover for the shelf (360 px wide)
  assets/lesebuch/<id>-kNN.webp       chapter pictures, max. 1200 px
Run in the repo folder:  py -X utf8 tools/make-lesebuch.py [source-folder]
Then build the PDFs:      py -X utf8 tools/pdf/build_lesebuch.py"""
import json, os, sys
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else 'C:/Claude/lesebuecher'
IDS = ['a1a2', 'b1', 'b2', 'c1', 'ck-a1a2', 'ck-b1', 'ck-b2', 'ck-c1']   # ck-* = series "Café Komma" in <source>/cafe-komma/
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
    src = os.path.join(SRC, 'cafe-komma') if i.startswith('ck-') else SRC
    d = json.load(open(os.path.join(src, i + '.json'), encoding='utf-8'))
    d.pop('cover_prompt', None)
    for c in d['chapters']: c.pop('image_prompt', None)
    with open(os.path.join(R, 'lesebuch', i + '.json'), 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
    b = os.path.join(src, 'bilder')
    img(os.path.join(b, f'{i}-cover.webp'), os.path.join(R, 'assets', 'lesebuch', f'{i}-cover.webp'), 1200)
    img(os.path.join(b, f'{i}-cover.webp'), os.path.join(R, 'assets', 'lesebuch', f'{i}-cover-s.webp'), 0, 360)
    for c in d['chapters']:
        img(os.path.join(b, f'{i}-k{c["n"]:02d}.webp'), os.path.join(R, 'assets', 'lesebuch', f'{i}-k{c["n"]:02d}.webp'), 1200)
    print(i, len(d['chapters']), 'chapters')
