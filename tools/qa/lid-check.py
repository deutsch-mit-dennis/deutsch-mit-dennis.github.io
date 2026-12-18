#!/usr/bin/env python3
"""LiD check: structure and consistency of the "Leben in Deutschland" catalogue files (no network, ~1 s).

lid-katalog.js   300 general questions (general-001 … general-300, nr 1 … 300) + 10 NRW questions (NW-01 … NW-10)
lid-laender.js   16 states x 10 questions (same item shape), LID_LAENDER_STAND, extra alt texts
lid-bilder-alt.js alt texts for the pictures (assets/lid-fragen/<file>)
lid-warum.js     one "Warum?" explanation per question

Checks: counts (310 / 16 x 10), unique ids, numbering, every question has text and exactly 4 different,
non-empty answers, answer index s is 0–3, picture questions ("Bild 1" …) have 4 pictures, every picture file exists
and has an alt text, NRW questions in lid-katalog.js are identical to LID_LAENDER.nw, dates are valid ISO dates,
LID_QUELLE_HTML names the BAMF and the "not from the BAMF" note, every question has a "Warum?" text (warning).
Only reads files – it never changes the catalogue.

Usage (repo root):  py -X utf8 tools/qa/lid-check.py [--strict]     (--strict: exit code 1 on errors)"""
import datetime, json, os, re, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NODE = r"""
const fs=require('fs'),vm=require('vm');const c={};c.window=c;vm.createContext(c);
for(const f of ['lid-katalog.js','lid-bilder-alt.js','lid-laender.js','lid-warum.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
process.stdout.write(JSON.stringify({k:c.LID_KATALOG,ks:c.LID_KATALOG_STAND,l:c.LID_LAENDER,ls:c.LID_LAENDER_STAND,alt:c.LID_BILD_ALT||{},
  quelle:c.LID_QUELLE_HTML||'',hinweis:c.LID_HINWEIS_TEXT||'',warum:c.LID_WARUM||{}}));
"""
STATES = ["bw", "by", "be", "bb", "hb", "hh", "he", "mv", "ni", "nw", "rp", "sl", "sn", "st", "sh", "th"]


