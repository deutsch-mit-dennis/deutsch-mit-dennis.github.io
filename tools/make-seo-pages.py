#!/usr/bin/env python3
"""Readable static pages for Google: songs, LiD questions, exam simulations.
Unlike the share stubs (tools/make-share-pages.py) these pages do NOT redirect:
they show the real content and link into the app (/#route) for practising.
Also renders /impressum/ and /datenschutz/ from tools/legal/*.html (the legal texts live there).
Run in the repo folder: python3 tools/make-seo-pages.py
(make-share-pages.py calls it at the end; the last step is tools/build-sitemap.js, which writes sitemap.xml.)"""

import json, os, re, subprocess, html, datetime
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from answer_links import answer_html  # links to /antworten/… (only pages that exist)
from page_write import HEADER, report_line, write_page  # noqa: E402

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://deutsch-mit-dennis.de"
e = html.escape
TODAY = datetime.date.today()
MODIFIED = TODAY.isoformat()  # dateModified = day of the generator run
STAND_DE = TODAY.strftime("%d.%m.%Y")
from author_ld import AUTHOR as PERSON  # noqa: E402  (full Person: job, topics, channels, organisation)

NODE = r"""
const fs=require('fs'),vm=require('vm');const c={};c.window=c;vm.createContext(c);
const files=['lieder-data.js','lid-katalog.js','lid-bilder-alt.js','lid-laender.js','lid-warum.js',...fs.readdirSync('sim').filter(f=>/^[\w-]+\.js$/.test(f)).map(f=>'sim/'+f)];
for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const sims=Object.values(c.SIM).map(s=>({id:s.id,title:s.title,short:s.short,provider:s.provider,level:s.level,intro:s.intro,
  sections:(s.sections||[]).map(x=>({id:x.id,title:x.title,minutes:x.minutes||0,note:x.note||''}))}));
process.stdout.write(JSON.stringify({songs:c.DM.songs,lid:c.LID_KATALOG,stand:c.LID_KATALOG_STAND,alt:c.LID_BILD_ALT||{},quelle:c.LID_QUELLE_HTML,laender:c.LID_LAENDER||{},warum:c.LID_WARUM||{},sims}));
"""
D = json.loads(
    subprocess.run(
        ["node", "-e", NODE], cwd=R, capture_output=True, text=True, check=True
    ).stdout
)

CSS = """:root{--ink:#172036;--blue:#2341B5;--muted:#4a5573;--line:#dfe4f0;--paper:#fbfbf8;--sun:#FFE45C;--green:#1D7A45}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:var(--blue)}header,main,footer{max-width:760px;margin:0 auto;padding:0 16px}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.pn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.pn a{min-height:44px;display:inline-flex;align-items:center}
header a{white-space:nowrap}.time td:last-child,.time th:last-child{white-space:nowrap}td,th{overflow-wrap:break-word}.facts td{overflow-wrap:anywhere}.q li,.q h3{overflow-wrap:anywhere;hyphens:auto}@media(max-width:360px){header{gap:8px}.brand{font-size:1rem}header a:last-child{font-size:.9rem}}.brand{font-weight:800;color:var(--ink);text-decoration:none;font-size:1.1rem;gap:.28em}.brand i{font-style:normal;color:var(--blue)}
.crumbs{font-size:.9rem;color:var(--muted);margin:16px 0 4px}.crumbs a{color:var(--muted)}
header a,.crumbs a{display:inline-flex;align-items:center;min-height:44px;padding:0 6px}@media(max-width:340px){header a{padding:0 3px}}
h1{font-size:clamp(1.6rem,6vw,2.2rem);line-height:1.2;margin:.3em 0}h2{font-size:1.3rem;margin:1.6em 0 .4em}
.tag{display:inline-block;background:#e8edfa;color:var(--blue);font-weight:700;border-radius:99px;padding:2px 12px;font-size:.85rem;margin:0 6px 6px 0}
.lead{font-size:1.1rem}.muted,.small{color:var(--muted);font-size:.92rem}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:10px 22px;border-radius:12px;background:var(--blue);color:#fff;font-weight:800;text-decoration:none;margin:8px 0}
.btn:hover{filter:brightness(1.1)}.btn.ghost{background:#fff;color:var(--blue);border:2px solid var(--blue)}
.lyrics{white-space:pre-line;background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px 18px}
.lyrics b{display:block;color:var(--muted);font-size:.85rem;margin-top:10px}
table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid var(--line);padding:8px 6px;text-align:left;vertical-align:top}
@media(max-width:480px){table{display:block;overflow-x:auto}td,th{padding:8px 5px;font-size:.94rem}}
.q{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:12px 0}
.q h3{font-size:1rem;margin:0 0 8px}.q ol{margin:0;padding-left:1.4em}.q li.ok{font-weight:700;color:var(--green)}.q li.ok::after{content:" ✓"}
.q img{width:calc(25% - 6px);max-width:110px;height:auto;border:1px solid var(--line);border-radius:6px;margin:0 4px 6px 0}
.pager{display:flex;flex-wrap:wrap;gap:6px;margin:16px 0}.pager a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;border:1px solid var(--line);border-radius:10px;background:#fff;text-decoration:none}
.pager a[aria-current]{background:var(--blue);color:#fff;border-color:var(--blue)}
.list{padding-left:1.2em}.list li{margin:6px 0}
details{background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 16px;margin:12px 0}summary{cursor:pointer;font-weight:700;min-height:40px;display:flex;align-items:center}
.lid-src{font-size:.85rem;color:var(--muted);border-top:1px solid var(--line);padding-top:12px;margin-top:24px}
footer{border-top:1px solid var(--line);margin-top:40px;padding-top:16px;padding-bottom:40px;font-size:.9rem;color:var(--muted)}footer a{color:var(--muted);margin-right:14px;display:inline-flex;align-items:center;min-height:44px}
main :where(p a,.lid-src a,li>a:first-child){padding:10px 0}main :where(li:has(>a:first-child)){margin:8px 0}
.hnav{display:flex;align-items:center;gap:4px}header .hsearch{justify-content:center;min-width:44px;padding:0}
.report{color:var(--muted);font-size:.9rem;margin-top:28px;overflow-wrap:anywhere}.report a{color:var(--muted);display:inline-flex;align-items:center;min-height:44px;padding:0}"""


