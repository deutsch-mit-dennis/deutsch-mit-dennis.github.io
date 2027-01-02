#!/usr/bin/env python3
"""Readable static pages for Google (real text, no redirect) for the learning content:
  /grammatik/ + /grammatik/<id>/      grammar trainer topics (grammatik-data.js)
  /lektionen/ + /lektion/<id>/        the lessons (content.js)
  /kurs/ + /kurs/<niveau>/            course outline per level (kurs-data.js)
  /lesen/<set>/, /hoeren/<set>/       reading texts and listening transcripts (lesen-data.js, hoeren-data.js)
  /pruefungsinfo/ + /pruefungsinfo/<id>/  exam facts (pruefung-fakten.js, only if it exposes window.DMFakten.pages)
  /einstufungstest/, /laute/, /fehlerheft/  short landing pages
Every page links into the app (/#route) for practising. Look and helpers follow tools/make-seo-pages.py
(the CSS is read from there). tools/make-seo-pages.py calls this script before it builds the sitemap.
Run in the repo folder:  python3 tools/make-learn-pages.py"""

import html
import json
import os
import re
import subprocess
import datetime
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from answer_links import answer_html  # links to /antworten/… (only pages that exist)
from practice_links import practice_html  # "Weiter üben" links (model tests, plans, words, packages)
from page_write import HEADER, report_line, write_page  # noqa: E402

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Official exam figures (GEO: verifiable statistics with source). Every value checked in the source PDF, see the file header.
STATS = json.load(open(os.path.join(R, "tools", "pruefung-statistik.json"), encoding="utf-8"))
TODAY = datetime.date.today()
TODAY_ISO = TODAY.isoformat()  # dateModified = day of the generator run
TODAY_DE = TODAY.strftime("%d.%m.%Y")
from author_ld import AUTHOR  # noqa: E402  (full Person: job, topics, channels, organisation)
SITE = "https://deutsch-mit-dennis.de"
e = html.escape

NODE = r"""
const fs=require('fs'),vm=require('vm');
const c={console:{log(){},warn(){},error(){}}};c.window=c;c.DM={};
c.document={addEventListener(){},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createElement(){return{style:{},setAttribute(){},appendChild(){}}},head:{appendChild(){}},documentElement:{}};
c.localStorage={getItem(){return null},setItem(){}};c.location={hash:''};c.addEventListener=function(){};
vm.createContext(c);
const run=(f,extra)=>{try{vm.runInContext(fs.readFileSync(f,'utf8')+(extra||''),c,{filename:f})}catch(err){process.stderr.write(f+': '+err.message+'\n')}};
run('content.js',';window.__lessons=lessons;');
for(const f of ['site-data.js','hoeren-data.js','lesen-data.js','schilder-data.js','grammatik-data.js','beruf-b2-data.js','beruf-b2-sprechen.js','amtsdeutsch.js','kurs-data.js','pruefung-fakten.js'])if(fs.existsSync(f))run(f);
const G=c.DMGrammatik?Array.from({length:Object.keys(c.DMGrammatik).filter(k=>/^\d+$/.test(k)).length},(_,i)=>c.DMGrammatik[i]):[];
const pick=o=>o?JSON.parse(JSON.stringify(o)):null;
// level pages: run the app's own levelPage (erste-schritte.js) and keep the HTML it renders (DM.page)
c.matchMedia=()=>({matches:false});
if(fs.existsSync('erste-schritte-data.js'))run('erste-schritte-data.js');
let pageHTML='';const levels={};
Object.assign(c.DM,{esc:s=>String(s??'').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch])),
  store:{},save(){},crumbs:()=>'',note:()=>'',page:h=>{pageHTML=h}});
c.DM.routes=c.DM.routes||{};
// reading books for the level pages (same order as BOOKS in lesebuch.js)
c.DM.lesebuch={books:['','ck-','fb-','fe-'].flatMap(p=>['a1a2','b1','b2','c1'].map(l=>`lesebuch/${p}${l}.json`)).filter(f=>fs.existsSync(f)).map(f=>JSON.parse(fs.readFileSync(f,'utf8'))).map(b=>({id:b.id,level:b.level,title:b.title}))};
run('erste-schritte.js');
if(c.DM.routes.niveau)for(const L of ['A0','A1','A2','B1','B2']){pageHTML='';c.DM.routes.niveau(['niveau',L]);levels[L]=pageHTML;}
// guided speaking tasks of the practice page (learner-paths.js: top-level const practiceScenes; the rest needs the app)
let practice={};
{const s=fs.readFileSync('learner-paths.js','utf8'),a=s.indexOf('const practiceScenes='),b=s.indexOf('const learnerDrafts',a);
 if(a>=0&&b>a){vm.runInContext(s.slice(a,b).replace('const practiceScenes=','window.__ps='),c);practice=c.__ps||{};}}
// exam preparation (sim/<id>.js: sections + prep) for the four prep pages
for(const f of ['telc-b1','telc-b2','dtb-b1','dtb-b2'])run('sim/'+f+'.js');
const prep={};for(const [id,s] of Object.entries(c.SIM||{}))if(s.prep){const p=pick(s.prep);(p.parts||[]).forEach(q=>delete q.mini);
  prep[id]={id,title:s.title,short:s.short,level:s.level,sections:(s.sections||[]).map(x=>({title:x.title,minutes:x.minutes||0,prepMinutes:x.prepMinutes||0,
  parts:(x.parts||[]).map(q=>({kind:q.kind||'',title:q.title,minWords:q.minWords||0,minStrict:!!q.minStrict,also:q.also||'',minutes:q.minutes||0,items:(q.items||[]).length}))})),prep:p};}
process.stdout.write(JSON.stringify({lessons:c.__lessons||[],grammar:pick(G),beruf:pick(c.DMBerufB2)||[],speakJob:pick((c.DM.berufSprechen||{}).data)||{},amt:pick(c.DM.amtsdeutsch)||[],kurs:pick(c.DM.kurs)||{},
  signs:pick(c.DM.signs),reading:pick(Array.isArray(c.DM.reading)?c.DM.reading:Object.values(c.DM.reading||{})),listening:pick(c.DM.listening)||{},
  fakten:c.DMFakten&&c.DMFakten.data?pick({stand:c.DMFakten.STAND,ids:c.DMFakten.ids,data:c.DMFakten.data,sources:c.DMFakten.sources,digital:c.DMFakten.digital}):null,
  levels,materials:pick(c.DM.materials)||[],materialCats:pick(c.DM.materialCats)||{},
  speakB2:{extra:pick((c.DM.extraScenes||{}).B2)||[],practice:pick(practice.B2)||[]},prep}));
"""
D = json.loads(
    subprocess.run(
        ["node", "-e", NODE], cwd=R, capture_output=True, text=True, check=True
    ).stdout
)

seo_src = open(os.path.join(R, "tools", "make-seo-pages.py"), encoding="utf-8").read()
CSS = re.search(r'CSS = """(.*?)"""', seo_src, re.S).group(1)
CSS += """
mark{background:#fff3b0;padding:0 2px;border-radius:3px}.box{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:12px 0}
.txt{white-space:pre-line}.bad{color:#a12a22}.good{color:var(--green);font-weight:700}.grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));padding:0;list-style:none}
.grid a{display:block;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;text-decoration:none;min-height:44px}.grid a b{display:block}.grid a small{color:var(--muted)}
.grid a .d{display:block;color:var(--ink);font-size:.9rem;margin-top:4px}h3{font-size:1.08rem;margin:1.2em 0 .3em}table th{width:34%}.box ul{margin:.3em 0}"""

LEVEL_NAME = {
    "A0": "Der Anfang",
    "A1": "Erste Sätze",
    "A2": "Alltag",
    "B1": "Gespräche",
    "B2": "Beruf",
}


def seo_title(t):
    full = f"{t} – Deutsch mit Dennis"
    return full if len(full) < 60 else t


def fit_title(*cands):
    """First candidate that stays under 60 chars (seo_title then appends the brand if it still fits)."""
    for c in cands:
        if len(c) < 60:
            return c
    return cands[-1]


def theme_of(title):
    """'Lesen A1 – Schilder, Formulare' -> 'Schilder, Formulare'; 'Hören im Alltag' -> 'im Alltag'."""
    parts = re.split(r"\s+[–-]\s+", title, maxsplit=1)
    return parts[1] if len(parts) > 1 else re.sub(r"^(Lesen|Hören)\s+", "", title)


def seo_desc(d, n=154):
    d = " ".join(d.split())
    if len(d) <= n: return d
    # prefer a whole sentence (no "…" in the search result) when it keeps enough text
    head = d[:n]
    # a real sentence end: not after a digit ("am 8. Mai") or an abbreviation ("z. B.", "ca.", "Nr.")
    ends = [m.end() for m in re.finditer(r'(?<![\d])(?<!\b\w)(?<!\b\w\w)(?<!\bca)(?<!\bbzw)(?<!\busw)(?<!\bggf)(?<!\bevtl)(?<!\bNr)[.!?]“?(?= [A-ZÄÖÜ„])', head)]
    ends = [e for e in ends if e >= 105]
    if ends: return head[:ends[-1]]
    return d[: n - 1].rsplit(" ", 1)[0].rstrip(",;:–-") + "…"


def mk(s):
    """*word* -> <mark>word</mark> (escaped)."""
    return re.sub(r"\*(.+?)\*", r"<mark>\1</mark>", e(str(s)))


def plain(s):
    return re.sub(r"\*(.+?)\*", r"\1", str(s))


def learning_resource(path, name, desc, level, kind, teaches=None):
    ld = {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        "name": name,
        "description": desc,
        "url": f"{SITE}/{path}/",
        "inLanguage": "de",
        "educationalLevel": level,
        "isAccessibleForFree": True,
        "learningResourceType": kind,
        "provider": {
            "@type": "EducationalOrganization",
            "name": "Deutsch mit Dennis",
            "url": SITE + "/",
        },
        "author": dict(AUTHOR),
        "dateModified": TODAY_ISO,
    }
    if teaches:
        ld["teaches"] = teaches
    return ld


def page(path, title, desc, body, crumbs, og="start", extra_ld=None, stand=None, head=""):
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
    blocks = [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": bl,
        }
    ]
    if extra_ld:
        blocks += extra_ld if isinstance(extra_ld, list) else [extra_ld]
    for b in blocks[1:]:  # every content block: author + dateModified
        b.setdefault("dateModified", TODAY_ISO)
        if b.get("@type") in ("LearningResource", "Course", "FAQPage", "ItemList", "Article"):
            b.setdefault("author", dict(AUTHOR))
    if not any("author" in b for b in blocks[1:]):  # E-E-A-T/GEO: author + dateModified on every page
        blocks.append({"@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage", "url": url, "name": title,
                       "inLanguage": "de", "isPartOf": {"@id": SITE + "/#website"}, "author": dict(AUTHOR), "dateModified": TODAY_ISO})
    if "Stand:" not in body:
        body += f'\n<p class="small stand">Stand: {e(stand or TODAY_DE)}</p>'
    ld = "\n".join(
        '<script type="application/ld+json">'
        + json.dumps(b, ensure_ascii=False)
        + "</script>"
        for b in blocks
    )
    nav = " › ".join(
        ['<a href="/">Start</a>']
        + [f'<a href="/{p}/">{e(n)}</a>' for n, p in crumbs[:-1]]
        + [e(crumbs[-1][0])]
    )
    desc = seo_desc(desc)
    doc = f"""<!DOCTYPE html>
<!-- generated by tools/make-learn-pages.py – do not edit -->
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(seo_title(title))}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta property="og:type" content="article"><meta property="og:site_name" content="Deutsch mit Dennis"><meta property="og:locale" content="de_DE">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/og/{og}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg">
{head}{ld}
<style>{CSS}</style>
</head><body>
{HEADER}
<main><nav class="crumbs" aria-label="Brotkrumen">{nav}</nav>
{body}
{report_line(url) if path.startswith(("grammatik", "pruefungsinfo")) else ""}
</main>
<footer><a href="/">Startseite</a><a href="/kurs/">Kurse A0–B2</a><a href="/grammatik/">Grammatik</a><a href="/lektionen/">Lektionen</a><a href="/pruefung/">Prüfung</a><a href="/material/">Arbeitsblätter</a><a href="/ueber-mich/">Über mich</a><a href="/impressum/">Impressum</a><a href="/datenschutz/">Datenschutz</a><br>Kostenlos Deutsch lernen von A0 bis C1 – Kurse bis B2, Prüfungstraining, Lieder und Bücher. Von Dennis Prudnikau, DaZ-Lehrer und lizenziertem Prüfer.</footer>
</body></html>
"""
    f = os.path.join(R, path, "index.html")
    os.makedirs(os.path.dirname(f), exist_ok=True)
    write_page(f, doc)
    return url


def lang_row(route):
    """Help-language links under the headline (the app reads ?hl=)."""
    langs = [("en", "English"), ("uk", "Українська"), ("ru", "Русский"), ("ar", "العربية"), ("fa", "فارسی"), ("tr", "Türkçe"), ("es", "Español"), ("it", "Italiano")]
    links = " · ".join(f'<a rel="nofollow" lang="{c}" hreflang="{c}" style="display:inline-block;padding:10px 4px" href="/?hl={c}#{route}">{n}</a>' for c, n in langs)
    return f'<p class="muted" dir="ltr"><span aria-hidden="true">🌐</span> Start in your language: {links}</p>'


def qa_html(questions):
    """Questions with the solution folded away."""
    out = []
    for q in questions:
        opts = "".join(f"<li>{e(o)}</li>" for o in q.get("options", []))
        sol = q["options"][q["answer"]] if q.get("options") else ""
        out.append(
            f'<div class="q"><h3>{e(q["q"])}</h3><ol type="a">{opts}</ol>'
            f'<details><summary>Lösung zeigen</summary><p class="good">{e(sol)}</p><p>{e(q.get("why", ""))}</p></details></div>'
        )
    return "".join(out)


urls = []

# ---------------- grammar ----------------
G = D["grammar"] or []
G_ORDER = ["A1", "A2", "B1", "B2"]


def g_item(it):
    t = it.get("t")
    if t == "mc":
        return (
            e(it["q"]),
            "".join(f"<li>{e(o)}</li>" for o in it["opts"]),
            it["opts"][it["a"]],
        )
    if t == "gap":
        return e(it["q"]), "", it["a"][0]
    if t == "order":
        import random

        w = it["words"][:]
        random.Random(len(it["sol"])).shuffle(w)
        return "Bilde einen Satz: " + e(" / ".join(w)), "", it["sol"]
    if t == "fix":
        pair = sorted([it["good"], it["bad"]])
        return (
            "Welcher Satz ist richtig?",
            "".join(f"<li>{e(o)}</li>" for o in pair),
            it["good"],
        )
    return "", "", ""


# share.js links a grammar exercise as /grammatik/<id>/#ueben (preview of this page, e.g. on WhatsApp); this opens the trainer
APP_FWD = '<script>if(location.hash.indexOf("#ueben")===0)location.replace("/#%s"+location.hash.slice(6))</script>' + chr(10)
# preview pictures per area (drawn by make-share-pages.py; start.jpg as long as they do not exist)
OG_GRAM = "grammatik" if os.path.isfile(os.path.join(R, "assets", "og", "grammatik.jpg")) else "start"
OG_LESSON = "lektion" if os.path.isfile(os.path.join(R, "assets", "og", "lektion.jpg")) else "start"
# search word in the <title> where "<topic> A1: Übungen mit Lösungen" misses how people search (2026-12-21);
# only the title changes (description and H1 stay generic). Like GAME_KW in make-share-pages.py.
GRAM_KW = {
    "a1-plural": "Plural bilden auf Deutsch: Übungen A1 mit Lösungen",
    "a2-weil-denn": "weil oder denn? Unterschied und Übungen A2",
    "personalpronomen": "Personalpronomen Akkusativ und Dativ: Übungen A2",
    "a1-konnektoren": "Sätze verbinden: und, aber, oder, denn – Übungen A1",
    "a1-lokale-praepositionen": "Wo, wohin, woher? in, nach, aus, bei, zu: Übungen A1",
    "a1-fragen": "Fragen auf Deutsch: W-Fragen und Ja/Nein-Fragen (A1)",
    "artikel-genus": "Artikel der, die, das – ein, eine, kein: Übungen A1",
    "a1-imperativ": "Imperativ: Komm! Kommen Sie! – Übungen A1",
    "a1-modalverben": "Modalverben: können, müssen, wollen – Übungen A1",
    "a1-praesens": "Verben im Präsens konjugieren: Übungen A1",
    "wortstellung": "Wortstellung: Verb auf Platz 2 – Übungen A1",
    "a2-komparativ": "Komparativ und Superlativ: Übungen A2",
    "a2-praepositionen-dativ-akkusativ": "Präpositionen mit Dativ und Akkusativ: Übungen A2",
    "zeitangaben": "Zeitangaben: am, um, im, seit, vor – Übungen A2",
    "b1-genitiv": "Genitiv mit wegen und trotz: Übungen B1",
    "b1-passiv": "Passiv bilden: Das Büro wird geputzt – Übungen B1",
    "b1-relativsatz": "Relativsätze und Relativpronomen: Übungen B1",
    "futur": "Futur I mit werden: Übungen B1",
}
# matching learning game, one text link in the closing line of a grammar page
GRAM_GAME = {"artikel-genus": ("/spiele/artikel/", "Artikel-Spiel: Der, die, das – Wisch!")}


def _book(bid):
    return json.load(open(os.path.join(R, "lesebuch", bid + ".json"), encoding="utf-8"))


# reading-book chapter whose exercises train exactly this grammar topic (checked in lesebuch/<id>.json): topic -> (book, chapter, what)
GRAM_STORY = {
    "a2-komparativ": ("fb-a1a2", 7, "schöner, größer, neuer"),
    "a2-weil-denn": ("fb-b1", 5, "weil, denn, deshalb"),
    "b1-obwohl-trotzdem": ("fb-b1", 4, "Sätze mit „obwohl“"),
    "b1-relativsatz": ("fb-b1", 7, "der, die, das, den im Relativsatz"),
    "b1-indirekte-fragen": ("fb-b1", 10, "höflich und indirekt fragen"),
    "b2-indirekte-rede": ("fb-b2", 3, "Konjunktiv I"),
    "b2-nominalisierung": ("fb-b2", 9, "Nominalstil"),
    "c1-bedingung-ohne-wenn": ("fe-b2", 9, "Bedingungen ohne „wenn“"),
}


def story_html(tid):
    if tid not in GRAM_STORY:
        return ""
    bid, n, what = GRAM_STORY[tid]
    b = _book(bid)
    ch = next(c for c in b["chapters"] if c["n"] == n)
    return (f'<p>In einer Geschichte üben ({e(b["level"])}): <a href="/#lesen/buch/{bid}/{n}">{e(ch["title"])}</a> – Kapitel {n} im Lesebuch '
            f'<a href="/lesen/buch/{bid}/">{e(b["title"])}</a>. Dort übst du: {e(what)}.</p>\n')


# reading books that fit a set of reading texts (/lesen/<set>/)
SET_BOOKS = {"a1": "a1a2", "a2": "a1a2", "alltag": "b1", "beruf": "b2"}


def books_html(sid):
    bs = [_book(p + SET_BOOKS[sid]) for p in ("", "ck-", "fb-", "fe-")] if sid in SET_BOOKS else []
    if not bs:
        return ""
    return (f'<p>Ganze Geschichten zum Lesen ({e(bs[0]["level"])}){", online mit Übersetzung zum Antippen" if sid != "beruf" else ""}, mit Übungen, Lösungen und PDF: '
            + " · ".join(f'<a href="/lesen/buch/{b["id"]}/">{e(b["title"])}</a>' for b in bs) + "</p>\n")
