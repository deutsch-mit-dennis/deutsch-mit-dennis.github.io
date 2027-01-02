# Deutsch mit Dennis

Kostenlose Lernwebsite von Dennis (Dzianis Prudnikau): Lektionen von A1 bis B2 Beruf, Sprechen, Schreiben, Hören, DTZ- und B2-Prüfungstraining, Leben in Deutschland und Erklärvideos.

Online: https://deutsch-mit-dennis.de

Arbeitsanleitung für Claude Code und Wartung: siehe `CLAUDE.md`. Qualitätsprüfung: `tools/qa/`.

- `index.html`, `site.css`, `site.js`, `site-data.js` – Rahmen, Design, Navigation und neue Seiten
- übrige `.js`/`.css` – Lektionen, Wortschatz, Prüfungstraining, Leben in Deutschland, Kahoot, Hilfe
- `youtube-feed.json` – Videoliste, wird täglich von `.github/workflows/youtube-feed.yml` aktualisiert
- `assets/`, `audio/`, `material/` – Bilder, Aufnahmen und PDFs

## Affiliate links

- The Amazon PartnerNet tracking ID lives in one place only: `TAG` at the top of `affiliate.js`.
- Add a book: put the plain product link (`https://www.amazon.de/dp/ASIN`) into `DM.books` in `site-data.js`. `DM.amazonUrl()` turns it into `https://www.amazon.de/dp/ASIN?tag=…` when the page is rendered.
- Any other Amazon link (also links added later by JavaScript) gets the tag, `rel="sponsored nofollow noopener"` and `target="_blank"` on click.
- Required notices: `DM.amazonNote` (asterisk text next to book links), the footer sentence in `index.html` and section 4c-2 in the privacy policy (`tools/legal/datenschutz.html`).

## Ladezeit (seit 2026-11-08)
Seitenspezifische Skripte werden erst geladen, wenn eine Seite sie braucht: `lazy.js` (Spiele in `spiele/`, `hoeren-data.js`, `lesen-data.js`, `bild-data.js` + `bild.js`). **Neues Spiel:** Datei in `lazy.js` bei `GROUPS.spiele` eintragen, nicht in `index.html`. Neue Seite, die eines davon braucht: Route bei `NEED` ergänzen.

**Skript-Bündel (seit 2026-12-10):** `index.html` lädt nur noch `core.js` (die App, 44 Dateien von `content.js` bis `site.js`), `extras.js` (Zusatzmodule `share.js`, `tour.js`, `schreibcheck.js`, `lesewurm.js`) und `kaffee.js` – statt ~50 einzelner Dateien. Beide Bündel sind **erzeugt** – nie von Hand bearbeiten:
1. Quelldatei ändern (z. B. `site.js`, `site-data.js`).
2. `py -X utf8 tools/build-bundle.py` – baut die Bündel neu, prüft die Syntax und setzt `?v=<Prüfsumme>` in `index.html` (kein Hochzählen von Hand nötig).
3. `py -X utf8 tools/make-share-pages.py` – Kopien von `index.html` neu erzeugen.

Prüfen, ob alles aktuell ist: `py -X utf8 tools/build-bundle.py --check`. Liste und Reihenfolge der Dateien stehen in `tools/build-bundle.py` (`BUNDLES`); eine neue, immer geladene Datei dort eintragen, nicht in `index.html`. Der Workflow „Seiten aktualisieren“ (`seiten.yml`) baut die Bündel bei jedem Push mit geänderten `.js`-Dateien sicherheitshalber neu, „Erste Schritte: Bilder“ (`a0-bilder.yml`) nach seiner Änderung an `site-data.js`.
Die Seite wird beim Laden **genau einmal** gezeichnet: durch `route()` am Ende von `site.js`. Es gibt nur noch diese eine `route()`: Seiten stehen in den Tabellen `OWN` und `LEGACY` (ältere Seiten: Lektion, Wortschatz, Training …) in `site.js` oder melden sich mit `DM.routes.<name>` an. Keine andere Datei darf `route` überschreiben oder beim Laden aufrufen (früher taten das `book.js`, `lid.js`, `vocab.js`, `lesson-audio.js` – die Seite wurde bis zu fünfmal gebaut).

