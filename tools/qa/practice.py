#!/usr/bin/env python3
"""Checks the three practice features of the learning games (spiele.js) with a fast-forwarded clock, 360 x 640 px:

  fehler   "Nur meine Fehler üben": every game is played with random answers; the button appears exactly when tasks were
           answered wrong, the next round asks exactly these tasks, no record is written, nothing is added to the mistakes notebook
  pause    tab in the background: clock, falling cards and sound stop, overlay "Pause", goes on only after tap or key with the
           same remaining time; no overlay without a running clock, a clock stopped for an explanation stays stopped
  ruhe     "In Ruhe – ohne Uhr": choice on the ready card / rules page is remembered, nothing moves, no time is shown,
           nothing is cut off or too small to tap, result page appears, no record

Usage (site served on :8765):  python3 tools/qa/practice.py [fehler|pause|ruhe|<game id> ...]
Exit code 1 when a check failed. Four browsers in parallel, about one minute."""
import multiprocessing as mp
import os
import sys
try:
    from playwright.sync_api import sync_playwright
except ModuleNotFoundError:
    sys.exit("Python-Playwright fehlt: python3 -m pip install playwright && python3 -m playwright install chromium")

BASE = os.environ.get("BASE", "http://localhost:8765/")
TIMED = ["alltag-sprint", "alltag-wo", "alltag-formular", "b2-nvv", "b2-redemittel", "b2-recht", "artikel", "verben", "endungen",
         "b1-bereiche", "b1-stil", "b2-konnektor", "b2-nominal", "b2-praep", "lid-pruefung", "lid-staat"]
STOPWATCH = ["memory", "lid-zeitstrahl", "b2-ablauf"]  # clock without ready card: choice on the rules page
NO_BUTTON = {"memory": "keine falschen Aufgaben", "karteikarten": "eigene Wiederholung", "lino": "eigenes Spiel"}
INIT = """
window.DM_TEST = {}; window.__stops = 0;
if (window.speechSynthesis) { let on = 0; speechSynthesis.speak = u => { on = 1; setTimeout(() => { on = 0; u.onend && u.onend({}); }, window.__long || 40); }; speechSynthesis.cancel = () => { if (on) window.__stops++; on = 0; }; }
HTMLMediaElement.prototype.play = function () { const t = this; t.__on = 1; setTimeout(() => t.__on && t.dispatchEvent(new Event('ended')), window.__long || 60); return Promise.resolve(); };
HTMLMediaElement.prototype.pause = function () { if (this.__on) window.__stops++; this.__on = 0; };
try { localStorage.setItem('dmd.tour', '1'); } catch {}
window.__hidden = false;
Object.defineProperty(document, 'hidden', { get: () => window.__hidden });
window.away = on => { window.__hidden = on; document.dispatchEvent(new Event('visibilitychange')); };
// keep the api of the running game and what it hands to api.finish
window.spy = () => DMGame.list().forEach(g => { if (g.__spy) return; g.__spy = 1; const st = g.start;
  g.start = function (api, opt) { if (window.__api !== api) { window.__api = api; window.__fin = null; window.__steps = new Set(); const f = api.finish; api.finish = r => { window.__fin = r; return f(r); }; }
    return st.call(this, api, opt); }; });
const seen = b => b && !b.disabled && b.getClientRects().length;
window.bot = (every = 130) => { clearInterval(window.__bot); window.__bot = setInterval(() => {
  const root = document.querySelector('.sp-play');
  if (!root || document.querySelector('.sp-result,.sp-done')) return clearInterval(window.__bot);
  const st = root.querySelector('.sp-prog-n').textContent.match(/(\\d+) ?(?:\\/|von) ?(\\d+)/); if (st) window.__steps.add(+st[2]);
  if (Math.random() < .25) return;
  const n = document.getElementById('sp-next'); if (seen(n)) return n.click();
  const sol = root.querySelector('#sp-brief-sol'); if (seen(sol)) return sol.click();
  const chk = [...root.querySelectorAll('#sp-satzbau-check,#sp-brief-check')].find(seen); if (chk) return chk.click();
  const mole = [...root.querySelectorAll('.ar-mole.is-up')]; if (mole.length) return mole[Math.floor(Math.random() * mole.length)].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  const bs = [...root.querySelectorAll('.sp-area button, .sp-area [role=button], .sp-area [tabindex="0"]')].filter(b => seen(b) && !b.matches('.ar-joker,.is-placed,.ar-say,[class*=say],[class*=play],#sp-satzbau-reset,.sp-nid-fig'));
  if (bs.length) { const b = bs[Math.floor(Math.random() * bs.length)]; b.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  else { const r = root.querySelector('#sp-satzbau-reset'); if (seen(r)) r.click(); }
}, every); };
"""


