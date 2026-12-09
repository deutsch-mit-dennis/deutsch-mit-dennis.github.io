# Arbeitsblatt A1–A2: Die Uhrzeit – offiziell und im Alltag
# Aufruf aus dem Repo-Wurzelordner: python3 tools/pdf/arbeitsblaetter/uhrzeit-offiziell-und-im-alltag.py
# Clocks use the same geometry as DM.clockSvg (site.js), so the sheet looks like the website.
import math, os, sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from arbeitsblatt_lib import *
from arbeitsblatt_lib import LINE, MUTED, INK, fallback
from reportlab.lib.colors import HexColor, white
from reportlab.platypus import Flowable, Table, TableStyle
from reportlab.lib.styles import ParagraphStyle

SLUG = "uhrzeit-offiziell-und-im-alltag"
TITLE = "Die Uhrzeit – offiziell und im Alltag"
LEVEL = "A1–A2"
HAND_RED = HexColor("#d7263d")
B = lambda t: f'<b><font color="#2341B5">{t}</font></b>'
st["c10"] = ParagraphStyle("c10", parent=st["cell"], fontSize=10, leading=13)
st["tag"] = ParagraphStyle("tag", parent=st["cell"], fontName="Atk-B", fontSize=9.5, leading=12, textColor=MUTED)
st["lbl"] = ParagraphStyle("lbl", parent=st["cell"], fontName="Atk-B", fontSize=11, leading=14, alignment=1)
st["hand_s"] = ParagraphStyle("hand_s", parent=st["hand"], fontSize=13, leading=15)

# ---------- time words (used to check the hand-written answers below) ----------
_W = "null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split()
_T = {20: "zwanzig", 30: "dreißig", 40: "vierzig", 50: "fünfzig"}


def num(n):
    if n < 20:
        return _W[n]
    t, u = divmod(n, 10)
    return _T[t * 10] if not u else ("ein" if u == 1 else _W[u]) + "und" + _T[t * 10]


def official(h, m):
    hw = "ein" if h == 1 else num(h)
    return f"{hw} Uhr" + (f" {num(m)}" if m else "")


def everyday(h, m):
    h12 = h % 12 or 12
    nx = h12 % 12 + 1
    H, N = num(h12), num(nx)
    return {0: H, 5: f"fünf nach {H}", 10: f"zehn nach {H}", 15: f"Viertel nach {H}", 20: f"zwanzig nach {H}",
            25: f"fünf vor halb {N}", 30: f"halb {N}", 35: f"fünf nach halb {N}", 40: f"zwanzig vor {N}",
            45: f"Viertel vor {N}", 50: f"zehn vor {N}", 55: f"fünf vor {N}"}[m]


def hm(t):
    h, m = map(int, t.split(":"))
    return h, m


# ---------- clock drawing: same numbers as DM.clockSvg (viewBox 0 0 100 100) ----------
def hand_points(time):
    """Hand end points in SVG coordinates – identical formula to DM.clockSvg."""
    h, m = hm(time)
    ha, ma = ((h % 12) + m / 60) * 30, m * 6
    r = math.radians
    return ((50 + 24 * math.sin(r(ha)), 50 - 24 * math.cos(r(ha))),
            (50 + 36 * math.sin(r(ma)), 50 - 36 * math.cos(r(ma))))