Kleine Bildversionen: `assets/lehrer-tip.jpg`, `assets/alltag-cover.webp`, `assets/avatar/dennis-avatar-klein.jpg` (Originale bleiben liegen).

## SEO und statische Seiten (seit 2026-11-10)
Die App läuft über `#route`. Damit Google alle Bereiche findet, gibt es zusätzlich echte Seiten unter `/pfad/`.

| Was | Wo / Befehl |
|---|---|
| **Sitemap** mit `<lastmod>` | `node tools/build-sitemap.js` – nimmt jede `index.html` (außer `noindex`). Datum = letzter Git-Commit der Datei, bei ungespeicherten Änderungen das Datei-Datum. Die Startseite nimmt das neueste Datum von `index.html`, `site.js`, `site-data.js`, `neu.json`. Läuft automatisch am Ende der Generatoren unten. |
| Bereichsseiten (`/pruefung/`, `/lernpakete/<paket>/` …) | `python3 tools/make-share-pages.py` – Kopien von `index.html` mit eigenem Titel, Beschreibung, BreadcrumbList; sie öffnen die App direkt im Bereich (Adresse wird `/#pruefung`). Nach jeder Änderung an `index.html` neu erzeugen – der Workflow `seiten.yml` macht das nach jedem Push automatisch. Vorschaubilder nur neu mit `--images`. |
| Lieder, LiD-Fragen, Simulationen, **Impressum, Datenschutz** | `python3 tools/make-seo-pages.py` – Rechtstexte stehen in `tools/legal/impressum.html` und `tools/legal/datenschutz.html` (dort ändern, dann Skript laufen lassen). Alte Links `/#impressum` leiten weiter. |
| DTZ-Musterbriefe `/dtz-schreiben/<brieftyp>/` | Inhalt in `tools/dtz-schreiben/briefe.json`, Seiten bauen mit `python3 tools/make-dtz-briefe.py` (`"draft": true` = gelbes Entwurf-Schild) |
| **Antwortseiten für KI-Suche** `/antworten/` + `/antworten/<frage>/` (seit 2026-11-22) | Inhalt in `tools/answers/answers.json` (Frage als H1, kurze Antwort, Faktentabelle, „So übst du hier“, FAQ), bauen mit `python3 -X utf8 tools/make-answer-pages.py`. Zahlen kommen nur aus `pruefung-fakten.js`, `tools/pruefung-statistik.json` oder den `site_facts` – jede Zahl im Text muss in einer verknüpften Quelle (`ref`) stehen, sonst bricht das Skript ab. Schreibt auch den Block `antworten:start … antworten:end` in `llms.txt`. JSON-LD: `BreadcrumbList`, `WebPage`, `FAQPage` (Autor, `dateModified` = neuestes Prüfdatum). Läuft in `seiten.yml` vor `make-share-pages.py` (danach Sitemap). |
| Überblickstext „Prüfungen im Überblick“ (früher Startseiten-Text) | in `index.html` im `<template id="dm-intro-tpl">` zwischen `<!--intro:start-->` und `<!--intro:end-->` ändern, dann `python3 tools/sync-home-intro.py` (prüft, zählt Wörter) und `python3 tools/make-share-pages.py`. Seit 2026-12-04 nicht mehr auf der Startseite: `site.js` klappt ihn unten auf `#pruefung` ein, der Generator schreibt ihn nur in `/pruefung/` (live + `<noscript>`). |
| Navigation/Fußzeile, Lernpaket-Links | echte Links (`/pruefung/`, `/lernpakete/<paket>/`), `site.js` fängt den Klick ab und routet in der App (`SECTION_LINK`). Neue Bereiche dort, in `index.html` und in `SECTIONS` (make-share-pages.py) ergänzen. |
| Lernspiele `/spiele/<id>/` | erzeugt `make-share-pages.py` aus den Spiel-Dateien (`node tools/spiele-meta.js` liest `DMGame.register`): Anleitung, Niveau, Varianten, ähnliche Spiele, `LearningResource`. Suchbegriff vor dem Spielnamen in `GAME_KW`. Ebenso `/simulation/lid/` (Einbürgerungstest). |
| **Datum der Seiten** (seit 2026-11-25) | `tools/page_write.py`: Ändert sich an einer Seite nur das Lauf-Datum, bleibt die alte Datei stehen. So stimmt `<lastmod>` in der Sitemap. Geprüfte Einzelangaben tragen in `pruefung-fakten.js` ein eigenes `stand`. |
| Arbeitsblätter (PDF) in der Sitemap | `build-sitemap.js` nimmt jede PDF aus `DM.materials` (site-data.js) und aus `material/simulation/` auf – Titel/Autor stehen in den PDF-Metadaten. |
| Bilder > 200 KB | `python3 tools/make-webp.py` legt eine WebP-Kopie daneben und stellt `youtube-feed.json`/`kahoot-feed.json` darauf um (Original bleibt). |
| alt-Texte der LiD-Bilder | `lid-bilder-alt.js` |
| Prüfung | `python3 tools/seo-audit.py` – lang, ein H1, Title < 60, Description < 155, img ohne alt, Skripte ohne defer |
| **Teilen-Links** (seit 2026-11-22) | `share.js` teilt die echte Seite (`/pruefung/`, `/grammatik/a1-perfekt/`, `/lieder/#a1`) statt `/#route`. Die Liste der Seiten schreibt `build-sitemap.js` nach `share-paths.js` (nie von Hand ändern). |
| **Teilen einer Übung mit Vorschau** (seit 2026-12-09) | Grammatik-Trainer und Modelltests teilt `share.js` als lesbare Seite + `#ueben` (`/grammatik/uhrzeit/#ueben`, `/simulation/dtb-b1-4/#ueben/schriftlich`) – WhatsApp zeigt Titel und Bild dieser Seite. Ein kleines Skript im `<head>` der Seite (`APP_FWD` in `make-learn-pages.py` / `make-seo-pages.py`) öffnet sofort die Übung in der App. Eigene Titel/Beschreibung für einzelne Grammatik-Themen: `G_SEO` in `make-learn-pages.py` (Vorschaubild `assets/og/<id>.jpg`, wird von `make-share-pages.py` gezeichnet). Liste „Alle Modelltests nach Prüfung“ (+ `ItemList`) auf `/pruefung/` und `/simulation/`: `MODELLTESTS` in `make-share-pages.py`, liest `sim/*.js`. |
| Kahoot, Videos, Witz, Mikula (`/kahoot/` …) | Bereichsseiten aus `make-share-pages.py` (`SECTIONS` + Lesetext aus `kahoot-feed.json`, `youtube-feed.json`, `witz.js`, `mikula-feed.json`; Mikula nur Folgen, deren Datum erreicht ist). |
| Links zu `/antworten/…` | `tools/answer_links.py` (welche Antwortseite zu welcher Prüfung passt) – genutzt von allen drei Generatoren, Link nur, wenn die Seite existiert. |
| **Seitenfuß und Datum** (seit 2026-12-23) | Ändert sich nur der Seitenfuß, behält `tools/page_write.py` „Stand“ und `dateModified` der alten Seite; `tools/build-sitemap.js` lässt dann auch `<lastmod>` stehen. Texte zu Spielen ohne Uhr / „Nur meine Fehler üben“: Listen `GAME_CALM` und `GAME_NO_PRACTICE` in `tools/make-share-pages.py` (gleich halten mit `tools/qa/practice.py`). |
| **robots.txt, llms-full.txt** (seit 2026-12-11) | `robots.txt` schreibt `make-share-pages.py` (alle Crawler erlaubt, KI-Crawler wie GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended ausdrücklich genannt). `llms-full.txt` = `llms.txt` + jede Seite der Sitemap mit Titel und Beschreibung: `py -X utf8 tools/make-llms-full.py` (läuft automatisch am Ende von `make-share-pages.py`). Lokale Sicherungen `_seo-backup-*/` sind gitignored und nicht in der Sitemap. |
| **IndexNow** (Bing, Yandex …; Google nutzt es nicht) | Schlüsseldatei `<32 Zeichen>.txt` im Hauptordner (öffentlich, nicht löschen). Nach dem Push: `python3 tools/indexnow.py` zeigt die heute geänderten Adressen aus der Sitemap (Probelauf), `python3 tools/indexnow.py --send` meldet sie wirklich; `--since JJJJ-MM-TT` für einen Zeitraum. |

