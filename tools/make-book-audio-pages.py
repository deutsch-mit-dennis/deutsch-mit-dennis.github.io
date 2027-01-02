#!/usr/bin/env python3
"""Audio pages for printed listening books (the QR codes in the book point here).

  /hoeren-dtz/      "DTZ Hören A2–B1 – Das Übungsbuch": 20 tracks, anchors #t1-01 … #t5-04 (printed in the book, never change them)
  /hoeren-dtb-b2/   "DTB B2 Hören – Das Übungsbuch": 25 tracks, anchors #t1-01 … #t5-05 (printed in the book, never change them)

The MP3 files are NOT in this repository (GitHub Pages allows 1 GB per site). They live in the repository
`buch-audio`, which GitHub Pages serves on the same domain: https://deutsch-mit-dennis.de/buch-audio/<book>/T1-01.mp3
The page is noindex and not linked in the menus: without the printed book the tracks are of little use.
Look: CSS of tools/make-seo-pages.py, header of tools/page_write.py.
The pages of the PDF packages (PACKS) are written into a checkout of `buch-audio` itself, next to their MP3 files:
/buch-audio/telefonieren-a2-b1/ (#h01 … #h17, #s01 … #s15) and /buch-audio/lehrer-hoeren-beruf/ (#h01 … #h12).
Run in the repo folder:  python3 tools/make-book-audio-pages.py [path of the buch-audio checkout]"""
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from page_write import HEADER, write_page  # noqa: E402

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://deutsch-mit-dennis.de"
e = html.escape
CSS = re.search(r'CSS = """(.*?)"""', open(os.path.join(R, "tools", "make-seo-pages.py"), encoding="utf-8").read(), re.S).group(1)
CSS += """
html{scroll-padding-top:12px}.tests{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:14px 0}
main .tests a{display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 4px;border:2px solid var(--blue);border-radius:12px;background:#fff;font-weight:800;text-decoration:none;text-align:center}
.track{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:12px 0}
.track h3{margin:0;font-size:1.08rem}.track p{margin:2px 0 8px}.track audio,.whole audio{display:block;width:100%;height:54px}
main .track a.dl{display:inline-flex;align-items:center;min-height:44px;padding:0;margin-top:4px}
/* QR code of part 1: keep the "whole test" button above the track in view */.track[id$="-01"]{scroll-margin-top:112px}.track:target{border:3px solid var(--blue);background:#f3f6ff}.track:target::before{content:"Dein Track aus dem Buch";display:inline-block;background:var(--sun);font-weight:800;border-radius:99px;padding:2px 12px;margin-bottom:8px;font-size:.9rem}
.whole{background:#e8edfa;border-radius:12px;padding:10px 14px;margin:12px 0}.whole button{font:inherit;font-weight:800;border:0;cursor:pointer;width:100%;justify-content:center;margin:0}.whole button{flex-direction:column;line-height:1.35}.whole button span{font-weight:400;font-size:.92rem}.whole p{margin:8px 0}
.err p{color:#a12a22;font-weight:700;margin:4px 0}.err .btn{font:inherit;font-weight:800;cursor:pointer;margin:4px 0}[hidden]{display:none!important}:focus-visible{outline:3px solid var(--blue);outline-offset:2px}"""

BOOKS = {
    "hoeren-dtz": {
        "title": "DTZ Hören A2–B1 – Das Übungsbuch",
        "h1": "Audios zum Buch „DTZ Hören A2–B1“",
        "folder": "dtz-hoeren",
        "tests": 5,
        "parts": ["1–4", "5–9", "10–17", "18–20"],
        "names": ["Hören Teil 1", "Hören Teil 2", "Hören Teil 3", "Hören Teil 4"],
        "short": "DTZ Hören A2–B1",
        "file": "DTZ-Hoeren",
        "check": "Teil 5 im Buch",
        "invented": "Alle Personen, Firmen, Orte und Radiosender sind erfunden.",
    },
    "hoeren-dtb-b2": {
        "title": "DTB B2 Hören – Das Übungsbuch",
        "h1": "Audios zum Buch „DTB B2 Hören“",
        "folder": "dtb-b2-hoeren",
        "tests": 5,
        "parts": ["22–27", "28–31", "32–35", "36–40", "41–45"],
        "names": ["Hören Teil 1", "Hören Teil 2", "Hören Teil 3", "Hören Teil 4", "Hören und Schreiben"],
        "short": "DTB B2 Hören",
        "file": "DTB-B2-Hoeren",
        "check": "den Lösungen im Buch",
        "invented": "Alle Personen, Firmen und Orte sind erfunden.",
    },
}

