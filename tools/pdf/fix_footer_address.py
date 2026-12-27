"""Replaces the old address in the footer of finished PDFs: deutsch-mit-dennis.github.io -> deutsch-mit-dennis.de.
Only the footer text (Helvetica 7.5 pt, right aligned) is changed, everything else stays as it is.
Run in the repo folder:  python3 tools/pdf/fix_footer_address.py material/arbeitsblaetter/<name>.pdf ..."""
import re, sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, StreamObject
from reportlab.pdfbase.pdfmetrics import stringWidth

OLD, NEW = 'created by D.Prudnikau · deutsch-mit-dennis.github.io', 'created by D.Prudnikau · deutsch-mit-dennis.de'
SHIFT = stringWidth(OLD, 'Helvetica', 7.5) - stringWidth(NEW, 'Helvetica', 7.5)   # keep the right edge
HEX = OLD.encode('cp1252').hex().encode()
FOOT = re.compile(rb'1 0 0 1 ([\d.]+) 12 Tm(\s*/helv 7\.5 Tf[^\[]*\[<)' + HEX + rb'>\]', re.I)

for path in sys.argv[1:]:
    w, n = PdfWriter(clone_from=path), 0
    for page in w.pages:
        data = page.get_contents().get_data()
        new, k = FOOT.subn(lambda m: b'1 0 0 1 %.4f 12 Tm' % (float(m[1]) + SHIFT) + m[2] + NEW.encode('cp1252').hex().encode() + b'>]', data)
        if k:
            s = StreamObject(); s.set_data(new)
            page[NameObject('/Contents')] = w._add_object(s.flate_encode()); n += k
    left = sum('github.io' in (p.extract_text() or '') for p in w.pages)
    if left: sys.exit(f'{path}: {left} pages still show the old address, file not changed')
    if n: w.compress_identical_objects(remove_unreferenced=True); w.write(path)
    print(path, n, 'footers')
