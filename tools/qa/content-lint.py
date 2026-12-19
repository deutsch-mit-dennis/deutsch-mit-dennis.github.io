#!/usr/bin/env python3
"""Content lint: typical German mistakes in the site's texts (no browser, no network, ~2 s).

Checks the text sources (data .js files, sim/, spiele/, area-faq.json, neu.json, legal texts and the German
strings in the page generators tools/make-*.py) for:
  - "wegen dem/einem …"         -> wegen + Genitiv (wegen des …)
  - missing Dativ/Akkusativ -n   -> "dem Kollege", "den Kunde", "dem Herr" (n-Deklination)
  - seid/seit                     -> "seid gestern", "ihr seit"
  - das/dass                      -> "Ich glaube, das ich …", "dass Anna ist krank"
  - old spelling                  -> daß, muß, bißchen, heute abend, auf deutsch, im voraus …
  - frequent misspellings         -> Standart, Vorraussetzung, seperat, Email …
  - doubled words                 -> "und und", "ist ist"
Also warns when an exam fact block in pruefung-fakten.js was last checked more than 60 days ago (--days N).

Some files contain mistakes ON PURPOSE (Mikula's errors, typo mails, Schreibcheck lexicon): they are skipped
(SKIP_FILES) or a single line is allowed in tools/qa/content-lint-allow.txt ("<file>|<part of that line>", one per line)
or with the marker "lint-ok" on the same line.

Usage (repo root):  py -X utf8 tools/qa/content-lint.py [--strict] [--days 60]
--strict: exit code 1 when something is found (for scripts). Results also in qa-out/content-lint.json."""
import datetime, json, os, re, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ALLOW_FILE = os.path.join(R, "tools", "qa", "content-lint-allow.txt")
# generated bundles, translations (other languages) and files with intentional mistakes
SKIP_FILES = {
    "core.js", "extras.js", "kaffee.js", "ui-i18n.js", "ui-i18n-rows.js", "home-i18n-more.js", "ukrainian.js",
    "mikula.js", "mikula-buch.js", "schreibcheck.js", "lid-katalog.js", "lid-laender.js",
}
SKIP_PREFIX = ("witz-i18n",)
SCAN_DIRS = ["", "sim", "spiele", "tools/legal", "tools/answers", "tools/loesungen", "lektionen", "kurstagebuch"]
EXTRA_FILES = ["tools/area-faq.json", "neu.json", "tools/llms-antworten.md"]

ART_DAT_AKK = r"(?:dem|den|einem|einen|meinem|meinen|deinem|deinen|seinem|seinen|ihrem|ihren|unserem|unseren|eurem|euren|diesem|diesen|jedem|jeden|keinem|keinen)"
WEAK = (r"(?:Kollege|Kunde|Junge|Mensch|Nachbar|Student|Praktikant|Polizist|Patient|Präsident|Journalist|Tourist|Assistent|"
        r"Kandidat|Soldat|Experte|Neffe|Löwe|Affe|Elefant|Fotograf|Architekt|Biologe|Psychologe|Pädagoge|Held|Prinz|Bote|Zeuge|Laie|Lieferant|Demonstrant|Absolvent|Doktorand)")
SAY = (r"(?:glaube|glaubst|glaubt|glauben|hoffe|hoffst|hofft|hoffen|weiß|weißt|wissen|wisst|denke|denkst|denkt|denken|meine|meinst|meint|"
       r"sage|sagst|sagt|sagen|finde|findest|findet|bin sicher|bist sicher|ist sicher|ist wichtig|ist klar|bin froh|ist schade|merke|merkst|merkt|zeigt|bedeutet|heißt das)")
