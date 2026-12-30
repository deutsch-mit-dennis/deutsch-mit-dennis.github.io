# Reading books "Holunderhof 7", "Café Komma" (ck-*, dialogue lines + phrase box) and "Fundbüro Gleis 9" (fb-*, story +
# dialogue + document boxes + one riddle inside every chapter) as PDF: material/lesebuch/<id>.pdf
# Cover, introduction + contents, 10 chapters (picture, text with footnotes at the bottom of the page,
# exercises after each chapter), all solutions (riddles with their reason) at the end. Watermark "created by D.Prudnikau" on every page.
# Data: lesebuch/<id>.json, pictures: assets/lesebuch/ (tools/make-lesebuch.py).
# Run in the repo folder:  py -X utf8 tools/pdf/build_lesebuch.py [id ...]
import io, json, os, re, sys, tempfile
from PIL import Image as PILImage
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arbeitsblatt_lib import (R, st, fallback, box, lines, _overlay, MARK, SITE, INK, TINTE, MUTED, LINE, SOFT, GRUEN, REPO,
                              ParagraphStyle, Paragraph, Spacer, Table, TableStyle, KeepTogether, PageBreak,
                              BaseDocTemplate, PageTemplate, Frame, A4, mm, PdfReader, PdfWriter, HexColor)
from reportlab.platypus import Image, Flowable
from reportlab.platypus.flowables import HRFlowable

SERIES = {   # id prefix ('' = no prefix) -> series line on the cover, sentence about this kind of book ("Über dieses Buch")
    '': ('Holunderhof 7 – Geschichten aus unserer Straße', ''),
    'ck': ('Café Komma – Gespräche an der Theke', 'Die Geschichten bestehen vor allem aus Dialogen: Vor jeder Zeile steht, wer spricht. '
           'Nach jedem Text finden Sie unter „So sagt man das“ nützliche Sätze für Ihren Alltag. '),
    'fb': ('Fundbüro Gleis 9 – Jedes Ding hat eine Geschichte', 'In jedem Kapitel wartet ein Rätsel: Lesen Sie bis zum Kasten „Raten Sie mit!“, überlegen Sie '
           'und lesen Sie erst dann weiter. Alle Hinweise stehen im Text. Nach jedem Text finden Sie unter „So sagt man das“ nützliche Sätze für Ihren Alltag. '),
    'fe': ('Neue Nachricht von Fehroog – Geschichten zum Mitlesen und Zurückschreiben', 'Alle zehn Kapitel gehören zu einer Geschichte. Sie lesen Chats, Zettel, E-Mails und Briefe '
           'und schreiben in den Übungen selbst zurück. In fünf Kapiteln wartet ein Rätsel im Kasten „Raten Sie mit!“: Überlegen Sie und lesen Sie erst dann weiter. Nach jedem Text finden Sie unter „So sagt man das“ nützliche Sätze für Ihren Alltag. '),
}
prefix = lambda i: i.split('-')[0] if '-' in i else ''
IDS = [(p + '-' if p else '') + lv for p in SERIES for lv in ('a1a2', 'b1', 'b2', 'c1')]
SAY = re.compile(r'^([^:()\[\]]{1,40}?)(?: \(([^)]{1,60})\))?: (.+)$')
OUT = os.path.join(REPO, 'material', 'lesebuch')
TMP = tempfile.mkdtemp()
FN = re.compile(r'\[\[([^|\]]+)\|([^\]]+)\]\]')
W, H = A4
LM = RM = 18 * mm; TM = 20 * mm; BM = 19 * mm
FW, FH = W - LM - RM, H - TM - BM
AI = 'Illustrationen: KI-generiert (Gemini). Alle Figuren und Orte sind erfunden.'
st['text'] = ParagraphStyle('text', parent=st['p'], fontSize=12, leading=17.5, spaceAfter=7)
st['note'] = ParagraphStyle('note', parent=st['p'], fontSize=9.3, leading=12, spaceAfter=1.5, leftIndent=12, firstLineIndent=-12)
st['title'] = ParagraphStyle('title', parent=st['h1'], fontSize=30, leading=35, alignment=1)
st['sub'] = ParagraphStyle('sub', parent=st['lead'], fontSize=14, leading=19, alignment=1)
st['center'] = ParagraphStyle('center', parent=st['small'], alignment=1)
st['doc'] = ParagraphStyle('doc', parent=st['p'], fontSize=11, leading=15, spaceAfter=0)
st['say'] = ParagraphStyle('say', parent=st['text'], spaceAfter=4.5, leftIndent=10, firstLineIndent=-10)
e = lambda t: fallback(str(t).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;'))


def jpg(src, maxw=1100):
    """WebP -> JPEG (embedded as is, keeps the PDF small)."""
    out = os.path.join(TMP, os.path.basename(src).replace('.webp', '.jpg'))
    im = PILImage.open(src).convert('RGB'); im.thumbnail((maxw, maxw)); im.save(out, 'JPEG', quality=80, optimize=True)
    return out, im.size


def pic(src, width, maxh=None):
    p, (w, h) = jpg(src)
    hh = width * h / w
    if maxh and hh > maxh: width, hh = maxh * w / h, maxh
    return Image(p, width=width, height=hh)


class Fill(Flowable):
    """Empty space of a fixed height (pushes the footnotes to the bottom of the page)."""
    def __init__(self, h): super().__init__(); self.h = max(0, h)
    def wrap(self, *a): return (0, self.h)
    def draw(self): pass


def doc_box(title, html_lines):
    """Document inside the story (note, letter, form): title with a dashed line, then the lines, on paper colour."""
    t = Table([[Paragraph(f'<font name="Atk-B">{e(title)}</font>', st['doc'])]] + [[Paragraph(h, st['doc'])] for h in html_lines], colWidths=[FW - 24])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), HexColor('#FFFDF5')), ('BOX', (0, 0), (-1, -1), 0.8, LINE),
                           ('LINEBELOW', (0, 0), (-1, 0), 0.7, LINE, 0, (3, 2)), ('LEFTPADDING', (0, 0), (-1, -1), 12), ('RIGHTPADDING', (0, 0), (-1, -1), 12),
                           ('TOPPADDING', (0, 0), (-1, -1), 2.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5), ('TOPPADDING', (0, 0), (-1, 0), 7),
                           ('BOTTOMPADDING', (0, 0), (-1, 0), 5), ('TOPPADDING', (0, 1), (-1, 1), 6), ('BOTTOMPADDING', (0, -1), (-1, -1), 9)]))
    return Boxed(t)


