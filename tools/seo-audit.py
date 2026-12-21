#!/usr/bin/env python3
"""SEO health check for all static HTML pages (no network, no browser needed).

Checks per page: <html lang="de">, exactly one <h1>, title length (< 60; lid/frage-* max. 70),
meta description length (< 155), <img> without alt, blocking <script src>,
JSON-LD types present and parseable, MusicRecording on every song page,
a 40–60 word "Kurz gesagt" answer on the 7 hub pages (incl. /lid/). AEO guards (G8, 2026-12-19): every
/pruefungsinfo/<exam>/ page has "Das Wichtigste in Kürze" + a FAQPage; FAQPage questions on /pruefungsinfo/ pages
are visible in the text; every "Stand: <date>" on /pruefungsinfo/ and /lid/ is a stand/STAND of pruefung-fakten.js;
the facts block in llms.txt equals the block freshly built from pruefung-fakten.js (tools/llms_facts.py).
Prints a Markdown table of deviations.

Run in the repo folder:  python3 tools/seo-audit.py          (deviations only)
                         python3 tools/seo-audit.py --all    (every page)
                         python3 tools/seo-audit.py --imgs   (list <img> without alt in HTML, JS, CSS-free)
Content inside <noscript> is ignored for the H1 count (browsers with JavaScript
do not render it)."""
import json
import os
import re
import sys
from html import unescape
from html.parser import HTMLParser

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {".git", "node_modules", "qa-out", "tools", ".github", "assets", "audio"}  # material/ has readable worksheet pages since 2026-11-13
SKIP_FILES = {"google34659683a6a2bee5.html", "google4d11dd3b62b27ae8.html"}
MAX_TITLE, MAX_DESC = 60, 155
LID_TITLE_MAX = 70  # lid/frage-*: whole question + " | LiD" (tools/make-seo-pages.py lid_title), max. 70 characters
HUBS = {f"{h}/index.html" for h in ("lieder", "kurs", "ueben", "spiele", "pruefung", "lesen", "lid")}
sys.path.insert(0, os.path.join(R, "tools"))
import llms_facts  # noqa: E402

FAKTEN = llms_facts.load()
# every date that pruefung-fakten.js gives as a check date (global STAND, per-exam/per-block stand, DTB digital)
FAKT_DATES = {FAKTEN["stand"], FAKTEN["digital"]["stand"]} | {x.get("stand") for x in FAKTEN["data"].values() if x.get("stand")} | {
    b["stand"] for x in FAKTEN["data"].values() for b in x["blocks"] if b.get("stand")}
STAND_PAGES = re.compile(r"(pruefungsinfo/.*|lid)/index\.html")


def visible_text(html_txt):
    t = re.sub(r"<(script|style|template)[^>]*>.*?</\1>", " ", html_txt, flags=re.S)
    return " ".join(unescape(re.sub(r"<[^>]+>", " ", t)).split())


def kurz_words(path):
    """Words of the short answer: <p class="dm-kurz-text"> (app copies) or <p class="kurz"><b>Kurz gesagt:</b> (/kurs/)."""
    t = open(path, encoding="utf-8").read()
    m = re.search(r'<p class="dm-kurz-text">(.*?)</p>', t, re.S) or re.search(r'<p class="kurz"><b>Kurz gesagt:</b>(.*?)</p>', t, re.S)
    return len(re.sub(r"<[^>]+>", " ", m.group(1)).split()) if m else 0


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.lang = None
        self.h1 = 0
        self.h1_noscript = 0
        self.title = ""
        self._in_title = False
        self.desc = None
        self.noscript = 0
        self.imgs_no_alt = []
        self.blocking = []
        self.ld = []
        self._ld = False
        self._ldbuf = ""
        self.noindex = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang = a.get("lang")
        elif tag == "noscript":
            self.noscript += 1
        elif tag == "title":
            self._in_title = True
        elif tag == "h1":
            if self.noscript:
                self.h1_noscript += 1
            else:
                self.h1 += 1
        elif tag == "meta":
            n = (a.get("name") or "").lower()
            if n == "description":
                self.desc = a.get("content") or ""
            if n == "robots" and "noindex" in (a.get("content") or "").lower():
                self.noindex = True
        elif tag == "img" and not self.noscript:
            if "alt" not in a:
                self.imgs_no_alt.append(a.get("src", "?"))
        elif tag == "script":
            if a.get("type") == "application/ld+json":
                self._ld, self._ldbuf = True, ""
            elif a.get("src") and "defer" not in a and "async" not in a and a.get("type") != "module":
                self.blocking.append(a["src"])

    def handle_endtag(self, tag):
        if tag == "noscript":
            self.noscript = max(0, self.noscript - 1)
        elif tag == "title":
            self._in_title = False
        elif tag == "script" and self._ld:
            self._ld = False
            try:
                self.ld.append(json.loads(self._ldbuf))
            except ValueError:
                self.ld.append({"@type": "INVALID-JSON"})

    def handle_data(self, d):
        if self._in_title:
            self.title += d
        if self._ld:
            self._ldbuf += d


