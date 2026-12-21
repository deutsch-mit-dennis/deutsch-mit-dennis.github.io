#!/usr/bin/env python3
"""Rebuild the <head> SEO block and the crawler header (.kt-seo) of all Kurstagebuch pages.

Run after adding a day (data in kurstagebuch/daten/tage.js):  py -X utf8 tools/kurstagebuch/seo_head.py
Writes per page: title (<60), description (120-155), canonical, Open Graph, Twitter card,
JSON-LD (BreadcrumbList + Article / LearningResource / CollectionPage), body data-updated
(= last real change of the day's data file, from git) and a short-answer paragraph + byline + links
inside <header class="kt-seo"> (kt.js removes that header when the live page renders)."""
import datetime
import html
import json
import os
import re
import subprocess

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
KT = os.path.join(R, "kurstagebuch")
SITE = "https://deutsch-mit-dennis.de"
ASSET_V = "20261211s"  # ?v= for kt.css / kt.js (bump when those files change)
OG_IMG = {"2026-11-26": "berufe"}  # day-specific share image; default: kurstagebuch.jpg (make-share-pages.py), else start
OG_DEFAULT = "kurstagebuch" if os.path.isfile(os.path.join(R, "assets", "og", "kurstagebuch.jpg")) else "start"
LANGS = "Ukrainisch, Arabisch, Persisch, Türkisch, Rumänisch, Albanisch, Mongolisch und Französisch"
e = html.escape
t_ = lambda s: html.escape(s, quote=False)  # text nodes


def de(d):
    y, m, t = d.split("-")
    return f"{t}.{m}.{y}"


def changed(*rel):
    """Date of the last real change: uncommitted edit -> file date, else last git commit."""
    best = ""
    for r in rel:
        p = os.path.join(R, r)
        if not os.path.exists(p):
            continue
        dirty = subprocess.run(["git", "status", "--porcelain", "--", r], cwd=R, capture_output=True, text=True).stdout.strip()
        if dirty:
            d = datetime.date.fromtimestamp(os.path.getmtime(p)).isoformat()
        else:
            d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", r], cwd=R, capture_output=True, text=True).stdout.strip()
        best = max(best, d)
    return best


def days():
    src = open(os.path.join(KT, "daten", "tage.js"), encoding="utf-8").read()
    out = []
    for m in re.finditer(r"\{\s*date:\s*\"([^\"]+)\",\s*nr:\s*(\d+),\s*title:\s*\"([^\"]+)\",\s*level:\s*\"([^\"]+)\",\s*teaser:\s*\"([^\"]+)\"", src):
        out.append(dict(date=m[1], nr=int(m[2]), title=m[3], level=m[4], teaser=m[5]))
    return out


def trim(t, n):
    """Drop trailing ', …' / ' – …' parts of a day title until it is at most n characters long."""
    while len(t) > n:
        cut = max(t.rfind(", "), t.rfind(" – "))
        if cut <= 0:
            break
        t = t[:cut]
    return t


def first_fit(cands, lo=0, hi=59):  # titles must stay < 60 characters (tools/seo-audit.py)
    for c in cands:
        if lo <= len(c) <= hi:
            return c
    return min(cands, key=len)


def fill_desc(base, extras, hi=155):
    """Append optional true phrases until the description is 120-155 characters."""
    d = base
    for x in extras:
        if len(d) >= 120:
            break
        if len(d + x) <= hi:
            d += x
    return d


def crumbs(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items)]}


def head(title, desc, url, og, ogtype, ld):
    img = f"{SITE}/assets/og/{og}.jpg"
    return (f'<title>{t_(title)}</title>\n'
            f'<meta name="description" content="{e(desc)}">\n'
            f'<link rel="canonical" href="{url}">\n'
            '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">\n'
            f'<meta property="og:type" content="{ogtype}">\n'
            f'<meta property="og:site_name" content="Deutsch mit Dennis">\n'
            f'<meta property="og:locale" content="de_DE">\n'
            f'<meta property="og:url" content="{url}">\n'
            f'<meta property="og:title" content="{e(title)}">\n'
            f'<meta property="og:description" content="{e(desc)}">\n'
            f'<meta property="og:image" content="{img}">\n'
            f'<meta property="og:image:width" content="1200">\n'
            f'<meta property="og:image:height" content="630">\n'
            f'<meta name="twitter:card" content="summary_large_image">\n'
            f'<meta name="twitter:title" content="{e(title)}">\n'
            f'<meta name="twitter:description" content="{e(desc)}">\n'
            f'<meta name="twitter:image" content="{img}">\n'
            + "".join(f'<script type="application/ld+json">{json.dumps(b, ensure_ascii=False)}</script>\n' for b in ld))


