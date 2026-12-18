#!/usr/bin/env python3
"""Style check for the translations (no browser, ~1 s): home-i18n.js + home-i18n-more.js (start page) and
ui-i18n-rows.js (glosses under German UI texts). Languages: en uk ru ar fa tr es it.

Rules of the site (see home-i18n.js):
  1. Address: the site speaks to the learner informally (du / ты / ти / tu / sen). A translation may only use the
     formal address (Sie / вы / ви / usted / Lei / siz / شما …) when the German original is formal too (exam tasks).
  2. Start page tiles: one verb form per language, like the German tiles (Musik hören, Lernen, Üben, Spielen, Lesen):
     ru/uk/es infinitive, it/tr/ar imperative, fa verbal noun. Checked with simple word-ending rules.
  3. Completeness: every start page key in every language; every row has 9 non-empty parts, the same placeholders
     {1} {2} {3} as German and no German text left untranslated (identical to the German part, longer texts only).

Usage (repo root):  py -X utf8 tools/qa/i18n-style.py [--strict]     (--strict: exit code 1 on findings)"""
import json, os, re, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LANGS = ["de", "en", "uk", "ru", "ar", "fa", "tr", "es", "it"]
NODE = r"""
const fs=require('fs'),vm=require('vm');
const c={localStorage:{getItem(){return null},setItem(){}},navigator:{languages:[],language:'de'},
  document:{documentElement:{setAttribute(){},lang:'de'},querySelectorAll(){return[]},addEventListener(){}},addEventListener(){}};
c.window=c;vm.createContext(c);
for(const f of ['home-i18n.js','home-i18n-more.js','ui-i18n-rows.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const de={};const t=c.DM.hi18n&&c.DM.hi18n.t;
process.stdout.write(JSON.stringify({more:c.DM.hi18nMore,rows:c.DM.uiRows,src:fs.readFileSync('home-i18n.js','utf8')}));
"""
# formal address markers per language (informal is the rule); German: formal pronouns not at the start of a sentence
FORMAL = {
    "de": re.compile(r"(?<![.!?:„\"]\s)(?<!^)\b(?:Sie|Ihnen|Ihre?[mnrs]?)\b"),
    "ru": re.compile(r"\b(?:[Вв]ы|[Вв]ас|[Вв]ам|[Вв]ами|[Вв]аш\w*)\b"),
    "uk": re.compile(r"\b(?:[Вв]и|[Вв]ас|[Вв]ам|[Вв]ами|[Вв]аш\w*)\b"),
    "es": re.compile(r"\b(?:[Uu]sted(?:es)?)\b"),
    "it": re.compile(r"(?<![.!?]\s)\b(?:Lei|Suo|Sua|Suoi|Sue|La preghiamo)\b"),
    "tr": re.compile(r"\b(?:[Ss]iz|[Ss]izin|[Ss]ize|[Ss]izi|[Ss]izce|\w{3,}(?:yın|yin|yun|yün|ınız|iniz|unuz|ünüz))\b"),
    "fa": re.compile(r"(?:^|\s)(?:شما|کنید|بزنید|بخوانید|بنویسید|بشنوید|بگویید|ببینید|بروید|بدهید)(?=\s|$|[.،!؟])"),
    "ar": re.compile(r"(?:حضرتك|سيادتك|حضرتكم)"),
}
TILES = ["tile_music", "tile_learn", "tile_practice", "tile_play", "tile_read"]  # verb tiles (tile_exam is a noun everywhere)
VERBFORM = {  # language -> (expected form, test(text) -> True if the form fits)
    "ru": ("Infinitiv", lambda s: bool(re.search(r"(?:ть|ться|ти|тись)$", s.split()[0]))),
    "uk": ("Infinitiv", lambda s: bool(re.search(r"(?:ти|тися|ть|тись)$", s.split()[0]))),
    "es": ("Infinitiv", lambda s: bool(re.search(r"(?:ar|er|ir)(?:se)?$", s.split()[0]))),
    "it": ("Imperativ", lambda s: not re.search(r"(?:are|ere|ire|zione|mento)$", s.split()[0])),
    "tr": ("Imperativ", lambda s: not re.search(r"(?:ma|me|mak|mek|lar|ler)$", s.split()[-1])),
    "ar": ("Imperativ", lambda s: not (s.split()[0].startswith("ال") and len(s.split()[0]) > 4) and not re.search(r"(?:ين|ات)$", s.split()[0])),
    "fa": ("Verbalnomen", lambda s: not re.search(r"(?:کن|بزن|بخوان|بشنو|بگو|ببین)$", s)),
}
PH = re.compile(r"\{\d\}")
# accepted on purpose: (German row, language, kind)
ALLOW = {("Sage {1} Satz.", "ar", "Platzhalter")}  # always "1 Satz": ar says "one sentence" in words