JSON-LD: Startseite `WebSite` + `Person` + `EducationalOrganization` (in `index.html`), alle Unterseiten `BreadcrumbList`, Simulationen und Musterbriefe zusätzlich `LearningResource`, LiD-Fragenseiten `Quiz` mit `Question` (Multiple Choice, `acceptedAnswer`) – kein `QAPage`/`FAQPage`, weil die Antworten vom Anbieter kommen, nicht von Nutzern. `FAQPage` nur bei echten FAQs (Prüfungsinfos, Vorbereitung).

## Kurs, Fehlerheft, Grammatik, Prüfungsinfos (seit 2026-11-11)
| Was | Wo |
|---|---|
| **Kurs pro Niveau** (`#kurs`, `#kurs/A1` …) und **Einstufungstest** (`#einstufung`) | Reihenfolge der Schritte: `kurs-data.js`. Logik, Testfragen (`ITEMS`) und Übersetzungen: `kurs.js`. Schritte haken sich selbst ab (45 Sek. auf der Seite). |
| **Startseite** | Niveau wählen → ein Knopf „Dein nächster Schritt“ (`site.js`, `levelStart`). Alles Weitere liegt unter „Mehr entdecken“. |
| **Fehlerheft** (`#fehler`) | `fehlerheft.js`. Andere Bereiche melden Fehler mit `DMFehler.add({q, a, src, hint})`. Wiederholung nach 0/1/3/7/21 Tagen. |
| **Grammatik-Trainer** (`#grammatik`) | Themen und Aufgaben: `grammatik-data.js`, Prüfskript: `node tools/grammatik-validate.js`. |
| **Laute und Buchstaben** (`#laute`) | `laute.js` |
| **Hören/Lesen A1 und A2** | am Ende von `hoeren-data.js` (`DM.listeningStart`) und `lesen-data.js`. Noch ohne Aufnahmen (Gerätestimme). |
| **LiD: alle Bundesländer, „Warum?“** | `lid-laender.js`, `lid-warum.js` (Erklärungen von uns, nicht vom BAMF) |
| **Prüfungsinfos** (`#pruefungsinfo`) | `pruefung-fakten.js` – jede Angabe mit Quelle; nach Prüfung der Quellen `STAND` ändern. |
| **Bewertete Musterantworten** | `muster-data.js` (`review: true` = von Dennis noch zu prüfen) |
| **Hilfe in 8 Sprachen** | Startseite: `home-i18n.js`; alle anderen Seiten: `ui-i18n.js` (Wörterbuch deutscher Text → Übersetzung, erscheint klein unter dem deutschen Text) |
| **Lesbare Seiten für Google** `/grammatik/…`, `/lektion/…`, `/kurs/…`, `/lesen/…`, `/hoeren/…`, `/pruefungsinfo/…` | `python3 tools/make-learn-pages.py` (läuft automatisch mit `make-seo-pages.py`) |
| **Lesbare Seiten (seit 2026-11-13)** `/niveau/<a0…b2>/` (Inhalt der App-Niveauseite aus `erste-schritte.js`), `/material/` + `/material/<a1…b2>/` (alle PDFs aus `DM.materials`, JSON-LD `ItemList`), `/vorbereitung/<telc-b1…dtb-b2>/` (Daten `prep` in `sim/<id>.js`, FAQ für B2 aus `tools/pdf/b2-formate-offiziell.md`), `/ueben/sprechen/b2/` (B2-Sprechaufgaben) | ebenfalls `make-learn-pages.py`. Lesbarer `<noscript>`-Text für `/b2-30-tage/` (Tagesplan, JSON-LD `Course`) und `/b2-woerter/` (Wortliste) kommt aus `make-share-pages.py`. In-App-Klicks auf diese Adressen routet `site.js` (`SECTION_LINK`, `appRoute`). |

