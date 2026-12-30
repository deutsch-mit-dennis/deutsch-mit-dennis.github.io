"""write_page(file, html): used by all page generators.

The generators stamp the day of the run into every page (JSON-LD dateModified, "Stand" line at the end).
If nothing else changed, the existing file is kept, so <lastmod> in sitemap.xml only moves when the
content really changed (Google only trusts lastmod when it is consistently correct).
A run date in visible text must sit in <span class="small">Stand: …</span> (or <p class="small stand">), otherwise
every run rewrites the page. App copies (make-share-pages.py) change with every bundle build anyway (?v= stamps);
for them tools/build-sitemap.js takes <lastmod> from a hash of the crawlable content (tools/sitemap-lastmod.json).
"""
import datetime
import html
import os
import re
import urllib.parse

# only the two lines that carry the date of the generator run – not the source dates ("Stand: … Quelle: …")
RUN_DATE = re.compile(r'"dateModified": "\d{4}-\d\d-\d\d"|<(?:span class="small"|p class="small stand")>Stand: \d\d\.\d\d\.\d{4}<')


KAFFEE = '<script defer src="/kaffee.js?v=20261225a"></script>'


TODAY = datetime.date.today().isoformat()
MOD = re.compile(r'"dateModified": "(\d{4}-\d\d-\d\d)"')


def _same(old, doc):
    """True when old and doc differ only in run dates. A dateModified that is not today's date is a real
    content date (e.g. the "Stand" of exam facts) and is compared like any other text."""
    if RUN_DATE.sub('', old) != RUN_DATE.sub('', doc):
        return False
    o, n = MOD.findall(old), MOD.findall(doc)
    return len(o) == len(n) and all(b == TODAY or a == b for a, b in zip(o, n))


FOOTER = re.compile(r'<footer>.*?</footer>|<style>.*?</style>|<script defer src="/kaffee\.js\?v=\w+"></script>', re.S)


def _keep_dates(old, doc):
    """Only the site footer, the CSS or the version stamp of kaffee.js changed (same content): write the new page, but keep the run dates of the old file –
    that is no content check, "Stand" and dateModified must not move on hundreds of pages."""
    if '<footer>' not in doc or not _same(FOOTER.sub('', old), FOOTER.sub('', doc)):
        return doc
    dates = RUN_DATE.findall(old)
    if len(dates) != len(RUN_DATE.findall(doc)):
        return doc
    it = iter(dates)
    return RUN_DATE.sub(lambda m: next(it), doc)


CONTACT = 'dennis.prudnikau@gmail.com'  # the public address from /impressum/

# header of all readable static pages: brand, search (/#suche) and start page
HEADER = ('<header><a class="brand" href="/">Deutsch <i>mit Dennis</i></a><span class="hnav">'
          '<a class="hsearch" href="/#suche" aria-label="Suche" title="Suche">'
          '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" focusable="false">'
          '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></a>'
          '<a href="/#start">Startseite</a></span></header>')


def report_line(url):
    """One quiet "found a mistake?" line at the end of exercise and exam-fact pages. Nothing is sent
    automatically; the address is visible in case mailto does not work."""
    q = urllib.parse.urlencode({'subject': 'Fehler gefunden: ' + url, 'body': 'Seite: ' + url + '\n\n'}, quote_via=urllib.parse.quote)
    return (f'<p class="report">Fehler gefunden? Ein Prüfer liest mit – schreib mir: '
            f'<a href="mailto:{CONTACT}?{html.escape(q)}">{CONTACT}</a></p>')


def write_page(file, doc):
    """Write doc unless the file on disk differs only in the run dates. Returns True when written."""
    # support cup (kaffee.js) on every generated page; app copies already load it
    if '</body>' in doc and 'kaffee.js' not in doc:
        doc = doc.replace('</body>', KAFFEE + chr(10) + '</body>', 1)
    if os.path.exists(file):
        old = open(file, encoding='utf-8').read()  # universal newlines: CRLF checkouts compare equal
        if _same(old, doc):
            return False
        doc = _keep_dates(old, doc)
    os.makedirs(os.path.dirname(file), exist_ok=True)
    with open(file, 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(doc)
    return True