def riddle_box(r):
    fl = [R('Raten Sie mit!', 'h3'), R(f'<b>{e(r["q"])}</b>', 'p')] + \
         [R(f'<font name="Sym">☐</font>&nbsp; {"abcdefg"[j]}) {e(o)}', 'item') for j, o in enumerate(r['options'])] + \
         [R('Überlegen Sie, bevor Sie weiterlesen. Die Lösung mit Begründung steht am Ende des Buches.', 'small')]
    t = Table([[fl]], colWidths=[FW])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), SOFT), ('BOX', (0, 0), (-1, -1), 1.2, TINTE), ('LEFTPADDING', (0, 0), (-1, -1), 12),
                           ('RIGHTPADDING', (0, 0), (-1, -1), 12), ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 7)]))
    return Boxed(t)


class Boxed(Flowable):
    """Table with space above and below that counts in wrap() (the page layout below measures the flowables itself)."""
    GAP = 5
    def __init__(self, t): super().__init__(); self.t = t
    def wrap(self, w, h):
        self.width, self.th = self.t.wrap(w, h)
        return self.width, self.th + 2 * self.GAP
    def draw(self): self.t.drawOn(self.canv, (FW - self.width) / 2, self.GAP)


def chapter_pages(d, c):
    """Text pages of one chapter: paragraphs are not split; the footnotes of a page stand at its bottom."""
    out, notes_all, k = [], [], 0
    paras = []
    rid = c.get('riddle')
    for n, p in enumerate(c['paragraphs']):
        notes = []
        m0 = None if isinstance(p, dict) else SAY.match(p) if d.get('cast') else None
        who = None
        if m0 and m0.group(1) in d['cast']: who, dr, p = m0.group(1), m0.group(2), m0.group(3)
        def sub(m):
            nonlocal k
            k += 1; notes.append((k, m.group(1), m.group(2)))
            return f'{e(m.group(1))}<super><font color="#2341B5" size="8">{k}</font></super>'
        def rich(p):
            html, last = '', 0
            for m in FN.finditer(p):
                html += e(p[last:m.start()]) + sub(m); last = m.end()
            return html + e(p[last:])
        if isinstance(p, dict):
            paras.append((doc_box(p['doc'], [rich(l) for l in p['lines']]), notes))
            if rid and rid['after'] == n: paras.append((riddle_box(rid), []))
            continue
        html = rich(p)
        if who: html = f'<font name="Atk-B" color="#2341B5">{e(who)}</font>' + (f' <i>({e(dr)})</i>' if dr else '') + ': ' + html
        paras.append((Paragraph(html, st['say' if who else 'text']), notes))
        if rid and rid['after'] == n: paras.append((riddle_box(rid), []))
    head = [R(f'{e(d["title"])} · Niveau {e(d["level"])}', 'kick'), R(f'Kapitel {c["n"]}: {e(c["title"])}', 'h1'), Spacer(1, 3 * mm),
            pic(os.path.join(REPO, 'assets', 'lesebuch', f'{d["id"]}-k{c["n"]:02d}.webp'), FW, 105 * mm),
            R('KI-Bild (Gemini)', 'small'), Spacer(1, 3 * mm)]
    def hgt(fl): return sum(f.wrap(FW, FH)[1] + (f.style.spaceAfter + f.style.spaceBefore if isinstance(f, Paragraph) else 0) + (10 if isinstance(f, HRFlowable) else 0) for f in fl)
    def note_block(ns):
        if not ns: return []
        return [HRFlowable(width='35%', thickness=0.6, color=LINE, hAlign='LEFT', spaceBefore=4, spaceAfter=3)] + \
               [Paragraph(f'<font name="Atk-B" color="#2341B5">{n}</font>&nbsp; <b>{e(w)}</b>: {e(x)}', st['note']) for n, w, x in ns]
    page, pnotes, used = list(head), [], hgt(head)
    pages = []
    for i, (para, ns) in enumerate(paras):
        ph = para.wrap(FW, FH)[1] + st['text'].spaceAfter
        nh = hgt(note_block(pnotes + ns))
        if used + ph + nh > FH - 16 and len(page) > (len(head) if not pages else 0):
            pages.append((page, pnotes, used)); page, pnotes, used = [], [], 0
        page.append(para); pnotes = pnotes + ns; used += ph
    pages.append((page, pnotes, used))
    for j, (fl, ns, used) in enumerate(pages):
        nb = note_block(ns)
        last = j == len(pages) - 1
        out += fl + ([] if last else [Fill(FH - used - hgt(nb) - 14)]) + nb
        if not last: out.append(PageBreak())
    return out


