#!/usr/bin/env python3
"""Builds the cards of the game "Wörter wischen" (spiele/karteikarten.js, route #spiele/karteikarten[/<lv>]).

Sources (all generated or curated elsewhere - never edit them from here):
  a1-woerter-data.js, dtz-woerter-data.js, b1-woerter-data.js, b2-woerter-data.js  (word pages, src a1/dtz/b1/b2)
  ukrainian.js   (Ukrainian for the lesson words, added to wordTranslations as on the page)
  vocab-data.js  (wordLibrary + lessonWords + wordTranslations: lesson words, src lek-a1 … lek-b2)
  verben-data.js (B1 verbs, src verb-b1) · vocab-b1.js (DM_VB1: more translations) · content.js (lesson level + title)
  c1-woerter-data.js (DM.woerter.c1, src c1; source tools/pdf/arbeitsblaetter/c1-wortliste-themen.py) - with its own
    German explanations (e) and connectors (k K); German only, no translations
  tools/karten-grundwoerter.json: "<word with article>": {"en": "...", ...} - basic A1 words that have no lesson translation
  tools/karten-overrides.json: "<src>|<id>": {"say": "...", "b": "...", "f": "...", "e": "...", "tr": {"en": "..."}, "noimg": true, "skip": true}
    (hand-made exceptions; e/tr = explanation and translations when the word has another meaning in this card's sentence)

Output:
  spiele/karten/<lv>.json         {"lv", "n", "th": [theme names], "cards": [{id, src, ti, k, w, q?, f, b, say?, e?, t (index in th), img?}]}
  spiele/karten/<lv>.<lang>.json  {"<id>": "translation"} - only existing translations (wordTranslations, DM_VB1)
  spiele/karten/index.json        {"v", "levels": {"<lv>": {"n", "h", "langs": {"<lang>": n}}}} (h = file version)

Aborts on: duplicate id, missing w/b/f, digits in the example sentence without "say", "e" without a source.
Permanent word fixes belong in tools/pdf/arbeitsblaetter/ (then tools/b2-woerter-export.py), not here.
Run: py -X utf8 tools/build-karten.py   (then bump nothing: the game reads the versions from index.json)
"""
import hashlib, json, os, re, subprocess, sys, unicodedata

R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT = os.path.join(R, 'spiele', 'karten')
LANGS = ['en', 'ru', 'uk', 'ar', 'tr', 'fa', 'es', 'it', 'zh']
LIST_FILES = {'a1': 'a1-woerter-data.js', 'dtz': 'dtz-woerter-data.js', 'b1': 'b1-woerter-data.js', 'b2': 'b2-woerter-data.js', 'c1': 'c1-woerter-data.js'}
# level -> (word list, lesson level, include B1 verbs)
LEVELS = {'a1': ('a1', 'A1', False), 'a2': ('dtz', 'A2', False), 'b1': ('b1', 'B1', True), 'b2': ('b2', 'B2', False), 'c1': ('c1', None, False)}
POS = {'Nomen': 'N', 'Verb': 'V', 'Adjektiv': 'A'}

NODE = r"""
const fs = require('fs'), vm = require('vm'), path = require('path');
const R = process.argv[1], files = JSON.parse(process.argv[2]);
const ctx = {}; ctx.window = ctx; ctx.DM = {}; vm.createContext(ctx);
const out = { lists: {} };
for (const [src, f] of Object.entries(files)) {
  const p = path.join(R, f); if (!fs.existsSync(p)) continue;
  vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f });
}
out.lists = Object.assign({}, ctx.window.DM.woerter || {}); if (ctx.window.DM.b2Woerter) out.lists.b2 = ctx.window.DM.b2Woerter;
vm.runInContext(fs.readFileSync(path.join(R, 'vocab-data.js'), 'utf8') + '\nvar lidTranslations={};\n' + fs.readFileSync(path.join(R, 'ukrainian.js'), 'utf8') + ';globalThis.__v={wordLibrary,lessonWords,wordTranslations}', ctx);
Object.assign(out, ctx.__v);
vm.runInContext(fs.readFileSync(path.join(R, 'verben-data.js'), 'utf8'), ctx); out.verben = ctx.window.DM.verben;
vm.runInContext(fs.readFileSync(path.join(R, 'vocab-b1.js'), 'utf8'), ctx); out.vb1 = ctx.window.DM_VB1 || {};
process.stdout.write(JSON.stringify(out));
"""


def load():
    r = subprocess.run(['node', '-e', NODE, R, json.dumps(LIST_FILES)], capture_output=True, text=True, encoding='utf-8')
    if r.returncode:
        raise SystemExit('node: ' + r.stderr.strip())
    return json.loads(r.stdout)


plain = lambda s: re.sub(r'\s+', ' ', re.sub(r'</?[a-z]+>', '', str(s or ''))).strip()
norm_id = lambda s: unicodedata.normalize('NFC', plain(s)).lower()