SUBJ = r"(?:ich|du|er|sie|es|wir|ihr|man|jemand|niemand|alle|viele|mein|meine|dein|deine|sein|seine|unser|unsere)"
# doubled words: only German function words / frequent verbs (typos like "und und"); songs may repeat words on purpose
DOUBLE_WORDS = (r"und|ist|ich|du|er|es|wir|mit|von|zu|auf|für|im|an|am|den|dem|des|ein|eine|einen|einem|nicht|auch|hat|habe|"
                r"sind|war|wird|kann|muss|sich|man|noch|schon|bei|nach|aus|wenn|dass|als|wie|oder|aber|in")
RULES = [
    ("wegen-dativ", re.compile(r"\b[Ww]egen (?:dem|einem|meinem|deinem|seinem|ihrem|unserem|eurem|diesem)\b"), "wegen + Genitiv: wegen des …"),
    ("n-deklination", re.compile(r"\b" + ART_DAT_AKK + r"\s+(?:[a-zäöüß]+e[nm]\s+)?" + WEAK + r"\b"), "n-Deklination: dem/den Kollegen, Kunden, Menschen …"),
    ("n-deklination", re.compile(r"\b(?:dem|den|einem|einen)\s+Herr\b"), "dem/den Herrn"),
    ("seid-seit", re.compile(r"\b[Ss]eid\s+(?:gestern|heute|wann|langem|kurzem|einem|einer|dem|der|Jahren|Monaten|Wochen|Tagen|Stunden|zwei|drei|vier|fünf|\d)"), "seit (Zeit) statt seid (Verb)"),
    ("seid-seit", re.compile(r"\b[Ii]hr seit\b"), "ihr seid (Verb sein)"),
    ("das-dass", re.compile(r"\b" + SAY + r"\s*,\s*das\s+" + SUBJ + r"\b"), "Konjunktion: dass"),
    ("das-dass", re.compile(r",\s*so das\b"), "sodass / so, dass"),
    ("das-dass", re.compile(r"\bdass\s+[A-ZÄÖÜ][a-zäöüß]+\s+(?:ist|war|hat|hatte)\s+[a-zäöüß]"), "Artikel/Pronomen das? (im dass-Satz steht das Verb am Ende)"),
    ("alte-rechtschreibung", re.compile(r"\b(?:daß|muß|mußt|mußte|mußten|wußte|wußten|läßt|Fluß|Schluß|Kuß|Haß|bißchen|Mißverständnis|mißverstehen|Photo|Telephon|Schiffahrt|plazieren|numerieren|Stengel)\b"), "neue Rechtschreibung"),
    ("alte-rechtschreibung", re.compile(r"\b(?:heute|gestern|morgen|vorgestern|übermorgen)\s+(?:abend|mittag|nachmittag|vormittag|nacht)\b"), "heute Abend, gestern Mittag … (groß)"),
    ("alte-rechtschreibung", re.compile(r"\b(?:heute|gestern)\s+morgen\b"), "heute Morgen (groß)"),
    ("alte-rechtschreibung", re.compile(r"\bauf (?:deutsch|englisch|russisch|arabisch|türkisch|ukrainisch|persisch|spanisch|italienisch)\b(?!-)"), "auf Deutsch (groß)"),
    ("alte-rechtschreibung", re.compile(r"\bim (?:voraus|allgemeinen|übrigen|folgenden|einzelnen|wesentlichen|nachhinein)\b"), "im Voraus, im Allgemeinen … (groß)"),
    ("schreibfehler", re.compile(r"\b(?:Standart|Vorraussetzung\w*|seperat\w*|Addresse\w*|Rythmus|nähmlich|Maschiene\w*|Ingeneur\w*|Gallerie|Packet\w*|Reperatur\w*|Wiederspruch|wiedersprechen|wiederspiegeln|vieleicht|Entgeld|Endgeld|Erhohlung|Interresse\w*|agressiv\w*|einzigste\w*|Fahrad|Diskusion|Komission|Kommision|Rhytmus|Akkustik|Atmossphäre|Tolleranz|Gebuhr|Dienstags abends|Emails?)\b"), "Schreibfehler"),
    ("doppelt", re.compile(r"(?<![/.\w-])(" + DOUBLE_WORDS + r")\s+\1\b(?![/-])", re.I), "Wort doppelt"),
]