def write(rel, head_html, seo_html, updated):
    p = os.path.join(R, rel)
    s = open(p, encoding="utf-8").read()
    a = s.index('<meta name="viewport"')
    a = s.index("\n", a) + 1
    b = s.index('<link rel="icon"')
    s = s[:a] + head_html + s[b:]
    s = re.sub(r'<header class="kt-seo">.*?</header>', lambda _: f'<header class="kt-seo">{seo_html}</header>', s, flags=re.S)
    s = re.sub(r"(/kurstagebuch/kt\.(?:css|js))\?v=\w+", rf"\1?v={ASSET_V}", s)
    s = re.sub(r'(<body data-view="[^"]+")(?: data-date="[^"]+")?(?: data-updated="[^"]+")?', lambda m: m[1] + (f' data-date="{rel.split("/")[1]}"' if rel.count("/") > 1 else "") + f' data-updated="{updated}"', s, 1)
    open(p, "w", encoding="utf-8", newline="\n").write(s)


def byline(updated):
    return f'<p>Von Dennis Prudnikau, DaZ-Lehrer und Prüfer · Stand: {de(updated)}</p>'


def main():
    D = days()
    author = {"@id": f"{SITE}/#dennis"}
    pub = {"@id": f"{SITE}/#org"}
    report = []
    for d in D:
        date, nr, lv, t = d["date"], d["nr"], d["level"], d["title"]
        base = f"{SITE}/kurstagebuch/{date}/"
        og = OG_IMG.get(date, OG_DEFAULT)
        short = t.split(" – ")[0]
        # protocol page
        upd = changed(f"kurstagebuch/daten/{date}.js")
        title = first_fit([f"Tag {nr}: {t} – Kurstagebuch {lv}", f"Tag {nr}: {t} | Kurstagebuch", f"Kurstagebuch {lv} Tag {nr}: {t}",
                           f"Tag {nr}: {t}", f"Tag {nr}: {trim(t, 59 - len(f'Tag {nr}: '))}", f"Kurstagebuch {lv} Tag {nr}: {short}"])
        desc = fill_desc(f"Kurstagebuch {lv}, Tag {nr} ({de(date)}): {t}.", [" Wörter, Redemittel und Regeln mit Übersetzungen in 8 Sprachen.",
                                                                            " Mit Übungen für das Handy.", " Kostenlos."])
        if len(desc) > 155:
            desc = fill_desc(f"Kurstagebuch {lv}, Tag {nr} ({de(date)}): {t}.", [" Mit Übersetzungen in 8 Sprachen.", " Kostenlos."])
        ld = [crumbs([("Start", "/"), ("Kurstagebuch", "/kurstagebuch/"), (f"Tag {nr}", f"/kurstagebuch/{date}/")]),
              {"@context": "https://schema.org", "@type": "Article", "headline": f"Kurstagebuch {lv} Tag {nr}: {t}"[:110], "description": desc,
               "url": base, "mainEntityOfPage": base, "datePublished": date, "dateModified": upd, "inLanguage": "de",
               "image": f"{SITE}/assets/og/{og}.jpg", "author": author, "publisher": pub,
               "isPartOf": {"@type": "CollectionPage", "@id": f"{SITE}/kurstagebuch/"}}]
        pdf = f"/kurstagebuch/{date}/protokoll-{date}.pdf"
        links = [(f"/kurstagebuch/{date}/ueben/", f"Übungen zu Tag {nr}")]
        if os.path.exists(os.path.join(R, pdf.lstrip("/"))):
            links.append((pdf, f"Protokoll Tag {nr} als PDF"))
        links += [("/kurstagebuch/", "Alle Kurstage im Überblick"), ("/niveau/a1/", "Alles für Niveau A1"), ("/a1-woerter/", "A1-Wörter nach Alltagsthemen")]
        lead = (f"Das Kurstagebuch {lv}, Tag {nr} vom {de(date)}, ist das Protokoll einer Stunde im Integrationskurs. {d['teaser']} "
                f"Wörter, Redemittel und Regeln stehen mit Übersetzungen in 8 Sprachen: {LANGS}.")
        if len(lead.split()) > 60:
            lead = lead.rsplit(": ", 1)[0] + "."
        seo = (f"<h1>{t_(title)}</h1><p>{t_(lead)}</p>{byline(upd)}<p>" + " · ".join(f'<a href="{u}">{e(n)}</a>' for u, n in links) + "</p>")
        write(f"kurstagebuch/{date}/index.html", head(title, desc, base, og, "article", ld), seo, upd)
        report.append((f"{date}", len(title), len(desc), len(lead.split())))
        # exercise page
        updu = changed(f"kurstagebuch/daten/{date}-ueben.js")
        url = base + "ueben/"
        titleu = first_fit([f"Übungen Tag {nr}: {t}", f"Übungen Tag {nr}: {trim(t, 59 - len(f'Übungen Tag {nr}: '))}",
                            f"Übungen Tag {nr}: {short} ({lv})", f"Übungen Tag {nr}: {short}"])
        descu = fill_desc(f"Übungen zum Kurstag vom {de(date)} ({lv}): {t}. Mit sofortiger Rückmeldung, ideal für das Handy.",
                          [" Kostenlos und ohne Anmeldung.", " Kostenlos."])
        ldu = [crumbs([("Start", "/"), ("Kurstagebuch", "/kurstagebuch/"), (f"Tag {nr}", f"/kurstagebuch/{date}/"), ("Übungen", f"/kurstagebuch/{date}/ueben/")]),
               {"@context": "https://schema.org", "@type": "LearningResource", "name": titleu, "description": descu, "url": url,
                "inLanguage": "de", "educationalLevel": lv, "learningResourceType": "Übung", "isAccessibleForFree": True,
                "dateModified": updu, "author": author, "publisher": pub, "provider": pub, "isPartOf": {"@type": "Article", "@id": base}}]
        leadu = (f"Die Übungen zu Tag {nr} vom {de(date)} wiederholen den Kursstoff „{t}“ auf Niveau {lv}. "
                 f"Du löst die Aufgaben direkt auf dem Handy und siehst sofort, ob deine Antwort richtig ist. {d['teaser']}")
        if len(leadu.split()) > 60:
            leadu = leadu.rsplit(d["teaser"], 1)[0] + "Alle Wörter und Regeln dazu stehen im Protokoll des Kurstags."
        linksu = [(f"/kurstagebuch/{date}/", f"Protokoll Tag {nr}: {short}"), ("/kurstagebuch/", "Alle Kurstage"),
                  ("/niveau/a1/", "Alles für Niveau A1"), ("/a1-woerter/", "A1-Wörter nach Alltagsthemen")]
        seou = (f"<h1>{t_(titleu)}</h1><p>{t_(leadu)}</p>{byline(updu)}<p>" + " · ".join(f'<a href="{u}">{e(n)}</a>' for u, n in linksu) + "</p>")
        write(f"kurstagebuch/{date}/ueben/index.html", head(titleu, descu, url, og, "website", ldu), seou, updu)
        report.append((f"{date}/ueben", len(titleu), len(descu), len(leadu.split())))
    # overview
    updi = changed("kurstagebuch/daten/tage.js")
    url = f"{SITE}/kurstagebuch/"
    titlei = "Kurstagebuch Integrationskurs A1 | Deutsch mit Dennis"
    desci = "Kurstagebuch für den Integrationskurs A1: Protokoll jedes Kurstags mit Übersetzungen in 8 Sprachen und Übungen für das Handy. Kostenlos."
    ldi = [crumbs([("Start", "/"), ("Kurstagebuch", "/kurstagebuch/")]),
           {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Kurstagebuch Integrationskurs A1", "description": desci, "url": url,
            "inLanguage": "de", "dateModified": updi, "author": author, "publisher": pub,
            "mainEntity": {"@type": "ItemList", "numberOfItems": len(D), "itemListElement": [
                {"@type": "ListItem", "position": i + 1, "url": f"{SITE}/kurstagebuch/{d['date']}/", "name": f"Tag {d['nr']}: {d['title']}"} for i, d in enumerate(D)]}}]
    leadi = (f"Das Kurstagebuch ist das Protokoll eines Integrationskurses auf Niveau A1: Für jeden Kurstag gibt es Wörter, Redemittel und Regeln "
             f"mit Übersetzungen in 8 Sprachen, dazu Übungen für das Handy und ein PDF zum Ausdrucken. So können Teilnehmende verpasste Stunden "
             f"nachholen und den Stoff zu Hause wiederholen.")
    seoi = (f"<h1>Kurstagebuch Integrationskurs A1</h1><p>{e(leadi)}</p>{byline(updi)}<h2>Alle Kurstage</h2><ul>"
            + "".join(f'<li><a href="/kurstagebuch/{d["date"]}/">Tag {d["nr"]} ({de(d["date"])}): {e(d["title"])}</a> · <a href="/kurstagebuch/{d["date"]}/ueben/">Übungen</a></li>' for d in D)
            + '</ul><p><a href="/niveau/a1/">Alles für Niveau A1</a> · <a href="/a1-woerter/">A1-Wörter nach Alltagsthemen</a> · <a href="/">Startseite</a></p>')
    write("kurstagebuch/index.html", head(titlei, desci, url, OG_DEFAULT, "website", ldi), seoi, updi)
    report.append(("index", len(titlei), len(desci), len(leadi.split())))
    for r in report:
        print(*r)


if __name__ == "__main__":
    main()
