#!/usr/bin/env python3
"""Site crawler: opens every #route reachable from the start page (phone size) and reports
JS errors, HTTP errors, "Nicht gefunden" pages, horizontal page overflow and missing local files.

Usage (from repo root):
  py -X utf8 tools/qa/serve.py 8765 &      # serve the site locally (threaded; -m http.server drops requests)
  python3 tools/qa/crawl.py [base_url] [width]
Before crawling it runs the fast text checks (content-lint.py, lid-check.py, i18n-style.py) and prints their summary.
Results: qa-out/crawl.json (+ summary on stdout). Needs: pip install playwright && playwright install chromium
"""
import asyncio, json, os, sys, urllib.request
try:
    from playwright.async_api import async_playwright
except ModuleNotFoundError:
    sys.exit("Python-Playwright fehlt: python3 -m pip install playwright && python3 -m playwright install chromium")

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/"
WIDTH = int(sys.argv[2]) if len(sys.argv) > 2 else 390
OUT = "qa-out"
SKIP = ("/run", "ergebnis", "/schriftlich", "/muendlich")  # running exams / result pages need state; direct-start links start a clock


def bundle_check():
    """core.js / extras.js are generated (tools/build-bundle.py): warn when a source file changed since the last build."""
    import subprocess
    r = subprocess.run([sys.executable, "-X", "utf8", os.path.join(os.path.dirname(__file__), "..", "build-bundle.py"), "--check"],
                       capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print("WARNING:", (r.stderr or r.stdout).strip().splitlines()[-1], flush=True)


def static_checks():
    """Fast checks without a browser (content-lint, lid-check, i18n-style): print their summary lines as a reminder."""
    import subprocess
    for name in ("content-lint.py", "lid-check.py", "i18n-style.py"):
        r = subprocess.run([sys.executable, "-X", "utf8", os.path.join(os.path.dirname(__file__), name)],
                           capture_output=True, text=True, encoding="utf-8")
        lines = [l for l in (r.stdout or r.stderr or "").splitlines() if l and not l.startswith(" ")]
        print(f"{name}: " + " · ".join(lines[:3]), flush=True)


async def main():
    bundle_check()
    static_checks()
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(viewport={"width": WIDTH, "height": 844}, is_mobile=True, has_touch=True)
        errs, seen, queue, res, assets, busy = [], set(), [("", "")], [], set(), [0]

        async def worker():   # four pages share one queue
            page, cur = await ctx.new_page(), {"r": ""}
            page.on("pageerror", lambda e: errs.append((cur["r"], "JS", str(e)[:200])))
            page.on("console", lambda m: errs.append((cur["r"], "console", m.text[:200])) if m.type == "error" else None)
            page.on("response", lambda r: errs.append((cur["r"], f"HTTP{r.status}", r.url)) if r.status >= 400 and r.url.startswith(BASE) else None)
            await page.goto(BASE)
            await page.wait_for_timeout(1500)
            while (queue or busy[0]) and len(seen) < 5000:
                if not queue:
                    await page.wait_for_timeout(100)
                    continue
                r, parent = queue.pop(0)
                if r in seen:
                    continue
                seen.add(r)
                busy[0] += 1
                try:
                    await visit(page, cur, r, parent)
                finally:
                    busy[0] -= 1

        async def visit(page, cur, r, parent):
            cur["r"] = r
            await page.evaluate("h => { location.hash = h }", "#" + r)
            await page.wait_for_timeout(300)
            info = await page.evaluate("""() => {
              const m = document.querySelector('main') || document.body;
              const links = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'));
              const files = [...document.querySelectorAll('a[href],img[src],audio[src],source[src],video[src],iframe[src]')]
                .map(a => a.href || a.src).filter(u => u && u.startsWith(location.origin) && !u.includes('#'));
              return { links, files, sw: document.documentElement.scrollWidth, iw: innerWidth,
                       len: (m.innerText || '').trim().length,
                       h1: (document.querySelector('main h1') || {}).innerText || '' };
            }""")
            assets.update(info["files"])
            res.append({"route": r, "from": parent, "overflow": info["sw"] > info["iw"] + 1,
                        "textLen": info["len"], "h1": info["h1"]})
            for link in info["links"]:
                if link.startswith("#") and len(link) > 1 and not any(s in link for s in SKIP) and link[1:] not in seen:
                    queue.append((link[1:], r))

        await asyncio.gather(*(worker() for _ in range(4)))
        await browser.close()

    missing = []
    for url in sorted(assets):
        try:
            urllib.request.urlopen(urllib.request.Request(url.split("?")[0], method="HEAD"), timeout=10)
        except Exception as e:
            missing.append((url, str(e)[:60]))
    notfound = [x for x in res if "gefunden" in x["h1"].lower() or x["textLen"] < 80]
    overflow = [x["route"] for x in res if x["overflow"]]
    json.dump({"routes": res, "errors": errs, "missingFiles": missing, "notFound": notfound, "overflow": overflow},
              open(f"{OUT}/crawl.json", "w"), ensure_ascii=False, indent=1)
    print(f"{len(res)} routes, {len(assets)} local files checked")
    print(f"JS/HTTP errors: {len(errs)}");  [print("  ", e) for e in errs[:30]]
    print(f"Missing files: {len(missing)}"); [print("  ", m) for m in missing[:30]]
    print(f"Empty / not found pages: {len(notfound)}"); [print("  ", x["route"], "<-", x["from"]) for x in notfound[:30]]
    print(f"Horizontal overflow: {len(overflow)}"); [print("  ", o) for o in overflow[:30]]


asyncio.run(main())
