"""One-off (2026-12-30, approved by Dennis): four worksheets without third-party pictures / unfinished pages.
Reads the published PDFs from git (4f4bea38). Usage: python tools/pdf/korrekturen/fremde-bilder.py [out_dir]
 - dtz-bild-beschreiben-alle-themen: shop/search photos removed, the words of pages 2-4, 6-10, 17-19 set again without gaps
 - dtz-schreiben-briefe-schritt-fuer-schritt: page 1, pasted exam task replaced by two own tasks
 - uhrzeiten-auf-einen-blick: page 1 (third-party graphics) removed
 - dtz-hoeren-loesungen-…: pages 9-13 (exercises without answers, empty page) removed"""
import re, subprocess, sys
from pathlib import Path
import fitz
BASE = '4f4bea38'; D = 'material/arbeitsblaetter/'; T = '/System/Library/Fonts/Supplemental/'
F = {'r': 'Times New Roman.ttf', 'b': 'Times New Roman Bold.ttf', 'i': 'Times New Roman Italic.ttf', 'bi': 'Times New Roman Bold Italic.ttf', 'c': 'Courier New.ttf'}
WM = re.compile(rb'\.14 \.25 \.71 rg/gRLs0 gs.*?\(created by D\.Prudnikau\)Tj ET', re.S)
TOP, BOTTOM, GAP = 71, 776, 13
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else D)