# hand-written title/description/teaches where the generic pattern misses how people search (2026-12-09)
G_SEO = {
    "c1-subjektive-modalverben": (
        "Subjektive Modalverben C1: Übungen mit Lösungen",
        "Sie soll es gewusst haben: Modalverben in subjektiver Bedeutung (sollen, wollen, müssen, dürfte, können). Regel und {n} Übungen mit Lösungen, C1.",
        "Modalverben in subjektiver Bedeutung",
    ),
    "c1-bedingung-ohne-wenn": (
        "Konditionalsätze ohne wenn (C1): Übungen mit Lösungen",
        "Sollte es regnen, … Hätte ich Zeit, … Bedingungssätze ohne „wenn“ einfach erklärt, dazu es sei denn und vorausgesetzt. {n} Übungen mit Lösungen, C1.",
        "Uneingeleitete Konditionalsätze, es sei denn, vorausgesetzt",
    ),
    "c1-partizipialsaetze": (
        "Partizipialsätze C1: Übungen mit Lösungen",
        "Am Fenster sitzend, … In Köln angekommen, … Partizipialsätze verstehen und in Nebensätze umformen. Regel, typische Fehler und {n} Übungen, C1.",
        "Partizipialsätze bilden und in Nebensätze umformen",
    ),
    "a1-possessiv": (
        "Possessivartikel mein, dein, sein, ihr: Übungen A1",
        "Possessivartikel A1: mein, dein, sein, ihr, unser, euer. Endungen wie bei „kein“, Beispiele, typische Fehler und {n} Übungen mit Lösungen, kostenlos.",
        "Possessivartikel: mein, dein, sein, ihr, unser, euer",
    ),
    "a2-adjektivendungen": (
        "Adjektivendungen A2: Übungen mit Lösungen",
        "Adjektivendungen: der neue Job, ein neuer Job, ein neues Auto. Tabelle, einfache Regel, typische Fehler und {n} Übungen mit Lösungen. A2, kostenlos.",
        "Adjektivendungen nach bestimmtem und unbestimmtem Artikel",
    ),
    "a2-komparativ": (
        "Komparativ und Superlativ: Übungen A2",
        "Vergleichen auf Deutsch: schneller als, am schnellsten, so groß wie. Einfache Regel, typische Fehler und {n} Übungen mit Lösungen. A2, kostenlos.",
        "Komparativ und Superlativ: schneller als, am schnellsten, so groß wie",
    ),
    "b1-als-wenn": (
        "Als oder wenn? Über früher erzählen B1: Übungen",
        "Als oder wenn? Einmal früher: als. Mehrmals früher, jetzt und später: wenn. Beispiele, typische Fehler und {n} Übungen mit Lösungen. B1, kostenlos.",
        "als und wenn in der Vergangenheit",
    ),
    "b1-genitiv": (
        "Genitiv mit wegen und trotz: Übungen B1",
        "Genitiv: das Büro des Chefs, wegen des Wetters, trotz der Probleme. Einfache Regel, typische Fehler und {n} Übungen mit Lösungen. B1, kostenlos.",
        "Genitiv, auch nach wegen, trotz und während",
    ),
    "b2-nominalisierung": (
        "Nominalisierung B2: Übungen mit Lösungen",
        "Nominalisierung: weil es regnet → wegen des Regens. Tabelle mit Präpositionen, typische Fehler und {n} Übungen mit Lösungen. B2, kostenlos.",
        "Nominalisierung: Nebensatz und Wortgruppe mit Präposition",
    ),
    "wortstellung": (
        "Wortstellung: Verb auf Platz 2 – Übungen A1",
        "Im Aussagesatz steht das Verb auf Platz 2: Heute arbeite ich. Einfache Regel, typische Fehler und {n} Übungen mit Lösungen. A1, kostenlos.",
        "Wortstellung im Aussagesatz: Verb auf Platz 2",
    ),
    "b2-zweiteilige-konnektoren": (
        "Zweiteilige Konnektoren B2: Übungen mit Lösungen",
        "je … desto, sowohl … als auch, weder … noch, zwar … aber: Bedeutung, Wortstellung, typische Fehler und {n} Übungen mit Lösungen. B2, kostenlos.",
        "Zweiteilige Konnektoren wie je … desto, sowohl … als auch und weder … noch",
    ),
    "b1-indirekte-fragen": (
        "Indirekte Fragen B1: Können Sie mir sagen, wann …?",
        "Indirekte Fragen: Können Sie mir sagen, wann der Kurs beginnt? Regel, Verb am Ende, typische Fehler und {n} Übungen mit Lösungen, B1, kostenlos.",
        "Höfliche indirekte Fragen mit Fragewort und ob (Verb am Ende)",
    ),
    "b1-obwohl-trotzdem": (
        "obwohl, trotzdem, deshalb: Regel und Übungen (B1)",
        "obwohl, trotzdem oder deshalb? Wo das Verb steht, Beispiele, typische Fehler und {n} Übungen mit Lösungen. B1, kostenlos.",
        "Gegensatz und Folge mit obwohl, trotzdem und deshalb",
    ),
    "a2-komposita": (
        "Lange Wörter auf Deutsch verstehen: Komposita (A2)",
        "Mietvertrag, Haustür, Arbeitsplatz: So verstehst du lange Wörter. Das letzte Wort gibt den Artikel. {n} Übungen mit Lösungen, A2.",
        "Zusammengesetzte Nomen (Komposita) verstehen und bilden",
    ),
    "rechtschreibung": (
        "Das oder dass? Groß oder klein? ss oder ß? (B1)",
        "das oder dass, groß oder klein, ss oder ß: die Regeln mit einfacher Probe, typische Fehler und {n} Übungen mit Lösungen. Kostenlos, ohne Anmeldung, B1.",
        "Rechtschreibung: das oder dass, Groß- und Kleinschreibung, ss oder ß",
    ),
    "uhrzeit": (
        "Uhrzeit auf Deutsch: Regel und Übungen (A1)",
        "Uhrzeit auf Deutsch: offiziell (neun Uhr dreißig) und im Alltag (halb zehn). Regel, Tabelle, Bild-Uhr zum Anhören und {n} Übungen mit Lösungen.",
        "Die Uhrzeit offiziell und inoffiziell (im Alltag) sagen und verstehen",
    ),
    "a2-trennbare-verben": (
        "Trennbare und untrennbare Verben im Perfekt (A2)",
        "Trennbar oder nicht? eingekauft, aufgestanden – aber besucht, verstanden. Einfache Regel, Tabelle und {n} Übungen mit Lösungen, A2, kostenlos.",
        "Trennbare und untrennbare Verben im Präsens und Perfekt",
    ),
    # query wording from the SEO test 2026-12-20 ("Perfekt mit haben oder sein Regel", "Konjunktiv 2 einfach erklärt" …)
    "a1-perfekt": (
        "Perfekt mit haben oder sein: Regel und Übungen (A1)",
        "Perfekt mit haben oder sein? Die Regel: Bewegung von A nach B und Veränderung mit sein, sonst meist haben. {n} Übungen mit Lösungen, A1.",
        "Das Perfekt mit haben oder sein bilden",
    ),
    "b1-konjunktiv2": (
        "Konjunktiv II einfach erklärt: würde, wäre, hätte (B1)",
        "Konjunktiv II einfach erklärt: höflich bitten und Wünsche ausdrücken mit würde, wäre, hätte, könnte. {n} Übungen mit Lösungen, B1, kostenlos.",
        "Konjunktiv II mit würde, wäre, hätte und könnte",
    ),
    "b2-indirekte-rede": (
        "Indirekte Rede mit Konjunktiv I (B2): Übungen mit Lösungen",
        "Konjunktiv I in der indirekten Rede: Er sagt, er habe keine Zeit. Formen, Beispiele und typische Fehler. {n} Übungen mit Lösungen, kostenlos.",
        "Indirekte Rede mit Konjunktiv I",
    ),
    "a2-kasus": (
        "Akkusativ oder Dativ? Nominativ, Akkusativ, Dativ (A2)",
        "Akkusativ oder Dativ? Frage mit wen? oder wem?, der – den – dem, Pronomen und typische Fehler. {n} Übungen mit Lösungen, A2, kostenlos.",
        "Nominativ, Akkusativ und Dativ unterscheiden",
    ),
    "a2-wechselpraepositionen": (
        "Wechselpräpositionen: Übungen mit Lösungen (A2)",
        "Wechselpräpositionen üben: in, an, auf, über, unter, vor, hinter, neben, zwischen – wo? mit Dativ, wohin? mit Akkusativ. {n} Übungen, A2.",
        "Wechselpräpositionen mit Dativ (wo?) und Akkusativ (wohin?)",
    ),
}

# C1 topics belong to a song, there is no course C1
C1_SONG = {"c1-subjektive-modalverben": "c1-07-sie-soll-es-gewusst-haben", "c1-bedingung-ohne-wenn": "c1-10-sollte-das-display-leuchten", "c1-partizipialsaetze": "c1-11-am-fenster-sitzend"}


def c1_or_course(t):
    if t["id"] in C1_SONG:
        return f'<a href="/lieder/{C1_SONG[t["id"]]}/">Lied zum Thema (C1)</a> · <a href="/c1-woerter/">C1-Wörter</a>'
    return f'<a href="/kurs/{t["level"].lower()}/">Zum Kurs {e(t["level"])}</a>'


for i, t in enumerate(G):
    path = f"grammatik/{t['id']}"
    name = plain(t["title"])
    topic = name.split(":")[0]
    tab = ""
    if t.get("tabelle"):
        tb = t["tabelle"]
        tab = (
            "<table><tr>"
            + "".join(f"<th>{mk(h)}</th>" for h in tb.get("head", []))
            + "</tr>"
            + "".join(
                "<tr>" + "".join(f"<td>{mk(c)}</td>" for c in r) + "</tr>"
                for r in tb.get("rows", [])
            )
            + "</table>"
        )
    ex = "".join(f"<li>{mk(b)}</li>" for b in t.get("beispiele", []))
    fe = "".join(
        f'<div class="box"><p class="bad">✗ {e(f[0])}</p><p class="good">✓ {e(f[1])}</p><p class="muted">{e(f[2])}</p></div>'
        for f in t.get("fehler", [])
    )
    items = []
    for it in t.get("items", [])[:8]:
        q, opts, sol = g_item(it)
        if not q:
            continue
        items.append(
            f'<div class="q"><h3>{q}</h3>{f"<ol type=a>{opts}</ol>" if opts else ""}'
            f'<details><summary>Lösung zeigen</summary><p class="good">{e(sol)}</p><p>{e(it.get("why", ""))}</p></details></div>'
        )
    same = [o for o in G if o["level"] == t["level"] and o["id"] != t["id"]]
    more = "".join(
        f'<li><a href="/grammatik/{o["id"]}/">{e(plain(o["title"]))}</a></li>'
        for o in same
    )
    nxt = G[i + 1] if i + 1 < len(G) else None
    n_items = len(t.get("items", []))
    game = '<a href="%s">%s</a> · ' % GRAM_GAME[t["id"]] if t["id"] in GRAM_GAME else ""
    body = f"""<h1>{e(name)}</h1>
<p><span class="tag">Niveau {e(t["level"])}</span><span class="tag">Grammatik</span><span class="tag">{n_items} Übungen</span><span class="tag">Kostenlos</span></p>
<p class="lead">{mk(t["kurz"])}</p>
<p><a class="btn" href="/#grammatik/{e(t["id"])}">▶ Jetzt interaktiv üben ({n_items} Aufgaben)</a></p>
{f"<h2>Formen und Beispiele</h2>{tab}" if tab else ""}
<h2>Beispielsätze</h2><ul class="list">{ex}</ul>
{f"<h2>Typische Fehler</h2>{fe}" if fe else ""}
<h2>Übungen mit Lösungen</h2>
<p class="muted">Hier siehst du die ersten Aufgaben. In der Lern-App übst du alle {n_items} Aufgaben, bekommst sofort eine Erklärung und deine Fehler kommen ins Fehlerheft.</p>
{"".join(items)}
<p><a class="btn" href="/#grammatik/{e(t["id"])}">▶ Alle {n_items} Aufgaben üben</a>{f' <a class="btn ghost" href="/grammatik/{nxt["id"]}/">Nächstes Thema →</a>' if nxt else ""}</p>
{story_html(t["id"])}{answer_html(t["id"])}<h2>Weitere Grammatik {e(t["level"])}</h2><ul class="list">{more}</ul>
<p>{game}{c1_or_course(t)} · <a href="/grammatik/">Alle Grammatik-Themen</a></p>"""
    lv = t["level"]
    topic = topic[:1].upper() + topic[1:]  # "haben und sein" -> "Haben und sein"
    short_topic = re.split(r"\s+[–-]\s+", topic)[0]  # 'Wo? Wohin? Woher? – in, nach…' -> 'Wo? Wohin? Woher?'
    desc = f"{topic} {lv}: kostenlos erklärt, mit {n_items} Übungen (Auswahl, Lücken, Sätze bilden) und Lösungen. {plain(t['kurz'])}"
    if len(desc) > 154:  # too long: the rule first (whole sentences), then the number of exercises – no cut "…"
        head, tail = f"{short_topic} {lv}:", f" {n_items} Übungen mit Lösungen, kostenlos."
        fit = ""
        for sent in re.split(r"(?<=[.!?])(?<!\d\.)\s+(?=[A-ZÄÖÜ„])", plain(t["kurz"]).strip()):
            if len(head + fit) + 1 + len(sent) + len(tail) > 154:
                break
            fit += " " + sent
        if fit and fit[-1] in ".!?":
            desc = head + fit + tail
    # full name first: 'Präteritum: war und hatte' ranks for 'präteritum war hatte' (Search Console 2026-11)
    # ...but only when the part after ':' is keywords ('war und hatte'), not an example sentence ('Ich stehe auf.')
    sub = name.split(":", 1)[1].strip() if ":" in name else ""
    full = " ".join(name.replace(":", " ").split()) if sub and sub[:1].islower() and not any(c in sub for c in ".!?") else topic
    full = full[:1].upper() + full[1:]
    title = fit_title(
        f"{full} {lv}: Übungen mit Lösungen",
        f"{topic} {lv}: Übungen mit Lösungen",
        f"{short_topic} {lv}: Übungen mit Lösungen",
        f"{topic} {lv}: Übungen",
        f"{short_topic} {lv}: Übungen",
    )
    og, teaches = OG_GRAM, topic
    if t["id"] in GRAM_KW:
        assert len(GRAM_KW[t["id"]]) < 60 and lv in GRAM_KW[t["id"]], t["id"]  # level in the title must match the topic
        title = GRAM_KW[t["id"]]
    if t["id"] in G_SEO:
        title, desc, teaches = G_SEO[t["id"]][0], G_SEO[t["id"]][1].format(n=n_items), G_SEO[t["id"]][2]
        if os.path.isfile(os.path.join(R, "assets", "og", t["id"] + ".jpg")):
            og = t["id"]
    urls.append(
        page(
            path,
            title,
            desc,
            body,
            [("Grammatik", "grammatik"), (topic, path)],
            og,
            learning_resource(
                path, title, seo_desc(desc), lv, "Exercise", teaches
            ),
            head=APP_FWD % path,
        )
    )

if G:
    # group by grammar theme like the app's "Üben" area (THEMES in grammatik.js), easy -> hard, no levels shown
    _re = re
    _gjs = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "grammatik.js"), encoding="utf-8").read()
    THEMES = [(m.group(1), _re.findall(r'"([^"]+)"', m.group(2)))
              for m in _re.finditer(r'\{ key: "[^"]+", name: "([^"]+)", ids: \[([^\]]*)\] \}', _gjs)]
    _rank = {lv: i for i, lv in enumerate(G_ORDER + ["C1"])}
    _known = {i for _, ids in THEMES for i in ids}
    secs = ""
    for k, (name, ids) in enumerate(THEMES):
        its = [t for t in G if t["id"] in ids or (k == len(THEMES) - 1 and t["id"] not in _known)]
        its.sort(key=lambda t: (_rank.get(t["level"], 9), G.index(t)))
        if not its:
            continue
        secs += (
            f'<h2>{e(name)}</h2><ul class="grid">'
            + "".join(
                f'<li><a href="/grammatik/{t["id"]}/"><b>{e(plain(t["title"]))}</b><small>{len(t.get("items", []))} Übungen mit Erklärung</small></a></li>'
                for t in its
            )
            + "</ul>"
        )
    total = sum(len(t.get("items", [])) for t in G)
    body = f"""<h1>Deutsche Grammatik üben – nach Thema</h1>
<p class="lead">{len(G)} Grammatik-Themen: Verben, Zeiten, Artikel und Fälle, Präpositionen, Sätze und mehr. Jedes Thema hat eine einfache Regel, Beispiele, typische Fehler und Übungen – {total} Aufgaben, kostenlos, ohne Anmeldung, mit Erklärung zu jeder Lösung.</p>
<p><a class="btn" href="/#grammatik">▶ Jetzt üben</a></p>
{secs}
<p class="muted">Die Regeln sind bewusst einfach formuliert. Kurze Hilfe gibt es in der App auch auf Englisch, Ukrainisch, Russisch, Arabisch, Persisch, Türkisch, Spanisch und Italienisch.</p>"""
    urls.append(
        page(
            "grammatik",
            "Deutsche Grammatik üben nach Thema: Regeln und Übungen",
            f"{len(G)} Grammatik-Themen von A1 bis C1 mit einfacher Regel, Beispielen und typischen Fehlern. Dazu {total} kostenlose Übungen mit Lösungen, ohne Anmeldung.",
            body,
            [("Üben", "grammatik")],
        )
    )

# ---------------- vocational German B2 (#beruf-b2, beruf-b2-data.js) ----------------
BB = D["beruf"]


def bb_faq(qa):
    """visible Q&A + the matching FAQPage block"""
    vis = "<h2>Häufige Fragen</h2>" + "".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in qa)
    return vis, {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "de", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in qa]}


for i, t in enumerate(BB):
    path = f"beruf-b2/{t['id']}"
    name, n_items = t["title"], len(t["items"])
    rows = "".join(f"<tr><td><b>{mk(a)}</b></td><td>{mk(b)}</td></tr>" for a, b in t["tabelle"]["rows"])
    ex = "".join(f"<li>{mk(b)}</li>" for b in t["beispiele"])
    fe = "".join(
        f'<div class="box"><p class="bad">✗ {e(f[0])}</p><p class="good">✓ {e(f[1])}</p><p class="muted">{e(f[2])}</p></div>'
        for f in t["fehler"]
    )
    items = ""
    for k, it in enumerate(t["items"][:8]):
        if it["t"] == "mc":  # the data lists the correct option first: move it (fixed per item, so rebuilds stay identical)
            n = (i + 2 * k) % 3
            o = it["opts"][1:]
            it = {**it, "opts": o[:n] + [it["opts"][0]] + o[n:], "a": n}
        q, opts, sol = g_item(it)
        txt = f'<blockquote>{e(it["text"]).replace(chr(10), "<br>")}</blockquote>' if it.get("text") else ""
        items += (
            f'<div class="q">{txt}<h3>{q}</h3>{f"<ol type=a>{opts}</ol>" if opts else ""}'
            f'<details><summary>Lösung zeigen</summary><p class="good">{e(sol)}</p><p>{e(it["why"])}</p></details></div>'
        )
    src = " · ".join(f'<a href="{e(u)}" rel="noopener">{e(n)}</a>' for n, u in t.get("quellen") or [])
    src = f'<p class="muted">Quellen: {src}{" · Stand: " + e(t["stand"]) if t.get("stand") else ""}</p>' if src else ""
    nxt = BB[i + 1] if i + 1 < len(BB) else None
    faq_vis, faq_ld = bb_faq(t["faq"])
    sp = D["speakJob"].get(t["id"])
    speak = (f'<h2>Eine Minute sprechen: {e(name)}</h2><p><b>Deine Rolle:</b> {e(sp["role"])}. {e(sp["situation"])}</p>'
             f'<ol class="list">{"".join(f"<li>{e(q)}</li>" for q in sp["points"])}</ol>'
             f'<p><b>Diese Sätze helfen dir:</b></p><ul class="list">{"".join(f"<li>{e(q)}</li>" for q in sp["phrases"])}</ul>'
             f'<details><summary>Beispielantwort zeigen</summary><p>{e(sp["answer"])}</p></details>'
             f'<p><a class="btn ghost" href="/#beruf-b2/{e(t["id"])}/sprechen">🎤 Aufnehmen und vergleichen</a></p>') if sp else ""
    more = "".join(f'<li><a href="/beruf-b2/{o["id"]}/">{e(o["title"])}</a></li>' for o in BB if o["id"] != t["id"])
    body = f"""<h1>{e(name)}: Deutsch im Beruf B2</h1>
<p><span class="tag">Niveau B2</span><span class="tag">Beruf</span><span class="tag">{n_items} Übungen</span><span class="tag">Kostenlos</span></p>
<p class="lead">{mk(t["kurz"])}</p>
<p><a class="btn" href="/#beruf-b2/{e(t["id"])}">▶ Jetzt interaktiv üben ({n_items} Aufgaben)</a></p>
<h2>Wichtige Wörter und Ausdrücke</h2><table style="hyphens:auto;-webkit-hyphens:auto"><tr><th>Wort oder Ausdruck</th><th>Das bedeutet es</th></tr>{rows}</table>
<h2>Nützliche Sätze</h2><ul class="list">{ex}</ul>
{faq_vis}
<h2>Typische Fehler</h2>{fe}
{speak}
<h2>Übungen mit Lösungen</h2>
<p class="muted">Hier siehst du die ersten Aufgaben. In der Lern-App übst du alle {n_items} Aufgaben und bekommst sofort eine Erklärung.</p>
{items}{src}
<p><a class="btn" href="/#beruf-b2/{e(t["id"])}">▶ Alle {n_items} Aufgaben üben</a>{f' <a class="btn ghost" href="/beruf-b2/{nxt["id"]}/">Nächstes Thema →</a>' if nxt else ""}</p>
<h2>Weitere Themen für den Berufssprachkurs B2</h2><ul class="list">{more}</ul>
{answer_html(t["id"])}<p><a href="/beruf-b2/">Alle Themen</a> · <a href="/simulation/dtb-b2/">DTB B2: Modelltest</a> · <a href="/b2-woerter/">B2-Wörter</a></p>"""
    title = fit_title(f"{name}: Deutsch B2 Beruf, Übungen", f"{name}: B2 Beruf Übungen", f"{name} B2: Übungen", f"{name} B2")
    desc = f"{name} auf Deutsch, Niveau B2 Beruf: Wörter, Redemittel, typische Fehler und {n_items} kostenlose Übungen mit Lösungen."
    urls.append(page(path, title, desc, body, [("Deutsch im Beruf B2", "beruf-b2"), (name, path)], "start",
                     [learning_resource(path, title, seo_desc(desc), "B2", "Exercise", name), faq_ld],
                     head=APP_FWD % path))
