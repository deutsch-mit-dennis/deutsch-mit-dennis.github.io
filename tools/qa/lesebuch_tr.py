#!/usr/bin/env python3
"""Tap-to-translate in the A1-B1 readers (site served on :8765): python tools/qa/lesebuch_tr.py [width ...] [book ...] [lang ...]
Every chapter: all words of the story are wrapped, word order = data; panel, sentence mode, language, keyboard, 320/390/1280 px."""
import json, os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = 'http://localhost:8765/'; ALL = ['a1a2', 'b1', 'ck-a1a2', 'ck-b1', 'fb-a1a2', 'fb-b1']; BOOKS = [a for a in sys.argv[1:] if a in ALL] or ALL
WORD = re.compile(r"[^\W_]+(?:[-’'][^\W_]+)*")
bad = []
WIDTHS = [int(a) for a in sys.argv[1:] if a.isdigit()] or [320, 390, 1280]   # processes per width / book can run side by side
load = lambda f: json.load(open(os.path.join(R, 'lesebuch-tr', f + '.json'), encoding='utf-8'))
def check(ok, msg):
    if not ok: bad.append(msg); print('FEHLER', msg)
with sync_playwright() as pw:
    br = pw.chromium.launch(); shots = os.environ.get('SHOTS')
    for width in WIDTHS:
        pg = br.new_page(reduced_motion='reduce', viewport={'width': width, 'height': 780}); pg.set_default_timeout(10000); err = []
        pg.on('pageerror', lambda e: err.append(str(e)))
        pg.add_init_script("try{localStorage.setItem('dmd.tour','1')}catch(e){}")
        for b in BOOKS:
            m = load(b)
            for n in (range(1, 11) if width == 390 else (1, 6)):
                pg.goto(f'{BASE}#lesen/buch/{b}/{n}'); pg.wait_for_selector('.lb-w', timeout=15000)
                go = pg.query_selector('.lb-go')
                if go: go.click(); pg.wait_for_function("document.querySelectorAll('.lb-text').length===2 && [...document.querySelectorAll('.lb-text')][1].querySelector('.lb-w')")
                got = pg.evaluate("[...document.querySelectorAll('.lb-w')].map(w=>[+w.dataset.u,w.textContent])")
                want = [[u, w] for p in m['ch'][str(n)] for u, _ in p for w in WORD.findall(m['de'][u])]
                check(got == want, f'{width} {b}/{n}: {len(got)} statt {len(want)} Wörter')
                check(pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), f'{width} {b}/{n}: waagerechter Überlauf')
        langs = [a for a in sys.argv[1:] if len(a) == 2 and a.isalpha()] or ['en', 'ar']
        for l in langs:
            b = 'ck-a1a2'; m, t = load(b), load(f'{b}.{l}')
            pg.goto(BASE + '#lesen'); pg.goto(f'{BASE}#lesen/buch/{b}/2'); pg.wait_for_selector('.lb-w')
            pg.select_option('#lb-tr-l', l)
            w = pg.locator('.lb-w').nth(12); u, i = int(w.get_attribute('data-u')), int(w.get_attribute('data-i')); w.click()
            pg.wait_for_selector('#lb-trp:not([hidden]) [data-a=sent]')
            lem = next(ws for p in m['ch']['2'] for q, ws in p if q == u)[i]
            check(lem < 0 or t['w'][lem] in pg.inner_text('#lb-trp'), f'{width} {l}: Wort')
            if shots: pg.screenshot(path=f'{shots}/{width}-{l}-wort.png')
            pg.click('[data-a=sent]'); pg.wait_for_selector('.lb-trp-t')
            check(pg.inner_text('.lb-trp-t') == t['s'][u], f'{width} {l}: Satz')
            if shots: pg.screenshot(path=f'{shots}/{width}-{l}-satz.png')
            pg.click('[data-a=next]'); pg.wait_for_function("x=>document.querySelector('.lb-trp-t').textContent===x", arg=t['s'][u + 1])
            box = pg.evaluate("[...document.querySelectorAll('#lb-trp .dm-btn,#lb-trp select,.lb-trp-x')].map(e=>e.getBoundingClientRect().height)")
            check(min(box) >= 44, f'{width} {l}: Knopf zu klein {box}')
            pg.wait_for_timeout(500); check(pg.evaluate("(()=>{const p=document.getElementById('lb-trp').getBoundingClientRect();const r=[...document.querySelectorAll('.lb-s-on')].pop().getBoundingClientRect();return r.top>=0&&r.top<p.top})()"), f'{width} {l}: Satz verdeckt')
            pg.keyboard.press('Escape'); check(pg.is_hidden('#lb-trp'), f'{width} {l}: Escape')
            pg.focus('.lb-trgo'); pg.keyboard.press('Enter'); pg.wait_for_selector('.lb-trp-t')
            check(pg.evaluate("document.activeElement.dataset.a") == 'next', f'{width} {l}: Fokus {pg.evaluate("document.activeElement.outerHTML")[:80]}')
            check(pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), f'{width} {l}: Überlauf mit Fenster')
            pg.goto(BASE + '#lesen'); pg.wait_for_timeout(300); check(pg.is_hidden('#lb-trp'), f'{width}: Fenster bleibt offen')
        for b, n, h in (('ck-b1', 7, 740), ('a1a2', 4, 568), ('fb-b1', 4, 640)):   # word with explanation: panel must not cover it (word and sentence mode)
            pg.set_viewport_size({'width': width, 'height': h}); pg.goto(BASE + '#lesen'); pg.goto(f'{BASE}#lesen/buch/{b}/{n}'); pg.wait_for_selector('.lb-fn .lb-w')
            for mode in ('Wort', 'Satz'):
                for j in range(pg.locator('.lb-fn:has(.lb-w)').count()):
                    f = pg.locator('.lb-fn:has(.lb-w)').nth(j)
                    if f.get_attribute('aria-expanded') == 'true': pg.keyboard.press('Escape'); f.evaluate('e=>e.click()')
                    pg.keyboard.press('Escape'); f.evaluate("e=>e.scrollIntoView({block:'center'})"); f.locator('.lb-w').first.click()
                    pg.wait_for_selector('#lb-trp:not([hidden]) .lb-trp-row')
                    if mode == 'Satz' and pg.query_selector('[data-a=sent]'): pg.click('[data-a=sent]'); pg.wait_for_selector('.lb-trp-t'); continue
                    pg.wait_for_timeout(450)
                    q = pg.evaluate("e=>{const t=document.getElementById(e.getAttribute('aria-controls')).getBoundingClientRect(),p=document.getElementById('lb-trp').getBoundingClientRect(),w=document.querySelector('.lb-w-on').getBoundingClientRect(),b=document.querySelector('.lb-trp-row').getBoundingClientRect();return [Math.round(t.top),Math.round(t.bottom),Math.round(p.top),Math.round(w.top),Math.round(b.bottom-innerHeight)]}", f.element_handle())
                    check(q[0] >= 60 and q[1] <= q[2] and q[4] <= 1, f'{width}x{h} {b}/{n} {mode} {j}: Erklärung verdeckt {q}')
        for b, n, h in (('fb-b1', 1, 568), ('b1', 4, 640), ('ck-b1', 6, 740)):   # sentence by sentence: the whole translation is above the row of buttons
            pg.set_viewport_size({'width': width, 'height': h}); pg.goto(BASE + '#lesen'); pg.goto(f'{BASE}#lesen/buch/{b}/{n}'); pg.wait_for_selector('.lb-w'); pg.select_option('#lb-tr-l', langs[-1])
            pg.click('.lb-trgo'); pg.wait_for_selector('.lb-trp-t'); k = 0
            while True:
                q = pg.evaluate("[document.querySelector('.lb-trp-t').getBoundingClientRect().bottom-document.querySelector('.lb-trp-row').getBoundingClientRect().top,document.querySelector('[data-a=next]').disabled,document.querySelector('.lb-trp-row').offsetHeight,document.querySelector('.lb-trp-row select').offsetWidth]")
                check(q[0] <= 1 and q[2] < 80 and q[3] >= 60, f'{width}x{h} {b}/{n} Satz {k}: Übersetzung verdeckt {q}'); k += 1
                if q[1]: break
                t = pg.inner_text('.lb-trp-de'); pg.click('[data-a=next]'); pg.wait_for_function("x=>document.querySelector('.lb-trp-de').innerText!==x", arg=t)
        pg.set_viewport_size({'width': width, 'height': 780})
        pg.goto(f'{BASE}#lesen/buch/b2/1'); pg.wait_for_selector('.lb-text'); check(not pg.query_selector('.lb-trbar'), 'B2 hat eine Übersetzungsleiste')
        check(not err, f'{width}: JS {err[:3]}'); pg.close()
    br.close()
print('OK' if not bad else f'{len(bad)} Fehler'); sys.exit(bool(bad))
