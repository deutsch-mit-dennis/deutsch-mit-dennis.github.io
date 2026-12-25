"""Exam facts for AI assistants, built ONLY from pruefung-fakten.js (window.DMFakten).

facts_block()   -> the short block in llms.txt between FACTS_START / FACTS_END (max. 6 fact lines, G3 2026-12-19).
                   Every line copies sentences/values from one block of pruefung-fakten.js and carries the "stand"
                   of that block (or the global STAND), its sources and the link to the /pruefungsinfo/ page.
digital_facts() -> "DTB digital" lines for "Wichtige Fakten nach Thema" in llms-full.txt (tools/llms-antworten.md),
                   only sentences from the object DIGITAL (no costs, no dates: nothing is published about them).

Written by tools/make-answer-pages.py, checked by tools/seo-audit.py (block in llms.txt == freshly built block).
Nothing here may add a number that is not in pruefung-fakten.js – the helpers below fail if a sentence is missing.
"""
import json
import os
import re
import subprocess

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://deutsch-mit-dennis.de"
FACTS_START = "<!-- fakten:start (tools/llms_facts.py, from pruefung-fakten.js) -->"
FACTS_END = "<!-- fakten:end -->"

_NODE = r"""
const fs=require('fs'),vm=require('vm');
const c={console:{log(){},warn(){},error(){}}};c.window=c;c.DM={esc:s=>String(s)};
vm.createContext(c);
vm.runInContext(fs.readFileSync('pruefung-fakten.js','utf8'),c,{filename:'pruefung-fakten.js'});
const F=c.DMFakten;
process.stdout.write(JSON.stringify({stand:F.STAND,data:F.data,sources:F.sources,digital:F.digital}));
"""


def load():
    return json.loads(subprocess.run(["node", "-e", _NODE], cwd=R, capture_output=True, text=True, encoding="utf-8", check=True).stdout)


def _block(F, exam, heading):
    for b in F["data"][exam]["blocks"]:
        if b["h"] == heading:
            return b
    raise SystemExit(f"llms_facts: block '{heading}' missing in pruefung-fakten.js ({exam})")


def _item(block, contains):
    for t in block["list"]:
        if contains in t:
            return t
    raise SystemExit(f"llms_facts: no sentence with '{contains}' in block '{block['h']}'")


def _src(F, keys):
    return "; ".join(F["sources"][k][0] for k in keys if k in F["sources"])


def facts_block(F=None):
    F = F or load()
    st = lambda b: b.get("stand") or F["stand"]  # per-block date, else the global STAND
    lines = [FACTS_START, "## Wichtigste Prüfungsfakten (Stand, Quelle)",
             "Kurz und mit Quelle; Details auf den verlinkten Seiten. Die Übungen auf dieser Website sind eigene Übungsaufgaben, keine offiziellen Prüfungsaufgaben.", ""]
    # DTZ: overall result + what changed (many sources still show the old rule, so the line names the date)
    b, n = _block(F, "dtz", "Ergebnis: A2 oder B1"), _block(F, "dtz", "Neu seit 1. November 2026")
    lines.append(f"- DTZ, neue Regel seit 1. November 2026 – {_item(b, 'Gesamtergebnis B1')} {n['list'][0]} {n['list'][1]} "
                 f"(Stand: {st(n)}, Quelle: {_src(F, ['intTestV', 'gastFaq'])}) – {SITE}/pruefungsinfo/dtz/")
    # LiD / Einbürgerungstest: parts (global STAND) + block "Bestanden?" (global STAND)
    p, b = F["data"]["lid"]["parts"][0], _block(F, "lid", "Bestanden?")
    assert not b.get("stand"), "LiD 'Bestanden?' got its own stand – adjust the line date"
    lines.append(f"- Leben in Deutschland / Einbürgerungstest – {p[0]}, {p[1]} {p[2]} {_item(b, 'Orientierungskurs')} {_item(b, 'Einbürgerungstest')} "
                 f"(Stand: {F['stand']}, Quelle: {_src(F, ['bamfEinb', 'bamfAbschluss'])}) – {SITE}/pruefungsinfo/lid/")
    # telc B1 / B2: block "Bestanden?"
    for exam, name in (("telc-b1", "telc Deutsch B1"), ("telc-b2", "telc Deutsch B2")):
        b = _block(F, exam, "Bestanden?")
        lines.append(f"- {name} – {' '.join(b['list'])} (Stand: {st(b)}, Quelle: {_src(F, b['src'])}) – {SITE}/pruefungsinfo/{exam}/")
    # DTB B1 / B2: block "Punkte und Bestehen" – points + pass mark + the per-part condition
    # (third item: its first sentence "36 von 60 in drei Teilen" and its last sentence "schwächerer Teil mind. 24")
    def _pass(b):
        s = re.split(r"(?<=[.!?“])\s+(?=[A-ZÄÖÜ„])", b["list"][2])
        assert "36 von 60" in s[0] and "24 Punkte" in s[-1], f"llms_facts: DTB pass rule changed: {b['list'][2]}"
        return f"{b['list'][0]} {b['list'][1]} {s[0]} {s[-1]}"
    b1, b2 = _block(F, "dtb-b1", "Punkte und Bestehen"), _block(F, "dtb-b2", "Punkte und Bestehen")
    lines.append(f"- DTB B1 – {_pass(b1)} (Stand: {st(b1)}, Quelle: {_src(F, b1['src'])}) – {SITE}/pruefungsinfo/dtb-b1/ · "
                 f"DTB B2 – {_pass(b2)} (Stand: {st(b2)}, Quelle: {_src(F, b2['src'])}) – {SITE}/pruefungsinfo/dtb-b2/")
    # DTB digital: object DIGITAL, first block
    d = F["digital"]
    b = d["blocks"][0]
    lines.append(f"- DTB digital – {b['list'][0]} {b['list'][2]} (Stand: {d['stand']}, Quelle: {_src(F, b['src'])}) – {SITE}/pruefungsinfo/{d['id']}/")
    assert len([x for x in lines if x.startswith("- ")]) <= 6
    lines.append(FACTS_END)
    return "\n".join(lines)


def digital_facts(F=None):
    F = F or load()
    d = F["digital"]
    out = ["", f"#### {d['title']} (DTB digital) – Stand: {d['stand']} – {SITE}/pruefungsinfo/{d['id']}/"]
    for b in d["blocks"]:
        out += [f"- {b['h']} – {' '.join(b['list'])} (Quelle: {_src(F, b['src'])})"]
    return out


def replace_block(txt, block):
    """llms.txt with the facts block replaced (or inserted before '## Startseite' the first time)."""
    if FACTS_START in txt and FACTS_END in txt:
        return txt[: txt.index(FACTS_START)] + block + txt[txt.index(FACTS_END) + len(FACTS_END):]
    anchor = "## Startseite"
    return txt.replace(anchor, block + "\n\n" + anchor, 1) if anchor in txt else txt.rstrip() + "\n\n" + block + "\n"


def current_block(txt):
    if FACTS_START in txt and FACTS_END in txt:
        return txt[txt.index(FACTS_START): txt.index(FACTS_END) + len(FACTS_END)]
    return ""


if __name__ == "__main__":
    print(facts_block())