if BB:
    total = sum(len(t["items"]) for t in BB)
    lis = "".join(f'<li><a href="/beruf-b2/{t["id"]}/"><b>{e(t["title"])}</b><small>{len(t["items"])} Übungen mit Erklärung</small></a></li>' for t in BB)
    faq_vis, faq_ld = bb_faq([
        ("Wo kann ich kostenlos für den Berufssprachkurs B2 üben?", f"Auf Deutsch mit Dennis gibt es {len(BB)} Themen mit {total} Aufgaben, Lösungen und Erklärungen. Du brauchst keine Anmeldung und übst am Handy oder am Computer."),
        ("Welche Themen sind für Deutsch im Beruf B2 wichtig?", "Zum Beispiel " + ", ".join(t["title"] for t in BB[:-1]) + " sowie " + BB[-1]["title"] + "."),
        ("Welche Prüfung macht man nach dem Berufssprachkurs B2?", "Am Ende steht der Deutsch-Test für den Beruf B2, kurz DTB B2. Auf dieser Website kannst du ihn mit kostenlosen Modelltests üben."),
        ("Ersetzen die Übungen den Berufssprachkurs?", "Nein. Sie sind eine Ergänzung: Du wiederholst Wörter, Sätze und Grammatik aus dem Arbeitsalltag in deinem Tempo."),
    ])
    body = f"""<h1>Deutsch im Beruf B2: Übungen für den Berufssprachkurs</h1>
<p class="lead">{len(BB)} Themen aus der Arbeitswelt, {total} Aufgaben mit Lösungen und Erklärung. Kostenlos und ohne Anmeldung.</p>
<p><a class="btn" href="/#beruf-b2">▶ Jetzt üben</a></p>
<h2>Themen</h2><ul class="grid">{lis}</ul>
<h2>So übst du</h2><p>Jedes Thema hat wichtige Wörter, nützliche Sätze, typische Fehler und Aufgaben: kurze Texte aus dem Arbeitsalltag verstehen, passend reagieren, Lücken füllen und Sätze bauen. Dazu gibt es je Thema eine Sprechaufgabe: Du sprichst eine Minute, nimmst dich auf und vergleichst mit einer Beispielantwort. Die Aufnahme bleibt auf deinem Gerät. Danach kannst du mit einem <a href="/simulation/dtb-b2/">Modelltest für den DTB B2</a> die Prüfung üben.</p>
{faq_vis}
<p>Mehr für den Beruf: <a href="/b2-woerter/">B2-Wörter</a> · <a href="/lesen/beruf/">Lesen im Beruf</a> · <a href="/hoeren/beruf/">Hören im Beruf</a> · <a href="/vorbereitung/dtb-b2/">Vorbereitung DTB B2</a></p>
<p class="muted">Privates, unabhängiges Angebot. Keine offizielle Seite des BAMF.</p>"""
    urls.append(page("beruf-b2", "Deutsch im Beruf B2: Übungen für den Berufssprachkurs",
                     f"Kostenlose Übungen für den Berufssprachkurs B2 (BSK): {len(BB)} Themen von Bewerbung bis Beschwerde, {total} Aufgaben mit Lösungen und Erklärung.",
                     body, [("Deutsch im Beruf B2", "beruf-b2")], "start",
                     [{"@context": "https://schema.org", "@type": "ItemList", "name": "Deutsch im Beruf B2", "itemListElement": [
                         {"@type": "ListItem", "position": i + 1, "name": t["title"], "url": f"{SITE}/beruf-b2/{t['id']}/"} for i, t in enumerate(BB)]}, faq_ld]))

# ---------------- lessons ----------------
LS = D["lessons"]
# topic in <title> and H1: the lesson names alone ("Einmal Brot, bitte.") do not say what the page is about
LESSON_KW = {
    "ankommen": "Sich vorstellen", "einkaufen": "Einkaufen", "termine": "Uhrzeit und Termine", "wohnen": "Wohnung beschreiben",
    "familie": "Familie vorstellen", "freizeit": "Hobbys und Freizeit", "alltag": "Tagesablauf im Perfekt", "gesundheit": "Beim Arzt",
    "unterwegs": "Wege und Verkehr", "schule": "Nachricht an die Schule", "amt": "Auf dem Amt", "feste": "Geburtstag und Einladung",
    "reklamation": "Reklamation", "meinung": "Meinung sagen", "arbeit": "Stellenanzeigen verstehen", "planen": "Gemeinsam etwas planen",
    "kleidung": "Kleidung beschreiben", "bewerbung-b2": "Bewerbung", "beschwerde-b2": "Beschwerde beantworten",
    "loesungen-b2": "Probleme im Beruf lösen", "forum-b2": "Forumsbeitrag schreiben",
}
for i, l in enumerate(LS):
    path = f"lektion/{l['id']}"
    name = l["title"].rstrip(".")
    words = "".join(f"<li>{e(w)}</li>" for w in (l.get("words") or []))
    nxt = LS[i + 1] if i + 1 < len(LS) else None
    same = [o for o in LS if o["level"] == l["level"] and o["id"] != l["id"]]
    kw = LESSON_KW.get(l["id"], name)
    h1 = l["title"] if kw in name else f'{kw}: {l["title"]}'  # "Auf dem Amt." already names the topic
    body = f"""<h1>{e(h1)}</h1>
<p><span class="tag">Niveau {e(l["level"])}</span><span class="tag">Lektion</span><span class="tag">Kostenlos</span></p>
<p class="lead">{e(l["goal"])}</p>
<p><a class="btn" href="/#lektion/{e(l["id"])}">▶ Lektion starten</a></p>
<h2>Grammatik in dieser Lektion</h2><div class="box"><p>{e(l["rule"])}</p><p><b>Beispiel:</b> {e(l["example"])}</p></div>
<h2>Lesetext</h2><div class="box txt">{e(l["text"])}</div>
<h2>Fragen zum Text</h2>{qa_html(l.get("questions") or [])}
<h2>Schreibaufgabe</h2><div class="box"><p>{e(l["task"])}</p><details><summary>Beispieltext zeigen</summary><p>{e(l["model"])}</p></details></div>
{f'<h2>Wichtige Wörter</h2><ul class="list">{words}</ul>' if words else ""}
<p>In der Lern-App hat die Lektion sieben Schritte: Einstieg, Wortschatz mit Bildern und Audio, Grammatik, Dialog, Übungen, eigener Text und Arbeitsblätter als PDF.</p>
<p><a class="btn" href="/#lektion/{e(l["id"])}">▶ Lektion in der App öffnen</a>{f' <a class="btn ghost" href="/lektion/{nxt["id"]}/">Nächste Lektion →</a>' if nxt else ""}</p>
<h2>Weitere Lektionen {e(l["level"])}</h2><ul class="list">{"".join(f'<li><a href="/lektion/{o["id"]}/">{e(o["title"])}</a></li>' for o in same)}</ul>
{answer_html(l["id"])}<p><a href="/kurs/{l["level"].lower()}/">Zum Kurs {e(l["level"])}</a> · <a href="/lektionen/">Alle Lektionen</a></p>"""
    title = f"{kw} – Deutsch {l['level']}: Lektion mit Übungen"
    if len(title) >= 60:
        title = f"{kw} – Deutsch {l['level']}: Lektion"
    desc = f"Deutsch {l['level']}: {l['goal']} Mit Lesetext, Grammatik, Fragen und Lösungen – kostenlos."
    if len(desc) < 120:  # SEO 2026-12-11: descriptions under 120 characters waste the snippet
        desc += " Ohne Anmeldung, auch auf dem Handy."
    urls.append(
        page(
            path,
            title,
            desc,
            body,
            [("Lektionen", "lektionen"), (name, path)],
            OG_LESSON,
            learning_resource(path, title, seo_desc(desc), l["level"], "Lesson"),
        )
    )

if LS:
    secs = ""
    for lv in G_ORDER:
        its = [l for l in LS if l["level"] == lv]
        secs += (
            f'<h2>Lektionen {lv}{" Beruf" if lv == "B2" else ""}</h2><ul class="grid">'
            + "".join(
                f'<li><a href="/lektion/{l["id"]}/"><b>{e(l["title"])}</b><small>{e(l["goal"])}</small></a></li>'
                for l in its
            )
            + "</ul>"
        )
    body = f"""<h1>Deutsch-Lektionen von A1 bis B2</h1>
<p class="lead">{len(LS)} kostenlose Lektionen aus dem Alltag in Deutschland: vorstellen, einkaufen, Termine, Wohnung, Arzt, Amt, Arbeit und Bewerbung. Jede Lektion mit Wortschatz, Grammatik, Dialog, Übungen und Lösungen.</p>
<p><a class="btn" href="/#lernen">▶ Lektionen in der App öffnen</a> <a class="btn ghost" href="/kurs/">Kurs nach Niveau</a></p>
{secs}"""
    urls.append(
        page(
            "lektionen",
            "Deutsch-Lektionen A1 bis B2 – kostenlos mit Übungen",
            f"{len(LS)} kostenlose Deutsch-Lektionen von A1 bis B2 mit Wortschatz, Grammatik, Lesetext, Übungen und Lösungen – ohne Anmeldung.",
            body,
            [("Lektionen", "lektionen")],
        )
    )

# ---------------- course ----------------
K = D["kurs"] or {}
STATIC = {
    "lektion": lambda r: f"/lektion/{r[1]}/" if len(r) > 1 else "/lektionen/",
    "beruf-b2": lambda r: f"/beruf-b2/{r[1]}/" if len(r) > 1 else "/beruf-b2/",
    "grammatik": lambda r: f"/grammatik/{r[1]}/" if len(r) > 1 else "/grammatik/",
    "lesen": lambda r: f"/lesen/buch/{r[2]}/" if len(r) > 2 and r[1] == "buch" else f"/lesen/{r[1]}/" if len(r) > 1 else "/lesen/",
    "hoeren": lambda r: (
        f"/hoeren/{r[1]}/" if len(r) > 1 and r[1] in D["listening"] else "/hoeren/"
    ),
    "laute": lambda r: "/laute/",
    "fehler": lambda r: "/fehlerheft/",
    "simulation": lambda r: (
        f"/simulation/{r[1]}/" if len(r) > 1 and os.path.exists(os.path.join(R, "simulation", r[1], "index.html"))
        else "/#" + "/".join(r) if len(r) > 1 else "/simulation/"
    ),
    "lid": lambda r: "/lid/",
    "spiele": lambda r: (
        f"/spiele/{r[1]}/" if len(r) > 1 and os.path.exists(os.path.join(R, "spiele", r[1], "index.html")) else "/spiele/"
    ),
    "berufe": lambda r: "/berufe/",
    "a1-woerter": lambda r: "/a1-woerter/",
    "kahoot": lambda r: "/kahoot/",
    "bild": lambda r: "/bild/",
    "einstufung": lambda r: "/einstufungstest/",
    "lernen": lambda r: "/lektionen/",
    "vorbereitung": lambda r: (
        f"/vorbereitung/{r[1]}/" if len(r) > 1 and r[1] in D["prep"] else "/vorbereitung/"
    ),
    "pruefungsinfo": lambda r: (
        f"/pruefungsinfo/{r[1]}/"
        if len(r) > 1 and D.get("fakten") and r[1] in D["fakten"]["data"]
        else "/pruefungsinfo/"
    ),
    "niveau": lambda r: (  # C1 has no page of its own, only the app page
        "/niveau/a1/" if len(r) < 2 else f"/niveau/{r[1].lower()}/" if r[1].lower() in ("a0", "a1", "a2", "b1", "b2") else f"/#niveau/{r[1]}"
    ),
    "b2-30-tage": lambda r: "/b2-30-tage/" + (f"#{r[1]}" if len(r) > 1 else ""),
    "b2-woerter": lambda r: "/b2-woerter/",
    "dtz-30-tage": lambda r: "/dtz-30-tage/",
    "ueben": lambda r: (
        "/ueben/sprechen/b2/" if r[1:3] == ["sprechen", "B2"]
        else "/ueben/" if len(r) == 1 else "/#" + "/".join(r)
    ),
    "material": lambda r: (
        "/" + "/".join(r) if r[-1].endswith(".pdf")
        else f"/material/{r[2].lower()}/" if len(r) > 2 and r[2] in ("A1", "A2", "B1", "B2")
        else "/material/"
    ),
    "pruefung": lambda r: "/pruefung/" if len(r) == 1 else "/#" + "/".join(r),
    "lieder": lambda r: "/lieder/" if len(r) == 1 else "/#" + "/".join(r),
}


def is_external(href):
    return bool(re.match(r"(?i)^(https?:)?//|^(mailto|tel):", href))


def ext_attr(href):
    return ' target="_blank" rel="noopener noreferrer"' if is_external(href) and not href.lower().startswith(("mailto:", "tel:")) else ""


def static_href(href):
    if is_external(href):
        return href  # external link: keep as is (no leading "/")
    if href.startswith("/"):
        return href  # already a real address (e.g. /dtz-schreiben/)
    r = href.lstrip("#").split("/")
    f = STATIC.get(r[0])
    return f(r) if f else "/" + href  # other routes: open the app


for lv, k in K.items():
    path = f"kurs/{lv.lower()}"
    steps = sum(len(u["steps"]) for u in k["units"])
    mins = sum(s.get("min", 0) for u in k["units"] for s in u["steps"])
    n = 0
    units = ""
    for u in k["units"]:
        lis = ""
        for s in u["steps"]:
            n += 1
            lis += f'''<li value="{n}"><a href="{e(static_href(s["href"]))}"{ext_attr(s["href"])}>{e(s["t"])}</a> <span class="muted">· {e(s.get("kind", ""))}{f" · {s['min']} Min." if s.get("min") else ""}</span></li>'''
        units += f"<h2>{e(u['title'])}</h2><ol>{lis}</ol>"
    others = " · ".join(
        f'<a href="/kurs/{o.lower()}/">Kurs {o}</a>' for o in K if o != lv
    )
    body = f"""<h1>Deutschkurs {lv} online – kostenlos, Schritt für Schritt</h1>
{lang_row("kurs/" + lv)}
<p><span class="tag">Niveau {lv}</span><span class="tag">{steps} Schritte</span><span class="tag">ca. {round(mins / 60)} Stunden</span><span class="tag">Ohne Anmeldung</span></p>
<p class="lead">{e(k.get("goal", ""))}</p>
<p><a class="btn" href="/#kurs/{lv}">▶ Kurs {lv} starten</a> <a class="btn ghost" href="/einstufungstest/">Welches Niveau habe ich?</a></p>
<p>Der Kurs zeigt dir immer genau einen nächsten Schritt. Erledigte Schritte hakt er selbst ab. Dein Fortschritt bleibt auf deinem Gerät gespeichert.</p>
{units}
<p><a class="btn" href="/#kurs/{lv}">▶ Kurs {lv} in der App starten</a></p>
<p><a href="/niveau/{lv.lower()}/">Alle Materialien für {lv}</a> · {others}</p>"""
    title = f"Deutschkurs {lv} online kostenlos – {steps} Schritte"
    desc = f"Kostenloser Online-Deutschkurs {lv} ({LEVEL_NAME.get(lv, '')}): {steps} Schritte mit Lektionen, Grammatik, Hören, Lesen und Wiederholung. {k.get('goal', '')}"
    urls.append(
        page(
            path,
            title,
            desc,
            body,
            [("Kurse", "kurs"), (f"Kurs {lv}", path)],
            "start",
            {
                "@context": "https://schema.org",
                "@type": "Course",
                "name": f"Deutschkurs {lv} online",
                "description": seo_desc(desc),
                "url": f"{SITE}/{path}/",
                "inLanguage": "de",
                "educationalLevel": lv,
                "isAccessibleForFree": True,
                "provider": {
                    "@type": "EducationalOrganization",
                    "name": "Deutsch mit Dennis",
                    "url": SITE + "/",
                },
                "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "EUR",
                    "category": "Free",
                },
                "hasCourseInstance": {
                    "@type": "CourseInstance",
                    "courseMode": "Online",
                    "courseWorkload": f"PT{max(1, round(mins / 60))}H",
                },
            },
        )
    )

if K:
    cards = "".join(
        f'<li><a href="/kurs/{lv.lower()}/"><b>Kurs {lv} · {e(k.get("title", LEVEL_NAME.get(lv, "")))}</b><small>{sum(len(u["steps"]) for u in k["units"])} Schritte · {e(k.get("goal", ""))}</small></a></li>'
        for lv, k in K.items()
    )
    # AEO/GEO short answer (40-60 words, area-faq.json "_kurz") right under the H1, like the other hub pages (replaces the lead)
    kkurz = json.load(open(os.path.join(R, "tools", "area-faq.json"), encoding="utf-8")).get("_kurz", {}).get("kurs")
    kkurz_html = f'<p class="kurz"><b>Kurz gesagt:</b> {e(kkurz["text"])}</p>\n' if kkurz else ""
    body = f"""<h1>Kostenlose Deutschkurse online: A0 bis B2</h1>
{lang_row("kurs")}
{kkurz_html or '<p class="lead">Fünf Kurse mit fester Reihenfolge: vom ersten Wort bis zur Prüfung B2. Jeder Kurs zeigt dir den nächsten Schritt.</p>'}
<p><a class="btn" href="/#kurs">Kurs starten</a> <a class="btn ghost" href="/einstufungstest/">Einstufungstest (5 Minuten)</a></p>
<ul class="grid">{cards}</ul>
<h2>Für wen sind die Kurse?</h2>
<p>Für alle, die in Deutschland leben und Deutsch für Alltag, Integrationskurs, Beruf oder Prüfung brauchen. Du brauchst kein Konto. Die Kurse laufen am Handy und am Computer.</p>"""
    # short Q&A (same file as the other area pages, see tools/make-share-pages.py): folded at the bottom + FAQPage
    kfaq = json.load(open(os.path.join(R, "tools", "area-faq.json"), encoding="utf-8"))["kurs"]
    body += ('\n<details class="box"><summary><b>Kurz gefragt</b></summary>'
             + "".join(f"<p><strong>{e(q)}</strong><br>{e(a)}</p>" for q, a in kfaq) + "</details>\n" + answer_html("kurs"))
    urls.append(
        page(
            "kurs",
            "Deutschkurs online kostenlos: A0, A1, A2, B1, B2",
            "Kostenlose Online-Deutschkurse von A0 bis B2 mit fester Reihenfolge: Lektionen, Grammatik, Hören, Lesen, Sprechen und Prüfungstraining. Ohne Anmeldung.",
            body,
            [("Kurse", "kurs")],
            stand=kkurz["stand"] if kkurz else None,
            extra_ld=[{"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "de", "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in kfaq]}],
        )
    )

