#!/usr/bin/env python3
"""Checks the long overview text ("Prüfungen im Überblick") in index.html and counts its words.

Since 2026-12-04 the text is NOT on the start page any more. It is edited ONCE in index.html inside
<template id="dm-intro-tpl"> between <!--intro:start--> and <!--intro:end--> (a <template> is inert:
not shown, not indexed on the start page).
- tools/make-share-pages.py puts it as a live block + <noscript> copy into /pruefung/ only.
- site.js folds it in at the bottom of the exam page (#pruefung) under "Prüfungen im Überblick".

Run in the repo folder:  python3 tools/sync-home-intro.py      (then python3 tools/make-share-pages.py)
"""
import os
import re

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(R, "index.html"), encoding="utf-8").read()
m = re.search(r'<!--intro:start-->\n<template id="dm-intro-tpl">\n(<section id="dm-intro".*?</section>)\n</template>\n<script>window\.DMIntroTpl=[^<]*</script>\n<!--intro:end-->', s, re.S)
if not m:
    raise SystemExit('index.html: <template id="dm-intro-tpl"> between the intro markers not found')
if "<h1" in m.group(1):
    raise SystemExit("the overview text must not contain an <h1> (the exam page has its own)")
text = re.sub(r"<[^>]+>", " ", m.group(1))
words = len(re.findall(r"[A-Za-zÄÖÜäöüß0-9„“\-–]+", text))
print(f"overview text ok – about {words} words")
