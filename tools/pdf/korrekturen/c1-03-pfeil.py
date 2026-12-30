"""One-off fix (2026-12-30): missing arrow in material/lieder/c1-03-wandel-wird-gemacht.pdf, page 1 (no source file for this sheet)."""
import subprocess, fitz
N = 'material/lieder/c1-03-wandel-wird-gemacht.pdf'
d = fitz.open('pdf', subprocess.run(['git', 'show', f'de683ea0:{N}'], capture_output=True, check=True).stdout); p = d[0]
r = [fitz.Rect(q['bbox']) for b in p.get_text('rawdict')['blocks'] for l in b.get('lines', []) for s in l['spans'] for q in s['chars'] if q['c'] == '\x00']
assert len(r) == 1; r = r[0]; y = (r.y0 + r.y1) / 2 + .8
p.add_redact_annot(r + (.3, 3, -.3, -3), fill=False); p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE)
c = (.09, .125, .21); x0, x1 = r.x0 - 1, r.x0 + 6.5   # drawn arrow, fits the gap
p.draw_line((x0, y), (x1, y), color=c, width=.8); p.draw_line((x1 - 2.4, y - 2), (x1, y), color=c, width=.8); p.draw_line((x1 - 2.4, y + 2), (x1, y), color=c, width=.8)
d.save(N, garbage=3, deflate=True)
