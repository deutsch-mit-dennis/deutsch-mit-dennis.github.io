"""Replaces the old address in the footer of finished PDFs: deutsch-mit-dennis.github.io -> deutsch-mit-dennis.de.
Only the footer text (Helvetica 7.5 pt, right aligned) is changed, everything else stays as it is.
Run in the repo folder:  python3 tools/pdf/fix_footer_address.py material/arbeitsblaetter/<name>.pdf ..."""
import re, sys
from concurrent.futures import ProcessPoolExecutor
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, StreamObject
from reportlab.pdfbase.pdfmetrics import stringWidth

OLD, NEW = 'created by D.Prudnikau · deutsch-mit-dennis.github.io', 'created by D.Prudnikau · deutsch-mit-dennis.de'
SHIFT = stringWidth(OLD, 'Helvetica', 7.5) - stringWidth(NEW, 'Helvetica', 7.5)   # keep the right edge
# the footer was written by two programs: as hex text ("/helv") and as escaped text by reportlab ("\\055" = "-")
HEX = re.compile(rb'1 0 0 1 ([\d.]+) 12 Tm(\s*/helv 7\.5 Tf[^\[]*\[<)' + OLD.encode('cp1252').hex().encode() + rb'(>\])', re.I)
CHAR = lambda c: rb'(?:' + re.escape(c.encode('cp1252')) + rb'|\\' + b'%03o' % c.encode('cp1252')[0] + rb')'
ESC = re.compile(rb'1 0 0 1 ([\d.]+) 12 Tm(\s*\()' + b''.join(map(CHAR, OLD)) + rb'(\)\s*Tj)')
NEW_ESC = b''.join(c.encode() if c.isalnum() or c == ' ' else b'\\%03o' % c.encode('cp1252')[0] for c in NEW)


def footers(page): return page.extract_text().count(OLD)


def fix(path):
    w, n = PdfWriter(clone_from=path), 0
    w.pdf_header = PdfReader(path).pdf_header   # pypdf would write 1.3
    want = sum(footers(p) for p in w.pages)
    for page in w.pages:
        content = page.get_contents()
        data = b'' if content is None else content.get_data()   # not "if content": a stream without entries is falsy
        k = 0
        for rx, text in ((HEX, NEW.encode('cp1252').hex().encode()), (ESC, NEW_ESC)):
            data, c = rx.subn(lambda m: b'1 0 0 1 %.4f 12 Tm' % (float(m[1]) + SHIFT) + m[2] + text + m[3], data); k += c
        if k:
            s = StreamObject(); s.set_data(data)
            page[NameObject('/Contents')] = w._add_object(s.flate_encode()); n += k
    if n != want or any(footers(p) for p in w.pages): return f'NOT CHANGED {path}: {want} footers, {n} matched'
    if n: w.compress_identical_objects(remove_unreferenced=True); w.write(path)
    return f'{path}: {n} footers'


if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex: res = list(ex.map(fix, sys.argv[1:]))
    print('\n'.join(res)); sys.exit(any(r.startswith('NOT') for r in res))