class T:
    def __init__(self, b):
        self.ctx = b.new_context(viewport={"width": 360, "height": 640}, is_mobile=True, has_touch=True)
        self.pg = self.ctx.new_page()
        self.pg.clock.install()
        self.pg.add_init_script(INIT)
        self.prob = []
        self.pg.on("pageerror", lambda e: self.prob.append("JS " + str(e)[:160]))
        self.pg.on("console", lambda m: self.prob.append("console " + m.text[:160]) if m.type == "error" or "[spiele]" in m.text else None)

    def js(self, code, arg=None):
        return self.pg.evaluate(code, arg)

    def run(self, ms):
        self.pg.clock.run_for(ms)

    def open(self, gid, rules=False, long=0):
        self.pg.goto(BASE + "#spiele")
        self.pg.wait_for_function("window.DMGame && DMGame.list().some(g => g.id === 'lino')")
        self.js("l => { spy(); window.__long = l; }", long)
        self.js("h => { location.hash = h; }", f"#spiele/{gid}" + ("/regeln" if rules else ""))
        self.pg.wait_for_selector("#sp-start" if rules else ".sp-play")
        self.run(300)

    def go(self, calm=False):
        """ready card (when there is one): choose and start"""
        if self.pg.query_selector("#sp-los"):
            if calm:
                self.js("document.querySelector('input[name=sp-calm][value=\"1\"]').click()")
            self.pg.click("#sp-los")
            self.run(100)

    def chapter(self, gid):
        """story games: open the first chapter / station"""
        if gid == "nid" and self.pg.query_selector(".sp-nid-who"):
            self.pg.click(".sp-nid-who button")
            self.pg.click(".sp-nid-map button")
        if gid == "mikula":
            self.pg.wait_for_selector("#sp-next:not([hidden]), [data-st]")
            if not self.pg.query_selector("[data-st]"):
                self.pg.click("#sp-next")
            self.run(400)  # taps right after a new screen are ignored for a moment
            self.pg.click("[data-st]:not([disabled])")
            self.pg.wait_for_selector("#sp-next:not([hidden])")

    def play(self):
        self.js("bot()")
        for _ in range(60):
            self.run(15000)
            if self.pg.query_selector(".sp-result,.sp-done"):
                return True
        self.prob.append("Runde endet nicht")
        return False

    def saved(self):
        return self.js("() => JSON.stringify([localStorage['dm-spiele'], localStorage['dm-nid'], localStorage['dm-mikula'], (localStorage['dm-tagesmix'] || ''), DMFehler.list().map(x => [x.id, x.n, x.box])])")

    def expect(self, ok, text):
        if not ok:
            self.prob.append(text)