def load(n): return fitz.open('pdf', subprocess.run(['git', 'show', f'{BASE}:{D}{n}.pdf'], capture_output=True, check=True).stdout)
def save(d, n):
    d.subset_fonts()
    for x in range(1, d.xref_length()):   # copied text must contain a real hyphen, not a soft one
        if d.xref_is_stream(x) and b'begincmap' in (c := d.xref_stream(x)): d.update_stream(x, re.sub(rb'(?i)<00ad>(?=\s*(\n|$))', b'<002d>', c))
    d.save(OUT / f'{n}.pdf', garbage=4, deflate=True); print(n, len(d), 'pages', (OUT / f'{n}.pdf').stat().st_size // 1024, 'KB')
def stamp(p):   # watermark behind the content + footer, same look as on the other pages
    pt = fitz.Point(p.rect.width / 2, p.rect.height / 2)
    p.insert_text(pt + (-302.26, 18.04), 'created by D.Prudnikau', fontname='hebo', fontsize=54.12, color=(.14, .25, .71), fill_opacity=.1, stroke_opacity=.1, morph=(pt, fitz.Matrix(35)), overlay=False)
    p.insert_text((421, p.rect.height - 12), 'created by D.Prudnikau · deutsch-mit-dennis.de', fontname='helv', fontsize=7.5, color=(.3, .34, .45))
def face(s):
    n = s['font'].lower()
    if 'courier' in n: return 'c'
    b = 'bold' in n; i = 'italic' in n; return 'bi' if b and i else 'b' if b else 'i' if i else 'r'
def put(p, x, y, t, f, size, col): p.insert_text((x, y), t, fontname='X' + f, fontfile=T + F[f], fontsize=size, color=col)

def items(d, pages, keep):   # text lines, rules and kept pictures of the pages as (top, bottom, kind, data)
    res = []
    for k in pages:
        p = d[k - 1]; L = []
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                s = [x for x in l['spans'] if x['text'].strip() and x['size'] < 30 and 'deutsch-mit-dennis.de' not in x['text']]
                if s and abs(l['dir'][1]) < .01: L.append((l['bbox'][1], l['bbox'][3], 'text', [x for x in l['spans']]))
        for g in p.get_drawings():
            if g['rect'].width > 300 and g['rect'].height < 3: L.append((g['rect'].y0, g['rect'].y1, 'rule', (g['rect'].x0, g['rect'].x1)))
        for m in p.get_image_info(xrefs=True):
            if m['xref'] in keep: L.append((m['bbox'][1], m['bbox'][3], 'img', (m['xref'], fitz.Rect(m['bbox']))))
        L.sort(key=lambda x: (round(x[0]), x[1])); rows = []
        for it in L:   # spans on the same baseline (bullet + text) form one row
            if rows and it[2] == 'text' and rows[-1][2] == 'text' and abs(it[3][0]['origin'][1] - rows[-1][3][0]['origin'][1]) < 3: rows[-1] = (min(rows[-1][0], it[0]), max(rows[-1][1], it[1]), 'text', rows[-1][3] + it[3])
            elif rows and it[2] == 'rule' and rows[-1][2] == 'rule' and it[0] - rows[-1][0] < 5: continue
            else: rows.append(it)
        last = None
        for a, b, kind, v in rows:
            res.append([8 if last is None else min(max(a - last, 0), GAP), b - a, kind, v, a]); last = b
    return res

def bild():
    n = 'dtz-bild-beschreiben-alle-themen'; d = load(n); keep = {39, 69}; new = fitz.open()
    def flow(pages):
        p = None; y = 0; it = items(d, pages, keep)
        for j, (gap, h, kind, v, a) in enumerate(it):
            need = h + (sum(x[0] + x[1] for x in it[j + 1:j + 3]) if any(x[2] == 'img' for x in it[j + 1:j + 3]) else 0)
            if p is None or y + gap + need > BOTTOM: p = new.new_page(width=595.32, height=841.92); y = TOP
            else: y += gap
            if kind == 'text':
                for s in v:
                    t = s['text'].replace('\uf0b7', '•')
                    if t.strip(): put(p, s['origin'][0], y + s['origin'][1] - a, t, face(s), 14 if t.strip() == '•' else s['size'], fitz.sRGB_to_pdf(s['color']))
            elif kind == 'rule': p.draw_line((v[0], y), (v[1], y), color=(.6, .6, .6), width=1)
            else: p.insert_image(fitz.Rect(v[1].x0, y, v[1].x1, y + h), stream=d.extract_image(v[0])['image'])
            y += h
    def copy(a, b): new.insert_pdf(d, from_page=a - 1, to_page=b - 1)
    old = []
    copy(1, 1); old.append(0); flow([2, 3, 4]); copy(5, 5); old.append(len(new) - 1); flow([6, 7, 8, 9, 10]); a = len(new); copy(11, 16); old += range(a, len(new)); flow([17, 18, 19]); a = len(new); copy(20, 40); old += range(a, len(new))
    for i in range(len(new)):
        if i not in old: stamp(new[i])
    new[0].insert_text((89, 470), 'Die Themenbilder mit dem Stern-Zeichen sind mit KI (Gemini) erstellt.', fontname='Xr', fontfile=T + F['r'], fontsize=9, color=(.35, .35, .35))
    new.set_metadata(d.metadata); save(new, n)

def briefe():
    n = 'dtz-schreiben-briefe-schritt-fuer-schritt'; d = load(n); p = d[0]
    for m in p.get_image_info(xrefs=True): p.delete_image(m['xref'])
    y = 275
    def ln(t, f='r', size=12, x=71, after=17):
        nonlocal y; put(p, x, y, t, f, size, (0, 0, 0)); y += after
    ln('Zwei Übungsaufgaben im Stil der Prüfung', 'b', 14, after=24)
    ln('Wählen Sie eine Aufgabe und schreiben Sie eine E-Mail. Sie haben 30 Minuten Zeit.', after=17)
    ln('Schreiben Sie zu allen vier Punkten. Denken Sie an Anrede und Gruß.', after=34)
    for head, text, pts in [
        ('Aufgabe A', ['Sie möchten in einem Sportverein schwimmen lernen und haben noch Fragen.', 'Schreiben Sie eine E-Mail an Frau Lorenz vom Verein.'], ['Warum Sie schwimmen lernen möchten', 'Was Sie schon können', 'Tage und Uhrzeiten vom Kurs', 'Preis']),
        ('Aufgabe B', ['In Ihrem Haus ist der Aufzug seit zwei Wochen kaputt. Sie wohnen im vierten Stock.', 'Schreiben Sie eine E-Mail an Ihre Vermieterin, Frau Kramer.'], ['Grund für Ihr Schreiben', 'Was Sie schon gemacht haben', 'Warum das ein Problem für Sie ist', 'Was Frau Kramer tun soll'])]:
        ln(head, 'b', 13, after=20)
        for t in text: ln(t)
        y += 6; ln('Schreiben Sie etwas zu diesen Punkten:', 'i', after=20)
        for t in pts: put(p, 89, y, '•', 'r', 12, (0, 0, 0)); ln(t, x=107, after=18)
        y += 8
        if head == 'Aufgabe A': ln('oder', 'b', after=30)
    save(d, n)

def drop(n, pages):
    d = load(n); d.delete_pages([k - 1 for k in pages]); save(d, n)

bild(); briefe(); drop('uhrzeiten-auf-einen-blick', [1]); drop('dtz-hoeren-loesungen-zum-uebungssatz-1-g-a-s-t', range(9, 14))
