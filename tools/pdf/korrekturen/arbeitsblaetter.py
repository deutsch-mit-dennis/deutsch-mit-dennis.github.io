"""One-off text corrections (2026-12-30) in scanned-in Word worksheets that have no source file here.
Reads the published PDF from git (de683ea0), replaces single lines in the same font size and position."""
import re, subprocess, sys
from pathlib import Path
import fitz
BASE = 'de683ea0'; D = 'material/arbeitsblaetter/'; T = '/System/Library/Fonts/Supplemental/'
F = {'r': T + 'Times New Roman.ttf', 'b': T + 'Times New Roman Bold.ttf', 'i': T + 'Times New Roman Italic.ttf', 'A': T + 'Arial.ttf', 'ab': 'tools/pdf/fonts/Atk-B.ttf'}
BL = (0, 0, 0); RD = (.933, 0, 0)
# file: [(page, text of the wrong line, [(font, text, colour)] or None = remove the line, size)]
PLAN = [(1, 'es anderes sagen', [('i', 'Ich habe das Thema noch nicht ganz verstanden, können Sie es anders sagen/formulieren?', BL)], 12),
        (1, 'für Sie etwas tun', [('r', 'Sollen wir ihr helfen?/ Können wir für sie etwas tun/machen?', BL)], 12),
        (2, 'dann sage dir', [('r', 'können. Und dann sage ich dir Bescheid.', BL)], 12)]
JOBS = {
 'dtz-gemeinsam-etwas-planen': PLAN + [(6, 'Hast du Lust, wenn wir', [('r', 'Hast du Lust, ins Kino zu gehen?', BL)], 12), (6, '= Hast du Lust, ins', None, 12),
        (7, 'Ich schlage vor, sich am', [('r', 'Ich schlage vor, ', BL), ('r', 'uns', RD), ('r', ' am Bahnhof ', BL), ('r', 'zu', RD), ('r', ' treffen', BL)], 12)],
 'dtz-sprechen-teil-3-wortschatz-zum-planen': PLAN,
 'dialoge-zum-vorlesen': [(2, 'Ja, sehr gerne. Hier ist', [('ab', 'Dialog 2: Am Bahnschalter', BL)], 12), (2, 'Zahlenverständnisses', None, 11)],
 'fragen-zur-uhrzeit': [(1, 'Er dauert 45', [('r', '1. Es dauert 45 Minuten.', BL)], 12)],
 'personalpronomen-im-akkusativ': [(1, 'wir helfen', [('r', '2.   Wir sprechen leise. Können Sie ', BL), ('b', 'uns / wir', BL), ('r', ' hören?', BL)], 12)],
 'praepositionen-mit-akkusativ-fudgo': [(1, 'Für was', 'Für was', 'Wofür'), (1, 'Um was', 'Um was', 'Worum'), (1, 'Durch was', 'Durch was', 'Wodurch'), (1, 'Gegen was', 'Gegen was', 'Wogegen')],
 'dtz-bild-beschreiben-alle-themen': [(17, 'aus Ihrem PDF', [('r', 'Passend zu den Themen:', BL)], 14)],
 'verben-mit-akkusativ': 'marks',
}
FO = {k: fitz.Font(fontfile=v) for k, v in F.items()}
def line(p, t):
    h = [l for b in p.get_text('dict')['blocks'] for l in b.get('lines', []) if t in ''.join(s['text'] for s in l['spans'])]
    assert len(h) == 1, (t, len(h)); return h[0]
def wm(p): return [(q['c'], q['origin'], s['size'], l['dir'], s['color'], s.get('alpha', 255)) for b in p.get_text('rawdict')['blocks'] for l in b.get('lines', []) for s in l['spans'] if s['size'] > 30 for q in s['chars']]
def rewater(p, old):   # draw watermark letters again that a redaction box has touched
    now = {(c, round(o[0]), round(o[1])) for c, o, *_ in wm(p)}
    for c, o, z, dr, col, al in old:
        if (c, round(o[0]), round(o[1])) in now or c == ' ': continue
        pt = fitz.Point(o); m = fitz.Matrix(dr[0], -dr[1], dr[1], dr[0], 0, 0)
        p.insert_text(pt, c, fontname='hebo', fontsize=z, color=fitz.sRGB_to_pdf(col), morph=(pt, m), fill_opacity=al / 255, stroke_opacity=al / 255, overlay=False)
def cut(p, rects, art=fitz.PDF_REDACT_LINE_ART_NONE):
    # only the small glyph boxes, so that the slanted watermark behind the text survives
    for r in rects: p.add_redact_annot(r, fill=False)
    p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=art)
def put(p, x, y, runs, size):
    for k, t, c in runs: p.insert_text((x, y), t, fontname='X' + k, fontfile=F[k], fontsize=size, color=c); x += FO[k].text_length(t, size)
def rect(b): return fitz.Rect(b[0], b[1] + 3, b[2], b[3] - 3)
if __name__ == '__main__':
    out = Path(sys.argv[1]); only = sys.argv[2:]
    for n, job in JOBS.items():
        if only and n not in only: continue
        d = fitz.open('pdf', subprocess.run(['git', 'show', f'{BASE}:{D}{n}.pdf'], capture_output=True, check=True).stdout); before = [wm(p) for p in d]
        if job == 'marks':
            for p in d:
                for l in p.get_links(): p.delete_link(l)
                R = []
                for b in p.get_text('rawdict')['blocks']:
                    for l in b.get('lines', []):
                        c = [q for s in l['spans'] for q in s['chars']]; t = ''.join(q['c'] for q in c)
                        for m in re.finditer(r'\[\d\]', t): R.append(rect(fitz.Rect(c[m.start()]['bbox']) | fitz.Rect(c[m.end() - 1]['bbox'])))
                if R: cut(p, [r + (0, 0, 0, 3) for r in R], fitz.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED)
        else:
            for i, key, new, size in job:
                p = d[i - 1]; l = line(p, key)
                if isinstance(new, str):   # one phrase inside a line: rewrite the line from the phrase on
                    r = p.search_for(key, clip=fitz.Rect(l['bbox']) + (0, -2, 0, 2))[0]; full = ''.join(s['text'] for s in l['spans']); tail = full[full.index(key):].rstrip().replace(key, size)
                    y = l['spans'][-1]['origin'][1]; cut(p, [fitz.Rect(r.x0 + .5, r.y0 + 3, l['bbox'][2], r.y1 - 3)]); put(p, r.x0, y, [('r', tail, BL)], 12)
                else:
                    x, y = l['spans'][0]['origin']; cut(p, [rect(l['bbox'])])
                    if new: put(p, x, y, new, size)
        for p, w in zip(d, before): rewater(p, w)
        d.subset_fonts(); d.save(out / f'{n}.pdf', garbage=3, deflate=True)
        print(n, len(d), 'pages', (out / f'{n}.pdf').stat().st_size // 1024, 'KB', 'watermark', [len(w) for w in before] == [len(wm(p)) for p in d], 'marks', sum(len(re.findall(r'\[\d\]', p.get_text())) for p in d))
