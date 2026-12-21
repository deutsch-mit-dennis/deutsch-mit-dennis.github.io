#!/usr/bin/env python3
"""Load-time check for phones: opens pages on a throttled "slow 4G" phone (360 px) and reports
FCP / LCP / transferred bytes. Warns when a number is over budget (exit code 1 with --strict).

It starts its own small web server on a free port that gzips text files like GitHub Pages does,
so the byte numbers match the live site (python -m http.server sends everything uncompressed).

Usage (repo root):
  py -X utf8 tools/qa/perf.py                    # start page + a few deep links, 3 runs each (median)
  py -X utf8 tools/qa/perf.py / '/#wortschatz'   # only these paths
  py -X utf8 tools/qa/perf.py --runs 5 --strict  # more runs; exit 1 when over budget
  py -X utf8 tools/qa/perf.py --base https://deutsch-mit-dennis.de   # the live site (HTTP/2), e.g. after a push
In Git Bash a lone "/" argument becomes a Windows path: run it there with MSYS_NO_PATHCONV=1 in front.
Results: qa-out/perf.json. Needs: pip install playwright && playwright install chromium
"""
import gzip, http.server, json, os, socketserver, statistics, sys, threading
try:
    from playwright.sync_api import sync_playwright
except ModuleNotFoundError:
    sys.exit("Python-Playwright fehlt: python3 -m pip install playwright && python3 -m playwright install chromium")

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'qa-out')
# Lighthouse "slow 4G" phone profile
NET = {'offline': False, 'latency': 150, 'downloadThroughput': 1.6 * 1024 * 1024 / 8, 'uploadThroughput': 750 * 1024 / 8}
CPU = 4
# budgets (gzip bytes / ms) – the start page on a slow phone
BUDGET = {'core.js': 330_000, 'fcp': 2500, 'lcp': 4000, 'bytes_home': 700_000}
PATHS = ['/', '/#wortschatz', '/#lid', '/#spiele', '/pruefung/', '/lieder/', '/spiele/', '/niveau/b1/']
# hub pages people land on from Google: same FCP/LCP budget as the start page (2026-12-21)
HUBS = ('/pruefung/', '/lieder/', '/spiele/', '/niveau/b1/')
TEXT = ('.html', '.js', '.css', '.json', '.svg', '.txt', '.xml', '.mjs')


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def log_message(self, *a):
        pass

    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            path = os.path.join(path, 'index.html')
        if not path.endswith(TEXT) or 'gzip' not in self.headers.get('Accept-Encoding', '') or not os.path.isfile(path):
            return super().send_head()
        data = gzip.compress(open(path, 'rb').read(), 6)
        self.send_response(200)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Encoding', 'gzip')
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        import io
        return io.BytesIO(data)


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True

    def handle_error(self, *a):  # browser closed a connection early – not a site problem
        pass


LCP_JS = """() => new Promise(res => {
  const out = {};
  const fcp = performance.getEntriesByName('first-contentful-paint')[0];
  out.fcp = fcp ? Math.round(fcp.startTime) : null;
  let lcp = null;
  try { new PerformanceObserver(l => { const e = l.getEntries(); if (e.length) lcp = e[e.length - 1].startTime; })
        .observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
  setTimeout(() => { out.lcp = lcp == null ? null : Math.round(lcp);
    const nav = performance.getEntriesByType('navigation')[0];
    out.dcl = nav ? Math.round(nav.domContentLoadedEventEnd) : null;
    out.load = nav ? Math.round(nav.loadEventEnd) : null; res(out); }, 300);
})"""