class Clock(Flowable):
    def __init__(self, time=None, size=28 * mm, numbers=False):
        super().__init__()
        self.time, self.size, self.numbers = time, size, numbers
        self.width = self.height = size

    def wrap(self, *a):
        return self.size, self.size

    def draw(self):
        c, k = self.canv, self.size / 100.0
        P = lambda x, y: (x * k, (100 - y) * k)  # SVG (y down) -> PDF (y up)
        c.saveState()
        c.setStrokeColor(INK); c.setFillColor(white); c.setLineWidth(3 * k)
        c.circle(*P(50, 50), 47 * k, stroke=1, fill=1)
        c.setLineCap(1)
        for i in range(12):
            a = math.radians(i * 30)
            r1 = 40 if i % 3 else 36
            c.setLineWidth((1.5 if i % 3 else 3) * k)
            c.line(*P(50 + r1 * math.sin(a), 50 - r1 * math.cos(a)), *P(50 + 44 * math.sin(a), 50 - 44 * math.cos(a)))
        if self.numbers:  # small helper numbers 12 · 3 · 6 · 9 for the empty dials
            c.setFillColor(MUTED); c.setFont("Atk", 9 * k)
            for i, t in ((0, "12"), (3, "3"), (6, "6"), (9, "9")):
                a = math.radians(i * 30)
                x, y = P(50 + 29 * math.sin(a), 50 - 29 * math.cos(a))
                c.drawCentredString(x, y - 3.2 * k, t)
        if self.time:
            (hx, hy), (mx, my) = hand_points(self.time)
            c.setStrokeColor(INK); c.setLineWidth(5 * k); c.line(*P(50, 50), *P(hx, hy))
            c.setStrokeColor(HAND_RED); c.setLineWidth(3 * k); c.line(*P(50, 50), *P(mx, my))
        c.setFillColor(INK); c.circle(*P(50, 50), 3.5 * k, stroke=0, fill=1)
        c.restoreState()


def grid(rows, widths, pad=3, lines_below=True, valign="TOP"):
    t = Table(rows, colWidths=[w * mm for w in widths])
    style = [("VALIGN", (0, 0), (-1, -1), valign), ("TOPPADDING", (0, 0), (-1, -1), pad),
             ("BOTTOMPADDING", (0, 0), (-1, -1), pad), ("LEFTPADDING", (0, 0), (-1, -1), 3), ("RIGHTPADDING", (0, 0), (-1, -1), 3)]
    if lines_below:
        style.append(("LINEBELOW", (0, 0), (-1, -1), 0.4, LINE))
    t.setStyle(TableStyle(style))
    return t


def write_line(label, width, filled=None):
    """'offiziell: ________' – a label and a writing line (or the handwritten example)."""
    t = Table([[R(label, "tag"), R(filled, "hand_s") if filled else ""]], colWidths=[18 * mm, width - 18 * mm], rowHeights=[8 * mm])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "BOTTOM"), ("LINEBELOW", (1, 0), (1, 0), 0.6, MUTED),
                           ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
    return t


# ================================ CONTENT ================================
# Übung 1: clocks to read – (time, part of day, official, everyday). First row = worked example.
U1 = [
    ("9:30", "morgens", "neun Uhr dreißig", "halb zehn"),
    ("7:00", "morgens", "sieben Uhr", "sieben"),
    ("11:15", "vormittags", "elf Uhr fünfzehn", "Viertel nach elf"),
    ("14:30", "nachmittags", "vierzehn Uhr dreißig", "halb drei"),
    ("18:45", "abends", "achtzehn Uhr fünfundvierzig", "Viertel vor sieben"),
    ("13:00", "mittags", "dreizehn Uhr", "eins"),
    ("16:25", "nachmittags", "sechzehn Uhr fünfundzwanzig", "fünf vor halb fünf"),
    ("21:50", "abends", "einundzwanzig Uhr fünfzig", "zehn vor zehn"),
]
# Übung 2: draw the hands – (shown text, time on the dial)
U2 = [
    ("halb acht", "7:30"),
    ("15:15", "3:15"),
    ("Viertel vor neun", "8:45"),
    ("zwölf Uhr zehn", "12:10"),
    ("fünf nach halb drei", "2:35"),
    ("19:40", "7:40"),
]
# Übung 3: match – left official (number), right everyday (letter)
U3_LEFT = ["18:45", "7:30", "12:30", "20:15", "10:50", "17:35", "23:55", "13:20"]
U3_RIGHT = [("A", "halb acht", "7:30"), ("B", "fünf vor zwölf", "23:55"), ("C", "Viertel vor sieben", "18:45"),
            ("D", "zehn vor elf", "10:50"), ("E", "halb eins", "12:30"), ("F", "zwanzig nach eins", "13:20"),
            ("G", "Viertel nach acht", "20:15"), ("H", "fünf nach halb sechs", "17:35")]
