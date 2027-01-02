#!/usr/bin/env python3
"""Builds the section pages /<pfad>/ (pruefung, lieder, lernpakete, lernpakete/<paket> …) and their preview images.

Each page is a copy of index.html (the full app) with its own title, description, canonical address and
BreadcrumbList. On load it switches the address to /#<pfad>, so the app opens the right section directly –
no redirect, so Google indexes the page with its real content.
Preview images (assets/og/*.jpg) are only drawn when missing; --images redraws all of them.

IMPORTANT: run again after every change to index.html (new ?v= numbers!). The GitHub workflow
"Seiten aktualisieren" (.github/workflows/seiten.yml) does that automatically after each push.
Run in the repo folder:  python3 tools/make-share-pages.py  [--images]"""
import json, os, re, subprocess, html, sys, datetime
from PIL import Image, ImageDraw, ImageFont
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = os.path.join(R, 'tools', 'fonts')
sys.path.insert(0, os.path.join(R, 'tools'))
from page_write import write_page  # noqa: E402
SITE = 'https://deutsch-mit-dennis.de'
B = lambda s: ImageFont.truetype(os.path.join(F, 'Atk-B.ttf'), s)
Rg = lambda s: ImageFont.truetype(os.path.join(F, 'Atk-R.ttf'), s)
C = lambda s: ImageFont.truetype(os.path.join(F, 'Cav.ttf'), s)
INK, BLUE, SUN, PAPER = (23, 32, 54), (35, 65, 181), (255, 228, 92), (251, 251, 248)

def wrap(d, t, f, w):
    out, line = [], ''
    for wd in t.split():
        tt = (line + ' ' + wd).strip()
        if d.textlength(tt, font=f) <= w: line = tt
        else: out.append(line); line = wd
    return out + [line]

def card(title, sub, out, pic=None, kicker='Deutsch mit Dennis'):
    if os.path.exists(out) and '--images' not in sys.argv:
        return  # keep the existing image (redrawing only re-encodes it)
    im = Image.new('RGB', (1200, 630), PAPER); d = ImageDraw.Draw(im)
    for x in range(0, 1200, 30): d.line([(x, 0), (x, 630)], fill=(232, 236, 247))
    for y in range(0, 630, 30): d.line([(0, y), (1200, y)], fill=(232, 236, 247))
    d.rectangle([0, 0, 1200, 14], fill=BLUE)
    if pic is None:
        ph = Image.open(os.path.join(R, 'assets', 'dennis.webp')).convert('RGBA')
        h = 600; ph = ph.resize((int(ph.width * h / ph.height), h), Image.LANCZOS)
        d.ellipse([820, 300, 1180, 520], fill=SUN)
        im.paste(ph, (1200 - ph.width - 30, 630 - h), ph)
        textw = 1200 - ph.width - 110
    else:
        cv = Image.open(pic).convert('RGB').resize((470, 470), Image.LANCZOS)
        d.rounded_rectangle([680, 66, 1170, 556], 22, fill=(214, 221, 240))
        im.paste(cv, (690, 76)); textw = 580
    y = 70
    d.text((64, y), kicker.upper(), font=B(26), fill=(29, 122, 69)); y += 52
    ft = B(64 if len(title) < 40 else 54)
    if ' – ' in title and len(wrap(d, title, ft, textw)) > 5:
        title = title.rsplit(' – ', 1)[0]  # too long for the picture: the text would run into the logo
    for ln in wrap(d, title, ft, textw):
        d.text((64, y), ln, font=ft, fill=INK); y += int(ft.size * 1.12)
    y += 16
    for ln in wrap(d, sub, Rg(30), textw)[:4]:
        d.text((64, y), ln, font=Rg(30), fill=(70, 80, 105)); y += 42
    d.text((64, 548), 'Deutsch', font=B(40), fill=INK)
    d.text((64 + d.textlength('Deutsch ', font=B(40)), 540), 'mit Dennis', font=C(46), fill=BLUE)
    d.text((64, 596), 'deutsch-mit-dennis.de', font=Rg(22), fill=(86, 96, 120))
    os.makedirs(os.path.dirname(out), exist_ok=True); im.save(out, quality=86, optimize=True)



def seo_title(t):
    '''<title>: add the brand only while the whole title stays under 60 characters (Google cuts longer ones).'''
    full = f"{t} – Deutsch mit Dennis"
    if len(full) < 60:
        return full
    # still too long: keep the part before the last dash ("Lehrerpaket: X – details" -> "Lehrerpaket: X")
    return t.rsplit(" – ", 1)[0] if len(t) >= 60 and " – " in t else t


def seo_desc(d, n=154):
    '''meta description under 155 characters, cut at a word boundary.'''
    d = " ".join(d.split())
    if len(d) <= n: return d
    # prefer a whole sentence (no "…" in the search result) when it keeps enough text
    head = d[:n]
    # a real sentence end: not after a digit ("am 8. Mai") or an abbreviation ("z. B.", "ca.", "Nr.")
    ends = [m.end() for m in re.finditer(r'(?<![\d])(?<!\b\w)(?<!\b\w\w)(?<!\bca)(?<!\bbzw)(?<!\busw)(?<!\bggf)(?<!\bevtl)(?<!\bNr)[.!?]“?(?= [A-ZÄÖÜ„])', head)]
    ends = [e for e in ends if e >= 105]
    if ends: return head[:ends[-1]]
    return d[: n - 1].rsplit(" ", 1)[0].rstrip(",;:–-") + "…"


# parents per route = the visible app breadcrumbs (DM.crumbs in spiele.js, simulation.js, lid-trainer.js, bild.js,
# dtz30.js/b1-30.js/b2-30.js, b2-training.js, lesebuch.js, site.js) – keep both in step, no own hierarchy here
CRUMB_PARENTS = {
    'lid': [('Prüfung', 'pruefung')],
    'simulation': [('Prüfungstraining', 'pruefung')],
    'bild': [('Prüfungstraining', 'pruefung')],
    'dtz-30-tage': [('Prüfung', 'pruefung')], 'b1-30-tage': [('Prüfung', 'pruefung')], 'b2-30-tage': [('Prüfung', 'pruefung')],
    'sprachbausteine': [('Niveau B2', 'niveau/b2')], 'telc-b2-sprechen': [('Niveau B2', 'niveau/b2')],
    'kahoot': [('Spielen', 'spiele')],
}