def fehler(t, gid, opt=None):
    t.open(gid)
    if opt:
        t.js("([g, o]) => { localStorage.setItem('dm-spiele', JSON.stringify({ [g]: { best: 0, opt: o } })); location.hash = '#spiele/' + g + '/' + o; }", [gid, opt])
        t.run(300)
    own = gid in ("tagesmix", "mikula")  # these games have their own end screen
    for _ in range(6):
        t.go()
        t.chapter(gid)
        if not t.play():
            return ""
        btn = t.pg.query_selector("#sp-errors")
        n = len(t.pg.query_selector_all(".ch-review li, .sp-mk-review li")) if own else t.js("new Set((__fin.wrong || []).map(w => w.task).filter(x => x != null)).size")
        bad = n if own else t.js("(__fin?.wrong || []).length")
        t.expect(bool(btn) == bool(bad) or gid in NO_BUTTON, f"Knopf {'da' if btn else 'fehlt'} bei {bad} Fehlern")
        if btn or gid in NO_BUTTON:
            break
        t.pg.reload()
        t.open(gid)
    if gid in NO_BUTTON:
        t.expect(not btn, "Knopf ohne Funktion")
        return "kein Knopf: " + NO_BUTTON[gid]
    if not btn:
        return "keine Fehler gemacht"
    t.expect(f"({n})" in btn.inner_text(), f"Knopf „{btn.inner_text()}“, erwartet {n}")
    r = btn.bounding_box()
    t.expect(r["height"] >= 44, f"Knopf nur {r['height']} px hoch")
    old = t.saved()
    if not own:
        t.js("window.__want = [...new Set(__fin.wrong.map(w => w.task).filter(x => x != null))]")
    t.js("document.querySelector('#sp-errors').click(); window.__steps = window.__steps || new Set(); __steps.clear()")
    t.run(200)
    if not own:
        t.expect(t.js("__api.practice.length === __want.length && __want.every(x => __api.practice.includes(x))"), "andere Aufgaben als die Fehler")
    t.go()
    if gid in TIMED:  # practice has no clock and no lives: otherwise mistakes stay open and the result page still says "alle verbessert"
        t.expect(not t.js("[...document.querySelectorAll('.sp-time:not([hidden]), .sp-lives:not([hidden])')].some(x => x.textContent.trim())"), "Uhr oder Leben in der Übungsrunde")
    if not t.play():
        return ""
    steps = t.js("[...__steps]")
    if gid not in ("brief", "nid"):  # "Schritt 1/3" and form pages count differently, checked with max below
        t.expect(steps == [n], f"Aufgaben in der Übungsrunde {steps}, erwartet {n}")
    if not own:
        mx = t.js("__fin.max || 0")
        t.expect(mx in (0, n, 2 * n) or gid == "verben", f"Höchstwert {mx}, erwartet {n}")
        t.expect(t.js("__fin.wrong.every(w => __want.includes(w.task))"), "Fehler gehört nicht zu den geübten Aufgaben")
        t.expect("ohne Rekord" in t.pg.inner_text(".sp-result"), "Hinweis „ohne Rekord“ fehlt")
    t.expect(t.saved() == old, "Übungsrunde hat gespeichert (Rekord, Fortschritt oder Fehlerheft)")
    return f"{n} Fehler geübt"


STATE = """() => [document.querySelector('.sp-time:not([hidden])')?.textContent || '', [...document.querySelectorAll('.ar-fall,.ar-mole')].map(x => x.style.transform + x.className + x.textContent).join('|'),
  document.querySelector('.sp-area').textContent]"""


