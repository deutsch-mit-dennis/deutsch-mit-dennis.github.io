#!/usr/bin/env python3
"""Accessibility basics on 15 sample pages at 360 px (own small check, no external library).

Per page: <html lang>, exactly one visible <h1>, no skipped heading level, images without alt, form fields without
label, buttons/links without a name, duplicate ids, text contrast below WCAG AA (4.5:1, large text 3:1 – solid
backgrounds only, text over pictures/gradients is skipped) and tap targets under 44 px (buttons, form controls and
stand-alone links; links inside running text are fine).
It is not a full audit (no screen reader, no keyboard order) – but it catches the typical mistakes early.

Usage (site served on :8765):  py -X utf8 tools/qa/a11y.py [base_url] [--strict]
Results: qa-out/a11y.json (+ summary). --strict: exit code 1 on errors (small tap targets are only warnings)."""
import json, os, sys
try:
    from playwright.sync_api import sync_playwright
except ModuleNotFoundError:
    sys.exit("Python-Playwright fehlt: python3 -m pip install playwright && python3 -m playwright install chromium")

BASE = next((a for a in sys.argv[1:] if a.startswith("http")), "http://localhost:8765/")
PAGES = ["#", "#lernen", "#ueben", "#satzpuzzle", "#lieder/a1-01-hallo", "#spiele", "#pruefung", "#lesen", "#lesen/buch/fb-b1/4", "#laute/umlaute",
         "#diktat/A1", "#verben", "#lid", "#hoeren/dtz-1", "kurs/", "lieder/a1-01-hallo/", "#lernpakete", "lernpakete/dtz-komplettpaket/"]
JS = r"""() => {
  const out = {err: [], warn: []}, vis = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !el.closest('[hidden],[aria-hidden="true"],template,noscript'); };
  const short = el => (el.outerHTML || '').replace(/\s+/g, ' ').slice(0, 110);
  const name = el => (el.getAttribute('aria-label') || el.getAttribute('title') || (el.getAttribute('aria-labelledby') ? (document.getElementById(el.getAttribute('aria-labelledby')) || {}).textContent : '')
    || el.innerText || el.textContent || [...el.querySelectorAll('img[alt]')].map(i => i.alt).join(' ') || el.value || '').trim();
  if (!document.documentElement.lang) out.err.push('html ohne lang');
  const h1 = [...document.querySelectorAll('h1')].filter(vis);
  if (h1.length !== 1) out.err.push(h1.length + ' sichtbare H1');
  let last = 0;
  for (const h of [...document.querySelectorAll('main h1,main h2,main h3,main h4,main h5,main h6')].filter(vis)) {
    const n = +h.tagName[1]; if (last && n > last + 1) out.warn.push(`Überschrift springt von H${last} auf H${n}: „${h.innerText.slice(0, 50)}“`); last = n; }
  for (const i of document.querySelectorAll('img')) if (!i.hasAttribute('alt') && vis(i)) out.err.push('Bild ohne alt: ' + short(i));
  for (const f of document.querySelectorAll('input,select,textarea')) {
    if (f.type === 'hidden' || !vis(f)) continue;
    const lab = (f.id && document.querySelector(`label[for="${CSS.escape(f.id)}"]`)) || f.closest('label') || f.getAttribute('aria-label') || f.getAttribute('aria-labelledby') || f.getAttribute('title');
    if (!lab) out.err.push('Feld ohne Beschriftung: ' + short(f)); }
  for (const b of document.querySelectorAll('button,a[href],[role=button]')) if (vis(b) && !name(b)) out.err.push('Knopf/Link ohne Namen: ' + short(b));
  const ids = {}; for (const el of document.querySelectorAll('[id]')) ids[el.id] = (ids[el.id] || 0) + 1;
  for (const [k, n] of Object.entries(ids)) if (n > 1) out.err.push(`id „${k}“ ${n}×`);
  // contrast
  const rgb = c => { const m = c.match(/[\d.]+/g); if (!m) return null; const v = m.map(Number);
    return /^color\(srgb/.test(c) ? v.map((x, i) => i < 3 ? x * 255 : x) : v; }; // color-mix() gives color(srgb 0–1)
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const bg = el => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e);
      if (s.backgroundImage !== 'none' || (s.filter && s.filter !== 'none')) return null; const c = rgb(s.backgroundColor);
      if (c && (c.length < 4 || c[3] > .95)) return c; if (c && c[3] > 0.05) return null; } return [255, 255, 255]; };
  const seen = new Set();
  for (const el of document.querySelectorAll('main *, header *')) {
    if (!vis(el) || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const s = getComputedStyle(el); if (+s.opacity < 1) continue;
    const fg = rgb(s.color), b = bg(el); if (!fg || !b || (fg.length > 3 && fg[3] < 1)) continue;
    const L1 = lum(fg), L2 = lum(b), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
    const px = parseFloat(s.fontSize), large = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700);
    if (ratio < (large ? 3 : 4.5)) { const k = s.color + b + el.className; if (seen.has(k)) continue; seen.add(k);
      out.err.push(`Kontrast ${ratio.toFixed(2)}:1 (${s.color} auf rgb(${b.slice(0, 3)})): „${el.innerText.trim().slice(0, 40)}“ ${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`); } }
  // tap targets
  for (const el of document.querySelectorAll('button,input:not([type=hidden]),select,textarea,summary,a[href]')) {
    if (!vis(el)) continue;
    if (el.tagName === 'A' && el.closest('p,li,td,small,figcaption,dd') && !el.className) continue; // link inside running text
    if (el.type === 'radio' || el.type === 'checkbox') { if (el.closest('label')) continue; }
    const r = el.getBoundingClientRect();
    if (r.height < 43.5 && r.width < 43.5 || r.height < 30) out.warn.push(`Tippfläche ${Math.round(r.width)}×${Math.round(r.height)} px: ${short(el)}`); }
  return out;
}"""


def main():
    res, n_err = {}, 0
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
        pg = ctx.new_page()
        js_err = []
        pg.on("pageerror", lambda e: js_err.append(str(e)[:150]))
        for path in PAGES:
            url = BASE + path
            pg.goto(url)
            pg.wait_for_timeout(1300)
            r = pg.evaluate(JS)
            r["err"] += [f"JS-Fehler: {e}" for e in js_err]
            js_err.clear()
            res[path] = r
            n_err += len(r["err"])
        b.close()
    os.makedirs("qa-out", exist_ok=True)
    json.dump(res, open("qa-out/a11y.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"Barrierefreiheit: {len(PAGES)} Seiten bei 360 px, {n_err} Fehler, {sum(len(r['warn']) for r in res.values())} Warnungen")
    for path, r in res.items():
        if r["err"] or r["warn"]:
            print(f"  {path}: {len(r['err'])} Fehler, {len(r['warn'])} Warnungen")
            for x in r["err"][:8]:
                print("     ✗", x)
            for x in r["warn"][:4]:
                print("     ·", x)
    if "--strict" in sys.argv and n_err:
        sys.exit(1)


if __name__ == "__main__":
    main()