# Übung 4: gap sentences – (situation, sentence with ___, solution)
U4 = [
    ("Beim Arzt: „Ihr Termin ist am Montag um 8:15 Uhr.“",
     "Zu Hause sagst du: „Ich muss am Montag um ___ zum Arzt.“", "Viertel nach acht"),
    ("Am Bahnhof hörst du: „Der Zug nach Köln fährt heute um siebzehn Uhr dreißig.“",
     "Du sagst: „Der Zug fährt um ___.“", "halb sechs"),
    ("Im Kursplan steht: Deutschkurs 8:30–12:45 Uhr.",
     "Du erklärst: „Der Kurs geht von ___ bis ___.“", "halb neun · Viertel vor eins"),
    ("Dein Bus kommt um 19:55 Uhr an. Eine Freundin fragt: „Wann bist du da?“",
     "Du antwortest: „Ich bin um ___ da.“", "fünf vor acht"),
    ("Ein Brief vom Amt: „Bitte kommen Sie am Donnerstag um 10:40 Uhr.“",
     "Du sagst: „Ich habe am Donnerstag um ___ einen Termin.“", "zwanzig vor elf <font color=\"#566078\">(oder: zehn nach halb elf)</font>"),
    ("Ein Kollege sagt: „Wir treffen uns um halb drei am Nachmittag.“",
     "Du schreibst in deinen Kalender (offiziell, mit Zahlen): ___ Uhr", "14:30"),
]

# --- self-check: every hand-written answer must match the rules above ---
for t, _, o, e in U1:
    h, m = hm(t)
    assert official(h, m) == o, (t, official(h, m), o)
    assert everyday(h, m) == e, (t, everyday(h, m), e)
for txt, t in U2:
    h, m = hm(t)
    assert txt in (everyday(h, m), official(h, m), f"{(h + 12) % 24}:{m:02d}", t, f"{h + 12}:{m:02d}"), (txt, t)
for letter, e, t in U3_RIGHT:
    assert everyday(*hm(t)) == e, (letter, e, t)
assert sorted(U3_LEFT) == sorted(t for _, _, t in U3_RIGHT)

# ================================ STORY ================================
s = [
    R("A1–A2 · Wortschatz und Grammatik · Arbeitsblatt", "kick"),
    R(TITLE, "h1"),
    R("Im Radio, am Bahnhof und im Brief vom Arzt hörst du die <b>offizielle</b> Uhrzeit. "
      "Mit Familie und Freunden sagst du sie meistens <b>im Alltag</b>: mit „Viertel“, „halb“, „nach“, „vor“.", "lead"),
]