# ---------------- signs (schilder-data.js) ----------------
SG = D["signs"]
if SG:
    n = len(SG["items"])
    names = {"en": "English", "uk": "Українська", "ru": "Русский", "ar": "العربية", "fa": "فارسی", "tr": "Türkçe", "es": "Español", "it": "Italiano"}
    look = {"info": "background:#2341B5;color:#fff", "exit": "background:#1D7A45;color:#fff", "ban": "background:#fff;color:#172036;border:4px solid #C2362B", "note": "background:#FFF8DC;color:#172036;border:2px solid #172036"}
    cards = "".join(
        f'''<div class="box" id="{s["id"]}"><h3><span style="display:inline-block;padding:6px 14px;border-radius:8px;{look[s["look"]]}">{e(s["sign"])}</span></h3>
<div style="max-width:150px">{s["yes"]}</div><p><b>{e(s["mean"])}</b></p><p class="muted">{e(s["also"])}</p>
<details><summary>Übersetzungen</summary><ul>{"".join(f'<li><span lang="{l}" dir="{"rtl" if l in ("ar", "fa") else "ltr"}">{e(t)}</span> <span class="muted">({names[l]})</span></li>' for l, t in zip(SG["langs"], s["tr"]))}</ul></details></div>'''
        for s in SG["items"]
    )
    sfaq = [
        ("Was bedeutet „Außer Betrieb“?", "„Außer Betrieb“ bedeutet: Das Gerät funktioniert im Moment nicht, zum Beispiel ein Automat oder ein Aufzug. Manchmal steht auch „Defekt“ auf dem Schild."),
        ("Was ist der Unterschied zwischen „Ziehen“ und „Drücken“?", "Bei „Ziehen“ bewegst du die Tür zu dir. Bei „Drücken“ bewegst du die Tür von dir weg."),
        ("Was bedeutet „Nur Barzahlung“?", "Du bezahlst mit Scheinen und Münzen. Die Karte geht hier nicht."),
        ("Was bedeutet „Kein Trinkwasser“?", "Dieses Wasser sollst du nicht trinken. Das Schild hängt zum Beispiel an manchen Brunnen."),
        ("Wie erkenne ich ein Verbot auf einem Schild?", "Achte auf die Wörter „verboten“, „nicht“ und „kein“. Oft ist das Schild rund und hat einen roten Rand."),
    ]
    body = f"""<h1>Schilder auf Deutsch verstehen</h1>
<p><span class="tag">Niveau A0–A1</span><span class="tag">{n} Schilder</span><span class="tag">Mit Bildern</span><span class="tag">Kostenlos</span></p>
<p class="lead">{n} wichtige Schilder aus dem Alltag in Deutschland: Was bedeuten sie und was machst du? Mit Bildern, einfachen Erklärungen und Übersetzungen in {len(SG["langs"])} Sprachen.</p>
<p><a class="btn" href="/#lesen/schilder">▶ Schild-Runde starten</a></p>
<h2>Die {n} Schilder</h2>
{cards}
<h2>Häufige Fragen</h2>
{"".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in sfaq)}
<p>Weiter üben: <a href="/lesen/a1/">Lesetexte A1</a> · <a href="/a1-woerter/">A1-Wörter</a> · <a href="/niveau/a0/">Deutsch ab null (A0)</a></p>
<p class="muted">Die Zeichnungen sind eigene Übungsbilder. Echte Schilder können anders aussehen.</p>"""
    title = "Schilder auf Deutsch verstehen: 10 Schilder mit Bildern"
    desc = "Ziehen, Außer Betrieb, Nur Barzahlung: 10 wichtige Schilder auf Deutsch mit Bildern, einfacher Erklärung und 8 Übersetzungen. Kostenlos üben (A1)."
    urls.append(
        page(
            "lesen/schilder", title, desc, body,
            [("Lesen", "lesen"), ("Schilder", "lesen/schilder")], "start",
            [learning_resource("lesen/schilder", title, desc, "A1", "Reading exercise"),
             {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "de", "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in sfaq]}],
        )
    )

# ---------------- reading texts ----------------
for st in D["reading"]:
    path = f"lesen/{st['id']}"
    parts = ""
    for it in st["items"]:
        parts += (
            f'<h2>{e(it["title"])}</h2><p class="muted">{e(it.get("type", ""))}{" · " + e(it["situation"]) if it.get("situation") else ""}</p>'
            f'<div class="box txt">{e(it["text"])}</div>{qa_html(it.get("questions") or [])}'
        )
    body = f"""<h1>{e(st["title"])}</h1>
<p><span class="tag">Niveau {e(st["level"])}</span><span class="tag">{len(st["items"])} Lesetexte</span><span class="tag">Mit Lösungen</span></p>
<p class="lead">{e(st.get("intro", ""))}</p>
<p><a class="btn" href="/#lesen/{e(st["id"])}">▶ In der App üben</a></p>
{parts}
<p class="muted">Alle Lesetexte sind eigene Übungstexte, keine offiziellen Prüfungsaufgaben. Namen, Adressen und Zahlen sind erfunden.</p>
{books_html(st["id"])}<p>{'<a href="/lesen/schilder/">Schilder verstehen (A0–A1)</a> · ' if st["id"] == "a1" else ""}{" · ".join(f'<a href="/lesen/{o["id"]}/">{e(o["title"])}</a>' for o in D["reading"] if o["id"] != st["id"])}</p>"""
    lv, th = st["level"], theme_of(st["title"])
    base = f"Lesetexte {lv} {th}" if th.startswith("im ") else f"Lesetexte {lv}: {th}"
    title = fit_title(
        f"{base} mit Lösungen",
        f"Lesetexte {lv}: {len(st['items'])} Texte mit Lösungen",
        base,
    )
    desc = (
        f"{len(st['items'])} Lesetexte Deutsch {lv} kostenlos mit Fragen und Lösungen: "
        + ", ".join(i["title"] for i in st["items"][:6])
        + "."
    )
    urls.append(
        page(
            path,
            title,
            desc,
            body,
            [("Lesen", "lesen"), (st["level"], path)],
            "start",
            learning_resource(
                path, title, seo_desc(desc), st["level"], "Reading exercise"
            ),
        )
    )

# ---------------- listening transcripts (beginner sets only) ----------------
for sid, st in D["listening"].items():
    path = f"hoeren/{sid}"
    parts = ""
    for it in st["items"]:
        segs = it.get("segments")
        txt = (
            "<br>".join("– " + e(s["text"]) for s in segs)
            if segs and len(segs) > 1
            else e(segs[0]["text"] if segs else it.get("text", ""))
        )
        parts += (
            f"""<h2>{e(it.get('title') or it.get('type', 'Hörtext'))}</h2>{f'<p class=muted>{e(it["situation"])}</p>' if it.get('situation') else ''}"""
            f"<details><summary>Text zum Mitlesen</summary><p>{txt}</p></details>{qa_html(it.get('questions') or [])}"
        )
    body = f"""<h1>{e(st["title"])}</h1>
<p><span class="tag">Niveau {e(st["level"])}</span><span class="tag">{len(st["items"])} Hörtexte</span><span class="tag">Mit Text und Lösungen</span></p>
<p class="lead">{e(st.get("intro", "Kurze Hörtexte aus dem Alltag mit Fragen, Text zum Mitlesen und Lösungen."))}</p>
<p><a class="btn" href="/#hoeren/{e(sid)}">▶ Hörtexte in der App anhören</a></p>
{parts}{'<p>Dazu passt: <a href="/hoeren/telefonnotiz/">Telefonnotiz-Trainer – einen Anruf hören und eine Notiz mit vier Feldern schreiben</a>.</p>' if sid == "beruf" else ""}
<p class="muted">Alle Hörtexte sind eigene Übungstexte, keine offiziellen Prüfungsaufgaben.</p>"""
    lv, th = st["level"], theme_of(st["title"])
    base = f"Hörverstehen {lv} {th}" if th.startswith("im ") else f"Hörverstehen {lv}: {th}"
    title = fit_title(
        f"{base} mit Lösungen",
        f"Hörverstehen {lv}: {len(st['items'])} Hörtexte mit Lösungen",
        base,
    )
    desc = f"{len(st['items'])} Hörtexte Deutsch {lv} zum kostenlosen Üben: {th} – mit Fragen, Text zum Mitlesen und Lösungen."
    if len(desc) < 120:  # SEO 2026-12-11
        desc += " Ohne Anmeldung, auch auf dem Handy."
    urls.append(
        page(
            path,
            title,
            desc,
            body,
            [("Hören", "hoeren"), (st["level"], path)],
            "start",
            learning_resource(
                path, title, seo_desc(desc), st["level"], "Listening exercise"
            ),
        )
    )

# ---------------- exam facts (pruefung-fakten.js: window.DMFakten = {STAND, ids, data, sources}) ----------------
FK = D.get("fakten")
F = []
if FK:
    SRC, STAND = FK["sources"], FK["stand"]

    def src_line(keys, stand=None):  # stand: per-block date when only that block was re-checked
        links = " · ".join(f'<a href="{e(SRC[k][1])}" rel="noopener nofollow">{e(SRC[k][0])}</a>' for k in (keys or []) if k in SRC)
        return f'<p class="small">Quelle: {links} · Stand: {e(stand or STAND)}</p>' if links else f'<p class="small">Stand: {e(stand or STAND)}</p>'

    def de_iso(d):  # "25.11.2026" -> "2026-11-25"
        dd, mm, yy = d.split(".")
        return f"{yy}-{mm}-{dd}"

    def newest(*fids):  # newest check date of the given exams (STAND or a later per-block/per-exam "stand")
        ds = [STAND]
        for f in fids:
            x0 = FK["data"].get(f) or {}
            ds += [x0.get("stand")] + [b.get("stand") for b in x0.get("blocks") or []]
        return max((d for d in ds if d), key=lambda d: tuple(reversed(d.split("."))))

    # Short facts + FAQ per exam. Every sentence is taken from pruefung-fakten.js (no extra facts);
    # questions whose answer is missing there ("Bitte beim Prüfungszentrum fragen") are left out.
    KURZ = {
        "dtz": [
            "Der DTZ ist der Abschlusstest für Deutsch im Integrationskurs und zeigt das Niveau A2 oder B1.",
            "Er hat vier Teile: Hören (ca. 25 Min.), Lesen (45 Min.), Schreiben (30 Min.) und Sprechen (ca. 16 Min.).",
            "Das Gesamtergebnis B1 braucht B1 im Sprechen und B1 in einem schriftlichen Teil; im anderen Teil mindestens A2.",
            "Mit Zulassung zum Integrationskurs zahlt das BAMF eine Teilnahme; die Prüfung macht seit Januar 2023 g.a.s.t.",
        ],
        "lid": [
            "Der Test „Leben in Deutschland“ ist der Abschlusstest im Orientierungskurs.",
            "Er hat 33 Fragen mit je vier Antworten (eine richtig) und dauert 60 Minuten.",
            "Im Orientierungskurs ist er mit mindestens 15 richtigen Antworten bestanden, der Einbürgerungstest mit mindestens 17.",
            "Der Einbürgerungstest kostet 25 Euro.",
        ],
        "telc-b1": [
            "telc Deutsch B1 ist eine allgemeine Deutschprüfung auf dem Niveau B1, die du ohne Kurs machen kannst.",
            "Es gibt 300 Punkte: 225 schriftlich und 75 mündlich.",
            "Bestanden hast du mit 60 % in der schriftlichen (135 von 225) und 60 % in der mündlichen Prüfung (45 von 75).",
            "Nicht bestandene Teile (schriftlich oder mündlich) kannst du innerhalb von 12 Monaten nach Ausstellung des Ergebnisbogens allein wiederholen.",
        ],
        "telc-b2": [
            "telc Deutsch B2 ist eine allgemeine Deutschprüfung auf dem Niveau B2, die du ohne Kurs machen kannst.",
            "Es gibt 300 Punkte: 225 schriftlich und 75 mündlich.",
            "Bestanden hast du mit 60 % in der schriftlichen (135 von 225) und 60 % in der mündlichen Prüfung (45 von 75).",
            "Du kannst die ganze Prüfung beliebig oft wiederholen; auf dem Zertifikat steht kein Ablaufdatum.",
        ],
        "dtb-b1": [
            "Der DTB B1 ist die Prüfung am Ende eines Berufssprachkurses B1 und prüft Deutsch am Arbeitsplatz.",
            "Es gibt 240 Punkte: je 60 für Lesen, Hören, Schreiben und Sprechen.",
            "Bestanden hast du mit mindestens 144 Punkten (60 Prozent). Dazu brauchst du in drei Teilen je mindestens 36 von 60 Punkten, im schwächsten Teil mindestens 24.",
            "Die Anmeldung läuft über den Träger deines Berufssprachkurses.",
        ],
        "dtb-b2": [
            "Der DTB B2 ist die Prüfung am Ende eines Berufssprachkurses B2 und prüft Deutsch am Arbeitsplatz.",
            "Es gibt 240 Punkte: je 60 für Lesen, Hören, Schreiben und Sprechen; die schriftliche Prüfung dauert 125 Minuten.",
            "Bestanden hast du mit mindestens 144 Punkten (60 %). Dazu brauchst du in drei Teilen je mindestens 36 von 60 Punkten, im schwächsten Teil mindestens 24.",
            "Die Anmeldung läuft über den Träger deines Berufssprachkurses.",
        ],
    }
    FAQ = {
        "dtz": [
            ("Aus welchen Teilen besteht der DTZ?", "Der DTZ hat vier Teile: Hören (ca. 25 Min., 20 Aufgaben), Lesen (45 Min., 25 Aufgaben), Schreiben (30 Min., ein Text) und Sprechen (ca. 16 Min., zu zweit)."),
            ("Wie viele Punkte braucht man im DTZ für B1?", "Für B1 brauchst du in Hören/Lesen 33–45 Punkte, im Schreiben 15–20 Punkte und im Sprechen 75–100 Punkte."),
            ("Wann hat man den DTZ mit B1 bestanden?", "Du brauchst B1 im Sprechen und B1 in einem schriftlichen Teil (Hören/Lesen oder Schreiben). Seit 1. November 2026 muss der dritte Teil mindestens A2 sein."),
            ("Was passiert, wenn man unter A2 bleibt?", "Unter A2 bekommst du kein Zertifikat, sondern nur einen Ergebnisbogen."),
            ("Was kostet der DTZ?", "Mit Zulassung zum Integrationskurs zahlt das BAMF eine Teilnahme, eine zweite nur in bestimmten Fällen. Den Preis für Selbstzahler nennt das Prüfungszentrum."),
            ("Wie oft kann man den DTZ wiederholen?", "Beliebig oft, aber immer komplett: schriftlich und mündlich. Alte Teilergebnisse zählen nicht."),
            ("Wie lange dauert es bis zum DTZ-Ergebnis?", "In der Regel schickt g.a.s.t. die Ergebnisse zweieinhalb Wochen nach der Prüfung an das BAMF. Danach prüft das BAMF die Ergebnisse. Frag bei der Prüfstelle nach, bei der du den DTZ gemacht hast."),
            ("Wie melde ich mich zum DTZ an?", "Im Integrationskurs meldet dich dein Kursträger an. Die Anmeldung läuft bis 21 Tage vor dem Termin; Prüfungen gibt es in der Regel alle zwei Wochen, meist an einem Freitag und einem Samstag."),
        ],
        "lid": [
            ("Wie viele Fragen hat der Test „Leben in Deutschland“?", "Der Test hat 33 Fragen mit je vier Antworten, von denen eine richtig ist. 30 Fragen gelten für ganz Deutschland, 3 betreffen dein Bundesland."),
            ("Wie lange dauert der Test „Leben in Deutschland“?", "Der Test dauert 60 Minuten."),
            ("Wie viele richtige Antworten braucht man für „Leben in Deutschland“?", "Im Orientierungskurs ist der Test mit mindestens 15 richtigen Antworten bestanden, der Einbürgerungstest mit mindestens 17."),
            ("Was kostet der Einbürgerungstest?", "Der Einbürgerungstest kostet 25 Euro. Mit Zulassung zum Integrationskurs zahlt das BAMF die einmalige Teilnahme am Abschlusstest."),
            ("Sind die Fragen öffentlich?", "Ja. Es gibt 300 Fragen für ganz Deutschland und 10 Fragen für jedes Bundesland."),
            ("Was braucht man am Prüfungstag?", "Du brauchst einen gültigen Ausweis mit Foto, der gut sichtbar auf deinem Tisch liegt."),
        ],
        "telc-b1": [
            ("Wie ist telc Deutsch B1 aufgebaut?", "Die Prüfung hat Leseverstehen und Sprachbausteine (90 Min.), Hörverstehen (ca. 30 Min.), Schriftlicher Ausdruck (30 Min.) und eine Mündliche Prüfung (ca. 15 Min., zu zweit)."),
            ("Wie viele Punkte braucht man für telc B1?", "Es gibt 300 Punkte. Du brauchst 60 % in der schriftlichen Prüfung (135 von 225 Punkten) und 60 % in der mündlichen Prüfung (45 von 75 Punkten)."),
            ("Kann man einzelne Teile von telc B1 wiederholen?", "Ja. Hast du nur den schriftlichen oder nur den mündlichen Teil nicht bestanden, kannst du ihn innerhalb von 12 Monaten nach Ausstellung des Ergebnisbogens allein wiederholen."),
            ("Wie oft kann man telc B1 wiederholen?", "Die ganze Prüfung kannst du beliebig oft wiederholen."),
            ("Braucht man für telc B1 einen Kurs?", "Nein, du kannst die Prüfung ohne Kurs machen und meldest dich bei einem telc Prüfungszentrum an."),
            ("Läuft das telc-Zertifikat ab?", "Auf dem Zertifikat steht kein Ablaufdatum. Ob ein älteres Zertifikat reicht, entscheidet aber die Stelle, die es verlangt."),
        ],
        "telc-b2": [
            ("Wie ist telc Deutsch B2 aufgebaut?", "Die Prüfung hat Leseverstehen und Sprachbausteine (90 Min.), Hörverstehen (ca. 20 Min.), Schriftlicher Ausdruck (30 Min.) und eine Mündliche Prüfung (ca. 15 Min.)."),
            ("Wie viele Punkte braucht man für telc B2?", "Es gibt 300 Punkte. Du brauchst 60 % in der schriftlichen Prüfung (135 von 225 Punkten) und 60 % in der mündlichen Prüfung (45 von 75 Punkten)."),
            ("Kann man einzelne Teile von telc B2 wiederholen?", "Ja. Hast du nur den schriftlichen oder nur den mündlichen Teil nicht bestanden, kannst du ihn innerhalb von 12 Monaten nach Ausstellung des Ergebnisbogens allein wiederholen."),
            ("Wie oft kann man telc B2 wiederholen?", "Die ganze Prüfung kannst du beliebig oft wiederholen."),
            ("Braucht man für telc B2 einen Kurs?", "Nein, du kannst die Prüfung ohne Kurs machen und meldest dich bei einem telc Prüfungszentrum an."),
            ("Wie wird das Sprechen bei telc B2 bewertet?", "Es gibt vier Kriterien: Ausdrucksfähigkeit, Aufgabenbewältigung, formale Richtigkeit sowie Aussprache und Intonation."),
            ("Läuft das telc-Zertifikat ab?", "Auf dem Zertifikat steht kein Ablaufdatum. Ob ein älteres Zertifikat reicht, entscheidet aber die Stelle, die es verlangt."),
        ],
        "dtb-b1": [
            ("Wie ist der DTB B1 aufgebaut?", "Der DTB B1 hat Lesen (40 Min.), Lesen und Schreiben (20 Min.), Hören (20 Min.), Hören und Schreiben (5 Min.), Sprachbausteine und Schreiben (10 Min.) und Sprechen (ca. 16 Min., zu zweit)."),
            ("Wie viele Punkte braucht man für den DTB B1?", "Es gibt 240 Punkte (je 60 für Lesen, Hören, Schreiben und Sprechen). Bestanden hast du mit mindestens 144 Punkten (60 Prozent). Dazu brauchst du in mindestens drei Teilen mindestens 36 von 60 Punkten und im schwächsten Teil mindestens 24."),
            ("Gibt es beim DTB B1 Mindestpunkte pro Teil?", "Ja. Du brauchst in mindestens drei der vier Teile mindestens 36 von 60 Punkten. Im Übungstest von telc und BAMF steht: „ein Ergebnis über 60 Prozent … (36 Punkte)“. Ob genau 36 reichen, ist dort nicht eindeutig. Frag im Zweifel deine Prüfungsstelle. Ein schwächerer Teil ist möglich, wenn er mindestens 24 Punkte (40 %) hat."),
            ("Wer kann den DTB B1 machen?", "Der DTB gehört zu den Berufssprachkursen des BAMF. Die Anmeldung läuft über den Träger deines Berufssprachkurses."),
            ("Kann man einzelne Teile des DTB B1 wiederholen?", "In der Regel nein: Du kannst den Test nur ganz wiederholen, nicht einzelne Teile."),
        ],
        "dtb-b2": [
            ("Wie ist der DTB B2 aufgebaut?", "Der DTB B2 hat Lesen (45 Min.), Lesen und Schreiben (20 Min.), Hören (20 Min.), Hören und Schreiben (5 Min.), Sprachbausteine und Schreiben (35 Min.) und Sprechen (ca. 16 Min., zu zweit)."),
            ("Wie lange dauert die schriftliche Prüfung beim DTB B2?", "Die schriftliche Prüfung dauert 125 Minuten. Du kannst nicht nur einen Teil machen."),
            ("Wie viele Punkte braucht man für den DTB B2?", "Es gibt 240 Punkte (je 60 pro Fertigkeit). Bestanden hast du mit mindestens 144 Punkten (60 %). Dazu brauchst du in mindestens drei Fertigkeiten mindestens 36 von 60 Punkten und in der schwächsten mindestens 24."),
            ("Gibt es beim DTB B2 Mindestpunkte pro Fertigkeit?", "Ja. In mindestens drei Fertigkeiten brauchst du mindestens 36 von 60 Punkten. Im Übungstest von telc und BAMF steht: „ein Ergebnis über 60 Prozent … (36 Punkte)“. Ob genau 36 reichen, ist dort nicht eindeutig. Frag im Zweifel deine Prüfungsstelle. Eine schwächere Fertigkeit ist erlaubt, wenn sie mindestens 24 Punkte hat."),
            ("Was kostet der DTB B2?", "Im Berufssprachkurs übernimmt das BAMF die Kosten der Prüfung. Das gilt auch für eine Wiederholung."),
            ("Kann man einzelne Teile des DTB B2 wiederholen?", "In der Regel nein: Du kannst den Test nur ganz wiederholen, nicht einzelne Teile."),
        ],
    }
    EXAM_LEVEL = {"dtz": "A2-B1", "lid": "Orientierungskurs", "telc-b1": "B1", "telc-b2": "B2", "dtb-b1": "B1", "dtb-b2": "B2"}

    DIG = FK["digital"]  # "Der DTB wird digital": own page, the DTB B1/B2 pages only carry a short teaser
    PI_META = {  # /pruefungsinfo/<id>/ title + description (numbers only from pruefung-fakten.js, checked below)
        "dtz": ("DTZ: Punkte für B1, Dauer, Ablauf und Anmeldung",
                "DTZ (A2/B1): Hören, Lesen, Schreiben, Sprechen – wie viele Punkte du für B1 brauchst, Dauer, Anmeldung, Kosten."),
        "lid": ("Leben in Deutschland Test: 33 Fragen, Punkte, Kosten",
                "33 Fragen in 60 Minuten: bestanden ab 15 (Orientierungskurs) oder 17 richtigen Antworten (Einbürgerungstest)."),
        "telc-b1": ("telc B1: Aufbau, Punkte zum Bestehen, Anmeldung",
                    "telc Deutsch B1: 300 Punkte, bestanden mit 60 % schriftlich und 60 % mündlich. Teile, Dauer, Anmeldung."),
        "telc-b2": ("telc B2: Aufbau, Punkte zum Bestehen, Anmeldung",
                    "telc Deutsch B2: 300 Punkte, bestanden mit 60 % schriftlich und 60 % mündlich. Teile, Dauer, Anmeldung."),
        "dtb-b1": ("DTB B1: Aufbau, Punkte zum Bestehen, Anmeldung",
                   "Deutsch-Test für den Beruf B1: 240 Punkte, Regeln zum Bestehen, Teile, Dauer und Anmeldung über den Kursträger."),
        "dtb-b2": ("DTB B2: Aufbau, Punkte zum Bestehen, Anmeldung",
                   "Deutsch-Test für den Beruf B2: 240 Punkte, Regeln zum Bestehen, Teile, Dauer und Anmeldung über den Kursträger."),
    }
    DIG_PATH = f"pruefungsinfo/{DIG['id']}"
    digital_teaser = (
        f'<section class="box" aria-label="{e(DIG["title"])}"><h2>{e(DIG["title"])}</h2><p>{e(DIG["teaser"])} '
        f'<a href="/{DIG_PATH}/">Was ändert sich? Was üben?</a></p>{src_line(["bamfInfo0926", "telcDigital"], DIG["stand"])}</section>\n'
    )

    for fid in FK["ids"]:
        x = FK["data"][fid]
        F.append((fid, x))
        path = f"pruefungsinfo/{fid}"
        rows = "".join(
            f'<div class="box"><b>{e(r[0])}</b> · {e(r[1])}'
            + (f'<br><span class="muted">{e(r[2])}</span>' if len(r) > 2 and r[2] else "")
            + (f"<br>{e(r[3])}" if len(r) > 3 and r[3] else "")
            + "</div>"
            for r in x["parts"]
        )
        blocks = "".join(
            f'<h2>{e(b["h"])}</h2><ul class="list">{"".join(f"<li>{e(t)}</li>" for t in b["list"])}</ul>'
            + (f'<p class="muted">{e(b["note"])}</p>' if b.get("note") else "")
            + ('<p class="small">Allgemeine Information, keine Rechtsberatung.</p>' if b.get("legal") else "")
            + src_line(b.get("src"), b.get("stand"))
            for b in x["blocks"]
        )
        others = " · ".join(f'<a href="/pruefungsinfo/{o}/">{e(FK["data"][o]["short"])}</a>' for o in FK["ids"] if o != fid)
        used = []
        for k in list(x.get("partsSrc") or []) + [k for b in x["blocks"] for k in (b.get("src") or [])]:
            if k in SRC and k not in used:
                used.append(k)
        src_names = " · ".join(f'<a href="{e(SRC[k][1])}" rel="noopener nofollow">{e(SRC[k][0])}</a>' for k in used)
        kurz = KURZ.get(fid) or []
        kurz_html = (
            '<section class="box kurz" aria-label="Das Wichtigste in Kürze"><h2>Das Wichtigste in Kürze</h2><ul class="list">'
            + "".join(f"<li>{e(t)}</li>" for t in kurz)
            + f'</ul><p class="small">Stand: {e(newest(fid))} · Quelle: {src_names}</p></section>'
        ) if kurz else ""
        st = STATS["seiten"].get(fid)
        stat_html = ""
        faq = list(FAQ.get(fid) or [])
        if st:
            q = STATS["quellen"][st["quelle"]]
            stat_html = (
                '<section class="box" aria-label="Zahlen und Fakten"><h2>Zahlen: So viele bestehen</h2><ul class="list">'
                + "".join(f"<li>{e(t)}</li>" for t in st["fakten"])
                + f'</ul><p class="small">Quelle: <a href="{e(q["url"])}" rel="noopener nofollow">{e(q["name"])}</a>, {e(st["fundstelle"])}</p></section>'
            )
            if st.get("faq"):
                faq.append(tuple(st["faq"]))
        faq_html = (
            '<h2>Häufige Fragen</h2>'
            + "".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in faq)
            + f'<p class="small">Stand: {e(newest(fid))} · Quelle: {src_names}</p>'
        ) if faq else ""
        faq_ld = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq
            ],
        } if faq else None
        body = f"""<h1>{e(x["title"])}: Aufbau, Punkte, Anmeldung</h1>
<p><span class="tag">{e(x["tag"])}</span><span class="tag">Stand: {e(newest(fid))}</span></p>
<p class="lead">{e(x["lead"])}</p>
{kurz_html}
{stat_html}
<h2>Die Teile der Prüfung</h2>
{rows}
{src_line(x.get("partsSrc"))}
{digital_teaser if fid.startswith("dtb-") else ""}{blocks}
<p><a class="btn" href="/simulation/{e(x["sim"])}/">▶ Kostenlose Probeprüfung {e(x["short"])}</a> <a class="btn ghost" href="/#pruefungsinfo/{e(fid)}">In der App öffnen</a></p>
{f'<p><a href="/vorbereitung/{e(fid)}/">Aufbau und Strategien für jeden Teil: Vorbereitung {e(x["short"])}</a></p>' if fid in (D.get("prep") or ()) else ""}
{faq_html}
{'<p>Alle Fragen mit Antworten: <a href="/lid/fragen/">300 allgemeine Fragen und die Fragen für dein Bundesland</a></p>' if fid == "lid" else ""}{answer_html(fid)}{practice_html(fid, f"/{path}/")}<p class="muted">Alle Angaben ohne Gewähr. Unabhängiges Lernangebot, kein Angebot von g.a.s.t., telc oder BAMF. Keine Rechtsberatung.</p>
<p>Weitere Prüfungen: {others}</p>"""
        title = f"{x['short']}: Aufbau, Dauer, Punkte und Anmeldung"
        desc = f"{x['lead']} Teile, Dauer, Punkte, Bestehen, Anmeldung und Kosten – mit Quelle, Stand {newest(fid)}."
        if fid in PI_META:  # search-led title/description; every number must be in this exam's facts
            title, d0 = PI_META[fid]
            desc = f"{d0} Mit Quelle, Stand {newest(fid)}."
            fx = json.dumps(x, ensure_ascii=False)
            bad = [n for n in re.findall(r"\d+(?:[.,]\d+)?", title + " " + d0) if not re.search(r"(?<![\d.,])" + re.escape(n) + r"(?![\d,]|\.\d)", fx)]
            assert not bad, f"PI_META {fid}: number(s) {bad} not in pruefung-fakten.js"
            assert len(title) < 60 and len(desc) <= 155, (fid, len(title), len(desc))
        ld_list = [learning_resource(path, title, seo_desc(desc), EXAM_LEVEL.get(fid, ""), "Exam information")]
        if faq_ld:
            ld_list.append(faq_ld)
        for b in ld_list:  # G7: dateModified = newest fact check shown on the page ("Stand"), not the build day
            b["dateModified"] = de_iso(newest(fid))
        urls.append(page(path, title, desc, body, [("Prüfungsinfos", "pruefungsinfo"), (x["short"], path)], "pruefung", ld_list, stand=newest(fid)))
    dig_blocks = "".join(
        f'<h2>{e(b["h"])}</h2><ul class="list">{"".join(f"<li>{e(t)}</li>" for t in b["list"])}</ul>'
        + (f'<p><a class="btn" href="{e(b["cta"][1])}" target="_blank" rel="noopener noreferrer">{e(b["cta"][0])}</a></p><p class="small">{e(b["cta"][2])}</p>' if b.get("cta") else "")
        + (f'<p><a class="btn" href="/{e(b["own"][1])}/">{e(b["own"][0])}</a></p><p class="small">{e(b["own"][2])}</p>' if b.get("own") else "")
        + "".join(f'<p><a class="btn" href="/{e(m[1])}/">{e(m[0])}</a></p>' if os.path.isfile(os.path.join(R, m[1], "index.html")) else f'<p><a class="btn" href="/#{e(m[1])}">{e(m[0])}</a></p>' for m in b.get("more", []))
        + src_line(b.get("src"), DIG["stand"])
        for b in DIG["blocks"]
    )
    urls.append(page(
        DIG_PATH,
        "DTB digital ab 01.05.2027: Was ändert sich?",
        "Der Deutsch-Test für den Beruf (DTB) wird digital: Was ändert sich ab 01.05.2027, was sollte man üben? Mit Link zum kostenlosen Modelltest B2 von telc.",
        f"""<h1>{e(DIG["title"])}</h1>
<p><span class="tag">{e(DIG["tag"])}</span><span class="tag">Stand: {e(DIG["stand"])}</span></p>
<p class="lead">{e(DIG["lead"])}</p>
<section class="box kurz" aria-label="Das Wichtigste in Kürze"><h2>Das Wichtigste in Kürze</h2><ul class="list">{"".join(f"<li>{e(t)}</li>" for t in DIG["kurz"])}</ul></section>
{dig_blocks}
<h2>Häufige Fragen</h2>{"".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in DIG["faq"])}
<h2>Aufgaben üben</h2><p>Die Probeprüfungen hier sind eigene Übungen im Stil der Prüfung. Sie sehen anders aus als die Plattform von telc.</p>
<p><a class="btn ghost" href="/simulation/dtb-b1/">Probeprüfung DTB B1</a> <a class="btn ghost" href="/simulation/dtb-b2/">Probeprüfung DTB B2</a></p>
<p>Aufbau, Punkte und Anmeldung: <a href="/pruefungsinfo/dtb-b1/">DTB B1</a> · <a href="/pruefungsinfo/dtb-b2/">DTB B2</a></p>
<p>Strategien für jeden Teil: <a href="/vorbereitung/dtb-b1/">Vorbereitung DTB B1</a> · <a href="/vorbereitung/dtb-b2/">Vorbereitung DTB B2</a></p>
{answer_html("dtb-b1")}<p class="small">Von <a href="/ueber-mich/">Dennis Prudnikau</a>, DaZ-Lehrer und Prüfer</p>
<p><b>{e(DIG["official"])}</b></p>
{src_line(DIG["allSrc"], DIG["stand"])}
<p class="muted">Alle Angaben ohne Gewähr. Privates, unabhängiges Angebot, nicht von telc oder BAMF.</p>""",
        [("Prüfungsinfos", "pruefungsinfo"), (DIG["short"], DIG_PATH)], "pruefung",
        [
            {**learning_resource(DIG_PATH, "DTB digital ab 01.05.2027", DIG["lead"], "A2-C1", "Exam information"),
             "citation": [SRC[k][1] for k in DIG["allSrc"]], "dateModified": de_iso(DIG["stand"])},
            {"@context": "https://schema.org", "@type": "FAQPage", "dateModified": de_iso(DIG["stand"]),
             "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in DIG["faq"]]},
        ], stand=DIG["stand"]))
    # Comparison tables (GEO: tables + direct answer + sources). All cell texts come from pruefung-fakten.js (same sentences as KURZ/FAQ);
    # durations are built from the per-part times in FK["data"][id]["parts"].
    def times(fid):
        return "<br>".join(f"{e(r[0])}: {e(r[1])}" for r in FK["data"][fid]["parts"])

    def cmp_table(caption, ids, cells, keys):
        head = "".join(f'<th scope="col"><a href="/pruefungsinfo/{i}/">{e(FK["data"][i]["short"])}</a></th>' for i in ids)
        body_rows = ""
        for label, vals in cells:
            tds = "".join(f"<td>{v}</td>" for v in vals)
            body_rows += f'<tr><th scope="row">{e(label)}</th>{tds}</tr>'
        body_rows += '<tr><th scope="row">Dauer der Teile</th>' + "".join(f"<td>{times(i)}</td>" for i in ids) + "</tr>"
        links = " · ".join(f'<a href="{e(SRC[k][1])}" rel="noopener nofollow">{e(SRC[k][0])}</a>' for k in keys if k in SRC)
        return (
            f'<div style="overflow-x:auto"><table><caption>{e(caption)}</caption><thead><tr><th scope="col">Merkmal</th>{head}</tr></thead>'
            f"<tbody>{body_rows}</tbody></table></div>"
            f'<p class="small">Stand: {e(newest(*ids))} · Quellen: {links}</p>'
        )

    cmp_html, cmp_faq = "", []
    if all(i in FK["data"] for i in ("dtz", "telc-b1", "dtb-b1", "telc-b2", "dtb-b2")):
        t_b1 = cmp_table(
            "DTZ, telc B1 oder DTB B1 im Vergleich",
            ["dtz", "telc-b1", "dtb-b1"],
            [
                ("Zweck / für wen", ["Abschlusstest im Integrationskurs; mit Zulassung zahlt das BAMF eine Teilnahme", "Allgemeine Deutschprüfung, ohne Kurs möglich (Anmeldung beim telc Prüfungszentrum)", "Prüfung am Ende eines Berufssprachkurses B1; Anmeldung über den Kursträger"]),
                ("Niveau", ["A2 oder B1", "B1", "B1"]),
                ("Punkte", ["Ergebnis nach Teilen: Hören/Lesen (45), Schreiben (20), Sprechen (100)", "300 Punkte: 225 schriftlich, 75 mündlich", "240 Punkte: je 60 für Lesen, Hören, Schreiben, Sprechen"]),
                ("Bestehensregel", ["B1 im Sprechen und B1 in einem schriftlichen Teil; der dritte Teil mindestens A2 (seit 1. November 2026)", "60 % schriftlich (135 von 225) und 60 % mündlich (45 von 75)", "Mindestens 144 Punkte (60 %); in mindestens drei Teilen „über 60 Prozent“ (36 von 60 Punkten)"]),
                ("Wiederholung", ["Beliebig oft, immer komplett", "Ganze Prüfung beliebig oft; einzelner Teil innerhalb von 12 Monaten", "Bei Nichtbestehen einmal; in der Regel nur ganz"]),
                ("Ergebnis / Zertifikat", ["Unter A2 kein Zertifikat, nur Ergebnisbogen", "Zertifikat ohne Ablaufdatum", "Zertifikat für den Beruf; ob es reicht, entscheidet die Stelle"]),
            ],
            ["gastFaq", "gastBlick", "telcB1", "telcB1Ueb", "telcReg", "telcDtbB1", "bamfDtbDurch", "deufv15"],
        )
        t_b2 = cmp_table(
            "telc B2 oder DTB B2 im Vergleich",
            ["telc-b2", "dtb-b2"],
            [
                ("Zweck / für wen", ["Allgemeine Deutschprüfung, ohne Kurs möglich (Anmeldung beim telc Prüfungszentrum)", "Prüfung am Ende eines Berufssprachkurses B2; Anmeldung über den Kursträger"]),
                ("Niveau", ["B2", "B2"]),
                ("Punkte", ["300 Punkte: 225 schriftlich, 75 mündlich", "240 Punkte: je 60 für Lesen, Hören, Schreiben, Sprechen"]),
                ("Bestehensregel", ["60 % schriftlich (135 von 225) und 60 % mündlich (45 von 75)", "Mindestens 144 Punkte (60 %); in mindestens drei Fertigkeiten „über 60 Prozent“ (36 von 60 Punkten)"]),
                ("Wiederholung", ["Ganze Prüfung beliebig oft; einzelner Teil innerhalb von 12 Monaten", "Bei Nichtbestehen einmal; in der Regel nur ganz"]),
                ("Ergebnis / Zertifikat", ["Zertifikat ohne Ablaufdatum", "Zertifikat; ob es reicht, entscheidet die Stelle"]),
            ],
            ["telcB2", "telcReg", "telcDtbB2", "bamfDtbB2", "bamfDtbDurch", "deufv15"],
        )
        # G6: the same two questions + short answers feed the FAQPage block below (one source, no extra questions)
        cmp_faq = [
            ("DTZ, telc B1 oder DTB B1 – welche Prüfung passt zu mir?",
             "Im Integrationskurs machst du den DTZ, nach einem Berufssprachkurs den DTB. Ohne Kurs bleibt telc, das du bei einem Prüfungszentrum buchst."),
            ("telc B2 oder DTB B2 – welche Prüfung passt zu mir?",
             "telc B2 kannst du ohne Kurs machen. Den DTB B2 gibt es nur am Ende eines Berufssprachkurses."),
        ]
        cmp_html = (
            f'<h2>{e(cmp_faq[0][0])}</h2><p><b>Kurz gesagt:</b> {e(cmp_faq[0][1])}</p>'
            + t_b1
            + f'<h2>{e(cmp_faq[1][0])}</h2><p><b>Kurz gesagt:</b> {e(cmp_faq[1][1])}</p>'
            + t_b2
        )
    cards = "".join(f'<li><a href="/pruefungsinfo/{fid}/"><b>{e(x["title"])}</b><small>{e(x["lead"])}</small></a></li>' for fid, x in F)
    cards += f'<li><a href="/{DIG_PATH}/"><b>{e(DIG["title"])}</b><small>{e(DIG["teaser"])}</small></a></li>'
    urls.append(page("pruefungsinfo", "Deutschprüfungen: Aufbau, Punkte, Anmeldung",
                     "DTZ, telc B1/B2, DTB B1/B2 und Leben in Deutschland: Aufbau, Dauer, Punkte, Bestehen, Anmeldung und Kosten – mit Quelle und Stand.",
                     f'<h1>Deutschprüfungen im Überblick</h1><p class="lead">Aufbau, Dauer, Punkte, Bestehensregeln und Anmeldung für sechs Prüfungen. Jede Angabe hat eine Quelle und ein Datum (Stand: {e(newest(*FK["ids"]))}).</p><ul class="grid">{cards}</ul>{practice_html("hub", "/pruefungsinfo/")}{answer_html("pruefung", "Häufige Fragen kurz erklärt")}{cmp_html}<p><a class="btn" href="/simulation/">Zu den Probeprüfungen</a></p>',
                     [("Prüfungsinfos", "pruefungsinfo")], "pruefung",
                     ([{"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "de", "dateModified": de_iso(newest(*FK["ids"])),
                        "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in cmp_faq]}] if cmp_faq else [])
                     + [{"@context": "https://schema.org", "@type": "ItemList", "name": "Prüfungsinfos: Aufbau, Punkte, Anmeldung",
                         "numberOfItems": len(F) + 1, "itemListElement": [
                             {"@type": "ListItem", "position": i + 1, "name": n, "url": f"{SITE}/{u}/"}
                             for i, (n, u) in enumerate([(x["title"], f"pruefungsinfo/{fid}") for fid, x in F] + [(DIG["title"], DIG_PATH)])]}],
                     stand=newest(*FK["ids"])))

# ---------------- worksheets /material/ + /material/<niveau>/ (DM.materials, site-data.js) ----------------
MATS = D.get("materials") or []
MCATS = D.get("materialCats") or {}
LVS = ["A1", "A2", "B1", "B2", "C1"]
FMT_NAME = {"dtb": "DTB B2 – Deutsch-Test für den Beruf", "telc": "telc Deutsch B2"}
ORG = {"@type": "EducationalOrganization", "@id": SITE + "/#org", "name": "Deutsch mit Dennis", "url": SITE + "/"}
missing_pdf = []


def has_lv(s, lv):
    """same rule as hasLv in erste-schritte.js: 'B1' or a range 'A2–B1' that includes lv."""
    parts = [t.strip() for t in re.split(r"[–-]", str(s or ""))]
    if lv in parts:
        return True
    if len(parts) == 2 and all(p in LVS for p in parts) and lv in LVS:
        return LVS.index(parts[0]) < LVS.index(lv) < LVS.index(parts[1])
    return False


def pdf_ok(f):
    ok = os.path.exists(os.path.join(R, f.split("?")[0]))
    if not ok:
        missing_pdf.append(f)
    return ok


def mat_li(m):
    meta = f'{e(m["level"])} · {m["pages"]} {"Seite" if m["pages"] == 1 else "Seiten"} · PDF{" · mit Lösungen" if m.get("loes") else ""}'
    return (
        f'<li><a href="/{e(m["file"])}"><b>{e(m["title"])}</b><small>{meta}</small>'
        f'<span class="d">{e(m.get("desc", ""))}</span></a></li>'
    )


def mat_ld(items, name):
    """ItemList of LearningResource (worksheets as PDF)."""
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": name,
        "numberOfItems": len(items),
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": i + 1,
                "item": {
                    "@type": "LearningResource",
                    "name": m["title"],
                    "description": seo_desc(m.get("desc", "") or m["title"], 300),
                    "educationalLevel": m["level"],
                    "learningResourceType": "Worksheet",
                    "encodingFormat": "application/pdf",
                    "url": f'{SITE}/{m["file"]}',
                    "isAccessibleForFree": True,
                    "inLanguage": "de",
                    "provider": ORG,
                },
            }
            for i, m in enumerate(items)
        ],
    }


if MATS:
    MATS = [m for m in MATS if pdf_ok(m["file"])]
    lv_links = " · ".join(f'<a href="/material/{l.lower()}/">Arbeitsblätter {l}</a>' for l in LVS[:4])
    secs = ""
    for k, name in MCATS.items():
        its = [m for m in MATS if m.get("cat") == k]
        if not its:
            continue
        secs += f'<h2>{e(name)} <span class="muted">({len(its)})</span></h2>'
        for lv in LVS:
            sub = [m for m in its if m["level"].split("–")[0].strip() == lv]
            if sub:
                secs += f'<h3>{e(name)} · {lv}</h3><ul class="grid mats">{"".join(mat_li(m) for m in sub)}</ul>'
    body = f"""<h1>Arbeitsblätter Deutsch als PDF: kostenlos zum Ausdrucken</h1>
<p><span class="tag">{len(MATS)} PDFs</span><span class="tag">A1 bis B2</span><span class="tag">Mit Lösungen</span><span class="tag">Kostenlos</span></p>
<p class="lead">Alle Arbeitsblätter von Dennis an einem Ort: Grammatik, Wortschatz, Sprechen, Lesen und Hören, Prüfungstraining für DTZ, telc und DTB und ganze Unterrichtsstunden. Jedes Blatt hat Regeln, Beispiele, Übungen und Lösungen – für den Kurs oder zum Lernen zu Hause.</p>
<p><a class="btn" href="/#material">▶ Materialien in der App filtern</a></p>
<p>Nach Niveau: {lv_links}</p>
{secs}
<p class="muted">Alle Arbeitsblätter sind eigene Materialien, keine offiziellen Prüfungsaufgaben. Ausdrucken und Kopieren für den Unterricht ist erlaubt.</p>"""
    urls.append(
        page(
            "material",
            "Arbeitsblätter Deutsch PDF kostenlos: A1 bis B2",
            f"{len(MATS)} kostenlose Arbeitsblätter Deutsch als PDF von A1 bis B2: Grammatik, Wortschatz, Sprechen, Lesen, Hören und Prüfung (DTZ, telc, DTB) – mit Lösungen.",
            body,
            [("Arbeitsblätter", "material")],
            "start",
            mat_ld(MATS, "Arbeitsblätter Deutsch als PDF"),
        )
    )
    MAT_TOPICS = {  # for the meta description, topics taken from the worksheet titles in site-data.js
        "A1": "Alphabet, Zahlen, Uhrzeit, Familie, Berufe, Einkaufen und trennbare Verben",
        "A2": "Dativ und Akkusativ, Präpositionen, Perfekt, Kleidung und DTZ-Übungen",
        "B1": "DTZ, telc B1 und DTB B1 – Lesen, Hören, Schreiben, Sprechen und Nebensätze",
    }
    MAT_INTRO = {
        "A1": "Arbeitsblätter für Anfänger: das Alphabet, Zahlen, sich vorstellen, einkaufen und erste Grammatik wie Artikel und Verben. Für ganz neue Lernende gibt es Bildwörterbücher zu den ersten Schritten.",
        "A2": "Arbeitsblätter für den Alltag in Deutschland: Termine, Wohnung, Arzt, Briefe an Behörden und die Grammatik von Perfekt bis Nebensatz – passend zum Integrationskurs und zur DTZ-Vorbereitung.",
        "B1": "Arbeitsblätter für B1: Meinung sagen, Briefe schreiben, Hören und Lesen wie im DTZ, in telc Deutsch B1 und im DTB B1 – mit Strategien und Lösungen.",
        "B2": "Deutsch B2 Prüfungsvorbereitung kostenlos zum Ausdrucken: DTB B2 Übungen als PDF (Beschwerde, Telefonnotiz, Forumsbeitrag), telc B2 Übungen zu Leseverstehen, Sprachbausteinen, Hören und E-Mail, dazu Grammatik und Wortschatz für beide Prüfungen.",
    }
    for lv in LVS[:4]:
        its = [m for m in MATS if has_lv(m["level"], lv)]
        if not its:
            continue
        if lv == "B2":
            groups = [
                ("Für alle Prüfungen: Grammatik, Wortschatz, Sprechen", [m for m in its if not m.get("fmt")]),
                (FMT_NAME["dtb"], [m for m in its if m.get("fmt") == "dtb"]),
                (FMT_NAME["telc"] + " – allgemein", [m for m in its if m.get("fmt") == "telc"]),
            ]
        else:
            groups = [(MCATS.get(k, k), [m for m in its if m.get("cat") == k]) for k in MCATS]
        secs = "".join(
            f'<h2>{e(h)} <span class="muted">({len(g)})</span></h2><ul class="grid mats">{"".join(mat_li(m) for m in g)}</ul>'
            for h, g in groups
            if g
        )
        others = " · ".join(f'<a href="/material/{o.lower()}/">{o}</a>' for o in LVS[:4] if o != lv)
        path = f"material/{lv.lower()}"
        title = (
            "telc B2 und DTB B2 Übungen als PDF – kostenlos"
            if lv == "B2"
            else f"Arbeitsblätter Deutsch {lv} als PDF – kostenlos"
        )
        body = f"""<h1>{"Deutsch B2 Arbeitsblätter: DTB B2 und telc B2 Übungen als PDF" if lv == "B2" else f"Arbeitsblätter Deutsch {lv} als PDF"}</h1>
<p><span class="tag">Niveau {lv}</span><span class="tag">{len(its)} PDFs</span><span class="tag">Mit Lösungen</span><span class="tag">Kostenlos</span></p>
<p class="lead">{e(MAT_INTRO[lv])}</p>
<p><a class="btn" href="/#material/alle/{lv}">▶ In der App öffnen</a> <a class="btn ghost" href="/niveau/{lv.lower()}/">Alles für {lv}</a></p>
{secs}
<p>Andere Niveaus: {others} · <a href="/material/">Alle Arbeitsblätter</a></p>"""
        desc = (
            f"{len(its)} kostenlose PDFs für B2: telc B2 Sprachbausteine (Grammatik, Wortschatz), Lesen, Hören, B2-Wortliste und DTB B2 – mit Lösungen."
            if lv == "B2"
            else f"{len(its)} kostenlose Arbeitsblätter Deutsch {lv} als PDF: {MAT_TOPICS[lv]}. Zum Ausdrucken."
        )
        urls.append(
            page(
                path, title, desc, body,
                [("Arbeitsblätter", "material"), (f"Niveau {lv}", path)],
                "start",
                mat_ld(its, f"Arbeitsblätter Deutsch {lv} als PDF"),
            )
        )

# ---------------- level pages /niveau/<lv>/ (the app's level page, erste-schritte.js levelPage) ----------------
LEVELS = D.get("levels") or {}
LV_TITLE = {
    "A0": ("Deutsch A0 für Anfänger: die ersten Schritte", "Deutsch A0: die ersten Schritte – kostenlos für Anfänger"),
    "A1": ("Deutsch A1: Lektionen, Übungen und Arbeitsblätter", "Deutsch A1 Übungen mit Lösungen: Lektionen, PDFs"),
    "A2": ("Deutsch A2: Lektionen, Übungen und DTZ-Vorbereitung", "Deutsch A2 Übungen kostenlos: DTZ-Vorbereitung, PDFs"),
    "B1": ("Deutsch B1: Übungen und Prüfungsvorbereitung", "Deutsch B1 Übungen & Prüfung: telc B1, DTZ, DTB online"),
    "B2": ("Deutsch B2: Prüfungsvorbereitung telc B2 und DTB B2", "B2 Prüfung Übungen kostenlos: telc B2 und DTB B2"),
}
LV_INTRO = {
    "A0": "Du fängst ganz neu mit Deutsch an? Hier lernst du die ersten Wörter mit Bildern und Ton: begrüßen, das Alphabet, Zahlen, Farben und wichtige Sätze im Kurs. Danach geht es mit den ersten Lektionen auf Niveau A1 weiter – kostenlos und ohne Anmeldung.",
    "A1": "Alles für Deutsch A1 an einem Ort: Lektionen zu Alltagsthemen wie Vorstellen, Einkaufen und Termine, Wortkarten mit Bild und Ton, Sprechen und Schreiben mit Mustertexten und Arbeitsblätter zum Ausdrucken. Kostenlos und ohne Anmeldung.",
    "A2": "Deutsch A2 für den Alltag in Deutschland: Lektionen zu Wohnung, Arzt und Amt, Hören und Lesen mit Lösungen und Arbeitsblätter als PDF. Wer den Integrationskurs macht, findet hier auch die Vorbereitung auf den DTZ und den Test „Leben in Deutschland“.",
    "B1": "Deutsch B1: Gespräche führen, Meinung sagen, Briefe schreiben. Hier findest du Lektionen, Hören und Lesen, Arbeitsblätter und die Prüfungsvorbereitung für DTZ, telc Deutsch B1 und DTB B1 – mit Probeprüfungen, die du online oder auf Papier machst.",
    "B2": "Deutsch B2 Prüfungsvorbereitung kostenlos: Für den DTB B2 (Deutsch-Test für den Beruf) und für telc Deutsch B2 findest du hier Probeprüfungen mit Zeit, Aufbau und Strategien zu jedem Teil, B2-Wörter nach Prüfungsthemen und DTB B2 Übungen als PDF. Auch die telc B2 Übungen zu Lesen, Sprachbausteinen, Hören und E-Mail kannst du ausdrucken.",
}


def parse_level(h):
    """sections (h2) -> groups (h3) -> links of the rendered level page."""
    un = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s)).strip()
    secs = []
    tok = re.compile(
        r'<h2 id="lv-[\w-]+">(.*?)</h2>|<h3 class="es-lv-h3">(.*?)</h3>|<a class="es-(?:link|tcard)" href="([^"]*)"[^>]*>(.*?)</a>',
        re.S,
    )
    for m in tok.finditer(h):
        if m.group(1) is not None:
            secs.append({"h": re.sub(r"^\d+ · ", "", un(m.group(1))), "groups": [{"h": "", "items": []}]})
        elif m.group(2) is not None and secs:
            secs[-1]["groups"].append({"h": un(m.group(2)), "items": []})
        elif m.group(3) is not None and secs:
            inner = m.group(4)
            b = re.search(r"<b>(.*?)</b>", inner, re.S)
            s = re.search(r"<small>(.*?)</small>", inner, re.S)
            secs[-1]["groups"][-1]["items"].append(
                (html.unescape(m.group(3)), un(b.group(1)) if b else "", un(s.group(1)) if s else "")
            )
    for s in secs:
        s["groups"] = [g for g in s["groups"] if g["items"]]
    return [s for s in secs if s["groups"]]