def files():
    for d in SCAN_DIRS:
        base = os.path.join(R, d)
        if not os.path.isdir(base):
            continue
        for f in sorted(os.listdir(base)):
            p = os.path.join(base, f)
            if not os.path.isfile(p) or f in SKIP_FILES or f.startswith(SKIP_PREFIX):
                continue
            if f.endswith((".js", ".html", ".json")) and not f.endswith(".min.js"):
                if d == "" and f.endswith((".html", ".json")) and f not in ("neu.json",):
                    continue  # top-level HTML/JSON: generated pages and feeds
                yield os.path.relpath(p, R).replace("\\", "/")
    for f in EXTRA_FILES:
        if os.path.exists(os.path.join(R, f)):
            yield f
    for f in sorted(os.listdir(os.path.join(R, "tools"))):
        if f.startswith("make-") and f.endswith(".py"):
            yield "tools/" + f


def load_allow():
    out = set()
    if os.path.exists(ALLOW_FILE):
        for line in open(ALLOW_FILE, encoding="utf-8"):
            line = line.rstrip("\n")
            if line.strip() and not line.startswith("#") and "|" in line:
                f, t = line.split("|", 1)
                out.add((f.strip(), t.strip()))
    return out


def lint():
    allow, hits = load_allow(), []
    for rel in files():
        for n, line in enumerate(open(os.path.join(R, rel), encoding="utf-8", errors="replace"), 1):
            if "lint-ok" in line or len(line) > 20000 and rel.endswith(".py"):
                continue
            for rid, rx, hint in RULES:
                for m in rx.finditer(line):
                    t = m.group(0)
                    if any(f in (rel, "*") and part in line for f, part in allow):
                        continue
                    a = max(0, m.start() - 40)
                    hits.append({"file": rel, "line": n, "rule": rid, "hit": t, "hint": hint,
                                 "context": line[a:m.end() + 40].strip()})
    return hits


NODE = r"""
const fs=require('fs'),vm=require('vm');const c={DM:{routes:{}}};c.window=c;vm.createContext(c);
vm.runInContext(fs.readFileSync('pruefung-fakten.js','utf8'),c);
const F=c.DMFakten;const out=[];
const add=(page,h,st)=>out.push({page,block:h||'',stand:st});
for(const id of Object.keys(F.data)){const x=F.data[id];for(const b of x.blocks||[])add(id,b.h,b.stand||x.stand||F.STAND)}
const d=F.digital;if(d)for(const b of d.blocks||[])add(d.id,b.h||b.id,b.stand||d.stand||F.STAND);
process.stdout.write(JSON.stringify(out));
"""


def fakten_age(days):
    """Exam fact blocks whose sources were last checked more than `days` days ago."""
    try:
        rows = json.loads(subprocess.run(["node", "-e", NODE], cwd=R, capture_output=True, text=True, encoding="utf-8", check=True).stdout)
    except Exception as e:  # noqa: BLE001
        return [], f"pruefung-fakten.js nicht lesbar: {e}"
    today, old = datetime.date.today(), []
    for r in rows:
        try:
            d = datetime.datetime.strptime(r["stand"], "%d.%m.%Y").date()
        except (ValueError, TypeError):
            old.append({**r, "age": None})
            continue
        if (today - d).days > days:
            old.append({**r, "age": (today - d).days})
    return old, f"{len(rows)} Blöcke geprüft"