def exercises(c):
    out = [Spacer(1, 5 * mm)]
    if c.get('phrases'):
        out += [KeepTogether([R('So sagt man das', 'h3')] + [R(f'<b>{e(q["phrase"])}</b> – {e(q["use"])}', 'item') for q in c['phrases']]), Spacer(1, 3 * mm)]
    for i, ex in enumerate(c['exercises']):
        blk = ([] if i else [R(f'Übungen zu Kapitel {c["n"]}', 'h2')]) + [R(f'Übung {i + 1} · {e(ex["task"])}', 'h3')]   # heading never alone at the end of a page
        for j, it in enumerate(ex['items']):
            if ex['type'] == 'mc':
                blk.append(R(f'{j + 1}. {e(it["q"])}', 'item'))
                blk += [R(f'&nbsp;&nbsp;&nbsp;&nbsp;{"abcdefg"[m]}) {e(o)}', 'item') for m, o in enumerate(it['options'])]
            elif ex['type'] == 'tf':
                blk.append(R(f'{j + 1}. {e(it["q"])} &nbsp; <font color="#566078">☐ richtig &nbsp; ☐ falsch</font>'.replace('☐', '<font name="Sym">☐</font>'), 'item'))
            elif ex['type'] == 'order':
                parts = re.split(r'\s+(?:–\s+)?(?=[A-H][:)]\s)', it['q'])
                blk += [R(e(s), 'item') for s in parts]
                blk.append(R('Reihenfolge: ' + ' – '.join(['____'] * len(parts)), 'item'))
            elif ex['type'] == 'gap':
                blk.append(R(f'{j + 1}. ' + e(it['q']).replace('___', '<font color="#8A93A8">______________</font>'), 'item'))
            else:
                blk.append(R(f'{j + 1}. {e(it["q"])}', 'item')); blk.append(lines(write_lines(ex['task'])))
        out.append(KeepTogether(blk))
    return out


def write_lines(task):
    """Writing lines for an open task: two per asked sentence ("4 bis 5 Sätze" -> 10), otherwise two."""
    m = re.search(r'(\d+) Sätze', task)
    return 2 * int(m.group(1)) if m else 2


def solutions(d):
    out = [PageBreak(), R('Lösungen', 'h1'), R('Bei Schreibaufgaben ist die Lösung nur ein Beispiel – andere passende Antworten sind auch richtig.', 'small')]
    for c in d['chapters']:
        blk = [R(f'Kapitel {c["n"]}: {e(c["title"])}', 'h2')]
        if c.get('riddle'):
            q = c['riddle']
            blk.append(R(f'<b>Rätsel:</b> {"abcdefg"[q["options"].index(q["answer"])]}) {e(q["answer"])}{"" if q["answer"][-1] in ".!?" else "."} {e(q["why"])}', 'item'))
        for i, ex in enumerate(c['exercises']):
            if ex['type'] == 'mc':
                a = '; '.join(f'{j + 1}. {"abcdefg"[it["options"].index(it["answer"])] if it["answer"] in it["options"] else ""}) {e(it["answer"])}' for j, it in enumerate(ex['items']))
            else:
                a = '; '.join(f'{j + 1}. {e(it["answer"])}' if len(ex['items']) > 1 else e(it['answer']).replace('\n', '<br/>') for j, it in enumerate(ex['items']))
            blk.append(R(f'<b>Übung {i + 1}:</b> {a}', 'item'))
        out += [KeepTogether(blk[:3])] + blk[3:]   # heading + first answers stay together, the rest may continue on the next page
    return out