def ld_types(blocks):
    out = []

    def walk(o):
        if isinstance(o, dict):
            t = o.get("@type")
            if t:
                out.extend(t if isinstance(t, list) else [t])
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)

    walk(blocks)
    return out


def pages():
    for root, dirs, files in os.walk(R):
        dirs[:] = [d for d in dirs if d not in {".git", "node_modules", "qa-out"}]
        # top-level asset folders are skipped (below), nested ones (e.g. lernpakete/x/audio) are not
        for f in files:
            if f.endswith(".html") and f not in SKIP_FILES:
                p = os.path.join(root, f)
                rel = os.path.relpath(p, R).replace("\\", "/")
                if rel.split("/")[0] in SKIP_DIRS or rel.startswith("_"):  # _seo-backup-*, _seo-tools: local, gitignored
                    continue
                yield rel


def url_of(rel):
    return "/" + (rel[:-10] if rel.endswith("index.html") else rel)


def audit():
    rows = []
    for rel in sorted(pages()):
        p = Page()
        p.feed(open(os.path.join(R, rel), encoding="utf-8", errors="replace").read())
        probs = []
        if p.lang != "de":
            probs.append(f"lang={p.lang!r}")
        # app pages (the start page and its copies) get their H1 from JavaScript; the <noscript> H1 is their fallback
        app = rel == "index.html" or '<base href="/">' in open(os.path.join(R, rel), encoding="utf-8").read()
        h1 = p.h1 or (1 if p.h1_noscript == 1 and app else 0)
        if h1 != 1:
            probs.append(f"{p.h1} × H1")
        t = " ".join(p.title.split())
        if not t:
            probs.append("kein Title")
        elif len(t) > (LID_TITLE_MAX if rel.startswith("lid/frage-") else MAX_TITLE - 1):
            probs.append(f"Title {len(t)} Z.")
        if p.desc is None:
            probs.append("keine Description")
        elif len(p.desc) >= MAX_DESC:
            probs.append(f"Description {len(p.desc)} Z.")
        if p.imgs_no_alt:
            probs.append(f"{len(p.imgs_no_alt)} img ohne alt")
        if p.blocking:
            probs.append(f"{len(p.blocking)} Script ohne defer")
        types = ld_types(p.ld)
        if "INVALID-JSON" in types:
            probs.append("JSON-LD kaputt")
        # LearningResource / Course: description and provider are required (Google course snippet, 2026-12-21)
        for blk in (b for x in p.ld for b in (x if isinstance(x, list) else [x]) if isinstance(b, dict)):
            if blk.get("@type") in ("LearningResource", "Course"):
                miss = [k for k in ("description", "provider") if not blk.get(k)]
                if miss:
                    probs.append(f"{blk['@type']} ohne {', '.join(miss)}")
        # indexable pages tell Google it may show large preview images and long snippets (2026-12-21)
        if not p.noindex and "max-image-preview:large" not in open(os.path.join(R, rel), encoding="utf-8").read():
            probs.append("ohne robots max-image-preview")
        # song pages: MusicRecording (of a MusicComposition) next to the LearningResource (GEO, since 2026-12-18)
        if re.fullmatch(r"lieder/[a-c]\d-[\w-]+/index\.html", rel) and not {"MusicRecording", "MusicComposition"} <= set(types):
            probs.append("Lied ohne MusicRecording")
        # hub pages: short answer "Kurz gesagt" with 40-60 words right under the H1 (AEO/GEO)
        if rel in HUBS:
            k = kurz_words(os.path.join(R, rel))
            if not 40 <= k <= 60:
                probs.append(f"Kurz-gesagt-Block {k} Wörter (soll 40–60)")
        # AEO guards for the exam fact pages and the LiD hub (G8)
        raw = open(os.path.join(R, rel), encoding="utf-8").read()
        if re.fullmatch(r"pruefungsinfo/[\w-]+/index\.html", rel):
            if "Das Wichtigste in Kürze" not in raw:
                probs.append("ohne „Das Wichtigste in Kürze“")
            if "FAQPage" not in types:
                probs.append("ohne FAQPage")
        if rel.startswith("pruefungsinfo/"):
            vis = visible_text(raw)
            for b in p.ld:
                for blk in (b if isinstance(b, list) else [b]):
                    if isinstance(blk, dict) and blk.get("@type") == "FAQPage":
                        miss = [q["name"] for q in blk.get("mainEntity", []) if " ".join(q["name"].split()) not in vis]
                        if miss:
                            probs.append(f"FAQPage-Frage nicht sichtbar: {miss[0][:50]}")
        if STAND_PAGES.fullmatch(rel):
            wrong = sorted({d for d in re.findall(r"Stand[^:<]{0,30}:\s*(\d\d\.\d\d\.\d{4})", visible_text(raw)) if d not in FAKT_DATES})
            if wrong:
                probs.append(f"Stand-Datum nicht in pruefung-fakten.js: {', '.join(wrong)}")
        rows.append((rel, url_of(rel), probs, t, len(t), len(p.desc or ""), p.h1, types, p.noindex))
    return rows


