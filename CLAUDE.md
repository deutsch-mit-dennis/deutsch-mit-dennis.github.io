# CLAUDE.md – Lernwebsite „Deutsch mit Dennis“

Arbeitsanleitung für Claude Code. Wird bei jeder Sitzung in diesem Repository automatisch gelesen.

## Wer, was, wo
- **Betreiber:** Dennis (Dzianis Prudnikau), DaZ-Lehrer, DTZ- und telc-Prüfer. Kein Entwickler → Erklärungen auf **Deutsch, einfach, ohne Fachchinesisch**. Code, Kommentare und Commit-Nachrichten auf **Englisch**.
- **Website:** https://deutsch-mit-dennis.de – kostenlose Lern-Website A1–C1 (Lektionen, Hören, Lesen, Sprechen/Schreiben, Prüfungssimulationen DTZ/LiD/telc/DTB, Lernspiele, Lieder).
- **Hosting:** GitHub Pages, Repo `deutsch-mit-dennis/deutsch-mit-dennis.github.io`, Branch `main`. Jeder Push auf `main` ist nach ca. 1 Min. live. Domain bei INWX (Datei `CNAME`).
- **Die meisten Besucher kommen mit dem Handy.** Alles muss auf 320, 360 und 390 px Breite funktionieren (keine waagerechte Scrollleiste, Knöpfe ≥ 44 px).

## Aufbau (reines HTML/CSS/JS, ein kleiner Bündel-Schritt ohne npm)
- `index.html` lädt die Skripte als **Bündel** `core.js` + `extras.js` (+ `kaffee.js`), erzeugt von `tools/build-bundle.py` (Liste + Reihenfolge dort in `BUNDLES`). **Nach jeder Änderung an einer gebündelten .js-Datei: `py -X utf8 tools/build-bundle.py`** (setzt `?v=` in `index.html` automatisch), danach `py -X utf8 tools/make-share-pages.py`. `core.js`/`extras.js`/`core*.css` nie von Hand bearbeiten. **CSS:** die 24 Stildateien bündelt dasselbe Skript zu `core.css`–`core4.css` (4 parallele Teile, Liste `CSS` in `tools/build-bundle.py`, `?v=` automatisch) – nach jeder .css-Änderung also ebenfalls `build-bundle.py`. **Daten nur bei Bedarf** (seit 18.12.2026, Startseite ~⅓ leichter): `vocab-data.js`, `lid-data.js`, `ukrainian.js`, `platform-data.js`, `oral-data.js`, `lid-katalog.js`, `challenge-data.js` und die 8 Fremdsprachen (`home-i18n-more.js`, `ui-i18n-rows.js`) lädt `lazy.js` (GROUPS/NEED) – nie zurück in `core.js`; Code in `core.js` darf ihre Variablen nur auf den Seiten aus NEED benutzen. Startseiten-Kacheln stehen zusätzlich als festes HTML in `index.html` (`<!--home:start-->`, schreibt `build-bundle.py` aus `HOME_TILES` in `site.js`). Für `kaffee.js` und die per `lazy.js` nachgeladenen Dateien gilt weiter: `?v=JJJJMMTTx` von Hand erhöhen (bei nachgeladenen Dateien in `lazy.js` – danach ebenfalls die Bündel bauen, `lazy.js` steckt in `core.js`) (sonst sehen Besucher die alte Version aus dem Cache).
- Die Seite wird beim Laden nur **einmal** gezeichnet: `route()` am Ende von `site.js`. Keine andere Datei darf `route` überschreiben oder beim Laden aufrufen; neue Seite = `DM.routes.<name>`.
- Routing über `#hash`: `site.js` (`window.route`, `OWN`-Routen, `DM.routes.*`). Ältere Bereiche (Lektionen, Wortschatz; Tabelle `LEGACY` in `site.js`) in `app.js`, `book.js`, `vocab.js`, `platform.js`.
- Inhalte: `site-data.js` (Seiten, Lernpakete), `hoeren-data.js`, `lesen-data.js`, `lieder-data.js`, `lid-katalog.js` (LiD-Fragen), `sim/<id>.js` (Prüfungssimulationen, Format: `tools/sim/SCHEMA.md`).
- Kleine Übungen (seit 18.12.2026): `mini.js` + `mini-data.js` (lazy-Gruppe `mini`) – Satz-Puzzle `#satzpuzzle` und „3 Fragen für heute“ auf der Startseite. Daten neu bauen nach neuen Liedern/Hörtexten/Kurstagen: `py -X utf8 tools/make-mini-data.py`, dann `?v=` in `lazy.js` erhöhen. Lücken-Lied (Lückentext im Liedtext) steckt in `site.js` (`songGapLyrics`).
- **Lesebücher** (`#lesen`, 16 Bücher in 4 Reihen: Holunderhof 7, Café Komma `ck-*`, Fundbüro Gleis 9 `fb-*`, Neue Nachricht von Fehroog `fe-*`): Code `lesebuch.js`, Daten `lesebuch/<id>.json`, Bilder `assets/lesebuch/`, PDFs `material/lesebuch/`. Diese drei Ordner nie von Hand ändern – Quelle ist der Ordner `lesebuecher` (Mac: `~/Dennis-Projekte/03_Werkzeuge/lesebuecher`). Ablauf für neue Bücher und ausgetauschte Bilder: README, Abschnitt „Lesebücher“. Prüfen: `tools/qa/features.py lesebuch`. **Übersetzung** (`lesebuch-tr.js`): ein Tipp auf ein Wort zeigt Wort und ganzen Satz zusammen – keine zusätzlichen Knöpfe oder Modi einbauen; neue Bücher brauchen nur Daten (README). Prüfen: `tools/qa/lesebuch_tr.py`.
- Lernspiele: `spiele.js` (Rahmen, API siehe Kopfkommentar) + `spiele/<id>.js`. Lino (Jump’n’Run): neue Fragen in `spiele/lino-extra.js`, nicht in `lino.js`.
- Bereichsseiten `/pruefung/`, `/lernpakete/<paket>/` … sind **Kopien von `index.html`** mit eigenem Titel (für Google). Erzeugen: `python3 tools/make-share-pages.py` – macht nach jedem Push der Workflow „Seiten aktualisieren“ (`seiten.yml`) automatisch. Nie von Hand bearbeiten. SEO-Werkzeuge und Sitemap: siehe README, Abschnitt „SEO“.

