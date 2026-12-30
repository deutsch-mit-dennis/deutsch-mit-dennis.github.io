#!/usr/bin/env python3
"""Tap-to-translate in the readers (site served on :8765, other address: BASE=http://localhost:8833/):
python tools/qa/lesebuch_tr.py [width ...] [book ...] [lang ...]      BROWSER=webkit: Safari engine, SHOTS=<folder>: pictures

- every book of lesebuch.js has a translation (exceptions: NO_TR), every chapter: all words of the story are wrapped, word order = data
- one tap = word + sentence + German explanation of a marked word; next word, same word, tap beside, tap between two lines, ✕, Escape
- language: device language is used at once, unknown or English: one tap on a language and the translation is there
- keyboard: one tab stop, arrow keys, Enter, Escape; text behind a riddle
- slow or missing internet: a tap before the book file is there is answered later, message in the own language, the same word tries again
- turned phone: the tapped word stays visible; no "Ich → ich" at the start of a sentence
- every sentence of three chapters and of two long C1 chapters (test data): the panel never covers the tapped sentence"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, os.path.join(R, 'tools', 'lesebuch-tr'))
from extract import WORD, paragraphs
BASE = os.environ.get('BASE', 'http://localhost:8765/'); LANGS = ['en', 'uk', 'ru', 'ar', 'fa', 'tr', 'es', 'it']
NO_TR = {'b2', 'c1', 'ck-b2', 'ck-c1', 'fb-b2', 'fb-c1'}   # readers without translation (marked words with German explanation only)
read = lambda f: open(os.path.join(R, f), encoding='utf-8-sig').read()
JS = read('lesebuch-tr.js'); ALL = re.findall(r"'([\w-]+)'", re.search(r'/\*books\*/(.*?)/\*end\*/', JS).group(1))
BOOKS = [a for a in sys.argv[1:] if a in ALL] or ALL
WIDTHS = [int(a) for a in sys.argv[1:] if a.isdigit()] or [320, 390, 1280]   # processes per width / book can run side by side
TAPS = [a for a in sys.argv[1:] if a in LANGS] or ['en', 'ar']
SHOTS = os.environ.get('SHOTS'); bad = []; stat = {'n': 0, 'inside': 0, 'high': 0, 'long': 0}
load = lambda f: json.loads(read(f'lesebuch-tr/{f}.json'))
def check(ok, msg):
    if not ok: bad.append(msg); print('FEHLER', msg, flush=True)

shelf = re.findall(r"\{ id: '([\w-]+)'", read('lesebuch.js'))
check(len(shelf) >= 12 and not [b for b in shelf if b not in ALL and b not in NO_TR], f'Buch ohne Übersetzung: {[b for b in shelf if b not in ALL and b not in NO_TR]}')
check(not [f for b in ALL for f in [b] + [f'{b}.{l}' for l in LANGS] if not os.path.exists(os.path.join(R, 'lesebuch-tr', f + '.json'))], 'Übersetzungsdatei fehlt')

PANEL = '#lb-trp:not([hidden]) .lb-trp-s'
# tap on every sentence (first and last word, and every marked word): is it readable above the panel?
EVERY = """async max=>{const out=[],wait=()=>new Promise(r=>setTimeout(r,0)),p=()=>document.getElementById('lb-trp'),seen=new Set(),todo=[];
 document.querySelectorAll('.lb-text .lb-w').forEach(w=>{const u=w.dataset.u;if(!seen.has(u)||w.closest('.lb-fn')){seen.add(u);const ws=[...document.querySelectorAll(`.lb-w[data-u="${u}"]`)];const e=w.closest('.lb-fn')?w:ws[ws.length-1];if(!todo.includes(e))todo.push(e);if(ws[0]!==e&&!todo.includes(ws[0]))todo.push(ws[0])}});
 for(const [k,w] of todo.entries()){scrollTo(0,scrollY+w.getBoundingClientRect().top-(k%3?innerHeight-30:120));w.click();for(let j=0;j<200&&!(p()&&!p().hidden&&p().querySelector('.lb-trp-s')&&w.classList.contains('lb-w-on')&&p().querySelector('.lb-trp-w').textContent.includes(w.textContent));j++)await wait();
  await wait();await wait();const r=[...document.querySelectorAll('.lb-s-on')].map(e=>e.getBoundingClientRect()),a=Math.min(...r.map(q=>q.top)),b=Math.max(...r.map(q=>q.bottom)),q=w.getBoundingClientRect(),t=p().getBoundingClientRect(),h=document.querySelector('header.dm-header').getBoundingClientRect().bottom;
  out.push({u:w.dataset.u,w:w.textContent,sent:Math.round(b-a),a:Math.round(a-h),b:Math.round(t.top-b),wa:Math.round(q.top-h),wb:Math.round(t.top-q.bottom),high:Math.round(t.height),inside:p().scrollHeight>p().clientHeight+1,over:p().scrollWidth>p().clientWidth+1,same:(x=>x.length>1&&x[0].trim().toLowerCase()===x[1].trim().toLowerCase())(p().querySelector('.lb-trp-w').textContent.split('→')),expl:!w.closest('.lb-fn')||!!p().querySelector('.lb-trp-e')})}
 return out}"""
def every(pg, tag, height):
    for q in pg.evaluate(EVERY, height):
        stat['n'] += 1; stat['inside'] += q['inside']; stat['high'] = max(stat['high'], q['high'])
        fits = q['sent'] + 150 + 100 < height; stat['long'] += not fits
        check((q['a'] >= -1 and q['b'] >= -1) if fits else (q['wa'] >= -1 and q['wb'] >= -1), f'{tag} Satz verdeckt {q}')
        check(not q['over'] and q['expl'] and not q['same'], f'{tag} Fenster: {q}')

def fake(lang_len=1.2):
    """C1 book with test data in the real format: the German sentence again, 20 % longer, stands for the translation"""
    book = json.loads(read('lesebuch/c1.json')); de, ch, words = [], {}, []
    for k, _, us in paragraphs(book):
        row = []
        for u in us:
            n = len(WORD.findall(u)); row.append([len(de), list(range(len(words), len(words) + n))]); words += WORD.findall(u); de.append(u)
        ch.setdefault(str(k), []).append(row)
    return {'de': de, 'lem': words, 'ch': ch}, {'s': [u + ' ' + u[:int(len(u) * (lang_len - 1))] for u in de], 'w': words}

with sync_playwright() as pw:
    br = getattr(pw, os.environ.get('BROWSER', 'chromium')).launch()
    def page(width, height, locale, **k):
        c = br.new_context(viewport={'width': width, 'height': height}, locale=locale, has_touch=width < 1000, reduced_motion='reduce', **k); pg = c.new_page(); pg.set_default_timeout(10000)
        pg.err = []; pg.on('pageerror', lambda e: pg.err.append(str(e))); pg.add_init_script("try{localStorage.setItem('dmd.tour','1')}catch(e){}"); return pg
    def opened(pg, b, n):
        pg.goto(BASE + '#lesen'); pg.goto(f'{BASE}#lesen/buch/{b}/{n}'); pg.wait_for_selector('.lb-w', timeout=15000)
    for width in WIDTHS:
        press = lambda pg, l: l.tap() if width < 1000 else l.click()
        pg = page(width, 780, 'de-DE')
        for b in BOOKS:
            m = load(b)
            for n in (range(1, 11) if width == 390 else (1, 6)):
                opened(pg, b, n); go = pg.query_selector('.lb-go')
                if go: go.click(); pg.wait_for_function("document.querySelectorAll('.lb-text').length===2 && [...document.querySelectorAll('.lb-text')][1].querySelector('.lb-w')")
                got = pg.evaluate("[...document.querySelectorAll('.lb-w')].map(w=>[+w.dataset.u,w.textContent])")
                want = [[u, w] for p in m['ch'][str(n)] for u, _ in p for w in WORD.findall(m['de'][u])]
                check(got == want, f'{width} {b}/{n}: {len(got)} statt {len(want)} Wörter')
                check(pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), f'{width} {b}/{n}: waagerechter Überlauf')
                check(pg.locator('.lb-fn[aria-controls]').count() == 0 and pg.locator('.lb-tip:visible').count() == 0, f'{width} {b}/{n}: Erklärung klappt noch im Text auf')
        check(not pg.err, f'{width}: JS {pg.err[:3]}'); pg.context.close()

        b = BOOKS[0]; m = load(b)
        lem = lambda u, i: next(ws for ps in m['ch'].values() for p in ps for q, ws in p if q == u)[i]
        def right(pg, w, l, msg):   # panel shows exactly this word and this sentence
            u, i, t = int(w.get_attribute('data-u')), int(w.get_attribute('data-i')), load(f'{b}.{l}')
            pg.wait_for_function("x=>{const e=document.querySelector('#lb-trp:not([hidden]) .lb-trp-s');return e&&e.lang===x[0]&&x[1].includes(e.textContent)}", arg=[l, t['s'][u]])
            n = lem(u, i); check(n < 0 or pg.inner_text('.lb-trp-t') == t['w'][n], f'{width} {l} {msg}: Wort')
            check(w.evaluate("e=>e.classList.contains('lb-w-on')"), f'{width} {l} {msg}: Wort nicht markiert')
            check(pg.locator('#lb-trp button:visible').count() == 2, f'{width} {l} {msg}: mehr als zwei Knöpfe im Fenster')
        for l in TAPS:
            # 1. device language known: ONE tap; English or German device: one more tap, only once
            pg = page(width, 780, {'uk': 'uk-UA', 'fa': 'fa-IR', 'en': 'en-US'}.get(l, l)); opened(pg, b, 2); w = pg.locator('.lb-w')
            check(pg.locator('.lb-trbar').locator('button,select').count() == 0, f'{width} {l}: Knöpfe über dem Text')
            press(pg, w.nth(12))
            if l == 'en':
                pg.wait_for_selector('.lb-trp-l'); check(pg.locator('.lb-trp-l button').count() == 8 and min(pg.evaluate("[...document.querySelectorAll('#lb-trp button')].filter(e=>e.offsetHeight).map(e=>e.offsetHeight)")) >= 44, f'{width}: Sprachknöpfe')
                if SHOTS: pg.screenshot(path=f'{SHOTS}/{width}-sprache.png')
                press(pg, pg.locator('[data-tl=en]'))
            right(pg, w.nth(12), l, 'erster Tipp')
            if SHOTS: pg.screenshot(path=f'{SHOTS}/{width}-{l}-wort.png')
            check(pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), f'{width} {l}: Überlauf mit Fenster')
            check(pg.inner_text('#lb-trv').strip() != '', f'{width} {l}: Screenreader-Ansage leer')
            # 2. next word changes the content, same word / beside / ✕ / Escape closes, a double tap does not close
            press(pg, w.nth(20)); right(pg, w.nth(20), l, 'nächstes Wort')
            pg.wait_for_timeout(600); press(pg, w.nth(20)); check(pg.is_hidden('#lb-trp') and pg.locator('.lb-w-on,.lb-s-on').count() == 0, f'{width} {l}: gleiches Wort schließt nicht')
            press(pg, w.nth(3)); right(pg, w.nth(3), l, 'wieder auf'); w.nth(3).click(); check(pg.is_visible('#lb-trp'), f'{width} {l}: Doppeltipp schließt')
            press(pg, pg.locator('.lb-fig figcaption')); check(pg.is_hidden('#lb-trp'), f'{width} {l}: daneben tippen schließt nicht')
            press(pg, w.nth(3)); right(pg, w.nth(3), l, '✕'); press(pg, pg.locator('#lb-trp [data-a=close]')); check(pg.is_hidden('#lb-trp'), f'{width} {l}: ✕')
            press(pg, w.nth(3)); right(pg, w.nth(3), l, 'Escape'); pg.keyboard.press('Escape'); check(pg.is_hidden('#lb-trp'), f'{width} {l}: Escape')
            # 3. between two lines: nearest word
            w.nth(8).evaluate("e=>e.scrollIntoView({block:'center'})"); q = w.nth(8).bounding_box(); xy = (q['x'] + q['width'] / 2, q['y'] + q['height'] + 2)
            check(pg.evaluate("p=>!document.elementFromPoint(...p).closest('.lb-w')", list(xy)), f'{width} {l}: Testpunkt liegt auf einem Wort')
            (pg.touchscreen.tap if width < 1000 else pg.mouse.click)(*xy); pg.wait_for_selector(PANEL); check(pg.locator('.lb-w-on').count() == 1, f'{width} {l}: Tipp zwischen zwei Zeilen')
            # 4. change the language with the globe, it is kept after a reload
            o = 'tr' if l != 'tr' else 'es'; press(pg, w.nth(12)); right(pg, w.nth(12), l, 'vor 🌐'); press(pg, pg.locator('#lb-trp [data-a=lang]')); press(pg, pg.locator(f'[data-tl={o}]')); right(pg, w.nth(12), o, '🌐')
            check(pg.locator(f'.lb-trbar p[lang={o}]').count() == 1, f'{width} {l}: Hinweis wechselt die Sprache nicht mit')
            pg.reload(); pg.wait_for_selector('.lb-w'); press(pg, w.nth(12)); right(pg, w.nth(12), o, 'neu geladen')
            check(pg.locator('.lb-trbar p[lang]').count() == 2, f'{width} {l}: Hinweis ohne zweite Sprache')
            # 5. keyboard: one stop, arrows, Enter, Escape
            pg.reload(); pg.wait_for_selector('.lb-w[tabindex="0"]'); check(pg.locator('.lb-text .lb-w[tabindex="0"]').count() == 1, f'{width} {l}: mehr als ein Tab-Stopp')
            pg.focus('.lb-w[tabindex="0"]'); pg.keyboard.press('Enter'); right(pg, w.nth(0), o, 'Enter')
            pg.keyboard.press('ArrowRight'); right(pg, w.nth(1), o, 'Pfeil rechts'); k = pg.evaluate("[...document.querySelectorAll('.lb-w')].findIndex(e=>e.dataset.u!==document.querySelector('.lb-w-on').dataset.u)")
            pg.keyboard.press('ArrowDown'); right(pg, w.nth(k), o, 'Pfeil runter'); pg.keyboard.press('ArrowUp'); right(pg, w.nth(0), o, 'Pfeil hoch')
            pg.keyboard.press('Escape'); check(pg.is_hidden('#lb-trp') and pg.evaluate("document.activeElement.matches('.lb-w')"), f'{width} {l}: Escape / Fokus')
            press(pg, w.nth(5)); pg.wait_for_selector(PANEL); pg.goto(BASE + '#lesen'); pg.wait_for_timeout(300); check(pg.is_hidden('#lb-trp'), f'{width}: Fenster bleibt offen')
            check(not pg.err, f'{width} {l}: JS {pg.err[:3]}'); pg.context.close()
        # 6. marked word: explanation in the panel, also without a language and without internet; the text does not move
        pg = page(width, 780, 'de-DE'); fb = next(x for x in ('b1', *ALL) if x in ALL); opened(pg, fb, 4); f = pg.locator('.lb-fn .lb-w').first; high = pg.evaluate("document.querySelector('.lb-text').offsetHeight")
        press(pg, f); pg.wait_for_selector('.lb-trp-l'); check(pg.is_visible('.lb-trp-e'), f'{width}: Erklärung fehlt bei der Sprachfrage')
        pg.route('**/lesebuch-tr/*.*.json*', lambda r: r.abort()); press(pg, pg.locator('[data-tl=ru]')); pg.wait_for_selector(PANEL)
        check('Проверь интернет' in pg.inner_text(PANEL) and pg.is_visible('.lb-trp-e'), f'{width}: Meldung ohne Internet')
        press(pg, f); pg.wait_for_timeout(300); check(pg.is_visible('.lb-trp-s') and 'Проверь интернет' in pg.inner_text(PANEL), f'{width}: zweiter Tipp ohne Internet schließt das Fenster'); pg.unroute('**/lesebuch-tr/*.*.json*')
        ru = load(f'{fb}.ru')['s']; there = "t=>{const e=document.querySelector('#lb-trp:not([hidden]) .lb-trp-s');return e&&t.includes(e.textContent)}"
        press(pg, f); pg.wait_for_function(there, arg=ru[int(f.get_attribute('data-u'))])   # internet is back: ONE tap on the same word
        press(pg, pg.locator('.lb-w').nth(2)); pg.wait_for_selector('.lb-trp-s[lang=ru]'); press(pg, f); pg.wait_for_selector('.lb-trp-e')
        check(pg.evaluate("document.querySelector('.lb-text').offsetHeight") == high, f'{width}: der Text springt')
        if SHOTS: pg.screenshot(path=f'{SHOTS}/{width}-ru-erklaerung.png')
        check(not pg.err, f'{width}: JS {pg.err[:3]}'); pg.context.close()
        # 6b. tap before the book file is there (slow internet), on normal and on marked words; failed download; keyboard
        for sel, how in (('p:nth-of-type(2)', 'tap'), ('.lb-fn', 'tap'), ('.lb-fn', 'key'), ('p:nth-of-type(2)', 'fail'), ('.lb-fn', 'fail'), ('p:nth-of-type(2)', 'online')):
            pg = page(width, 780, 'ru'); held = []; tag = f'{width} früher Tipp {sel} {how}'; pg.route(f'**/lesebuch-tr/{fb}.json*', lambda r: held.append(r))
            pg.goto(BASE + '#lesen'); pg.goto(f'{BASE}#lesen/buch/{fb}/4'); pg.wait_for_selector('.lb-text'); e = pg.locator(f'.lb-text {sel}').first; e.scroll_into_view_if_needed(); pg.wait_for_timeout(200)
            pt = e.evaluate("e=>{const w=document.createTreeWalker(e,4);let n=w.nextNode();while(!/\\p{L}{3}/u.test(n.data)||n.parentElement.closest('.lb-who'))n=w.nextNode();const r=document.createRange(),i=n.data.search(/\\p{L}{3}/u);r.setStart(n,i);r.setEnd(n,i+3);const q=r.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2,n.data.slice(i).match(/[\\p{L}\\p{N}]+(?:[-’'][\\p{L}\\p{N}]+)*/u)[0]]}")
            def go():
                if how == 'key': e.focus(); pg.keyboard.press('Enter')
                else: (pg.touchscreen.tap if width < 1000 else pg.mouse.click)(pt[0], pt[1])
            go(); pg.wait_for_function("document.querySelector('#lb-trp:not([hidden])')", timeout=1000); check('Минутку' in pg.inner_text('.lb-trp-w'), f'{tag}: keine Rückmeldung'); check(pg.locator('.lb-tip:visible').count() == 0, f'{tag}: Erklärung klappt im Text auf')
            pg.wait_for_timeout(600); go(); check(pg.is_visible('#lb-trp'), f'{tag}: ungeduldiger zweiter Tipp schließt')
            if how in ('fail', 'online'):
                for h in held: h.abort()
                held.clear(); pg.wait_for_selector(PANEL); check('Проверь интернет' in pg.inner_text(PANEL) and (sel != '.lb-fn' or pg.is_visible('.lb-trp-e')), f'{tag}: Meldung'); check(pg.is_hidden('#lb-trp [data-a=lang]'), f'{tag}: 🌐 ohne Buchdatei')
                pg.unroute(f'**/lesebuch-tr/{fb}.json*')
                if how == 'fail': go()
                else: pg.evaluate("dispatchEvent(new Event('online'))")
            else:
                for h in held: h.continue_()
            pg.wait_for_selector('.lb-w-on'); on = pg.locator('.lb-w-on'); check(on.inner_text() == pt[2], f'{tag}: {on.inner_text()} statt {pt[2]}'); pg.wait_for_function(there, arg=ru[int(on.get_attribute('data-u'))])
            press(pg, pg.locator('#lb-trp [data-a=close]')); check(pg.is_hidden('#lb-trp'), f'{tag}: ✕'); check(not pg.err, f'{tag}: JS {pg.err[:3]}'); pg.context.close()
        # 6c. phone turned while the panel is open
        if width < 1000:
            pg = page(width, 780, 'ru'); opened(pg, 'fb-b1' if 'fb-b1' in ALL else fb, 1); w = pg.locator('.lb-w').nth(150); press(pg, w); pg.wait_for_selector(PANEL)
            for size in ((780, width), (width, 780)):
                pg.set_viewport_size({'width': size[0], 'height': size[1]}); pg.wait_for_timeout(700)
                q, t = w.bounding_box(), pg.locator('#lb-trp').bounding_box(); check(q['y'] >= 0 and q['y'] + q['height'] <= t['y'] + 1 and t['height'] <= size[1] / 2 + 2, f'{width} gedreht auf {size}: Wort {q} Fenster {t}')
            check(not pg.err, f'{width} gedreht: JS {pg.err[:3]}'); pg.context.close()
        # 7. every sentence stays visible
        pg = page(width, 568, 'es' if 'en' in TAPS else TAPS[-1])
        for b2, n, h in (('fb-b1', 1, 568), ('b1', 4, 640), ('ck-b1', 7, 740), ('a1a2', 4, 360)):
            if b2 not in BOOKS: continue
            pg.set_viewport_size({'width': width, 'height': h}); opened(pg, b2, n); every(pg, f'{width}x{h} {b2}/{n}', h)
        pg.context.close()
        # 8. long C1 sentences, in the format a new book will have; without data the book keeps its old note
        pg = page(width, 640, 'es')
        if 'c1' not in ALL:
            opened_b2 = pg.goto(f'{BASE}#lesen/buch/c1/1'); pg.wait_for_selector('.lb-text'); check(not pg.query_selector('.lb-trbar') and pg.locator('.lb-fn[aria-controls]').count() > 0, 'C1 ohne Daten: Übersetzung angezeigt')
            press(pg, pg.locator('.lb-text .lb-fn').first); check(pg.locator('.lb-tip:visible').count() == 1, 'C1: Erklärung im Text')
            a, t = fake(); pg.route('**/lesebuch-tr.js*', lambda r: r.fulfill(body=JS.replace('/*end*/', ".concat('c1')", 1), content_type='text/javascript; charset=utf-8'))
            pg.route('**/lesebuch-tr/c1.json*', lambda r: r.fulfill(json=a)); pg.route('**/lesebuch-tr/c1.es.json*', lambda r: r.fulfill(json=t)); pg.reload(); pg.wait_for_selector('.lb-w')
        for n, h in ((1, 640), (7, 780)):
            pg.set_viewport_size({'width': width, 'height': h}); opened(pg, 'c1', n); every(pg, f'{width}x{h} c1/{n}', h)
        i = pg.evaluate("(()=>{const c={};document.querySelectorAll('.lb-w').forEach((w,i)=>{(c[w.dataset.u]=c[w.dataset.u]||[]).push(i)});return Object.values(c).sort((a,b)=>b.length-a.length)[0][3]})()")
        pg.keyboard.press('Escape'); press(pg, pg.locator('.lb-w').nth(i)); pg.wait_for_selector(PANEL)
        if SHOTS: pg.screenshot(path=f'{SHOTS}/{width}-c1-langer-satz.png')
        check(not pg.err, f'{width} c1: JS {pg.err[:3]}'); pg.context.close()
    br.close()
print(f"{stat['n']} Sätze angetippt: Fenster höchstens {stat['high']} px, {stat['inside']}x innen scrollen, {stat['long']}x Satz zu lang für den Bildschirm (nur das Wort geprüft)")
print('OK' if not bad else f'{len(bad)} Fehler'); sys.exit(bool(bad))