def seo_title(t):
    """<title>: add the brand only while the whole title stays under 60 characters (Google cuts longer ones)."""
    full = f"{t} – Deutsch mit Dennis"
    if len(full) < 60:
        return full
    if re.search(r" \| (LiD|Leben in Deutschland)( Nr\. \d+)?$", t):
        return t  # LiD question titles are final (lid_title, max. 70 characters incl. " | LiD")
    # still too long: keep the part before the last dash ("Lehrerpaket: X – details" -> "Lehrerpaket: X")
    return t.rsplit(" – ", 1)[0] if len(t) >= 60 and " – " in t else t


def seo_desc(d, n=154):
    """meta description under 155 characters, cut at a word boundary."""
    d = " ".join(d.split())
    if len(d) <= n: return d
    # prefer a whole sentence (no "…" in the search result) when it keeps enough text
    head = d[:n]
    # a real sentence end: not after a digit ("am 8. Mai") or an abbreviation ("z. B.", "ca.", "Nr.")
    ends = [m.end() for m in re.finditer(r'(?<![\d])(?<!\b\w)(?<!\b\w\w)(?<!\bca)(?<!\bbzw)(?<!\busw)(?<!\bggf)(?<!\bevtl)(?<!\bNr)[.!?]“?(?= [A-ZÄÖÜ„])', head)]
    ends = [e for e in ends if e >= 105]
    if ends: return head[:ends[-1]]
    return d[: n - 1].rsplit(" ", 1)[0].rstrip(",;:–-") + "…"


def cut(t, n):
    """shorten t to at most n characters at a word boundary, with an ellipsis."""
    t = " ".join(t.split())
    return t if len(t) <= n else t[: n - 1].rsplit(" ", 1)[0].rstrip(" ,;:–-?.") + "…"


LID_TITLES = set()
LID_TITLE_MAX = 70  # same value as LID_TITLE_MAX in tools/seo-audit.py


def lid_title(qq, nr):
    """LiD question page title (2026-12-21, reviewer fix): the whole question, with " | LiD" where it fits.
    Up to LID_TITLE_MAX characters (Google does not rank longer titles lower, it only shortens them in the
    results). " – Antwort" goes first, then " | LiD", so a question keeps its last words (the noun people search
    for); only questions longer than that are cut at a word boundary (then with " | LiD"). seo-audit.py allows the same limit for lid/frage-*."""
    for suffix in (" – Antwort | Leben in Deutschland", " – Antwort | LiD", " | LiD", ""):
        if len(qq) + len(suffix) <= LID_TITLE_MAX:
            t = qq + suffix
            break
    else:
        suffix = " | LiD"
        t = cut(qq, LID_TITLE_MAX - len(suffix)) + suffix
    if t in LID_TITLES:  # two questions cut to the same words: the number keeps them apart
        suffix = f" | LiD Nr. {nr}"
        t = cut(qq, LID_TITLE_MAX - len(suffix)) + suffix
    LID_TITLES.add(t)
    return t


def song_og(lv):
    """preview picture per song level (assets/og/lieder-a1.jpg …, drawn by make-share-pages.py), else lieder.jpg"""
    k = "lieder-" + lv.lower().replace("–", "-")
    return k if os.path.isfile(os.path.join(R, "assets", "og", k + ".jpg")) else "lieder"


SONG_GRAM = {"a2-06-als-ich-klein-war": "Präteritum von sein, haben und Modalverben", "b1-18-leg-einfach-auf": "nicht/nur brauchen + zu + Infinitiv"}  # short grammar for the meta description where no automatic cut reads well


def song_title(t, lv):
    """Every song page the same pattern (2026-12-21): Lied „X“ (A1) – Deutsch lernen mit Musik, shorter only when needed (< 60)."""
    for c in (f"Lied „{t}“ ({lv}) – Deutsch lernen mit Musik", f"Lied „{t}“ ({lv}) – Deutsch mit Musik",
              f"„{t}“ ({lv}) – Deutsch lernen mit Musik", f"Lied „{t}“ ({lv}) – Deutsch lernen"):
        if len(c) < 60:
            return c
    return f"Lied „{t}“ ({lv})"


def page(path, title, desc, body, crumbs, og="start", extra_ld=None, ogtype="article", script="", head=""):
    url = f"{SITE}/{path}/"
    bl = [
        {
            "@type": "ListItem",
            "position": i + 1,
            "name": n,
            "item": f"{SITE}/{p}" + ("/" if p else ""),
        }
        for i, (n, p) in enumerate([("Start", "")] + crumbs)
    ]
    # BreadcrumbList on every page; extra_ld adds more blocks (e.g. LearningResource)
    extra_ld = [] if not extra_ld else extra_ld if isinstance(extra_ld, list) else [extra_ld]
    if not any("author" in b for b in extra_ld):  # E-E-A-T/GEO: author + dateModified on every page
        extra_ld = extra_ld + [{"@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage", "url": url, "name": title,
                                "inLanguage": "de", "isPartOf": {"@id": SITE + "/#website"}, "author": PERSON, "dateModified": MODIFIED}]
    ld = "\n".join(
        '<script type="application/ld+json">' + json.dumps(b, ensure_ascii=False) + "</script>"
        for b in [
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": bl,
            }
        ]
        + ([] if not extra_ld else extra_ld if isinstance(extra_ld, list) else [extra_ld])
    )
    nav = " › ".join(
        [f'<a href="/">Start</a>']
        + [f'<a href="/{p}/">{e(n)}</a>' for n, p in crumbs[:-1]]
        + [e(crumbs[-1][0])]
    )
    doc = f'''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(seo_title(title))}</title>
<meta name="description" content="{e(seo_desc(desc))}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta property="og:type" content="{ogtype}"><meta property="og:site_name" content="Deutsch mit Dennis"><meta property="og:locale" content="de_DE">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/og/{og}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}"><meta name="twitter:description" content="{e(desc)}"><meta name="twitter:image" content="{SITE}/assets/og/{og}.jpg">
<link rel="icon" href="/favicon.svg">
{head}{ld}
<style>{CSS}</style>
</head><body>
{HEADER}
<main><nav class="crumbs" aria-label="Brotkrumen">{nav}</nav>
{body}
{report_line(url) if path.startswith("simulation/") else ""}
</main>
<footer><a href="/">Startseite</a><a href="/ueber-mich/">Über mich</a><a href="/impressum/">Impressum</a><a href="/datenschutz/">Datenschutz</a><br>Kostenlos Deutsch lernen von A0 bis C1 – Kurse bis B2, Prüfungstraining, Lieder und Bücher. Von Dennis Prudnikau, DaZ-Lehrer und lizenziertem Prüfer.<br><span class="small">Stand: {STAND_DE}</span></footer>
{script}
</body></html>
'''
    f = os.path.join(R, path, "index.html")
    os.makedirs(os.path.dirname(f), exist_ok=True)
    write_page(f, doc)
    return url