def pause(t, gid, _=None):
    t.open(gid)
    t.go()
    if gid == "memory":
        t.pg.click(".sp-memory-card")
    t.run(3300)
    a = t.js(STATE)
    t.js("window.__long = 9000; DM.speak && __api.speak('Hallo'); window.__stops = 0")
    t.run(50)
    a = t.js(STATE)
    t.js("away(true)")
    t.expect(t.js("__stops") > 0, "Ton läuft im Hintergrund weiter")
    t.run(30000)
    t.js("away(false)")
    t.run(5000)
    t.expect(t.js(STATE) == a, "Spiel läuft in der Pause weiter")
    t.expect(t.pg.is_visible(".sp-pause button"), "keine Pause-Anzeige")
    t.expect(t.js("(() => { const r = document.querySelector('.sp-pause').getBoundingClientRect(), b = document.activeElement; return r.width === innerWidth && r.height >= innerHeight && !!b.closest('.sp-pause') && b.offsetHeight >= 44 && document.elementFromPoint(20, 20).closest('.sp-pause') !== null; })()"), "Pause deckt das Spiel nicht ab oder Knopf ohne Fokus")
    for k in ("ArrowLeft", "2", "Tab"):
        t.pg.keyboard.press(k)
    t.expect(t.pg.is_visible(".sp-pause") and t.js(STATE) == a, "andere Taste beendet die Pause")
    t.pg.keyboard.press("Enter") if gid in TIMED[::2] else t.pg.mouse.click(180, 60)
    t.expect(not t.pg.query_selector(".sp-pause"), "Pause bleibt stehen")
    sec = lambda x: (lambda s: int(s[0]) * 60 + int(s[1]) if len(s) == 2 else int(s[0]) if s[0] else None)(x[0].replace("⏱", "").strip().split(":"))
    if sec(a) is not None:
        t.run(2000)
        d = abs(sec(t.js(STATE)) - sec(a))
        t.expect(d == 2, f"nach 2 s Weiterspielen {d} s vergangen")
    elif gid not in STOPWATCH:
        t.run(600)
        t.expect(t.js(STATE) != a, "Spiel geht nach der Pause nicht weiter")
    # left while the overlay is open: the next page works, no key listener stays behind
    t.js("away(true); away(false); location.hash = '#spiele'")
    t.run(500)
    t.expect(not t.pg.query_selector(".sp-pause"), "Pause bleibt nach dem Verlassen")
    return ""


def pause_erklaerung(t, gid, _=None):
    """verben: the clock already stands still because of an explanation -> no overlay, clock stays stopped"""
    t.open(gid)
    t.go()
    t.run(2500)
    for _i in range(30):
        t.js("document.querySelector('.ch-opt:not(:disabled)')?.click()")
        if t.pg.is_visible("#sp-next"):
            break
        t.run(1300)
    a = t.js(STATE)
    t.js("away(true)"); t.run(9000); t.js("away(false)"); t.run(9000)
    t.expect(not t.pg.query_selector(".sp-pause"), "Pause trotz stehender Uhr")
    t.expect(t.js(STATE) == a, "gestoppte Uhr ist weitergelaufen")
    return "Uhr stand wegen der Erklärung"


def pause_ohne(t, gid, _=None):
    """listening game without a clock: sound stops, no overlay, the cut-off play is given back"""
    t.open(gid, long=9000)
    t.run(1500)
    t.js("away(true)"); t.run(200); t.js("away(false)"); t.run(200)
    t.expect(not t.pg.query_selector(".sp-pause"), "Pause in einem Spiel ohne Uhr")
    t.expect(t.js("__stops") > 0, "Ton läuft weiter")
    t.expect("noch 3×" in t.pg.inner_text(".sp-area"), "abgebrochenes Hören zählt mit")
    return "ohne Uhr"


FIT = """() => { const out = [], W = innerWidth;
  for (const b of document.querySelectorAll('.sp-area button, .ar-fall, .ar-q, .sp-area .ch-level span')) { const r = b.getBoundingClientRect(); if (!r.width || b.closest('.ar-hole') && !b.matches('.is-up')) continue;
    if (b.matches('button') && r.height < 43.5) out.push('klein: ' + b.textContent.trim().slice(0, 20));
    if (b.scrollWidth > b.clientWidth + 2 && b.clientWidth || r.left < -1 || r.right > W + 1) out.push('abgeschnitten: ' + b.textContent.trim().slice(0, 25));
    const f = b.closest('.ar-field'); if (f && (r.bottom > f.getBoundingClientRect().bottom + 1 || r.top < f.getBoundingClientRect().top - 1)) out.push('außerhalb des Feldes: ' + b.textContent.trim().slice(0, 25)); }
  const f = document.querySelector('.ar-field'); if (f && f.getBoundingClientRect().bottom > innerHeight + 1) out.push('Feld ragt unten heraus: ' + Math.round(f.getBoundingClientRect().bottom));
  if (document.documentElement.scrollWidth > W + 1) out.push('waagerechter Überlauf'); return out; }"""