# ---------- Regel-Box ----------
rule_rows = [
    ["<b>Uhr</b>", "<b>offiziell</b> (Radio, Bahn, Termin)", "<b>im Alltag</b> (Familie, Freunde)"],
    ["9:30", "neun Uhr dreißig", B("halb zehn")],
    ["14:15", "vierzehn Uhr fünfzehn", f"{B('Viertel nach')} zwei"],
    ["18:45", "achtzehn Uhr fünfundvierzig", f"{B('Viertel vor')} sieben"],
    ["7:05", "sieben Uhr fünf", f"fünf {B('nach')} sieben"],
    ["17:35", "siebzehn Uhr fünfunddreißig", f"fünf {B('nach halb')} sechs"],
    ["13:00 / 1:00", "dreizehn Uhr / <b>ein</b> Uhr", f"{B('eins')} <font color=\"#566078\">(oder: ein Uhr)</font>"],
]
rule_tab = table(rule_rows, [26, 66, 70])
rule_tab.setStyle(TableStyle([("TOPPADDING", (0, 0), (-1, -1), 2.5), ("BOTTOMPADDING", (0, 0), (-1, -1), 2.5)]))
merk = [
    R("<b>Offiziell:</b> 24 Stunden. Erst die Stunde, dann „Uhr“, dann die Minuten. Nach 12 zählt man weiter: dreizehn, vierzehn … dreiundzwanzig Uhr.", "c10"),
    R("<b>Im Alltag:</b> 12 Stunden. <b>halb zehn</b> = 9:30 – die halbe Stunde <b>vor</b> zehn. Denk an die <b>nächste</b> Stunde! "
      "Wenn nötig, sagt man dazu: morgens, vormittags, mittags, nachmittags, abends, nachts.", "c10"),
    R("<b>Achtung:</b> Es ist <b>ein Uhr</b>. Oder: Es ist <b>eins</b>. Aber nie: „eins Uhr“. · Für „Wann?“ sagt man <b>um</b>: um halb zehn.", "c10"),
]
s += [
    R("Die Regel", "h2"),
    box([rule_tab, Spacer(1, 4)] + merk, SOFT, None),
    Spacer(1, 3),
    R(fallback("Gut zu wissen: Für :20 und :40 hört man auch „zehn vor halb“ und „zehn nach halb“. "
               "In Teilen von Ost- und Süddeutschland sagt man auch „viertel drei“ (= 2:15) und „dreiviertel drei“ (= 2:45)."), "small"),
]


# ---------- Übung 1: Uhren lesen ----------
def u1_cell(i, item):
    t, day, o, e = item
    w = 56 * mm
    lab = "Beispiel" if i == 0 else f"{i}."
    right = [R(f"<b>{lab}</b>  <font color=\"#566078\">{day}</font>", "c10"),
             write_line("offiziell:", w, o if i == 0 else None),
             write_line("im Alltag:", w, e if i == 0 else None)]
    inner = Table([[Clock(t, 25 * mm), right]], colWidths=[30 * mm, w + 1 * mm])
    inner.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                               ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0),
                               ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    return inner


cells = [u1_cell(i, it) for i, it in enumerate(U1)]
u1 = grid([cells[k:k + 2] for k in range(0, len(cells), 2)], [87, 87], pad=3)
s += [
    KeepTogether(task(1, "Wie spät ist es?",
                      "Schau die Uhr an. Schreib die Uhrzeit zweimal: offiziell (24 Stunden) und im Alltag. "
                      "Das Wort neben der Nummer hilft dir: morgens, nachmittags, abends …", 1) + [u1]),
    PageBreak(),
]

# ---------- Übung 2: Zeiger einzeichnen ----------
u2_cells = []
for i, (txt, t) in enumerate(U2, 1):
    u2_cells.append([R(f"{i}.  <b>{txt}</b>", "lbl"), Spacer(1, 3), Clock(None, 36 * mm, numbers=True)])
u2 = Table([u2_cells[:3], u2_cells[3:]], colWidths=[58 * mm] * 3)
u2.setStyle(TableStyle([("ALIGN", (0, 0), (-1, -1), "CENTER"), ("VALIGN", (0, 0), (-1, -1), "TOP"),
                        ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 8)]))
s += [KeepTogether(task(2, "Zeichne die Zeiger ein",
                        "Der <b>kurze</b> Zeiger zeigt die Stunde, der <b>lange</b> Zeiger zeigt die Minuten. "
                        "Achtung: Bei „halb acht“ steht der kurze Zeiger <b>zwischen</b> 7 und 8.", 1) + [u2])]

# ---------- Übung 3: Zuordnen ----------
rows = [["<b>offiziell</b>", "", "<b>im Alltag</b>"]]
for i, t in enumerate(U3_LEFT):
    h, m = hm(t)
    L, txt, _ = U3_RIGHT[i]
    rows.append([f"<b>{i + 1}.</b>  {t} Uhr  <font color=\"#566078\">({official(h, m)})</font>",
                 R('<font name="Sym" color="#8A93A8">☐</font>', "c10"), f"<b>{L}</b>  {txt}"])