def measure(pw, base, path):
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={'width': 360, 'height': 780}, is_mobile=True, has_touch=True, device_scale_factor=2, ignore_https_errors=True)
    page = ctx.new_page()
    cdp = ctx.new_cdp_session(page)
    cdp.send('Network.enable')
    cdp.send('Network.setCacheDisabled', {'cacheDisabled': True})
    cdp.send('Network.emulateNetworkConditions', NET)
    cdp.send('Emulation.setCPUThrottlingRate', {'rate': CPU})
    sizes, urls, errors = {}, {}, []
    cdp.on('Network.responseReceived', lambda e: urls.__setitem__(e['requestId'], e['response']['url']))
    cdp.on('Network.loadingFinished', lambda e: sizes.__setitem__(e['requestId'], e['encodedDataLength']))
    page.on('pageerror', lambda e: errors.append(str(e)[:200]))
    page.goto(base + path, wait_until='load', timeout=120_000)
    page.wait_for_timeout(1500)
    m = page.evaluate(LCP_JS)
    files = {}
    for rid, n in sizes.items():
        u = urls.get(rid, '')
        if u.startswith(base):
            files[u[len(base):].split('?')[0] or '/'] = files.get(u[len(base):].split('?')[0] or '/', 0) + int(n)
    browser.close()
    m.update(bytes=sum(files.values()), requests=len(files), files=files, errors=errors)
    return m


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    runs = int(sys.argv[sys.argv.index('--runs') + 1]) if '--runs' in sys.argv else 3
    if '--runs' in sys.argv:
        args.remove(str(runs))
    live = sys.argv[sys.argv.index('--base') + 1].rstrip('/') if '--base' in sys.argv else ''
    if live:
        args.remove(live) if live in args else args.remove(live + '/')
    paths = args or PATHS
    srv = None
    if live:
        base = live
        print(f'site: {base} (HTTP/2 like visitors get it)')
    else:
        srv = Server(('127.0.0.1', 0), Handler)
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        base = f'http://127.0.0.1:{srv.server_address[1]}'
        print('site: local copy over HTTP/1.1 (the live site uses HTTP/2) – after a push compare with --base https://deutsch-mit-dennis.de')
    report, warn = {}, []
    core_gz = len(gzip.compress(open(os.path.join(ROOT, 'core.js'), 'rb').read(), 6))
    print(f'core.js gzip: {core_gz // 1024} KB (budget {BUDGET["core.js"] // 1024} KB)')
    if core_gz > BUDGET['core.js']:
        warn.append(f'core.js gzip {core_gz // 1024} KB > {BUDGET["core.js"] // 1024} KB')
    print(f'profile: 360 px, slow 4G (150 ms, 1.6 Mbit/s), CPU x{CPU}, {runs} runs (median)')
    with sync_playwright() as pw:
        for path in paths:
            res = [measure(pw, base, path) for _ in range(runs)]
            med = {k: statistics.median([r[k] for r in res if r[k] is not None] or [0]) for k in ('fcp', 'lcp', 'dcl', 'load', 'bytes')}
            med['requests'] = res[-1]['requests']
            med['errors'] = sorted({e for r in res for e in r['errors']})
            med['top'] = sorted(res[-1]['files'].items(), key=lambda x: -x[1])[:8]
            report[path] = med
            print(f'{path:22} FCP {med["fcp"] / 1000:5.2f} s  LCP {med["lcp"] / 1000:5.2f} s  load {med["load"] / 1000:5.2f} s  '
                  f'{med["bytes"] / 1024:6.0f} KB in {med["requests"]} files' + (f'  JS errors: {med["errors"]}' if med['errors'] else ''))
            if path == '/':
                for k in ('fcp', 'lcp'):
                    if med[k] > BUDGET[k]:
                        warn.append(f'start page {k.upper()} {med[k] / 1000:.2f} s > {BUDGET[k] / 1000:.1f} s')
                if med['bytes'] > BUDGET['bytes_home']:
                    warn.append(f'start page {med["bytes"] // 1024} KB > {BUDGET["bytes_home"] // 1024} KB')
                print('  biggest:', ', '.join(f'{f} {n // 1024} KB' for f, n in med['top']))
            if path in HUBS:
                for k in ('fcp', 'lcp'):
                    if med[k] > BUDGET[k]:
                        warn.append(f'{path} {k.upper()} {med[k] / 1000:.2f} s > {BUDGET[k] / 1000:.1f} s')
            if med['errors']:
                warn.append(f'{path}: JS errors')
    if srv:
        srv.shutdown()
    os.makedirs(OUT, exist_ok=True)
    json.dump({'core_gzip': core_gz, 'pages': report, 'warnings': warn}, open(os.path.join(OUT, 'perf.json'), 'w', encoding='utf-8'), indent=1)
    for w in warn:
        print('WARNING:', w)
    if not warn:
        print('OK: all within budget')
    if warn and '--strict' in sys.argv:
        sys.exit(1)


if __name__ == '__main__':
    main()