PACKS = {
    "telefonieren-a2-b1": {
        "title": "Telefonieren auf Deutsch A2–B1",
        "lead": "Die Nummer (zum Beispiel <b>H01</b>) steht im Heft neben dem QR-Code. <b>H</b> = Hören. <b>S</b> = Mitsprechen: In den Pausen sprichst du.",
        "label": "Dein Track aus dem Heft",
        "groups": [("hoeren", "Telefonate hören", "Hören", "H01", "H15"), ("mitsprechen", "Mitsprechen", "Mitsprechen", "S01", "S15"), ("training", "Hörtraining", "Training", "H16", "H17")],
        "tips": ["<b>Erst hören, dann sprechen:</b> Hör zuerst das ganze Telefonat (H). Dann übst du deine Rolle (S).", "<b>Ohne Internet üben:</b> Lade die Tracks vorher im WLAN herunter.", "<b>Aufgaben, Texte und Lösungen</b> stehen nur im Heft."],
        "voices": "Es sind keine echten Telefonate. Alle Personen, Firmen und Telefonnummern sind erfunden.",
    },
    "lehrer-hoeren-beruf": {
        "title": "Hören im Beruf B1–B2",
        "lead": "Die Nummer (zum Beispiel <b>H01</b>) steht auf dem Arbeitsblatt neben dem QR-Code. Zu jeder Stunde gehören zwei Hörtexte.",
        "label": "Hörtext vom Arbeitsblatt",
        "groups": [(f"stunde{n}", f"Stunde {n}", f"Stunde {n}", f"H{2 * n - 1:02d}", f"H{2 * n:02d}") for n in range(1, 7)],
        "tips": ["<b>Ohne Internet im Kurs:</b> Laden Sie die Hörtexte vorher im WLAN herunter.", "<b>Arbeitsblätter, Transkripte und Lösungen</b> stehen nur im Lehrerpaket."],
        "voices": "Einige Stimmen sprechen mit leichtem Akzent. Alle Personen, Firmen und Situationen sind erfunden.",
    },
}

JS = """(()=>{
const all=[...document.querySelectorAll('audio')];
all.forEach(a=>{
 a.addEventListener('play',()=>all.forEach(b=>{if(b!==a)b.pause()}));
 a.addEventListener('error',()=>{
  const p=a.parentNode,x=p.querySelector('.err');if(x)x.remove();
  a.insertAdjacentHTML('afterend','<div class="err" role="alert"><p>Der Track lädt nicht. Prüfe dein Internet und versuche es noch einmal.</p></div>');
  if(p.className!=='track')return; // the whole-test box has its own button
  const r=document.createElement('button');r.type='button';r.className='btn ghost';r.textContent='↻ Noch einmal laden';
  r.addEventListener('click',()=>{a.load();const q=a.play();if(q)q.catch(()=>{});a.focus()});
  a.nextElementSibling.append(r);
 });
 a.addEventListener('playing',()=>{const x=a.parentNode.querySelector('.err');if(x)x.remove()});
});
document.querySelectorAll('.whole').forEach(w=>{
 const list=w.dataset.tracks.split(' '),names=w.dataset.names.split('|'),a=w.querySelector('audio'),b=w.querySelector('button'),box=w.querySelector('.now'),s=w.querySelector('.name');
 let i=0,stuck=false;
 const start=n=>{i=n;a.src=w.dataset.dir+list[n]+'.mp3';s.textContent='Track '+list[n]+' – '+names[n];const p=a.play();if(p)p.catch(()=>{})};
 w.hidden=false;
 b.addEventListener('click',()=>{b.hidden=true;box.hidden=false;start(stuck?i:0);stuck=false;a.focus()});
 a.addEventListener('error',()=>{stuck=true;b.textContent='↻ Track '+list[i]+' noch einmal laden';b.hidden=false});
 a.addEventListener('ended',()=>{if(i<list.length-1)start(i+1);else{s.textContent='Fertig! Kontrolliere jetzt deine Antworten mit '+w.dataset.check+'.';b.textContent='▶ Ganzen Test noch einmal hören';b.hidden=false}});
});
})();"""


