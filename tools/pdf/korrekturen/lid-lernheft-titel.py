"""One-off (2026-12-31, approved by Dennis): new title of the LiD booklet, "300 Fragen + 10 für NRW" instead of "mit allen 310 Fragen".
Rebuilds the sample PDF, the cover and the share picture from the versions in git (0abdbeca). Usage (repo root): python tools/pdf/korrekturen/lid-lernheft-titel.py [full.pdf]
With full.pdf (the paid booklet, not in this repo) only the title and the page headers of that file are changed -> <name>-neu.pdf"""
import io, subprocess, sys
from pathlib import Path
import fitz
from PIL import Image, ImageDraw, ImageFilter, ImageFont
BASE = '0abdbeca'; F = 'tools/pdf/fonts/'
PDF, COVER, OG = 'material/leseproben/lid-lernheft.pdf', 'assets/pakete/lid-lernheft.jpg', 'assets/og/paket-lid-lernheft.jpg'
OLD, HEAD, LINE2 = 'mit allen 310 Fragen', 'Leben in Deutschland: Lernheft – 300 Fragen + 10 für NRW', '300 Fragen + 10 für NRW'
def git(p): return subprocess.run(['git', 'show', f'{BASE}:{p}'], capture_output=True, check=True).stdout

def retitle(d):
    reg = fitz.Font(fontfile=F + 'Atk-R.ttf'); titles = heads = 0
    for p in d:
        todo = [s for b in p.get_text('dict')['blocks'] for l in b.get('lines', []) for s in l['spans'] if OLD in s['text']]
        for s in todo: assert s['size'] > 20 or s['origin'][1] < 60, f'old title in running text, page {p.number + 1}: change by hand'
        for s in todo: x0, y0, x1, y1 = s['bbox']; p.add_redact_annot(fitz.Rect(x0 - 1, y0 + 1, x1 + 1, y1 - 1), fill=False)
        p.apply_redactions(images=0, graphics=0, text=0)
        for s in todo:
            col = fitz.sRGB_to_pdf(s['color'])
            titles += s['size'] > 20; heads += s['size'] <= 20
            if s['size'] > 20: p.insert_text(s['origin'], LINE2, fontname='AtkB', fontfile=F + 'Atk-B.ttf', fontsize=s['size'], color=col)
            else: p.insert_text((s['bbox'][2] - reg.text_length(HEAD, s['size']), s['origin'][1]), HEAD, fontname='AtkR', fontfile=F + 'Atk-R.ttf', fontsize=s['size'], color=col)
    new = lambda t: t.replace('Lernheft ' + OLD, 'Lernheft – ' + LINE2).replace(OLD, LINE2)
    if OLD in (d.metadata.get('title') or ''): d.set_metadata({**d.metadata, 'title': new(d.metadata['title'])})
    for i, e in enumerate(d.get_toc()):
        if OLD in e[1]: d.set_toc_item(i, title=new(e[1]))
    left = [p.number + 1 for p in d if '310 Fragen' in ' '.join(p.get_text().split())]
    print(f'title {titles}x, page headers {heads}x of {len(d)} pages')
    assert titles == 1 and heads and not left, f'check by hand, "310 Fragen" still on pages {left}'
    d.subset_fonts(); return d

if len(sys.argv) > 1:
    f = Path(sys.argv[1]); retitle(fitz.open(f)).save(f.with_name(f.stem + '-neu.pdf'), garbage=4, deflate=True); sys.exit()
d = retitle(fitz.open('pdf', git(PDF))); d.save(PDF, garbage=4, deflate=True)

# the cover shows the pages of the booklet itself: drop the sample watermark and the yellow bar (in memory only)
for p in d:
    x = p.get_contents()[0]; t = d.xref_stream(x); i = t.find(b'q 0 0 595.2756 841.8898 re W n q .14 .25 .71 rg')
    assert 0 < i < t.find(b'LESEPROBE'), 'watermark block not found'
    d.update_stream(x, t[:i])

