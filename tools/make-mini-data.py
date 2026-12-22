"""Builds mini-data.js: data for the sentence puzzle (#ueben/puzzle) and the song gaps of "3 Fragen für heute" (start page).

Sources (all own texts of the site):
  - lieder-data.js        song lines that are complete sentences + the gap tasks of every song
  - hoeren-data.js        sentences of the listening texts (DTZ / DTB)
  - kurstagebuch/daten/   example sentences of the course diary (A1)
Every sentence is cut into 3-4 blocks; a block never ends with an article, preposition or conjunction
("in | Essen" is never split). Sentences with abbreviations, numbers, quotes or duplicate blocks are skipped.

Run after new songs / listening texts / course days:  py -X utf8 tools/make-mini-data.py
Then bump mini-data.js?v= in lazy.js (GROUPS.mini) and run  py -X utf8 tools/build-bundle.py
"""
import json
import pathlib
import random
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
LEVELS = ["A1", "A2", "B1", "B2", "C1"]

STOP = set("""der die das den dem des ein eine einen einem einer eines kein keine keinen keinem keiner
mein meine meinen meinem meiner dein deine deinen deinem deiner sein seine seinen seinem seiner ihr ihre ihren ihrem ihrer
unser unsere unseren unserem euer eure Ihr Ihre Ihren Ihrem Herr Frau Herrn dieser diese dieses diesen diesem jeder jede jedes jeden jedem
in im ins an am ans auf aus bei beim mit nach von vom zu zum zur für um über unter vor hinter neben zwischen durch gegen ohne seit bis ab
und oder aber denn sondern dass weil wenn ob als wie sehr so zu nicht noch schon auch ganz
vielen viele zwei drei vier fünf sechs sieben acht neun zehn elf zwölf zwanzig dreißig vierzig fünfzig hundert tausend halb einige alle beiden guten schönen""".split())

COLLOQ = re.compile(r"\b(wär|nehm|freu|hab|geh|komm|glaub|mach|seh|sag|find|denk|n|nen|ne|'s|'n)\b")
BAD = re.compile(r"\d|\b(Dr|Nr|bzw|usw|ca|z\. ?B|d\. ?h|Str)\.|[„“\"()\[\]/=:;…]|\s[–-]\s|^[–-]|\.\.\.")

# song lines left out of the puzzle: fragments, or sentences with a second correct word order
SKIP = {
    "Niemand steht auf, niemand geht.",
    "Ich hatte Fieber, ich war im Bett.",
    "Um zehn Uhr ist das Licht wieder an.",
    "Um zwölf Uhr gehen wir zusammen heim.",
    "Um zwölf Uhr stehe ich vor der Tür.",
    "Ich trinke in Ruhe meinen Tee.",
    "Während der nächsten Tage trocknen die Wände.",
    "Auf der Treppe grüßt jetzt jeder jeden.",
    "Das Buch liegt jetzt bei meiner Nachbarin.",
    "Dann legst du auf, die Küche ist still.",
    "Blind unterschreiben werd ich nie mehr.",
    "Mein Rucksack fährt allein durch die Stadt!",
    "Leg einfach auf, leg einfach auf!",
    "Damit deine Lehrerin mich kennt.",
    "Um zu wissen, was du dort lernst.",
    "Und damit du spürst, dass ich bei dir bin.",
    "Vielleicht auch wegen des Regens.",
}


def words_ok(s, lo=5, hi=10):
    w = s.split()
    return lo <= len(w) <= hi


def clean(s):
    return re.sub(r"\s+", " ", s).strip()