def level_li(href, t, sub):
    to = static_href(href)
    if not is_external(to) and to.endswith(".pdf") and not pdf_ok(to.lstrip("/")):
        return ""
    return f'<li><a href="{e(to)}"{ext_attr(to)}><b>{e(t)}</b>{f"<small>{e(sub)}</small>" if sub else ""}</a></li>'


# pages that no other readable page linked to (25.11.2026)
EXTRA_LINKS = {
    "A0": [("/a1-woerter/", "A1-Wörter"), ("/lieder/alle/", "Deutsch mit Liedern")],
    "A1": [("/a1-woerter/", "A1-Wörter"), ("/antworten/deutsche-vokabeln-lernen-karteikarten/", "Vokabeln lernen mit Karteikarten"), ("/hoeren/a1/", "Hören A1"), ("/diktat/", "Diktat"), ("/verben/", "Unregelmäßige Verben"), ("/lieder/alle/", "Lieder A1–C1")],
    "A2": [("/dtz-woerter/", "DTZ-Wörter A2–B1"), ("/antworten/deutsche-vokabeln-lernen-karteikarten/", "Vokabeln lernen mit Karteikarten"), ("/hoeren/a2/", "Hören A2"), ("/diktat/", "Diktat"), ("/lieder/alle/", "Lieder A1–C1")],
    "B1": [("/b1-woerter/", "B1-Wörter"), ("/dtz-woerter/", "DTZ-Wörter A2–B1"), ("/diktat/", "Diktat"), ("/lieder/alle/", "Lieder A1–C1")],
    "B2": [("/b2-woerter/", "B2-Wörter"), ("/c1-woerter/", "C1-Wörter"), ("/telc-b2-sprechen/", "Sprechen telc B2"), ("/lieder/alle/", "Lieder A1–C1")],
}
for lv, h in LEVELS.items():
    secs = parse_level(h)
    if not secs:
        continue
    out = ""
    for s in secs:
        out += f"<h2>{e(s['h'])}</h2>"
        for g in s["groups"]:
            lis = "".join(level_li(*it) for it in g["items"])
            out += (f"<h3>{e(g['h'])}</h3>" if g["h"] else "") + f'<ul class="grid">{lis}</ul>'
    L = "A1" if lv == "A0" else lv
    tabs = " ".join(f'<a href="/niveau/{o.lower()}/"' + (' aria-current="page"' if o == lv else '') + f'>{o}</a>' for o in LEVELS)  # chips (.pager): 44 px tap targets
    h1, title = LV_TITLE.get(lv, (f"Deutsch {lv}", f"Deutsch {lv}"))
    body = f"""<h1>{e(h1)}</h1>
<p><span class="tag">Niveau {lv}</span><span class="tag">Kostenlos</span><span class="tag">Ohne Anmeldung</span></p>
<p class="lead">{e(LV_INTRO.get(lv, ""))}</p>
<p><a class="btn" href="/#niveau/{lv}">▶ In der App öffnen</a> <a class="btn ghost" href="/kurs/{lv.lower()}/">Kurs {lv} Schritt für Schritt</a></p>
<nav class="pager" aria-label="Niveau"><span style="align-self:center">Niveau:</span> {tabs}</nav>
{out}
<p>{" · ".join(f'<a href="{h}">{t}</a>' for h, t in EXTRA_LINKS.get(lv, []) if os.path.exists(os.path.join(R, h.strip("/"), "index.html")))}</p>
<p><a href="/material/{L.lower()}/">Alle Arbeitsblätter {L} (PDF)</a> · <a href="/kurs/{lv.lower()}/">Kurs {lv}</a> · <a href="/einstufungstest/">Welches Niveau habe ich?</a></p>"""
    desc = {
        "A0": "Deutsch für Anfänger ohne Vorkenntnisse: Bildkarten mit Ton, Alphabet, Zahlen, erste Lektionen und Spiele – kostenlos und ohne Anmeldung.",
        "B2": "Deutsch B2 Prüfungsvorbereitung kostenlos: Probeprüfungen DTB B2 und telc B2, Strategien, B2-Wörter, Hören, Lesen und DTB B2 Übungen als PDF.",
    }.get(lv, f"Alles für Deutsch {lv}: Lektionen, Wortschatz, Sprechen, Schreiben, Hören, Lesen, Arbeitsblätter als PDF und Prüfungsvorbereitung – kostenlos.")
    urls.append(page(f"niveau/{lv.lower()}", title, desc, body, [(f"Niveau {lv}", f"niveau/{lv.lower()}")]))

