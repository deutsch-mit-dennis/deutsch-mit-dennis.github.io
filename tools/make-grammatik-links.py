"""Build grammatik-links.js: the "Weiter mit diesem Thema" links shown at the end of every
grammar topic page (#grammatik/<id>, rendered by grammatik.js).

Run after adding songs, worksheets, games or grammar topics:
    py -X utf8 tools/make-grammatik-links.py

How the links are found (no filler: a topic without a good match simply gets fewer links):
  * song      - first song in lieder-data.js whose "grammar" field matches the topic's KW regex;
                an early match (= main grammar point of the song) and a close level win.
  * worksheet - first grammar worksheet in site-data.js whose title matches KW (closest level).
  * game / Erste-Schritte page / extra page - from the small manual table below.
  * PIN overrides any automatic pick (None = show nothing of that kind).
Every target is checked (song id, PDF file, game id, Erste-Schritte id); missing ones are dropped.
The next topic of the same theme is added at runtime by grammatik.js (it knows the themes).
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEVELS = ["A1", "A2", "B1", "B2", "C1"]

# topic id -> regex for songs (grammar field) and worksheets (title)
KW = {
    "a1-praesens": r"^Präsens|Vokalwechsel",
    "a1-haben-sein": r"sein \+ Adjektiv|haben \+ Akkusativ",
    "a1-fragen": r"Ja-/Nein-Fragen|W-Fragen",
    "artikel-genus": r"ein, mein, dein, kein|ein, eine, einen",
    "a1-plural": r"\bPlural",
    "a1-negation": r"kein/keine|\bkein\b",
    "a1-possessiv": r"Possessiv",
    "a1-trennbare-verben": r"Trennbare Verben|trennbares Verb",
    "a1-modalverben": r"Modalverben",
    "a1-imperativ": r"Imperativ",
    "a1-lokale-praepositionen": r"Lokale Präpositionen",
    "wortstellung": r"Position 1|Position 2|Satzklammer",
    "a1-konnektoren": r"Konjunktionen und",
    "a1-perfekt": r"\bPerfekt",
    "a2-trennbare-verben": r"Trennbare Verben|trennbares Verb|Trennbare und untrennbare",
    "a2-praeteritum-war-hatte": r"Präteritum von sein|war und hatte",
    "a2-dass-wenn": r"Nebensätze mit (wenn|weil und dass)|weil, dass, wenn",
    "a2-weil-denn": r"weil",
    "a2-komparativ": r"Komparativ",
    "a2-reflexive-verben": r"^Reflexive Verben \(",
    "a2-kasus": r"^Dativ|Dativ und Akkusativ",
    "personalpronomen": r"Personalpronomen",
    "a2-praepositionen-dativ-akkusativ": r"Präpositionen mit (Akkusativ|Dativ|mit, nach)",
    "a2-wechselpraepositionen": r"Wechselpräpositionen",
    "zeitangaben": r"am \+ Wochentag|im \+ Jahreszeit",
    "a2-adjektivendungen": r"Adjektivdeklination",
    "b1-relativsatz": r"Relativsätze",
    "b1-konjunktiv2": r"^Konjunktiv II",
    "b1-passiv": r"^Passiv (Präsens|Präteritum)|Passiv und Passiversatz",
    "b1-verben-praepositionen": r"Verben mit Präpositionen",
    "b1-praeteritum": r"Präteritum beim Erzählen",
    "plusquamperfekt": r"Plusquamperfekt",
    "b1-als-wenn": r"Nebensätze mit als",
    "futur": r"^Futur",
    "b1-genitiv": r"Präpositionen mit Genitiv",
    "infinitiv-zu": r"^Infinitiv mit zu",
    "b1-um-zu-damit": r"Finalsätze",
    "b2-indirekte-rede": r"indirekten Rede|Indirekte Rede",
    "b2-nominalisierung": r"^Nominalisierung|Nominalstil und Verbalstil",
    "b2-zweiteilige-konnektoren": r"Zweiteilige Konnektoren|sowohl",
    "b2-passiv-modalverb": r"Passiv mit Modalverb|Passiversatz",
    "b2-partizipialattribute": r"^Partizip I und|^Partizipialattribute",
    "uhrzeit": r"^Uhrzeit",
    "b1-indirekte-fragen": r"^Indirekte Fragen",
    "b1-obwohl-trotzdem": r"deshalb, deswegen, trotzdem|obwohl, trotzdem|weil, dass, wenn, obwohl",
    "a2-komposita": r"Komposita|zusammengesetzte Nomen",
    "rechtschreibung": r"Rechtschreibung|das oder dass",
}

# manual extras: games (spiele/<id>), Erste-Schritte topics, other site pages
GAME = {
    "artikel-genus": "artikel",
    "a1-plural": "memory",
    "a1-perfekt": "verben",
    "wortstellung": "satzbau",
    "a2-wechselpraepositionen": "wowohin",
    "a2-adjektivendungen": "endungen",
    "b2-nominalisierung": "b2-nominal",
    "b2-zweiteilige-konnektoren": "b2-konnektor",
    "a2-weil-denn": "b2-konnektor",
    "uhrzeit": "uhrzeit",
    "zeitangaben": "uhrzeit",
}
ES = {  # Erste Schritte (A0 word pages)
    "uhrzeit": "uhrzeit",
    "zeitangaben": "zeit",
    "a1-possessiv": "familie",
    "a1-praesens": "ich",
}
PAGE = {  # other existing pages: (href, icon, kind, label)
    "a1-trennbare-verben": ("#grammatik/a2-trennbare-verben", "▶", "Teil 2 (A2, mit Perfekt)", "Trennbare Verben 2: Ich bin aufgestanden."),
    "a2-trennbare-verben": ("#grammatik/a1-trennbare-verben", "◀", "Teil 1 (A1)", "Trennbare Verben: Ich stehe auf."),
    "a1-perfekt": ("#verben", "📋", "Liste", "Unregelmäßige Verben"),
    "b1-praeteritum": ("#verben", "📋", "Liste", "Unregelmäßige Verben"),
    "rechtschreibung": ("#diktat", "✍️", "Weiter üben", "Diktat: Hör zu und schreib richtig"),
}
# PIN: force a song id / worksheet file, or None to show no song / worksheet for that topic
PIN_SONG = {
    "c1-subjektive-modalverben": "c1-07-sie-soll-es-gewusst-haben",
    "c1-bedingung-ohne-wenn": "c1-10-sollte-das-display-leuchten",
    "c1-partizipialsaetze": "c1-11-am-fenster-sitzend",
    "a2-kasus": "a2-04-wir-feiern",
    "a2-weil-denn": "a2-02-beim-arzt",
    "artikel-genus": None,
    "a1-negation": "a1-03-familie",
    "a2-praepositionen-dativ-akkusativ": "a2-05-gleis-sieben",
}
PIN_SHEET = {
    "c1-subjektive-modalverben": None,
    "c1-bedingung-ohne-wenn": None,
    "c1-partizipialsaetze": None,
    "uhrzeit": "material/arbeitsblaetter/uhrzeiten-auf-einen-blick.pdf",  # main PDF already in the rule card
    "a2-kasus": "material/arbeitsblaetter/dativ-und-akkusativ-person-oder-sache-ersetzen.pdf",
    "a2-weil-denn": "material/arbeitsblaetter/nebensaetze-mit-weil-dass-wenn-obwohl.pdf",
}


def js_array(path, start_marker):
    s = (ROOT / path).read_text(encoding="utf-8")
    i = s.index(start_marker) + len(start_marker) - 1
    return s, i


def load_songs():
    s, i = js_array("lieder-data.js", ".songs = [")
    return json.JSONDecoder().raw_decode(s[i:])[0]


def load_sheets():
    s = (ROOT / "site-data.js").read_text(encoding="utf-8")
    out = []
    for m in re.finditer(r'\{"file":"(material/arbeitsblaetter/[^"]+\.pdf)","title":"([^"]+)","level":"([^"]+)"', s):
        if (ROOT / m.group(1)).exists():
            out.append({"file": m.group(1), "title": m.group(2), "level": m.group(3)})
    return out


def grammar_ids():
    s = (ROOT / "grammatik-data.js").read_text(encoding="utf-8")
    return [(m.group(1), m.group(2)) for m in re.finditer(r'^\s*id: "([^"]+)",\s*\n\s*level: "([^"]+)"', s, re.M)]


def game_ids():
    ids = set()
    for f in (ROOT / "spiele").glob("*.js"):
        s = f.read_text(encoding="utf-8")
        ids |= set(re.findall(r"id:\s*['\"]([a-z0-9-]+)['\"]\s*,\s*(?:cat:\s*['\"][a-z0-9]+['\"]\s*,\s*)?title:", s))
        m = re.search(r"const ID\s*=\s*['\"]([a-z0-9-]+)['\"]", s)
        if m:
            ids.add(m.group(1))
        ids |= set(re.findall(r"register\(\{\s*id:\s*['\"]([a-z0-9-]+)['\"]", s))
    return ids


def game_titles():
    t = {}
    for f in (ROOT / "spiele").glob("*.js"):
        s = f.read_text(encoding="utf-8")
        cid = re.search(r"const ID\s*=\s*['\"]([a-z0-9-]+)['\"]", s)
        for m in re.finditer(r"register\(\{(.{0,400}?)title:\s*['\"]([^'\"]+)['\"]", s, re.S):
            mid = re.search(r"id:\s*(?:['\"]([a-z0-9-]+)['\"]|ID)", m.group(1))
            if mid:
                gid = mid.group(1) or (cid and cid.group(1))
                if gid:
                    t[gid] = m.group(2)
    return t


def es_titles():
    s = (ROOT / "erste-schritte-data.js").read_text(encoding="utf-8")
    return dict(re.findall(r'^\s{8}id: "([^"]+)",[\s\S]{0,200}?\n\s{8}title: "([^"]+)"', s, re.M))


def lv(x):
    return LEVELS.index(x) if x in LEVELS else 2


def best(items, rx, level, text_key):
    pick, score = None, None
    for it in items:
        m = re.search(rx, it[text_key])
        if not m:
            continue
        d = lv(it["level"]) - lv(level)
        if d > 1 or d < -1:  # far too hard or too easy: not a good pair
            continue
        sc = m.start() + 40 * abs(d) + (10 if d > 0 else 0)
        if score is None or sc < score:
            pick, score = it, sc
    return pick


def main():
    songs, sheets = load_songs(), load_sheets()
    song_by = {s["id"]: s for s in songs}
    sheet_by = {s["file"]: s for s in sheets}
    games, gtitles, es = game_ids(), game_titles(), es_titles()
    out, report = {}, []
    for tid, level in grammar_ids():
        links = []
        rx = KW.get(tid)
        song = song_by.get(PIN_SONG[tid]) if tid in PIN_SONG and PIN_SONG[tid] else (None if tid in PIN_SONG else (best(songs, rx, level, "grammar") if rx else None))
        if song:
            links.append([f"#lieder/{song['id']}", "🎵", "Lied zum Thema", song["title"]])
        g = GAME.get(tid)
        if g and g in games and g in gtitles:
            links.append([f"#spiele/{g}", "🎮", "Lernspiel", gtitles[g]])
        sheet = sheet_by.get(PIN_SHEET[tid]) if tid in PIN_SHEET and PIN_SHEET[tid] else (None if tid in PIN_SHEET else (best(sheets, rx, level, "title") if rx else None))
        if sheet is None and tid in PIN_SHEET and PIN_SHEET[tid] and (ROOT / PIN_SHEET[tid]).exists():
            sheet = {"file": PIN_SHEET[tid], "title": Path(PIN_SHEET[tid]).stem.replace("-", " ").capitalize()}
        if sheet:
            links.append([sheet["file"], "📄", "Arbeitsblatt (PDF)", sheet["title"]])
        e = ES.get(tid)
        if e and e in es:
            links.append([f"#erste-schritte/{e}", "👣", "Wörter mit Bildern", es[e]])
        if tid in PAGE:
            href, icon, kind, label = PAGE[tid]
            links.append([href, icon, kind, label])
        if links:
            out[tid] = links[:4]
        report.append(f"{tid:36} {len(links)}  " + " | ".join(l[3][:28] for l in links[:4]))
    body = json.dumps(out, ensure_ascii=False, separators=(",", ":"))
    (ROOT / "grammatik-links.js").write_text(
        "/* Generated by tools/make-grammatik-links.py - do not edit by hand.\n"
        "   Related content per grammar topic: [href, icon, kind, title]. */\n"
        f"window.DMGrammatikLinks={body};\n",
        encoding="utf-8",
    )
    print("\n".join(report))
    print(f"\n{len(out)} topics with links -> grammatik-links.js")


if __name__ == "__main__":
    main()