def img_scan():
    """<img> tags without alt attribute in HTML files and in JS template strings."""
    pat = re.compile(r"<img\b[^>]*>", re.I)
    hits = []
    for root, dirs, files in os.walk(R):
        dirs[:] = [d for d in dirs if d not in {".git", "node_modules", "qa-out", "tools"}]
        for f in files:
            if not f.endswith((".html", ".js", ".mjs")) or f.endswith(".min.js"):
                continue
            p = os.path.join(root, f)
            rel = os.path.relpath(p, R).replace("\\", "/")
            txt = open(p, encoding="utf-8", errors="replace").read()
            for m in pat.finditer(txt):
                tag = m.group(0)
                if not re.search(r"\balt\s*=", tag):
                    line = txt.count("\n", 0, m.start()) + 1
                    hits.append((rel, line, tag[:160]))
    return hits


if __name__ == "__main__":
    if "--imgs" in sys.argv:
        for rel, line, tag in img_scan():
            print(f"{rel}:{line}: {tag}")
        sys.exit(0)
    rows = audit()
    # llms.txt: the facts block must be the one built from pruefung-fakten.js right now (not older, not edited by hand)
    _llms = open(os.path.join(R, "llms.txt"), encoding="utf-8").read()
    if llms_facts.current_block(_llms) != llms_facts.facts_block(FAKTEN):
        rows.append(("llms.txt", "/llms.txt", ["Faktenblock fehlt oder veraltet – py -X utf8 tools/make-answer-pages.py"], "", 0, 0, 0, [], False))
    show_all = "--all" in sys.argv
    bad = [r for r in rows if r[2]]
    print(f"{len(rows)} Seiten geprüft, {len(bad)} mit Abweichungen\n")
    print("| Seite | Abweichung | Title (Länge) | Description (Länge) |")
    print("|---|---|---|---|")
    for rel, url, probs, t, tl, dl, h1, types, noindex in rows:
        if probs or show_all:
            print(f"| {url} | {'; '.join(probs) or 'ok'} | {t[:70]} ({tl}) | {dl} |")