## Lesebücher (Stand 2026-12-30: 16 Bücher in 4 Reihen)
**Text geändert oder Bild ausgetauscht?** Datei im Quellordner ersetzen (gleicher Name), dann zwei Befehle mit der id des Buches (Python mit `pillow`, `reportlab`, `pypdf`; auf dem Mac `~/Dennis-Projekte/.venv-web/bin/python`):
```bash
python tools/make-lesebuch.py <quellordner>/lesebuecher fb-a1a2   # Daten + Bilder verkleinern (1200 px, Cover klein 360 px)
python tools/pdf/build_lesebuch.py fb-a1a2                        # PDF neu bauen
```
Ohne id werden alle Bücher neu gebaut. Bei geändertem Text danach `lesebuch/${id}.json?v=` in `lesebuch.js` erhöhen, bei neuem Cover das Vorschaubild `assets/og/lesebuch-<id>.jpg` in den Papierkorb legen und `make-share-pages.py` laufen lassen (baut es neu).

**Übersetzung zum Antippen (seit 30.12.2026, A1–A2 und B1, Fehroog auch B2 und C1):** Ein Tipp auf ein Wort öffnet unten ein kleines Fenster mit Grundform, Übersetzung des Wortes, Erklärung (bei markierten Wörtern) und Übersetzung des ganzen Satzes. Nächstes Wort antippen wechselt den Inhalt; dasselbe Wort, daneben tippen, ✕ oder Escape schließt. Ist die Buchdatei noch nicht geladen, steht sofort „Einen Moment …“ da und die Übersetzung kommt von selbst nach; ohne Internet erscheint eine Meldung in der eigenen Sprache, derselbe Tipp versucht es neu. Sprache: eigene Wahl im Buch, sonst Sprache der Website, sonst Handysprache (außer Englisch), sonst einmal 8 Knöpfe beim ersten Tipp; ändern mit 🌐 im Fenster. Tastatur: Tab zum Text, Pfeiltasten = nächstes Wort/nächster Satz, Enter = übersetzen. 8 Sprachen, fertige Dateien ohne Online-Übersetzer. Code `lesebuch-tr.js`, Daten `lesebuch-tr/` (nie von Hand ändern), Quelle `tools/lesebuch-tr/` (`src/` Sätze, `lex/` Grundformen, `tr/<sprache>/` Übersetzungen). Einzelne Übersetzung verbessern: Zeile in `tr/<sprache>/<buch>.tsv` ändern, `python tools/lesebuch-tr/build.py`, dann `V` in `lesebuch-tr.js` und dessen `?v=` in `lazy.js` erhöhen, Bündel bauen. Buchtext geändert: `build.py` meldet es; dann `extract.py` und die Zeilen der geänderten Sätze neu. Prüfen: `tools/lesebuch-tr/check.py`, `tools/qa/lesebuch_tr.py`.