## Hörtexte (natürliche Stimmen statt Gerätestimme)
- Jeder vorgelesene Satz ist ein Eintrag in `tools/tts/manifest.json` → MP3 in `audio/tts/<key>.mp3`, Übersicht `audio/tts/index.json` (welcher Anbieter: `engine`); der Browser lädt nur die schlanke Kopie `audio/tts/v.json` (Schlüssel → Version, schreibt `tools/tts/generate.py` mit; von Hand: `py -X utf8 tools/tts/generate.py --slim`).
- Neue Texte eintragen (je nach Bereich): `node tools/sync-listening-audio.mjs` (Hören/Üben), `node tools/sim/sync-sim-audio.mjs` (Simulationen), `node tools/collect-spiele-tts.mjs` + `python3 tools/sync-spiele-audio.py` (Spiele).
- Zahlen/Uhrzeiten zum Vorlesen ausschreiben: Feld `"say"` im Segment (Anzeige bleibt `"text"`). Eine geänderte `say` erzwingt eine Neuaufnahme.
- Vertonung macht der GitHub-Workflow „Hörtexte vertonen“ (`audio.yml`, nachts automatisch). Reihenfolge: Gemini → ElevenLabs → Google Chirp 3 HD. Gemini/ElevenLabs gelten als „menschlich“, Google-Aufnahmen werden automatisch ersetzt, sobald wieder Guthaben da ist. Stand in `audio/tts/status.json`.
- **Lokal mit VoiceStudio** (Confucius4-TTS, seit 22.11.2026): Lektionsdialoge (`lek-*`) und neue Lino-Sätze. Ablauf und Referenzstimmen: `tools/tts/voicestudio/README.md`. Index-Eintrag `engine: voicestudio` → `audio.yml` ersetzt sie nie. Manifest-Einträge erst zusammen mit den fertigen MP3s pushen.
- Nie zwei Vertonungsläufe gleichzeitig starten. Neu starten mit `gh api -X POST repos/deutsch-mit-dennis/deutsch-mit-dennis.github.io/actions/workflows/audio.yml/dispatches -f ref=main`.
- Lieder: nur als Suno-Einbettung, keine eigenen MP3s. Neue Lieder: Länge in `SONG_SEC` (site.js) nachtragen. Danach Liederheft neu bauen: `py -X utf8 tools/pdf/build_liederheft.py` (Startseiten-Knopf „Liedtexte + Aufgaben als PDF“).
- **Dennis' eigene Stimme** (ElevenLabs-Klon, nur für Dennis selbst: Begrüßungsvideo `assets/avatar/`, YouTube-Texte – nicht für Dialog-Figuren): Einstellung nur in `tools/voice/dennis.json`, Vertonen mit `tools/voice/speak.py` bzw. Drag & Drop auf `tools/voice/vertonen.bat`, Anleitung `tools/voice/README.md`. Key lokal in `.env` (`ELEVENLABS_API_KEY`, gitignored). Auf dem PC ist `gh` nicht installiert – Workflows über die GitHub-Seite starten.

