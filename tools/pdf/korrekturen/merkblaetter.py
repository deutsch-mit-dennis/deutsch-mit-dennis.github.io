"""One-off corrections (2026-12-30) of text inside the picture of four orientation-course sheets.
Reads the published PDF from git (de683ea0), erases the wrong text (background is filled in), writes the new text, keeps everything else."""
import io, subprocess, sys
import fitz, numpy as np
from PIL import Image, ImageDraw, ImageFont
BASE = 'de683ea0'
def font(px, bold=False): return ImageFont.truetype('/System/Library/Fonts/Supplemental/ChalkboardSE.ttc', px, index=2 if bold else 0)
NAVY = (24, 28, 92); RED = (214, 24, 32); BLACK = (28, 28, 34)
def erase(a, box, thr=26, grow=3):
    x0, y0, x1, y1 = box; r = a[y0:y1, x0:x1].astype(float); g = r.min(axis=2)
    bg = np.percentile(g, 80, axis=1, keepdims=True); m = g < bg - thr
    for _ in range(grow):
        n = m.copy(); n[1:] |= m[:-1]; n[:-1] |= m[1:]; n[:, 1:] |= m[:, :-1]; n[:, :-1] |= m[:, 1:]; m = n
    r[m] = np.median(r[~m], axis=0)
    for _ in range(400):
        p = np.pad(r, ((1, 1), (1, 1), (0, 0)), 'edge'); s = (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4; r[m] = s[m]
    a[y0:y1, x0:x1] = r.round().astype('uint8')
def write(im, x, y, h, w, runs):
    """runs [(text, colour, bold)] drawn 4x larger, then scaled to line height h and (if w) width w."""
    fs = [font(96, b) for _, _, b in runs]; tot = int(sum(f.getlength(t) for f, (t, _, _) in zip(fs, runs))) + 8
    lay = Image.new('RGBA', (tot, 140), runs[0][1] + (0,)); d = ImageDraw.Draw(lay); cx = 2
    for f, (t, c, _) in zip(fs, runs): d.text((cx, 100), t, font=f, fill=c + (255,), anchor='ls'); cx += f.getlength(t)
    k = h / 96; lay = lay.resize((w or round(tot * k * .9), round(140 * k)), Image.LANCZOS); im.paste(lay, (x, y), lay)
# picture pixels; text: (x, y, font size, width or None, runs)
JOBS = {
 'erst-zweitstimme': dict(erase=[(52, 512, 478, 612)], text=[(55, 508 + round(i * 25.5), 21, None, [(t, NAVY, 1)]) for i, t in enumerate(
     ['Wer im Wahlkreis die meisten Stimmen', 'bekommt, kommt meistens in den', 'Bundestag. Die Partei braucht dafür', 'aber genug Zweitstimmen.'])], foot=('Erststimme und Zweitstimme', ' · Stand: Dezember 2026')),
 'modul4-sozialstaat': dict(erase=[(190, 746, 275, 772), (430, 862, 602, 981)], text=[(191, 744, 19, 81, [('krank und', NAVY, 1)])] + [(433, 860 + i * 19, 16, None, r) for i, r in enumerate(
     [[('Beiträge automatisch', NAVY, 1)], [('vom ', NAVY, 1), ('Bruttolohn', RED, 1), ('.', NAVY, 1)], [('Ausnahme:', RED, 1)], [('Die Unfallversiche-', NAVY, 1)], [('rung zahlt nur der', NAVY, 1)], [('Arbeitgeber.', NAVY, 1)]])], foot=None),
 'modul4-pruefungsfallen': dict(erase=[(83, 136, 412, 173)], text=[(85, 131, 28, 324, [('Schöffen – haben Jura studiert?', NAVY, 1)])], foot=None),
 'modul4-ueberblick': dict(erase=[(222, 1232, 561, 1258)], text=[(223, 1231, 18, 334, [('wird von den Mitarbeitern in einer Firma gewählt', NAVY, 1)])], foot=None),
}
if __name__ == '__main__':
    from pathlib import Path
    out = Path(sys.argv[1])
    for n, j in JOBS.items():
        d = fitz.open('pdf', subprocess.run(['git', 'show', f'{BASE}:material/orientierung/{n}.pdf'], capture_output=True, check=True).stdout)
        p = d[0]; x = p.get_images(full=True)[0][0]; a = np.array(Image.open(io.BytesIO(d.extract_image(x)['image'])).convert('RGB'))
        for b in j['erase']: erase(a, b)
        im = Image.fromarray(a)
        for t in j['text']: write(im, *t)
        q = io.BytesIO(); im.save(q, 'JPEG', quality=86); p.replace_image(x, stream=q.getvalue())
        if j['foot']:
            r = p.search_for(j['foot'][0])[-1]; p.insert_text((r.x1, 823.8), j['foot'][1], fontname='helv', fontsize=7.5, color=(.34, .38, .47))
        d.save(out / f'{n}.pdf', garbage=3, deflate=True); p.get_pixmap(dpi=130).save(out / f'{n}-neu.png'); print(n, (out / f'{n}.pdf').stat().st_size // 1024, 'KB')