def de_home(src):
    """German start page texts from home-i18n.js (object D.de, simple key: "value" lines)."""
    m = re.search(r"\bde:\s*\{(.*?)\n\s{4}\}", src, re.S)
    return dict(re.findall(r'^\s*(\w+):\s*"((?:[^"\\]|\\.)*)"', m.group(1), re.M)) if m else {}


def main():
    D = json.loads(subprocess.run(["node", "-e", NODE], cwd=R, capture_output=True, text=True, encoding="utf-8", check=True).stdout)
    more, rows = D["more"], D["rows"]
    de = de_home(D["src"])
    find = []
    # --- start page texts ---
    for l in LANGS[1:]:
        t = more.get(l) or {}
        miss = [k for k in de if k not in t]
        extra = [k for k in t if k not in de]
        if miss:
            find.append(("Startseite", l, f"fehlende Texte: {', '.join(miss[:8])}"))
        if extra:
            find.append(("Startseite", l, f"Texte ohne deutsches Original: {', '.join(extra[:8])}"))
        for k, v in t.items():
            if not str(v).strip():
                find.append(("Startseite", l, f"{k}: leer"))
            if l in FORMAL and FORMAL[l].search(str(v)) and not FORMAL["de"].search(de.get(k, "")):
                find.append(("Anrede", l, f"{k}: „{v}“ (förmlich, das Original duzt)"))
        if l in VERBFORM:
            form, ok = VERBFORM[l]
            bad = [f"{k} „{t[k]}“" for k in TILES if t.get(k) and not ok(t[k])]
            if bad:
                find.append(("Kacheln", l, f"nicht im {form} wie die anderen Kacheln: {'; '.join(bad)}"))
    # --- UI glosses ---
    seen = {}
    for n, row in enumerate(rows, 1):
        p = row.split("|")
        if len(p) != 9:
            find.append(("Zeile", "-", f"{n}: {len(p)} Teile statt 9 – „{row[:60]}“"))
            continue
        if p[0] in seen:
            find.append(("Zeile", "de", f"{n}: doppelt (wie Zeile {seen[p[0]]}) – „{p[0][:60]}“"))
        seen[p[0]] = n
        ph = sorted(PH.findall(p[0]))
        de_formal = bool(FORMAL["de"].search(p[0]))
        for l, s in zip(LANGS[1:], p[1:]):
            if not s.strip():
                find.append(("Zeile", l, f"{n}: leer – „{p[0][:60]}“"))
                continue
            if sorted(PH.findall(s)) != ph and (p[0], l, "Platzhalter") not in ALLOW:
                find.append(("Platzhalter", l, f"{n}: {PH.findall(s)} statt {ph} – „{p[0][:50]}“"))
            if l in FORMAL and not de_formal and FORMAL[l].search(s):
                find.append(("Anrede", l, f"{n}: „{s[:70]}“ (förmlich, das Original duzt: „{p[0][:50]}“)"))
            if len(p[0]) > 25 and s.strip() == p[0].strip() and l != "en":
                find.append(("unübersetzt", l, f"{n}: „{s[:60]}“"))
    print(f"Übersetzungs-Stil: {len(de)} Startseiten-Texte × 8 Sprachen, {len(rows)} Zeilen")
    print(f"Fundstellen: {len(find)}")
    for kind, l, msg in find[:150]:
        print(f"  [{kind}] {l}: {msg}")
    if "--strict" in sys.argv and find:
        sys.exit(1)


if __name__ == "__main__":
    main()
