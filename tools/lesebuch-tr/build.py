"""Builds the files the page loads: lesebuch-tr/<book>.json and lesebuch-tr/<book>.<lang>.json (format: lesebuch-tr.js).

  python3 tools/lesebuch-tr/extract.py && python3 tools/lesebuch-tr/check.py lex && python3 tools/lesebuch-tr/check.py lang en ...
  python3 tools/lesebuch-tr/build.py            (then raise V in lesebuch-tr.js)
New book: add its id to BOOKS in extract.py – build.py writes the list into lesebuch-tr.js, the page needs no other change.
After a text change in lesebuch/<book>.json the unit numbers move: extract.py prints new numbers, translate again from there.
"""
import json, re, sys
from pathlib import Path
from check import H, src, tsv, used
from extract import BOOKS, ROOT, paragraphs

OUT = ROOT / 'lesebuch-tr'; OUT.mkdir(exist_ok=True)
LANGS = ['en', 'uk', 'ru', 'ar', 'fa', 'tr', 'es', 'it']


def dump(name, data):
    (OUT / f'{name}.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


for b in BOOKS:
    rows = src(b); book = json.loads((ROOT / 'lesebuch' / f'{b}.json').read_text(encoding='utf-8'))
    if [u for _, _, us in paragraphs(book) for u in us] != [r['de'] for r in rows]:
        sys.exit(f'{b}: the book text has changed, run extract.py and update the translations')
    lem, words = {}, {r['id']: [] for r in rows}
    for r, w, l in used(b):
        words[r['id']].append(-1 if l == '=' else lem.setdefault(l, len(lem)))
    ch = {}
    for r in rows:
        paras = ch.setdefault(str(r['k']), [])
        while len(paras) <= r['p']:
            paras.append([])
        paras[r['p']].append([r['id'], words[r['id']]])
    dump(b, {'de': [r['de'] for r in rows], 'lem': list(lem), 'ch': ch})
    for c in LANGS:
        s, w = dict(tsv(H / 'tr' / c / f'{b}.tsv', 2)), dict(tsv(H / 'tr' / c / 'words.tsv', 2))
        dump(f'{b}.{c}', {'s': [s[str(r['id'])] for r in rows], 'w': [w[l] for l in lem]})
    print(b, len(rows), 'sentences', len(lem), 'words')
js = ROOT / 'lesebuch-tr.js'; old = js.read_text(encoding='utf-8')
js.write_text(re.sub(r'/\*books\*/.*?/\*end\*/', lambda m: '/*books*/[' + ', '.join(f"'{b}'" for b in BOOKS) + ']/*end*/', old, count=1), encoding='utf-8')