# every text unit of pruefung-fakten.js with the date that applies to it (block "stand", else STAND; parts = STAND)
NODE_TEXTS = r"""
const fs=require('fs'),vm=require('vm');const c={DM:{routes:{}}};c.window=c;vm.createContext(c);
vm.runInContext(fs.readFileSync('pruefung-fakten.js','utf8'),c);
const F=c.DMFakten;const out=[];
for(const id of Object.keys(F.data)){const x=F.data[id];
  for(const p of x.parts||[])out.push({t:p.join(' '),stand:x.stand||F.STAND});
  for(const b of x.blocks||[])out.push({t:b.list.join(' ')+' '+(b.note||''),stand:b.stand||x.stand||F.STAND});}
const d=F.digital;if(d)for(const b of d.blocks||[])out.push({t:b.list.join(' '),stand:b.stand||d.stand||F.STAND});
process.stdout.write(JSON.stringify(out));
"""
STAND_RE = re.compile(r"Stand[^:.]{0,30}:\s*(\d\d\.\d\d\.\d{4})")


def stand_mismatch():
    """G2 (2026-12-19): a "Stand: <date>" in area-faq.json must be the stand of the fact block the numbers come from.
    Each number (with the stem of its next word, e.g. "25 Euro", "144 Punkte(n)") is looked up in pruefung-fakten.js; the date has to be one of the
    stands of the blocks that contain it. Numbers that are not in the fact file are skipped (site facts, counts)."""
    try:
        units = json.loads(subprocess.run(["node", "-e", NODE_TEXTS], cwd=R, capture_output=True, text=True, encoding="utf-8", check=True).stdout)
    except Exception as e:  # noqa: BLE001
        return [{"text": f"pruefung-fakten.js nicht lesbar: {e}", "stand": "", "want": []}]
    af = json.load(open(os.path.join(R, "tools", "area-faq.json"), encoding="utf-8"))
    texts = [a for k, v in af.items() if not k.startswith("_") for q, a in v] + [v["text"] for v in af.get("_kurz", {}).values()]
    bad = []
    for t in texts:
        for m in STAND_RE.finditer(t):
            date = m.group(1)
            # the sentence that carries the date (numbers before it in the same answer)
            body = STAND_RE.sub("", t)
            wants = set()
            for nm in re.finditer(r"(?<![\d.,])(\d+)(?:\s+([A-Za-zÄÖÜäöüß%€]+))?", body):
                num, word = nm.group(1), nm.group(2)
                hit = [u["stand"] for u in units if word and re.search(rf"(?<![\d.,]){num}\s+{re.escape(word[:5])}\w*", u["t"])] \
                    or [u["stand"] for u in units if re.search(rf"(?<![\d.,]){num}(?![\d.,]\d)", u["t"])]
                if hit and date not in hit:
                    wants.add((f"{num} {word or ''}".strip(), tuple(sorted(set(hit)))))
            if wants:
                bad.append({"text": t[:90], "stand": date, "want": sorted(wants)})
    return bad


def main():
    days = int(sys.argv[sys.argv.index("--days") + 1]) if "--days" in sys.argv else 60
    hits = lint()
    old, info = fakten_age(days)
    mism = stand_mismatch()
    os.makedirs(os.path.join(R, "qa-out"), exist_ok=True)
    json.dump({"hits": hits, "faktenAlt": old}, open(os.path.join(R, "qa-out", "content-lint.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"Inhalts-Prüfung: {len(hits)} Fundstellen")
    for h in hits[:200]:
        print(f"  {h['file']}:{h['line']}  [{h['rule']}] „{h['hit']}“ → {h['hint']}   … {h['context']}")
    print(f"Prüfungsfakten ({info}): {len(old)} älter als {days} Tage")
    for o in old:
        print(f"  WARNUNG #pruefungsinfo/{o['page']} · „{o['block']}“ · Stand {o['stand']}" + (f" ({o['age']} Tage)" if o["age"] is not None else " (Datum unlesbar)"))
    print(f"Stand-Daten in tools/area-faq.json gegen pruefung-fakten.js: {len(mism)} Abweichungen")
    for b in mism:
        print(f"  FEHLER „{b['text']}…“ · Stand {b['stand']} – laut pruefung-fakten.js: " + "; ".join(f"{n} → {'/'.join(d)}" for n, d in b["want"]))
    if "--strict" in sys.argv and (hits or old or mism):
        sys.exit(1)


if __name__ == "__main__":
    main()