def learning_resource(path, name, desc, level, kind):
    """schema.org LearningResource block for exercise pages (exam simulations, LiD questions)."""
    return {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        "name": name,
        "description": desc,
        "url": f"{SITE}/{path}/",
        "inLanguage": "de",
        "dateModified": MODIFIED,
        "educationalLevel": level,
        "isAccessibleForFree": True,
        "learningResourceType": kind,
        "provider": {"@type": "EducationalOrganization", "name": "Deutsch mit Dennis", "url": SITE + "/"},
        "author": PERSON,
        "publisher": {"@id": SITE + "/#org"},
    }


def answer_text(q):
    """Plain answer sentence from catalogue data: right answer + Warum text (if any)."""
    right = " ".join(q["a"][q["s"]].split())
    if right[-1] not in ".!?":
        right += "."
    why = WARUM.get(q["id"])
    return right + (" " + " ".join(why.split()) if why else "")


LID_SOURCE = {
    "@type": "CreativeWork",
    "name": "Gesamtfragenkatalog zum Test „Leben in Deutschland“ und zum Einbürgerungstest",
    "url": "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Einbuergerung/gesamtfragenkatalog-lebenindeutschland.pdf?__blob=publicationFile",
    "publisher": {"@type": "GovernmentOrganization", "name": "Bundesamt für Migration und Flüchtlinge (BAMF)"},
}


def lid_question(q):
    """schema.org Question (multiple choice) with the right answer and the three wrong ones."""
    return {
        "@type": "Question",
        "eduQuestionType": "Multiple choice",
        "name": " ".join(q["q"].split()),
        "text": " ".join(q["q"].split()),
        "acceptedAnswer": {"@type": "Answer", "text": answer_text(q)},
        "suggestedAnswer": [{"@type": "Answer", "text": " ".join(a.split())} for i, a in enumerate(q["a"]) if i != q["s"]],
    }


def lid_quiz(path, qs, name, desc=None):
    """schema.org Quiz for LiD question pages (one question or a group). The questions and answers come from the
    publisher (BAMF catalogue + our explanation), so QAPage (user-generated forums) and FAQPage (real FAQs) do not fit."""
    b = {
        "@context": "https://schema.org",
        "@type": "Quiz",
        "name": name,
        "url": f"{SITE}/{path}/",
        "inLanguage": "de",
        "dateModified": MODIFIED,
        "educationalLevel": LID_LEVEL,
        "learningResourceType": "Quiz",
        "isAccessibleForFree": True,
        "about": {"@type": "Thing", "name": "Test „Leben in Deutschland“ und Einbürgerungstest"},
        "isBasedOn": LID_SOURCE,
        "provider": {"@type": "EducationalOrganization", "name": "Deutsch mit Dennis", "url": SITE + "/"},
        "author": PERSON,
        "publisher": {"@id": SITE + "/#org"},
        "hasPart": [lid_question(q) for q in qs],
    }
    if desc:
        b["description"] = desc
    return b


LID_LEVEL = "Orientierungskurs und Einbürgerungstest"


urls = []

# ---------------- songs ----------------
songs = D["songs"]
# song lengths in seconds (SONG_SEC in site.js, by Suno id) -> ISO 8601 duration for MusicRecording
_m = re.search(r"const SONG_SEC = (\{[^}]*\});", open(os.path.join(R, "site.js"), encoding="utf-8").read())
SONG_SEC = json.loads(_m.group(1)) if _m else {}


def iso_dur(sec):
    sec = int(round(sec))
    return f"PT{sec // 60}M{sec % 60}S"


def music_ld(s):
    """GEO/AEO: the song as MusicRecording (of a MusicComposition) next to the LearningResource block.
    AI disclosure as on the page: lyrics by Dennis, music and vocals made with AI (Suno)."""
    url = f"{SITE}/lieder/{s['id']}/"
    rec = {
        "@context": "https://schema.org",
        "@type": "MusicRecording",
        "@id": url + "#recording",
        "name": s["title"],
        "url": url,
        "inLanguage": "de",
        "isAccessibleForFree": True,
        "description": f"Lied zum Deutschlernen, Niveau {s['level']}. Text: Dzianis Prudnikau. Musik und Gesang mit KI erstellt (Suno).",
        "publisher": {"@id": SITE + "/#org"},
        # artist as shown on the page: the project, voice and music made with AI (labelled, 2026-12-21)
        "byArtist": {"@type": "MusicGroup", "@id": SITE + "/#lieder-artist", "name": "Deutsch mit Dennis",
                     "description": "Lieder zum Deutschlernen. Text: Dzianis Prudnikau. Musik und Gesang mit KI erstellt (Suno)."},
        "recordingOf": {
            "@type": "MusicComposition",
            "@id": url + "#composition",
            "name": s["title"],
            "inLanguage": "de",
            "lyricist": PERSON,
            "educationalLevel": s["level"],
        },
    }
    if s.get("suno"):
        rec["sameAs"] = f"https://suno.com/song/{s['suno']}"
        if SONG_SEC.get(s["suno"]):
            rec["duration"] = iso_dur(SONG_SEC[s["suno"]])
    if s.get("added"):
        rec["datePublished"] = s["added"]
    return rec
LV = ["A1", "A2", "B1", "B2", "C1"]


PARTS = {
    "verse": "Strophe",
    "chorus": "Refrain",
    "pre-chorus": "Vor-Refrain",
    "bridge": "Bridge",
    "outro": "Schluss",
    "intro": "Anfang",
    "hook": "Refrain",
    "final chorus": "Letzter Refrain",
    "spoken": "Gesprochen",
    "rap": "Rap",
    "breakdown": "Zwischenteil",
    "interlude": "Zwischenspiel",
}


def part_name(t):
    m = re.fullmatch(r"([A-Za-z -]+?)\s*(\d*)", t.strip())
    if m and m.group(1).lower() in PARTS:
        return (
            PARTS[m.group(1).lower()] + (" " + m.group(2) if m.group(2) else "")
        ).strip()
    return t


def lyrics_html(t):
    out = []
    for ln in t.split("\n"):
        m = re.fullmatch(r"\[(.+?)\]", ln.strip())
        out.append(f"<b>{e(part_name(m.group(1)))}</b>" if m else e(ln))
    return "\n".join(out).strip()


