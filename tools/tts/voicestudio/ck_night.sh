#!/usr/bin/env bash
# Overnight voicing of the "Café Komma" books with Confucius4 (resumable, started every night by a Windows task):
# ~7.5 h of takes, Whisper check, one retake round, then finished chapters are joined to MP3.
# Usage (Git Bash, repo root): bash tools/tts/voicestudio/ck_night.sh ck-b2 ck-c1
# Job list first: py -X utf8 tools/tts/ck_audio.py vsjobs ck-b2 ck-c1
set -u
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
VS="C:/Users/denni/Documents/Claude Neues/VoiceStudio-Test"
WORK="$VS/work/cafe-komma"
T="$REPO/tools/tts/voicestudio"
export HF_HOME="$VS/cache/hf" HF_HUB_OFFLINE=1
export PATH="/c/Users/denni/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin:$PATH"
gen() { (cd "$VS/confucius4" && ./.venv/Scripts/python.exe -X utf8 "$T/gen_batch.py" "$VS/confucius4" "$WORK/jobs.json" "$WORK/refs.json" "$WORK/wav" "$@"); }
check() { "$VS/src/.venv/Scripts/python.exe" -X utf8 "$T/check_takes.py" "$WORK/jobs.json" "$WORK/wav" "$WORK/report.json"; }
echo "== start $(date)"
# one night = about 8 h of generation, then check + one retake round, then join what is complete
GEN_UNTIL=$(( $(date +%s) + 27000 )) gen
check
if [ -f "$WORK/wav/redo.json" ] && [ "$(cat "$WORK/wav/redo.json")" != "{}" ]; then
  echo "== retakes $(date)"
  GEN_UNTIL=$(( $(date +%s) + 3600 )) gen "$WORK/wav/redo.json"
  check
fi
cd "$REPO" && py -X utf8 tools/tts/ck_audio.py vsjoin "$@"
echo "== end $(date)"