# cover: 3x size, then scaled down; same layout as before
K = 3; BLUE, LIGHT, LEFT = (35, 64, 181), (54, 81, 188), (49, 77, 186)
im = Image.new('RGB', (800 * K, 800 * K), BLUE); dr = ImageDraw.Draw(im)
def circle(cx, cy, r, c): dr.ellipse([(cx - r) * K, (cy - r) * K, (cx + r) * K, (cy + r) * K], fill=c)
circle(740, 47, 220, LIGHT); circle(0, 787, 214, LEFT)
def page(i, w, ang, corner, at):   # corner 'tl'/'tr' of the turned page is placed at `at`
    px = d[i].get_pixmap(matrix=fitz.Matrix(w * K / d[i].rect.width, w * K / d[i].rect.width)); s = Image.frombytes('RGB', (px.width, px.height), px.samples).convert('RGBA')
    m = Image.new('RGBA', (s.width + 8, s.height + 8), (255, 255, 255, 0)); m.paste(s, (4, 4)); t = m.rotate(ang, Image.BICUBIC, expand=True)
    import math
    a = math.radians(ang); sx = (-1 if corner == 'tl' else 1) * s.width / 2; sy = -s.height / 2
    cx = t.width / 2 + sx * math.cos(a) + sy * math.sin(a); cy = t.height / 2 - sx * math.sin(a) + sy * math.cos(a)
    pos = (round(at[0] * K - cx), round(at[1] * K - cy)); al = t.getchannel('A')
    sh = Image.new('L', im.size, 0); sh.paste(al.point(lambda v: int(v * .38)), (pos[0] + 8 * K, pos[1] + 10 * K)); sh = sh.filter(ImageFilter.GaussianBlur(9 * K))
    im.paste((8, 16, 60), (0, 0), sh); im.paste(t.convert('RGB'), pos, al)
page(2, 292, -6, 'tr', (821, 378)); page(0, 327, 4, 'tl', (361, 344))
def T(x, base, t, f, size, col): dr.text((x * K, base * K), t, font=ImageFont.truetype(F + f, round(size * K)), fill=col, anchor='ls')
dr.rounded_rectangle([47 * K, 54 * K, 277 * K, 91 * K], 18.5 * K, fill=(255, 224, 82)); T(61, 79, 'LERNPAKET  ·  A2–B1', 'Atk-B.ttf', 19.5, (23, 32, 54))
W = (255, 255, 255); SOFT = (214, 220, 243)
T(47, 156, 'Leben in Deutschland:', 'Atk-B.ttf', 40, W); T(47, 205, 'Lernheft: ' + LINE2, 'Atk-B.ttf', 40, W)
T(48, 246, '47 Seiten PDF · Orientierungskurs / Einbürgerung', 'Atk-R.ttf', 22, SOFT)
T(50, 755, 'Deutsch mit Dennis', 'Cav.ttf', 38, W); T(48, 781, 'deutsch-mit-dennis.de', 'Atk-R.ttf', 20, SOFT)
cov = im.resize((800, 800), Image.LANCZOS); cov.save(COVER, quality=90, optimize=True, progressive=True)

# share picture: only the headline and the small cover change
og = Image.open(io.BytesIO(git(OG))).convert('RGB'); og.paste(cov.resize((470, 470), Image.LANCZOS), (690, 76))
free = og.crop((60, 420, 660, 510))   # empty squared paper, period 30 px
for y in (120, 210): og.paste(free, (60, y))
og.paste(free.crop((0, 0, 600, 15)), (60, 300))   # descender of the old third line
o = ImageDraw.Draw(og); f = ImageFont.truetype(F + 'Atk-B.ttf', 54)
for i, t in enumerate(['Leben in Deutschland:', 'Lernheft: 300 Fragen', '+ 10 für NRW']): o.text((64, 175 + 60 * i), t, font=f, fill=(23, 32, 54), anchor='ls')
og.save(OG, quality=90, optimize=True, progressive=True)
