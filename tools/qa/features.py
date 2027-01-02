#!/usr/bin/env python3
"""Feature checks at 360 px (Playwright): plays through the exercises like a learner and checks the answers.

  laute      Hör-Quiz in 3 sections: the played recording belongs to the right answer (MP3 key = text of the
             correct option), right answer -> "Richtig!", wrong answer -> "Noch nicht."; write round ("Hör und schreib")
  diktat     A1 Leicht (gaps), A2 Schwer: right sentence -> ✓, only capital letter wrong -> "Fast richtig",
             wrong -> "Noch nicht ganz richtig"; the played MP3 is the recording of the shown sentence; B1 mic mode opens
  hoeren     DTZ listening text: all answers right -> "N von N richtig", wrong answers marked; play button = item MP3
  slowlist   audio list (v.json) answers 2.5 s late: dictation still plays the recording, not the device voice
  spiele     every learning game: tap targets (buttons, inputs) at least 44 px high on the first screen
  heute      features of 18.12.2026: Satz-Puzzle (right order -> green), 3 Fragen für heute (open, answer),
             Lücken-Lied (all gaps of a song), Verben „Wo? oder Wohin?“, language bar hint, no horizontal overflow
  lesebuch   level filter on the shelf; one riddle chapter per book "Fundbüro Gleis 9": text behind the riddle is not on the
             page, wrong/right answer, keyboard, reload, back button, "Weiterlesen" without an answer, all exercises
  simulation model test: question before handing in (what is missing, jump there), finished results open again after
             another exam and a reload, self-rating goes to the right result, time up while the question is open
Every check also fails on JS errors / console errors on the way.

Usage (site served on :8765):  py -X utf8 tools/qa/features.py [laute diktat hoeren slowlist spiele heute lesebuch simulation]
Results: qa-out/features.json; exit code 1 when a check failed."""
import json, os, re, subprocess, sys, time
try:
    from playwright.sync_api import sync_playwright
except ModuleNotFoundError:
    sys.exit("Python-Playwright fehlt: python3 -m pip install playwright && python3 -m playwright install chromium")

BASE = os.environ.get("BASE", "http://localhost:8765/")
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
INIT = """window.__tts=[];window.__mp3=[];
if(window.speechSynthesis){window.speechSynthesis.speak=u=>{window.__tts.push(u.text);setTimeout(()=>{try{u.onend&&u.onend({})}catch(e){}},30)}}
const _P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){const s=this.currentSrc||this.src;if(s)window.__mp3.push(s);
  const t=this;setTimeout(()=>{try{t.dispatchEvent(new Event('ended'))}catch(e){}},60);return Promise.resolve()};
try{localStorage.setItem('dmd.tour','1')}catch(e){}"""
FNV = """const normT=s=>String(s??'').replace(/\\s+/g,' ').trim();
const fnv=s=>{let h=0x811c9dc5;for(const b of new TextEncoder().encode(normT(s))){h^=b;h=Math.imul(h,0x01000193)>>>0}return 't'+h.toString(16).padStart(8,'0')};"""
norm = lambda s: re.sub(r"[^\wäöüß ]", "", (s or "").lower()).strip()