# ---------------- exam preparation /vorbereitung/<id>/ (sim/<id>.js prep, same content as prepPage in simulation.js) ----------------
PREP = D.get("prep") or {}
B2_SRC = "Quelle für Aufbau, Punkte und Bestehen: offizielle Modelltests der telc gGmbH (telc Deutsch B2, Übungstest 1, 2019; Deutsch-Test für den Beruf B2, Übungstest 1, 2020). Stand: 13.11.2026."
# FAQ: only facts from tools/pdf/b2-formate-offiziell.md (checked against the official model tests)
B2_DIFF = (
    "telc Deutsch B2 ist eine allgemeine Sprachprüfung mit Themen aus Alltag, Medien und Gesellschaft: 300 Punkte, "
    "schriftlich 140 Minuten, mündlich ca. 15 Minuten mit 20 Minuten Vorbereitung. Der DTB B2 (Deutsch-Test für den Beruf) "
    "spielt im Arbeitsleben: Kunden-E-Mails, Telefonnotizen, Besprechungen und Gespräche im Team. Er hat 240 Punkte, je 60 für "
    "Lesen, Hören, Schreiben und Sprechen, schriftlich 125 Minuten und mündlich ca. 16 Minuten ohne Vorbereitungszeit."
)
FAQ = {
    "telc-b2": [
        ("Was ist der Unterschied zwischen telc Deutsch B2 und DTB B2?", B2_DIFF),
        ("Wie oft hört man die Texte in telc Deutsch B2?", "Alle drei Teile des Hörverstehens hört man nur einmal. Vor Teil 1 gibt es 30 Sekunden und vor Teil 2 60 Sekunden Zeit, um die Aufgaben zu lesen."),
        ("Wie viele Punkte braucht man, um telc Deutsch B2 zu bestehen?", "Es gibt 300 Punkte: 225 in der schriftlichen und 75 in der mündlichen Prüfung. Man muss beide Teile mit mindestens 60 Prozent bestehen, also mindestens 135 Punkte schriftlich und 45 Punkte mündlich."),
        ("Wie lange dauert die Prüfung telc Deutsch B2?", "Die schriftliche Prüfung dauert 140 Minuten: 90 Minuten Leseverstehen und Sprachbausteine, ca. 20 Minuten Hörverstehen und 30 Minuten Schriftlicher Ausdruck. Die mündliche Prüfung dauert ca. 15 Minuten zu zweit, davor gibt es 20 Minuten Vorbereitung."),
    ],
    "dtb-b2": [
        ("Was ist der Unterschied zwischen DTB B2 und telc Deutsch B2?", B2_DIFF),
        ("Wie oft hört man die Texte im DTB B2?", "Alle Hörtexte hört man nur einmal – auch im Teil „Hören und Schreiben“, in dem man eine Telefonnotiz schreibt."),
        ("Wie viele Punkte braucht man, um den DTB B2 zu bestehen?", "Es gibt 240 Punkte, je 60 für Lesen, Hören, Schreiben und Sprechen. Man braucht insgesamt mindestens 60 Prozent (144 Punkte) und in mindestens drei der vier Fertigkeiten mindestens 36 von 60 Punkten. Im Übungstest von telc und BAMF steht: „ein Ergebnis über 60 Prozent … (36 Punkte)“. Ob genau 36 reichen, ist dort nicht eindeutig. Frag im Zweifel deine Prüfungsstelle. Eine Fertigkeit darf zwischen 40 und 60 Prozent liegen."),
        ("Gibt es im DTB B2 eine Vorbereitungszeit für die mündliche Prüfung?", "Nein. Die mündliche Prüfung ist eine Paarprüfung von ca. 16 Minuten ohne Vorbereitungszeit. Sie hat drei Teile: über ein Thema sprechen, ein Gespräch mit Kolleginnen und Kollegen und gemeinsam eine Lösung für ein Problem am Arbeitsplatz finden."),
    ],
}
PREP_TITLE = {
    "telc-b1": "telc B1 Vorbereitung: Aufbau, Zeiten, Strategien",
    "telc-b2": "telc B2 Vorbereitung: Aufbau, Zeiten, Strategien",
    "dtb-b1": "DTB B1 Vorbereitung: Aufbau, Zeiten, Strategien",
    "dtb-b2": "DTB B2 Vorbereitung: Aufbau, Zeiten, Strategien",
}