def cover(d):
    img = pic(os.path.join(REPO, 'assets', 'lesebuch', f'{d["id"]}-cover.webp'), FW, 165 * mm)
    sname, about = SERIES[prefix(d['id'])]
    return [R(e(sname), 'center'), Spacer(1, 3 * mm), R(e(d['title']), 'title'),
            R(e(d['subtitle']), 'sub'), Spacer(1, 2 * mm), R(f'Lesebuch Deutsch · Niveau {e(d["level"])}', 'sub'), Spacer(1, 5 * mm),
            img, Spacer(1, 4 * mm), R(f'Dzianis Prudnikau · {SITE}', 'center'), R(AI, 'center'), PageBreak(),
            R('Über dieses Buch', 'h1'), R(e(d['intro']), 'text'),
            R(about + 'So lesen Sie dieses Buch: Schwierige Wörter haben eine kleine Zahl. Die Erklärung steht unten auf der Seite. '
              'Nach jedem Kapitel gibt es Übungen. Die Lösungen stehen am Ende des Buches. Online mit Erklärung zum Antippen: '
              f'{SITE}/lesen/buch/{d["id"]}/', 'p'),
            R('Inhalt', 'h2')] + [R(f'Kapitel {c["n"]}: {e(c["title"])}', 'item') for c in d['chapters']] + \
           [R('Lösungen', 'item'), Spacer(1, 6 * mm), R(AI, 'small'), R(f'Text und Übungen: Dzianis Prudnikau. Kostenlos für den Unterricht. {MARK}.', 'small'), PageBreak()]


def foot(c, doc, d):
    c.saveState(); c.setFont('Atk-B', 9); c.setFillColor(TINTE)
    c.drawString(LM, H - 12 * mm, 'Deutsch mit Dennis')
    c.setFont('Atk', 9); c.setFillColor(MUTED); c.drawRightString(W - RM, H - 12 * mm, f'{d["title"][:60]} · {d["level"]}')
    c.setStrokeColor(LINE); c.line(LM, H - 14 * mm, W - RM, H - 14 * mm); c.line(LM, 13.5 * mm, W - RM, 13.5 * mm)
    c.drawString(LM, 9 * mm, f'Seite {doc.page}')
    c.setFont('Atk-B', 9); c.setFillColor(TINTE); c.drawCentredString(W / 2, 9 * mm, SITE)
    c.setFont('Atk', 7.5); c.setFillColor(MUTED); c.drawRightString(W - RM, 9 * mm, f'{MARK} · Bilder: KI (Gemini)')
    c.restoreState()


def build(i):
    d = json.load(open(os.path.join(REPO, 'lesebuch', i + '.json'), encoding='utf-8'))
    story = cover(d)
    for c in d['chapters']:
        story += chapter_pages(d, c) + exercises(c) + [PageBreak()]
    story += solutions(d)[1:]
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, i + '.pdf'); tmp = path + '.raw.pdf'
    title = f'{d["title"]} – Lesebuch Deutsch {d["level"]}'
    doc = BaseDocTemplate(tmp, pagesize=A4, leftMargin=LM, rightMargin=RM, topMargin=TM, bottomMargin=BM, title=title, author='Dzianis Prudnikau', subject=MARK)
    doc.addPageTemplates([PageTemplate(id='p', frames=[Frame(LM, BM, FW, FH, id='f', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)], onPage=lambda c, dd: foot(c, dd, d))])
    doc.build(story)
    r = PdfReader(tmp); w = PdfWriter()
    for p in r.pages:
        p.merge_page(_overlay(float(p.mediabox.width), float(p.mediabox.height))); w.add_page(p)
    for p in w.pages: p.compress_content_streams()
    w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
    w.add_metadata({'/Title': f'{title} – Deutsch mit Dennis', '/Author': 'Dzianis Prudnikau', '/Creator': 'Deutsch mit Dennis', '/Subject': f'{MARK} · {AI}'})
    with open(path, 'wb') as f: w.write(f)
    os.remove(tmp)
    print(f'{path}: {len(r.pages)} Seiten, {os.path.getsize(path) // 1024} KB')


for i in (sys.argv[1:] or IDS):
    build(i)