## Prüfen vor jedem Push (Pflicht)
```bash
py -X utf8 tools/qa/serve.py 8765 &           # Website lokal starten (Mehrfaden-Server; nicht "-m http.server", der verliert Anfragen)
python3 tools/qa/crawl.py                # alle Seiten: JS-Fehler, 404, leere Seiten, Überlauf
python3 tools/qa/games.py [spiel-id]     # Spiele bis zum Ergebnis durchspielen (390 + 320 px)
python3 tools/qa/audiocheck.py           # MP3s: fehlend, abgeschnitten, verrauscht, Anbieter
python3 tools/qa/perf.py                 # Ladezeit Handy (gedrosselt): FCP/LCP/Bytes, Warnung über Budget; live: --base https://deutsch-mit-dennis.de
python3 tools/qa/features.py             # Übungen durchspielen (360 px): Laute-Quiz + MP3-Zuordnung, Diktat-Varianten, Hören richtig/falsch, langsame Audio-Liste, Tippflächen in Spielen, Satz-Puzzle/3 Fragen/Lücken-Lied, Lesebücher mit Rätsel
python3 tools/qa/a11y.py                 # Barrierefreiheit auf 18 Beispielseiten: alt, Beschriftungen, Namen, Kontrast, Überschriften, Tippflächen
python3 tools/seo-audit.py               # Title/Description/H1/JSON-LD, MusicRecording auf Liedseiten, „Kurz gesagt“ (40–60 Wörter) auf den 6 Hub-Seiten
```
Ohne Browser (schnell, laufen auch am Anfang von `crawl.py`): `tools/qa/content-lint.py` (typische Deutschfehler: wegen dem, dem Kollege, seid/seit, das/dass, alte Rechtschreibung; dazu Warnung, wenn ein Block in `pruefung-fakten.js` älter als 60 Tage ist – Ausnahmen mit Absicht in `tools/qa/content-lint-allow.txt`), `tools/qa/lid-check.py` (LiD-Katalog: 310 + 16×10 Fragen, 4 Antworten, Lösungsindex, Bilder, Alt-Texte, NRW doppelt gleich, Quelle), `tools/qa/i18n-style.py` (Übersetzungen: du-Anrede je Sprache, eine Verbform bei den Kacheln, Platzhalter, nichts leer). „Kurz gesagt“-Texte der Hub-Seiten: `tools/area-faq.json` → `_kurz` (/kurs/ schreibt `make-learn-pages.py`, die anderen `make-share-pages.py`).
Voraussetzung einmalig: `pip install playwright && playwright install chromium`. Ergebnisse in `qa-out/` (nicht im Repo).
Nach Änderungen an Simulationen: `node tools/sim/validate.mjs sim/<id>.js`, danach `python3 tools/sim/build_listening_mp3.py` und `python3 tools/pdf/build_sim_pdf.py`.

## Feste Regeln
- **Nichts löschen oder überschreiben ohne Rückfrage bei Dennis.** Besonders nicht: `google34659683a6a2bee5.html` (Search Console), `CNAME`, `sw.js`, `pwa.js` (räumen alte Service Worker ab).
- Keine Zugangsdaten/API-Schlüssel ins Repo – nur als GitHub-Secrets (`GEMINI_API_KEY`, `ELEVENLABS_API_KEY`, `GOOGLE_TTS_API_KEY`, `CF_API_TOKEN`, `CF_ACCOUNT_ID`).
- Seiten mit Fragen aus dem LiD-Katalog immer mit `LID_QUELLE_HTML` (Quellenangabe, Hinweis „nicht vom BAMF“).
- Eigene Prüfungsaufgaben nur „im Stil der Prüfung“ – keine Originalaufgaben von telc, g.a.s.t. oder BAMF.
- Kostenlose Lösungen zuerst. Bezahlte Lernpakete laufen über Digistore24 (Produktbilder dort nicht ohne Dennis tauschen).
- PDFs zum Download tragen das Wasserzeichen „created by D.Prudnikau“ (bezahlte Pakete: Lizenzhinweis statt Wasserzeichen).
- Commit-Nachrichten auf Englisch, kurz. Neuigkeiten für Besucher in `neu.json` eintragen.
- Am Ende jeder Arbeit: Dennis in 2–3 Sätzen auf Deutsch sagen, was sich geändert hat und wo er es sieht.

## Automatik (GitHub Actions)
- `youtube-feed.yml` täglich 5:17 UTC: Videos, Musik, Kahoots, Feed.
- `audio.yml` täglich 3:41 UTC: Vertonung.
- `witz.yml` täglich 4:17 UTC: Übersetzungen „Witz des Tages“.
- `besuche.yml` täglich 4:07 UTC: Besucherzahlen (Cloudflare) → `stats/besuche.json`.
- Whisper-Worker für die Sprech-Mitschrift: `tools/whisper-worker/` (Cloudflare, Änderungen im Dashboard deployen).
