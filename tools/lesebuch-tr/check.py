"""Checks the working files of the reader translations.

  python3 tools/lesebuch-tr/check.py lex <book> ...     -> lex/<book>.forms.tsv + lex/<book>.over.tsv
  python3 tools/lesebuch-tr/check.py words              -> merges all dictionary forms into lex/words.tsv
  python3 tools/lesebuch-tr/check.py lang <code> ...    -> tr/<code>/<book>.tsv + tr/<code>/words.tsv
"""
import json, re, sys
from pathlib import Path
from extract import BOOKS, WORD

H = Path(__file__).parent
SCRIPT = {'uk': r'[А-Яа-яІіЇїЄєҐґ]', 'ru': r'[А-Яа-яЁё]', 'ar': r'[\u0600-\u06FF]', 'fa': r'[\u0600-\u06FF]'}


def src(b):
    return json.loads((H / 'src' / f'{b}.json').read_text(encoding='utf-8'))


def tsv(f, n):
    rows = []
    for i, l in enumerate(f.read_text(encoding='utf-8').splitlines(), 1):
        if not l.strip():
            continue
        c = l.split('\t')
        if len(c) != n or not all(x.strip() for x in c):
            print(f'  {f.name}:{i}: expected {n} filled columns: {l[:80]!r}'); continue
        rows.append([x.strip() for x in c])
    return rows


def lex(b):
    """(form -> dictionary form, (unit, form) -> dictionary form)"""
    return dict(tsv(H / 'lex' / f'{b}.forms.tsv', 2)), {(int(i), w): l for i, w, l in tsv(H / 'lex' / f'{b}.over.tsv', 3)}


def used(b):
    forms, over = lex(b)
    for r in src(b):
        for w in WORD.findall(r['de']):
            yield r, w, over.get((r['id'], w)) or forms.get(w)


def cmd_lex(books):
    bad = 0
    for b in books:
        forms, over = lex(b); rows = {r['id']: WORD.findall(r['de']) for r in src(b)}
        need = {w for ws in rows.values() for w in ws}
        miss, extra = sorted(need - set(forms)), sorted(set(forms) - need)
        wrong = [k for k in over if k[1] not in rows.get(k[0], [])]
        bad += len(miss) + len(wrong)
        print(b, len(forms), 'forms', len(over), 'overrides | missing', len(miss), miss[:40], '| not in text', len(extra), extra[:10], '| override not in unit', wrong[:20])
    return bad


def cmd_words():
    seen = {}
    for b in BOOKS:
        for r, w, l in used(b):
            if l and l != '=' and l not in seen:
                seen[l] = r['de']
    (H / 'lex' / 'words.tsv').write_text(''.join(f'{l}\t{s}\n' for l, s in sorted(seen.items(), key=lambda x: x[0].lower())), encoding='utf-8')
    print(len(seen), 'words'); return 0


def cmd_lang(codes):
    bad = 0
    for c in codes:
        for b in BOOKS + ['words']:
            f = H / 'tr' / c / f'{b}.tsv'
            if not f.exists():
                print(c, b, 'file missing'); bad += 1; continue
            rows = tsv(f, 2); got = {k: v for k, v in rows}
            de = {l: l for l, _ in tsv(H / 'lex' / 'words.tsv', 2)} if b == 'words' else {str(r['id']): r['de'] for r in src(b)}
            miss, extra = [k for k in de if k not in got], [k for k in got if k not in de]
            script = [k for k, v in got.items() if c in SCRIPT and re.search(r'[A-Za-zÄÖÜäöüß]{3}', de.get(k, '')) and not re.search(SCRIPT[c], v)]
            same = [] if b == 'words' else [k for k, v in got.items() if c not in SCRIPT and v == de.get(k) and len(v) > 14]
            nums = [] if b == 'words' else [k for k, v in got.items() if k in de and sorted(re.findall(r'\d+', de[k])) != sorted(re.findall(r'\d+', v))]
            bad += len(miss) + len(extra) + len(rows) - len(got)
            print(c, b, len(got), '| missing', len(miss), miss[:20], '| unknown', extra[:10], '| double', len(rows) - len(got),
                  '| look at: script', script[:15], 'untranslated', same[:15], 'numbers', nums[:15])
    return bad


if __name__ == '__main__':
    a = sys.argv[1:] or sys.exit(__doc__)
    sys.exit(1 if {'lex': lambda: cmd_lex(a[1:] or BOOKS), 'words': cmd_words, 'lang': lambda: cmd_lang(a[1:])}[a[0]]() else 0)