def breadcrumbs(route, title):
    # Start > [area >] page, same chain as the visible app breadcrumbs
    items = [('Start', '')] + CRUMB_PARENTS.get(route, [])
    if route.startswith('lernpakete/'): items.append(('Shop', 'lernpakete'))
    if route.startswith('spiele/'): items.append(('Spielen', 'spiele'))
    if route.startswith('simulation/'): items += [('Prüfungstraining', 'pruefung'), ('Simulationen', 'simulation')]
    if route.startswith('lesen/buch/'): items.append(('Lesen', 'lesen'))
    items.append((title, route))
    return json.dumps({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': f'{SITE}/' + (p + '/' if p else '')} for i, (n, p) in enumerate(items)]}, ensure_ascii=False)

APP = open(os.path.join(R, 'index.html'), encoding='utf-8').read()
_m = re.search(r'<template id="dm-intro-tpl">\n(<section id="dm-intro".*?</section>)\n</template>', APP, re.S)
if not _m:
    raise SystemExit('index.html changed – <template id="dm-intro-tpl"> not found')
INTRO = _m.group(1)
INTRO_NS = INTRO.replace('<section id="dm-intro"', '<section id="dm-intro-ns"').replace('"dm-intro-h"', '"dm-intro-ns-h"')


def swap(doc, pattern, new):
    doc2, n = re.subn(pattern, lambda _: new, doc, count=1, flags=re.S)
    if n != 1:
        raise SystemExit(f'index.html changed – pattern not found: {pattern}')
    return doc2


MODIFIED = datetime.date.today().isoformat()  # dateModified = day of the generator run


def with_modified(b, mod=MODIFIED):
    # dateModified is valid on CreativeWork types (Course, LearningResource, FAQPage), not on ItemList etc.
    if isinstance(b, dict) and b.get('@type') in ('Course', 'LearningResource'):
        return {**b, 'dateModified': mod}
    if isinstance(b, dict) and b.get('@type') == 'FAQPage':
        return {**b, 'author': {'@id': f'{SITE}/#dennis'}, 'dateModified': mod}
    return b


def iso_day(de):
    '''"19.12.2026" -> "2026-12-19"'''
    dd, mm, yy = de.split('.')
    return f'{yy}-{mm}-{dd}'


# short Q&A for the four area pages (start tiles), shared with tools/make-learn-pages.py (/kurs/)
_AF = json.load(open(os.path.join(R, 'tools', 'area-faq.json'), encoding='utf-8'))
AREA_FAQ = {k: v for k, v in _AF.items() if not k.startswith('_')}
# AEO/GEO (2026-12-11): short answer under the H1 + author/date line + optional schema block per route (area-faq.json "_kurz")
KURZ = _AF.get('_kurz', {})
BYLINE = 'Von <a href="/ueber-mich/">Dennis Prudnikau</a>, DaZ-Lehrer und Prüfer · Stand: {}'
# pages without a fixed "_kurz" date: author + day of the generator run (span class="small" = ignored by page_write.RUN_DATE)
BYLINE_RUN = ('<p class="small dm-byline">Von <a href="/ueber-mich/">Dennis Prudnikau</a>, DaZ-Lehrer und Prüfer · '
              f'<span class="small">Stand: {datetime.date.today().strftime("%d.%m.%Y")}</span></p>')


def faq_ld(faq):
    return {'@context': 'https://schema.org', '@type': 'FAQPage', 'inLanguage': 'de', 'mainEntity': [
        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]}


# route -> 3D picture of the page head (site.js HEAD_ART), for <link rel="preload"> on the hub copies
HEAD_ART = {k: v for k, v in re.findall(r"'?([\w/-]+)'?: \['([\w-]+)', '\w+'\]",
            re.search(r'const HEAD_ART = \{(.*?)\};', open(os.path.join(R, 'site.js'), encoding='utf-8').read()).group(1))}


def stub(route, title, desc, img, extra_html='', extra_ld=None, faq=None, h1=None):
    """Copy of the app for one section (see module docstring).
    extra_html: readable content for the <noscript> part (bots without JavaScript); extra_ld: more JSON-LD blocks;
    faq: [(question, answer)] – folded at the bottom of the live page (site.js, window.DMFaqTpl) + <noscript> + FAQPage."""
    url = f'{SITE}/{route}/'
    e = html.escape
    h1 = h1 or title  # visible name (H1, breadcrumb) when it differs from the search title
    faq_live = ''
    kz = KURZ.get(route)
    if kz and kz.get('ld'):
        extra_ld = (extra_ld or []) + [{'@context': 'https://schema.org', **kz['ld'], 'url': url, 'inLanguage': 'de', 'isAccessibleForFree': True,
                                        'author': {'@id': f'{SITE}/#dennis'}, 'provider' if kz['ld']['@type'] == 'Course' else 'publisher': {'@id': f'{SITE}/#org'}}]
        if kz['ld']['@type'] == 'Course':  # Google course snippet: name + description + provider; free, online (2026-12-21)
            extra_ld[-1] = {**extra_ld[-1], 'description': kz['ld'].get('description') or seo_desc(desc),
                            'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'EUR', 'category': 'Free'},
                            'hasCourseInstance': {'@type': 'CourseInstance', 'courseMode': 'online'}}
    if faq:
        extra_ld = (extra_ld or []) + [faq_ld(faq)]
        qa = ''.join(f'<p><strong>{e(q)}</strong><br>{e(a)}</p>' for q, a in faq)  # author line: under the H1 (dm-kurz-tpl)
        faq_live = (f'<template id="dm-faq-tpl" data-route="{route}"><details class="dm-more dm-area-faq"><summary>Kurz gefragt'
                    f'<small>{len(faq)} Fragen und Antworten</small></summary>{qa}</details></template>\n'
                    '<script>window.DMFaqTpl=document.getElementById("dm-faq-tpl")</script>\n')
        extra_html += '\n<h2>Kurz gefragt</h2>\n' + qa + '\n'
    # E-E-A-T/GEO: every page names the author (Person @id from index.html) and a dateModified
    # G7 (2026-12-19): with a fixed "Stand" (area-faq.json _kurz, game/book commit day) dateModified = that visible date,
    # not the day of the generator run (a build is no content check)
    # a FAQ answer with its own (newer) fact date counts too: /lid/ "25 Euro … Stand: 25.11.2026"
    mod = max([iso_day(kz['stand'])] + [iso_day(d) for _, a in (faq or []) for d in re.findall(r'Stand[^:]{0,30}: (\d\d\.\d\d\.\d{4})', a)]) if kz else MODIFIED
    ORG_REF = {'@type': 'EducationalOrganization', '@id': f'{SITE}/#org', 'name': 'Deutsch mit Dennis', 'url': f'{SITE}/'}
    extra_ld = [({**b, 'description': b.get('description') or seo_desc(desc), 'provider': b.get('provider') or ORG_REF}
                 if isinstance(b, dict) and b.get('@type') in ('LearningResource', 'Course') else b) for b in extra_ld or []]
    blocks = [with_modified(b, mod) for b in extra_ld]
    if not any(isinstance(b, dict) and 'author' in b and 'dateModified' in b and b.get('@type') != 'FAQPage' for b in blocks):
        blocks.append({'@context': 'https://schema.org', '@type': 'WebPage', '@id': url + '#webpage', 'url': url, 'name': title,
                       'inLanguage': 'de', 'isPartOf': {'@id': f'{SITE}/#website'}, 'author': {'@id': f'{SITE}/#dennis'},
                       'dateModified': mod})
    # short answer + author line for the rendered page (site.js page() puts it under the H1, aligns the H1 to the title)
    byline = f'<p class="small dm-byline">{BYLINE.format(e(kz["stand"]))}</p>' if kz else BYLINE_RUN
    kurz_live = (f'<template id="dm-kurz-tpl" data-route="{e(route)}"' + f' data-h1="{e(h1)}"' + '><div class="dm-kurz">'
                 + (f'<p class="dm-kurz-text">{e(kz["text"])}</p>' if kz else '') + byline + '</div></template>\n'
                 '<script>window.DMKurzTpl=document.getElementById("dm-kurz-tpl")</script>\n')
    d = APP
    # base address for all relative links/files + open the right section (keeps an extra #part: /lieder/#a1 -> #lieder/a1)
    # hub pages: the 3D picture next to the H1 is the largest element (LCP) – fetch it right away instead of after
    # core.js has drawn the page (same address as the <img> in site.js decorateHead, so it comes from the cache)
    art = HEAD_ART.get(route)
    pre = f'<link rel="preload" as="image" href="assets/3d/{art}.webp" fetchpriority="high">\n' if art else ''
    d = swap(d, r'<head>\n', '<head>\n<base href="/">\n' + pre + '<script>(function(){var h=location.hash.slice(1);'
             'history.replaceState(null,"","/#%s"+(h?"/"+h:""))})()</script>\n' % route)
    d = swap(d, r'<title>.*?</title>', f'<title>{e(seo_title(title))}</title>')
    d = swap(d, r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{e(seo_desc(desc))}">')
    ld = f'<script type="application/ld+json">{breadcrumbs(route, h1)}</script>' + ''.join(
        f'\n<script type="application/ld+json">{json.dumps(b, ensure_ascii=False)}</script>' for b in blocks)
    d = swap(d, r'<script type="application/ld\+json">.*?</script>', ld)
    d = swap(d, r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">')
    d = swap(d, r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">')
    d = swap(d, r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{e(title)}">')
    d = swap(d, r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{e(desc)}">')
    d = swap(d, r'<meta property="og:image" content="[^"]*">', f'<meta property="og:image" content="{SITE}/{img}">')
    # the long overview text (index.html <template id="dm-intro-tpl">) lives on /pruefung/ only (since 2026-12-04):
    # live block for site.js (folded in at the bottom of the exam page) + a <noscript> copy for crawlers without JavaScript
    live = route == 'pruefung'
    # static start page (index.html, first paint): only on the start page itself
    d = swap(d, r'<!--home:start-->.*?<!--home:end-->\n', '')
    d = swap(d, r'<!--intro:start-->.*?<!--intro:end-->\n', faq_live + kurz_live)
    if live:  # AEO/GEO (2026-12-19): after the <noscript> part, so crawlers without JavaScript read H1, short answer and blocks first
        d = swap(d, r'</noscript></main>', '</noscript>\n' + INTRO + '\n<script>window.DMIntro=document.getElementById("dm-intro")</script>\n</main>')
    cta_html = ''
    mcta = re.search(r'<!--cta-->.*?<!--/cta-->\n?', extra_html, re.S)
    if mcta:  # buy button right under h1 + description (above the fold on small phones)
        cta_html = mcta.group(0); extra_html = extra_html.replace(cta_html, '', 1)
    d = swap(d, r'<!--intro-noscript:start-->.*?<!--intro-noscript:end-->',
             f'<h1>{e(h1)}</h1>\n' + cta_html
             + (f'<p>{e(kz["text"])}</p>\n' if kz else f'<p>{e(desc)}</p>\n')
             + (f'<p class="small">{BYLINE.format(e(kz["stand"]))}</p>\n' if kz else f'{BYLINE_RUN}\n')
             + f'<p><a href="/#{route}">Weiter zu „{e(h1)}“</a></p>' + extra_html
             + ('\n' + INTRO_NS if live else ''))
    d = d.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- generated by tools/make-share-pages.py from index.html – do not edit -->', 1)
    path = os.path.join(R, route, 'index.html'); os.makedirs(os.path.dirname(path), exist_ok=True)
    write_page(path, d)
    return url

js = subprocess.run(['node', '-e', "global.window={};require('./site-data.js');console.log(JSON.stringify(window.DM.packages))"], cwd=R, capture_output=True, text=True)
P = json.loads(js.stdout)
O = 'assets/og'
card('Uhrzeit auf Deutsch: offiziell und im Alltag', '9:30 = neun Uhr dreißig = halb zehn. Regel, Bild-Uhr zum Anhören und Übungen mit Lösungen – A1, kostenlos.', os.path.join(R, O, 'uhrzeit.jpg'), kicker='Grammatik A1 · Deutsch mit Dennis')  # preview for /grammatik/uhrzeit/ (make-learn-pages.py)
card('Deutsch lernen mit Dennis', 'Kostenlose Übungen von A0 bis B2 Beruf: Sprechen, Schreiben, Hören, DTZ- und B2-Training, Lieder. Ohne Anmeldung.', os.path.join(R, O, 'start.jpg'), kicker='DTZ-Prüfer · telc-Prüfer · vom BAMF zugelassene Lehrkraft')
# area preview pictures for the readable pages (make-learn-pages.py / make-seo-pages.py use them when they exist), 2026-12-21
card('Deutsche Grammatik üben: Regeln und Übungen', 'Verben, Zeiten, Artikel, Fälle und Sätze von A1 bis B2 – einfache Regel, Beispiele, typische Fehler und Übungen mit Lösungen. Kostenlos.',
     os.path.join(R, O, 'grammatik.jpg'), kicker='Grammatik A1–B2 · Deutsch mit Dennis')
card('Deutsch-Lektionen A1 bis B2', 'Lektionen für Alltag und Beruf: Wörter, Grammatik und Übungen mit Lösungen in jeder Lektion. Kostenlos, ohne Anmeldung.',
     os.path.join(R, O, 'lektion.jpg'), kicker='Lektionen · Deutsch mit Dennis')
card('Kurstagebuch Integrationskurs A1', 'Jeder Kurstag zum Nachlesen: Wörter, Redemittel und Regeln mit Übersetzungen in 8 Sprachen, Übungen für das Handy. Kostenlos.',
     os.path.join(R, O, 'kurstagebuch.jpg'), kicker='Kurstagebuch · Deutsch mit Dennis')
for _lv in ('A1', 'A2', 'B1', 'B2', 'C1'):
    card(f'Deutsch lernen mit Liedern {_lv}', 'Eigene Lieder zum Mitsingen – jedes mit Liedtext, wichtigen Wörtern und Lückentext. Kostenlos.',
         os.path.join(R, O, f'lieder-{_lv.lower()}.jpg'), kicker=f'Lieder {_lv} · Deutsch mit Dennis')
GAMES = json.loads(subprocess.run(['node', os.path.join(R, 'tools', 'spiele-meta.js')], cwd=R, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
N_SONGS = int(subprocess.run(['node', '-e', "global.window={};require('./lieder-data.js');console.log(window.DM.songs.length)"], cwd=R, capture_output=True, text=True, check=True).stdout)
SECTIONS = [
    ('lernpakete', 'Shop: PDF-Dateien und gedruckte Bücher zum Deutschlernen', 'PDF-Dateien per E-Mail: Lernpakete für DTZ, B2 Beruf, „Leben in Deutschland“ und Lehrkräfte. Gedruckte Bücher bei Amazon: Sie kommen mit der Post.'),
    ('lieder', 'Deutsch lernen mit Liedern: A1 bis C1', f'Deutsch lernen mit Musik: {N_SONGS} eigene Lieder von A1 bis C1 mit Liedtext, Wortschatz, Aufgaben und Lösungen. Hör zu und sing mit – kostenlos.'),
    ('pruefung', 'B1 und B2 Prüfung üben: DTZ, telc, DTB', 'Kostenlose Modelltests für DTZ, Leben in Deutschland, telc B1/B2 und DTB B1/B2 auf einen Blick – schriftlich oder mündlich starten, mit Uhr und Lösungen.'),
    ('dtz-30-tage', 'DTZ Prüfung vorbereiten: 30-Tage-Lernplan', 'Lernplan für den Deutsch-Test für Zuwanderer: 30 Tage, täglich 20–40 Minuten, drei komplette Probeprüfungen mit Uhr. Kostenlos, von einem DTZ-Prüfer.'),
    ('b2-30-tage', 'B2 Prüfung vorbereiten: 30-Tage-Lernplan', 'Lernplan für telc Deutsch B2 oder DTB B2: 30 Tage, meist 30–60 Minuten täglich, Einstiegstest und Generalprobe mit Uhr. Kostenlos, von einem telc-Prüfer.'),
    ('b2-woerter', 'B2-Wörter nach Prüfungsthemen: Karteikarten', '216 Karteikarten für telc Deutsch B2 und DTB B2 in 8 Themen – Arbeit, Kunden, Behörden, Wohnen, Gesundheit, Medien, Umwelt, Bildung. Mit Artikel, Plural, Beispielsatz und Vorlesen. Kostenlos.'),
    ('b1-30-tage', 'B1 Prüfung vorbereiten: 30-Tage-Lernplan', 'Lernplan für telc Deutsch B1 oder DTB B1: 30 Tage, meist 30–60 Minuten täglich, Einstiegstest und Generalprobe mit Uhr. Kostenlos, von einem telc-Prüfer.'),
    ('b1-woerter', 'B1-Wörter nach Prüfungsthemen: Karteikarten', 'Karteikarten für telc Deutsch B1 und DTB B1 in 8 Themen – Arbeit, Wohnen, Gesundheit, Lernen, Reisen, Reklamation, Medien, Umwelt. Mit Artikel, Plural, Beispielsatz und Vorlesen. Kostenlos.'),
    ('sprachbausteine', 'Sprachbausteine üben: telc B2 und DTB B2', 'Lückentexte im Stil von telc Deutsch B2 und DTB B2: Grammatik, Konnektoren und feste Verbindungen, mit sofortiger Kontrolle und Erklärung. Kostenlos.'),
    ('telc-b2-sprechen', 'Sprechen üben für telc Deutsch B2', 'Mündliche Prüfung telc B2 üben: Präsentation, Diskussion und gemeinsam etwas planen – mit immer neuen Aufgaben, Timer, Redemitteln und Checkliste. Kostenlos.'),
    ('dtz-woerter', 'DTZ-Wörter nach Prüfungsthemen: Karteikarten', 'Karteikarten für den DTZ (A2–B1) in 8 Themen, zum Beispiel Wohnen, Arbeit, Ämter und Gesundheit. Mit Beispielsatz und Vorlesen, kostenlos.'),
    ('a1-woerter', 'A1-Wörter nach Alltagsthemen: Karteikarten', 'Die ersten wichtigen Wörter auf Deutsch als Karteikarten: Familie, Wohnen, Essen, Einkaufen, Stadt, Arbeit, Gesundheit, Freizeit. Mit Artikel, Plural, Beispielsatz und Vorlesen. Kostenlos.'),
    ('simulation', 'Modelltest online: DTZ, telc B1, DTB, B2', 'Prüfungen online üben: DTZ, Leben in Deutschland, telc B1, DTB B1, telc B2 und DTB B2 mit echter Zeit, Punkten, Bestehensregel und Lösungen. Kostenlos.'),
    ('vorbereitung', 'Prüfung vorbereiten: telc B1, telc B2, DTB', 'Aufbau, Strategien und typische Fallen für jeden Prüfungsteil bei telc B1, telc B2 und DTB, mit Mini-Übungen, Redemitteln und 4-Wochen-Lernplan.'),
    ('ueben', 'Deutsch üben: Grammatik, Wörter, Sprechen, Schreiben, Hören', 'Fünf Bereiche zum Üben: Grammatik, Wörter und Verben, Sprechen, Schreiben, Hören und Diktat – mit sofortiger Rückmeldung, kostenlos, ohne Anmeldung.'),
    ('hoeren', 'Hörverstehen üben: DTZ, DTB B1 und B2 online', 'Hörtexte mit Aufgaben wie in der Prüfung: Ansagen, Mailbox, Gespräche und Durchsagen für DTZ, DTB B1 und B2. Kostenlos, mit natürlicher Stimme.'),
    ('lesen', 'Deutsch lesen: 16 Lesebücher A1–C1 und Lesetraining', '16 kostenlose Lesebücher A1–C1 mit Übungen und PDF, 10 mit Übersetzung in 8 Sprachen, 12 als Hörbuch. Dazu Lesetraining wie im DTZ und DTB.'),
    ('spiele', 'Deutsch lernen mit Spielen: Lernspiele A1–C1', f'{len(GAMES)} kostenlose Lernspiele: der, die, das, Satzbau, Uhrzeit, Verben, Einbürgerungstest und Spiele mit Geschichte – auf dem Handy, ohne Anmeldung.'),
    ('bild', 'Bildbeschreibung DTZ: Beispiele, Redemittel', 'Bild beschreiben im DTZ (Sprechen Teil 2): vier Beispiele mit Musterbeschreibung, Redemittel, Übungen zu Adjektiven und Relativsätzen. Kostenlos.'),
    ('challenge', 'Tages-Challenge: 10 Aufgaben, jeden Tag neu', 'Artikel, Verben, Satzbau, Wortschatz und „Leben in Deutschland“ – 3 Minuten am Tag. Wie lang wird deine Lernserie?'),
    ('diktat', 'Deutsch Diktat online üben: A1 bis B2', 'Diktat für Deutschlernende: Sätze von A1 bis B2 hören, schreiben und sofort kontrollieren – für B1 und B2 auch mit Mikrofon. Kostenlos, ohne Anmeldung.'),
    ('berufe', 'Berufe auf Deutsch A1: Liste mit Artikel und Plural', 'Was sind Sie von Beruf? 30 Berufe auf Deutsch für A1 mit der/die, Plural, Arbeitsort und Beispielsatz – mit Ton, Dialog und Quiz. Kostenlos.'),
    ('verben', 'Unregelmäßige Verben: Liste mit Perfekt', '132 unregelmäßige Verben von A1 bis B2 mit Präsens, Präteritum, Perfekt (haben oder sein) und Beispielsatz – mit Suche und Quiz. Kostenlos.'),
    ('lid', 'Leben in Deutschland Test & Einbürgerungstest: 310 Fragen', 'Kostenlos üben für den Einbürgerungstest und den Test „Leben in Deutschland“: alle 310 Fragen mit Lösung, Lernmodus und Testsimulation mit 33 Fragen.'),
    ('ueber-mich', 'Dennis Prudnikau: DaZ-Lehrer und Prüfer', 'Dennis Prudnikau: Deutschlehrer seit 2017, Prüfer für DTZ, telc und DTB, vom BAMF zugelassene Lehrkraft für Integrations- und Berufssprachkurse.'),
    # app sections that had no crawlable address before (2026-11-22); readable content: see EXTRA['kahoot'] … below
    ('kahoot', 'Kahoot Deutsch: Quiz für A1, DTZ und LiD', 'Kostenlose Kahoot-Quiz zum Deutschlernen: A1-Grammatik, DTZ Bild beschreiben und gemeinsam planen, Leben in Deutschland. Allein üben oder im Kurs spielen.'),
    ('videos', 'Deutsch lernen mit Videos: Erklärvideos', 'Kurze Erklärvideos von Dennis: der, die, das, Grammatik, DTZ und B1-Prüfung, Leben in Deutschland. Kostenlos auf YouTube, nach Thema sortiert.'),
    ('witz', 'Witz des Tages: deutsche Witze mit Erklärung', 'Jeden Tag ein neuer deutscher Witz mit Niveau und einer Erklärung in einfachem Deutsch: Warum ist das lustig? Mit Übersetzung in viele Sprachen.'),
    ('mikula', 'Mikula lernt Deutsch: typische Fehler', 'Mikula kommt aus dem Jahr 1024 und macht typische Fehler auf Deutsch. Findest du den Fehler? Jede Folge mit richtiger Lösung und kurzer Regel.'),
]
# readable content (<noscript>) for app sections that are otherwise empty without JavaScript: data read from the app files
NODE = r"""
const fs=require('fs'),vm=require('vm');const c={console:{log(){}}};c.window=c;c.DM={};c.localStorage={getItem(){return null},setItem(){}};vm.createContext(c);
for(const f of ['b2','b1','dtz','a1','c1'])vm.runInContext(fs.readFileSync(f+'-woerter-data.js','utf8'),c);
vm.runInContext(fs.readFileSync('b2-30.js','utf8').replace('const PLANS = {','const PLANS = DM.__b2plans = {'),c);
vm.runInContext(fs.readFileSync('b1-30.js','utf8').replace('const PLANS = {','const PLANS = DM.__b1plans = {'),c);
const W=c.DM.woerter||{};
process.stdout.write(JSON.stringify({words:c.DM.b2Woerter||null,plans:c.DM.__b2plans||null,plans1:c.DM.__b1plans||null,w:{'b1-woerter':W.b1,'dtz-woerter':W.dtz,'a1-woerter':W.a1,'c1-woerter':W.c1}}));
"""
X = json.loads(subprocess.run(['node', '-e', NODE], cwd=R, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
esc = html.escape


def real_href(h):
    """app route (#lektion/x) or file -> real address when a readable page exists, else the app address."""
    if not h.startswith('#'):
        return '/' + h.lstrip('/')
    r = h[1:].split('/')
    if r[0] not in ('ueben', 'kurs') and os.path.exists(os.path.join(R, *r, 'index.html')):
        return '/' + '/'.join(r) + '/'
    return '/' + h


def plan_html(P, key):
    out = f'<h2 id="{key}">Lernplan {esc(P["name"])}</h2>\n<p>{esc(P["lead"])}</p>\n'
    ranges = [(0, 7), (7, 14), (14, 21), (21, 28), (28, 30)]
    for (w, sub), (a, b) in zip(P['weeks'], ranges):
        out += f'<h3>{esc(w)}: {esc(sub)}</h3>\n<ol start="{a + 1}">'
        for d in range(a, min(b, len(P['days']))):
            t, tasks, tip = P['days'][d]
            out += (f'<li><b>Tag {d + 1}: {esc(t)}</b> (ca. {sum(x[2] for x in tasks)} Min.)<ul>'
                    + ''.join(f'<li><a href="{esc(real_href(h))}">{esc(l)}</a> – {m} Min.</li>' for l, h, m in tasks)
                    + f'</ul>Tipp: {esc(tip)}</li>\n')
        out += '</ol>\n'
    return out


EXTRA, EXTRA_LD = {}, {}
if X.get('plans'):
    PL = X['plans']
    EXTRA['b2-30-tage'] = ('\n<p>Wähle deine Prüfung: <a href="/b2-30-tage/#telc">telc Deutsch B2</a> oder <a href="/b2-30-tage/#dtb">DTB B2</a>. '
                           'Aufbau und Strategien: <a href="/vorbereitung/telc-b2/">telc B2</a> · <a href="/vorbereitung/dtb-b2/">DTB B2</a>.</p>\n'
                           + ''.join(plan_html(PL[k], k) for k in ('telc', 'dtb') if k in PL))
    EXTRA_LD['b2-30-tage'] = [{
        '@context': 'https://schema.org', '@type': 'Course', 'name': 'B2 in 30 Tagen: Lernplan für telc Deutsch B2 und DTB B2',
        'description': 'Kostenloser Lernplan für 30 Tage: meist 30–60 Minuten am Tag, Einstiegstest Teil für Teil, Lesen, Hören, Schreiben, Sprechen, Wortschatz und Generalprobe mit Uhr.',
        'url': f'{SITE}/b2-30-tage/', 'inLanguage': 'de', 'educationalLevel': 'B2', 'isAccessibleForFree': True,
        'provider': {'@type': 'EducationalOrganization', '@id': f'{SITE}/#org', 'name': 'Deutsch mit Dennis', 'url': f'{SITE}/'},
        'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'EUR', 'category': 'Free'},
        'hasCourseInstance': {'@type': 'CourseInstance', 'courseMode': 'online', 'courseWorkload': 'P30D'}}]
if X.get('plans1'):
    PL = X['plans1']
    EXTRA['b1-30-tage'] = ('\n<p>Wähle deine Prüfung: <a href="/b1-30-tage/#telc">telc Deutsch B1</a> oder <a href="/b1-30-tage/#dtb">DTB B1</a>. '
                           'Für den DTZ gibt es einen eigenen Plan: <a href="/dtz-30-tage/">DTZ in 30 Tagen</a>. '
                           'Aufbau und Strategien: <a href="/vorbereitung/telc-b1/">telc B1</a> · <a href="/vorbereitung/dtb-b1/">DTB B1</a>.</p>\n'
                           + ''.join(plan_html(PL[k], k) for k in ('telc', 'dtb') if k in PL))
plain = lambda t: re.sub(r'<[^>]+>', '', t)


def words_html(W, more):
    # C1 has no PDF yet; its entries carry a short German explanation e (shown before the example sentence)
    return ((f'\n<p>{W.get("pdfWords", "Alle Wörter")} auch als <a href="/{esc(W["pdf"])}">Wortliste zum Ausdrucken (PDF)</a>. {more}</p>\n' if W.get('pdf') else f'\n<p>{more}</p>\n')
            + ''.join(f'<h2>{esc(t["name"])} ({len(t["words"])} {"Redemittel" if t["words"][0]["k"] == "R" else "Wörter"})</h2>\n<ul>'
                      + ''.join(f'<li><b>{esc(plain(w["w"]))}</b>{" (" + esc(plain(w["f"])) + ")" if w.get("f") else ""}: {esc(w["e"]) + " – " if w.get("e") else ""}{esc(w.get("b", ""))}</li>' for w in t['words'])
                      + '</ul>\n' for t in W['themes']))


if X.get('words'):
    EXTRA['b2-woerter'] = words_html(X['words'], 'Mehr für B2: <a href="/niveau/b2/">alles für B2</a> · <a href="/ueben/sprechen/b2/">Sprechaufgaben B2</a> · <a href="/beruf-b2/">Deutsch im Beruf B2</a> · <a href="/spiele/karteikarten/">Diese Wörter als Karteikarten wischen</a>.')
MORE = {'b1-woerter': 'Mehr für B1: <a href="/niveau/b1/">alles für B1</a> · <a href="/b1-30-tage/">B1 in 30 Tagen</a> · <a href="/spiele/karteikarten/">Diese Wörter als Karteikarten wischen</a>.',
        'dtz-woerter': 'Mehr für den DTZ: <a href="/dtz-30-tage/">DTZ in 30 Tagen</a> · <a href="/niveau/a2/">alles für A2</a> · <a href="/spiele/karteikarten/">Diese Wörter als Karteikarten wischen</a>.',
        'c1-woerter': 'Lesebücher C1: <a href="/lesen/buch/c1/">Lebenswege am Holunderhof</a> · <a href="/lesen/buch/ck-c1/">Letzte Runde?</a> · <a href="/lesen/buch/fb-c1/">Was niemand abholt</a> · <a href="/lesen/buch/fe-c1/">In Ihrem Namen</a>. Mehr Wörter: <a href="/b2-woerter/">B2-Wörter</a> · <a href="/spiele/karteikarten/">Diese Wörter als Karteikarten wischen</a>.',
        'a1-woerter': 'Mehr für Anfänger: <a href="/niveau/a1/">alles für A1</a> · <a href="/berufe/">Berufe A1 mit der/die und Plural</a> · <a href="/niveau/a0/">ganz neu anfangen (A0)</a> · <a href="/spiele/karteikarten/">Diese Wörter als Karteikarten wischen</a>.'}
for r, W in (X.get('w') or {}).items():
    if W:
        EXTRA[r] = words_html({**W, 'pdfWords': '200 dieser Wörter'} if r == 'c1-woerter' else W, MORE[r])   # the C1 PDF lacks the 25 phrases from the reading book
# C1 word page (#c1-woerter, 2026-12-18): counts and theme names come from c1-woerter-data.js
_C1 = (X.get('w') or {}).get('c1-woerter')
if _C1:
    _c1n = sum(len(t['words']) for t in _C1['themes'])
    SECTIONS.append(('c1-woerter', 'C1-Wörter nach Themen: Karteikarten',
                     f'{_c1n} C1-Karteikarten in {len(_C1["themes"])} Themen: Arbeit, Wissenschaft, Politik, Umwelt, Medien, Recht, '
                     'Konnektoren, Redemittel – mit Erklärung, kostenlos.'))
# --- learning games: one readable page per game (/spiele/<id>/) ---
# search phrase in front of the game name: what learners type into Google
GAME_KW = {
    'artikel': 'der, die, das üben', 'endungen': 'Adjektivendungen üben', 'satzbau': 'Satzbau und Wortstellung üben',
    'uhrzeit': 'Uhrzeit auf Deutsch lernen', 'zahlen': 'Zahlen auf Deutsch hören', 'verben': 'Perfekt und Partizip II üben',
    'wowohin': 'Wechselpräpositionen üben', 'memory': 'Deutsch-Wortschatz A1–A2', 'dialog': 'Deutsch sprechen im Alltag',
    'brief': 'DTZ Brief schreiben üben', 'planen': 'DTZ Sprechen Teil 3 üben', 'b2-nvv': 'Nomen-Verb-Verbindungen üben',
    'b2-praep': 'Verben mit Präpositionen üben', 'b2-konnektor': 'Konnektoren üben', 'b2-redemittel': 'Redemittel B2 Beruf',
    'b2-nominal': 'Nominalstil üben', 'b1-telefon': 'Telefonieren im Beruf üben', 'b1-stil': 'Formelle E-Mail schreiben üben',
    'tagesmix': 'B2-Prüfung täglich üben', 'lid-pruefung': 'Einbürgerungstest Quiz', 'lid-zeitstrahl': 'Deutsche Geschichte üben',
    'lid-staat': 'Politik in Deutschland üben', 'alltag-formular': 'Formulare ausfüllen üben',
    'berufe-a1': 'Berufe auf Deutsch üben',
    # 2026-12-21: every game title names a search word + "üben"/"Spiel"
    'alltag-sprint': 'Wortschatz Alltag üben', 'alltag-wo': 'Orte auf Deutsch üben', 'b1-bereiche': 'Wortschatz Beruf üben',
    'b2-ablauf': 'Arbeitsabläufe auf Deutsch üben', 'b2-recht': 'Arbeitsrecht in Deutschland üben',
}
GAME_OG = {'berufe-a1': 'berufe.jpg', 'karteikarten': 'karteikarten.jpg'}  # own preview image instead of spiele.jpg
_kk_n = sum(v['n'] for v in json.load(open(os.path.join(R, 'spiele', 'karten', 'index.json'), encoding='utf-8'))['levels'].values())
card('Wörter wischen: Karteikarten A1–C1', f'{_kk_n} deutsche Vokabeln mit Artikel, Plural und Beispielsatz. Nach rechts: kann ich. Nach links: noch mal. Kostenlos.',
     os.path.join(R, O, 'karteikarten.jpg'), kicker='Lernspiel · Deutsch mit Dennis')
# games with a clock that offer "In Ruhe – ohne Uhr"; games without the button "Nur meine Fehler üben"
# (same lists as TIMED + STOPWATCH and NO_BUTTON in tools/qa/practice.py)
GAME_CALM = {'alltag-sprint', 'alltag-wo', 'alltag-formular', 'b2-nvv', 'b2-redemittel', 'b2-recht', 'artikel', 'verben', 'endungen', 'memory', 'lid-zeitstrahl', 'b2-ablauf',
             'b1-bereiche', 'b1-stil', 'b2-konnektor', 'b2-nominal', 'b2-praep', 'lid-pruefung', 'lid-staat'}
GAME_NO_PRACTICE = {'memory', 'karteikarten', 'lino'}
GAME_DESC = {'satzbau': 'Satzbau üben von A1 bis B1: Wortkarten ordnen und sofort sehen, ob die Wortstellung richtig, möglich oder falsch ist. Kostenlos, ohne Anmeldung.'}
# readable text for crawlers only (<noscript>), no extra block in the game
GAME_EXTRA = {'satzbau': """<h3>Was bedeuten Grün und Gelb?</h3>
<p>Im Deutschen ist oft mehr als eine Reihenfolge möglich. Grün heißt: Der Satz ist richtig und üblich. Gelb heißt: Der Satz ist grammatisch möglich, aber selten oder stark betont. Das Spiel nennt dann den Grund und den üblichen Satz.</p>
<p>Die Regeln dazu: <a href="/antworten/wortstellung-deutscher-satz/">Wo steht das Verb im deutschen Satz?</a> · <a href="/grammatik/wortstellung/">Verb auf Platz 2</a> · <a href="/grammatik/a2-weil-denn/">weil und denn</a> · <a href="/grammatik/a2-dass-wenn/">dass und wenn</a></p>
"""}
GAME_BACK = {'berufe-a1': ('/berufe/', 'Zuerst die Liste: Berufe mit Artikel und Plural')}
CAT_TXT = {'basis': 'Wörter und Grammatik', 'alltag': 'Alltag: Reisen, Einkaufen, Ämter', 'dtz': 'Prüfung DTZ',
           'b2': 'Beruf und Prüfung B1–B2', 'lid': 'Test „Leben in Deutschland“ und Einbürgerungstest', 'abenteuer': 'Abenteuer'}
NEXT_TXT = {'basis': [('/grammatik/', 'Grammatik üben'), ('/challenge/', 'Tages-Challenge')],
            'alltag': [('/hoeren/', 'Hörverstehen üben'), ('/pruefung/', 'Prüfungstraining')],
            'dtz': [('/dtz-30-tage/', 'DTZ in 30 Tagen'), ('/simulation/dtz/', 'DTZ-Probeprüfung')],
            'b2': [('/sprachbausteine/', 'Sprachbausteine üben'), ('/b2-30-tage/', 'B2 in 30 Tagen')],
            'lid': [('/lid/', 'Alle 310 Fragen'), ('/pruefungsinfo/lid/', 'Infos zum Test')],
            'abenteuer': [('/spiele/', 'Alle Lernspiele'), ('/challenge/', 'Tages-Challenge')]}


def game_title(g):
    if g['id'] == 'artikel':  # keyword + game name would say "der, die, das" twice
        return f"Der, die, das üben: Artikel-Spiel {g['level']}"
    kw = GAME_KW.get(g['id'])
    t = f"{kw}: {g['title']}" if kw and len(kw) + len(g['title']) < 52 else (g['title'] if not kw else kw + ' – Lernspiel')
    if not re.search(r'[Ss]piel|[Üü]b|Quiz', t) and len(t) + len(' – Lernspiel') < 60:
        t += ' – Lernspiel'
    return t


def game_desc(g):
    """meta description: own text or game text + the longest ending that fits (no cut "…" in the search result)"""
    if g['id'] in GAME_DESC:
        return GAME_DESC[g['id']]
    for end in ('kostenlos, ohne Anmeldung, auch auf dem Handy und am Computer.', 'kostenlos, ohne Anmeldung, auch auf dem Handy.', 'kostenlos, ohne Anmeldung.', 'kostenlos.'):
        d = f"{g['desc']} Lernspiel {g['level']}: {end}"
        if len(d) <= 154:
            break
    return d


def game_html(g):
    same = [o for o in GAMES if o['cat'] == g['cat'] and o['id'] != g['id']]
    out = f'<h2>So spielst du „{esc(g["title"])}“</h2>\n<p>{esc(g["intro"] or g["desc"])}</p>\n'
    out += f'<p><b>Niveau:</b> {esc(g["level"])} · <b>Bereich:</b> {esc(CAT_TXT.get(g["cat"], ""))} · kostenlos, ohne Anmeldung, auch auf dem Handy.</p>\n'
    if g['options']:
        out += '<h3>Varianten</h3>\n<ul>' + ''.join(f'<li>{esc(o)}</li>' for o in g['options']) + '</ul>\n'
    how = (['Du spielst mit Uhr oder in Ruhe ohne Uhr.'] if g['id'] in GAME_CALM else []) + (['Nach der Runde kannst du nur deine Fehler noch einmal üben.'] if g['id'] not in GAME_NO_PRACTICE else [])
    if how:
        out += f'<p>{" ".join(how)}</p>\n'
    out += GAME_EXTRA.get(g['id'], '')
    if g['id'] in GAME_BACK:
        out += f'<p><a href="{GAME_BACK[g["id"]][0]}">{esc(GAME_BACK[g["id"]][1])}</a></p>\n'
    out += f'<p><a href="/#spiele/{g["id"]}">▶ Jetzt spielen</a></p>\n'
    if same:
        out += '<h3>Ähnliche Spiele</h3>\n<ul>' + ''.join(f'<li><a href="/spiele/{o["id"]}/">{esc(o["title"])}</a> ({esc(o["level"])})</li>' for o in same) + '</ul>\n'
    out += '<p>Danach weiter: ' + ' · '.join(f'<a href="{h}">{esc(t)}</a>' for h, t in NEXT_TXT.get(g['cat'], [])) + '</p>\n'
    if g['cat'] == 'lid':
        out += '<p>Die Fragen stammen aus dem öffentlichen Fragenkatalog des BAMF. Diese Website ist nicht vom BAMF.</p>\n'
    return out


def game_ld(g):
    return [{'@context': 'https://schema.org', '@type': 'LearningResource', 'name': g['title'], 'description': seo_desc(g['desc'] or g['intro']),
             'url': f'{SITE}/spiele/{g["id"]}/', 'inLanguage': 'de', 'isAccessibleForFree': True, 'learningResourceType': 'Lernspiel',
             'educationalLevel': g['level'], 'teaches': GAME_KW.get(g['id'], g['title']),
             'author': {'@type': 'Person', '@id': f'{SITE}/#dennis', 'name': 'Dennis Prudnikau', 'url': f'{SITE}/ueber-mich/'},
             'provider': {'@type': 'EducationalOrganization', '@id': f'{SITE}/#org', 'name': 'Deutsch mit Dennis', 'url': f'{SITE}/'}}]


# --- extra SEO/AEO/GEO text for the three story games (facts only: taken from the game files / desc) ---
GAME_SEO = {
    'lino': {
        'title': 'Deutsch lernen mit Spiel: Lino läuft',
        'desc': 'Kostenloses Deutsch-Spiel A1–C1: Jump’n’Run mit 18 Welten, auch DTZ-Training. An jedem Tor löst du eine Deutschfrage. Ohne Anmeldung, auch auf dem Handy.',
        'lead': 'Lino läuft ist ein kostenloses Jump’n’Run zum Deutschlernen für Niveau A1 bis C1. Es läuft im Browser, ohne Anmeldung und ohne App.',
        'faq': [
            ('Was ist „Lino läuft“?', 'Ein kostenloses Jump’n’Run-Lernspiel von Deutsch mit Dennis. Deine Figur läuft von selbst; du springst über Lücken und Fehlerkäfer und löst an jedem Tor eine Deutschfrage.'),
            ('Für welches Niveau ist das Spiel?', 'Für A1 bis C1. Es gibt 18 Welten, die Fragen steigen mit dem Niveau. Eine Welt heißt „DTZ-Training“ (A2–B1): Sprache üben mit Briefen, Durchsagen und Gesprächen – eine Übung, kein offizieller Test.'),
            ('Was übe ich damit?', 'Deutschfragen an den Toren, darunter Hören, Satzbau und der/die/das. Nach einer falschen Antwort erklärt das Spiel kurz, warum sie nicht passt, und stellt die Frage später noch einmal. Am Ende wartet ein Fehlermonster.'),
            ('Gibt es einen leichteren Modus?', 'Ja. Im Modus „Entspannt“ kosten nur falsche Antworten ein Herz, Stürze und Käfer nicht. Du stellst ihn auf der Weltkarte ein.'),
            ('Kostet das Spiel etwas oder brauche ich ein Konto?', 'Nein. Das Spiel ist kostenlos und braucht keine Anmeldung. Es läuft im Browser auf Handy und Computer.'),
            ('Gibt es jeden Tag etwas Neues?', 'Ja, jeden Tag gibt es einen neuen Tageslauf. Mit gesammelten Münzen kannst du im Shop einkaufen; dazu gibt es Abzeichen.'),
        ]},
    'nid': {
        'title': 'Deutsch lernen mit Geschichte: Neu in Deutschland',
        'desc': 'Kostenloses Story-Spiel A1–C1: 8 Kapitel in der Stadt Lindenfeld – Briefe lesen, Formulare ausfüllen, telefonieren. Ohne Anmeldung, auch am Handy.',
        'lead': 'Neu in Deutschland ist ein kostenloses Story-Spiel zum Deutschlernen (A1 bis C1): Du ziehst in die Stadt Lindenfeld und erlebst echte Situationen vom ersten „Guten Tag“ bis zum Widerspruch beim Amt.',
        'faq': [
            ('Was ist „Neu in Deutschland“?', 'Ein kostenloses Lernspiel als Geschichte in 8 Kapiteln. Du ziehst neu in die Stadt Lindenfeld und entscheidest, was du sagst.'),
            ('Für welches Niveau ist es?', 'Kapitel 1 ist A1, das letzte Kapitel C1. Anfänger beginnen vorn, Fortgeschrittene springen direkt zu ihrem Niveau.'),
            ('Was übe ich in den Kapiteln?', 'Du telefonierst, liest Briefe, füllst Formulare aus, baust Sätze und sammelst wichtige Dokumente in deinem Ordner.'),
            ('Brauche ich ein Konto oder muss ich zahlen?', 'Nein. Das Spiel ist kostenlos, ohne Anmeldung und läuft im Browser auf Handy und Computer.'),
            ('Wird mein Fortschritt gespeichert?', 'Ja, auf deinem eigenen Gerät im Browser (localStorage). Es gibt keine Anmeldung und keinen Server-Account.'),
        ]},
    'mikula': {
        'title': 'Deutsch lernen mit Mikula: Spiel für A1–B1',
        'desc': 'Kostenloses Deutsch-Spiel A1–B1: Mikula aus dem Jahr 1024 braucht Zeitkristalle. 6 Orte wie Bahnhof, Supermarkt, Post. Ohne Anmeldung.',
        'lead': 'Mikula sucht den Weg nach Hause ist ein kostenloses Lernspiel für Deutsch A1 bis B1: Mikula, ein Bauer aus dem Jahr 1024, braucht 10 Zeitkristalle für seine kaputte Zeitmaschine.',
        'faq': [
            ('Worum geht es im Mikula-Spiel?', 'Mikulas Zeitmaschine ist kaputt. Er braucht 10 Zeitkristalle. An jeder Station löst du Aufgaben und bekommst einen Kristall und eine Liste „Neue Wörter“.'),
            ('Welche Orte gibt es?', 'Am Bahnhof, im Supermarkt, im Jobcenter, bei der Post, in der Bäckerei und beim Müll trennen. Weitere Stationen sind noch geheim.'),
            ('Für welches Niveau ist das Spiel?', 'Du wählst A1, A2 oder B1 auf der Karte. Pro Station und Niveau gibt es 6 Aufgaben.'),
            ('Ist Mikula eine echte Person?', 'Nein. Mikula ist eine KI-Figur; Bilder und Stimmen sind KI-generiert.'),
            ('Kostet das Spiel etwas?', 'Nein. Es ist kostenlos, braucht keine Anmeldung und läuft im Browser auf Handy und Computer.'),
        ]},
}

# "Wörter wischen" (spiele/karteikarten.js): facts from the built cards (tools/build-karten.py) - levels, counts, 15 sample words each
KK = json.load(open(os.path.join(R, 'spiele', 'karten', 'index.json'), encoding='utf-8'))['levels']
KK_LV = [l for l in ('a1', 'a2', 'b1', 'b2', 'c1') if l in KK]
KK_RANGE = f'{KK_LV[0].upper()}–{KK_LV[-1].upper()}'
KK_PAGES = {'a1': ('/a1-woerter/', 'A1-Wörter nach Alltagsthemen'), 'a2': ('/dtz-woerter/', 'DTZ-Wörter (A2)'), 'b1': ('/b1-woerter/', 'B1-Wörter nach Prüfungsthemen'), 'b2': ('/b2-woerter/', 'B2-Wörter nach Prüfungsthemen'), 'c1': ('/c1-woerter/', 'C1-Wörter nach Themen')}


def kk_html():
    out = ''
    for l in KK_LV:
        cards = json.load(open(os.path.join(R, 'spiele', 'karten', l + '.json'), encoding='utf-8'))['cards']
        words = [re.sub(r'</?[a-z]+>', '', c['w']) for c in cards[::max(1, len(cards) // 15)][:15]]
        out += (f'<h2>Wörter für {l.upper()}{" (Alltag + DTZ)" if l == "a2" else ""}: {len(cards)} Karteikarten</h2>\n<p>Beispiele: {esc(", ".join(words))}.</p>\n'
                + (f'<p>Als Liste mit Themen{" und deutscher Erklärung (noch ohne PDF)" if l == "c1" else " und PDF"}: <a href="{KK_PAGES[l][0]}">{esc(KK_PAGES[l][1])}</a> · <a href="/#spiele/karteikarten/{l}">▶ {l.upper()} wischen</a></p>\n' if l in KK_PAGES
                   else f'<p>Mit deutscher Erklärung auf jeder Karte (ohne Übersetzung) · <a href="/#spiele/karteikarten/{l}">▶ {l.upper()} wischen</a></p>\n'))
    return out + answer_html('karteikarten')


GAME_SEO['karteikarten'] = {
    'title': f'Vokabeln lernen mit Karteikarten {KK_RANGE}: Wörter wischen',
    'desc': f'Deutsche Vokabeln {KK_RANGE} mit Karteikarten wischen: {sum(KK[l]["n"] for l in KK_LV)} Karteikarten mit Artikel, Plural und Beispielsatz, Wiederholung nach Plan. Kostenlos, ohne Anmeldung.',
    'lead': f'„Wörter wischen“ ist ein kostenloses Karteikarten-Spiel für deutsche Vokabeln {KK_RANGE}: Wisch nach rechts, was du kannst, nach links, was du noch übst. Wörter, die du noch übst, kommen in der Runde und an den nächsten Tagen wieder.',
    'faq': [
        ('Wie funktioniert das Wischen?', 'Tippe auf die Karte, dann siehst du Artikel, Plural oder Formen und einen Beispielsatz. Nach rechts wischen heißt „Kann ich“, nach links „Noch mal“. Es gibt auch Knöpfe und Tasten (Pfeil links und rechts).'),
        ('Wie viele Wörter gibt es?', f'{sum(KK[l]["n"] for l in KK_LV)} Karteikarten: ' + ', '.join(f'{KK[l]["n"]} für {l.upper()}' for l in KK_LV) + '. Eine Runde hat 20 Karten.'),
        ('Gibt es Audio?', 'Ja. Jedes Wort und jeder Beispielsatz wird vorgelesen – mit einer KI-Aufnahme, wo es sie schon gibt, sonst mit der Stimme deines Geräts.'),
        ('Muss ich mich anmelden?', 'Nein. Das Spiel ist kostenlos und ohne Anmeldung. Dein Lernstand bleibt auf deinem Gerät und gilt auch auf den Wörter-Seiten.'),
    ],
    'extra': kk_html,
}
GAME_KW['karteikarten'] = 'Vokabeln lernen mit Karteikarten'


def game_seo_html(gid):
    S = GAME_SEO[gid]
    if 'spiele/' + gid in KURZ:  # the lead is already the short answer under the H1
        return S['extra']() if S.get('extra') else ''
    return f'<p>{esc(S["lead"])}</p>\n' + (S['extra']() if S.get('extra') else '')  # FAQ via stub(faq=...): folded on the live page too (+ <noscript> + FAQPage)


def game_seo_ld(g):
    S = GAME_SEO[g['id']]
    ld = game_ld(g)
    ld[0].update({'additionalType': 'https://schema.org/VideoGame', 'interactivityType': 'active', 'audience': {'@type': 'EducationalAudience', 'educationalRole': 'student'},
                  'name': S['title'], 'keywords': 'Deutsch lernen, Lernspiel, ' + g['level'], 'learningResourceType': ['Lernspiel', 'Interaktive Übung']})
    return ld


EXTRA['simulation'] = EXTRA.get('simulation', '') + '\n<p>Neu: <a href="/simulation/lid/">Einbürgerungstest und „Leben in Deutschland“ online simulieren – 33 Fragen mit Uhr</a>.</p>\n'
EXTRA['pruefung'] = EXTRA.get('pruefung', '') + '\n<p>Einbürgerung: <a href="/simulation/lid/">Einbürgerungstest online üben</a> · <a href="/lid/">alle 310 Fragen</a>.</p>\n'
# --- dictation and verb table: readable content from the same data the app shows ---
DV = json.loads(subprocess.run(['node', '-e', "global.window=global;require('./verben-data.js');require('./diktat-data.js');process.stdout.write(JSON.stringify({v:DM.verben,d:DM.diktat}))"], cwd=R, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
SECTIONS = [(r, t, re.sub(r'^\d+ unregelm', f'{len(DV["v"])} unregelm', d)) for r, t, d in SECTIONS]
EXTRA['verben'] = (f'\n<p>Unregelmäßige Verben ändern den Vokal oder haben besondere Formen: gehen – ging – ist gegangen. Lerne immer drei Formen zusammen: Präsens (er/sie), Präteritum und Perfekt mit haben oder sein. Hier stehen {len(DV["v"])} wichtige Verben nach Niveau, dazu ein Quiz mit 10 Aufgaben.</p>\n'
    + ''.join(f'<h2>Unregelmäßige Verben {lv}</h2>\n<table><thead><tr><th>Infinitiv</th><th>Präsens (er/sie)</th><th>Präteritum</th><th>Perfekt</th><th>Beispiel</th></tr></thead><tbody>'
              + ''.join(f'<tr><td>{esc(v["inf"])}</td><td>{esc(v["pr"])}</td><td>{esc(v["prt"])}</td><td>{esc(v["perf"])}</td><td>{esc(v["ex"])}</td></tr>' for v in DV['v'] if v['level'] == lv) + '</tbody></table>\n' for lv in ('A1', 'A2', 'B1', 'B2'))
    + '<p>Regeln dazu: <a href="/grammatik/a1-perfekt/">Perfekt</a> · <a href="/grammatik/b1-praeteritum/">Präteritum</a> · <a href="/antworten/unregelmaessige-verben-lernen/">Wie lernt man unregelmäßige Verben?</a></p>\n'
    + '<p>liegen oder legen, stehen oder stellen? <a href="/antworten/liegen-oder-legen-unterschied/">Der Unterschied kurz erklärt</a> · <a href="/grammatik/a2-wechselpraepositionen/">Wechselpräpositionen: wo? und wohin?</a> · <a href="/spiele/wowohin/">Spiel: Wo oder wohin?</a></p>\n')
EXTRA['diktat'] = (f'\n<p>So geht das Diktat: Du hörst einen Satz so oft, wie du willst. Dann schreibst du den ganzen Satz oder nur die fehlenden Wörter. Du siehst sofort, welches Wort falsch ist. Es gibt {sum(len(l) for l in DV["d"].values())} Sätze. Eine Runde hat 5 Sätze. Satzzeichen zählen nicht, große und kleine Buchstaben schon. Die Aufnahmen sind mit KI-Stimmen gesprochen.</p>\n'
    + ''.join(f'<h2>Diktat {lv}: Beispiele</h2>\n<ul>' + ''.join(f'<li>{esc(t)}</li>' for t, _ in l[:6]) + f'</ul>\n<p><a href="/#diktat/{lv}">Diktat {lv} starten</a> ({len(l)} Sätze)</p>\n' for lv, l in DV['d'].items())
    + '<h2>Nachsprechen</h2>\n<p>Nach jedem Satz kannst du ihn laut nachsprechen. Mit „Sprechen“ zeigt die Seite, was sie verstanden hat – ohne Note, denn die Spracherkennung irrt sich manchmal. Dafür kann dein Browser deine Stimme an seinen Anbieter senden (Chrome: Google, Edge: Microsoft, Safari: Apple). Mit „Aufnehmen“ bleibt deine Aufnahme auf deinem Gerät, und du vergleichst selbst.</p>\n'
    + '<h2>Mikrofon-Diktat B1 und B2</h2>\n<p>Im Modus „Mit Mikrofon“ hörst du den Satz und sprichst ihn laut nach. Die Seite zeigt, was die Spracherkennung deines Browsers verstanden hat, und nennt die Wörter, die du noch einmal üben solltest. Das ist keine Note, denn die Erkennung irrt sich manchmal. Ohne Spracherkennung nimmst du dich auf und vergleichst selbst. Start: <a href="/#diktat/B1/sprechen">Mikrofon-Diktat B1</a> · <a href="/#diktat/B2/sprechen">Mikrofon-Diktat B2</a>.</p>\n'
    + '<h2>Rechtschreibung und Tippfehler</h2>\n<p>Zählt das Diktat Groß- und Kleinschreibung als Fehler, zeigt die Seite einen Link zur Regel: <a href="/grammatik/rechtschreibung/">das oder dass, groß oder klein, ss oder ß</a> (<a href="/antworten/das-oder-dass-regel/">kurz erklärt</a>). Für B1 und B2 gibt es dazu <a href="/diktat/tippfehler/">Finde die Tippfehler: Arbeits-Mails ohne Rechtschreibhilfe verbessern</a> (digitaler DTB).</p>\n'
    + '<p>Mehr dazu: <a href="/antworten/deutsch-diktat-online-ueben/">Wie übe ich Deutsch mit Diktaten?</a> · <a href="/hoeren/">Hören üben</a> · <a href="/laute/">Laute und Buchstaben</a></p>\n')
EXTRA_LD['verben'] = [{'@context': 'https://schema.org', '@type': 'LearningResource', 'name': 'Unregelmäßige Verben Deutsch: Liste und Quiz', 'url': f'{SITE}/verben/', 'inLanguage': 'de', 'isAccessibleForFree': True, 'learningResourceType': ['Liste', 'Quiz'], 'educationalLevel': 'A1–B2', 'teaches': 'Unregelmäßige Verben im Präsens, Präteritum und Perfekt', 'author': {'@type': 'Person', '@id': f'{SITE}/#dennis', 'name': 'Dennis Prudnikau', 'url': f'{SITE}/ueber-mich/'}, 'provider': {'@type': 'EducationalOrganization', '@id': f'{SITE}/#org', 'name': 'Deutsch mit Dennis', 'url': f'{SITE}/'}}]
EXTRA_LD['diktat'] = [{'@context': 'https://schema.org', '@type': 'LearningResource', 'name': 'Deutsch Diktat online', 'url': f'{SITE}/diktat/', 'inLanguage': 'de', 'isAccessibleForFree': True, 'learningResourceType': 'Diktat', 'educationalLevel': 'A1–B2', 'teaches': 'Hören und Rechtschreibung', 'author': {'@type': 'Person', '@id': f'{SITE}/#dennis', 'name': 'Dennis Prudnikau', 'url': f'{SITE}/ueber-mich/'}, 'provider': {'@type': 'EducationalOrganization', '@id': f'{SITE}/#org', 'name': 'Deutsch mit Dennis', 'url': f'{SITE}/'}}]
# professions A1 (2026-11-26): readable list from berufe-data.js (same data as #berufe)
BF = json.loads(subprocess.run(['node', '-e', "global.window=global;require('./berufe-data.js');process.stdout.write(JSON.stringify(DM.berufe))"], cwd=R, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
EXTRA['berufe'] = ('\n<p><b>Kurz gesagt:</b> Den Beruf sagt man ohne Artikel: <b>Ich bin Lehrer.</b> / <b>Ich bin Lehrerin.</b> (nicht: Ich bin eine Lehrerin.) '
                   'Die Frage heißt: <b>Was sind Sie von Beruf?</b> (förmlich) oder <b>Was bist du von Beruf?</b> (locker). Die männliche Form hat den Artikel <i>der</i>. '
                   'Die weibliche Form endet meistens auf -in und hat den Artikel <i>die</i>, oft mit Umlaut: der Arzt → die Ärztin. Im Plural immer <i>die</i>: die Ärzte, die Ärztinnen. '
                   'Im Satz steht das Verb auf Platz 2: Ich <b>arbeite</b> im Krankenhaus.</p>\n'
                   + ''.join(f'<h2>{h}</h2>\n<table><thead><tr><th>Beruf (männlich · weiblich)</th><th>Plural</th><th>Arbeitsort</th><th>Beispielsatz</th></tr></thead><tbody>'
                             + ''.join(f'<tr><td>{esc(b["m"])} · {esc(b["f"])}</td><td>{esc(b["pm"])} · {esc(b["pf"])}</td><td>{esc(b["ort"])}</td><td>{esc(" ".join(b["satz"]))}</td></tr>' for b in BF['list'] if b['gruppe'] == g)
                             + '</tbody></table>\n' for g, h in (('alltag', 'Alltag und Arbeit'), ('traum', 'Traumberufe')))
                   + '<h2>Wichtige Sätze</h2>\n<ul>' + ''.join(f'<li>{esc(r["t"])}</li>' for r in BF['redemittel']) + '</ul>\n'
                   + ''.join(f'<h2>{h}</h2>\n<p>' + '<br>'.join(f'{w}: {esc(t)}' for w, t in BF[k]) + '</p>\n' for k, h in (('dialogSie', 'Dialog förmlich (Sie)'), ('dialogDu', 'Dialog locker (du)')))
                   + '<p>Üben: <a href="/spiele/berufe-a1/">Berufe-Quiz A1</a> · <a href="/spiele/satzbau/">Satz-Baumeister</a> · <a href="/material/arbeitsblaetter/es-berufe.pdf">Arbeitsblatt Berufe (PDF)</a> · '
                   '<a href="https://create.kahoot.it/details/8800c1bb-1925-499a-bd91-510dc1b6f131">Kahoot: Berufe &amp; Traumberuf</a> · <a href="https://youtu.be/paHxGVmNdzU">Video: Berufe auf Deutsch A1</a></p>\n'
                   '<p>Mehr: <a href="/kurstagebuch/2026-11-26/">Kurstagebuch Tag 3: Berufe</a> · <a href="/a1-woerter/">A1-Wörter nach Alltagsthemen</a> · <a href="/niveau/a1/">alles für A1</a></p>\n')
EXTRA_LD['berufe'] = [{'@context': 'https://schema.org', '@type': 'LearningResource', 'name': 'Berufe auf Deutsch A1', 'url': f'{SITE}/berufe/', 'inLanguage': 'de', 'isAccessibleForFree': True, 'learningResourceType': ['Liste', 'Dialog', 'Quiz'], 'educationalLevel': 'A1', 'teaches': 'Berufe und Tätigkeiten auf Deutsch', 'isPartOf': {'@id': f'{SITE}/#website'}, 'author': {'@type': 'Person', '@id': f'{SITE}/#dennis', 'name': 'Dennis Prudnikau', 'url': f'{SITE}/ueber-mich/'}, 'provider': {'@type': 'EducationalOrganization', '@id': f'{SITE}/#org', 'name': 'Deutsch mit Dennis', 'url': f'{SITE}/'}}]
# links to the answer pages /antworten/… (tools/answer_links.py, only pages that exist)
sys.path.insert(0, os.path.join(R, 'tools'))
from answer_links import answer_html  # noqa: E402
from practice_links import practice_html  # teacher packages line on /vorbereitung/
EXTRA['berufe'] += answer_html('berufe')
EXTRA['diktat'] += answer_html('diktat')
# all model tests per exam (same grouping as the exam overview #pruefung, 2026-12-09): readable list + ItemList on /simulation/
_SIMS = json.loads(subprocess.run(['node', '-e', "const fs=require('fs'),vm=require('vm');const c={};c.window=c;vm.createContext(c);"
                                   "for(const f of fs.readdirSync('sim').filter(f=>/^[\\w-]+\\.js$/.test(f)))vm.runInContext(fs.readFileSync('sim/'+f,'utf8'),c);"
                                   "process.stdout.write(JSON.stringify(Object.values(c.SIM).map(s=>({id:s.id,short:s.short,level:s.level}))))"],
                                  cwd=R, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
_EXAMS = [('dtz', 'DTZ', 'DTZ – Deutsch-Test für Zuwanderer'), ('telc-b1', 'telc B1', 'telc Deutsch B1'), ('telc-b2', 'telc B2', 'telc Deutsch B2'),
          ('dtb-b1', 'DTB B1', 'DTB B1 – Deutsch-Test für den Beruf'), ('dtb-b2', 'DTB B2', 'DTB B2 – Deutsch-Test für den Beruf')]


def _sim_no(base, sid):
    return 1 if sid == base else int(sid.rsplit('-', 1)[1])


def _sims_of(base):
    return sorted([s for s in _SIMS if s['id'] == base or re.fullmatch(re.escape(base) + r'-\d+', s['id'])], key=lambda s: _sim_no(base, s['id']))


MODELLTESTS = '\n<h2>Alle Modelltests nach Prüfung</h2>\n' + ''.join(
    f'<h3>{esc(name)}</h3>\n<ul>' + ''.join(
        f'<li><a href="/simulation/{s["id"]}/">{esc(short)} Modelltest {_sim_no(base, s["id"])}</a> – starten: '
        f'<a href="/#simulation/{s["id"]}/schriftlich">schriftlich</a> · <a href="/#simulation/{s["id"]}/muendlich">mündlich</a></li>'
        for s in _sims_of(base)) + '</ul>\n'
    for base, short, name in _EXAMS if _sims_of(base)) + (
    '<p>Einbürgerung: <a href="/simulation/lid/">Test „Leben in Deutschland“ mit 33 Fragen</a>. '
    'Alle Modelltests sind eigene Aufgaben im Stil der Prüfung – keine offiziellen Aufgaben von telc, g.a.s.t. oder BAMF.</p>\n')
EXTRA['pruefung'] += MODELLTESTS
EXTRA['simulation'] += MODELLTESTS
EXTRA['simulation'] += '<p>Ruhiger Start: Bevor die Uhr läuft, wählst du „Nur einen Teil üben“, „Ganzer Test ohne Uhr“ oder „Ganzer Test mit Uhr“. Alle Downloads stehen unter „Zum Ausdrucken“.</p>\n'
_ml = [(f'{SITE}/simulation/{s["id"]}/', f'{short} Modelltest {_sim_no(base, s["id"])}') for base, short, _ in _EXAMS for s in _sims_of(base)]
_ml.append((f'{SITE}/simulation/lid/', 'Leben in Deutschland – Testsimulation mit 33 Fragen'))
EXTRA_LD['simulation'] = EXTRA_LD.get('simulation', []) + [{'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Modelltests online: DTZ, telc, DTB und Leben in Deutschland',
                                                            'numberOfItems': len(_ml), 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': u, 'name': n} for i, (u, n) in enumerate(_ml)]}]
EXTRA['pruefung'] += answer_html('pruefung', 'Häufige Fragen kurz erklärt')
EXTRA['simulation'] += answer_html('pruefung', 'Häufige Fragen kurz erklärt')
EXTRA['spiele'] = (EXTRA.get('spiele', '') + '\n<h2>Spiele mit Geschichte</h2>\n<ul><li><a href="/spiele/lino/">Lino läuft</a> – Jump’n’Run in 18 Welten, A1–C1</li><li><a href="/spiele/nid/">Neu in Deutschland</a> – Story in 8 Kapiteln, A1–C1</li><li><a href="/spiele/mikula/">Mikula sucht den Weg nach Hause</a> – 6 Orte, A1–B1</li></ul>\n<h2>Alle Lernspiele</h2>\n' + ''.join(
    f'<h3>{esc(CAT_TXT[c])}</h3>\n<ul>' + ''.join(f'<li><a href="/spiele/{g["id"]}/">{esc(g["title"])}</a> – {esc(g["desc"])} ({esc(g["level"])})</li>' for g in GAMES if g['cat'] == c) + '</ul>\n'
    for c in CAT_TXT if any(g['cat'] == c for g in GAMES)))
EXTRA_LD['spiele'] = [{'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Lernspiele Deutsch', 'itemListElement': [
    {'@type': 'ListItem', 'position': i + 1, 'url': f'{SITE}/spiele/{g["id"]}/', 'name': g['title']} for i, g in enumerate(GAMES)]}]
# test "Leben in Deutschland" / Einbürgerungstest: facts from pruefung-fakten.js (sources: BAMF, Stand 02.01.2027)
EXTRA['lid'] = (EXTRA.get('lid', '') + '''
<h2>Einbürgerungstest und „Leben in Deutschland“: Was ist der Unterschied?</h2>
<p>Der Test „Leben in Deutschland“ ist der Abschlusstest im Orientierungskurs. Für die Einbürgerung macht man den Einbürgerungstest. Beide Tests sind gleich aufgebaut und nutzen denselben öffentlichen Fragenkatalog: 300 Fragen für ganz Deutschland und 10 Fragen für jedes Bundesland.</p>
<ul><li>33 Fragen, 60 Minuten, zu jeder Frage 4 Antworten – eine ist richtig.</li>
<li>30 Fragen sind für ganz Deutschland, 3 Fragen zu deinem Bundesland.</li>
<li>Orientierungskurs: bestanden mit mindestens 15 richtigen Antworten. Einbürgerungstest: bestanden mit mindestens 17 richtigen Antworten.</li></ul>
<p>Von <a href="/ueber-mich/">Dennis Prudnikau</a>, DaZ-Lehrer und Prüfer · Stand: 02.01.2027, Quelle: Bundesamt für Migration und Flüchtlinge (BAMF). Mehr: <a href="/pruefungsinfo/lid/">Aufbau, Anmeldung und Kosten</a>.</p>
<p>Üben: <a href="/simulation/lid/">Test mit 33 Fragen simulieren</a> · <a href="/spiele/lid-pruefung/">LiD-Quizshow</a> · <a href="/spiele/lid-staat/">Wer macht was im Staat?</a> · <a href="/spiele/lid-zeitstrahl/">Zeitstrahl Deutschland</a>.</p>
<p>Die Fragen stammen aus dem öffentlichen Fragenkatalog des BAMF. Diese Website ist nicht vom BAMF.</p>
''') + answer_html('lid')

# --- Kahoot, Videos, Witz des Tages, Mikula: readable content from the same data the app shows ---
def load_json(name):
    try:
        return json.load(open(os.path.join(R, name), encoding='utf-8'))
    except (OSError, ValueError):
        return {}


def first_sentence(t, n=220):
    t = re.split(r'(?<=[.!?])\s', ' '.join((t or '').split()), maxsplit=1)[0]
    return t if len(t) <= n else t[: n - 1].rsplit(' ', 1)[0] + '…'


kahoot_name = lambda t: re.sub(r'\s*\|\s*Kahoot-Quiz.*$', '', t).replace('_', ' ').strip()  # "A1 – … | Kahoot-Quiz (…)" -> "A1 – …"
video_name = lambda t: re.sub(r'\s*#\w+', '', t).strip()  # drop "#Shorts" and other hashtags


KH = load_json('kahoot-feed.json').get('kahoots') or []
if KH:
    EXTRA['kahoot'] = ('\n<p>Kahoot ist ein Quiz-Spiel für Handy und Computer. Du kannst jedes Quiz allein üben oder im Kurs gemeinsam spielen: '
                       'Die Lehrkraft startet das Spiel bei Kahoot und zeigt die Spiel-PIN, alle anderen spielen mit dem Handy mit. '
                       'Kahoot ist ein Angebot der Kahoot! ASA; beim Öffnen gelten deren Datenschutzbestimmungen.</p>\n'
                       f'<h2>Alle {len(KH)} Quiz</h2>\n<ul>'
                       + ''.join(f'<li><a href="{esc(k["url"])}" rel="noopener">{esc(kahoot_name(k["title"]))}</a>'
                                 + (f' ({k["questions"]} Fragen)' if k.get('questions') else '')
                                 + (f' – {esc(first_sentence(k.get("description")))}' if k.get('description') else '') + '</li>' for k in KH)
                       + '</ul>\n<p>Alle QR-Codes zum Ausdrucken: <a href="/material/kahoot/alle-kahoot-qr-codes.pdf">QR-Codes als PDF</a>. '
                       'Mehr spielerisch üben: <a href="/spiele/">Lernspiele</a> · <a href="/challenge/">Tages-Challenge</a> · <a href="/lid/">Leben in Deutschland: 310 Fragen</a>.</p>\n')
YT = load_json('youtube-feed.json')
VCAT = {'deutsch': 'Deutsch lernen', 'pruefung': 'Prüfung', 'orientierung': 'Leben in Deutschland'}
if YT.get('videos'):
    vids = sorted(YT['videos'], key=lambda v: v.get('published', ''), reverse=True)
    EXTRA['videos'] = ('\n<p>Auf YouTube erkläre ich Deutsch kurz und einfach: Artikel (der, die, das), Grammatik, Wörter für den Alltag, '
                       'die DTZ- und B1-Prüfung und Wissen für den Test „Leben in Deutschland“. Neue Videos erscheinen hier automatisch. '
                       'Videos werden erst nach deinem Klick geladen.</p>\n'
                       + ''.join(f'<h2>{esc(name)}</h2>\n<ul>' + ''.join(
                           f'<li><a href="https://www.youtube.com/watch?v={esc(v["id"])}" rel="noopener">{esc(video_name(v["title"]))}</a></li>'
                           for v in [v for v in vids if v.get('category') == key][:20]) + '</ul>\n'
                                 for key, name in VCAT.items() if any(v.get('category') == key for v in vids))
                       + '<p><a href="https://www.youtube.com/@deutsch-mit-Dennis" rel="noopener">YouTube-Kanal „Deutsch mit Dennis“</a> · '
                       'Zum Üben danach: <a href="/grammatik/">Grammatik</a> · <a href="/spiele/">Lernspiele</a> · <a href="/pruefung/">Prüfungstraining</a>.</p>\n')
WITZ_NODE = r"""
const fs=require('fs'),vm=require('vm');const s=fs.readFileSync('witz.js','utf8');const a=s.indexOf('const JOKES = [');const b=s.indexOf('\n  ];',a);
process.stdout.write(JSON.stringify(a<0||b<0?[]:vm.runInNewContext(s.slice(a+'const JOKES = '.length,b+4))));
"""
JOKES = json.loads(subprocess.run(['node', '-e', WITZ_NODE], cwd=R, capture_output=True, text=True, encoding='utf-8', check=True).stdout or '[]')
if JOKES:
    langs = len([f for f in os.listdir(os.path.join(R, 'witz-i18n')) if f.endswith('.json') and f != 'status.json']) if os.path.isdir(os.path.join(R, 'witz-i18n')) else 0
    EXTRA['witz'] = ('\n<p>Witze sind gutes Deutschtraining: Man muss genau lesen, Wörter mit zwei Bedeutungen erkennen und ein bisschen über Deutschland wissen. '
                     f'Jeden Tag gibt es einen neuen Witz – für alle gleich. Zu jedem Witz steht das Niveau und eine kurze Erklärung in einfachem Deutsch'
                     + (f', und du kannst ihn in {langs} Sprachen übersetzen lassen' if langs else '') + f'. Insgesamt sind es {len(JOKES)} Witze.</p>\n'
                     '<h2>Einige Witze mit Erklärung</h2>\n'
                     + ''.join(f'<h3>Witz {i + 1} ({esc(j.get("lvl", ""))})</h3>\n<p>{"<br>".join(esc(l) for l in j["t"].splitlines())}</p>\n'
                               f'<p><b>Warum ist das lustig?</b> {esc(j.get("why", ""))}</p>\n' for i, j in enumerate(JOKES[:12]))
                     + '<p>Mehr zum Lachen und Lernen: <a href="/lieder/">Deutsch mit Liedern</a> · <a href="/mikula/">Mikula lernt Deutsch</a> · <a href="/challenge/">Tages-Challenge</a>.</p>\n')
# Mikula: only episodes that are already public (date = time in Germany, see mikula.js)
try:
    from zoneinfo import ZoneInfo
    NOW_DE = datetime.datetime.now(ZoneInfo('Europe/Berlin')).strftime('%Y-%m-%dT%H:%M')
except Exception:  # no time zone data (Windows without tzdata): Germany in winter
    NOW_DE = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=1)).strftime('%Y-%m-%dT%H:%M')
MK = [i for i in (load_json('mikula-feed.json').get('items') or []) if i.get('date', '9999') <= NOW_DE]
if MK:
    EXTRA['mikula'] = ('\n<p>Mikula ist eine KI-Figur aus dem Jahr 1024. Er reist in unsere Zeit und lernt Deutsch – und macht dabei genau die Fehler, '
                       'die viele Deutschlernende machen. In jeder kurzen Folge siehst du zuerst Mikulas Satz. Findest du den Fehler? Dann kommt die Lösung mit einer einfachen Regel. '
                       'Neue Folgen erscheinen auf Instagram und TikTok.</p>\n'
                       f'<h2>Alle {len(MK)} Folgen</h2>\n<ol>'
                       + ''.join(f'<li><b>Falsch:</b> {esc(i["wrong"])} – <b>Richtig:</b> {esc(i["right"])}<br>{esc(i.get("rule", ""))} {esc(i.get("explain", ""))}</li>\n'
                                 for i in sorted(MK, key=lambda i: i.get('n', 0)))
                       + '</ol>\n<p>Mikula gibt es auch als Lernspiel: <a href="/spiele/mikula/">Mikula-Spiel</a>'
                       + (' und als Übungsbuch: <a href="/mikula-buch/">Hörtexte zu „Mikula sucht den Weg nach Hause“</a>. '
                          if os.path.exists(os.path.join(R, 'mikula-buch', 'index.html')) else '. ')
                       + 'Mehr typische Fehler üben: <a href="/grammatik/">Grammatik-Trainer</a> · <a href="/spiele/">Lernspiele</a>.</p>\n')

# --- sections that were (almost) empty without JavaScript (2026-11-25): same data as the app, no new facts ---
NODE2 = r"""
const fs=require('fs'),vm=require('vm');const c={console:{log(){}}};c.window=c;c.DM={};vm.createContext(c);
for(const f of ['site-data.js','lieder-data.js','bild-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const s=fs.readFileSync('dtz30.js','utf8');
const days=vm.runInNewContext(s.slice(s.indexOf('const DAYS = ')+13,s.indexOf('\n  ];',s.indexOf('const DAYS = '))+4));
const weeks=vm.runInNewContext(s.match(/const WEEKS = (\[.*\]);/)[1]);
process.stdout.write(JSON.stringify({songs:c.DM.songs.map(g=>({id:g.id,level:g.level,title:g.title,theme:g.theme})),bild:c.DM_BILD,cred:c.DM.credentials,days,weeks,
  mats:c.DM.materials.filter(m=>/bild(?!en)/i.test(m.file)&&!/wortbild/i.test(m.file)).map(m=>({file:m.file,title:m.title,level:m.level}))}));
"""
Z = json.loads(subprocess.run(['node', '-e', NODE2], cwd=R, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
page_ok = lambda p: os.path.exists(os.path.join(R, *p.strip('/').split('/'), 'index.html'))
link_list = lambda items: '<ul>' + ''.join(f'<li><a href="{h}">{esc(t)}</a></li>' for h, t in items if page_ok(h)) + '</ul>\n'

EXTRA['lieder'] = ('\n<p>Alle Liedtexte zum Lesen: <a href="/lieder/alle/">Liste aller Lieder</a>. Texte von Dennis, Musik und Gesang mit KI erstellt (Suno).</p>\n'
                   + ''.join(f'<h2>Lieder {lv}</h2>\n<ul>' + ''.join(f'<li><a href="/lieder/{g["id"]}/">{esc(g["title"])}</a> – {esc(g["theme"])}</li>' for g in Z['songs'] if g['level'] == lv and page_ok(f'lieder/{g["id"]}')) + '</ul>\n'
                             for lv in ('A1', 'A2', 'B1', 'B2', 'C1')))
EXTRA['dtz-30-tage'] = ('\n<p>Dein Lernplan für den Deutsch-Test für Zuwanderer (A2–B1). Aufbau und Punkte: <a href="/pruefungsinfo/dtz/">Prüfungsinfos DTZ</a> · <a href="/dtz-schreiben/">DTZ Schreiben</a> · <a href="/dtz-woerter/">DTZ-Wörter</a>.</p>\n'
                        + ''.join(f'<h2>{esc(w)}: {esc(sub)}</h2>\n<ol start="{a + 1}">' + ''.join(
                            f'<li><b>Tag {i + 1}: {esc(Z["days"][i][0])}</b> (ca. {sum(x[2] for x in Z["days"][i][1])} Min.)<ul>'
                            + ''.join(f'<li><a href="{esc(real_href(h))}">{esc(l)}</a> – {m} Min.</li>' for l, h, m in Z['days'][i][1])
                            + f'</ul>Tipp: {esc(Z["days"][i][2])}</li>\n' for i in range(a, b)) + '</ol>\n' for w, sub, a, b in Z['weeks'])
                        + '<p>Die Übungen sind eigene Aufgaben im Stil der Prüfung – keine offiziellen Aufgaben von g.a.s.t. oder telc.</p>\n' + answer_html('dtz'))
EXTRA['bild'] = ('\n<p>Im DTZ kommt das Bild in Teil 2 der mündlichen Prüfung: Über Erfahrungen sprechen (Aufbau und Punkte: <a href="/pruefungsinfo/dtz/">Prüfungsinfos DTZ</a>). Die Bilder und Texte hier sind eigene Übungen im Stil der Prüfung.</p>\n'
                 '<h2>Redemittel für die Bildbeschreibung</h2>\n<ul><li>Auf dem Bild sehe ich …</li><li>Links / rechts / im Vordergrund / hinten …</li><li>Links sitzt ein Mann, der …</li><li>Rechts sehe ich eine Frau, die …</li><li>Ich glaube, die Leute …</li><li>Vielleicht sprechen sie über …</li></ul>\n'
                 + ''.join(f'<h2>Beispiel: {esc(b["title"])} ({esc(b["thema"])})</h2>\n<p><img src="/{esc(b["svg"])}" alt="{esc(b["alt"])}" width="640" height="420" loading="lazy" style="max-width:100%;height:auto"></p>\n'
                           f'<p><b>Musterbeschreibung:</b> {esc(b["muster"])}</p>\n<p><b>Fragen zum Weitersprechen:</b></p>\n<ul>' + ''.join(f'<li>{esc(q)}</li>' for q in b['fragen']) + '</ul>\n' for b in Z['bild'])
                 + ('<h2>Arbeitsblätter (PDF)</h2>\n<ul>' + ''.join(f'<li><a href="/{esc(m["file"])}">{esc(m["title"])}</a> ({esc(m["level"])})</li>' for m in Z['mats'] if os.path.exists(os.path.join(R, m['file']))) + '</ul>\n' if Z['mats'] else '')
                 + '<p>Weiter üben: <a href="/simulation/dtz/">DTZ-Probeprüfung</a> · <a href="/spiele/planen/">Teil 3: Gemeinsam planen (Spiel)</a> · <a href="/dtz-30-tage/">DTZ in 30 Tagen</a></p>\n')
# same sentences as about() in site.js and DM.credentials
EXTRA['ueber-mich'] = ('\n<p><img src="/assets/dennis.webp" alt="Dennis Prudnikau, Deutschlehrer" width="313" height="502" loading="lazy"></p>\n'
    '<p>Hallo, ich bin Dennis Prudnikau (Dzianis Prudnikau). Seit Oktober 2017 bringe ich Menschen Deutsch bei – vom ersten Satz bis zur Hochschulprüfung. Und ich bin zugelassener Prüfer.</p>\n'
    '<p>Ich habe Deutsch als Fremdsprache von A1 bis B2 unterrichtet, Integrationskurse geleitet und Lernende auf die DSH und den TestDaF vorbereitet. Ich habe einen Master in Germanistik. '
    'Das Bundesamt für Migration und Flüchtlinge (BAMF) hat mich als Lehrkraft für Integrationskurse und für Berufssprachkurse bis zum Niveau C2 zugelassen.</p>\n'
    '<h2>Zulassungen und Nachweise</h2>\n<ul>' + ''.join(f'<li><b>{esc(c["title"])}</b> ({esc(c["kind"])}, {esc(c["org"])}): {esc(c["desc"])}</li>' for c in Z['cred']) + '</ul>\n'
    '<p><a href="/#ueber-mich/nachweise">Dokumente ansehen</a> (persönliche Daten sind geschwärzt)</p>\n'
    '<h2>So unterrichte ich</h2>\n<ul><li>Grammatik erkläre ich auf Deutsch – einfach und mit vielen Beispielen.</li><li>Wir üben echte Situationen: beim Arzt, mit dem Vermieter, im Job.</li><li>Sprechen kommt zuerst. Fehler gehören zum Lernen.</li></ul>\n'
    '<h2>Offizielle Kanäle</h2>\n<ul><li><a href="https://www.youtube.com/@deutsch-mit-Dennis" rel="me noopener">YouTube</a></li><li><a href="https://www.instagram.com/deutsch_mit_dennis/" rel="me noopener">Instagram</a></li><li><a href="https://www.tiktok.com/@deutsch_mit_dennis" rel="me noopener">TikTok</a></li></ul>\n'
    '<p>Deutsch mit Dennis ist ein unabhängiges Lernangebot, kein Angebot von g.a.s.t., telc oder BAMF. <a href="/impressum/">Impressum und Kontakt</a></p>\n')
HOME_LD = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', APP, re.S).group(1))
EXTRA_LD['ueber-mich'] = [{'@context': 'https://schema.org', '@type': 'ProfilePage', 'url': f'{SITE}/ueber-mich/', 'inLanguage': 'de',
                           'mainEntity': {**next(g for g in HOME_LD['@graph'] if g['@type'] == 'Person'),
                                          'alumniOf': {'@type': 'CollegeOrUniversity', 'name': 'Ruhr-Universität Bochum'}}}]
_lands = sorted(d for d in os.listdir(os.path.join(R, 'lid')) if d.startswith('fragen-') and not re.match(r'fragen-\d', d))
_land = lambda d: 'Nordrhein-Westfalen' if d == 'fragen-nrw' else d[7:].replace('ae', 'ä').replace('ue', 'ü').replace('oe', 'ö').replace('-', ' ').title().replace(' ', '-')
LANDS = ('\n<h2>Fragen für dein Bundesland</h2>\n<p>Alle Fragen mit Antworten: <a href="/lid/fragen/">Übersicht</a></p>\n<ul>' + ''.join(f'<li><a href="/lid/{d}/">Einbürgerungstest {esc(_land(d))}</a></li>' for d in _lands) + '</ul>\n') if _lands else ''
EXTRA['lid'] += LANDS
WORDS = [('/a1-woerter/', 'A1-Wörter'), ('/dtz-woerter/', 'DTZ-Wörter (A2–B1)'), ('/b1-woerter/', 'B1-Wörter'), ('/b2-woerter/', 'B2-Wörter'), ('/c1-woerter/', 'C1-Wörter')]
EXTRA['hoeren'] = '\n<h2>Hörtexte nach Niveau</h2>\n' + link_list([('/lesen/', 'Lesebücher zum Anhören (A1–C1)'), ('/hoeren/a1/', 'Hören A1'), ('/hoeren/a2/', 'Hören A2'), ('/hoeren/alltag/', 'Hören im Alltag (DTZ)'), ('/hoeren/beruf/', 'Hören im Beruf (DTB)'), ('/diktat/', 'Diktat'), ('/lieder/alle/', 'Deutsch mit Liedern')])
EXTRA['hoeren'] += ('<h2>Genauer hören</h2>\n<p><b>Noch einmal genau hören (B1–B2):</b> Nach den Fragen zu einem Hörtext kannst du denselben Text noch einmal hören und sechs Lücken ausfüllen. So hörst du auch die kleinen Wörter. Das gibt es bei fünf Texten (telc B1, DTB B1 und DTB B2).</p>\n'
                    '<p><b>Telefonnotiz (DTB B1–B2):</b> <a href="/hoeren/telefonnotiz/">Einen Anruf hören und eine Notiz mit vier Feldern schreiben</a> – Wer? Rückruf unter? Worum geht es? Bis wann? – und mit der Musternotiz vergleichen.</p>\n')
EXTRA['hoeren'] += answer_html('hoeren')
EXTRA['lesen'] = '\n<h2>Lesetexte nach Niveau</h2>\n' + link_list([('/lesen/schilder/', 'Schilder verstehen (A0–A1)'), ('/lesen/a1/', 'Lesen A1'), ('/lesen/a2/', 'Lesen A2'), ('/lesen/alltag/', 'Lesen im Alltag (DTZ)'), ('/lesen/beruf/', 'Lesen im Beruf (DTB)')])
# reading books, one row per series in LB_SER (lesebuch/<id>.json, tools/make-lesebuch.py): /lesen/ lists them, /lesen/buch/<id>/ per book
LB = [json.load(open(os.path.join(R, 'lesebuch', i + '.json'), encoding='utf-8')) for i in (p + lv for p in ('', 'ck-', 'fb-', 'fe-') for lv in ('a1a2', 'b1', 'b2', 'c1')) if os.path.exists(os.path.join(R, 'lesebuch', i + '.json'))]
LB_SER = {'ck': ('Café Komma – Gespräche an der Theke', 'Café Komma', 'Dialoge aus einem Café in Dortmund'),
          'fb': ('Fundbüro Gleis 9 – Jedes Ding hat eine Geschichte', 'Fundbüro Gleis 9', 'Geschichten zum Mitraten aus einem Fundbüro am Bahnhof'),
          'fe': ('Neue Nachricht von Fehroog – Geschichten zum Mitlesen und Zurückschreiben', 'Neue Nachricht von Fehroog', 'Geschichten von einer kleinen Nordseeinsel, erzählt mit Chats, Zetteln, E-Mails und Briefen')}
LB_DESC = {'b1': 'Arbeit, Ämter und Feste', 'b2': 'Konflikte, Beruf und Medien', 'c1': 'Gesellschaft, Biografien und Entscheidungen'}  # short theme where the subtitle repeats level and number
def lb_ser(b): return LB_SER.get(b['id'].split('-')[0] if '-' in b['id'] else '', ('Holunderhof 7 – Geschichten aus unserer Straße', 'Holunderhof 7', 'Geschichten aus einem Haus in Essen'))
# features per book, read from the files: nothing is promised before it is there
LB_LANGS = {'en': 'Englisch', 'uk': 'Ukrainisch', 'ru': 'Russisch', 'ar': 'Arabisch', 'fa': 'Persisch', 'tr': 'Türkisch', 'es': 'Spanisch', 'it': 'Italienisch'}
LB_LANG_TXT = ', '.join(list(LB_LANGS.values())[:-1]) + ' oder ' + list(LB_LANGS.values())[-1]
LB_SEC = json.load(open(os.path.join(R, 'tools', 'lesebuch-audio.json'), encoding='utf-8'))   # seconds per chapter {"ck-b2": [265, …]}, measured with ffprobe when the MP3s are made
LB_EXT = {'fe': 'buch-audio/fehroog'}   # series whose MP3s live in the separate repo buch-audio (same domain); "has audio" = all seconds are in LB_SEC
def lb_ext(b): return LB_EXT.get(b['id'].split('-')[0])
def lb_mp3(b, n): return f'{lb_ext(b) or "audio/lesebuch"}/{b["id"]}-k{n:02d}.mp3'
def lb_audio(b): return len(LB_SEC.get(b['id'], [])) == len(b['chapters']) if lb_ext(b) else all(os.path.exists(os.path.join(R, lb_mp3(b, c['n']))) for c in b['chapters'])
def lb_tr(b): return all(os.path.exists(os.path.join(R, 'lesebuch-tr', f'{b["id"]}{s}.json')) for s in [''] + ['.' + l for l in LB_LANGS])
def lb_voice(b): return 'KI-Stimmen' if b['id'].startswith(('ck-', 'fe-')) else 'KI-Stimme'
def lb_kurz(b):
    t = (f'„{b["title"]}“ ist ein kostenloses Lesebuch für Deutschlernende (Niveau {b["level"]}) aus der Reihe „{lb_ser(b)[1]}“: '
         f'{len(b["chapters"])} Kapitel' + (', jedes mit einem Rätsel, dazu Übungen und PDF.' if all(c.get('riddle') for c in b['chapters']) else ', die zusammen eine Geschichte ergeben, mit Übungen und PDF.' if b['id'].startswith('fe-') else ' mit Übungen und PDF.'))
    t += (f' Online tippst du auf ein Wort und siehst die Grundform, die Übersetzung und den ganzen Satz übersetzt – auf {LB_LANG_TXT}.'
          if lb_tr(b) else ' Schwierige Wörter sind auf Deutsch erklärt.')
    return t + (f' Jedes Kapitel gibt es auch zum Anhören ({lb_voice(b)}).' if lb_audio(b) else '')
def lb_desc(b, what):
    theme = LB_DESC.get(b['id'], b['subtitle'])
    if not (lb_tr(b) or lb_audio(b)):
        return f'Kostenloses Lesebuch Deutsch {b["level"]}: {theme}. {len(b["chapters"])} {what}, Übungen, Lösungen und PDF.'
    what = {'ck': 'Dialog-Geschichten', 'fb': 'Rätselgeschichten', 'fe': 'Kapitel'}.get(b['id'].split('-')[0], 'Geschichten')
    parts = (['Audio'] if lb_audio(b) else []) + ['Übersetzung in 8 Sprachen' if lb_tr(b) else 'Worterklärungen', 'Übungen']
    return f'Kostenloses Lesebuch Deutsch {b["level"]}: {theme}. {len(b["chapters"])} {what} mit {", ".join(parts)} und PDF.'
def lb_chapter(b, c):
    ch = {'@type': 'Chapter', 'position': c['n'], 'name': c['title']}
    if lb_audio(b):
        sec = (LB_SEC.get(b['id']) or [0] * 99)[c['n'] - 1]
        ch['audio'] = {'@type': 'AudioObject', 'name': f'{b["title"]}, Kapitel {c["n"]}: {c["title"]}', 'contentUrl': f'{SITE}/{lb_mp3(b, c["n"])}',
                       'encodingFormat': 'audio/mpeg', 'inLanguage': 'de', 'isAccessibleForFree': True, **({'duration': f'PT{sec // 60}M{sec % 60}S'} if sec else {})}
    return ch
def lb_row(n):   # what a whole series offers, for /lesen/
    bs = [b for b in LB if lb_ser(b)[1] == n]
    return ((' Jedes Kapitel gibt es auch zum Anhören.' if all(lb_audio(b) for b in bs) else '')
            + (' In allen Büchern tippst du auf ein Wort und siehst die Übersetzung (8 Sprachen).' if all(lb_tr(b) for b in bs) else ' In den Büchern für A1–A2 und B1 tippst du auf ein Wort und siehst die Übersetzung (8 Sprachen).' if all(lb_tr(b) for b in bs if b['level'] in ('A1–A2', 'B1')) else ''))
LB_AUTHOR = {'@type': 'Person', '@id': f'{SITE}/#dennis', 'name': 'Dennis Prudnikau', 'url': f'{SITE}/ueber-mich/'}
EXTRA['lesen'] = (''.join(f'\n<h2>Lesebücher „{esc(n)}“</h2>\n<p>{esc(t)}: {sum(1 for b in LB if lb_ser(b)[1] == n)} Bücher mit je 10 Kapiteln. Schwierige Wörter sind erklärt, nach jedem Kapitel gibt es Übungen. Jedes Buch gibt es auch als PDF.{lb_row(n)}</p>\n'
                  + '<ul>' + ''.join(f'<li><a href="/lesen/buch/{b["id"]}/">{esc(b["title"])}</a> ({esc(b["level"])}) – {esc(LB_DESC.get(b["id"], b["subtitle"]))}</li>' for b in LB if lb_ser(b)[1] == n) + '</ul>\n'
                  for n, t in dict.fromkeys(lb_ser(b)[1:] for b in LB))
                  + '<p>Die Illustrationen sind KI-generiert (Gemini). Alle Figuren und Orte sind erfunden.</p>\n<h2>Lesetraining wie in der Prüfung</h2>\n'
                  + EXTRA['lesen'].split('</h2>\n', 1)[1])
EXTRA_LD['lesen'] = [{'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Lesebücher Deutsch: Holunderhof 7, Café Komma, Fundbüro Gleis 9 und Neue Nachricht von Fehroog', 'itemListElement': [
    {'@type': 'ListItem', 'position': n + 1, 'url': f'{SITE}/lesen/buch/{b["id"]}/', 'name': f'{b["title"]} ({b["level"]})'} for n, b in enumerate(LB)]}]
def lb_plain(t): return re.sub(r'\[\[([^|\]]+)\|[^\]]+\]\]', r'\1', t)
def lb_para(p):   # story paragraph, dialogue line or document box {doc, lines}
    if isinstance(p, dict): return f'<blockquote><p><b>{esc(p["doc"])}</b><br>' + '<br>'.join(esc(lb_plain(l)) for l in p['lines']) + '</p></blockquote>\n'
    return f'<p>{esc(lb_plain(p))}</p>\n'
def lb_html(b):
    return (f'<p>{esc(b["intro"])}</p>\n<p><a href="/#lesen/buch/{b["id"]}">Buch online lesen</a> · <a href="/material/lesebuch/{b["id"]}.pdf">PDF herunterladen</a></p>\n'
            + ('<p><b>Mit Übersetzung lesen:</b> Öffne ein Kapitel und tippe auf ein Wort, zum Beispiel „steht“: Du siehst „stehen“, die Übersetzung des Wortes und die Übersetzung des ganzen Satzes. Die Übersetzung gibt es online, nicht im PDF. Sie ist mit KI erstellt und geprüft.</p>\n' if lb_tr(b) else '')
            + (f'<p><b>Anhören:</b> Jedes Kapitel hat eine eigene Aufnahme ({lb_voice(b)}). Du kannst sie langsamer stellen und mitlesen.</p>\n' if lb_audio(b) else '')
            + '<h2>Kapitel</h2>\n<ol>' + ''.join(f'<li>{esc(c["title"])}</li>' for c in b['chapters']) + '</ol>\n'
            f'<h2>Leseprobe: {esc(b["chapters"][0]["title"])}</h2>\n' + ''.join(lb_para(p) for p in b['chapters'][0]['paragraphs'][:6 if b.get('cast') else 2])
            + (('<h2>So sagt man das (Kapitel 1)</h2>\n<ul>' + ''.join(f'<li><b>{esc(q["phrase"])}</b> – {esc(q["use"])}</li>' for q in b['chapters'][0].get('phrases', [])) + '</ul>\n') if b['chapters'][0].get('phrases') else '')
            + '<h2>Weitere Lesebücher</h2>\n<ul>' + ''.join(f'<li><a href="/lesen/buch/{o["id"]}/">{esc(o["title"])}</a> ({esc(o["level"])}, {esc(lb_ser(o)[1])})</li>' for o in LB
                                                         if o is not b and (lb_ser(o) == lb_ser(b) or o['level'] == b['level'])) + '</ul>\n'
            + '<p>Illustrationen: KI-generiert (Gemini). Alle Figuren und Orte sind erfunden.</p>\n')
# one search intent per series, so that three books of the same level do not compete with the same <title>; (title start, title start if too long, story word)
LB_KW = {'': ('Lesebuch Deutsch {lv} kostenlos (PDF)', 'Lesebuch Deutsch {lv}', 'Geschichten mit Worterklärungen'),
         'ck': ('Dialoge Deutsch {lv} mit Audio und PDF', 'Dialoge Deutsch {lv} (PDF)', 'Geschichten mit vielen Dialogen'),
         'fb': ('Rätselgeschichten Deutsch {lv} (PDF)', 'Rätselgeschichten Deutsch {lv}', 'Rätselgeschichten mit Worterklärungen'),
         'fe': ('Hörbuch Deutsch {lv} mit Text', 'Hörbuch Deutsch {lv}', 'Geschichte mit Übersetzung in 8 Sprachen')}
def lb_kw(b):
    if '-' not in b['id'] and lb_tr(b): return ('Lesebuch Deutsch {lv} mit Übersetzung', 'Lesebuch Deutsch {lv}', 'Geschichten mit Worterklärungen')
    return LB_KW[b['id'].split('-')[0] if '-' in b['id'] else '']
def lb_ld(b):
    return [{'@context': 'https://schema.org', '@type': 'Book', 'name': b['title'], 'alternativeHeadline': b['subtitle'], 'url': f'{SITE}/lesen/buch/{b["id"]}/',
             'inLanguage': 'de', 'isAccessibleForFree': True, 'bookFormat': ['https://schema.org/EBook', 'https://schema.org/AudiobookFormat'] if lb_audio(b) else 'https://schema.org/EBook', 'educationalLevel': b['level'],
             'learningResourceType': 'Lesebuch', 'genre': 'Lesebuch für Deutschlernende', 'description': lb_kurz(b) if lb_tr(b) or lb_audio(b) else b['intro'],
             'accessMode': ['textual', 'visual'] + (['auditory'] if lb_audio(b) else []), 'accessModeSufficient': [{'@type': 'ItemList', 'itemListElement': [m]} for m in ('textual', 'auditory')] if lb_audio(b) else {'@type': 'ItemList', 'itemListElement': ['textual']},
             'image': f'{SITE}/assets/lesebuch/{b["id"]}-cover.webp', 'isPartOf': {'@type': 'BookSeries', 'name': lb_ser(b)[0]},
             'author': LB_AUTHOR, 'hasPart': [lb_chapter(b, c) for c in b['chapters']],
             'encoding': {'@type': 'MediaObject', 'encodingFormat': 'application/pdf', 'contentUrl': f'{SITE}/material/lesebuch/{b["id"]}.pdf'}}]
def lb_og(b):
    out = os.path.join(R, 'assets', 'og', f'lesebuch-{b["id"]}.jpg')
    if os.path.exists(out) and '--images' not in sys.argv: return
    im = Image.open(os.path.join(R, 'assets', 'lesebuch', f'{b["id"]}-cover.webp')).convert('RGB'); w, h = im.size
    sq = os.path.join(R, 'qa-out', f'_lb-{b["id"]}.jpg'); os.makedirs(os.path.dirname(sq), exist_ok=True)
    im.crop((0, h - w, w, h)).save(sq, quality=90)
    card(b['title'], f'Lesebuch Deutsch {b["level"]}: 10 {"Kapitel mit Übersetzung" if b["id"].startswith("fe-") else "Geschichten mit Worterklärungen"}, Übungen und PDF. Kostenlos.', out, pic=sq, kicker=f'Lesebuch · {lb_ser(b)[1]}')
EXTRA['vorbereitung'] = '\n<h2>Deine Prüfung</h2>\n' + link_list([('/vorbereitung/telc-b1/', 'telc Deutsch B1'), ('/vorbereitung/telc-b2/', 'telc Deutsch B2'), ('/vorbereitung/dtb-b1/', 'DTB B1'), ('/vorbereitung/dtb-b2/', 'DTB B2'), ('/dtz-30-tage/', 'DTZ in 30 Tagen'), ('/b1-30-tage/', 'B1 in 30 Tagen'), ('/b2-30-tage/', 'B2 in 30 Tagen'), ('/sprachbausteine/', 'Sprachbausteine B2'), ('/telc-b2-sprechen/', 'Sprechen telc B2')]) + answer_html('pruefung', 'Häufige Fragen kurz erklärt') + practice_html('hub', '/vorbereitung/')
# /ueben/ = the 5 areas of the Üben hub (site.js practiceHub, since 2026-12-18); exam tasks (Bild, DTZ-Briefe, telc B2 Sprechen)
# are linked from /pruefung/ ("Üben ohne Uhr"), games from /spiele/, reading from /lesen/
EXTRA['ueben'] = ('\n<h2>Grammatik</h2>\n' + link_list([('/grammatik/', 'Grammatik nach Thema'), ('/grammatik/rechtschreibung/', 'Rechtschreibung: das/dass, ss/ß')])
                  + '<h2>Wörter und Verben</h2>\n' + link_list([('/verben/', 'Unregelmäßige Verben'), ('/spiele/karteikarten/', 'Wörter wischen: Karteikarten A1–C1')] + WORDS)
                  + '<h2>Sprechen</h2>\n' + link_list([('/ueben/sprechen/b2/', 'Sprechaufgaben B2'), ('/laute/', 'Aussprache mit Hör-Diktat')])
                  + '<h2>Schreiben</h2>\n' + link_list([('/ueben/schreiben/', 'Schreiben A2 und B1: Brief korrigieren, Satz verbessern, Nachricht beantworten'), ('/ueben/schreiben/amtsdeutsch/', 'Amtsdeutsch in Klartext übersetzen (B2–C1)')])
                  + '<h2>Hören und Diktat</h2>\n' + link_list([('/diktat/', 'Diktat'), ('/diktat/tippfehler/', 'Tippfehler finden (B1–B2)'), ('/hoeren/', 'Hören'), ('/hoeren/telefonnotiz/', 'Telefonnotiz (DTB)')])
                  + '<p>Aufgaben im Stil der Prüfung: <a href="/pruefung/">Prüfung</a> · Lesebücher und Lesetexte: <a href="/lesen/">Lesen</a></p>\n')
# /pruefung/ block 2 "Üben ohne Uhr" (site.js exam page): one short crawlable list, no extra text – first, before
# block 3 (all model tests, answers), same order as the live page
EXTRA['pruefung'] = '\n<h2>Üben ohne Uhr</h2>\n' + link_list([('/dtz-30-tage/', 'DTZ in 30 Tagen'), ('/b1-30-tage/', 'B1 in 30 Tagen'), ('/b2-30-tage/', 'B2 in 30 Tagen'), ('/bild/', 'Bild beschreiben (DTZ)'), ('/telc-b2-sprechen/', 'Sprechen telc B2'), ('/sprachbausteine/', 'Sprachbausteine B2'), ('/beruf-b2/', 'Deutsch im Beruf B2')]) + EXTRA['pruefung']
EXTRA['lernpakete'] = '\n<h2>PDF-Dateien</h2>\n<p>Lernpakete als PDF-Datei: Du kaufst bei Digistore24 und bekommst den Link per E-Mail.</p>\n<ul>' + ''.join(f'<li><a href="/lernpakete/{k["id"]}/">{esc(k["title"])}</a> ({esc(k["level"])}, {k["pages"]} Seiten PDF{", " + esc(k["price"]) if k.get("price") else ""}{"" if k.get("buy") else ", bald erhältlich"}) – {esc(k["desc"])}</li>\n' for k in P) + '</ul>\n'

# printed books: one line per book (language editions together), without shop links
def _book_list():
    js = "global.window={};require('./site-data.js');console.log(JSON.stringify(window.DM.books.filter(b=>b.amazon)))"
    books = json.loads(subprocess.run(['node', '-e', js], cwd=R, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
    lang = {'uk': 'Ukrainisch', 'ru': 'Russisch', 'ar': 'Arabisch', 'fa': 'Persisch', 'tr': 'Türkisch', 'en': 'Englisch', 'es': 'Spanisch', 'it': 'Italienisch'}
    groups = {}
    for b in books:
        m = re.match(r'(.+)-(uk|ru|ar|fa|tr|en|es|it|de)$', b['id'])
        g = groups.setdefault(m[1] if m else b['id'], {'b': b, 'l': []})
        if m:
            g['l'].append(lang.get(m[2], 'nur Deutsch'))
    out = ''
    for g in groups.values():
        t = re.sub(r' \(Deutsch – [^)]+\)$| – Deutsch–\S+$| – \S+$', '', g['b']['title']) if g['l'] else g['b']['title']
        out += f'<li>{esc(t)} ({esc(g["b"]["level"])}' + (f'; Deutsch mit {esc(", ".join(g["l"]))}' if g['l'] else '') + ')</li>\n'
    return out


EXTRA['lernpakete'] += '<h2>Gedruckte Bücher (bei Amazon)</h2>\n<p>Gedruckte Bücher aus Papier: Du kaufst bei Amazon, und das Buch kommt mit der Post.</p>\n<ul>' + _book_list() + '</ul>\n'


def pack_buy(k):
    """Static buy button (+ sample link) from site-data.js; only when buy AND price exist (nothing invented); before the sale starts: "Bald erhältlich" + sample."""
    if not (k.get('buy') and k.get('price')):
        return '<!--cta--><p class="pkg-cta"><b>Bald erhältlich.</b>' + (f' <a class="btn ghost" href="/{esc(k["preview"])}">Leseprobe (PDF)</a>' if k.get('preview') else '') + '</p><!--/cta-->\n'
    out = f'<!--cta--><p class="pkg-cta"><a class="btn" href="{esc(k["buy"])}" rel="nofollow noopener">Jetzt kaufen – {esc(k["price"])}</a>'
    if k.get('preview'):
        out += f' <a class="btn ghost" href="/{esc(k["preview"])}">Leseprobe (PDF)</a>'
    return out + '</p>\n<p class="small">Verkauf und Bezahlung über Digistore24 (Endpreis inkl. MwSt., einmalige Zahlung). Du bekommst den Link zum Herunterladen per E-Mail. Es kommt kein Paket mit der Post.</p><!--/cta-->\n'


def pack_ld(k):
    """schema.org Product + Offer – no rating, no reviews."""
    if not (k.get('buy') and k.get('price')):
        return []
    price = re.sub(r'[^\d,.]', '', k['price']).replace(',', '.')
    img = k.get('img', '')
    # sku = package id; priceValidUntil = end of the year a month from now (renewed by every run). No rating, no reviews.
    valid = f"{(datetime.date.today() + datetime.timedelta(days=31)).year}-12-31"
    return [{'@context': 'https://schema.org', '@type': 'Product', 'name': k['title'], 'description': k['desc'], 'sku': k['id'],
             **({'image': f'{SITE}/{img}'} if img else {}),
             'brand': {'@type': 'Brand', 'name': 'Deutsch mit Dennis'},
             'offers': {'@type': 'Offer', 'price': price, 'priceCurrency': 'EUR', 'availability': 'https://schema.org/InStock',
                        'url': k['buy'], 'priceValidUntil': valid}}]


# meta descriptions of the packages: whole sentences, max. 154 characters, facts only from site-data.js (no prices)
PACK_DESC = {
    'dtz-komplettpaket': 'DTZ-Komplettpaket als PDF: Sprechen Teil 1–3, Briefe schreiben und Bilder beschreiben. Drei Lernpakete zusammen, zum Ausdrucken und Üben zu Hause.',
    'dtz-sprechen-schreiben-8': 'DTZ-Training als PDF: sich vorstellen, Bild beschreiben, gemeinsam planen, Briefe schreiben. 8 Übungsvarianten mit Redemitteln und Musterlösungen.',
    'dtz-schreiben-20-briefe': '20 Briefe für den DTZ als PDF: vom Brief an den Vermieter bis zur Entschuldigung beim Kurs. Mit Musterlösungen, Redemitteln und Checkliste.',
    'bild-beschreiben-20-bilder': '20 Alltagsbilder beschreiben wie im DTZ: zu jedem Bild Wortschatz, Leitfragen, eine Musterbeschreibung und Fragen zu deinen Erfahrungen. Als PDF.',
    'b2-beruf-redemittel': 'Redemittel B2 für Telefonat, Besprechung und E-Mail im Beruf: Meinung äußern, Vorschläge machen, Kunden antworten. Mit Beispieldialogen, als PDF.',
    'b2-wiederholer': 'B2-Prüfung wiederholen: typische Gründe fürs Nichtbestehen, ein 4-Wochen-Plan und Grammatik-Schwerpunkte für B2. PDF mit Lösungen zum Ausdrucken.',
    'lid-lernheft': '„Leben in Deutschland“ zum Ausdrucken: alle 300 allgemeinen Fragen und die 10 Fragen für NRW mit markierter Lösung und Lernplan für 10 Tage.',
    'lehrerpaket-16-stunden': '16 fertige Unterrichtsstunden A1–A2 aus dem Integrationskurs: Lehrerblatt, Ablauf mit Zeiten, Kahoot-Quiz, Übungen und Lösungen. PDF für Lehrkräfte.',
    'lehrer-briefe-dtz': 'Briefe schreiben für den DTZ unterrichten: 5 Einheiten à 90 Minuten, Kopiervorlagen, 20 Schreibaufgaben mit Musterlösung und ein Korrekturraster.',
    'lehrer-briefe-dtb-b2': 'E-Mails im Beruf B2 unterrichten: Beschwerden beantworten, interne E-Mails, Stellungnahmen. 5 Einheiten, Kopiervorlagen, 16 Aufgaben mit Musterlösung.',
    'lehrer-sprechen-dtz': 'Sprechen für den DTZ unterrichten: 5 Einheiten à 90 Minuten mit Karten zum Ausschneiden, Rollenspielen, Musterlösungen und Musterdialogen. Als PDF.',
    'lehrer-hoeren-lesen-dtz': 'Hören und Lesen für den DTZ unterrichten: 5 Einheiten à 90 Minuten, 16 Hörtexte zum Vorlesen, Lesetexte und 12 Strategiekarten. Mit allen Lösungen.',
    'dtz-wiederholer': 'DTZ wiederholen und von A2 zu B1 kommen: Standort-Check, 6-Wochen-Plan mit 3 Wegen, Texte verbessern und Sprechen üben. PDF mit allen Lösungen.',
    'telefonieren-a2-b1': '15 Telefonate aus dem Alltag mit Ton (KI-Stimmen): hören, eine Rolle mitsprechen, selbst anrufen. PDF mit Transkripten und Lösungen.',
    'dtz-grammatik': 'Grammatik für den DTZ als PDF: Selbsttest, 15 Themen mit 300 Aufgaben, 12 Lückenbriefe im Stil von Lesen Teil 5 und ein Abschlusstest. Mit Lösungen.',
    'dtz-andere-woerter': 'DTZ Hören und Lesen üben: gleiche Bedeutung mit anderen Wörtern erkennen. 120 Satzpaare, 226 Aufgaben mit Lösungen und 6 typische Fallen. Als PDF.',
    'lehrer-bewerten-dtz': 'Leistungen für den DTZ einschätzen: 12 erfundene Lernertexte und 10 Gespräche mit Kommentar, Grenzfälle A2/B1, Bögen und Satzbausteine. Als PDF.',
    'lehrer-lernstand-dtz': 'Lernstand im DTZ-Kurs prüfen: 3 Kurztests à 45 Minuten mit Lösungen, Kursübersicht, Fördermatrix und 12 Förderblöcken à 20 Minuten. PDF für Lehrkräfte.',
    'lehrer-hoeren-beruf': '6 Stunden Hören im Beruf: 12 Hörtexte (KI-Stimmen), Arbeitsblätter für B1 und B2, Rollenkarten und Lösungen. PDF für Lehrkräfte.',
    'lehrer-drei-niveaus-dtz': '8 DTZ-Stunden für gemischte Kurse: gleiches Thema, Arbeitsblätter in drei Stufen und eine gemeinsame Aufgabe. Mit Lösungen. PDF für Lehrkräfte.',
}
assert all(len(v) <= 154 for v in PACK_DESC.values()), [k for k, v in PACK_DESC.items() if len(v) > 154]


def pack_html(k):
    out = pack_buy(k) + f'\n<p><b>Niveau:</b> {esc(k["level"])} · <b>Ziel:</b> {esc(k["target"])} · {k["pages"]} Seiten PDF' + (f' · {esc(k["price"])}' if k.get('price') else '') + '</p>\n'
    if k.get('contents'):
        out += '<h2>Inhalt</h2>\n<ul>' + ''.join(f'<li>{esc(c)}</li>' for c in k['contents']) + '</ul>\n'
    if k.get('note'):
        out += f'<p>{esc(k["note"])}</p>\n'
    return out + '<p><a href="/lernpakete/">Alle PDFs und Bücher</a></p>\n'


SECTIONS = [(r, t, re.sub(r'\d+ eigene Lieder', f'{len(Z["songs"])} eigene Lieder', d)) for r, t, d in SECTIONS]
FAQ_FILL = {'songs': len(Z['songs']), 'games': len(GAMES)}
urls = [SITE + '/']
H1 = {'lernpakete': 'PDF oder Buch?'}  # H1 of an area page where it stays shorter than the search title
for route, t, dsc in SECTIONS:
    card(t, dsc, os.path.join(R, O, route + '.jpg'))
    faq = [(q.format(**FAQ_FILL), a.format(**FAQ_FILL)) for q, a in AREA_FAQ.get(route, [])]
    urls.append(stub(route, t, dsc, f'{O}/{route}.jpg', EXTRA.get(route, ''), EXTRA_LD.get(route), faq, H1.get(route)))
# AEO/GEO for every game and reading-book page: short answer under the H1 + author/date line (stub() via KURZ).
# Facts only from the game/book data; "Stand" = date of the last git commit of the file the content comes from.
def git_day(*rel):
    d = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', *rel], cwd=R, capture_output=True, text=True).stdout.strip()
    return f'{d[8:10]}.{d[5:7]}.{d[:4]}' if d else ''


def first_words(text, n=60):
    '''whole sentences up to n words (at least the first sentence)'''
    out = []
    for sent in re.split(r'(?<=[.!?])\s+', text.strip()):
        if out and len(' '.join(out + [sent]).split()) > n:
            break
        out.append(sent)
    return ' '.join(out)


GAME_FILE = {'b2': 'spiele/b2.js', 'alltag': 'spiele/alltag.js', 'lid': 'spiele/lid-spiele.js'}
for g in GAMES:
    src = next((f for f in (f'spiele/{g["id"]}.js', GAME_FILE.get(g['cat'])) if f and os.path.exists(os.path.join(R, f))), None)
    day = git_day(src) if src else ''
    if day and f'spiele/{g["id"]}' not in KURZ:
        if g['id'] in GAME_SEO:
            txt = f'{GAME_SEO[g["id"]]["lead"]} {g["intro"]}'
        else:
            txt = (f'„{g["title"]}“ ist ein kostenloses Lernspiel zum Deutschlernen für Niveau {g["level"]} '
                   f'(Bereich: {CAT_TXT.get(g["cat"], "Lernspiel")}). {g["desc"]} Das Spiel läuft im Browser auf Handy und Computer, ohne Anmeldung.')
        KURZ[f'spiele/{g["id"]}'] = {'text': first_words(txt), 'stand': day}
for b in LB:
    new = lb_tr(b) or lb_audio(b)
    day = git_day(f'lesebuch/{b["id"]}.json', *([f'lesebuch-tr/{b["id"]}.json', f'lesebuch-tr/{b["id"]}.en.json'] if lb_tr(b) else []), *(['tools/lesebuch-audio.json' if lb_ext(b) else lb_mp3(b, 1)] if lb_audio(b) else []))
    if day and f'lesen/buch/{b["id"]}' not in KURZ:
        KURZ[f'lesen/buch/{b["id"]}'] = {'stand': day, 'text': lb_kurz(b) if new else first_words(
            f'„{b["title"]}“ ist ein kostenloses Lesebuch für Deutschlernende auf Niveau {b["level"]} aus der Reihe „{lb_ser(b)[1]}“: '
            f'{len(b["chapters"])} Kapitel ({lb_ser(b)[2]}), mit Worterklärungen, Übungen nach jedem Kapitel und PDF. '
            + ('Jedes Kapitel hat ein Rätsel: Die Hinweise stehen im Text, und du suchst die Lösung.' if b['chapters'][0].get('riddle') else b['intro']))}
for b in LB:
    lb_og(b)
    long, short, what = lb_kw(b)
    t = next((s for s in (f'{k.format(lv=b["level"])}: {b["title"]}' for k in (long, short)) if len(s) < 60), f'{short.format(lv=b["level"])}: {b["title"]}')
    urls.append(stub(f'lesen/buch/{b["id"]}', t, lb_desc(b, what), f'{O}/lesebuch-{b["id"]}.jpg', lb_html(b), lb_ld(b), h1=f'{b["title"]} – Lesebuch Deutsch {b["level"]}'))
urls.append(stub('simulation/lid', 'Einbürgerungstest online üben: 33 Fragen mit Uhr',
                 'Kostenlose Testsimulation für den Einbürgerungstest und „Leben in Deutschland“: 33 Fragen wie im echten Test, 60 Minuten, mit Auswertung und Lösungen.',
                 f'{O}/lid.jpg', '''
<h2>So läuft die Simulation</h2>
<ul><li>33 Fragen wie im echten Test: 30 Fragen für ganz Deutschland und 3 Fragen zu deinem Bundesland.</li>
<li>60 Minuten Zeit, zu jeder Frage 4 Antworten – eine ist richtig.</li>
<li>Am Ende siehst du dein Ergebnis und alle Lösungen. Bestanden: Orientierungskurs ab 15 richtigen Antworten, Einbürgerungstest ab 17 richtigen Antworten (Stand: 02.01.2027, Quelle: BAMF).</li></ul>
<p><a href="/#simulation/lid">▶ Simulation starten</a> · <a href="/lid/">Alle 310 Fragen nach Themen üben</a> · <a href="/pruefungsinfo/lid/">Infos zum Test</a></p>
<p>Die Fragen stammen aus dem öffentlichen Fragenkatalog des BAMF. Diese Website ist nicht vom BAMF.</p>
''' + LANDS + answer_html('lid'), [{'@context': 'https://schema.org', '@type': 'LearningResource', 'name': 'Testsimulation Einbürgerungstest / Leben in Deutschland',
        'url': f'{SITE}/simulation/lid/', 'inLanguage': 'de', 'isAccessibleForFree': True, 'learningResourceType': 'Prüfungssimulation',
        'educationalLevel': 'A2–B1', 'teaches': 'Einbürgerungstest, Leben in Deutschland'}]))
for g in GAMES:
    if g['id'] in GAME_SEO:
        S = GAME_SEO[g['id']]
        urls.append(stub('spiele/' + g['id'], S['title'], S['desc'], f"{O}/{GAME_OG.get(g['id'], 'spiele.jpg')}", game_seo_html(g['id']) + game_html(g), game_seo_ld(g), S['faq']))
        continue
    urls.append(stub('spiele/' + g['id'], game_title(g), game_desc(g), f"{O}/{GAME_OG.get(g['id'], 'spiele.jpg')}", game_html(g), game_ld(g)))
for k in P:
    sub = f"{k['level']} · {k['target']} · {k['pages']} Seiten PDF" + (f" · {k['price']}" if k.get('price') else '')
    card(k['title'], sub, os.path.join(R, O, 'paket-' + k['id'] + '.jpg'), pic=os.path.join(R, k['img']), kicker='Lernpaket' if k['group'] != 'lehrende' else 'Für Lehrkräfte')
    urls.append(stub('lernpakete/' + k['id'], k['title'], PACK_DESC.get(k['id'], k['desc']), f"{O}/paket-{k['id']}.jpg", pack_html(k), pack_ld(k)))
# robots.txt: everyone may crawl; AI search/answer crawlers are named explicitly (GEO/AEO)
AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
           'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot']
# /tools/ holds only build scripts and templates (e.g. tools/legal/*.html), nothing the app loads -> not crawled
robots = 'User-agent: *\nAllow: /\nDisallow: /tools/\n\n' + ''.join(f'User-agent: {b}\n' for b in AI_BOTS) + 'Allow: /\nDisallow: /tools/\n\n' \
    + f'Sitemap: {SITE}/sitemap.xml\n# Overview for AI assistants: {SITE}/llms.txt (full list: {SITE}/llms-full.txt)\n'
open(os.path.join(R, 'robots.txt'), 'w', encoding='utf-8', newline='\n').write(robots)
print(len(urls), 'Seiten')
# readable content pages (songs, LiD questions, simulations, legal pages) are built next;
# its last step runs tools/build-sitemap.js, which writes sitemap.xml (with <lastmod>)
subprocess.run([sys.executable, '-X', 'utf8', os.path.join(R, 'tools', 'make-seo-pages.py')], cwd=R, check=True)  # same Python (works on Windows too)
# llms-full.txt (llms.txt + every page from the fresh sitemap) for AI assistants
subprocess.run([sys.executable, '-X', 'utf8', os.path.join(R, 'tools', 'make-llms-full.py')], cwd=R, check=True)