def chunk(sentence):
    """Split into 3 (5-6 words) or 4 (7+ words) blocks near even sizes; no block may end with a STOP word."""
    w = sentence.split()
    n = len(w)
    k = 3 if n <= 6 else 4
    stop = {s.lower() for s in STOP}

    def can_cut(i):  # cut between w[i-1] and w[i]
        a, b = w[i - 1], w[i]
        if a.endswith(","):
            return True
        if a.lower() in stop:
            return False
        # adjective + noun ("eigenen | Termin", "ersten | Mal") stays together
        if a[0].islower() and re.search(r"(e|en|er|es|em)$", a) and b[0].isupper() and i > 1 and w[i - 2].lower() in stop | {"zum", "zur", "beim"}:
            return False
        return True
    ok = [i for i in range(1, n) if can_cut(i)]
    commas = [i for i in range(1, n) if w[i - 1].endswith(",")]
    best = None
    # choose k-1 cut positions from ok with minimal deviation from an even split
    import itertools
    ideal = [n * j / k for j in range(1, k)]
    for cuts in itertools.combinations(ok, k - 1):
        if any(c not in cuts for c in commas):  # a comma always ends a block
            continue
        dev = sum(abs(c - t) for c, t in zip(cuts, ideal))
        if best is None or dev < best[0]:
            best = (dev, cuts)
    if not best:
        return None
    cuts = (0,) + best[1] + (n,)
    parts = [" ".join(w[cuts[j]:cuts[j + 1]]) for j in range(k)]
    if any(len(p.split()) > 4 or "," in p[:-1] for p in parts):
        return None
    if len(set(p.lower().strip(",.!?") for p in parts)) < k:
        return None
    return parts


def sentences_of(text):
    for s in re.split(r"(?<=[.!?])\s+(?=[A-ZÄÖÜ])", text):
        yield clean(s)


def js_value(path, marker):
    src = (ROOT / path).read_text(encoding="utf-8")
    start = src.index(marker) + len(marker)
    return src, start


def songs():
    src = (ROOT / "lieder-data.js").read_text(encoding="utf-8")
    start = src.index("[", src.index(".songs"))
    data, _ = json.JSONDecoder().raw_decode(src[start:])
    return data


def main():
    random.seed(7)
    puzzle, gaps, seen = [], [], set()

    def add(sent, level, src):
        sent = clean(sent)
        if not sent or sent in seen or sent in SKIP or not re.match(r"^[A-ZÄÖÜ]", sent) or sent[-1] not in ".!?":
            return
        if re.search(r"[.!?]\s", sent) or re.search(r"\b[A-Z]\b", sent):  # two sentences in one line / "B eins"
            return
        if BAD.search(sent) or COLLOQ.search(sent) or "'" in sent or "’" in sent or not words_ok(sent) or sent.count(",") > 1:
            return
        parts = chunk(sent)
        if not parts:
            return
        seen.add(sent)
        puzzle.append([level, src, parts])

    for sg in songs():
        lv = sg.get("level", "A1")
        for line in sg.get("lyrics", "").split("\n"):
            line = line.strip()
            if line.startswith("["):
                continue
            add(line, lv, "Lied: " + sg["title"])
        g = sg.get("gap")
        if g and sg.get("suno"):
            for item, sol in zip(g.get("items", []), g.get("solutions", [])):
                if item.count("___") == 1 and sol and len(sol.split()) <= 2:
                    gaps.append([lv, sg["id"], sg["title"], item, sol])

    src = (ROOT / "hoeren-data.js").read_text(encoding="utf-8")
    # each set: "level": "...", then its segments' "text"
    for block in re.split(r'\n"(?=[\w-]+": \{\n"title")', src):
        m = re.search(r'"level":\s*"([^"]+)"', block)
        lv = (m.group(1)[:2] if m else "B1")
        lv = lv if lv in LEVELS else "B1"
        for t in re.findall(r'"text":\s*"((?:[^"\\]|\\.)*)"', block):
            for s in sentences_of(json.loads('"' + t + '"')):
                add(s, lv, "Hörtext")

    for f in sorted((ROOT / "kurstagebuch" / "daten").glob("2*.js")):
        for t in re.findall(r'"de":\s*"((?:[^"\\]|\\.)*)"', f.read_text(encoding="utf-8")):
            for s in sentences_of(json.loads('"' + t + '"')):
                add(s, "A1", "Kurstagebuch")

    by = {lv: sum(1 for p in puzzle if p[0] == lv) for lv in LEVELS}
    out = ROOT / "mini-data.js"
    out.write_text(
        "/* Generated by tools/make-mini-data.py – do not edit by hand.\n"
        "   puzzle: [level, source, blocks in the right order]  ·  gaps: [level, songId, song title, task with ___, solution] */\n"
        "window.DM = window.DM || {};\n"
        "DM.mini = " + json.dumps({"puzzle": puzzle, "gaps": gaps}, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"mini-data.js: {len(puzzle)} puzzle sentences {by}, {len(gaps)} song gaps, {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