def ruhe(t, gid, _=None):
    watch = gid in STOPWATCH
    t.open(gid, rules=watch)
    if watch:
        t.js("document.querySelector('input[name=sp-calm][value=\"1\"]').click()")
        t.pg.click("#sp-start")
        t.run(200)
    else:
        t.expect(t.js("document.querySelector('input[name=sp-calm]:checked').value") == "", "„Mit Uhr“ ist nicht der Standard")
        r = t.js("(() => { const r = document.querySelector('#sp-los').getBoundingClientRect(); return [r.bottom, innerHeight]; })()")
        t.expect(r[0] <= r[1], f"„Los geht’s“ nicht ohne Scrollen sichtbar ({r[0]:.0f} > {r[1]})")
        t.prob += t.js(FIT)
        t.go(calm=True)
    if gid == "memory":
        t.pg.click(".sp-memory-card")
    t.run(1500)
    t.pg.wait_for_timeout(350)  # the pop-up animation runs in real time
    a = t.js(STATE)
    t.expect(a[0] == "", "Uhr sichtbar: " + a[0])
    t.prob += t.js(FIT)
    t.run(90000)
    t.expect(t.js(STATE) == a, "etwas bewegt sich oder die Zeit läuft")
    t.js("away(true); away(false)")
    t.expect(not t.pg.query_selector(".sp-pause"), "Pause-Anzeige ohne Uhr")
    old = t.js("localStorage['dm-spiele']")
    if not t.play():
        return ""
    t.expect(t.js("localStorage['dm-spiele']") == old, "Rekord ohne Uhr gespeichert")
    t.expect("Runde ohne Uhr – ohne Rekord" in t.pg.inner_text(".sp-result"), "Hinweis auf der Ergebnisseite fehlt")
    t.pg.reload()
    t.open(gid, rules=watch)
    t.expect(t.js("document.querySelector('input[name=sp-calm]:checked').value") == "1", "Auswahl nicht gemerkt")
    return ""


JOBS = {"fehler": fehler, "pause": pause, "pause-erklaerung": pause_erklaerung, "pause-ohne": pause_ohne, "ruhe": ruhe}


def work(chunk):
    out = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        for kind, gid, opt in chunk:
            t = T(b)
            try:
                info = JOBS[kind](t, gid, opt)
            except Exception as e:  # noqa: BLE001 – one broken check must not stop the others
                info = ""
                t.prob.append("Test abgebrochen: " + str(e)[:200])
            name = f"{kind} {gid}" + (f"/{opt}" if opt else "")
            print(("FEHL " if t.prob else "OK   ") + name + (f" – {info}" if info else "") + "".join("\n       " + x for x in t.prob[:6]), flush=True)
            out.append(not t.prob)
            t.ctx.close()
        b.close()
    return out


def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.goto(BASE + "#spiele")
        pg.wait_for_function("window.DMGame && DMGame.list().some(g => g.id === 'lino')")
        games = [g for g in pg.evaluate("DMGame.list().map(g => g.id)") if g != "lino"]
        b.close()
    jobs = [("fehler", g, None) for g in games if g != "karteikarten"]
    jobs += [("fehler", "lid-staat", "ebene"), ("fehler", "lid-staat", "laender"), ("fehler", "lid-pruefung", "marathon")]
    jobs += [("pause", g, None) for g in TIMED + ["memory"]] + [("pause-erklaerung", "verben", None), ("pause-erklaerung", "endungen", None), ("pause-ohne", "zahlen", None), ("pause-ohne", "uhrzeit", None)]
    jobs += [("ruhe", g, None) for g in TIMED + STOPWATCH]
    want = sys.argv[1:]
    if want:
        jobs = [j for j in jobs if j[0].split("-")[0] in want or j[1] in want]
    n = 4
    with mp.Pool(n) as pool:
        ok = [x for part in pool.map(work, [[j] for j in jobs], chunksize=1) for x in part]
    print(f"\n{sum(ok)} von {len(ok)} Prüfungen OK")
    sys.exit(0 if all(ok) and ok else 1)


if __name__ == "__main__":
    main()