**Neues Buch oder neue Reihe:**
1. Quelle `<ordner>/<id>.json` + `<ordner>/bilder/<id>-cover.webp`, `<id>-k01.webp` … (Hochformat 2:3, Querformat 3:2). Neue Reihe: Präfix und Ordner in `FOLDER` (`tools/make-lesebuch.py`) und `SERIES` (`tools/pdf/build_lesebuch.py`).
2. `lesebuch.js`: `BOOKS`, bei neuer Reihe `SERIES` (Name, ein Satz) und `SCENE`. Hörfassung nur eintragen, wenn die MP3s da sind (`AUDIO`) – sonst erscheint kein Player. Neue MP3s nicht mehr in dieses Repo (1-GB-Grenze), sondern wie bei Fehroog ins Repo `buch-audio`: Pfad in `mp3()` (`lesebuch.js`) und `LB_EXT` (`make-share-pages.py`), Sekunden je Kapitel in `tools/lesebuch-audio.json`.
   **Übersetzung** (kein Code nötig, gilt für jedes Niveau): id in `BOOKS` in `tools/lesebuch-tr/extract.py`, dann `extract.py` → `lex/<id>.*.tsv` und `tr/<sprache>/<id>.tsv` + neue Zeilen in `words.tsv` schreiben → `check.py lex`, `check.py words`, `check.py lang en uk ru ar fa tr es it` → `build.py` (trägt das Buch auch in `lesebuch-tr.js` ein) → `V` und `?v=` erhöhen. Ohne Übersetzung bleibt es bei den markierten Wörtern mit deutscher Erklärung; `tools/qa/lesebuch_tr.py` meldet ein Buch ohne Übersetzung (Ausnahmen: `NO_TR` dort).
