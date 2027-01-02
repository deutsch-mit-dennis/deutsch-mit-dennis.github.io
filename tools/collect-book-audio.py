#!/usr/bin/env python3
"""Encode finished tracks (64 kbit/s, mono) into the `buch-audio` checkout and write tools/book-audio/<id>.json (length, size, title).
Run in the repo folder:  python3 tools/collect-book-audio.py <id> <folder with MP3s> <buch-audio checkout> [transkripte.json for titles]"""
import json
import os
import re
import subprocess
import sys

book, src, repo = sys.argv[1:4]
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
titles = {}
if len(sys.argv) > 4:
    titles = {b["id"]: re.sub(r"^Mitsprechen: ", "", b["title"]) for s in json.load(open(sys.argv[4], encoding="utf-8"))["sections"] for b in s["blocks"]}
dst, info = os.path.join(repo, book), {}
os.makedirs(dst, exist_ok=True)
for f in sorted(x for x in os.listdir(src) if re.fullmatch(r"[A-Z]\d[\d-]*\.mp3", x)):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(src, f), "-ac", "1", "-b:a", "64k", "-map_metadata", "-1", os.path.join(dst, f)], check=True)
    sec = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(dst, f)], capture_output=True, text=True, check=True).stdout)
    info[f[:-4]] = {"file": f, "seconds": round(sec, 1), "bytes": os.path.getsize(os.path.join(dst, f)), **({"title": titles[f[:-4]]} if titles else {})}
json.dump(info, open(os.path.join(R, "tools", "book-audio", book + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(book, len(info), "tracks", round(sum(i["bytes"] for i in info.values()) / 1e6, 1), "MB")