def slug(k):  # same as vimg() in vocab.js / make-wortbilder.py
    k = k.lower().replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('ß', 'ss')
    return re.sub(r'[^a-z0-9]+', '-', k)


def lessons():
    s = open(os.path.join(R, 'content.js'), encoding='utf-8').read()
    return [(m.group(1), m.group(2), m.group(3)) for m in re.finditer(r"^L\('([a-z0-9-]+)','([ABC][12])','([^']*)'", s, re.M)]


def lib_card(key, e, src, ti, t):
    k = POS.get(e.get('pos'))
    if e.get('pos') == 'Verb':
        fo = e.get('forms') or []
        f = ' · '.join(x for x in [fo[2] if len(fo) > 2 else '', e.get('past', ''), e.get('perf', '')] if x)
    elif e.get('pos') == 'Nomen':
        f = e.get('plural', '')
    else:
        f = e.get('comparison') or (('Gegenteil: ' + e['opposite']) if e.get('opposite') else '')
    return {'src': src, 'ti': ti, 'k': k, 'w': e.get('word', key), 'q': key, 'f': f, 'b': e.get('example', ''), 'e': e.get('meaning', ''), 't': t, '_key': key}


def main():
    D = load()
    lib, lw, wt, vb1 = D['wordLibrary'], D['lessonWords'], D['wordTranslations'], D['vb1']
    ov = json.load(open(os.path.join(R, 'tools', 'karten-overrides.json'), encoding='utf-8'))
    ov = {k: v for k, v in ov.items() if not k.startswith('_')}
    base = json.load(open(os.path.join(R, 'tools', 'karten-grundwoerter.json'), encoding='utf-8'))
    used_ov, errs, index, imgs = set(), [], {}, set(os.listdir(os.path.join(R, 'assets', 'wort')))
    les = lessons()
    os.makedirs(OUT, exist_ok=True)
    for lv, (lst, llv, verbs) in LEVELS.items():
        cards = []
        L = D['lists'].get(lst)
        if lv == 'c1' and not L:
            continue  # C1 hook: appears as soon as c1-woerter-data.js exists (DM.woerter.c1)
        if L:
            for ti, th in enumerate(L['themes']):
                for w in th['words']:
                    if w.get('k') == 'R':
                        continue  # phrases from the C1 reader need the intention on the front: only on /c1-woerter/
                    c = {'src': lst, 'ti': ti, 'k': w.get('k'), 'w': w['w'], 'q': w.get('q') or plain(w['w']), 'f': w.get('f', ''), 'b': w.get('b', ''), 't': th['name']}
                    # German explanation only where wordLibrary has one for exactly this word (never invented)
                    q = c['q'] if c['k'] in ('N', 'V', 'A') else None
                    if lst == 'c1':
                        if w.get('e'):
                            c['e'] = w['e']  # C1: explanation written and checked in the C1 list itself
                    elif q and q in lib and plain(lib[q].get('word')) == plain(c['w']) and lib[q].get('meaning'):
                        c['e'] = lib[q]['meaning']; c['_key'] = q
                    cards.append(c)
        if llv:
            for ti, (lid, l_lv, title) in enumerate([x for x in les if x[1] == llv]):
                for key in lw.get(lid, []):
                    if key in lib:
                        cards.append(lib_card(key, lib[key], 'lek-' + lv, ti, 'Lektion: ' + title))
        if verbs:
            for v in D['verben']:
                if v['level'] == llv:
                    cards.append({'src': 'verb-' + lv, 'ti': 0, 'k': 'V', 'w': v['inf'], 'q': v['inf'], 'f': f"{v['pr']} · {v['prt']} · {v['perf']}", 'b': v['ex'], 't': 'Unregelmäßige Verben'})
        # ids, overrides, duplicates (the word list comes first: its cards carry the sync key for the word page)
        seen, out, dup = {}, [], []
        for c in cards:
            c['id'] = norm_id(c['w'])
            o = ov.get(f"{c['src']}|{c['id']}")
            if o:
                used_ov.add(f"{c['src']}|{c['id']}")
                if o.get('skip'):
                    continue
                c.update({k: v for k, v in o.items() if k in ('say', 'b', 'f', 'q', 'e')})
                c['_tr'], c['_noimg'], c['_e'] = o.get('tr'), o.get('noimg'), 'e' in o
            if c['id'] in seen:
                dup.append(f"{c['src']}|{c['id']} (= {seen[c['id']]})")
                continue
            seen[c['id']] = c['src']
            out.append(c)
        ids = [c['id'] for c in out]
        if len(ids) != len(set(ids)):
            errs.append(f'{lv}: duplicate id')
        trans = {l: {} for l in LANGS}
        for c in out:
            for fld in ('w', 'b', 'f'):
                if not str(c.get(fld) or '').strip() and not (fld == 'f' and c['k'] == 'F'):  # fixed phrases: the verb is the back
                    errs.append(f"{lv}: {c['src']}|{c['id']}: field {fld} missing")
            if re.search(r'\d', c['b']) and not c.get('say'):
                errs.append(f"{lv}: {c['src']}|{c['id']}: digits in sentence without say: {c['b']}")
            if c.get('say') and re.search(r'\d', c['say']):
                errs.append(f"{lv}: {c['src']}|{c['id']}: say still has digits")
            if c.get('e') and not c.get('_e') and not (c.get('_key') in lib and lib[c['_key']].get('meaning') == c['e']) and c['src'] != 'c1':
                errs.append(f"{lv}: {c['src']}|{c['id']}: e without a source")
            if c['k'] not in ('N', 'V', 'A', 'F', 'K'):  # K = connector (C1 list)
                errs.append(f"{lv}: {c['src']}|{c['id']}: unknown kind {c['k']}")
            # picture only for an exact word match, only A1/A2 (concrete words); B1+ text cards only
            key = c.get('_key') or (c['q'] if c['k'] == 'N' else None)
            if lv in ('a1', 'a2') and not c.get('_noimg') and key and key in lib and plain(lib[key].get('word')) == plain(c['w']) and slug(key) + '.webp' in imgs:
                c['img'] = 'assets/wort/' + slug(key) + '.webp'
            # translations: exact key in wordTranslations (same word) or DM_VB1; fixed phrases have none
            tk = None if c['k'] == 'F' or lv == 'c1' else (c['q'] if c['k'] == 'N' else plain(c['w']))  # C1: German only
            if tk:
                src_t = wt.get(tk) if (tk not in lib or plain(lib[tk].get('word')) == plain(c['w'])) else None
                for l in LANGS:
                    v = (src_t or {}).get(l) or (vb1.get(tk) or {}).get(l)
                    if v:
                        trans[l][c['id']] = v
            if tk:
                for l, v in base.get(plain(c['w']), {}).items():
                    trans[l].setdefault(c['id'], v)
            for l, v in (c.get('_tr') or {}).items():
                trans[l][c['id']] = v
        if errs:
            continue
        clean = [{k: c[k] for k in ('id', 'src', 'ti', 'k', 'w', 'q', 'f', 'b', 'say', 'e', 't', 'img') if c.get(k) not in (None, '') or k == 'ti'} for c in out]
        for c in clean:
            if c['q'] == plain(c['w']):
                del c['q']  # front = w (saves bytes)
        th = []  # theme names once per file, the card keeps the index (smaller file)
        for c in clean:
            if c['t'] not in th:
                th.append(c['t'])
            c['t'] = th.index(c['t'])
        body = json.dumps({'lv': lv, 'n': len(clean), 'th': th, 'cards': clean}, ensure_ascii=False, separators=(',', ':'))
        write(f'{lv}.json', body)
        langs = {}
        for l, m in trans.items():
            if m:
                write(f'{lv}.{l}.json', json.dumps(m, ensure_ascii=False, separators=(',', ':'), sort_keys=True))
                langs[l] = len(m)
            elif os.path.exists(os.path.join(OUT, f'{lv}.{l}.json')):
                os.remove(os.path.join(OUT, f'{lv}.{l}.json'))  # generated file, no source any more
        h = hashlib.sha1((body + json.dumps(trans, sort_keys=True, ensure_ascii=False)).encode()).hexdigest()[:8]
        index[lv] = {'n': len(clean), 'h': h, 'langs': langs}
        by = {}
        for c in clean:
            by[c['src']] = by.get(c['src'], 0) + 1
        print(f"{lv}: {len(clean)} Karten ({', '.join(f'{k} {v}' for k, v in by.items())}), {len(dup)} doppelte übersprungen, "
              f"Bilder {sum(1 for c in clean if c.get('img'))}, Erklärung {sum(1 for c in clean if c.get('e'))}, "
              f"Übersetzung {' '.join(f'{l}:{n}' for l, n in langs.items())}")
    unused = sorted(set(ov) - used_ov)
    if unused:
        print('Hinweis: Overrides ohne Karte:', ', '.join(unused))
    if errs:
        print('\n'.join(errs), file=sys.stderr)
        raise SystemExit(f'{len(errs)} Fehler - nichts geschrieben für die betroffenen Niveaus')
    v = hashlib.sha1(json.dumps(index, sort_keys=True).encode()).hexdigest()[:8]
    write('index.json', json.dumps({'v': v, 'levels': index}, ensure_ascii=False, separators=(',', ':')))


def write(name, text):
    p = os.path.join(OUT, name)
    if os.path.exists(p) and open(p, encoding='utf-8').read() == text:
        return
    open(p, 'w', encoding='utf-8', newline='\n').write(text)


if __name__ == '__main__':
    main()