class Run:
    def __init__(self, p):
        self.b = p.chromium.launch()
        self.results = {}

    def page(self, slow_list=False):
        ctx = self.b.new_context(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
        if slow_list:
            def slow(route):
                time.sleep(2.5)
                route.continue_()
            ctx.route(re.compile(r".*/audio/tts/(v|index)\.json.*"), slow)
        pg = ctx.new_page()
        pg.add_init_script(INIT)
        pg.errs = []
        pg.on("pageerror", lambda e: pg.errs.append("JS " + str(e)[:160]))
        pg.on("console", lambda m: pg.errs.append("console " + m.text[:160]) if m.type == "error" else None)
        pg.on("response", lambda r: pg.errs.append(f"HTTP{r.status} {r.url}") if r.status >= 400 and r.url.startswith(BASE) else None)
        return pg

    def done(self, name, pg, problems, info=""):
        ov = pg.evaluate("document.documentElement.scrollWidth > innerWidth + 1")
        if ov:
            problems.append("waagerechter Überlauf")
        problems += pg.errs
        self.results[name] = {"ok": not problems, "problems": problems, "info": info}
        print(("OK   " if not problems else "FEHL ") + name + (f" – {info}" if info else ""))
        for x in problems[:10]:
            print("       ", x)
        pg.context.close()


def go(pg, h, wait=1200):
    """Open a route; the same #route again is opened fresh (a plain goto would not fire hashchange)."""
    if pg.url.startswith(BASE) and pg.url != "about:blank":
        pg.evaluate("h => { location.hash = '#__qa'; location.hash = h; }", h if h != "#" else "")
    else:
        pg.goto(BASE + h)
    pg.wait_for_timeout(wait)


def t_laute(run):
    for sec in ["vokale", "umlaute", "ch-sch"]:
        pg, prob = run.page(), []
        go(pg, f"#laute/{sec}", 1500)
        pg.evaluate("() => { const o = DM.speak; window.__said = []; DM.speak = (t, opt) => { window.__said.push(t); return o(t, opt); }; }")
        rounds = good = bad = 0
        for _ in range(12):
            if not pg.query_selector("#lt-q-play"):
                break
            n_mp3 = pg.evaluate("window.__mp3.length")
            pg.click("#lt-q-play")
            pg.wait_for_timeout(250)
            said = pg.evaluate("window.__said[window.__said.length-1] || ''")
            mp3 = pg.evaluate(f"window.__mp3.slice({n_mp3})")
            want = pg.evaluate("t => { " + FNV + " return DM.ttsSrc(fnv(t)); }", said)
            if want and not any(want.split("?")[0] in u for u in mp3):
                prob.append(f"{sec}: „{said}“ spielt {mp3[-1:] or 'nichts'} statt {want}")
            opts = pg.evaluate("[...document.querySelectorAll('.lt-opt')].map(b => b.textContent)")
            pick = next((k for k, o in enumerate(opts) if norm(o) == norm(said)), None)
            wrong_try = rounds == 1 and len(opts) > 1  # 2nd round: answer wrong on purpose
            k = pick if pick is not None and not wrong_try else (1 - pick if pick in (0, 1) and wrong_try else 0)
            pg.click(f'.lt-opt[data-opt="{k}"]')
            fb = pg.evaluate("(document.querySelector('#lt-q-fb')||{}).className || ''")
            right = pg.evaluate("(document.querySelector('.lt-opt.is-right')||{}).textContent || ''")
            if pick is not None and norm(right) != norm(said):
                prob.append(f"{sec}: gehört „{said}“, als richtig markiert „{right}“")
            if pick is not None:
                exp = "bad" if wrong_try else "good"
                if exp not in fb:
                    prob.append(f"{sec}: Antwort {'falsch' if wrong_try else 'richtig'} gewählt, Rückmeldung „{fb}“")
                good += exp == "good"
                bad += exp == "bad"
            rounds += 1
            nx = pg.query_selector("#lt-q-next")
            if nx:
                nx.click()
                pg.wait_for_timeout(120)
        if pg.query_selector("#lt-q-write"):  # write round
            pg.click("#lt-q-write")
            pg.wait_for_timeout(200)
            n0 = pg.evaluate("window.__said.length")
            pg.click("#lt-w-play")
            pg.wait_for_timeout(200)
            said = pg.evaluate(f"window.__said[{n0}] || ''")
            pg.fill("#lt-w-in", said)
            pg.click("#lt-w-check")
            fb = pg.evaluate("(document.querySelector('#lt-w-fb')||{}).className || ''")
            if "good" not in fb:
                prob.append(f"{sec}: Schreibrunde „{said}“ richtig getippt, Rückmeldung „{fb}“")
        if rounds < 3:
            prob.append(f"{sec}: nur {rounds} Runden gespielt")
        run.done(f"laute/{sec}", pg, prob, f"{rounds} Runden, {good}× richtig + {bad}× falsch geprüft")


def diktat_round(pg, lv, mode, prob):
    """Start a dictation round; returns (text, key) of the first sentence from the played MP3."""
    go(pg, f"#diktat/{lv}")
    pg.check(f'input[name=lh-m][value="{mode}"]')
    pg.click("#dk-go")
    pg.wait_for_timeout(900)
    mp3 = pg.evaluate("window.__mp3.filter(u => u.includes('/audio/tts/'))")
    key = re.search(r"/audio/tts/([^/?]+)\.mp3", mp3[-1]).group(1) if mp3 else None
    if not key:
        prob.append(f"{lv}/{mode}: keine Aufnahme gespielt (Gerätestimme: {pg.evaluate('window.__tts.length')})")
        return None, None
    text = pg.evaluate("([lv, k]) => (DM.diktat[lv].find(s => s[1] === k) || [])[0] || ''", [lv, key])
    if not text:
        prob.append(f"{lv}/{mode}: gespielte Datei {key} gehört zu keinem Satz von {lv}")
    return text, key


def t_diktat(run):
    pg, prob = run.page(), []
    # A1 easy: fill the gaps with the right words
    text, key = diktat_round(pg, "A1", "gap", prob)
    if text:
        words = text.split(" ")
        for g in pg.query_selector_all(".dk-gap"):
            w = re.sub(r"[.,!?;:„“]", "", words[int(g.get_attribute("data-i"))])
            g.fill(w)
        pg.click("#dk-check")
        if not pg.query_selector("#dk-res .dk-ok"):
            prob.append(f"A1 Leicht: richtige Wörter für „{text}“ nicht als richtig erkannt: {pg.inner_text('#dk-res')[:80]}")
    # A2 hard: right / case mistake / wrong
    for variant in ("right", "case", "wrong"):
        text, key = diktat_round(pg, "A2", "full", prob)
        if not text:
            continue
        typed = text
        if variant == "case":
            w = text.split(" ")
            # Sie/Ihnen/Ihr… cannot be heard: diktat.js accepts both spellings there (POLITE), so change another word
            i = next((i for i, x in enumerate(w) if i and x[:1].isupper() and not re.match(r"(Sie|Ihnen|Ihr\w*|Euch|Euer\w*|Dich|Dir|Du|Dein\w*)\b", x)), None)
            if i is None:
                i = next(i for i, x in enumerate(w) if x[:1].islower())
                w[i] = w[i][:1].upper() + w[i][1:]
            else:
                w[i] = w[i][:1].lower() + w[i][1:]
            typed = " ".join(w)
        elif variant == "wrong":
            typed = "Das ist ein ganz anderer Satz ohne Sinn"
        pg.fill("#dk-t", typed)
        pg.click("#dk-check")
        cls = {"right": "dk-ok", "case": "dk-near", "wrong": "dk-no"}[variant]
        if not pg.query_selector(f"#dk-res .{cls}"):
            prob.append(f"A2 Schwer ({variant}): „{typed}“ erwartet .{cls}, bekommen: {pg.inner_text('#dk-res')[:70]}")
    # B1 with microphone: the mode opens (no microphone in the test browser)
    go(pg, "#diktat/B1/sprechen")
    if not pg.query_selector("input[name=lh-m][value=speak]"):
        prob.append("B1: Modus „Mit Mikrofon“ fehlt")
    run.done("diktat", pg, prob, "A1 Leicht, A2 Schwer (richtig/Groß-klein/falsch), B1 Mikrofon")


def t_hoeren(run):
    pg, prob = run.page(), []
    go(pg, "#hoeren/dtz-1/0", 1500)  # loads the listening data
    n = pg.evaluate("(() => { const it = DM.listeningExam['dtz-1'].items; let b = 0; it.forEach((x, i) => { if (x.questions.length > it[b].questions.length) b = i; }); return b; })()")
    go(pg, f"#hoeren/dtz-1/{n}", 1500)
    item = pg.evaluate(f"DM.listeningExam['dtz-1'].items[{n}]")
    pg.click("#dm-play")
    pg.wait_for_timeout(500)
    mp3 = pg.evaluate("window.__mp3")
    if not any(f"/audio/tts/{item['id']}.mp3" in u for u in mp3):
        prob.append(f"Abspielen: {mp3[-1:] or 'keine Aufnahme'} statt audio/tts/{item['id']}.mp3")
    qs = item["questions"]
    for i, q in enumerate(qs):
        pg.check(f'input[name="q{i}"][value="{q["answer"]}"]')
    pg.click("#dm-lq button.dm-btn:not([type=button])")
    score = pg.inner_text("#dm-lq-score")
    if f"{len(qs)} von {len(qs)} richtig" not in score:
        prob.append(f"alle richtig, Anzeige: „{score}“")
    pg.click("#dm-lq-reset")
    for i, q in enumerate(qs):
        pg.check(f'input[name="q{i}"][value="{(q["answer"] + 1) % len(q["options"])}"]')
    pg.click("#dm-lq button.dm-btn:not([type=button])")
    nbad = pg.evaluate("document.querySelectorAll('#dm-lq .dm-feedback.bad').length")
    if nbad != len(qs) or f"0 von {len(qs)} richtig" not in pg.inner_text("#dm-lq-score"):
        prob.append(f"alle falsch: {nbad} von {len(qs)} rot markiert, Anzeige „{pg.inner_text('#dm-lq-score')}“")
    run.done("hoeren/dtz-1", pg, prob, f"{len(qs)} Fragen richtig + falsch")


def t_slowlist(run):
    pg, prob = run.page(slow_list=True), []
    text, key = diktat_round(pg, "A2", "full", prob)
    pg.wait_for_timeout(2500)
    if text and pg.evaluate("window.__tts.length"):
        prob.append(f"Gerätestimme benutzt: {pg.evaluate('window.__tts')[:2]}")
    go(pg, "#hoeren/dtz-1/1", 3500)
    if "KI-Stimmen" not in pg.inner_text("main"):
        prob.append("Hören: Hinweis „Computerstimme“, obwohl es eine Aufnahme gibt (Liste kam spät)")
    run.done("langsame Audio-Liste (2,5 s)", pg, prob, "Diktat + Hören")


def t_spiele(run):
    games = json.loads(subprocess.run(["node", os.path.join(R, "tools", "spiele-meta.js")], cwd=R, capture_output=True, text=True, encoding="utf-8", check=True).stdout)
    pg, prob = run.page(), []
    for g in games:
        if g["id"] == "lino":
            continue
        go(pg, f"#spiele/{g['id']}", 1300)
        # timed games show a ready card first ("Los geht’s", #sp-los): tap it before looking for #sp-start
        if pg.query_selector("#sp-los"):
            pg.click("#sp-los")
            pg.wait_for_timeout(700)
        if pg.query_selector("#sp-start"):
            pg.click("#sp-start")
            pg.wait_for_timeout(700)
            if pg.query_selector("#sp-los"):
                pg.click("#sp-los")
                pg.wait_for_timeout(700)
        small = pg.evaluate("""() => [...document.querySelectorAll('main button, main input:not([type=hidden]):not([type=radio]):not([type=checkbox]), main select, main summary, main a.dm-btn')]
          .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !el.closest('[hidden],[aria-hidden="true"]') && r.height < 43.5; })
          .map(el => `${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)} ${(el.id ? '#' + el.id : '.' + String(el.className).split(' ')[0])} „${(el.textContent || el.value || '').trim().slice(0, 20)}“`)""")
        for s in small[:4]:
            prob.append(f"{g['id']}: Tippfläche {s}")
        if pg.evaluate("document.documentElement.scrollWidth > innerWidth + 1"):
            prob.append(f"{g['id']}: waagerechter Überlauf")
    run.done("spiele (Tippflächen ≥ 44 px)", pg, prob, f"{len(games) - 1} Spiele")


def t_heute(run):
    pg, prob = run.page(), []
    # Satz-Puzzle: tap the parts in the right order
    go(pg, "#satzpuzzle", 1600)
    n = pg.evaluate("document.querySelectorAll('#szp-pool .szp-chip').length")
    for i in range(n):
        pg.click(f'#szp-pool .szp-chip[data-i="{i}"]')
    pg.wait_for_timeout(200)
    if not pg.query_selector("#szp-res.good, .szp-res.good"):
        prob.append(f"Satz-Puzzle: richtige Reihenfolge ({n} Teile) nicht grün: {pg.inner_text('#szp-res')[:60]}")
    # 3 Fragen für heute
    go(pg, "#", 1500)
    if not pg.query_selector("#dm-daily-go"):
        prob.append("3 Fragen: Zeile fehlt auf der Startseite")
    else:
        pg.click("#dm-daily-go")
        pg.wait_for_timeout(1500)
        if not pg.query_selector("#dm-daily-body .dd-q, #dm-daily-body .dd-in, #dm-daily-body .dd-opt"):
            prob.append("3 Fragen: aufgeklappt, aber keine Frage")
    # back after a learning break (last practice 10 days ago, 20 due mistakes): short round of 5 instead of the whole list
    pg.evaluate("""() => { const t = Date.now() - 10 * 864e5, m = JSON.parse(localStorage.getItem('dmd.v1') || '{}');
      delete m.daily; delete m.pause; m.last = { route: 'grammatik/perfekt', title: 'Perfekt', ts: t };
      m.fehler = { v: 1, learned: 0, items: Array.from({ length: 20 }, (_, i) => ({ id: 'f' + i, q: 'Frage ' + i, a: 'bin', src: 'Test', box: 1 + i % 4, due: t, n: 1, added: t, last: t })) };
      localStorage.setItem('dmd.v1', JSON.stringify(m)); location.hash = ''; location.reload(); }""")
    pg.wait_for_timeout(1800)
    if not pg.query_selector('#dm-daily a[href="#fehler/pause"]'):
        prob.append("Runde nach Pause: Block fehlt nach 10 Tagen Pause")
    else:
        pg.click('#dm-daily a[href="#fehler/pause"]')
        pg.wait_for_timeout(500)
        top = pg.inner_text(".fh-top") if pg.query_selector(".fh-top") else ""
        if "1 / 5" not in top:
            prob.append(f"Runde nach Pause: 5 Aufgaben erwartet, Anzeige „{top[:20]}“")
    # Lücken-Lied: all gaps of the first song
    go(pg, "#lieder/a1-01-hallo", 1500)
    sols = pg.evaluate("DM.songs.find(s => s.id === 'a1-01-hallo').gap.solutions")
    ins = pg.query_selector_all(".dm-lyr-in")
    for el in ins:
        el.fill(sols[int(el.get_attribute("data-k"))])
        el.dispatch_event("input")
    pg.wait_for_timeout(200)
    res = pg.inner_text("#dm-lg-res") if pg.query_selector("#dm-lg-res") else ""
    if not ins or not res.startswith(f"{len(ins)} von {len(ins)}"):
        prob.append(f"Lücken-Lied: {len(ins)} Lücken ausgefüllt, Anzeige „{res}“")
    # Verben: Wo? oder Wohin?
    go(pg, "#verben", 1500)
    if not pg.query_selector("details.vb-pairs"):
        prob.append("Verben: Kasten „Wo? oder Wohin?“ fehlt")
    # language bar hint
    go(pg, "#", 1200)
    if pg.evaluate("!!document.querySelector('.dm-lang-hint, [class*=lang-hint], [class*=langhint]')") is False and \
            not pg.evaluate("[...document.querySelectorAll('*')].some(e => /lang/i.test(e.className) && /hint|more|arrow/i.test(e.className))"):
        prob.append("Sprachleiste: Hinweis-Pfeil nicht gefunden")
    run.done("neu am 18.12.", pg, prob, "Satz-Puzzle, 3 Fragen, Lücken-Lied, Wo/Wohin, Sprachleiste")


def t_lesebuch(run):
    pg, prob, n_ex = run.page(), [], 0
    want = lambda ok, msg: None if ok else prob.append(msg)
    go(pg, "#lesen", 1500)
    want(pg.locator(".lb-book").count() == 16, "Regal: nicht 16 Bücher")
    pg.click('.lb-lv button[data-lv="B1"]')
    want(pg.locator(".lb-book").count() == 4 and pg.locator(".lb-ser").count() == 4, "Niveau-Filter B1: nicht 4 Bücher in 4 Reihen")
    for bid, n in (("fb-a1a2", 2), ("fb-b1", 5), ("fb-b2", 3), ("fb-c1", 10)):
        d = json.load(open(os.path.join(R, "lesebuch", bid + ".json"), encoding="utf-8"))
        c = next(c for c in d["chapters"] if c["n"] == n); r = c["riddle"]; tag = f"{bid} Kap. {n}: "
        right = r["options"].index(r["answer"]); wrong = (right + 1) % 3
        go(pg, f"#lesen/buch/{bid}", 900)
        pg.click(f'.lb-chs a[href$="/{n}"]'); pg.wait_for_selector(".lb-rid")
        state = lambda: (pg.locator(".lb-text>*").count(), pg.locator(".lb-ex").count())
        closed, full = (r["after"] + 1, 0), (len(c["paragraphs"]), len(c["exercises"]))
        want(state() == closed, tag + f"Text hinter dem Rätsel ist schon da {state()}")
        want(not pg.query_selector("main audio"), tag + "Audio-Player ohne Aufnahme")
        pg.locator(".lb-opt").nth(wrong).tap(); pg.wait_for_timeout(120)
        fb = pg.inner_text(".lb-rfb")
        want(fb.startswith("Noch nicht.") and r["why"] not in fb and state() == closed, tag + f"falsche Antwort: „{fb}“")
        pg.locator(".lb-opt").nth(right).focus(); pg.keyboard.press("Enter")   # keyboard
        want(pg.inner_text(".lb-rfb") == "Richtig! " + r["why"] and state() == full, tag + "richtige Antwort öffnet den Text nicht")
        want(not pg.query_selector(".lb-rsol") and not pg.is_visible(".lb-go"), tag + "nach der Lösung steht noch Auflösung/Weiterlesen")
        pg.reload(); pg.wait_for_selector(".lb-rid"); pg.wait_for_timeout(300)
        want(state() == full and pg.locator(".lb-opt.is-good").count() == 1, tag + "Neu laden vergisst das Rätsel")
        for i, e in enumerate(c["exercises"]):
            box = pg.locator(".lb-ex").nth(i); n_ex += 1
            if e["type"] in ("mc", "tf"):
                for j, it in enumerate(e["items"]):
                    fs = box.locator("fieldset").nth(j); opts = [t.strip() for t in fs.locator("label").all_inner_texts()]  # shown in random order
                    k = opts.index(it["answer"])
                    fs.locator("label").nth((k + 1) % len(opts)).click()
                    want("Richtig ist: " + it["answer"] in fs.locator(".dm-feedback").inner_text(), tag + f"Übung {i + 1}.{j + 1}: falsche Antwort")
                    fs.locator("label").nth(k).click()
                    want("Richtig!" in fs.locator(".dm-feedback").inner_text(), tag + f"Übung {i + 1}.{j + 1}: richtige Antwort")
            else:
                if e["type"] == "order":
                    want(box.locator(".lb-order li").count() == sum(it["answer"].count("–") + 1 for it in e["items"]), tag + f"Übung {i + 1}: Teile falsch getrennt")
                if e["type"] == "gap":
                    for j, it in enumerate(e["items"]): box.locator("input").nth(j).fill(it["answer"])
                box.locator(".lb-show").click()
                want(all(it["answer"] in box.inner_text() for it in e["items"]), tag + f"Übung {i + 1}: Lösung fehlt")
                if e["type"] == "gap": want(box.locator("input.is-good").count() == len(e["items"]), tag + f"Übung {i + 1}: Lücken nicht grün")
        nxt = f"#lesen/buch/{bid}/{n + 1 if n < 10 else 'loesungen'}"
        pg.click(f'.lb-next a[href="{nxt}"]'); pg.wait_for_timeout(500)
        if n < 10:   # next chapter: read on without an answer
            c2 = next(c for c in d["chapters"] if c["n"] == n + 1)
            want(pg.locator(".lb-ex").count() == 0, tag + "nächstes Kapitel ist schon offen")
            pg.focus(".lb-go"); pg.keyboard.press("Enter")
            want(state() == (len(c2["paragraphs"]) + 1, len(c2["exercises"])) and c2["riddle"]["why"] in pg.inner_text(".lb-rsol"), tag + "Weiterlesen ohne Antwort")
            want(pg.evaluate("document.activeElement.id") == "lb-rest", tag + "Fokus nach Weiterlesen")
        else:
            want(pg.inner_text(".lb-sol").count("Rätsel\n") == 10, tag + "Lösungsseite ohne Rätsel")
        pg.go_back(); pg.wait_for_selector(".lb-rid"); pg.wait_for_timeout(400)
        want(pg.inner_text("h1").startswith(f"{n}.") and state() == full, tag + "Zurück-Knopf")
    run.done("lesebuch", pg, prob, f"Niveau-Filter, 4 Bücher: Rätsel, Neu laden, Zurück, Weiterlesen, {n_ex} Übungen")


def t_simulation(run):
    """Model test DTZ + LiD: question before handing in, results can be opened again, ratings go to the right result."""
    pg, prob = run.page(), []
    pg.set_default_timeout(8000)
    def want(c, msg):
        if not c: prob.append(msg)
    sim = lambda: pg.evaluate("JSON.parse(JSON.stringify(DM.store.sim))")
    def start(tid, g):
        go(pg, f"#simulation/{tid}"); pg.wait_for_selector(f'[data-start="{g}"]')
        pg.click(f'[data-start="{g}"]'); pg.click("#sim-c-free"); pg.wait_for_selector("#sim-submit2"); pg.wait_for_timeout(300)
    small = "[...document.querySelectorAll('#sim-ask button')].filter(b=>b.offsetHeight<44).length"
    # 1. written part: one right, one wrong answer, the rest open
    start("dtz", "written")
    pg.evaluate("window.__it=DM.sim.prepare(SIM.dtz).sections.flatMap(s=>s.parts).flatMap(p=>p.items||[])")
    a1, a2 = pg.evaluate("[__it[0].a, __it[1].a ? 0 : 1]")
    pg.click(f'.sim-opt[data-n="1"][data-i="{a1}"]'); pg.click(f'.sim-opt[data-n="2"][data-i="{a2}"]')
    want("Ein Text ist noch leer" in pg.inner_text("#sim-open"), "Zeile am Ende nennt den leeren Text nicht")
    pg.click("#sim-submit"); pg.wait_for_selector("#sim-ask")
    txt = pg.inner_text("#sim-ask")
    want("Schreiben" in txt and "noch kein Text" in txt and "ohne Antwort" in txt and "nichts beantwortet" in txt, "Frage vor der Abgabe unvollständig: " + txt[:120])
    want(pg.evaluate(small) == 0, "Knöpfe in der Frage unter 44 px")
    want(pg.evaluate("(()=>{const r=document.querySelector('#sim-ask-go').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>=0})()"), "Trotzdem abgeben ist nicht im Bild")
    want("Uhr läuft" not in txt, "Uhr-Hinweis ohne Uhr")
    for w, h in ((568, 320), (640, 300), (844, 340), (320, 480)):   # phone held sideways: both buttons can be reached and tapped
        pg.set_viewport_size({"width": w, "height": h})
        for b in ("#sim-ask-back", "#sim-ask-go"):
            try: pg.click(b, trial=True, timeout=2000)
            except Exception: prob.append(f"{b} bei {w}×{h} nicht antippbar")
    pg.set_viewport_size({"width": 360, "height": 780})
    pg.click("#sim-ask-h")   # tap on plain text: Escape must still work
    pg.keyboard.press("Escape")
    want(pg.locator("#sim-ask").count() == 0 and pg.evaluate("!document.querySelector('main').inert && document.activeElement.id") == "sim-submit", "Escape schließt nicht sauber")
    pg.click("#sim-submit2"); pg.click("#sim-ask [data-miss] >> nth=1")
    want(pg.evaluate("document.activeElement.closest('.sim-item')?.dataset.item") == "3", "Sprung zur ersten offenen Aufgabe")
    pg.click("#sim-submit2"); pg.locator("#sim-ask [data-miss]").first.click()
    want(pg.evaluate("document.activeElement.matches('[data-w]')"), "Sprung zum Schreiben")
    pg.keyboard.type("Liebe Frau Muster, vielen Dank."); pg.wait_for_timeout(200)
    pg.click("#sim-submit"); want("erst 5 Wörter" in pg.inner_text("#sim-ask"), "kurzer Text wird nicht genannt")
    pg.click("#sim-ask-go"); pg.wait_for_selector("#sim-sum"); pg.wait_for_timeout(300)
    # 2. oral part afterwards: nothing to ask, two taps hand in
    start("dtz", "oral")
    pg.click("#sim-submit2"); want(pg.locator("#sim-ask").count() == 0, "mündlich: Frage, obwohl nichts prüfbar ist")
    go(pg, "#simulation/dtz"); want(pg.locator(".sim-startcard a.sim-reslink").count() == 1, "Ergebnis fehlt, während die mündliche Prüfung läuft")
    pg.click(".sim-startcard a.sim-reslink"); pg.wait_for_selector("#sim-sum")
    pg.click("#sim-again"); pg.wait_for_timeout(500)
    want(sim()["dtz"]["mode"] == "oral" and not sim()["dtz"]["done"] and pg.evaluate("location.hash") == "#simulation/dtz", "laufende Prüfung ging beim Zurückblicken verloren")
    go(pg, "#simulation/dtz/run"); pg.click("#sim-submit2"); pg.click("#sim-submit2"); pg.wait_for_selector("#sim-sum"); pg.wait_for_timeout(300)
    # 3. reload, open the written result again, rate the text
    go(pg, "#simulation/dtz"); pg.reload(); pg.wait_for_selector(".sim-startcard a.sim-reslink")
    want(pg.locator(".sim-startcard a.sim-reslink").count() == 2 and pg.locator(".sim-hist a.sim-reslink").count() == 2, "Links zu beiden Ergebnissen fehlen")
    want(pg.evaluate("[...document.querySelectorAll('.sim-reslink')].every(a=>a.offsetHeight>=44)"), "Ergebnis-Link unter 44 px")
    before = sim()["dtz_hist"]
    pg.locator(".sim-startcard a.sim-reslink").first.click(); pg.wait_for_selector("#sim-sum"); pg.wait_for_timeout(300)
    want("Abgegeben am" in pg.inner_text(".dm-lead") and "Liebe Frau Muster" in pg.input_value(".sim-yours textarea"), "altes Ergebnis ohne Datum oder Text")
    want(pg.locator(".sim-item.rv-ok").count() == 1 and pg.locator('[data-item="2"] .is-wrong').count() == 1, "alte Antworten falsch angezeigt")
    pg.locator("[data-rate]").first.check(); pg.wait_for_timeout(200)
    h = json.loads(pg.evaluate("JSON.stringify(DM.store.sim.dtz_hist)"))
    want(h[0]["sk"] != before[0]["sk"] and h[1] == before[1], "Bewertung landet beim falschen Ergebnis")
    pg.reload(); pg.wait_for_selector("[data-rate]"); want(pg.locator("[data-rate]").first.is_checked(), "Bewertung nach Neuladen weg")
    # 4. LiD with clock: the question does not stop the clock; time up closes it and hands in
    go(pg, "#simulation/lid"); pg.click('[data-start="written"]')
    want(pg.locator("#sim-c-clock").count() == 0, "LiD startet ohne Frage nach dem Bundesland"); pg.select_option("#lid-land-first", "be")
    pg.click("#sim-c-clock"); pg.wait_for_selector("#sim-submit")
    pg.click("#sim-submit"); want("Uhr läuft weiter" in pg.inner_text("#sim-ask"), "Uhr-Hinweis fehlt")
    pg.evaluate("DM.store.sim.lid.left = 62"); pg.wait_for_selector("#sim-toast.on", timeout=5000); pg.wait_for_timeout(400)
    over = "(()=>{const t=document.querySelector('#sim-toast').getBoundingClientRect();return [...document.querySelectorAll('#sim-ask .dm-btn')].some(b=>{const r=b.getBoundingClientRect();return t.bottom>r.top&&t.top<r.bottom})})()"
    for w, h in ((320, 568), (360, 640), (568, 320), (1280, 800)):
        pg.set_viewport_size({"width": w, "height": h}); want(not pg.evaluate(over), f"Zeitwarnung liegt bei {w}×{h} auf einem Knopf")
    pg.set_viewport_size({"width": 360, "height": 780})
    pg.evaluate("DM.store.sim.lid.left = 1"); pg.wait_for_selector("#sim-sum", timeout=6000)
    want(pg.locator("#sim-ask").count() == 0 and not pg.evaluate("document.querySelector('main').inert"), "Frage bleibt nach Ablauf der Zeit stehen")
    # 5. LiD complete: no question, second tap hands in
    start("lid", "written")
    for i in range(1, 34): pg.click(f'.sim-opt[data-n="{i}"][data-i="0"]')
    want("Alle Aufgaben beantwortet" in pg.inner_text("#sim-open"), "Zeile am Ende: alles beantwortet")
    pg.click("#sim-submit2"); want(pg.locator("#sim-ask").count() == 0, "Frage, obwohl alles beantwortet ist")
    pg.click("#sim-submit2"); pg.wait_for_selector("#sim-sum")
    run.done("simulation", pg, prob, "Frage vor der Abgabe, Ergebnis wieder öffnen, Bewertung, Zeit um, LiD")


TESTS = {"laute": t_laute, "diktat": t_diktat, "hoeren": t_hoeren, "slowlist": t_slowlist, "spiele": t_spiele, "heute": t_heute, "lesebuch": t_lesebuch, "simulation": t_simulation}


def main():
    want = [a for a in sys.argv[1:] if a in TESTS] or list(TESTS)
    with sync_playwright() as p:
        run = Run(p)
        for name in want:
            try:
                TESTS[name](run)
            except Exception as e:  # noqa: BLE001 – one broken check must not stop the others
                run.results[name] = {"ok": False, "problems": [f"Test abgebrochen: {str(e)[:200]}"]}
                print("FEHL", name, "– Test abgebrochen:", str(e)[:200])
        run.b.close()
    os.makedirs(os.path.join(R, "qa-out"), exist_ok=True)
    json.dump(run.results, open(os.path.join(R, "qa-out", "features.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    bad = [k for k, v in run.results.items() if not v["ok"]]
    print(f"\n{len(run.results) - len(bad)} von {len(run.results)} Prüfungen OK")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