for i, s in enumerate(songs):
    prev, nxt = (
        songs[i - 1] if i else None,
        songs[i + 1] if i + 1 < len(songs) else None,
    )
    voc = "".join(
        f"<tr><td><b>{e(a)}</b></td><td>{e(b)}</td></tr>"
        for a, b in s.get("vocab") or []
    )
    gap = s.get("gap") or {}
    nvoc = len(s.get("vocab") or [])
    ngap = len(gap.get("items") or [])
    gap_html = ""
    if gap.get("items"):
        gap_html = (
            f'<h2>{e(gap.get("title", "Lückentext"))}</h2><p>{e(gap.get("instruction", ""))}</p><ol class="list">'
            + "".join(f"<li>{e(x)}</li>" for x in gap["items"])
            + "</ol>"
            + (
                '<details><summary>Lösungen anzeigen</summary><ol class="list">'
                + "".join(f"<li>{e(x)}</li>" for x in gap.get("solutions", []))
                + "</ol></details>"
                if gap.get("solutions")
                else ""
            )
        )
    # AEO/GEO short answer (definition sentence + what is on the page), facts only from lieder-data.js
    theme_, gram_ = s.get("theme", "").rstrip(". "), s.get("grammar", "").rstrip(". ")
    parts = [f"„{s['title']}“ ist ein Lied zum Deutschlernen für Niveau {s['level']}.",
             f"Thema: {theme_}." if theme_ else "", f"Grammatik: {gram_}." if gram_ else "",
             f"Auf dieser Seite findest du den ganzen Liedtext{f', {nvoc} wichtige Wörter mit Erklärung' if nvoc else ''}"
             + (f" und einen Lückentext mit {ngap} Sätzen und Lösungen" if ngap else "") + ".",
             "Anhören und mitsingen kannst du in der Lern-App von Deutsch mit Dennis."]
    for drop in (4, 2, 1):  # keep the short answer at about 40-60 words: drop the least important parts first
        if len(" ".join(parts).split()) <= 60:
            break
        parts[drop] = ""
    kurz = " ".join(x for x in parts if x)
    body = f"""<h1>{e(s["title"])}</h1>
<p class="lead">{e(kurz)}</p>
<p><span class="tag">Niveau {e(s["level"])}</span><span class="tag">Lied zum Deutschlernen</span></p>
<p>{e(s.get("intro", ""))}</p>
<p><a class="btn" href="/#lieder/{e(s["id"])}">▶ Lied anhören und üben</a></p>
<h2>Das lernst du mit diesem Lied</h2>
<ul class="list"><li><b>Thema:</b> {e(s.get("theme", ""))}</li><li><b>Grammatik:</b> {e(s.get("grammar", ""))}</li><li><b>Niveau:</b> {e(s["level"])}</li>{f"<li><b>Wortschatz:</b> {nvoc} Wörter aus dem Lied</li>" if nvoc else ""}{f"<li><b>Übung:</b> {ngap} Sätze im Lückentext mit Lösungen</li>" if ngap else ""}</ul>
<h2>Liedtext</h2><div class="lyrics">{lyrics_html(s.get("lyrics", ""))}</div>
<p class="small">Text: Dzianis Prudnikau. Musik mit KI erstellt (Suno).</p>
{f"<h2>Wörter aus dem Lied</h2><table>{voc}</table>" if voc else ""}
{gap_html}
<h2>Weitere Lieder</h2><p>{f'<a href="/lieder/{prev["id"]}/">← {e(prev["title"])} ({prev["level"]})</a><br>' if prev else ""}{f'<a href="/lieder/{nxt["id"]}/">{e(nxt["title"])} ({nxt["level"]}) →</a><br>' if nxt else ""}<a href="/lieder/alle/">Alle {len(songs)} Lieder im Überblick</a></p>"""
    goal = s.get("theme", "").rstrip(". ")
    gram = s.get("grammar", "").rstrip(". ")
    # the longest version that fits (no cut "…" in the search result); goal is a topic, not an object of "lernen"
    has = f"Mit Liedtext{f', {nvoc} Wörtern' if nvoc else ''}{' und Lückentext' if ngap else ''}"
    name = f"Lied „{s['title']}“ ({s['level']})"
    goal1 = goal.split(":")[0].strip()
    # shorter grammar: without brackets, then only the first part before ";" or ":" – never cut at "," or "–" (that breaks lists)
    gram0 = re.sub(r"\s*\([^)]*\)", "", gram)
    grams = [SONG_GRAM[s["id"]]] if s["id"] in SONG_GRAM else [g for g in (gram, gram0, gram0.split(";")[0].strip(), re.split("[;:]", gram0)[0].strip()) if g]
    for desc in ([f"{name}: {goal}. Grammatik: {g}. {has}{free}." for g in grams for free in (", kostenlos", "")]
                 + [f"{name}: {goal}. {has}, kostenlos.", f"{name}: {goal}. {has}."]
                 + [f"{name}: {goal1}. Grammatik: {g}. {has}." for g in grams] + [f"{name}: {goal1}. {has}."]):
        if len(desc) <= 154:
            break
    urls.append(
        page(
            f"lieder/{s['id']}",
            song_title(s["title"], s["level"]),
            desc[:300],
            body,
            [("Lieder", "lieder"), (s["title"], f"lieder/{s['id']}")],
            song_og(s["level"]),
            extra_ld=[learning_resource(f"lieder/{s['id']}", f"Lied: {s['title']}", seo_desc(desc), s["level"], ["Lied", "Liedtext", "Lückentext"]), music_ld(s)],
        )
    )

body = f'<h1>Alle {len(songs)} Lieder zum Deutschlernen</h1><p class="lead">Eigene Lieder von A1 bis C1 – jedes mit Liedtext, wichtigen Wörtern und einem Lückentext. Hören und mitsingen kannst du in der Lern-App.</p><p><a class="btn" href="/#lieder">▶ Zu den Liedern in der App</a></p>'
for lv in LV:
    g = [s for s in songs if s["level"] == lv]
    if g:
        body += (
            f'<h2>Niveau {lv}</h2><ul class="list">'
            + "".join(
                f'<li><a href="/lieder/{s["id"]}/">{e(s["title"])}</a> – <span class="muted">{e(s.get("theme", ""))}</span></li>'
                for s in g
            )
            + "</ul>"
        )