u3 = table(rows, [96, 10, 68])
s += [
    Spacer(1, 4),
    KeepTogether(task(3, "Was passt zusammen?",
                      "Lies die offizielle Uhrzeit links. Welche Alltagsform rechts passt? Schreib den Buchstaben ins Kästchen.", 2)
                 + [u3]),
]

# ---------- Übung 4: Lückensätze ----------
u4_rows = []
for i, (sit, sent, _) in enumerate(U4, 1):
    u4_rows.append([R(f"<b>{i}.</b>", "cell"),
                    [R(sit, "c10"), Spacer(1, 2), R(sent.replace("___", '<font color="#8A93A8">________________</font>'), "c10")]])
u4 = grid(u4_rows, [8, 166], pad=5)
s += [
    PageBreak(),
    KeepTogether(task(4, "Termin, Zug, Kurs: Sag es im Alltag",
                      "Lies die Situation. Ergänze die Uhrzeit so, wie man sie im Alltag sagt. "
                      "In Satz 6 ist es umgekehrt: Schreib die offizielle Uhrzeit mit Zahlen.", 2) + [u4]),
]

# ---------- Übung 5: Sprechen ----------
redemittel = box([
    R("<b>Fragen</b>: Wie spät ist es? · Wie viel Uhr ist es? · Wann …? · Um wie viel Uhr …? · Von wann bis wann …?", "c10"),
    R("<b>Antworten</b>: Es ist halb zehn. · Um Viertel nach drei. · Von acht bis halb eins. · Ich weiß es nicht genau, ungefähr um sieben.", "c10"),
], NOTE, GELB)
cards = Table([
    [R("<b>Person A</b> liest vor:", "c10"), R("<b>Person B</b> liest vor:", "c10")],
    [R("06:45 · 12:30 · 15:10 · 19:25 · 22:00", "c10"), R("07:15 · 11:35 · 13:50 · 17:20 · 23:30", "c10")],
], colWidths=[87 * mm, 87 * mm])
cards.setStyle(TableStyle([("BOX", (0, 0), (0, -1), 0.6, LINE), ("BOX", (1, 0), (1, -1), 0.6, LINE),
                           ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                           ("LEFTPADDING", (0, 0), (-1, -1), 8)]))
plan_rows = [["<b>Mein Tag</b>", "<b>Ich</b> (Uhrzeit)", "<b>Mein Partner / meine Partnerin</b>"]]
for a in ["aufstehen", "frühstücken", "aus dem Haus gehen", "zu Mittag essen", "Feierabend haben / nach Hause kommen", "ins Bett gehen"]:
    plan_rows.append([a, "", ""])
plan = Table([[R(c, "cell") for c in r] for r in plan_rows], colWidths=[74 * mm, 40 * mm, 60 * mm],
             rowHeights=[None] + [9 * mm] * (len(plan_rows) - 1))
plan.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("BACKGROUND", (0, 0), (-1, 0), SOFT),
                          ("GRID", (0, 0), (-1, -1), 0.5, LINE)]))
dlg = box([
    R("<b>A:</b> Wann stehst du auf?   <b>B:</b> Um Viertel vor sieben. Und du?", "c10"),
    R("<b>A:</b> Ich stehe um halb sieben auf. Wann gehst du aus dem Haus?   <b>B:</b> Ungefähr um zwanzig nach sieben.", "c10"),
], SOFT, None)
s += [
    Spacer(1, 6),
    KeepTogether(task(5, "Sprechen: Wie spät ist es? – Wann …?",
                      "Arbeitet zu zweit. Teil a: A sagt eine Uhrzeit offiziell. B sagt sie im Alltag. Dann tauscht ihr.", 3)
                 + [redemittel, Spacer(1, 5), cards]),
    Spacer(1, 6),
    KeepTogether([R("<b>Teil b:</b> Schreib zuerst deine Uhrzeiten in die Tabelle. Dann frag deinen Partner oder deine Partnerin "
                    "und schreib die Antworten auf. Sprecht im Alltag – so wie im Beispiel.", "p"),
                  dlg, Spacer(1, 4), plan]),
]

