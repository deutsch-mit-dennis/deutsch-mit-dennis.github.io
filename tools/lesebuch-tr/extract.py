"""Splits the readers into sentences and words for the tap-to-translate feature.

  python3 tools/lesebuch-tr/extract.py   -> tools/lesebuch-tr/src/<book>.json

Unit = one sentence (or one stage direction / one line of a document). The word pattern WORD must stay identical
to the one in lesebuch.js: the page finds a word by counting, so both sides have to count the same words.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BOOKS = ['a1a2', 'b1', 'ck-a1a2', 'ck-b1', 'fb-a1a2', 'fb-b1', 'fe-a1a2', 'fe-b1', 'fe-b2', 'fe-c1']
WORD = re.compile(r"[^\W_]+(?:[-’'][^\W_]+)*")
SAY = re.compile(r'^([^:()\[\]]{1,40}?)(?: \(([^)]{1,60})\))?: (.+)$', re.S)
ABBR = re.compile(r'(?:\b(?:Dr|Nr|Str|St|ca|bzw|usw|Tel|Prof|z|B|d|h|u|a|geb|inkl|evtl|Mio)|\b\d{1,2})\.$')

# "die 3. Der Zug …": a number ends the sentence only before these words, otherwise it is "3. März", "2. Stock"
AFTER_NO = re.compile(r'\s+(?:„|(?:Der|Den|Die|Das|Es|Er|Sie|Vermissen)\b)')


def plain(t):
    return re.sub(r'\[\[([^|\]]+)\|[^\]]*\]\]', r'\1', t)


def sentences(t):
    out, start = [], 0
    for m in re.finditer(r'[.!?…]+[“"»)’]*(?=\s+[„"»(–A-ZÄÖÜ0-9])', t):
        piece = t[start:m.end()]
        if ABBR.search(piece) and not (re.search(r'\d\.$', piece) and AFTER_NO.match(t[m.end():])):
            continue
        out.append(piece.strip()); start = m.end()
    if t[start:].strip():
        out.append(t[start:].strip())
    return out


def paragraphs(book):
    """yields (chapter, paragraph index, list of units) in the order in which the page shows them"""
    cast = {c if isinstance(c, str) else c.get('name') for c in book.get('cast', [])}
    for c in book['chapters']:
        for i, p in enumerate(c['paragraphs']):
            if isinstance(p, dict):
                units = [s for l in p['lines'] for s in sentences(plain(l))]
            else:
                m = SAY.match(p)
                if m and m.group(1) in cast:
                    units = ([plain(m.group(2))] if m.group(2) else []) + sentences(plain(m.group(3)))
                else:
                    units = sentences(plain(p))
            yield c['n'], i, units


def main():
    out = Path(__file__).parent / 'src'; out.mkdir(exist_ok=True)
    for b in BOOKS:
        d = json.loads((ROOT / 'lesebuch' / f'{b}.json').read_text(encoding='utf-8'))
        rows = [{'id': n, 'k': k, 'p': i, 'de': u} for n, (k, i, u) in
                enumerate((k, i, u) for k, i, us in paragraphs(d) for u in us)]
        (out / f'{b}.json').write_text(json.dumps(rows, ensure_ascii=False, indent=0), encoding='utf-8')
        forms = {w for r in rows for w in WORD.findall(r['de'])}
        print(b, len(rows), 'units', len(forms), 'forms', sum(len(r['de']) for r in rows), 'chars')


if __name__ == '__main__':
    main()