urls.append(
    page(
        "lieder/alle",
        "Alle Lieder zum Deutschlernen (A1–C1)",
        f"{len(songs)} eigene Lieder zum Deutschlernen von A1 bis C1, sortiert nach Niveau: jedes mit Liedtext, Wortschatz und Lückentext – kostenlos, ohne Anmeldung.",
        body,
        [("Lieder", "lieder"), ("Alle Lieder", "lieder/alle")],
        "lieder",
    )
)

# ---------------- LiD questions ----------------
lid, quelle = D["lid"], D["quelle"]
gen = [q for q in lid if q["id"].startswith("general-")]
nrw = [q for q in lid if not q["id"].startswith("general-")]
groups = [
    (f"fragen-{a:03d}-{a + 9:03d}", f"Fragen {a}–{a + 9}", gen[a - 1 : a + 9])
    for a in range(1, len(gen) + 1, 10)
]
groups.append(("fragen-nrw", "Fragen Nordrhein-Westfalen", nrw))
# the other 15 federal states (lid-laender.js); NRW keeps its old address
WARUM = D.get("warum") or {}
# one page per general question (own explanation = unique content): /lid/frage-001/ ... /lid/frage-300/
SINGLE = {q["id"]: f"frage-{q['nr']:03d}" for q in gen if isinstance(q["nr"], int)}
NRW_IDS = {q["id"] for q in nrw}


def land_slug(name):
    t = name.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        t = t.replace(a, b)
    return "fragen-" + re.sub(r"[^a-z]+", "-", t).strip("-")


SHORT = {"fragen-nrw": "NRW"}
for code, land in sorted((D.get("laender") or {}).items(), key=lambda kv: kv[1]["name"]):
    qs = land.get("fragen") or []
    if not qs or {q["id"] for q in qs} & NRW_IDS or land["name"] == "Nordrhein-Westfalen":
        continue
    groups.append((land_slug(land["name"]), "Fragen " + land["name"], qs))
    SHORT[land_slug(land["name"])] = code.upper()
STATE_GROUPS = [g for g in groups if g[0] in SHORT]


CUR = ' aria-current="page"'
# visible author + date line (GEO): same date as dateModified in the JSON-LD (day of the generator run)
# run date in <span class="small"> = ignored by page_write.RUN_DATE: a rebuild alone does not rewrite the page (sitemap lastmod stays)
BYLINE = f'<p class="small">Von <a href="/ueber-mich/">Dennis Prudnikau</a>, DaZ-Lehrer und Prüfer · <span class="small">Stand: {STAND_DE}</span></p>'


def pager(cur):
    return (
        '<nav class="pager" aria-label="Fragengruppen">'
        + "".join(
            f'<a href="/lid/{slug}/"{CUR if slug == cur else ""}>{SHORT[slug] if slug in SHORT else int(slug[7:10])}</a>'
            for slug, _, _ in groups
        )
        + "</nav>"
    )


def qhtml(q):
    lab = f"Frage {q['nr']}" if isinstance(q["nr"], int) else str(q["nr"])
    imgs = "".join(
        f'<img src="/assets/lid-fragen/{e(im)}" alt="{e(("Bild " + str(k + 1) + ": ") if len(q["img"]) > 1 else "")}{e(D["alt"].get(im, ""))}" width="110" height="110" loading="lazy">'
        for k, im in enumerate(q.get("img") or [])
    )
    lis = "".join(
        ('<li class="ok">' if k == q["s"] else "<li>") + e(a) + "</li>"
        for k, a in enumerate(q["a"])
    )
    why = WARUM.get(q["id"])
    if q["id"] in SINGLE:  # general questions have their own page (/lid/frage-NNN/)
        lab = f'<a href="/lid/{SINGLE[q["id"]]}/">{e(lab)}</a>'
    else:
        lab = e(lab)
    return f'<div class="q" id="{e(q["id"])}"><h3>{lab}: {e(q["q"])}</h3>{f"<div>{imgs}</div>" if imgs else ""}<ol type="1">{lis}</ol>{f"<p class=muted><b>Warum?</b> {e(why)}</p>" if why else ""}</div>'


def prevnext(cur):
    i = [g[0] for g in groups].index(cur)
    a = f'<a href="/lid/{groups[i - 1][0]}/">← {e(groups[i - 1][1])}</a>' if i else ""
    b = (
        f'<a href="/lid/{groups[i + 1][0]}/">{e(groups[i + 1][1])} →</a>'
        if i + 1 < len(groups)
        else ""
    )
    return f'<p class="pn">{a}{b}</p>'


for slug, name, qs in groups:
    body = (
        f'<h1>{"Einbürgerungstest und Leben in Deutschland: " if slug in SHORT else "Leben in Deutschland – "}{e(name)}</h1><p class="lead">'
        + (f"Hier findest du die 10 Fragen für {e(name[len('Fragen '):])} aus dem offiziellen Gesamtfragenkatalog des BAMF. Im Test „Leben in Deutschland“ und im Einbürgerungstest sind 3 von 33 Fragen zu deinem Bundesland. "
           if slug in SHORT else
           f"Hier findest du die {e(name)} der 300 allgemeinen Fragen aus dem offiziellen Gesamtfragenkatalog des BAMF für den Test „Leben in Deutschland“ und den Einbürgerungstest. ")
        + "Zu jeder Frage siehst du die richtige Antwort (✓) und eine kurze Erklärung. "
        "Üben mit Lernmodus, Wiederholung und Prüfungssimulation kannst du kostenlos in der Lern-App.</p>"
        + BYLINE +
        '<p><a class="btn" href="/#lid">▶ Fragen interaktiv üben</a></p>'
        + '<p>Prüfung simulieren: <a href="/simulation/lid/">Einbürgerungstest online üben (33 Fragen mit Uhr)</a></p>'
        + prevnext(slug)
        + "".join(qhtml(q) for q in qs)
        + pager(slug)
        + '<p><a href="/lid/fragen/">Alle Fragengruppen im Überblick</a></p>'
        + answer_html("lid")
        + quelle
        + '<p class="small">Erklärungen („Warum?“): Deutsch mit Dennis – nicht vom BAMF.</p>'
    )
    firsts = "; ".join(f"„{cut(q['q'], 48)}“" for q in qs[:2])
    desc = f"Leben in Deutschland Test: {name} mit richtigen Antworten und Erklärung, z. B. {firsts}. Kostenlos üben."
    ttl = f"Leben in Deutschland: {name.replace('Nordrhein-Westfalen', 'NRW')} mit Antworten"
    land = name[len("Fragen "):].replace("Nordrhein-Westfalen", "NRW") if slug in SHORT else ""
    if land:  # state pages: both test names, the state questions are the same in both tests
        full = name[len("Fragen "):]
        ttl = next(t for t in (f"Einbürgerungstest {land}: 10 Fragen mit Antworten", f"Einbürgerungstest {land}: 10 Fragen") if len(t) < 60)
        desc = f"Einbürgerungstest und „Leben in Deutschland“ {full}: die 10 Landesfragen mit richtigen Antworten und Erklärung. Kostenlos üben."
    elif len(ttl) >= 60:  # long state names: keep the keyword, drop the long test name
        ttl = f"LiD-{name} mit Antworten"
    urls.append(
        page(
            f"lid/{slug}",
            ttl,
            desc[:300],
            body,
            [("Prüfung", "pruefung"), ("Einbürgerungstest", "lid"), (name, f"lid/{slug}")],
            "lid",
            lid_quiz(f"lid/{slug}", qs, ttl, desc[:300]),  # Quiz is a LearningResource: one block per page
        )
    )