3. `tools/make-share-pages.py`: `LB` und `LB_SER` (Buchseiten `/lesen/buch/<id>/`, Vorschaubild), Titel/Beschreibung von `lesen`.
4. Anzahl der Bücher: `HOME_TILES` in `site.js`, `tile_read_s` in `home-i18n.js` + `home-i18n-more.js` (9 Sprachen), Bereichsliste in `index.html`, `tools/area-faq.json` (Frage + `_kurz`), `llms.txt`; dazu `neu.json` und `CLIPS-UND-LIZENZEN.md`. Neue Texte der Oberfläche: Zeile in `ui-i18n-rows.js`. `?v=` in `lazy.js` erhöhen.
5. `build-bundle.py`, `node tools/make-feed.mjs`, Daten committen, dann `make-share-pages.py` (das „Stand“-Datum kommt aus Git).

**Inhalt eines Kapitels:** `paragraphs` = Text, `"Name: …"` (Dialog, Name steht in `cast`) oder `{"doc": "Titel", "lines": […]}` (Zettel, Brief, Formular). `[[Wort|Erklärung]]` geht in allen dreien. `phrases` = Kasten „So sagt man das“. `riddle` = Rätsel nach Absatz Nr. `after` (ab 0) mit `q`, `options`, `answer`, `why`: Alles dahinter kommt erst auf die Seite, wenn die Antwort stimmt oder jemand auf „Weiterlesen“ tippt. `focus` bei Übungen ist nur eine Notiz für die Autoren.

## Audio-Seiten zu gedruckten Büchern (seit 2026-12-31)
`/hoeren-dtz/` = 20 Tracks zum Buch „DTZ Hören A2–B1“. Die Anker `#t1-01` … `#t5-04` stehen als QR-Codes im gedruckten Buch: **nie umbenennen, Seite nie löschen**. Erzeugen: `python3 tools/make-book-audio-pages.py` (Längen und Größen: `tools/book-audio/<buch>.json`). Die MP3s liegen **nicht** hier (GitHub Pages erlaubt 1 GB pro Website), sondern im eigenen Repo `buch-audio`, das unter `deutsch-mit-dennis.de/buch-audio/` erscheint. Die Seite ist `noindex` und in keinem Menü verlinkt.

## Suche, Diktat, Verben, Meine Wörter (seit 2026-11-24)
| Was | Wo |
|---|---|
| **Suche** (`#suche`) | `suche.js`, Index `such-index.json` (erzeugt `tools/build-search-index.js`, läuft am Ende von `build-sitemap.js`) |
| **Diktat** (`#diktat`, `/diktat/`) | `diktat.js`, Sätze `diktat-data.js` (nur Sätze mit fertiger Aufnahme), Prüfung: `node tools/diktat-validate.js` |
| **Unregelmäßige Verben** (`#verben`, `/verben/`) | `verbliste.js`, `verben-data.js` (Anzahl ändern → auch `site_facts.verben` in `tools/answers/answers.json` und `llms.txt`) |
| **Meine Wörter** (`#meine-woerter`), **Heute für dich** (Startseite), Lupe | `lernheft.js`, `lernheft.css` |