def main():
    D = json.loads(subprocess.run(["node", "-e", NODE], cwd=R, capture_output=True, text=True, encoding="utf-8", check=True).stdout)
    err, warn = [], []
    K, L = D["k"], D["l"]

    def item(q, where):
        qid = q.get("id", "?")
        if not str(q.get("q", "")).strip():
            err.append(f"{where} {qid}: Frage ohne Text")
        a = q.get("a")
        if not isinstance(a, list) or len(a) != 4:
            err.append(f"{where} {qid}: {len(a) if isinstance(a, list) else 0} Antworten statt 4")
            return
        if any(not str(x).strip() for x in a):
            err.append(f"{where} {qid}: leere Antwort")
        if len({" ".join(str(x).split()) for x in a}) != 4:
            err.append(f"{where} {qid}: zwei gleiche Antworten")
        if not isinstance(q.get("s"), int) or not 0 <= q["s"] <= 3:
            err.append(f"{where} {qid}: Lösungsindex s={q.get('s')!r} (erlaubt 0–3)")
        img = q.get("img") or []
        if all(re.fullmatch(r"Bild [1-4]", str(x)) for x in a) and len(img) != 4:
            err.append(f"{where} {qid}: Antworten „Bild 1–4“, aber {len(img)} Bilder")
        for f in img:
            if not os.path.exists(os.path.join(R, "assets", "lid-fragen", f)):
                err.append(f"{where} {qid}: Bild fehlt: assets/lid-fragen/{f}")
            if not str(D["alt"].get(f, "")).strip():
                err.append(f"{where} {qid}: kein Alt-Text für {f}")
        if qid not in D["warum"]:
            warn.append(f"{where} {qid}: kein „Warum?“-Text (lid-warum.js)")

    # --- lid-katalog.js ---
    if len(K) != 310:
        err.append(f"lid-katalog.js: {len(K)} Fragen statt 310")
    ids = [q.get("id") for q in K]
    dup = sorted({i for i in ids if ids.count(i) > 1})
    if dup:
        err.append(f"lid-katalog.js: doppelte ids {dup[:5]}")
    gen = [q for q in K if str(q.get("id", "")).startswith("general-")]
    if len(gen) != 300:
        err.append(f"lid-katalog.js: {len(gen)} allgemeine Fragen statt 300")
    for i, q in enumerate(gen, 1):
        if q.get("id") != f"general-{i:03d}" or q.get("nr") != i:
            err.append(f"lid-katalog.js: Position {i}: id {q.get('id')} / nr {q.get('nr')} (erwartet general-{i:03d} / {i})")
            break
    for q in K:
        item(q, "lid-katalog.js")
    nrw = [q for q in K if str(q.get("id", "")).startswith("NW-")]
    if len(nrw) != 10:
        err.append(f"lid-katalog.js: {len(nrw)} NRW-Fragen statt 10")

    # --- lid-laender.js ---
    if sorted(L) != sorted(STATES):
        err.append(f"lid-laender.js: Bundesländer {sorted(L)} statt der 16 Kürzel")
    for st, v in L.items():
        fr = v.get("fragen") or []
        if not v.get("name"):
            err.append(f"lid-laender.js {st}: kein Name")
        if len(fr) != 10:
            err.append(f"lid-laender.js {st}: {len(fr)} Fragen statt 10")
        pre = st.upper()
        for i, q in enumerate(fr, 1):
            if q.get("id") != f"{pre}-{i:02d}":
                err.append(f"lid-laender.js {st}: Position {i}: id {q.get('id')} (erwartet {pre}-{i:02d})")
            item(q, f"lid-laender.js {st}")
    lids = [q.get("id") for v in L.values() for q in v.get("fragen") or []]
    if len(set(lids)) != len(lids):
        err.append("lid-laender.js: doppelte ids")
    # the 10 NRW questions are in both files: they must be identical
    nw = {q["id"]: q for q in (L.get("nw") or {}).get("fragen", [])}
    for q in nrw:
        o = nw.get(q["id"])
        if not o:
            err.append(f"NRW {q['id']}: fehlt in lid-laender.js")
        elif (o.get("q"), o.get("a"), o.get("s"), o.get("img")) != (q.get("q"), q.get("a"), q.get("s"), q.get("img")):
            err.append(f"NRW {q['id']}: lid-katalog.js und lid-laender.js sind verschieden")

    # --- dates, source note, orphans ---
    for name, v in (("LID_KATALOG_STAND", D["ks"]), ("LID_LAENDER_STAND", D["ls"])):
        try:
            d = datetime.date.fromisoformat(str(v))
            if d > datetime.date.today():
                err.append(f"{name} {v} liegt in der Zukunft")
        except ValueError:
            err.append(f"{name} {v!r} ist kein Datum (JJJJ-MM-TT)")
    if "BAMF" not in D["quelle"] or "Bundesamt für Migration" not in D["quelle"] or not D["hinweis"]:
        err.append("LID_QUELLE_HTML: Quelle (BAMF) oder Hinweis „nicht vom BAMF“ fehlt")
    if "nicht vom Bundesamt" not in D["hinweis"] and "nicht vom BAMF" not in D["hinweis"]:
        err.append("LID_HINWEIS_TEXT: Satz „nicht vom BAMF …“ fehlt")
    all_ids = set(ids) | set(lids)
    orphan = sorted(k for k in D["warum"] if k not in all_ids)
    if orphan:
        warn.append(f"lid-warum.js: {len(orphan)} Texte ohne Frage, z. B. {orphan[:3]}")

    print(f"LiD-Prüfung: {len(K)} Fragen im Katalog, {len(lids)} Bundesland-Fragen, {sum(len(q.get('img') or []) for q in K) + sum(len(q.get('img') or []) for v in L.values() for q in v['fragen'])} Bilder")
    print(f"Fehler: {len(err)}")
    for x in err[:60]:
        print("  ", x)
    print(f"Warnungen: {len(warn)}")
    for x in warn[:30]:
        print("  ", x)
    if "--strict" in sys.argv and err:
        sys.exit(1)


if __name__ == "__main__":
    main()