# ---- single question pages (/lid/frage-NNN/) ----
singles = [q for q in gen if q["id"] in SINGLE]
for i, q in enumerate(singles):
    nr, slug = q["nr"], SINGLE[q["id"]]
    group_slug, group_name = groups[(nr - 1) // 10][0], groups[(nr - 1) // 10][1]
    right = q["a"][q["s"]]
    imgs = "".join(
        f'<img src="/assets/lid-fragen/{e(im)}" alt="{e(("Bild " + str(k + 1) + ": ") if len(q["img"]) > 1 else "")}{e(D["alt"].get(im, ""))}" width="110" height="110" loading="lazy">'
        for k, im in enumerate(q.get("img") or [])
    )
    lis = "".join(
        ('<li class="ok">' if k == q["s"] else "<li>") + e(a) + "</li>"
        for k, a in enumerate(q["a"])
    )
    why = WARUM.get(q["id"])
    prev_a = f'<a href="/lid/{SINGLE[singles[i - 1]["id"]]}/">← Frage {singles[i - 1]["nr"]}</a>' if i else ""
    next_a = f'<a href="/lid/{SINGLE[singles[i + 1]["id"]]}/">Frage {singles[i + 1]["nr"]} →</a>' if i + 1 < len(singles) else ""
    near = singles[max(0, i - 2): i] + singles[i + 1: i + 3]
    near_html = (
        "<h2>Fragen davor und danach</h2><ul class=\"list\">"
        + "".join(f'<li><a href="/lid/{SINGLE[n["id"]]}/">Frage {n["nr"]}: {e(n["q"])}</a></li>' for n in near)
        + "</ul>"
    )
    body = (
        f'''<h1 style="font-size:{'1.2rem' if len(q["q"]) > 120 else 'clamp(1.3rem,5vw,1.8rem)'}">Leben in Deutschland Frage {nr}: {e(" ".join(q["q"].split()))}</h1>'''
        f'<p class="lead"><b>Antwort:</b> {e(answer_text(q))} Frage {nr} gehört zu den 300 allgemeinen Fragen aus dem offiziellen Gesamtfragenkatalog für den Test „Leben in Deutschland“ und den Einbürgerungstest.{" Im Test gibt es zu jeder Frage 4 Antworten, eine davon ist richtig." if len(answer_text(q).split()) < 22 else ""}</p>'
        + BYLINE +
        f'<div class="q"><h2 style="font-size:1.15rem;margin-top:0">Welche Antwort ist richtig?</h2>{f"<div>{imgs}</div>" if imgs else ""}<ol type="1">{lis}</ol></div>'
        f'<p><b>Richtige Antwort:</b> {e(right)}</p>'
        + (f'<h2>Warum?</h2><p>{e(why)}</p>' if why else "")
        + f'<p class="pn">{prev_a}{next_a}</p>'
        + near_html +
        '<p><a class="btn" href="/#lid">▶ Alle 310 Fragen interaktiv üben</a></p>'
        f'<p>Diese Frage im Zusammenhang: <a href="/lid/{group_slug}/#{e(q["id"])}">{e(group_name)}</a> · <a href="/lid/fragen/">Alle Fragen im Überblick</a> · <a href="/simulation/lid/">Einbürgerungstest online üben (33 Fragen mit Uhr)</a></p>'
        + quelle
        + '<p class="small">Erklärung („Warum?“): Deutsch mit Dennis – nicht vom BAMF.</p>'
    )
    qq = " ".join(q["q"].split())
    # title = the question itself (what people type) + " | LiD"; number moves to the description (2026-12-21).
    # Whole title max. 70 characters (lid_title), the question is cut at a word boundary only.
    ttl = lid_title(qq, nr)
    desc = f"Leben in Deutschland, Frage {nr}: Richtige Antwort ist „{right.rstrip('.')}“."
    if why:
        desc += " " + why
    urls.append(
        page(
            f"lid/{slug}",
            ttl,
            desc,
            body,
            [("Prüfung", "pruefung"), ("Einbürgerungstest", "lid"), (group_name, f"lid/{group_slug}"), (f"Frage {nr}", f"lid/{slug}")],
            "lid",
            lid_quiz(f"lid/{slug}", [q], ttl),  # Quiz, not QAPage: the answer comes from the publisher, not from users
        )
    )

body = (
    '<h1>Leben in Deutschland: alle Fragen mit Antworten</h1><p class="lead">Der Test „Leben in Deutschland“ ist der Abschlusstest im Orientierungskurs und hat 33 Fragen: 30 aus den 300 allgemeinen Fragen und 3 Fragen zu deinem Bundesland. '
    f"Hier findest du die 300 allgemeinen Fragen nach Nummern geordnet und die 10 Fragen für jedes der {len(STATE_GROUPS)} Bundesländer – jeweils mit der richtigen Antwort und einer kurzen Erklärung.</p>"
    + BYLINE +
    '<p><a class="btn" href="/#lid">▶ Kostenlos üben mit Prüfungssimulation</a></p><ul class="list">'
    + "".join(
        f'<li><a href="/lid/{slug}/">{e(name)}</a> <span class="muted">– {e(qs[0]["q"][:70])} …</span></li>'
        for slug, name, qs in groups
    )
    + "</ul>"
)
# visible FAQ + FAQPage (same text). Facts only from pruefung-fakten.js (block "lid", sources BAMF, Stand 11.11.2026)
LID_FAQ = [
    ("Wie viele Fragen hat der Fragenkatalog?",
     "Der Gesamtfragenkatalog hat 300 allgemeine Fragen für ganz Deutschland und 10 Fragen für jedes Bundesland. Alle Fragen sind öffentlich."),
    ("Wie viele Fragen kommen im Test dran?",
     "33 Fragen in 60 Minuten: 30 Fragen für ganz Deutschland und 3 Fragen zu deinem Bundesland. Zu jeder Frage gibt es 4 Antworten, eine ist richtig."),
    ("Ab wie vielen richtigen Antworten habe ich bestanden?",
     "Im Orientierungskurs (Test „Leben in Deutschland“) mit mindestens 15 richtigen Antworten, im Einbürgerungstest mit mindestens 17 richtigen Antworten."),
    ("Sind die Erklärungen vom BAMF?",
     "Nein. Fragen und Antworten stammen aus dem öffentlichen Gesamtfragenkatalog des BAMF. Die kurzen Erklärungen („Warum?“) sind von Deutsch mit Dennis. Diese Website ist nicht vom BAMF."),
]
body += (
    "<h2>Häufige Fragen zum Fragenkatalog</h2>"
    + "".join(f"<h3>{e(q_)}</h3><p>{e(a_)}</p>" for q_, a_ in LID_FAQ)
    + '<p class="small">Stand: 11.11.2026, Quelle: Bundesamt für Migration und Flüchtlinge (BAMF). Mehr: <a href="/pruefungsinfo/lid/">Aufbau, Anmeldung und Kosten</a>.</p>'
    + answer_html("lid")
    + quelle
)
LID_FAQ_LD = {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "de", "mainEntity": [
    {"@type": "Question", "name": q_, "acceptedAnswer": {"@type": "Answer", "text": a_}} for q_, a_ in LID_FAQ]}
LID_LIST_LD = {"@context": "https://schema.org", "@type": "ItemList", "name": "Leben in Deutschland: Fragengruppen", "itemListElement": [
    {"@type": "ListItem", "position": k + 1, "url": f"{SITE}/lid/{slug}/", "name": name} for k, (slug, name, _) in enumerate(groups)]}
LID_ALL_DESC = "Leben in Deutschland Test: alle 300 allgemeinen Fragen und die Fragen aller 16 Bundesländer mit richtigen Antworten und kurzer Erklärung. Kostenlos üben."
urls.append(
    page(
        "lid/fragen",
        "Leben in Deutschland Test: alle Fragen mit Antworten",
        LID_ALL_DESC,
        body,
        [("Prüfung", "pruefung"), ("Einbürgerungstest", "lid"), ("Alle Fragen", "lid/fragen")],
        "lid",
        [learning_resource("lid/fragen", "Leben in Deutschland Test: alle Fragen mit Antworten", LID_ALL_DESC, LID_LEVEL, "Quiz"), LID_LIST_LD, LID_FAQ_LD],
    )
)

# ---------------- exam simulations ----------------
SKILL = {"lesen": "Lesen", "hoeren": "Hören", "lesen-schreiben": "Schreiben", "hoeren-schreiben": "Schreiben", "sprachbausteine": "Sprachbausteine",
         "schreiben": "Schreiben", "sprechen": "Sprechen", "muendlich": "Sprechen"}
SKILL_ORDER = ["Lesen", "Hören", "Sprachbausteine", "Schreiben", "Sprechen"]
SIM_LONG = {"dtb-b1": "Deutsch-Test für den Beruf", "dtb-b2": "Deutsch-Test für den Beruf", "dtz": "kostenlose Probeprüfung B1"}


# share.js links an exercise as /<readable page>/#ueben[/<rest>] (the preview of that page, e.g. on WhatsApp);
# this opens the exercise in the app right away: /simulation/dtb-b1-4/#ueben/schriftlich -> /#simulation/dtb-b1-4/schriftlich
APP_FWD = '<script>if(location.hash.indexOf("#ueben")===0)location.replace("/#%s"+location.hash.slice(6))</script>\n'


def sim_base(sid):
    """'dtb-b1-4' -> ('dtb-b1', 4); 'dtb-b1' -> ('dtb-b1', 1); 'dtz-2' -> ('dtz', 2)."""
    m = re.fullmatch(r"(.+?)-(\d+)", sid)
    return (m.group(1), int(m.group(2))) if m and not re.fullmatch(r"(telc|dtb)-b\d", sid) else (sid, 1)


def fit(*cands):
    return next((c for c in cands if len(c) < 60), cands[-1])


def exam_links(sid):
    """Links to the exam facts and the preparation page of the same exam (only pages that exist)."""
    base = sim_base(sid)[0]
    li = [(f"/pruefungsinfo/{base}/", "Aufbau, Punkte und Anmeldung"), (f"/vorbereitung/{base}/", "Vorbereitung Teil für Teil")]
    if base.startswith("dtb-"):
        li.append(("/pruefungsinfo/dtb-digital/", "Der DTB wird digital (ab 01.05.2027)"))
    if base == "dtb-b2":
        li.append(("/beruf-b2/", "Deutsch im Beruf B2: Übungen"))
    li = [(h, t) for h, t in li if os.path.isfile(os.path.join(R, h.strip("/"), "index.html"))]
    return ("<p>Mehr zur Prüfung: " + " · ".join(f'<a href="{h}">{e(t)}</a>' for h, t in li) + "</p>\n") if li else ""


sims = sorted(D["sims"], key=lambda s: (s["title"].split(" (")[0], s["id"]))
NOTE = '<p class="small">Eigene Übungsaufgaben im Stil der Prüfung – keine offiziellen Aufgaben von telc oder g.a.s.t.</p>'
for s in sims:
    total = sum(x["minutes"] for x in s["sections"])
    rows = "".join(
        f"<tr><td><b>{e(x['title'])}</b>{('<br><span class=muted>' + e(x['note']) + '</span>') if x['note'] else ''}</td><td>{x['minutes'] or '–'} Min.</td></tr>"
        for x in s["sections"]
    )
    others = "".join(
        f'<li><a href="/simulation/{o["id"]}/">{e(o["title"])}</a></li>'
        for o in sims
        if o["id"] != s["id"]
    ) + '<li><a href="/simulation/lid/">Einbürgerungstest / Leben in Deutschland (33 Fragen)</a></li>'
    body = f"""<h1>{e(s["title"])}: Prüfungssimulation</h1>
<p><span class="tag">Niveau {e(s["level"])}</span><span class="tag">Kostenlos</span><span class="tag">Mit Zeitvorgabe</span></p>
<p class="lead">{e(s.get("intro", ""))}</p>
<p><a class="btn" href="/#simulation/{e(s["id"])}">▶ Simulation starten</a></p>
<p>Direkt starten: <a href="/#simulation/{e(s["id"])}/schriftlich">schriftliche Prüfung</a> · <a href="/#simulation/{e(s["id"])}/muendlich">mündliche Prüfung</a></p>
<h2>Aufbau der Simulation</h2><table class="time"><tr><th>Prüfungsteil</th><th>Zeit</th></tr>{rows}{f"<tr><td><b>Gesamt</b></td><td>{total} Min.</td></tr>" if total else ""}</table>
<h2>So funktioniert es</h2><ul class="list"><li>Du arbeitest mit echter Zeitvorgabe – wie in der Prüfung.</li><li>Am Ende siehst du deine Punkte, die Bestehensregel und die Lösungen.</li><li>Keine Anmeldung nötig, am Handy und am Computer.</li></ul>
{NOTE}
{exam_links(s["id"])}{answer_html(s["id"])}<h2>Weitere Simulationen</h2><ul class="list">{others}</ul>"""
    # "DTB B1 Modelltest 4 kostenlos online: …" (2026-12-09; before: title + "(Niveau …)" twice in brackets, cut off)
    base, no = sim_base(s["id"])
    label = f"{(s.get('short') or s['title']).split(' · ')[0]} Modelltest {no}"
    skills = sorted(set(SKILL.get(x["id"], x["title"]) for x in s["sections"]), key=lambda k: SKILL_ORDER.index(k) if k in SKILL_ORDER else 99)
    desc = f"{label} kostenlos online: schriftlich und mündlich, mit Uhr, Punkten und Lösungen – " + ", ".join(skills) + "."
    if s["id"] == "dtb-b2-5":
        desc = "DTB B2 am Computer üben: kostenloser Modelltest 5 mit Uhr, Hörtexten, Punkten und Lösungen. Passend zur digitalen Prüfung ab 01.05.2027."
    # titles follow real search queries (Search Console 2026-11: 'telc b1 modelltest online', 'deutsch b1 beruf', 'dtz test online')
    sim_title = {
        'telc-b1': 'telc B1 Modelltest online – kostenlose Probeprüfung',
        'dtb-b1': 'Deutsch B1 Beruf (DTB): Modelltest online kostenlos',
        'dtz': 'DTZ Modelltest online – kostenlose Probeprüfung B1',
        'telc-b2': 'telc B2 Modelltest online – kostenlose Probeprüfung',
        'dtb-b2': 'Deutsch B2 Beruf (DTB): Modelltest online kostenlos',
        'dtb-b2-5': 'DTB B2 am Computer üben: Modelltest 5 kostenlos',
    }.get(s['id']) or fit(f"{label} online – {SIM_LONG.get(base, 'kostenlose Probeprüfung')}", f"{label} online – kostenlos", f"{label} online")
    urls.append(
        page(
            f"simulation/{s['id']}",
            sim_title,
            desc[:300],
            body,
            [  # same chain as the visible app breadcrumbs (simulation.js)
                ("Prüfungstraining", "pruefung"),
                ("Simulationen", "simulation"),
                (s["short"] if s.get("short") else s["title"], f"simulation/{s['id']}"),
            ],
            "simulation",
            learning_resource(f"simulation/{s['id']}", sim_title, desc[:300], s["level"], "Practice test"),
            head=APP_FWD % f"simulation/{s['id']}",
        )
    )

# ---------------- legal pages (content lives in tools/legal/*.html) ----------------
WIPE_JS = """<script>
// "delete my learning progress" button of the privacy page (same keys as the app: dmd.v1, dmd-*, da-*)
document.getElementById("dm-wipe").onclick = function () {
  try { [localStorage, sessionStorage].forEach(function (S) { Object.keys(S).filter(function (k) { return k === "dmd.v1" || /^(dmd?|da)[-._]/.test(k); }).forEach(function (k) { S.removeItem(k); }); }); } catch (e) {}
  document.getElementById("dm-wipe-status").textContent = "Erledigt. Dein Lernstand wurde gelöscht.";
};
// withdraw only one consent flag (key dmd.v1 holds ytConsent / sunoConsent)
function dmRevoke(btnId, statusId, flag, label) {
  var st = document.getElementById(statusId);
  document.getElementById(btnId).onclick = function () {
    try {
      var raw = localStorage.getItem("dmd.v1");
      var o = raw ? JSON.parse(raw) : {};
      if (o && typeof o === "object") { delete o[flag]; localStorage.setItem("dmd.v1", JSON.stringify(o)); }
      if (flag === "sunoConsent") { sessionStorage.removeItem("dmd.sunoSession"); localStorage.setItem("dmd.sunoOff", Date.now()); }   // tap on "Musik hören" (session only), also in other tabs
      st.textContent = "Erledigt. Deine " + label + "-Einwilligung wurde widerrufen.";
    } catch (e) { st.textContent = "Das ging leider nicht (Browser-Speicher gesperrt). Bitte lösche die Website-Daten in deinen Browser-Einstellungen."; }
  };
}
dmRevoke("dm-yt-revoke", "dm-yt-status", "ytConsent", "YouTube");
dmRevoke("dm-suno-revoke", "dm-suno-status", "sunoConsent", "Suno");
</script>"""
LEGAL = [
    ("impressum", "Impressum", "Impressum von Deutsch mit Dennis: Anbieterkennzeichnung nach § 5 DDG, Kontakt, Haftung für Links und Urheberrecht.", ""),
    ("datenschutz", "Datenschutzerklärung", "Datenschutz bei Deutsch mit Dennis: kein Konto, keine Profile, Lernstand nur auf deinem Gerät. Infos zu Hosting, YouTube, Suno und deinen Rechten.", WIPE_JS),
]
for slug, name, desc, script in LEGAL:
    frag = open(os.path.join(R, "tools", "legal", slug + ".html"), encoding="utf-8").read()
    frag = re.sub(r'^<meta name="robots"[^>]*>\n', "", frag)  # the template itself is noindex, the real page is not
    urls.append(page(slug, name, desc, frag, [(name, slug)], "start", None, "website", script))

# ---------------- sitemap: build-sitemap.js scans all pages and adds <lastmod> ----------------
# lessons, grammar, courses, reading/listening texts, exam facts (real text pages)
import sys

subprocess.run([sys.executable, "-X", "utf8", os.path.join(R, "tools", "make-learn-pages.py")], cwd=R, check=True)
subprocess.run(["node", os.path.join("tools", "build-sitemap.js")], cwd=R, check=True)
print(len(urls), "Inhaltsseiten")
