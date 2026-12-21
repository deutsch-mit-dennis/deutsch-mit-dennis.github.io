"""Author markup (schema.org Person) for every generated page, 2026-12-21.

Crawlers read each page on its own: an {"@id": "#dennis"} reference only resolves on the start page, so every
page carries the core of the Person from index.html (single source: its JSON-LD) – name, profile page, job,
topics, the three channels (sameAs) and the organisation. No visible text, markup only.
"""
import json
import os
import re

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://deutsch-mit-dennis.de"


def _person():
    src = open(os.path.join(R, "index.html"), encoding="utf-8").read()
    for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>', src, re.S):
        try:
            data = json.loads(blk)
        except ValueError:
            continue
        for o in data.get("@graph", [data]) if isinstance(data, dict) else data:
            if isinstance(o, dict) and o.get("@type") == "Person":
                return o
    return {}


_P = _person()
AUTHOR = {
    "@type": "Person",
    "@id": SITE + "/#dennis",
    "name": "Dennis Prudnikau",
    "url": SITE + "/ueber-mich/",
    "jobTitle": _P.get("jobTitle", "DaZ-Lehrer und Prüfer (DTZ, telc, DTB)"),
    **({"knowsAbout": _P["knowsAbout"]} if _P.get("knowsAbout") else {}),
    **({"sameAs": _P["sameAs"]} if _P.get("sameAs") else {}),
    "worksFor": {"@id": SITE + "/#org"},
}