def part_line(p):
    if p["kind"] == "write":
        return f'{p["title"]}: Text schreiben' + (f' ({"mindestens" if p["minStrict"] else "Richtwert ca."} {p["minWords"]} Wörter)' if p["minWords"] else "")
    if p["kind"] == "speak":
        return f'{p["title"]} (ca. {p["minutes"]} Min.)'
    return f'{p["title"]}: {p["items"]} Aufgabe{"" if p["items"] == 1 else "n"}'


for pid, x in PREP.items():
    P = x["prep"]
    short = x.get("short") or x["title"]
    path = f"vorbereitung/{pid}"
    facts = "".join(f"<tr><th scope=\"row\">{e(k)}</th><td>{e(v)}</td></tr>" for k, v in P.get("facts", []))
    aufbau = "".join(
        f'''<tr><th scope="row">{e(s["title"])}</th><td>{s["minutes"]} Min.{f' + {s["prepMinutes"]} Min. Vorbereitung' if s["prepMinutes"] else ""}</td>'''
        f'<td>{"<br>".join(e(t) for p in s["parts"] for t in (part_line(p), p["also"]) if t)}</td></tr>'
        for s in x["sections"]
    )
    parts, skill = "", None
    if P.get("digital"):  # DTB only: no marking / paper notes in the digital exam
        g = P["digital"]
        parts += (
            f'<div class="box"><h3>{e(g["h"])}</h3><p>{e(g["p"])}</p>'
            f'<p><a href="/pruefungsinfo/dtb-digital/">Der DTB wird digital: Was ändert sich? Was üben?</a></p><p class="small">Stand dieses Hinweises: {e(g["stand"])}</p></div>'
        )
    for i, q in enumerate(P.get("parts", [])):
        if q.get("skill") and q["skill"] != skill:
            skill = q["skill"]
            parts += f"<h3>{e(skill)}</h3>"
        parts += (
            f'''<details><summary>{i + 1}. {e(q["name"])}{f' · {e(q["time"])}' if q.get("time") else ""}</summary>'''
            f'<p>{e(q.get("what", ""))}</p><p><b>So gehst du vor</b></p><ol>{"".join(f"<li>{e(t)}</li>" for t in q.get("steps", []))}</ol>'
            f'<p><b>Achtung, Falle!</b></p><ul>{"".join(f"<li>{e(t)}</li>" for t in q.get("traps", []))}</ul>'
            + (f'<p class="box"><b>Tipp:</b> {e(q["tip"])}</p>' if q.get("tip") else "")
            + "</details>"
        )
    rede = "".join(
        f'<div class="box"><b>{e(g["h"])}</b><ul class="list">{"".join(f"<li>{e(r)}</li>" for r in g["list"])}</ul></div>'
        for g in P.get("redemittel", [])
    )
    fehler = "".join(
        f'<div class="box"><p class="bad">✗ {e(f)}</p><p class="good">✓ {e(r)}</p><p class="muted">{e(w)}</p></div>'
        for f, r, w in P.get("fehler", [])
    )
    plan = "".join(
        f'<h3>{e(w["w"])}</h3><ul class="list">{"".join(f"<li>{e(t)}</li>" for t in w["tasks"])}</ul>'
        for w in P.get("plan", [])
    )
    faq = FAQ.get(pid, [])
    faq_html = (
        "<h2>Häufige Fragen</h2>"
        + "".join(f"<h3>{e(q)}</h3><p>{e(a)}</p>" for q, a in faq)
        + f'<p class="small">{e(B2_SRC)}</p>'
        if faq
        else ""
    )
    others = " · ".join(f'<a href="/vorbereitung/{o}/">{e(PREP[o].get("short") or o)}</a>' for o in PREP if o != pid)
    lv = x.get("level", "")
    extra30 = (
        f' <a class="btn ghost" href="/b2-30-tage/#{"telc" if pid.startswith("telc") else "dtb"}">B2 in 30 Tagen</a>'
        if pid.endswith("b2")
        else ""
    )
    body = f"""<h1>Gezielte Vorbereitung: {e(x["title"])}</h1>
<p><span class="tag">Niveau {e(lv)}</span><span class="tag">Aufbau und Zeiten</span><span class="tag">Strategien</span><span class="tag">Kostenlos</span></p>
<p class="lead">{e(P.get("lead", ""))}</p>
<p><a class="btn" href="/#vorbereitung/{pid}">▶ Mit Mini-Übungen in der App öffnen</a> <a class="btn ghost" href="/simulation/{pid}/">Probeprüfung {e(short)}</a>{extra30}</p>
<h2>Das Wichtigste in Kürze</h2><table>{facts}</table>
<h2>Aufbau der Prüfung</h2><table><thead><tr><th>Teil</th><th>Zeit</th><th>Aufgaben</th></tr></thead><tbody>{aufbau}</tbody></table>
<h2>Jeder Prüfungsteil: Strategie und Fallen</h2>{parts}
<h2>Redemittel</h2>{rede}
<h2>Typische Fehler – und wie es richtig ist</h2>{fehler}
<h2>Lernplan: 4 Wochen</h2>{plan}
{faq_html}
<p><a class="btn" href="/simulation/{pid}/">⏱ Probeprüfung {e(short)} mit Uhr</a> <a class="btn ghost" href="/pruefungsinfo/{pid}/">Prüfungsinfos: Anmeldung und Kosten</a></p>
{practice_html(pid, f"/{path}/")}<p class="muted">Eigene Übungsaufgaben und Tipps – kein offizielles Material von telc. Unabhängiges Lernangebot.</p>
<p>Weitere Vorbereitung: {others}{f' · <a href="/niveau/{lv.lower()}/">Alles für {e(lv)}</a>' if lv in ("B1", "B2") else ""}</p>"""
    desc = f"{x['title']}: Aufbau, Zeiten und Punkte, Strategien und Fallen für jeden Teil, Redemittel, typische Fehler und 4-Wochen-Lernplan – kostenlos."
    if len(desc) > 154:
        desc = f"{x['title']}: Aufbau, Zeiten, Punkte, Strategien für jeden Teil, Redemittel und 4-Wochen-Lernplan. Kostenlos."
    ld = [learning_resource(path, PREP_TITLE.get(pid, x["title"]), seo_desc(desc), lv, "Exam preparation")]
    if faq:
        ld.append(
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                    for q, a in faq
                ],
            }
        )
    urls.append(
        page(
            path, PREP_TITLE.get(pid, f"{short} Vorbereitung"), desc, body,
            [("Vorbereitung", "vorbereitung"), (short, path)],
            "pruefung", ld,
        )
    )

# ---------------- B2 speaking tasks /ueben/sprechen/b2/ (DM.extraScenes.B2 + practiceScenes.B2) ----------------
SP = D.get("speakB2") or {}
SCENES = (SP.get("practice") or []) + (SP.get("extra") or [])
if SCENES:
    def grp(t):
        m = re.match(r"(telc B2|DTB B2) · Teil (\w+)", t)
        return f"{m.group(1)} · Teil {m.group(2)[0]}" if m else "Beruf und Alltag"

    order = []
    for s in SCENES:
        g = grp(s["title"])
        if g not in order:
            order.append(g)
    GNAME = {
        "telc B2 · Teil 1": "telc Deutsch B2 mündlich, Teil 1: Über Erfahrungen sprechen",
        "telc B2 · Teil 2": "telc Deutsch B2 mündlich, Teil 2: Diskussion",
        "telc B2 · Teil 3": "telc Deutsch B2 mündlich, Teil 3: Gemeinsam etwas planen",
        "DTB B2 · Teil 1": "DTB B2 Sprechen, Teil 1: Über ein Thema sprechen (1A–1C)",
        "DTB B2 · Teil 2": "DTB B2 Sprechen, Teil 2: Mit Kolleginnen und Kollegen sprechen",
        "DTB B2 · Teil 3": "DTB B2 Sprechen, Teil 3: Lösungswege diskutieren",
        "Beruf und Alltag": "Sprechen im Beruf und im Alltag",
    }
    TEIL_PREFIX_RE = r"^(telc B2|DTB B2) · Teil \w+: "  # outside the f-string (Python 3.9: no backslash in f-string expressions)
    toc, out = [], ""
    for gi, g in enumerate(sorted(order, key=lambda g: (g == "Beruf und Alltag", g))):
        toc.append(f'<li><a href="#g{gi}">{e(GNAME.get(g, g))}</a></li>')
        out += f'<h2 id="g{gi}">{e(GNAME.get(g, g))}</h2>'
        for s in [s for s in SCENES if grp(s["title"]) == g]:
            out += (
                f'''<div class="box"><h3>{e(re.sub(TEIL_PREFIX_RE, "", s["title"]))}</h3><p>{e(s["task"])}</p>'''
                + (f'<p><b>Denk an:</b></p><ul class="list">{"".join(f"<li>{e(t)}</li>" for t in s.get("prompts", []))}</ul>' if s.get("prompts") else "")
                + (f'<p><b>Satzanfänge:</b> {" · ".join(e(t) for t in s.get("starters", []))}</p>' if s.get("starters") else "")
                + f'<details><summary>Musterantwort zeigen</summary><p class="txt">{e(s.get("model", ""))}</p></details>'
                + (f'<p class="muted"><b>Rückfrage:</b> {e(s["reply"])}</p>' if s.get("reply") else "")
                + "</div>"
            )
    body = f"""<h1>Sprechen B2: Prüfungsaufgaben mit Musterantwort</h1>
<p><span class="tag">Niveau B2</span><span class="tag">{len(SCENES)} Aufgaben</span><span class="tag">telc B2 und DTB B2</span><span class="tag">Kostenlos</span></p>
<p class="lead">Beispiele für die mündliche Prüfung telc Deutsch B2 und das Sprechen im DTB B2: Zu jeder Aufgabe gibt es Leitfragen, Satzanfänge und eine Musterantwort. Lies die Aufgabe, sprich zuerst selbst laut und vergleiche dann mit dem Beispiel.</p>
<p><a class="btn" href="/#ueben/sprechen/B2">▶ In der App üben</a> <a class="btn ghost" href="/vorbereitung/telc-b2/">Strategien telc B2</a> <a class="btn ghost" href="/vorbereitung/dtb-b2/">Strategien DTB B2</a></p>
<ul class="list">{"".join(toc)}</ul>
{out}
<p class="muted">Alle Aufgaben sind eigene Übungen „im Stil der Prüfung“, keine offiziellen Prüfungsaufgaben. Die Musterantworten sind Beispiele – andere passende Antworten sind auch richtig.</p>
<p><a href="/niveau/b2/">Alles für B2</a> · <a href="/b2-woerter/">B2-Wörter nach Prüfungsthemen</a> · <a href="/material/b2/">B2-Arbeitsblätter (PDF)</a></p>"""
    urls.append(
        page(
            "ueben/sprechen/b2",
            "telc B2 mündliche Prüfung und DTB B2 Sprechen: Beispiele",
            f"{len(SCENES)} Sprechaufgaben B2 mit Musterantwort: Beispiele für die mündliche Prüfung telc Deutsch B2 (Teil 1–3) und DTB B2 Sprechen – kostenlos.",
            body,
            [("Üben", "ueben"), ("Sprechen B2", "ueben/sprechen/b2")],
            "start",
            learning_resource("ueben/sprechen/b2", "Sprechaufgaben B2 mit Musterantwort", f"{len(SCENES)} Sprechaufgaben für telc Deutsch B2 und DTB B2 mit Musterantwort.", "B2", "Speaking exercise"),
        )
    )
# ---------------- practice tools of 2026-12-17: readable twins of #diktat/tippfehler, #hoeren/telefonnotiz, #ueben/schreiben ----------------
import difflib

TOOLJS = r"""
const fs=require('fs'),vm=require('vm');
const c={console:{log(){},warn(){},error(){}}};c.window=c;c.DM={};vm.createContext(c);
const run=(f,x)=>vm.runInContext(fs.readFileSync(f,'utf8')+(x||''),c,{filename:f});
run('diktat-data.js');run('schreibtraining.js');
const src=fs.readFileSync('hoeren-extra.js','utf8');
const a=src.indexOf('const CALLS = ['),b=src.indexOf('const FIELDS');
const calls=vm.runInContext(src.slice(a+'const CALLS = '.length,b).trim().replace(/;$/,''),c);
const gaps=vm.runInContext('('+src.slice(src.indexOf('const GAPS = ')+'const GAPS = '.length,src.indexOf('// the text in pieces')).trim().replace(/;$/,'')+')',c);
process.stdout.write(JSON.stringify({tf:c.DM.tippfehler,sp:c.DM.schreibPlusData,calls:calls.map(x=>({id:x.id,lv:x.lv,src:x.src,kind:x.kind,sit:x.sit,for:x.for,model:x.model})),gaps:Object.keys(gaps).length}));
"""
TL = json.loads(subprocess.run(["node", "-e", TOOLJS], cwd=R, capture_output=True, text=True, encoding="utf-8", check=True).stdout)
OWN_NOTE = '<p class="muted">Alle Aufgaben sind eigene Übungen „im Stil der Prüfung“, keine offiziellen Aufgaben von telc, g.a.s.t. oder BAMF. Unabhängiges Lernangebot.</p>'


def word_fixes(wrong, right):
    """[(wrong word(s), right word(s))] of a typo mail, punctuation ignored (difflib on the words)."""
    strip = lambda s: [w.strip(".,;:!?") for w in s.split() if w.strip(".,;:!?")]
    a, b = strip(wrong), strip(right)
    out = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op != "equal":
            out.append((" ".join(a[i1:i2]), " ".join(b[j1:j2])))
    return out


# --- /diktat/tippfehler/ ---
TF = TL["tf"]
if TF:
    m0 = TF[0]
    fixes = word_fixes(m0["wrong"], m0["right"])
    nb1, nb2 = sum(1 for m in TF if m["lv"] == "B1"), sum(1 for m in TF if m["lv"] == "B2")
    body = f"""<h1>Finde die Tippfehler: Arbeits-Mails ohne Rechtschreibhilfe verbessern</h1>
<p><span class="tag">Niveau B1–B2</span><span class="tag">{len(TF)} E-Mails</span><span class="tag">Für den digitalen DTB</span><span class="tag">Kostenlos</span></p>
<p class="lead"><b>Kurz gesagt:</b> Du bekommst eine kurze Arbeits-E-Mail mit Fehlern und verbesserst sie direkt im Textfeld – ohne Rechtschreibhilfe, wie bei der Prüfung am Computer. Danach zeigt die Seite, welche Fehler du gefunden und welche du übersehen hast.</p>
<p><a class="btn" href="/#diktat/tippfehler">▶ Tippfehler finden (App)</a> <a class="btn ghost" href="/pruefungsinfo/dtb-digital/">Der DTB wird digital</a></p>
<h2>So funktioniert es</h2>
<ol class="list"><li>Lies die E-Mail im Textfeld. Es gibt keine automatische Rechtschreibhilfe.</li><li>Ändere jedes falsche Wort direkt im Text. Auf die Rechtschreibung, die Groß- und Kleinschreibung und die Wortstellung kommt es an. Satzzeichen zählen nicht.</li><li>Tippe auf „Prüfen“. Grün = gefunden, gelb = übersehen, rot = ein Wort, das vorher richtig war und jetzt falsch ist.</li><li>Mit den Knöpfen ä, ö, ü und ß schreibst du die Sonderzeichen auch am Handy.</li></ol>
<h2>Beispiel: Krankmeldung an die Chefin</h2>
<div class="box"><p class="bad">✗ {e(m0["wrong"]).replace(chr(10) + chr(10), "<br>").replace(chr(10), "<br>")}</p></div>
<p>Das sind die Korrekturen:</p>
<ul class="list">{"".join(f"<li><b>{e(a)}</b> → <b>{e(b)}</b></li>" for a, b in fixes)}</ul>
<div class="box"><p class="good">✓ {e(m0["right"]).replace(chr(10) + chr(10), "<br>").replace(chr(10), "<br>")}</p></div>
<h2>Welche Fehler kommen vor?</h2>
<ul class="list"><li>Buchstaben fehlen, sind doppelt oder vertauscht (geerhte → geehrte, Kolegin → Kollegin, mitteillen → mitteilen).</li><li>Nomen, Wochentage und Monate klein geschrieben (montag → Montag, august → August).</li><li>Höfliche Anrede klein geschrieben (ihnen → Ihnen, sie → Sie) – <a href="/grammatik/rechtschreibung/">Regel: groß oder klein</a>.</li><li>das oder dass (das → dass) – <a href="/antworten/das-oder-dass-regel/">die Regel mit Probe</a>.</li><li>ss oder ß (Grüssen → Grüßen).</li></ul>
<h2>Die {len(TF)} E-Mails</h2>
<ul class="list">{"".join(f"<li>{e(m['lv'])}: {e(m['title'])}</li>" for m in TF)}</ul>
<p>{nb1} E-Mails sind für B1, {nb2} für B2. Dein Fortschritt wird nur in deinem Browser gespeichert.</p>
<p>Mehr dazu: <a href="/diktat/">Diktat A1–B2</a> · <a href="/pruefungsinfo/dtb-digital/">DTB digital: Was ändert sich?</a> · <a href="/antworten/dtb-deutsch-test-fuer-den-beruf-ueben/">DTB B1/B2 üben</a> · <a href="/simulation/">Modelltests am Computer</a></p>
{OWN_NOTE}"""
    urls.append(
        page(
            "diktat/tippfehler",
            "Tippfehler finden: Arbeits-Mails verbessern (DTB digital)",
            f"Rechtschreibung am Computer üben: {len(TF)} Arbeits-Mails mit Tippfehlern ohne Rechtschreibhilfe verbessern, B1 und B2, kostenlos – für den digitalen DTB.",
            body,
            [("Diktat", "diktat"), ("Tippfehler finden", "diktat/tippfehler")],
            "diktat",
            learning_resource("diktat/tippfehler", "Finde die Tippfehler: Arbeits-Mails verbessern", f"{len(TF)} Arbeits-E-Mails mit Tippfehlern ohne Rechtschreibhilfe verbessern.", "B1-B2", "Exercise", "Rechtschreibung und Wortstellung in Arbeits-E-Mails"),
        )
    )

# --- /hoeren/telefonnotiz/ ---
CL = TL["calls"]
if CL:
    c0 = CL[0]
    mfields = [("wer", "Wer?", "Name und Firma"), ("tel", "Rückruf unter?", "Telefonnummer in Ziffern"), ("was", "Worum geht es?", "das Wichtigste in Stichpunkten"), ("bis", "Bis wann?", "was zu tun ist – und bis wann")]
    body = f"""<h1>Telefonnotiz schreiben: Anruf hören, vier Felder ausfüllen (DTB B1–B2)</h1>
<p><span class="tag">Niveau B1–B2 Beruf</span><span class="tag">{len(CL)} Anrufe</span><span class="tag">Mit Musternotiz</span><span class="tag">Kostenlos</span></p>
<p class="lead"><b>Kurz gesagt:</b> Du hörst einen Anruf oder eine Mailbox-Nachricht und schreibst eine kurze Notiz für die Kollegin oder den Kollegen. Dafür gibt es vier Felder: Wer? Rückruf unter? Worum geht es? Bis wann? Danach vergleichst du deine Notiz mit einer Musternotiz.</p>
<p><a class="btn" href="/#hoeren/telefonnotiz">▶ Telefonnotiz üben (App)</a> <a class="btn ghost" href="/antworten/dtb-b1-b2-ablauf/">Ablauf DTB B1 und B2</a></p>
<h2>Die vier Felder</h2>
<table><tr><th>Feld</th><th>Was schreibst du?</th></tr>{"".join(f"<tr><td><b>{e(t)}</b></td><td>{e(h)[:1].upper() + e(h)[1:]}</td></tr>" for _, t, h in mfields)}</table>
<h2>So übst du</h2>
<ol class="list"><li>Lies die Situation: Wer bist du, für wen schreibst du die Notiz?</li><li>Hör den Anruf. Du kannst ihn so oft hören, wie du willst – in der echten Prüfung ist das anders.</li><li>Schreib in jedes Feld nur das Wichtige: keine ganzen Sätze, die Telefonnummer in Ziffern.</li><li>Prüfe: Die Seite zeigt je Feld, ob die wichtige Information drinsteht, und danach die Musternotiz.</li></ol>
<h2>Beispiel: {e(c0["kind"])} im Hotel ({e(c0["lv"])})</h2>
<p class="muted">{e(c0["sit"])}</p>
<div class="box"><p><b>Musternotiz für {e(c0["for"])}</b></p><ul class="list"><li><b>Wer?</b> {e(c0["model"]["wer"])}</li><li><b>Rückruf unter?</b> {e(c0["model"]["tel"])}</li><li><b>Worum geht es?</b> {e(c0["model"]["was"])}</li><li><b>Bis wann?</b> {e(c0["model"]["bis"])}</li></ul></div>
<p>Den Anruf selbst hörst du in der App. Hier steht nur die Musternotiz.</p>
<h2>Die {len(CL)} Anrufe</h2>
<ul class="list">{"".join(f"<li>{e(c['lv'])} · {e(c['kind'])}: {e(c['for'])} (aus {e(c['src'])})</li>" for c in CL)}</ul>
<p>Die Anrufe stammen aus den eigenen Modelltests auf dieser Seite. Deine Notizen werden nicht gespeichert und nicht verschickt, nur dein Fortschritt (erledigt oder nicht) bleibt in deinem Browser.</p>
<p>Mehr dazu: <a href="/hoeren/beruf/">Hören im Beruf (DTB)</a> · <a href="/simulation/">DTB-Modelltests mit Uhr</a> · <a href="/antworten/dtb-deutsch-test-fuer-den-beruf-ueben/">DTB B1/B2 üben</a> · <a href="/pruefungsinfo/dtb-b1/">Prüfungsinfo DTB B1</a> · <a href="/pruefungsinfo/dtb-b2/">DTB B2</a></p>
{OWN_NOTE}"""
    urls.append(
        page(
            "hoeren/telefonnotiz",
            "Telefonnotiz schreiben: Anruf hören, Notiz (DTB B1, B2)",
            f"Telefonnotiz üben für den DTB B1 und B2: {len(CL)} Anrufe hören, Wer? Rückruf? Worum geht es? Bis wann? notieren und mit der Musternotiz vergleichen.",
            body,
            [("Hören", "hoeren"), ("Telefonnotiz", "hoeren/telefonnotiz")],
            "hoeren",
            learning_resource("hoeren/telefonnotiz", "Telefonnotiz-Trainer (DTB B1–B2)", f"{len(CL)} Anrufe hören und eine Telefonnotiz mit vier Feldern schreiben.", "B1-B2", "Listening exercise", "Eine Telefonnotiz nach einem Anruf schreiben"),
        )
    )

