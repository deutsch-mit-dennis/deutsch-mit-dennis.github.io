#!/usr/bin/env python3
"""Local test server for crawl.py / games.py (multi-threaded, big request backlog).

`python -m http.server` has a backlog of 5 and refuses connections on Windows when the lazy loader
fires ~30 script requests at once (false 'empty page' / ERR_CONNECTION_REFUSED in QA runs).
Usage:  py -X utf8 tools/qa/serve.py [port]      (default 8765, serves the repo root)"""
import http.server
import os
import sys

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128
    daemon_threads = True


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=R, **k)

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"serving {R} on http://127.0.0.1:{port}/")
    Server(("127.0.0.1", port), Handler).serve_forever()
