"""Build llms-full.txt: llms.txt (overview) + every indexable page with title and description.

Reads sitemap.xml (only canonical, indexable URLs are listed there) and the local
index.html of each URL. Run after build-sitemap.js; make-share-pages.py calls it at the end.
Usage: py -X utf8 tools/make-llms-full.py
"""
import html
import json
import os
import re
from collections import OrderedDict

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://deutsch-mit-dennis.de'

# readable names for the top-level folders (unknown folders use the folder name)
NAMES = {
    '': 'Startseite', 'pruefung': 'Prüfungen', 'pruefungsinfo': 'Prüfungsinfos', 'simulation': 'Probeprüfungen (Simulationen)',
    'antworten': 'Antworten auf häufige Fragen', 'vorbereitung': 'Prüfungsvorbereitung', 'dtz-schreiben': 'DTZ-Musterbriefe',
    'kurs': 'Kurse A0–B2', 'niveau': 'Niveaus', 'lektion': 'Lektionen', 'lektionen': 'Lektionen', 'grammatik': 'Grammatik',
    'hoeren': 'Hören', 'lesen': 'Lesen', 'lesebuch': 'Lesebücher', 'ueben': 'Üben', 'spiele': 'Lernspiele', 'lieder': 'Lieder',
    'lid': 'Leben in Deutschland (Einbürgerungstest)', 'lernpakete': 'Lernpakete', 'material': 'Arbeitsblätter',
    'kurstagebuch': 'Kurstagebuch', 'ueber-mich': 'Über mich', 'impressum': 'Impressum', 'datenschutz': 'Datenschutz',
    'a1-woerter': 'Wortschatz', 'b1-woerter': 'Wortschatz', 'b2-woerter': 'Wortschatz', 'dtz-woerter': 'Wortschatz',
    'b1-30-tage': 'Lernpläne 30 Tage', 'b2-30-tage': 'Lernpläne 30 Tage', 'dtz-30-tage': 'Lernpläne 30 Tage',
    'laute': 'Aussprache', 'verben': 'Unregelmäßige Verben', 'diktat': 'Diktat', 'berufe': 'Berufe A1',
    'beruf-b2': 'Deutsch im Beruf B2', 'bild': 'Bild beschreiben (DTZ)', 'challenge': 'Tages-Challenge',
    'einstufungstest': 'Einstufungstest', 'fehlerheft': 'Fehlerheft', 'kahoot': 'Kahoot-Quiz', 'mikula': 'Mikula',
    'mikula-buch': 'Mikula', 'sprachbausteine': 'Sprachbausteine (telc)', 'telc-b2-sprechen': 'telc B2 Sprechen',
    'videos': 'Videos', 'witz': 'Witz des Tages',
}


def meta(path):
    try:
        h = open(path, encoding='utf-8', errors='ignore').read(30000)
    except OSError:
        return None, None
    t = re.search(r'<title>(.*?)</title>', h, re.S)
    d = re.search(r'<meta name="description" content="([^"]*)"', h)
    clean = lambda x: html.unescape(re.sub(r'\s+', ' ', x)).strip() if x else ''
    return clean(t.group(1) if t else ''), clean(d.group(1) if d else '')


def exam_faq():
    """FAQ of every /pruefungsinfo/<id>/ page (its FAQPage JSON-LD = visible questions, facts from pruefung-fakten.js)."""
    out, base = [], os.path.join(R, 'pruefungsinfo')
    for d in sorted(os.listdir(base)) if os.path.isdir(base) else []:
        f = os.path.join(base, d, 'index.html')
        if not os.path.isfile(f):
            continue
        h = open(f, encoding='utf-8').read()
        if 'noindex' in (re.search(r'<meta name="robots" content="([^"]*)"', h) or [None, ''])[1]:
            continue
        title, _ = meta(f)
        stand = re.search(r'Stand: (\d{2}\.\d{2}\.\d{4})', h)
        qa = []
        for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
            try:
                j = json.loads(blk)
            except ValueError:
                continue
            for x in (j.get('@graph') or [j]) if isinstance(j, dict) else []:
                if x.get('@type') == 'FAQPage':
                    qa += [(q['name'], q['acceptedAnswer']['text']) for q in x.get('mainEntity', [])]
        if qa:
            out += ['', f'#### {title} – Stand: {stand.group(1) if stand else "-"} – {SITE}/pruefungsinfo/{d}/']
            out += [f'- {q} {a}' for q, a in qa]
    return (['### Häufige Fragen zu den Prüfungen (aus den Prüfungsinfos, mit Quellen auf der jeweiligen Seite)'] + out + ['']) if out else []


def main():
    sm = open(os.path.join(R, 'sitemap.xml'), encoding='utf-8').read()
    locs = re.findall(r'<loc>(.*?)</loc>', sm)
    pdfs = sum(1 for u in locs if u.endswith('.pdf'))
    groups = OrderedDict()
    for u in locs:
        if u.endswith('.pdf') or not u.startswith(SITE):
            continue
        rel = u[len(SITE) + 1:]
        local = os.path.join(R, *rel.split('/'), 'index.html') if (rel == '' or rel.endswith('/')) else os.path.join(R, *rel.split('/'))
        title, desc = meta(local)
        if not title:
            continue
        top = rel.split('/')[0] if '/' in rel else ''
        # group by readable name, so folders with the same name (lektion, lektionen) form one section
        groups.setdefault(NAMES.get(top, top), []).append((title, u, desc))
    base = open(os.path.join(R, 'llms.txt'), encoding='utf-8').read().rstrip()
    # answers with facts and sources (long, so not in llms.txt): written by tools/make-answer-pages.py
    fa = os.path.join(R, 'tools', 'llms-antworten.md')
    facts = ['---', '', open(fa, encoding='utf-8').read().rstrip(), ''] if os.path.exists(fa) else []
    facts += exam_faq()
    if facts:  # the short answer list in llms.txt would repeat the detailed one from llms-antworten.md
        base = re.sub(r'\n*<!-- antworten:start.*?<!-- antworten:end -->\n*', '\n\n', base, flags=re.S).strip()
    out = [base, ''] + facts + ['---', '', '# Alle Seiten (vollständige Liste)', '',
           f'Automatisch aus der Sitemap erzeugt ({sum(len(v) for v in groups.values())} Seiten, dazu {pdfs} Arbeitsblätter als PDF). '
           'Jede Zeile: Seitentitel, Adresse, Kurzbeschreibung.', '']
    for name, items in groups.items():
        out.append(f'### {name}')
        out += [f'- [{t}]({u})' + (f': {d}' if d else '') for t, u, d in items]
        out.append('')
    text = '\n'.join(out).rstrip() + '\n'
    p = os.path.join(R, 'llms-full.txt')
    old = open(p, encoding='utf-8').read() if os.path.exists(p) else ''
    if old != text:
        open(p, 'w', encoding='utf-8', newline='\n').write(text)
    print('llms-full.txt:', sum(len(v) for v in groups.values()), 'Seiten', '(unverändert)' if old == text else '(neu geschrieben)')


if __name__ == '__main__':
    main()