# --- /ueben/schreiben/ ---
SPD = TL["sp"]
if SPD:
    vb_rows = "".join(
        f'<tr><td class="bad">✗ {e(v["bad"])}</td><td class="good">✓ {e(v["good"])}</td><td>{e(v.get("hint", ""))}</td></tr>'
        for lv in ("A2", "B1") for v in SPD["VB"][lv][:4]
    )
    an = SPD["AN"]["A2"][0]
    n_vb = sum(len(v) for v in SPD["VB"].values())
    n_an = sum(len(v) for v in SPD["AN"].values())
    br = SPD["BR"]["B1"][0]
    n_br = len(SPD["BR"]["B1"])
    br_txt = re.sub(r"\{(\d)\}", lambda m: br["err"][int(m.group(1)) - 1]["bad"].replace("*", ""), br["text"])
    br_rows = "".join(f'<tr><td class="bad">✗ {e(v["bad"].replace("*", ""))}</td><td class="good">✓ {e(v["good"])}</td><td>{e(v["rule"])}</td></tr>' for v in br["err"])
    faq_vis, faq_ld = bb_faq([
        ("Wie übe ich, Fehler im eigenen Brief zu finden?", f"Bei „Korrigier den Brief“ liest du einen B1-Brief mit {len(br['err'])} typischen Fehlern und tippst die falschen Wörter an. Zu jedem Fehler siehst du die Lösung und die Regel. Die Übung ist kostenlos und ohne Anmeldung."),
        ("Welche Fehler soll ich im Brief zuerst prüfen?", "Prüfe zuerst alle Verben: Im Hauptsatz steht das Verb auf Platz 2, nach weil, dass, ob und wenn am Ende. Prüfe danach die Endungen nach mit und seit und die Präposition beim Verb, zum Beispiel warten auf."),
        ("Bewertet die Seite meine Nachricht automatisch?", "Nein. Bei „Antworte auf eine Nachricht“ vergleichst du deinen Text selbst mit einem Muster und einer Checkliste."),
    ])
    body = f"""<h1>Schreiben üben A2 und B1: Brief korrigieren, Sätze verbessern, Nachrichten beantworten</h1>
<p><span class="tag">Niveau A2–B1</span><span class="tag">{n_vb} Sätze</span><span class="tag">{n_an} Nachrichten</span><span class="tag">{n_br} Briefe mit Fehlern</span><span class="tag">Kostenlos</span></p>
<p class="lead"><b>Kurz gesagt:</b> Drei kurze Übungen für die Briefe im DTZ und im telc B1: Bei „Korrigier den Brief“ findest du typische Fehler in einem ganzen Brief. Bei „Verbessere den Satz“ schreibst du einen Satz mit typischem Fehler richtig. Bei „Antworte auf diese Nachricht“ findest du erst die Fragen der Person und schreibst dann die Antwort.</p>
<p><a class="btn" href="/#ueben/schreiben/A2/verbessern">▶ Verbessere den Satz A2</a> <a class="btn" href="/#ueben/schreiben/B1/verbessern">▶ B1</a> <a class="btn ghost" href="/#ueben/schreiben/A2/antworten">Antworte auf eine Nachricht</a> <a class="btn ghost" href="/#ueben/schreiben/B1/korrigieren">Korrigier den Brief (B1)</a></p>
<h2>Verbessere den Satz</h2>
<p>Du siehst einen falschen Satz und schreibst ihn neu. Meistens geht es um die Wortstellung: Das Verb steht im Hauptsatz auf Platz 2 und im Nebensatz (weil, wenn, dass) am Ende. Die Seite markiert die Wörter, die vom Muster abweichen. Ist dein Satz trotz anderer Wortstellung richtig, tippst du auf „Mein Satz ist auch richtig“. Satzzeichen zählen nicht.</p>
<table><tr><th>Falsch</th><th>Richtig</th><th>Tipp</th></tr>{vb_rows}</table>
<p>Die Regeln dazu: <a href="/grammatik/wortstellung/">Wortstellung</a> · <a href="/grammatik/a2-weil-denn/">weil und denn</a> · <a href="/grammatik/a2-dass-wenn/">dass und wenn</a> · <a href="/grammatik/b1-obwohl-trotzdem/">obwohl, trotzdem, deshalb</a></p>
<h2>Antworte auf diese Nachricht</h2>
<p>Du liest eine Nachricht wie in der Prüfung und tippst zuerst an, was die Person wissen will. Rot markiert die App, wonach die Person nicht fragt. Dann schreibst du die Antwort auf alle Punkte und vergleichst mit einem Muster. Deine Antwort wird nicht automatisch bewertet. Du prüfst selbst, ob jeder Punkt drinsteht.</p>
<div class="box"><p><b>Nachricht von {e(an["from"])}</b></p><p>{e(an["msg"])}</p><p><b>Das will die Person wissen:</b></p><ul class="list">{"".join(f"<li>{e(a)}</li>" for a in an["ask"])}</ul><p><b>Eine mögliche Antwort:</b></p><p>{e(an["model"]).replace(chr(10), "<br>")}</p></div>
<p class="muted">Andere Antworten sind auch richtig. Wichtig ist: Du gehst auf alle Punkte ein und schreibst Anrede und Gruß.</p>
<h2>Korrigier den Brief (B1)</h2>
<p>Am Ende der Prüfung liest du deinen Text noch einmal und suchst Fehler. Genau das übst du hier: Tippe in der App die falschen Wörter an. Findest du alle {len(br["err"])} Fehler?</p>
<div class="box"><p><b>{e(br["title"])} (mit {len(br["err"])} Fehlern)</b></p><p>{e(br_txt).replace(chr(10), "<br>")}</p></div>
<details><summary>Lösung mit Regeln zeigen</summary><table><tr><th>Falsch</th><th>Richtig</th><th>Regel</th></tr>{br_rows}</table></details>
<p><a class="btn" href="/#ueben/schreiben/B1/korrigieren">▶ Korrigier den Brief</a> <a class="btn ghost" href="/antworten/typische-fehler-brief-b1/">Typische Fehler im B1-Brief</a></p>
{faq_vis}
<p>Nachrichten in einer Geschichte lesen und selbst antworten: <a href="/lesen/buch/fe-a1a2/">Wer ist Frieda?</a> (A1–A2) · <a href="/lesen/buch/fe-b1/">Die ganze Insel liest mit</a> (B1). Jedes Kapitel endet mit einer Schreibaufgabe.</p>
<p>Mehr dazu: <a href="/ueben/schreiben/amtsdeutsch/">Amtsdeutsch und Klartext (B2–C1)</a> · <a href="/dtz-schreiben/">DTZ-Briefe schreiben (Muster)</a> · <a href="/antworten/dtz-schreiben-brief-muster/">Den Brief im DTZ schreiben</a> · <a href="/ueben/">Sprechen und Schreiben</a> · <a href="/diktat/">Diktat</a></p>
{OWN_NOTE}"""
    urls.append(
        page(
            "ueben/schreiben",
            "Schreiben üben A2 und B1: Brief korrigieren, mit Lösung",
            f"Schreiben für DTZ und telc B1 üben: Fehler im Brief finden, {n_vb} Sätze verbessern, {n_an} Nachrichten beantworten. Mit Lösungen und Regeln, kostenlos.",
            body,
            [("Üben", "ueben"), ("Schreiben A2 und B1", "ueben/schreiben")],
            "ueben",
            [learning_resource("ueben/schreiben", "Schreiben A2–B1: Brief korrigieren, Satz verbessern und Nachricht beantworten", f"{n_br} Briefe korrigieren, {n_vb} Sätze verbessern und {n_an} Nachrichten beantworten, mit Lösung oder Muster.", "A2-B1", "Exercise", "Typische Fehler im Brief finden, Wortstellung im Satz und eine Antwort auf eine Nachricht schreiben"), faq_ld],
        )
    )

# --- /ueben/schreiben/amtsdeutsch/ (amtsdeutsch.js) ---
AM = D["amt"]
if AM:
    n_am = len(AM)
    am_rows = "".join(f'<tr><td>{e(q["topic"])}</td><td>{e(q["amt"])}</td><td class="good">{e(q["klar"])}</td></tr>' for q in AM)
    seen_w = {}
    for q in AM:
        for w, m in q["words"]:
            seen_w.setdefault(w, m)
    am_words = "".join(f"<tr><td><b>{e(w)}</b></td><td>{e(m)}</td></tr>" for w, m in seen_w.items())
    am_why = "".join(f'<li><b>{e(q["topic"])}:</b> {e(q["why"])}</li>' for q in AM[:5])
    faq_vis, faq_ld = bb_faq([
        ("Was ist Amtsdeutsch?", "Amtsdeutsch oder Behördendeutsch ist die Sprache in vielen Briefen von Ämtern. Typisch sind lange Sätze, viele Nomen auf -ung, das Passiv und Fachwörter. Dieselbe Information kann man fast immer auch in klaren Sätzen sagen."),
        ("Wie verstehe ich einen Brief vom Amt besser?", "Suche zuerst drei Dinge: Was soll ich tun? Bis wann? Was passiert sonst? Mach dann aus den Nomen wieder Verben, zum Beispiel „bei verspätetem Erscheinen“ = „wenn Sie zu spät kommen“. Verstehst du den Brief trotzdem nicht, frag beim Amt oder in einer Beratungsstelle nach."),
        ("Muss ich selbst Amtsdeutsch schreiben?", "Nein. Für deine eigenen Briefe reichen klare und höfliche Sätze. Den formellen Stil mit Nomen und Passiv brauchst du aber oft auf B2 und C1, zum Beispiel für Berichte und Stellungnahmen."),
    ])
    body = f"""<h1>Amtsdeutsch in Klartext übersetzen: Übung mit {n_am} Beispielen</h1>
<p><span class="tag">Niveau B2–C1</span><span class="tag">{n_am} Beispiele</span><span class="tag">Mit Lösung</span><span class="tag">Kostenlos</span></p>
<p class="lead"><b>Kurz gesagt:</b> Briefe vom Amt sind oft schwer, weil sie viele Nomen, Passiv und Fachwörter haben. Hier siehst du {n_am} typische Sätze in Amtsdeutsch und daneben denselben Inhalt in klaren Sätzen. In der App schreibst du selbst: vom Amtsdeutsch in Klartext oder umgekehrt.</p>
<p><a class="btn" href="/#ueben/schreiben/B2/amtsdeutsch">▶ Selbst schreiben und vergleichen</a></p>
<h2>{n_am} Sätze: Amtsdeutsch und Klartext</h2>
<table><tr><th>Thema</th><th>Amtsdeutsch</th><th>Klartext</th></tr>{am_rows}</table>
<h2>Schwere Wörter aus Briefen vom Amt</h2>
<table><tr><th>Wort</th><th>Bedeutung</th></tr>{am_words}</table>
<h2>Was macht den Satz einfacher?</h2>
<ul class="list">{am_why}</ul>
<p>Die Grammatik dahinter: <a href="/spiele/b2-nominal/">Nominalstil üben</a> · <a href="/grammatik/">Grammatik nach Thema</a> · <a href="/c1-woerter/">C1-Wörter: Recht und Verwaltung</a></p>
{faq_vis}
<p>Mehr dazu: <a href="/ueben/schreiben/">Schreiben üben A2 und B1</a> · <a href="/beruf-b2/">Deutsch im Beruf B2</a> · <a href="/lesen/buch/c1/">Lesebuch C1</a></p>
<p class="muted">Alle Sätze sind erfunden. Sie sind eine Sprachübung und keine Rechtsauskunft. Andere Formulierungen können auch richtig sein. Privates, unabhängiges Angebot, keine Seite einer Behörde.</p>"""
    urls.append(page("ueben/schreiben/amtsdeutsch", "Amtsdeutsch in Klartext übersetzen: Übung B2–C1",
                     f"Behördendeutsch verstehen: {n_am} typische Sätze vom Amt in klaren Sätzen, schwere Wörter erklärt. Mit Schreibübung und Lösung, kostenlos.",
                     body, [("Üben", "ueben"), ("Schreiben", "ueben/schreiben"), ("Amtsdeutsch und Klartext", "ueben/schreiben/amtsdeutsch")], "ueben",
                     [learning_resource("ueben/schreiben/amtsdeutsch", "Amtsdeutsch und Klartext", f"{n_am} Sätze in Amtsdeutsch in klare Sätze umschreiben und umgekehrt, mit Beispiel und Prüffragen.", "B2-C1", "Exercise", "Behördensprache verstehen, Nominalstil und Verbalstil umformen"), faq_ld]))

if missing_pdf:
    print("WARNUNG – PDF fehlt, nicht verlinkt:", ", ".join(sorted(set(missing_pdf))))

# ---------------- short landing pages ----------------
urls.append(
    page(
        "einstufungstest",
        "Einstufungstest Deutsch kostenlos: A1 bis B2 in 5 Minuten",
        "Kostenloser Einstufungstest Deutsch: 16 Fragen von A1 bis B2, etwa 5 Minuten, ohne Anmeldung. Danach startest du direkt im passenden Kurs.",
        """<h1>Einstufungstest Deutsch: Welches Niveau habe ich?</h1>
""" + lang_row("einstufung") + """
<p><span class="tag">A1 bis B2</span><span class="tag">16 Fragen</span><span class="tag">ca. 5 Minuten</span><span class="tag">Kostenlos</span></p>
<p class="lead">Du weißt nicht, ob du A1, A2, B1 oder B2 bist? Der kurze Test zeigt dir dein ungefähres Niveau. Danach startest du direkt im passenden Kurs.</p>
<p><a class="btn" href="/#einstufung">▶ Test starten</a></p>
<h2>So funktioniert der Test</h2>
<ul class="list"><li>16 Fragen zu Grammatik, Wortschatz und Lesen – vier pro Niveau, von leicht zu schwer.</li><li>Der Test hört früher auf, wenn die Fragen zu schwer werden.</li><li>Am Ende siehst du dein ungefähres Niveau und den passenden Kurs.</li><li>Du brauchst kein Konto. Nichts wird übertragen.</li></ul>
<h2>Was bedeutet das Ergebnis?</h2>
<p>Der Test ist eine Orientierung und kein offizielles Zertifikat. Für einen Nachweis brauchst du eine Prüfung, zum Beispiel den <a href="/simulation/dtz/">Deutsch-Test für Zuwanderer (A2–B1)</a>, <a href="/simulation/telc-b1/">telc Deutsch B1</a> oder <a href="/simulation/telc-b2/">telc Deutsch B2</a>.</p>
<p>Du fängst ganz neu an? Dann starte ohne Test im <a href="/kurs/a0/">Kurs A0</a>.</p>""",
        [("Einstufungstest", "einstufungstest")],
    )
)
urls.append(
    page(
        "laute",
        "Deutsche Aussprache üben: Laute und Buchstaben",
        "Deutsche Aussprache für Anfänger: lange und kurze Vokale, ä ö ü, ei und ie, ch und sch, Wortakzent. Mit Audio, Hörquiz und Nachsprechen – kostenlos.",
        """<h1>Deutsche Aussprache: Laute und Buchstaben</h1>
<p><span class="tag">A0–A1</span><span class="tag">Mit Audio</span><span class="tag">Kostenlos</span></p>
<p class="lead">Hör zu, sprich nach und vergleiche: Hier übst du die Laute, die am Anfang schwer sind.</p>
<p><a class="btn" href="/#laute">▶ Aussprache üben</a></p>
<h2>Themen</h2>
<ul class="list"><li>Lange und kurze Vokale: Staat – Stadt, Miete – Mitte</li><li>Umlaute ä, ö, ü: schon – schön, Mutter – Mütter</li><li>ei, ie, eu, äu, au</li><li>ch und sch, sp und st am Wortanfang</li><li>r, die Endung -er und das h</li><li>z, s, ß, v, w und f</li><li>Wortakzent: einkaufen, besuchen</li><li>Satzmelodie: Aussage und Frage</li><li>Das Alphabet mit Beispielwörtern</li></ul>
<p>Zu jedem Thema gibt es ein Hörquiz („Welches Wort hörst du?“), danach „Hör und schreib das Wort“ (z. B. Staat – Stadt, Miete – Mitte) und Nachsprechen mit eigener Aufnahme. Die Aussprache wird nicht automatisch bewertet – du hörst dich selbst und vergleichst.</p>
<h2>Ganze Sätze nachsprechen</h2>
<p>Im <a href="/diktat/">Diktat A1–B2</a> kannst du nach jedem Satz auf „Nachsprechen“ tippen: Du hörst den Satz und sprichst ihn nach. Mit „Sprechen“ zeigt die Seite, was sie verstanden hat – ohne Note, denn die Erkennung irrt sich manchmal. Dabei kann dein Browser deine Stimme an seinen Anbieter senden. Mit „Aufnehmen“ bleibt deine Aufnahme auf deinem Gerät, und du vergleichst selbst.</p>
<p><a href="/kurs/a0/">Zum Kurs A0</a> · <a href="/diktat/">Diktat und Nachsprechen</a> · <a href="/antworten/das-oder-dass-regel/">das oder dass? Die Regel</a></p>""",
        [("Aussprache", "laute")],
        "ueben",
        learning_resource("laute", "Deutsche Aussprache üben: Laute und Buchstaben", "Lange und kurze Vokale, Umlaute, ei und ie, ch und sch, Wortakzent und Satzmelodie mit Audio, Hörquiz und Nachsprechen.", "A0-A1", "Exercise", "Deutsche Laute und Wortakzent"),
    )
)
urls.append(
    page(
        "fehlerheft",
        "Fehlerheft: Fehler wiederholen und Deutsch behalten",
        "Das Fehlerheft sammelt deine Fehler aus Lektionen, Grammatik, Spielen und Tests und fragt sie nach 1, 3, 7 und 21 Tagen wieder ab – kostenlos, ohne Konto.",
        """<h1>Mein Fehlerheft: Fehler gezielt wiederholen</h1>
<p class="lead">Alle falschen Antworten aus Lektionen, Grammatik, Erste Schritte, Tages-Challenge und Leben in Deutschland landen in deinem Fehlerheft. Du wiederholst sie in kleinen Runden, bis sie sitzen.</p>
<p><a class="btn" href="/#fehler">▶ Fehlerheft öffnen</a></p>
<h2>So funktioniert das Wiederholen</h2>
<ul class="list"><li>Ein neuer Fehler kommt sofort wieder dran.</li><li>Richtig beantwortet? Dann kommt er nach 1 Tag, 3 Tagen, 7 Tagen und 21 Tagen noch einmal.</li><li>Falsch beantwortet? Dann fängt er wieder von vorn an.</li><li>Nach fünf richtigen Antworten gilt er als gelernt.</li></ul>
<p>Das Fehlerheft liegt nur auf deinem Gerät. Mit „Lernstand sichern“ nimmst du es auf ein neues Handy mit.</p>""",
        [("Fehlerheft", "fehlerheft")],
    )
)

print(
    f"{len(urls)} Lernseiten geschrieben (Grammatik {len(G)}, Lektionen {len(LS)}, Kurse {len(K)}, Lesen {len(D['reading'])}, Hören {len(D['listening'])}, Prüfungsinfos {len(F)})"
)