def clock(sec):
    return f"{int(sec) // 60}:{int(sec) % 60:02d}"


def build(path, b):
    info = json.load(open(os.path.join(R, "tools", "book-audio", b["folder"] + ".json"), encoding="utf-8"))
    base = f"/buch-audio/{b['folder']}/"
    out = []
    for t in range(1, b["tests"] + 1):
        ids = [f"T{t}-0{p}" for p in range(1, len(b["parts"]) + 1)]
        minutes = round(sum(info[i]["seconds"] for i in ids) / 60)
        out.append(f'<h2 id="test{t}">Übungstest {t}</h2>')
        out.append(f'<div class="whole" data-dir="{base}" data-tracks="{" ".join(ids)}" data-names="{"|".join(b["names"])}" data-check="{b["check"]}" hidden><button type="button" class="btn">▶ Ganzen Test {t} hören<span>{minutes} Minuten</span></button>'
                   f'<div class="now" hidden><p class="name" aria-live="polite"></p><audio controls preload="none" aria-label="Ganzer Übungstest {t}"></audio></div></div>')
        for p, i in enumerate(ids, 1):
            f, mb = info[i]["file"], f"{info[i]['bytes'] / 1e6:.1f}".replace(".", ",")
            out.append(f'<section class="track" id="{i.lower()}" aria-labelledby="h-{i.lower()}"><h3 id="h-{i.lower()}">{i} · {b["names"][p - 1]}</h3>'
                       f'<p class="muted">Aufgaben {b["parts"][p - 1]} · {clock(info[i]["seconds"])} Minuten</p>'
                       f'<audio controls preload="none" src="{base}{f}" aria-label="Track {i}"></audio>'
                       f'<a class="dl" href="{base}{f}" download="{b["file"]}-{i}.mp3">⬇ {i} herunterladen (MP3, {mb}\u00a0MB)</a></section>')
    nav = "".join(f'<a href="#test{t}">Test {t}</a>' for t in range(1, b["tests"] + 1))
    url = f"{SITE}/{path}/"
    desc = f"Alle {len(info)} Hörtexte zum Buch „{b['title']}“ anhören oder herunterladen."
    ld = json.dumps({"@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage", "url": url, "name": b["h1"],
                     "inLanguage": "de", "isPartOf": {"@id": SITE + "/#website"}}, ensure_ascii=False)
    doc = f"""<!DOCTYPE html>
<!-- generated by tools/make-book-audio-pages.py – do not edit -->
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Audios zum Buch {e(b["short"])} – Deutsch mit Dennis</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="noindex,follow">
<meta property="og:type" content="website"><meta property="og:site_name" content="Deutsch mit Dennis"><meta property="og:locale" content="de_DE">
<meta property="og:title" content="{e(b['h1'])}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/og/hoeren.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<link rel="icon" href="/favicon.svg">
<script type="application/ld+json">{ld}</script>
<style>{CSS}</style>
</head><body>
{HEADER}
<main>
<h1>{e(b['h1'])}</h1>
<p class="lead">Wähle deinen Test. Die Nummer vom Track (zum Beispiel <b>T1-01</b>) steht im Buch neben dem QR-Code.</p>
<nav class="tests" aria-label="Übungstests">{nav}</nav>
{chr(10).join(out)}
<h2>Gut zu wissen</h2>
<ul class="list">
<li><b>Wie in der Prüfung:</b> Hör den ganzen Test ohne Pause. Du hörst jeden Text nur einmal.</li>
<li><b>Ohne Internet üben:</b> Lade die Tracks vorher im WLAN herunter.</li>
<li><b>Aufgaben, Texte und Lösungen</b> stehen nur im Buch.</li>
</ul>
<p class="small">Die Stimmen sind mit künstlicher Intelligenz erzeugt (synthetische Stimmen von ElevenLabs). {b["invented"]} Eigenes Übungsmaterial im Stil der Prüfung, kein offizielles Prüfungsmaterial.</p>
</main>
<footer><a href="/">Startseite</a><a href="/hoeren/">Mehr Hörübungen</a><a href="/pruefung/">Prüfung</a><a href="/impressum/">Impressum</a><a href="/datenschutz/">Datenschutz</a></footer>
<script>{JS}</script>
</body></html>
"""
    write_page(os.path.join(R, path, "index.html"), doc)
    print(url, len(info), "tracks")