# ================================ LÖSUNGEN ================================
L1 = "<br/>".join(f"<b>{i}.</b> {t} – {o} / {e}" for i, (t, _, o, e) in enumerate(U1[1:], 1))
sol_clocks = []
for i, (txt, t) in enumerate(U2, 1):
    sol_clocks.append([R(f"{i}. {txt}", "small"), Clock(t, 26 * mm, numbers=True), R(f"<b>{t}</b>", "small")])
sc = Table([sol_clocks[:3], sol_clocks[3:]], colWidths=[52 * mm] * 3)
sc.setStyle(TableStyle([("ALIGN", (0, 0), (-1, -1), "CENTER"), ("VALIGN", (0, 0), (-1, -1), "TOP"),
                        ("LEFTPADDING", (0, 0), (-1, -1), 1), ("RIGHTPADDING", (0, 0), (-1, -1), 1)]))
for row in sol_clocks:
    for p in (row[0], row[2]):
        p.style = ParagraphStyle("sc", parent=st["small"], alignment=1)
L3 = " · ".join(f"<b>{i}</b>&nbsp;{next(L for L, _, tt in U3_RIGHT if tt == t)}" for i, t in enumerate(U3_LEFT, 1))
L4 = "<br/>".join(f"<b>{i}.</b> {sol}" for i, (_, _, sol) in enumerate(U4, 1))
s += [
    PageBreak(),
    R('Lösungen <font size="10" color="#566078">– erst üben, dann nachschauen!</font>', "h2"),
    box([R("<b>Übung 1</b> (offiziell / im Alltag):", "c10"), R(L1, "c10"),
         R('<font color="#566078">Statt „sieben“ und „eins“ ist auch „sieben Uhr“ und „ein Uhr“ richtig.</font>', "small")],
        HELLGRUEN, GRUEN),
    Spacer(1, 6),
    box([R("<b>Übung 2</b> – so stehen die Zeiger (kurz = Stunde, lang und rot = Minuten):", "c10"), Spacer(1, 3), sc,
         R('<font color="#566078">15:15 und 19:40: Auf der Uhr gibt es nur 12 Stunden – 15:15 sieht aus wie 3:15, 19:40 wie 7:40.</font>', "small")],
        HELLGRUEN, GRUEN),
    Spacer(1, 6),
    box([R(f"<b>Übung 3:</b> {L3}", "c10")], HELLGRUEN, GRUEN),
    Spacer(1, 6),
    box([R("<b>Übung 4:</b>", "c10"), R(L4, "c10")], HELLGRUEN, GRUEN),
    Spacer(1, 6),
    box([R("<b>Übung 5 a</b> (A): Viertel vor sieben · halb eins · zehn nach drei · fünf vor halb acht · zehn (Uhr). "
           "(B): Viertel nach sieben · fünf nach halb zwölf · zehn vor zwei · zwanzig nach fünf (oder: zehn vor halb sechs) · halb zwölf.", "c10"),
         R('<font color="#566078">Teil b: Eure Antworten sind persönlich – wichtig ist „um“ vor der Uhrzeit: um halb sieben.</font>', "small")],
        HELLGRUEN, GRUEN),
    Spacer(1, 10),
    R("Tipp: Schau heute fünfmal auf die Uhr und sag die Zeit leise auf Deutsch – einmal offiziell, einmal im Alltag. – Dennis", "hand"),
]

# check Übung 5a solutions against the rules
_5a = {"06:45": "Viertel vor sieben", "12:30": "halb eins", "15:10": "zehn nach drei", "19:25": "fünf vor halb acht",
       "22:00": "zehn", "07:15": "Viertel nach sieben", "11:35": "fünf nach halb zwölf", "13:50": "zehn vor zwei",
       "17:20": "zwanzig nach fünf", "23:30": "halb zwölf"}
for t, e in _5a.items():
    assert everyday(*hm(t)) == e, (t, e)

if __name__ == "__main__":
    build(SLUG, TITLE, LEVEL, s)
