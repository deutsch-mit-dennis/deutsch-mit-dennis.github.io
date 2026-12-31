#!/usr/bin/env python3
"""Audio pages for printed listening books (the QR codes in the book point here).

  /hoeren-dtz/   "DTZ Hören A2–B1 – Das Übungsbuch": 20 tracks, anchors #t1-01 … #t5-04 (printed in the book, never change them)

The MP3 files are NOT in this repository (GitHub Pages allows 1 GB per site). They live in the repository
`buch-audio`, which GitHub Pages serves on the same domain: https://deutsch-mit-dennis.de/buch-audio/<book>/T1-01.mp3
The page is noindex and not linked in the menus: without the printed book the tracks are of little use.
Look: CSS of tools/make-seo-pages.py, header of tools/page_write.py.
Run in the repo folder:  python3 tools/make-book-audio-pages.py"""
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
    }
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
 const list=w.dataset.tracks.split(' '),a=w.querySelector('audio'),b=w.querySelector('button'),box=w.querySelector('.now'),s=w.querySelector('.name');
 let i=0,stuck=false;
 const start=n=>{i=n;a.src=w.dataset.dir+list[n]+'.mp3';s.textContent='Track '+list[n]+' – Hören Teil '+(n+1)+' von 4';const p=a.play();if(p)p.catch(()=>{})};
 w.hidden=false;
 b.addEventListener('click',()=>{b.hidden=true;box.hidden=false;start(stuck?i:0);stuck=false;a.focus()});
 a.addEventListener('error',()=>{stuck=true;b.textContent='↻ Track '+list[i]+' noch einmal laden';b.hidden=false});
 a.addEventListener('ended',()=>{if(i<list.length-1)start(i+1);else{s.textContent='Fertig! Kontrolliere jetzt deine Antworten mit Teil 5 im Buch.';b.textContent='▶ Ganzen Test noch einmal hören';b.hidden=false}});
});
})();"""


def clock(sec):
    return f"{int(sec) // 60}:{int(sec) % 60:02d}"


def build(path, b):
    info = json.load(open(os.path.join(R, "tools", "book-audio", b["folder"] + ".json"), encoding="utf-8"))
    base = f"/buch-audio/{b['folder']}/"
    out = []
    for t in range(1, b["tests"] + 1):
        ids = [f"T{t}-0{p}" for p in range(1, 5)]
        minutes = round(sum(info[i]["seconds"] for i in ids) / 60)
        out.append(f'<h2 id="test{t}">Übungstest {t}</h2>')
        out.append(f'<div class="whole" data-dir="{base}" data-tracks="{" ".join(ids)}" hidden><button type="button" class="btn">▶ Ganzen Test {t} hören<span>{minutes} Minuten</span></button>'
                   f'<div class="now" hidden><p class="name" aria-live="polite"></p><audio controls preload="none" aria-label="Ganzer Übungstest {t}"></audio></div></div>')
        for p, i in enumerate(ids, 1):
            f, mb = info[i]["file"], f"{info[i]['bytes'] / 1e6:.1f}".replace(".", ",")
            out.append(f'<section class="track" id="{i.lower()}" aria-labelledby="h-{i.lower()}"><h3 id="h-{i.lower()}">{i} · Hören Teil {p}</h3>'
                       f'<p class="muted">Aufgaben {b["parts"][p - 1]} · {clock(info[i]["seconds"])} Minuten</p>'
                       f'<audio controls preload="none" src="{base}{f}" aria-label="Track {i}"></audio>'
                       f'<a class="dl" href="{base}{f}" download="DTZ-Hoeren-{i}.mp3">⬇ {i} herunterladen (MP3, {mb}\u00a0MB)</a></section>')
    nav = "".join(f'<a href="#test{t}">Test {t}</a>' for t in range(1, b["tests"] + 1))
    url = f"{SITE}/{path}/"
    desc = f"Alle {len(info)} Hörtexte zum Buch „{b['title']}“ anhören oder herunterladen."
    ld = json.dumps({"@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage", "url": url, "name": b["h1"],
                     "inLanguage": "de", "isPartOf": {"@id": SITE + "/#website"}}, ensure_ascii=False)
    doc = f"""<!DOCTYPE html>
<!-- generated by tools/make-book-audio-pages.py – do not edit -->
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Audios zum Buch DTZ Hören A2–B1 – Deutsch mit Dennis</title>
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
<p class="small">Die Stimmen sind mit künstlicher Intelligenz erzeugt (synthetische Stimmen von ElevenLabs). Alle Personen, Firmen, Orte und Radiosender sind erfunden. Eigenes Übungsmaterial im Stil der Prüfung, kein offizielles Prüfungsmaterial.</p>
</main>
<footer><a href="/">Startseite</a><a href="/hoeren/">Mehr Hörübungen</a><a href="/pruefung/">Prüfung</a><a href="/impressum/">Impressum</a><a href="/datenschutz/">Datenschutz</a></footer>
<script>{JS}</script>
</body></html>
"""
    write_page(os.path.join(R, path, "index.html"), doc)
    print(url, len(info), "tracks")


for _path, _book in BOOKS.items():
    build(_path, _book)