def build_pack(path, b, out_root):
    info = json.load(open(os.path.join(R, "tools", "book-audio", path + ".json"), encoding="utf-8"))
    out, nav, used = [], [], 0
    for gid, head, short, first, last in b["groups"]:
        nav.append(f'<a href="#{gid}">{short}</a>')
        out.append(f'<h2 id="{gid}">{e(head)}</h2>')
        for i in (k for k in info if k[0] == first[0] and first <= k <= last):
            used += 1
            f, mb, a = info[i]["file"], f"{info[i]['bytes'] / 1e6:.1f}".replace(".", ","), i.lower()
            out.append(f'<section class="track" id="{a}" aria-labelledby="h-{a}"><h3 id="h-{a}">{i} · {e(info[i]["title"])}</h3>'
                       f'<p class="muted">{clock(info[i]["seconds"])} Minuten</p>'
                       f'<audio controls preload="none" src="{f}" aria-label="Track {i}"></audio>'
                       f'<a class="dl" href="{f}" download="{path}-{i}.mp3">⬇ {i} herunterladen (MP3, {mb}\u00a0MB)</a></section>')
    assert used == len(info), (path, used, len(info))
    url, h1 = f"{SITE}/buch-audio/{path}/", f"Audios: {b['title']}"
    desc = f"Alle {len(info)} Aufnahmen zum PDF „{b['title']}“ anhören oder herunterladen."
    css = CSS.replace("Dein Track aus dem Buch", b["label"]).replace("repeat(5,1fr)", "repeat(3,1fr)")
    doc = f"""<!DOCTYPE html>
<!-- generated by tools/make-book-audio-pages.py (main website repository) – do not edit -->
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(h1)} – Deutsch mit Dennis</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="noindex,follow">
<meta property="og:title" content="{e(h1)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/og/hoeren.jpg">
<link rel="icon" href="/favicon.svg">
<style>{css}</style>
</head><body>
{HEADER}
<main>
<h1>{e(h1)}</h1>
<p class="lead">{b["lead"]}</p>
<nav class="tests" aria-label="Abschnitte">{"".join(nav)}</nav>
{chr(10).join(out)}
<h2>Gut zu wissen</h2>
<ul class="list">
{chr(10).join(f"<li>{x}</li>" for x in b["tips"])}
</ul>
<p class="small">Die Stimmen sind mit künstlicher Intelligenz erzeugt (synthetische Stimmen von ElevenLabs). {b["voices"]}</p>
</main>
<footer><a href="/">Startseite</a><a href="/hoeren/">Mehr Hörübungen</a><a href="/impressum/">Impressum</a><a href="/datenschutz/">Datenschutz</a></footer>
<script>{JS}</script>
</body></html>
"""
    os.makedirs(os.path.join(out_root, path), exist_ok=True)
    write_page(os.path.join(out_root, path, "index.html"), doc)
    print(url, len(info), "tracks")


for _path, _book in BOOKS.items():
    build(_path, _book)
if len(sys.argv) > 1:
    for _path, _pack in PACKS.items():
        build_pack(_path, _pack, sys.argv[1])
