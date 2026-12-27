// DTB B2 – Deutsch-Test für den Beruf (telc im Auftrag des BAMF)
// Eigene Übungsaufgaben im Stil der Prüfung, keine offiziellen Aufgaben.
// Alle Firmen, Personen, Adressen und Telefonnummern sind frei erfunden.
(window.SIM = window.SIM || {})["dtb-b2"] = {
  id: "dtb-b2",
  title: "DTB B2 – Deutsch-Test für den Beruf",
  short: "DTB B2",
  provider: "telc",
  level: "B2",
  intro:
    "Die Abschlussprüfung der Berufssprachkurse B2. Alle Aufgaben spielen im Berufsalltag – in Logistik, Pflege, Büro, Handwerk und Gastronomie.",
  rule: "dtb",
  skills: {
    lesen: { label: "Lesen", max: 60 },
    hoeren: { label: "Hören", max: 60 },
    schreiben: { label: "Schreiben", max: 60 },
    sprechen: { label: "Sprechen", max: 60 },
  },
  sections: [
    // ───────────────────────────── LESEN ─────────────────────────────
    {
      id: "lesen",
      title: "Lesen",
      minutes: 45,
      note: "Vier Teile. Du markierst deine Lösungen direkt. Teil dir die Zeit ein: ca. 10–12 Minuten pro Teil.",
      parts: [
        {
          "title": "Lesen Teil 1: Informationen zum Arbeitsmarkt",
          "skill": "lesen",
          "pts": 3,
          "instr": "Sie lesen eine Online-Zeitung mit Wirtschaftsthemen und möchten Ihren Bekannten passende Artikel schicken. Lesen Sie die Aussagen zu den Personen 1–5 und die Artikelanfänge a–h. Welcher Artikel passt zu welcher Person? Jeden Artikel können Sie nur einmal verwenden. Drei Artikel bleiben übrig.",
          "material": [
            {
              "h": "a) Zweites Leben für alte Module",
              "t": "Die ersten großen Solaranlagen haben ausgedient, und auf den Höfen der Entsorger stapeln sich die Platten. Dabei stecken darin Glas, Aluminium und sogar Silber. Eine Anlage in Sachsen-Anhalt holt fast alles wieder heraus. Ob sich das rechnet, hängt vor allem …"
            },
            {
              "h": "b) Mit vierundvierzig wieder Lehrling",
              "t": "Jahrelang verglich Jens Kolbe Tabellen und saß in Videokonferenzen. Dann kündigte er und lernte Zimmerer, zwischen lauter Achtzehnjährigen. Den ersten Muskelkater hat er nicht vergessen, bereut hat er nichts. Wie der Neuanfang gelingt und was er finanziell bedeutet, …"
            },
            {
              "h": "c) Der Preis von gestern",
              "t": "Kupfer, Holz, Dämmstoffe: Was im Frühjahr sorgfältig kalkuliert wurde, stimmt im Herbst oft nicht mehr. Viele Betriebe bleiben auf den Mehrkosten sitzen, weil sie der Kundschaft einen festen Betrag zugesagt haben. Welche Sätze im Angebot davor schützen und wann man …"
            },
            {
              "h": "d) Freitags bleibt die Werkstatt zu",
              "t": "Montag bis Donnerstag wird bei einem Lüneburger Betrieb länger gearbeitet, dafür beginnt danach das Wochenende. Der Lohn ist gleich geblieben. Anfangs fürchtete die Chefin Beschwerden der Kundschaft. Nach einem Jahr zieht sie eine überraschende Bilanz: Auf ihre letzte Anzeige …"
            },
            {
              "h": "e) Das Wissen bleibt, die Last geht",
              "t": "Achtzehn Jahre lang schleppte Dachdeckerin Rita Vollmer Ziegel, bis ihr Körper streikte. Heute berechnet sie im Büro Angebote und berät Bauherren. Auf der Baustelle ist sie nur noch zur Abnahme. Betriebe entdecken gerade, wie wertvoll solche Erfahrung am Schreibtisch …"
            },
            {
              "h": "f) Lehrstellen mit Rückenwind",
              "t": "Sie bauen Wärmepumpen ein, schließen Ladesäulen an oder warten Windräder: Wer heute eine Ausbildung in diesen Berufen beginnt, arbeitet an der Energiewende mit. Drei Jugendliche erzählen, wie sie ihren Platz gefunden haben, was sie verdienen und warum ein Praktikum …"
            },
            {
              "h": "g) Der Kollege mit den vier Propellern",
              "t": "Früher kletterte jemand mit dem Maßband aufs Dach, heute steigt eine Drohne auf. In zehn Minuten liefert sie Bilder, aus denen ein Programm die Flächen berechnet. Auf Großbaustellen gehört das längst zum Alltag. Für kleine Betriebe stellt sich die Frage, …"
            },
            {
              "h": "h) Bevor der erste Euro hereinkommt",
              "t": "Transporter, Maschinen, Miete für die Halle: Ein neuer Handwerksbetrieb kostet lange, bevor er etwas einbringt. Neben der Hausbank helfen Förderprogramme der Länder, doch viele kennen sie nicht. Welche Unterlagen man vorlegen muss und wo Gründerinnen und Gründer oft …"
            }
          ],
          "opts": [
            "a) Zweites Leben für alte Module",
            "b) Mit vierundvierzig wieder Lehrling",
            "c) Der Preis von gestern",
            "d) Freitags bleibt die Werkstatt zu",
            "e) Das Wissen bleibt, die Last geht",
            "f) Lehrstellen mit Rückenwind",
            "g) Der Kollege mit den vier Propellern",
            "h) Bevor der erste Euro hereinkommt"
          ],
          "items": [
            {
              "q": "Fliesenleger Goran hat Probleme mit den Knien, möchte seinem Fach aber treu bleiben.",
              "a": 4,
              "why": "Artikel e zeigt eine Handwerkerin, die nach körperlichen Problemen im Beruf geblieben ist: „Heute berechnet sie im Büro Angebote und berät Bauherren“. Artikel b beschreibt den umgekehrten Weg vom Büro ins Handwerk."
            },
            {
              "q": "Malerin Carolina plant eine eigene Firma und überlegt, woher sie das Geld dafür bekommt.",
              "a": 7,
              "why": "Artikel h erklärt, wie man den Start bezahlt: „Neben der Hausbank helfen Förderprogramme der Länder“. In Artikel c geht es auch um Geld, aber um steigende Materialpreise bei Betrieben, die es schon gibt."
            },
            {
              "q": "Elektriker Kofi hätte gern jede Woche drei freie Tage, kann aber auf kein Geld verzichten.",
              "a": 3,
              "why": "In Artikel d ist freitags frei, und trotzdem gilt: „Der Lohn ist gleich geblieben“. Kein anderer Artikel handelt von der Verteilung der Arbeitszeit."
            },
            {
              "q": "Aleksandras Sohn ist bald mit der Schule fertig und will beruflich etwas fürs Klima tun.",
              "a": 5,
              "why": "Artikel f richtet sich an junge Leute, die eine Ausbildung suchen: „Drei Jugendliche erzählen, wie sie ihren Platz gefunden haben“. Artikel a hat auch mit Solarenergie zu tun, behandelt aber das Recycling und nicht die Berufswahl."
            },
            {
              "q": "Bankkaufmann Thilo hat genug vom Bildschirm und würde lieber mit den Händen arbeiten.",
              "a": 1,
              "why": "Artikel b erzählt von einem Mann, der seine Büroarbeit aufgegeben hat: „Dann kündigte er und lernte Zimmerer“. Artikel f passt weniger, weil es dort um Jugendliche und ihre erste Ausbildung geht."
            }
          ]
        },
        {
          "title": "Lesen Teil 2: Anweisungen verstehen",
          "skill": "lesen",
          "pts": 3,
          "instr": "Sie sind neu bei der Firma Haustechnik Ostermoor und lesen zwei Texte aus der Willkommensmappe. Zu jedem Text gibt es zwei Aufgaben. Entscheiden Sie, ob die Aussage richtig oder falsch ist und welche Antwort (a, b oder c) am besten passt. Die Aufgaben 1 und 2 gehören zum ersten Text, die Aufgaben 3 und 4 zum zweiten.",
          "material": [
            {
              "h": "Text 1: Nutzung der Dienstfahrzeuge",
              "t": "Unsere Dienstfahrzeuge stehen allen Beschäftigten zur Verfügung, die eine gültige Fahrerlaubnis besitzen und in das Fahrzeug eingewiesen wurden. Den Führerschein legen Sie zweimal im Jahr im Original bei der Fuhrparkleitung vor. Ohne diese Kontrolle dürfen Sie nicht fahren.\nPrivate Fahrten sind nicht gestattet. Nach Feierabend werden die Fahrzeuge auf dem Betriebshof abgestellt. Ausgenommen sind Beschäftigte im Bereitschaftsdienst. Auch wer am nächsten Morgen direkt zu einer weiter entfernten Baustelle fährt, kann das Fahrzeug mit nach Hause nehmen, sofern die Einsatzleitung vorher zugestimmt hat.\nPrüfen Sie vor jeder Fahrt Beleuchtung, Reifen und Ladung. Entdecken Sie dabei einen Schaden, der noch nicht im Fahrzeugheft eingetragen ist, informieren Sie vor der Abfahrt die Fuhrparkleitung. Dabei spielt es keine Rolle, wer ihn verursacht hat. Reparaturen gibt ausschließlich die Fuhrparkleitung in Auftrag.\nBei einem Verkehrsunfall mit anderen Beteiligten rufen Sie immer die Polizei, auch wenn der Schaden gering erscheint. Geben Sie am Unfallort keine Erklärung zur Schuldfrage ab. Den Unfallbericht reichen Sie spätestens am folgenden Arbeitstag ein.\nBußgelder, zum Beispiel wegen zu hoher Geschwindigkeit, bezahlt die Person, die gefahren ist."
            },
            {
              "h": "Text 2: Erste Hilfe und Unfallmeldung",
              "t": "In jedem Stockwerk und in jedem Dienstfahrzeug befindet sich ein Verbandkasten. Wer etwas daraus entnimmt, teilt dies dem Lager mit, damit das Material ersetzt werden kann. Die Namen der Ersthelferinnen und Ersthelfer hängen neben den Verbandkästen aus.\nJede Verletzung, auch ein kleiner Schnitt, wird noch am selben Tag auf einem Meldeblatt festgehalten. Das ausgefüllte Blatt geben Sie in der Personalabteilung ab. Dort wird es vertraulich behandelt und fünf Jahre lang aufbewahrt. So lässt sich auch nach Jahren noch nachweisen, was bei der Arbeit passiert ist.\nKönnen Sie über den Unfalltag hinaus nicht arbeiten oder dauert die Behandlung voraussichtlich länger als eine Woche, müssen Sie eine Durchgangsärztin oder einen Durchgangsarzt aufsuchen. Diese Praxen sind auf Arbeitsunfälle spezialisiert; eine Liste finden Sie im Intranet. Sind ausschließlich die Augen betroffen, gehen Sie direkt in eine Augenarztpraxis. Sagen Sie in der Praxis immer, dass es sich um einen Arbeitsunfall handelt.\nDauert die Arbeitsunfähigkeit länger als drei Tage, ist eine Unfallanzeige an die Berufsgenossenschaft vorgeschrieben. Diese übernimmt die Personalabteilung. Sie bittet Sie dafür um eine kurze Beschreibung des Unfalls.\nAlle genannten Regeln gelten auch für Unfälle auf dem Weg zur Arbeit und auf dem Heimweg. In lebensbedrohlichen Situationen wählen Sie selbstverständlich zuerst den Notruf 112."
            }
          ],
          "items": [
            {
              "q": "Text 1: Auch Beschäftigte ohne Bereitschaftsdienst dürfen ein Dienstfahrzeug unter bestimmten Bedingungen über Nacht mit nach Hause nehmen.",
              "opts": [
                "Richtig",
                "Falsch"
              ],
              "a": 0,
              "why": "Das ist bei einer frühen Fahrt zu einer weiter entfernten Baustelle möglich, „sofern die Einsatzleitung vorher zugestimmt hat“. Der Bereitschaftsdienst ist also nicht die einzige Ausnahme."
            },
            {
              "q": "Text 1: Wenn man vor der Fahrt einen neuen Kratzer am Fahrzeug bemerkt, …",
              "opts": [
                "bringt man das Fahrzeug selbst in eine Werkstatt.",
                "ruft man die Polizei, auch wenn der Schaden gering ist.",
                "meldet man ihn, auch wenn man nicht dafür verantwortlich ist."
              ],
              "a": 2,
              "why": "Neue Schäden meldet man vor der Abfahrt, und zwar unabhängig von der Ursache: „Dabei spielt es keine Rolle, wer ihn verursacht hat“. Die Polizei (b) ruft man nur bei einem Unfall mit anderen Beteiligten."
            },
            {
              "q": "Text 2: Wer nach einem Arbeitsunfall eine Woche lang ausfällt, muss die Unfallanzeige selbst an die Berufsgenossenschaft schicken.",
              "opts": [
                "Richtig",
                "Falsch"
              ],
              "a": 1,
              "why": "Bei mehr als drei Tagen ist die Anzeige zwar Pflicht, aber: „Diese übernimmt die Personalabteilung“. Die verletzte Person beschreibt nur kurz den Unfall."
            },
            {
              "q": "Text 2: Zu einer Durchgangsärztin oder einem Durchgangsarzt muss man gehen, wenn …",
              "opts": [
                "man sich bei der Arbeit nur am Auge verletzt hat.",
                "man am Tag nach dem Unfall noch arbeitsunfähig ist.",
                "man eine kleine Wunde mit Material aus dem Verbandkasten versorgt hat."
              ],
              "a": 1,
              "why": "Entscheidend ist, dass man „über den Unfalltag hinaus nicht arbeiten“ kann. Bei einer reinen Augenverletzung (a) geht man direkt in eine Augenarztpraxis, und für einen kleinen Schnitt (c) reicht das Meldeblatt."
            }
          ]
        },
        {
          "title": "Lesen Teil 3: Arbeitsbedingungen",
          "skill": "lesen",
          "pts": 3,
          "instr": "Sie lesen in einem Online-Forum Fragen zu Arbeitsbedingungen. Lesen Sie die Fragen 1–4 und die Antworten a–f. Welche Antwort passt zu welcher Frage? Jede Antwort können Sie nur einmal verwenden. Für eine Frage gibt es keine passende Antwort. Wählen Sie dann x.",
          "material": [
            {
              "h": "a) Antwort von Schraubenkönigin",
              "t": "Ob du dafür Geld oder freie Zeit bekommst, richtet sich danach, was bei euch vereinbart ist. Viele Verträge enthalten den Satz, dass mit dem Gehalt schon alles abgegolten sei. So pauschal ist das meistens unwirksam. Es muss klar sein, um wie viele Stunden es geht. Lass den Vertrag prüfen."
            },
            {
              "h": "b) Antwort von Nordlicht77",
              "t": "Ja, der kleine Schlenker ist kein Problem. Wer mit anderen Berufstätigen gemeinsam fährt, ist über die gesetzliche Unfallversicherung geschützt, auch wenn die Strecke dadurch länger wird. Anders sieht es aus, wenn ihr unterwegs noch schnell zum Bäcker oder zum Einkaufen abbiegt. Das gilt als privat."
            },
            {
              "h": "c) Antwort von Moosröschen",
              "t": "Lass dich nicht drängen, du musst gar nichts unterschreiben. Wer einen Betrieb kauft, übernimmt die Leute zu den Bedingungen, die im alten Vertrag stehen. Auch deine bisherigen Jahre zählen weiter. Nur wegen des Verkaufs darf dir übrigens niemand kündigen. Hol dir am besten Rat beim Betriebsrat oder bei der Gewerkschaft."
            },
            {
              "h": "d) Antwort von Kaktusblüte",
              "t": "Nicht jeder Kurs zählt: Er muss nach den Regeln deines Bundeslandes anerkannt sein. Es geht aber viel mehr, als die meisten denken, zum Beispiel Sprachen, Computer oder Politik. Frag direkt beim Anbieter nach. Die Gebühr zahlst du normalerweise selbst, dein Lohn läuft in diesen Tagen weiter."
            },
            {
              "h": "e) Antwort von Tintenklecks",
              "t": "Du musst selbst aktiv werden: Verlange ausdrücklich, dass auch deine Leistung und dein Verhalten beurteilt werden. Sonst stehen am Ende vielleicht nur deine Aufgaben und die Dauer der Beschäftigung darin. Eine Liste deiner Projekte hilft der Personalabteilung beim Schreiben. Ich habe meine damals gleich mitgeschickt."
            },
            {
              "h": "f) Antwort von Balkongärtner",
              "t": "Keine Sorge, was du vor dem Wechsel angesammelt hast, darf man dir deswegen nicht kürzen. Für die Zeit danach zählt, an wie vielen Tagen in der Woche du arbeitest, und nicht, wie viele Stunden es sind. Es werden also weniger Tage, aber du brauchst für eine freie Woche auch weniger."
            }
          ],
          "opts": [
            "a) Antwort von Schraubenkönigin",
            "b) Antwort von Nordlicht77",
            "c) Antwort von Moosröschen",
            "d) Antwort von Kaktusblüte",
            "e) Antwort von Tintenklecks",
            "f) Antwort von Balkongärtner",
            "x) keine passende Antwort"
          ],
          "items": [
            {
              "q": "Zeynep: Ich arbeite seit neun Jahren in einer kleinen Tischlerei. Im März übernimmt uns eine große Firma aus Bremen. Gestern hat mir deren Personalchefin einen neuen Vertrag gegeben, mit weniger Weihnachtsgeld und einer neuen Probezeit. Ich soll ihn bis Freitag zurückschicken. Bin ich meine Stelle los, wenn ich das nicht mache?",
              "a": 2,
              "why": "Moosröschen beantwortet genau das: „Wer einen Betrieb kauft, übernimmt die Leute zu den Bedingungen, die im alten Vertrag stehen“. Antwort a erwähnt auch den Vertrag, aber dort geht es um die Bezahlung zusätzlicher Stunden."
            },
            {
              "q": "Silvio: Bis jetzt bin ich von Montag bis Freitag im Betrieb, ab Mai nur noch von Dienstag bis Donnerstag. Im Frühjahr war so viel los, dass ich noch gar nicht wegfahren konnte. Meine Chefin meint nun, meine freien Tage aus den ersten vier Monaten würden im Mai neu berechnet und dabei weniger. Stimmt das?",
              "a": 5,
              "why": "Balkongärtner widerspricht der Chefin: „was du vor dem Wechsel angesammelt hast, darf man dir deswegen nicht kürzen“. Auch Antwort d handelt von freien Tagen, aber nur von solchen für einen Kurs."
            },
            {
              "q": "Linh: Im Juni möchte ich fünf Tage lang einen Spanischkurs machen. Er ist in unserem Bundesland als Bildungsurlaub anerkannt, das habe ich geprüft, und den Antrag habe ich schon im Januar abgegeben. Jetzt sagt mein Chef Nein, weil im Sommer zu viele Aufträge da sind. Kann er mir das deshalb einfach verbieten?",
              "a": 6,
              "why": "Linh will wissen, ob der Chef wegen vieler Aufträge ablehnen darf; dazu schreibt niemand etwas. Antwort d hat dasselbe Thema, erklärt aber nur, welche Kurse möglich sind und wer sie bezahlt: „Die Gebühr zahlst du normalerweise selbst“. Dass ihr Kurs anerkannt ist, weiß Linh schon."
            },
            {
              "q": "Samuel: Seit Kurzem nehme ich morgens eine Kollegin im Auto mit. Sie wohnt nicht direkt an meiner Strecke, ich fahre für sie ungefähr vier Kilometer mehr. Letzte Woche sind wir bei Glatteis fast in den Graben gerutscht. Wenn dort wirklich etwas passiert, gilt das dann überhaupt noch als Arbeitsweg?",
              "a": 1,
              "why": "Nordlicht77 bestätigt den Schutz bei gemeinsamen Fahrten, „auch wenn die Strecke dadurch länger wird“. Kein anderer Beitrag handelt von Unfällen oder vom Weg zur Arbeit."
            }
          ]
        },
        {
          "title": "Lesen Teil 4: Aufgaben und Aufgabenverteilung",
          "skill": "lesen",
          "pts": 3,
          "instr": "Lesen Sie das Protokoll einer Besprechung. Welche Ergänzung (a, b oder c) passt am besten zu den Satzanfängen 1–5?",
          "material": [
            {
              "h": "Haustechnik Ostermoor GmbH – Protokoll der Besprechung der Abteilungsleitungen",
              "t": "Datum: Donnerstag, 4. Februar 2027, 8:30–10:00 Uhr\nLeitung: Katja Rensing (KR), Geschäftsführerin\nTeilnehmende: Bülent Aksoy (BA), Leitung Kundendienst; Inga Hofstetter (IH), Leitung Büro; Tomislav Jurić (TJ), Leitung Lager; Mareike Friese (MF), Leitung Personal; Dorothea Wank (DW), Betriebsratsvorsitzende\nProtokoll: Inga Hofstetter\n\nTOP 1: Stand beim neuen Terminsystem\nBA berichtet, dass vier Beschäftigte des Kundendienstes seit dem 11. Januar mit dem neuen System arbeiten. Rund ein Drittel der Kundschaft buche die Termine bereits selbst im Internet. Das Programm laufe stabil. Allerdings plane es für jede Wartung 45 Minuten ein, obwohl ältere Heizungen deutlich mehr Zeit brauchten. IH erklärt, das liege nicht am Programm: In vielen Kundenakten fehle das Baujahr der Anlage. Beschluss: Das Büro ergänzt die Angaben bis Ende März. Das System startet daher erst am 1. April im ganzen Betrieb und nicht wie geplant am 1. März.\n\nTOP 2: Kundschaft ohne Internet\nIH weist darauf hin, dass vor allem ältere Menschen lieber telefonieren. BA schlägt vor, dass seine Leute diese Personen abends zurückrufen. KR lehnt das ab, weil der Kundendienst schon jetzt ausgelastet sei. Das Büro nimmt solche Anrufe weiterhin entgegen und trägt den Termin sofort in das System ein. So wird nichts doppelt vergeben. Alle, die eine Handynummer hinterlegt haben, erhalten am Vortag eine Erinnerung. MF sagt zu, dass die Aushilfe vom Empfang das Büro im April und Mai unterstützt.\n\nTOP 3: Material in den Fahrzeugen\nTJ beklagt, dass immer öfter Ersatzteile in den Fahrzeugen fehlen. Bisher können Termine noch bis Mitternacht für den nächsten Tag gebucht werden. Das Lager erfahre dann zu spät, was gebraucht werde. Mehr Teile auf Vorrat zu kaufen, hält KR für zu teuer. TJ schlägt stattdessen vor, die Buchung für den Folgetag um 12 Uhr zu schließen. Alle sind einverstanden. Ausgenommen sind Notfälle wie ein Rohrbruch; sie werden wie bisher telefonisch angenommen.\n\nTOP 4: Umgang mit Standortdaten\nDas System speichert, wo sich die Fahrzeuge befinden und wie lange ein Auftrag dauert. DW berichtet, dass viele im Kundendienst Angst vor Kontrolle hätten. KR versichert, die Daten dienten nur der Planung der Strecken. DW hat nichts gegen die Ortung an sich, verlangt aber eine schriftliche Vereinbarung, bevor alle mit dem System arbeiten. Darin müsse stehen, wer die Daten sehen dürfe und wann sie gelöscht würden. MF und DW legen bis zum 26. Februar einen Entwurf vor.\n\nTOP 5: Einweisung der Beschäftigten\nDer Hersteller bietet eine Schulung für 1.800 Euro an. IH findet das Angebot gut, weil im Büro niemand Zeit dafür habe. BA hält es für überflüssig: Die vier Leute, die seit Januar mit dem Programm arbeiten, kennten die Probleme im Alltag besser als jeder Fremde. Außerdem wüssten sie, welche Fragen am Anfang auftauchen. KR schließt sich dieser Meinung an. Die Einweisung findet in kleinen Gruppen statt und dauert jeweils 90 Minuten. MF verschickt die Einladungen bis zum 12. März.\n\nTOP 6: Verschiedenes\nAb Montag, dem 15. März, werden auf dem Hof Ladesäulen gebaut. Der Parkplatz ist in dieser Woche gesperrt. Die Dienstfahrzeuge stehen so lange vor dem Lager, für die privaten Autos fragt TJ bei der Nachbarfirma nach Stellplätzen.\nDie nächste Besprechung findet am 4. März um 8:30 Uhr statt."
            }
          ],
          "items": [
            {
              "q": "Der Start des Terminsystems im ganzen Betrieb wird verschoben, weil …",
              "opts": [
                "das Programm im Test häufig ausgefallen ist.",
                "Informationen über die Anlagen der Kundschaft fehlen.",
                "zu wenige Kunden ihre Termine online buchen."
              ],
              "a": 1,
              "why": "TOP 1: „In vielen Kundenakten fehle das Baujahr der Anlage“, und das Büro muss diese Angaben erst ergänzen. Ein technischer Fehler (a) ist es nicht, denn das Programm „laufe stabil“."
            },
            {
              "q": "Kundinnen und Kunden, die nicht online buchen möchten, …",
              "opts": [
                "machen ihren Termin weiter mit dem Büro aus.",
                "werden abends vom Kundendienst zurückgerufen.",
                "können nur noch im April und Mai anrufen."
              ],
              "a": 0,
              "why": "TOP 2: „Das Büro nimmt solche Anrufe weiterhin entgegen“. Den abendlichen Rückruf (b) hat Herr Aksoy zwar vorgeschlagen, Frau Rensing hat ihn aber abgelehnt."
            },
            {
              "q": "Damit die richtigen Ersatzteile in den Fahrzeugen sind, …",
              "opts": [
                "kauft das Lager mehr Teile auf Vorrat.",
                "werden Notfälle nicht mehr am selben Tag angenommen.",
                "müssen Termine für den nächsten Tag früher gebucht werden."
              ],
              "a": 2,
              "why": "TOP 3: Das Lager erfährt bisher zu spät, was gebraucht wird; deshalb soll man „die Buchung für den Folgetag um 12 Uhr“ schließen. Einen größeren Vorrat (a) findet Frau Rensing zu teuer."
            },
            {
              "q": "Frau Wank fordert, dass …",
              "opts": [
                "die Fahrzeuge nicht mehr geortet werden.",
                "die Nutzung der Daten vor dem 1. April schriftlich geregelt wird.",
                "nur der Betriebsrat die gespeicherten Daten sehen darf."
              ],
              "a": 1,
              "why": "TOP 4: Sie „verlangt aber eine schriftliche Vereinbarung, bevor alle mit dem System arbeiten“. Gegen die Ortung an sich (a) hat sie nichts."
            },
            {
              "q": "Die Einweisung in das neue System übernehmen …",
              "opts": [
                "Fachleute des Herstellers.",
                "Mitarbeitende aus dem Büro.",
                "Beschäftigte aus dem Kundendienst."
              ],
              "a": 2,
              "why": "TOP 5: Herr Aksoy schlägt die Leute vor, „die seit Januar mit dem Programm arbeiten“, und Frau Rensing ist derselben Meinung. Laut TOP 1 sind das Beschäftigte des Kundendienstes. Das Angebot des Herstellers (a) wird nicht angenommen."
            }
          ]
        },
      ],
    },

    // ───────────────────────── LESEN UND SCHREIBEN ─────────────────────────
    {
      id: "lesen-schreiben",
      title: "Lesen und Schreiben",
      minutes: 20,
      note: "Erst die beiden Texte lesen und die Aufgaben 1–2 lösen, dann die Antwort-E-Mail schreiben. Plane ca. 5 Minuten zum Lesen und 15 Minuten zum Schreiben ein.",
      parts: [
        {
          title: "Lesen und Schreiben Teil 1: Kundenbeschwerde verstehen",
          skill: "lesen",
          pts: 3,
          instr:
            "Sie arbeiten im Kundenservice der Firma Tafelwerk Catering in Münster. Lesen Sie die E-Mail einer Kundin und die Nachricht Ihrer Chefin. Welche Lösung (a, b oder c) ist richtig?",
          material: [
            {
              h: "E-Mail der Kundin",
              t: "Von: Martina Hoffmann, Ruhrtal Energie GmbH\nAn: Tafelwerk Catering, Kundenservice\nBetreff: Catering für unsere Jubiläumsfeier am 9. Oktober – Beschwerde\n\nSehr geehrte Damen und Herren,\n\nam 9. Oktober haben Sie das Buffet für unser 25-jähriges Firmenjubiläum mit 80 Gästen geliefert (Auftragsnummer 2026-1187). Leider war ich mit Ihrer Leistung sehr unzufrieden.\n\nVereinbart war die Lieferung um 11:30 Uhr, damit nach der Rede unseres Geschäftsführers um 12 Uhr gegessen werden kann. Ihr Fahrer kam jedoch erst um 12:40 Uhr – ohne vorher anzurufen. Unsere Gäste mussten fast eine Stunde warten, einige mussten sogar zu Terminen zurück, ohne etwas gegessen zu haben. Außerdem hatten wir ausdrücklich 20 vegetarische Portionen bestellt. Geliefert wurden nur ein kleiner Salat und eine Gemüsesuppe, die nach kurzer Zeit leer war. Das Essen selbst war geschmacklich in Ordnung, das möchte ich ausdrücklich sagen.\n\nFür eine Feier dieser Art ist das äußerst ärgerlich. Ich erwarte eine Erklärung und einen Vorschlag, wie Sie diesen Fehler wiedergutmachen. Die Rechnung werde ich erst bezahlen, wenn ich von Ihnen gehört habe.\n\nMit freundlichen Grüßen\nMartina Hoffmann\nAssistenz der Geschäftsführung",
            },
            {
              h: "Interne Nachricht Ihrer Chefin",
              t: "Von: Sabine Engel (Inhaberin)\nAn: Kundenservice\n\nHallo,\nbitte antworten Sie Frau Hoffmann heute noch in meinem Namen. Ruhrtal Energie ist ein wichtiger Kunde – wir machen im Dezember auch ihre Weihnachtsfeier!\n– Bitte für beide Probleme entschuldigen.\n– Verspätung erklären: Unser Lieferwagen hatte auf der A 40 eine Panne, der Ersatzwagen musste erst aus dem Betrieb kommen. Dass der Fahrer nicht angerufen hat, war nicht in Ordnung – wir haben mit ihm gesprochen. (Bitte nichts über Konsequenzen für den Fahrer schreiben!)\n– Vegetarische Portionen: Fehler bei uns in der Küche, die Bestellung wurde falsch übertragen. Ab sofort kontrolliert die Küchenleitung jede Bestellung vor der Auslieferung noch einmal.\n– Angebot: 25 % Nachlass auf die Rechnung. Neue Rechnung kommt nächste Woche, die alte bitte NICHT bezahlen.\n– Bei der Weihnachtsfeier bekommen sie das Dessertbuffet kostenlos.\n– Zum Schluss: Ich rufe sie gern persönlich an, wenn sie möchte – meine Durchwahl: 0171 39200 12.\nDanke!\nS. Engel",
            },
          ],
          items: [
            {
              q: "Worüber beschwert sich Frau Hoffmann?",
              opts: [
                "über die späte Lieferung und fehlende vegetarische Gerichte",
                "über die Qualität des Essens und die hohe Rechnung",
                "über das unfreundliche Verhalten des Fahrers",
              ],
              a: 0,
              why: "Sie kritisiert die Lieferung um 12:40 statt 11:30 Uhr und dass statt 20 vegetarischer Portionen nur Salat und Suppe kamen; das Essen war „geschmacklich in Ordnung“.",
            },
            {
              q: "Was soll die Mitarbeiterin laut Frau Engel tun?",
              opts: [
                "Frau Hoffmann bitten, die alte Rechnung sofort zu bezahlen",
                "mitteilen, dass der Fahrer Konsequenzen tragen muss",
                "einen Nachlass und ein kostenloses Dessertbuffet anbieten",
              ],
              a: 2,
              why: "„Angebot: 25 % Nachlass“ und „das Dessertbuffet kostenlos“. Die alte Rechnung soll sie NICHT bezahlen, über den Fahrer soll nichts geschrieben werden.",
            },
          ],
        },
        {
          kind: "write",
          title: "Lesen und Schreiben Teil 2: Antwort an die Kundin",
          skill: "schreiben",
          pts: 16,
          instr:
            "Schreiben Sie im Auftrag von Frau Engel eine Antwort-E-Mail an Frau Hoffmann. Setzen Sie alle Anweisungen Ihrer Chefin um. Richtwert: ca. 100 Wörter (der offizielle Modelltest gibt keine Wortzahl vor). Achten Sie auf Anrede, Gruß und einen höflichen, professionellen Ton.",
          options: [
            {
              h: "Antwort an Frau Hoffmann",
              situation:
                "Sie arbeiten im Kundenservice von Tafelwerk Catering. Frau Hoffmann (Ruhrtal Energie GmbH) hat sich über das Buffet zum Firmenjubiläum beschwert. Ihre Chefin, Frau Engel, hat Ihnen Anweisungen gegeben.",
              task: "Beantworten Sie die Beschwerde von Frau Hoffmann im Namen von Frau Engel. Gehen Sie auf alle Punkte der internen Nachricht ein.",
              points: [
                "Dank für die Rückmeldung und Entschuldigung für beide Probleme",
                "Erklärung der Verspätung (Panne, fehlender Anruf)",
                "Erklärung zu den vegetarischen Portionen und neue Kontrolle",
                "Angebot: 25 % Nachlass, neue Rechnung, alte nicht bezahlen",
                "kostenloses Dessertbuffet bei der Weihnachtsfeier",
                "Angebot eines persönlichen Anrufs von Frau Engel mit Durchwahl",
              ],
              muster:
                "Betreff: Ihre Beschwerde zum Jubiläumsbuffet am 9. Oktober (Auftrag 2026-1187)\n\nSehr geehrte Frau Hoffmann,\n\nvielen Dank für Ihre offene Rückmeldung. Im Namen von Frau Engel möchte ich mich bei Ihnen und Ihren Gästen ausdrücklich für die verspätete Lieferung und die fehlenden vegetarischen Portionen entschuldigen.\n\nUnser Lieferwagen hatte auf der A 40 leider eine Panne, und der Ersatzwagen musste erst aus unserem Betrieb kommen. Dass unser Fahrer Sie nicht angerufen hat, hätte nicht passieren dürfen; wir haben bereits mit ihm darüber gesprochen. Die vegetarischen Gerichte fehlten, weil Ihre Bestellung in unserer Küche falsch übertragen wurde. Ab sofort prüft unsere Küchenleitung jede Bestellung vor der Auslieferung noch einmal.\n\nAls Entschuldigung erhalten Sie 25 % Nachlass auf die Rechnung. Die neue Rechnung senden wir Ihnen nächste Woche zu – die bisherige bezahlen Sie bitte nicht. Außerdem ist das Dessertbuffet bei Ihrer Weihnachtsfeier für Sie kostenlos.\n\nFrau Engel ruft Sie auch gern persönlich an. Sie erreichen sie direkt unter 0171 39200 12.\n\nMit freundlichen Grüßen\ni. A. [Ihr Name]\nTafelwerk Catering, Münster",
            },
          ],
          minWords: 100,
          check: [
            "Betreff, formelle Anrede („Sehr geehrte Frau Hoffmann“) und passender Gruß (mit „i. A.“)",
            "Dank und Entschuldigung für BEIDE Probleme",
            "Verspätung erklärt (Panne, Ersatzwagen) und fehlenden Anruf bedauert – ohne Konsequenzen für den Fahrer",
            "Fehler in der Küche erklärt und neue Kontrolle genannt",
            "Nachlass 25 %, neue Rechnung, alte nicht bezahlen",
            "kostenloses Dessertbuffet bei der Weihnachtsfeier",
            "Angebot des persönlichen Anrufs mit Durchwahl",
            "durchgehend Sie-Form, verbundene Sätze statt Stichpunkte",
          ],
        },
      ],
    },

    // ───────────────────────────── HÖREN ─────────────────────────────
    {
      id: "hoeren",
      title: "Hören",
      minutes: 20,
      note: "Lies vor jedem Hörtext die Aufgaben. Du hörst alle Teile nur einmal.",
      parts: [
        {
          title: "Hören Teil 1: Arbeitsabläufe, Probleme, Vorschläge",
          skill: "hoeren",
          pts: 3,
          instr:
            "Sie hören drei kurze Gespräche unter Kolleginnen und Kollegen. Zu jedem Gespräch gibt es eine Aussage (richtig oder falsch) und eine Aufgabe (a, b oder c). Sie hören jedes Gespräch einmal.",
          audio: [
            {
              h: "Gespräch 1 – im Lager",
              lines: [
                {
                  s: "m",
                  t: "Du, Aylin, hast du mal ’ne Sekunde? Mein Scanner spinnt schon wieder. Da steht nur: Verbindung fehlgeschlagen.",
                },
                {
                  s: "f",
                  t: "Ach nee, nicht schon wieder. Hast du ihn mal neu gestartet?",
                },
                {
                  s: "m",
                  t: "Ja, zweimal sogar. Nichts. Und die Sendung für Hagedorn muss um zwei raus. Das sind noch fünfzehn Paletten.",
                },
                {
                  s: "f",
                  t: "Hm. Also, die IT hat doch drüben in Halle zwei ein paar Ersatzgeräte. Aber jetzt ist Mittagspause, da ist keiner. Die sind erst um halb eins wieder da.",
                },
                { s: "m", t: "Halb eins? Mann, das wird knapp." },
                {
                  s: "f",
                  t: "Weißt du was? Nimm so lange meinen. Ich mach bis halb eins eh Inventur in Regal C, das geht auch mit der Liste. Da brauch ich keinen Scanner.",
                },
                {
                  s: "m",
                  t: "Echt jetzt? Das wär super. Dann hol ich mir um halb eins ein Ersatzgerät und bring dir deinen zurück.",
                },
                {
                  s: "f",
                  t: "Genau. Ach, und schreib bitte ’ne Störungsmeldung ins Ticketsystem, ja? Sonst passiert wieder nichts. Das ist jetzt schon das dritte Mal diesen Monat.",
                },
                {
                  s: "m",
                  t: "Mach ich. Sobald die Hagedorn-Sachen draußen sind.",
                },
              ],
            },
            {
              h: "Gespräch 2 – im Büro",
              lines: [
                {
                  s: "f",
                  t: "Ah, Herr Schulte, gut, dass ich Sie treffe. Sagen Sie mal, haben Sie für morgen um zehn den großen Besprechungsraum gebucht?",
                },
                {
                  s: "m",
                  t: "Ja, für den Workshop mit den neuen Azubis. Wieso?",
                },
                {
                  s: "f",
                  t: "Weil der Vertrieb ihn auch gebucht hat. Der steht im Kalender zweimal drin. Irgendwie hat das System das nicht gemerkt.",
                },
                {
                  s: "m",
                  t: "Na super. Und jetzt? Die Azubis haben die Einladung ja schon. Wie viele sind denn beim Vertrieb?",
                },
                {
                  s: "f",
                  t: "Die sind zu zwölft, mit Kunden aus Österreich. Und bei Ihnen?",
                },
                { s: "m", t: "Wir sind acht. Also, mit mir neun." },
                {
                  s: "f",
                  t: "Mhm. Also, mein Vorschlag wäre: Sie gehen in den Schulungsraum im dritten Stock. Da passen fünfzehn Leute rein, und ein Beamer ist auch da.",
                },
                {
                  s: "m",
                  t: "Der Schulungsraum? Moment mal, ist der nicht dienstags immer für den Englischkurs reserviert?",
                },
                {
                  s: "f",
                  t: "Normalerweise schon. Aber der Kurs fällt diese Woche aus, die Trainerin ist krank. Hab ich schon nachgeschaut.",
                },
                {
                  s: "m",
                  t: "Ach so. Okay, dann machen wir das so. Ich schick den Azubis gleich ’ne Mail mit dem neuen Raum.",
                },
                {
                  s: "f",
                  t: "Gut. Und ich sag der IT Bescheid wegen der doppelten Buchung. Das darf ja eigentlich nicht passieren.",
                },
              ],
            },
            {
              h: "Gespräch 3 – in der Restaurantküche",
              lines: [
                {
                  s: "m",
                  t: "Nadja, guck mal. Der Fischlieferant war grad da. Statt zwölf Kilo Lachs haben die nur sechs gebracht.",
                },
                {
                  s: "f",
                  t: "Was? Wir haben heute Mittag Lachs auf der Tageskarte! Und abends kommt die Gesellschaft mit dreißig Leuten.",
                },
                {
                  s: "m",
                  t: "Ja, eben. Ich hab schon angerufen. Die können den Rest erst morgen früh bringen.",
                },
                {
                  s: "f",
                  t: "Okay. Okay … lass uns kurz überlegen. Die Gesellschaft heute Abend hat das Menü fest bestellt, mit Lachs. Da können wir nichts ändern.",
                },
                {
                  s: "m",
                  t: "Das heißt, die sechs Kilo nehmen wir für heute Abend?",
                },
                {
                  s: "f",
                  t: "Genau. Und mittags ändern wir das Tagesgericht. Wir haben doch noch Hähnchenbrust, oder?",
                },
                {
                  s: "m",
                  t: "Ja, genug. Also … Hähnchen mit Kräutersoße statt Lachs?",
                },
                {
                  s: "f",
                  t: "Ja, machen wir. Schreib’s bitte gleich draußen an die Tafel und sag dem Service Bescheid. Und ich ruf den Lieferanten noch mal an. Wir wollen ’ne Gutschrift für die fehlende Ware.",
                },
              ],
            },
          ],
          plays: 1,
          items: [
            {
              au: 0,
              q: "Der Mann hat seinen Scanner noch nicht neu gestartet.",
              opts: ["Richtig", "Falsch"],
              a: 1,
              why: "„Hast du ihn mal neu gestartet?“ – „Ja, zweimal sogar.“",
            },
            {
              au: 0,
              q: "Was schlägt die Frau vor?",
              opts: [
                "Er soll die Paletten mit einer Liste erfassen.",
                "Er soll sofort ein Ersatzgerät in Halle 2 holen.",
                "Er soll ihren Scanner benutzen, bis die IT wieder da ist.",
              ],
              a: 2,
              why: "„Nimm so lange meinen.“ Die Liste benutzt SIE für die Inventur; in Halle 2 ist bis halb eins niemand.",
            },
            {
              au: 1,
              q: "Der Vertrieb trifft sich morgen mit Kunden.",
              opts: ["Richtig", "Falsch"],
              a: 0,
              why: "„Die sind zu zwölft, mit Kunden aus Österreich.“",
            },
            {
              au: 1,
              q: "Warum ist der Schulungsraum morgen frei?",
              opts: [
                "Weil die IT ihn für den Workshop reserviert hat.",
                "Weil der Vertrieb lieber im großen Raum bleibt.",
                "Weil die Trainerin des Englischkurses krank ist.",
              ],
              a: 2,
              why: "„Der Kurs fällt diese Woche aus, die Trainerin ist krank.“",
            },
            {
              au: 2,
              q: "Der Lieferant bringt den restlichen Lachs noch heute.",
              opts: ["Richtig", "Falsch"],
              a: 1,
              why: "„Die können den Rest erst morgen früh bringen.“",
            },
            {
              au: 2,
              q: "Was beschließen die beiden?",
              opts: [
                "Mittags gibt es Hähnchen statt Lachs.",
                "Die Gesellschaft bekommt ein anderes Menü.",
                "Der Lachs wird für das Mittagessen verwendet.",
              ],
              a: 0,
              why: "„Mittags ändern wir das Tagesgericht“ – Hähnchen mit Kräutersoße; der Lachs bleibt für die Gesellschaft am Abend.",
            },
          ],
        },
        {
          title: "Hören Teil 2: Argumente",
          skill: "hoeren",
          pts: 3,
          plays: 1,
          instr: "Sie hören vier kurze Gespräche. Welcher Satz (a–f) passt zu welchem Gespräch? Zwei Sätze passen nicht. Sie haben jetzt eine Minute Zeit, die Sätze a–f zu lesen. Sie hören jedes Gespräch einmal.",
          audio: [
            {
              h: "Gespräch 1 – im ambulanten Pflegedienst",
              lines: [
                {
                  s: "m",
                  t: "Jelena, kurze Frage: Du trägst die Werte immer gleich beim Patienten ins Tablet ein, oder? Ich mach das lieber abends im Büro. In Ruhe, alles auf einmal."
                },
                {
                  s: "f",
                  t: "Ja, ich mach das direkt vor Ort. Weißt du, früher hab ich das genauso gemacht wie du. Und dann sitzt man abends da und überlegt: War der Blutdruck bei Frau Stein jetzt hundertvierzig oder hundertsechzig? Hat Herr Yıldırım seine Tabletten genommen oder nicht?"
                },
                {
                  s: "m",
                  t: "Na ja, so schlimm ist es bei mir nicht. Ich hab ein ziemlich gutes Gedächtnis."
                },
                {
                  s: "f",
                  t: "Das dachte ich auch. Aber nach acht, neun Besuchen verschwimmt alles. Und wenn dann was Falsches drinsteht, arbeitet die Spätschicht mit falschen Zahlen. Das kostet zwei Minuten pro Besuch, mehr nicht."
                },
                {
                  s: "m",
                  t: "Hm. Und abends spar ich mir dann die ganze Schreiberei … Okay, ich probier’s mal."
                }
              ]
            },
            {
              h: "Gespräch 2 – im Hotel",
              lines: [
                {
                  s: "m2",
                  t: "Frau Lindqvist, wir haben schon wieder drei Beschwerden wegen des Frühstücks. Zwischen acht und neun ist kein Tisch frei, die Gäste stehen mit ihren Tellern herum. Einer wollte sogar sein Geld fürs Frühstück zurück."
                },
                {
                  s: "f",
                  t: "Ich weiß. Aber jedes Mal Geld zurückgeben, das kann ja keine Lösung sein."
                },
                {
                  s: "m2",
                  t: "Ich dachte, wir nehmen für die Stoßzeit eine Aushilfe dazu, die schneller abräumt."
                },
                {
                  s: "f",
                  t: "Das hilft nur wenig, glaube ich. Das Problem sind nicht die Tische, sondern dass alle gleichzeitig kommen. Um sieben ist der Raum halb leer, um halb zehn auch. Wenn Sie den Gästen beim Einchecken sagen, wann es ruhig ist, und wir einen kleinen Hinweis aufs Zimmer legen, dann verteilt sich das von allein. Und es kostet uns fast nichts."
                },
                {
                  s: "m2",
                  t: "Gut. Versuchen wir es zwei Wochen lang so."
                }
              ]
            },
            {
              h: "Gespräch 3 – in der Autowerkstatt",
              lines: [
                {
                  s: "f2",
                  t: "Herr Kaminski, der Kunde mit dem blauen Kombi ist da. Soll ich Sie holen, oder …?"
                },
                {
                  s: "m",
                  t: "Nein, nein, das machst du heute selbst. Du hast die Bremsen gewechselt, du weißt am besten, was gemacht wurde."
                },
                {
                  s: "f2",
                  t: "Ich? Aber ich bin doch erst im zweiten Lehrjahr. Was ist, wenn er was fragt, das ich nicht weiß?"
                },
                {
                  s: "m",
                  t: "Dann sagst du ehrlich: Moment, da frag ich kurz nach. Das ist völlig in Ordnung. Schau mal, schrauben lernst du hier jeden Tag. Aber einem Kunden erklären, warum eine Reparatur so viel kostet – das lernt man nur, wenn man es selbst macht. Und je früher, desto besser."
                },
                {
                  s: "f2",
                  t: "Okay … dann geh ich mal."
                }
              ]
            },
            {
              h: "Gespräch 4 – im Büro",
              lines: [
                {
                  s: "m",
                  t: "Frau Haddad, kommen Sie nachher auch zur Besprechung um zehn?"
                },
                {
                  s: "f",
                  t: "Worum geht’s denn?"
                },
                {
                  s: "m",
                  t: "Ehrlich gesagt, weiß ich das auch nicht genau. Irgendwas mit dem neuen Kundenportal, glaube ich."
                },
                {
                  s: "f",
                  t: "Sehen Sie, genau das ist das Problem. Wir sitzen dann eine Stunde da, die Hälfte muss sich erst mal einlesen, und am Ende wird nichts entschieden. Ich hab der Teamleitung schon gesagt: Wer eine Besprechung macht, schickt einen Tag vorher die Themen rum. Dann kann sich jeder vorbereiten. Und man sieht auch, ob man überhaupt dabei sein muss."
                },
                {
                  s: "m",
                  t: "Klingt vernünftig. Heute geh ich aber trotzdem hin."
                },
                {
                  s: "f",
                  t: "Ich auch. Aber ich frag gleich am Anfang, was wir heute eigentlich entscheiden wollen."
                }
              ]
            }
          ],
          opts: [
            "a) Auszubildende sollten früh selbst mit Kunden sprechen, weil man das nur durch Übung lernt.",
            "b) Neue Geräte sollte man erst einführen, wenn alle eine Schulung bekommen haben.",
            "c) Man sollte Informationen sofort notieren, weil man später wichtige Details vergisst.",
            "d) Eine Besprechung bringt nur etwas, wenn alle vorher wissen, worum es geht.",
            "e) Statt mehr Personal einzusetzen, sollte man die Kundschaft besser informieren.",
            "f) Unzufriedenen Kunden sollte man einen Teil des Preises erstatten."
          ],
          items: [
            {
              au: 0,
              q: "Gespräch 1: Welcher Satz passt?",
              a: 2,
              why: "Jelena trägt die Werte direkt ein: „nach acht, neun Besuchen verschwimmt alles“. Von einer Schulung (b) spricht niemand."
            },
            {
              au: 1,
              q: "Gespräch 2: Welcher Satz passt?",
              a: 4,
              why: "Frau Lindqvist will keine Aushilfe, sondern den Gästen „beim Einchecken sagen, wann es ruhig ist“. Geld zurückgeben (f) lehnt sie ab."
            },
            {
              au: 2,
              q: "Gespräch 3: Welcher Satz passt?",
              a: 0,
              why: "Herr Kaminski: Kunden etwas erklären „lernt man nur, wenn man es selbst macht. Und je früher, desto besser.“"
            },
            {
              au: 3,
              q: "Gespräch 4: Welcher Satz passt?",
              a: 3,
              why: "Frau Haddad: „Wer eine Besprechung macht, schickt einen Tag vorher die Themen rum.“"
            }
          ]
        },
        {
          title: "Hören Teil 3: Unternehmensinformationen",
          skill: "hoeren",
          pts: 3,
          instr:
            "Sie hören eine Präsentation am ersten Arbeitstag neuer Mitarbeiterinnen und Mitarbeiter. Welche Lösung (a, b oder c) ist richtig? Sie hören die Präsentation einmal.",
          audio: [
            {
              h: "Begrüßung bei Rhein-Ruhr Frischelogistik",
              lines: [
                {
                  s: "f",
                  t: "So, guten Morgen zusammen, und herzlich willkommen bei Rhein-Ruhr Frischelogistik! Mein Name ist Katrin Seidel, ich leite die Personalabteilung. Und ich freu mich wirklich, dass Sie heute alle hier sind. Zwölf neue Kolleginnen und Kollegen auf einmal, das ist ein Rekord für uns!",
                },
                {
                  s: "f",
                  t: "Ich möchte Ihnen in den nächsten Minuten kurz zeigen, wer wir eigentlich sind. Angefangen hat alles neunzehnhundertachtundneunzig. Unser Gründer, Reinhold Mertens, hat damals mit drei Kühl-Lkw Obst und Gemüse vom Großmarkt zu kleinen Lebensmittelgeschäften gefahren. Ein klassischer Familienbetrieb also. Seine Frau hat die Buchhaltung gemacht, und zwar am Küchentisch! Heute sind wir vierhundertzwanzig Beschäftigte, wir haben hundertdreißig Fahrzeuge und beliefern vor allem Supermärkte in ganz Nordrhein-Westfalen mit gekühlter Ware. Standorte haben wir drei: hier in Duisburg die Zentrale, dann Krefeld und Unna. In Unna haben wir zweitausendfünfundzwanzig eine neue Kühlhalle gebaut. Das ist eine der modernsten in der ganzen Region.",
                },
                {
                  s: "f",
                  t: "Und was haben wir vor? Ein großes Thema ist bei uns der Klimaschutz. Ab dem kommenden Frühjahr setzen wir in den Innenstädten von Duisburg und Düsseldorf zwölf Elektro-Lkw ein. Für die langen Strecken bleiben wir aber erst mal beim Diesel. Da ist die Technik, ehrlich gesagt, noch nicht so weit.",
                },
                {
                  s: "f",
                  t: "Jetzt zu dem, was Sie wahrscheinlich am meisten interessiert: Was bieten wir Ihnen? Wir zahlen nach Tarif, es gibt Urlaubsgeld und Weihnachtsgeld. Wer mit Bus und Bahn kommt, bekommt einen Zuschuss von dreißig Euro im Monat zum Deutschlandticket. Fahrrad-Leasing geht auch. Ich werde oft nach Firmenwagen gefragt. Die gibt’s bei uns aber nur für den Außendienst. Und eine eigene Kinderbetreuung … ja, das wünschen sich viele. Da sind wir mit der Stadt im Gespräch, aber versprechen kann ich Ihnen da noch nichts.",
                },
                {
                  s: "f",
                  t: "Und wie geht’s für Sie jetzt weiter? Jede und jeder von Ihnen bekommt für die ersten drei Monate einen Paten oder eine Patin. Also eine erfahrene Kollegin oder einen erfahrenen Kollegen aus Ihrer Abteilung, die Ihnen bei allen Fragen hilft. Sie lernen die Abläufe direkt am Arbeitsplatz kennen, nicht im Kursraum. Einen Pflichtkurs gibt es nur zum Thema Hygiene und Kühlkette, und der dauert einen Tag. So, und gleich machen wir eine kleine Führung durch die Halle. Kommen Sie bitte mit.",
                },
              ],
            },
          ],
          plays: 1,
          items: [
            {
              q: "Was erfährt man über die Geschichte der Firma?",
              opts: [
                "Sie wurde von einer großen Supermarktkette gegründet.",
                "Sie begann als kleiner Familienbetrieb mit drei Lkw.",
                "Sie hatte von Anfang an drei Standorte.",
              ],
              a: 1,
              why: "„Angefangen hat alles neunzehnhundertachtundneunzig … mit drei Kühl-Lkw … Ein klassischer Familienbetrieb also.“",
            },
            {
              q: "Was plant die Firma für das kommende Jahr?",
              opts: [
                "Sie baut eine neue Kühlhalle in Unna.",
                "Sie fährt künftig nur noch mit Elektro-Lkw.",
                "Sie setzt in Innenstädten Elektro-Lkw ein.",
              ],
              a: 2,
              why: "„Ab dem kommenden Frühjahr setzen wir in den Innenstädten … zwölf Elektro-Lkw ein.“ Die Halle in Unna wurde schon 2025 gebaut; lange Strecken bleiben beim Diesel.",
            },
            {
              q: "Welche Leistung bietet die Firma allen Beschäftigten an?",
              opts: [
                "einen Zuschuss zum Deutschlandticket",
                "einen Firmenwagen",
                "eine betriebliche Kinderbetreuung",
              ],
              a: 0,
              why: "„Zuschuss von dreißig Euro im Monat zum Deutschlandticket.“ Firmenwagen nur für den Außendienst, Kinderbetreuung noch nicht sicher.",
            },
            {
              q: "Wie werden die neuen Mitarbeitenden eingearbeitet?",
              opts: [
                "Sie arbeiten die ersten Wochen an allen drei Standorten.",
                "Sie besuchen in den ersten drei Monaten einen Kurs.",
                "Eine erfahrene Kollegin oder ein Kollege begleitet sie.",
              ],
              a: 2,
              why: "„Jede und jeder … bekommt für die ersten drei Monate einen Paten oder eine Patin.“ Der Pflichtkurs dauert nur einen Tag.",
            },
          ],
        },
        {
          title: "Hören Teil 4: Anliegen am Telefon",
          skill: "hoeren",
          pts: 3,
          instr:
            "Sie hören fünf Nachrichten auf dem Anrufbeantworter. Welche Lösung (a, b oder c) ist richtig? Sie hören jede Nachricht einmal.",
          audio: [
            {
              h: "Nachricht 1",
              lines: [
                {
                  s: "f",
                  t: "Ja, guten Tag, hier ist Bettina Kraus von der Linden-Apotheke. Ich ruf an wegen der Wochenlieferung für das Seniorenzentrum Am Stadtpark, und zwar für Ihren Bewohner Herrn Klaus Wendt, Zimmer zweihundertvierzehn, also zwei, eins, vier. Ähm, das Blutdruckmittel, das der Hausarzt verordnet hat, ist im Moment beim Hersteller nicht lieferbar. Wahrscheinlich die nächsten sechs Wochen nicht. Es gibt aber ein gleichwertiges Präparat von einer anderen Firma. Dafür brauchen wir allerdings ein neues Rezept, das alte können wir nicht einfach ändern. Könnten Sie bitte mit Doktor Hartmann Kontakt aufnehmen? Die restlichen Medikamente liefern wir ganz normal am Montag. Gut, vielen Dank, auf Wiederhören.",
                },
              ],
            },
            {
              h: "Nachricht 2",
              lines: [
                {
                  s: "m",
                  t: "Ja, hallo, ist da die Schreinerei Vogt? Ach so, der Anrufbeantworter. Also, hier ist Markus Albers. Äh, Sie wollten bei uns ja am Dienstag, dem siebenundzwanzigsten, die Küche montieren. Also, ich wär am Dienstag zwar zu Hause, das ist nicht das Problem. Aber der Installateur hat sich gemeldet: Er schafft die Wasseranschlüsse erst bis Mittwoch. Und ohne die können Sie die Spüle ja nicht anschließen. Die Küche selbst ist komplett da, die steht bei uns in der Garage. Ginge es vielleicht am Donnerstag oder Freitag? Rufen Sie mich doch bitte zurück, unter null zwei drei vier, fünfundfünfzig, einundsiebzig, null acht. Ich wiederhole: null zwei drei vier, fünf fünf, sieben eins, null acht. Danke, tschüss.",
                },
              ],
            },
            {
              h: "Nachricht 3",
              lines: [
                {
                  s: "f",
                  t: "Hallo, Herr Popescu, hier ist Lisa Hartwig von Personalservice Ruhr. Ich hab gute Nachrichten für Sie! Ab Montag haben Sie einen neuen Einsatz, und zwar bei der Firma Metallbau Krüger in Hagen. Erst mal für drei Monate. Arbeitsbeginn ist um sechs Uhr. Am ersten Tag seien Sie aber bitte schon um Viertel vor sechs am Tor zwei, da holt Sie der Schichtleiter ab, Herr Baumann. Den Einsatzvertrag haben Sie ja letzte Woche schon bei uns unterschrieben, und Ihr Foto für den Werksausweis haben wir auch schon. Denken Sie nur bitte an Ihre Sicherheitsschuhe! Arbeitskleidung bekommen Sie dort, Schuhe aber nicht. Wenn Sie noch Fragen haben, erreichen Sie mich unter null zwei drei drei eins, neunzig, vierundvierzig, zwölf. Also noch mal: null zwei drei drei eins, neun null, vier vier, eins zwei. Viel Erfolg, tschüss!",
                },
              ],
            },
            {
              h: "Nachricht 4",
              lines: [
                {
                  s: "m",
                  t: "Ja, guten Tag, Jens Kowalczyk hier, von der Firma Optima Software in Dortmund. Wir haben bei Ihnen im Hotel für den sechsten November den Tagungsraum Phoenix gebucht, und dazu ein Mittagessen für fünfundzwanzig Personen. Da gibt’s jetzt zwei Änderungen. Erstens haben sich mehr Leute angemeldet, wir sind jetzt zweiunddreißig. Und zweitens verschiebt sich unser Programm am Vormittag ein bisschen. Könnten wir das Mittagessen statt um zwölf erst um halb eins haben? Beim Menü bleibt alles wie besprochen, äh, nur bei den vegetarischen Essen, da sind es jetzt sechs statt vier. Rufen Sie mich bitte kurz zurück, ob der Raum für zweiunddreißig Personen groß genug ist. Meine Nummer ist null zwei drei eins, dreiundsiebzig, zweiundachtzig, fünfzig. Danke schön, auf Wiederhören.",
                },
              ],
            },
            {
              h: "Nachricht 5",
              lines: [
                {
                  s: "f",
                  t: "Guten Tag, hier spricht Monika Strauß aus der Buchhaltung von Papierhaus Lenz in Bielefeld. Ich ruf an wegen unserer Rechnung Nummer vierundvierzig einundsiebzig, vom zweiten Oktober. Sie haben den Betrag, also die tausendzweihundertachtundsechzig Euro, zweimal an uns überwiesen. Einmal am neunten und dann noch mal am vierzehnten Oktober. Das ist aber überhaupt kein Problem! Wir können Ihnen das Geld zurücküberweisen, oder wir verrechnen es mit Ihrer nächsten Bestellung. Bitte schreiben Sie mir kurz eine E-Mail, was Ihnen lieber ist. Die Adresse steht unten auf der Rechnung. Vielen Dank, und noch einen schönen Tag!",
                },
              ],
            },
          ],
          plays: 1,
          items: [
            {
              au: 0,
              q: "Was soll das Seniorenzentrum tun?",
              opts: [
                "sich beim Arzt um ein neues Rezept kümmern",
                "das Medikament direkt beim Hersteller bestellen",
                "die Lieferung am Montag abbestellen",
              ],
              a: 0,
              why: "„Dafür brauchen wir … ein neues Rezept … Könnten Sie bitte mit Doktor Hartmann Kontakt aufnehmen?“",
            },
            {
              au: 1,
              q: "Warum ruft Herr Albers an?",
              opts: [
                "Er ist am Dienstag nicht zu Hause.",
                "Die Wasseranschlüsse sind noch nicht fertig.",
                "Ein Teil der Küche wurde nicht geliefert.",
              ],
              a: 1,
              why: "„Der Installateur … schafft die Wasseranschlüsse erst bis Mittwoch.“ Er wäre zu Hause, und die Küche ist komplett da.",
            },
            {
              au: 2,
              q: "Was muss Herr Popescu mitbringen?",
              opts: [
                "seinen Einsatzvertrag",
                "ein Foto für den Werksausweis",
                "Sicherheitsschuhe",
              ],
              a: 2,
              why: "„Denken Sie nur bitte an Ihre Sicherheitsschuhe.“ Vertrag und Foto hat die Firma schon.",
            },
            {
              au: 3,
              q: "Was ändert sich bei der Buchung?",
              opts: [
                "Die Tagung findet an einem anderen Tag statt.",
                "Es kommen mehr Personen, und das Essen beginnt später.",
                "Alle Teilnehmenden möchten vegetarisch essen.",
              ],
              a: 1,
              why: "„Wir sind jetzt zweiunddreißig“ und Mittagessen „erst um halb eins“. Nur sechs Personen essen vegetarisch.",
            },
            {
              au: 4,
              q: "Was soll die Firma tun?",
              opts: [
                "per E-Mail mitteilen, was mit dem Geld passieren soll",
                "die zweite Überweisung bei der Bank zurückholen",
                "die nächste Bestellung erst später bezahlen",
              ],
              a: 0,
              why: "„Bitte schreiben Sie mir kurz eine E-Mail, was Ihnen lieber ist“ – Rücküberweisung oder Verrechnung.",
            },
          ],
        },
      ],
    },

    // ───────────────────────── HÖREN UND SCHREIBEN ─────────────────────────
    {
      id: "hoeren-schreiben",
      title: "Hören und Schreiben",
      minutes: 5,
      note: "Du hörst einen Anruf einmal. Löse Aufgabe 1 und schreib dann eine Telefonnotiz für deine Kollegin. Mach dir schon beim Hören Notizen.",
      parts: [
        {
          title: "Hören und Schreiben Teil 1: Anruf eines Kunden",
          skill: "hoeren",
          pts: 3,
          instr:
            "Sie arbeiten bei der Haustechnik Brandt GmbH in Bochum. Sie hören eine Nachricht auf der Mailbox. Welche Lösung (a, b oder c) ist richtig? Sie hören die Nachricht einmal.",
          audio: [
            {
              h: "Mailbox – Haustechnik Brandt",
              lines: [
                {
                  s: "m",
                  t: "Ja, guten Tag, hier ist Frank Lindner von der Hausverwaltung Lindner und Partner in Witten. Ich hätte gern Frau Lindemann gesprochen, aber da geht keiner ran, deshalb sprech ich’s Ihnen jetzt auf. Es geht um das Mehrfamilienhaus in der Breite Straße siebzehn, also Breite Straße eins, sieben, in Witten-Annen. Da ist seit heute früh die Heizung komplett ausgefallen. Und warmes Wasser gibt’s auch nicht. Da wohnen sechs Parteien, unter anderem eine ältere Dame über neunzig, die friert jetzt natürlich. Ähm, die Anlage ist bei Ihnen in der Wartung, die letzte Wartung war im Mai, glaub ich. Wir bräuchten also dringend heute noch einen Techniker, am besten bis vier Uhr. Den Schlüssel für den Heizungskeller hat der Hausmeister, Herr Okafor. Der ist ab dreizehn Uhr im Haus. Seine Nummer ist null eins sieben sechs, dreiundzwanzig, fünfundvierzig, einundachtzig, neunzig. Also: null eins sieben sechs, zwei drei, vier fünf, acht eins, neun null. Und rufen Sie mich bitte zurück, wenn Sie wissen, wann jemand kommt. Am besten auf dem Handy: null eins sieben zwei, achtundneunzig, null eins, drei drei sechs. Ich wiederhole: null eins sieben zwei, neun acht, null eins, drei drei sechs. Ach so, und falls es heute wirklich nicht mehr geht, sagen Sie mir bitte gleich Bescheid. Dann besorg ich für die Mieter Heizlüfter. Ja, danke, tschüss!",
                },
              ],
            },
          ],
          plays: 1,
          items: [
            {
              au: 0,
              q: "Was möchte Herr Lindner?",
              opts: [
                "einen Termin für die nächste regelmäßige Wartung",
                "dass heute noch ein Techniker zur Heizung kommt",
                "dass die Firma Heizlüfter für die Mieter liefert",
              ],
              a: 1,
              why: "„Wir bräuchten also dringend heute noch einen Techniker, am besten bis vier Uhr.“ Heizlüfter besorgt er selbst, falls es heute nicht geht.",
            },
          ],
        },
        {
          kind: "write",
          title: "Hören und Schreiben Teil 2: Telefonnotiz",
          skill: "schreiben",
          pts: 6,
          instr:
            "Schreiben Sie für Ihre Kollegin Frau Lindemann (Disposition) eine Telefonnotiz zu diesem Anruf. Notieren Sie alle wichtigen Informationen. Stichpunkte sind erlaubt, die Notiz muss aber für Frau Lindemann ohne Rückfrage verständlich sein. In der Prüfung hören Sie die Nachricht nur einmal (für beide Aufgaben) – hier können Sie sie zur Übung noch einmal abspielen.",
          audio: [
            {
              h: "Mailbox – Haustechnik Brandt (Wiederholung)",
              lines: [
                {
                  s: "m",
                  t: "Ja, guten Tag, hier ist Frank Lindner von der Hausverwaltung Lindner und Partner in Witten. Ich hätte gern Frau Lindemann gesprochen, aber da geht keiner ran, deshalb sprech ich’s Ihnen jetzt auf. Es geht um das Mehrfamilienhaus in der Breite Straße siebzehn, also Breite Straße eins, sieben, in Witten-Annen. Da ist seit heute früh die Heizung komplett ausgefallen. Und warmes Wasser gibt’s auch nicht. Da wohnen sechs Parteien, unter anderem eine ältere Dame über neunzig, die friert jetzt natürlich. Ähm, die Anlage ist bei Ihnen in der Wartung, die letzte Wartung war im Mai, glaub ich. Wir bräuchten also dringend heute noch einen Techniker, am besten bis vier Uhr. Den Schlüssel für den Heizungskeller hat der Hausmeister, Herr Okafor. Der ist ab dreizehn Uhr im Haus. Seine Nummer ist null eins sieben sechs, dreiundzwanzig, fünfundvierzig, einundachtzig, neunzig. Also: null eins sieben sechs, zwei drei, vier fünf, acht eins, neun null. Und rufen Sie mich bitte zurück, wenn Sie wissen, wann jemand kommt. Am besten auf dem Handy: null eins sieben zwei, achtundneunzig, null eins, drei drei sechs. Ich wiederhole: null eins sieben zwei, neun acht, null eins, drei drei sechs. Ach so, und falls es heute wirklich nicht mehr geht, sagen Sie mir bitte gleich Bescheid. Dann besorg ich für die Mieter Heizlüfter. Ja, danke, tschüss!",
                },
              ],
            },
          ],
          plays: 1,
          options: [
            {
              h: "Telefonnotiz für Frau Lindemann",
              situation:
                "Herr Lindner von einer Hausverwaltung hat auf die Mailbox gesprochen. Frau Lindemann ist für die Einsatzplanung zuständig und war nicht erreichbar.",
              task: "Schreiben Sie eine Telefonnotiz mit diesen Angaben: Anrufer, Firma/Kontakt, Anliegen, Details (Adresse, Situation, Schlüssel), was zu tun ist.",
              points: [
                "Anrufer und Firma",
                "Rückrufnummer",
                "Anliegen (was ist passiert?)",
                "Details: Adresse, Hausmeister mit Telefonnummer, Zeitpunkt",
                "Was Frau Lindemann tun soll (inkl. Plan B)",
              ],
              muster:
                "TELEFONNOTIZ\nFür: Frau Lindemann (Disposition)\nVon: [Ihr Name], heute, 10:15 Uhr\n\nAnrufer: Herr Frank Lindner, Hausverwaltung Lindner & Partner, Witten\nRückruf: Handy 0172 / 98 01 336\n\nAnliegen: Im Mehrfamilienhaus Breite Straße 17, Witten-Annen, sind seit heute früh Heizung und Warmwasser komplett ausgefallen. 6 Parteien, u. a. eine Mieterin über 90 Jahre. Anlage ist bei uns in der Wartung (letzte Wartung: Mai).\n\nDetails: Schlüssel für den Heizungskeller hat Hausmeister Herr Okafor, ab 13 Uhr im Haus, Tel. 0176 / 23 45 81 90.\n\nBitte erledigen:\n1. Heute noch einen Techniker schicken, möglichst bis 16 Uhr.\n2. Herrn Lindner zurückrufen und Uhrzeit mitteilen.\n3. Falls heute nicht möglich: ihm sofort Bescheid geben – er besorgt dann Heizlüfter für die Mieter.\n\nDringend!",
            },
          ],
          minWords: 20,
          check: [
            "Name und Firma des Anrufers sowie Rückrufnummer korrekt notiert",
            "Anliegen klar: Heizung und Warmwasser ausgefallen, dringend",
            "Adresse und Kontakt des Hausmeisters (Name, Uhrzeit, Nummer) vollständig",
            "Aufgaben für Frau Lindemann eindeutig: Techniker heute bis 16 Uhr, Rückruf",
            "Plan B erwähnt (sofort Bescheid geben → Heizlüfter)",
            "Notiz ist ohne den Anruf verständlich (keine unklaren Abkürzungen)",
          ],
        },
      ],
    },

    // ───────────────────── SPRACHBAUSTEINE UND SCHREIBEN ─────────────────────
    {
      id: "sprachbausteine",
      title: "Sprachbausteine und Schreiben",
      minutes: 35,
      note: "Löse die Sprachbausteine zügig (ca. 10 Minuten) und nutze die restliche Zeit für den Forumsbeitrag.",
      parts: [
        {
          title: "Sprachbausteine Teil 1",
          skill: "schreiben",
          pts: 0.5,
          instr:
            "Lesen Sie die Mitarbeiterinformation. Welches Wort (a–j) passt in die Lücken 1–6? Jedes Wort können Sie nur einmal verwenden. Vier Wörter bleiben übrig.",
          material: [
            {
              h: "Mitarbeiterinformation – Medizintechnik Sauerland GmbH, Iserlohn",
              t: "Liebe Mitarbeiterinnen und Mitarbeiter,\n\n{1} der Umbauarbeiten im Erdgeschoss bleibt unsere Kantine vom 2. bis 13. November geschlossen. In dieser Zeit erhalten Sie in der Cafeteria im 2. Stock belegte Brötchen, Salate {2} eine warme Suppe.\n\nBitte bestellen Sie Ihr Mittagessen bis 10 Uhr über das Intranet, {3} unser Küchenteam genug Essen vorbereiten kann. {4} Sie eine Lebensmittelunverträglichkeit haben, geben Sie dies bitte bei der Bestellung an.\n\nIhre Essensmarken bleiben gültig; Sie können sie noch {5} Ende Dezember einlösen.\n\nAb dem 16. November begrüßen wir Sie gern in der neuen Kantine. Bei Fragen {6} der Bestellung wenden Sie sich bitte an Frau Yılmaz aus dem Personalbüro (Durchwahl -214).\n\nIhre Geschäftsführung",
            },
          ],
          opts: [
            "a) aufgrund",
            "b) damit",
            "c) obwohl",
            "d) sowie",
            "e) deshalb",
            "f) bis",
            "g) sobald",
            "h) falls",
            "i) bezüglich",
            "j) trotzdem",
          ],
          items: [
            {
              q: "",
              a: 0,
              why: "„Aufgrund der Umbauarbeiten“ – Präposition mit Genitiv, die einen Grund angibt.",
            },
            {
              q: "",
              a: 3,
              why: "„Brötchen, Salate sowie eine warme Suppe“ – „sowie“ = und (Aufzählung).",
            },
            {
              q: "",
              a: 1,
              why: "„…, damit unser Küchenteam genug Essen vorbereiten kann“ – Zweck (Verb am Ende).",
            },
            {
              q: "",
              a: 7,
              why: "„Falls Sie eine Unverträglichkeit haben, …“ – Bedingung. „Obwohl“ (Gegensatz) passt inhaltlich nicht.",
            },
            {
              q: "",
              a: 5,
              why: "„noch bis Ende Dezember einlösen“ – Zeitgrenze.",
            },
            {
              q: "",
              a: 8,
              why: "„Bei Fragen bezüglich der Bestellung“ – „bezüglich“ = zum Thema (mit Genitiv).",
            },
          ],
        },
        {
          title: "Sprachbausteine Teil 2",
          skill: "schreiben",
          pts: 0.5,
          instr:
            "Lesen Sie die E-Mail. Welche Lösung (a, b oder c) passt in die Lücken 1–6?",
          material: [
            {
              h: "E-Mail an eine Geschäftspartnerin",
              t: "Betreff: Produktvorstellung am 4. November\n\nSehr geehrte Frau Albers,\n\nvielen Dank für Ihre E-Mail {1} 12. Oktober. Gern {2} ich Ihnen den Termin für die Vorstellung unserer neuen Pflegebetten am 4. November um 10 Uhr.\n\nLeider ist unser Besprechungsraum an diesem Tag bereits {3}. Wir würden Sie daher gern in Ihrer Einrichtung in Kassel besuchen, {4} das für Sie in Ordnung ist. Für die Präsentation {5} wir einen Beamer und eine Steckdose in der Nähe.\n\nFür Rückfragen stehe ich Ihnen jederzeit gern {6} Verfügung.\n\nMit freundlichen Grüßen\nTobias Reinhardt\nVertrieb, Medizintechnik Sauerland GmbH",
            },
          ],
          items: [
            {
              q: "",
              opts: ["am", "vom", "seit"],
              a: 1,
              why: "„Ihre E-Mail vom 12. Oktober“ – Datum eines Schreibens mit „vom“.",
            },
            {
              q: "",
              opts: ["bestätige", "bescheinige", "bestimme"],
              a: 0,
              why: "„einen Termin bestätigen“ ist die feste Verbindung.",
            },
            {
              q: "",
              opts: ["verlegt", "vergeben", "verbucht"],
              a: 1,
              why: "„Der Raum ist bereits vergeben“ = schon reserviert.",
            },
            {
              q: "",
              opts: ["sodass", "obwohl", "sofern"],
              a: 2,
              why: "„sofern“ = falls, wenn (höfliche Bedingung). „sodass“ (Folge) und „obwohl“ (Gegensatz) passen inhaltlich nicht.",
            },
            {
              q: "",
              opts: ["benötigen", "bedürfen", "verfügen"],
              a: 0,
              why: "„etwas benötigen“ (+ Akk.). „bedürfen“ braucht den Genitiv, „verfügen“ die Präposition „über“.",
            },
            {
              q: "",
              opts: ["in", "zu", "zur"],
              a: 2,
              why: "Feste Wendung: „jemandem zur Verfügung stehen“.",
            },
          ],
        },
        {
          kind: "write",
          title: "Schreiben: Beitrag im Mitarbeiterforum",
          skill: "schreiben",
          pts: 32,
          instr:
            "Im Intranet Ihrer Firma gibt es ein Mitarbeiterforum. Wählen Sie eines der beiden Themen und schreiben Sie einen Beitrag. Äußern Sie Ihre Meinung, begründen Sie sie und nennen Sie Beispiele aus Ihrer Erfahrung. Richtwert: ca. 150 Wörter (der offizielle Modelltest gibt keine Wortzahl vor).",
          options: [
            {
              h: "Thema A: Vier-Tage-Woche",
              situation:
                "Die Geschäftsleitung überlegt, als Test für ein Jahr die Vier-Tage-Woche einzuführen: gleiche Wochenstunden, aber verteilt auf vier längere Arbeitstage. Im Mitarbeiterforum wird darüber diskutiert.",
              task: "Schreiben Sie einen Forumsbeitrag: Was halten Sie von der Vier-Tage-Woche mit längeren Arbeitstagen?",
              points: [
                "Ihre Meinung zur Vier-Tage-Woche",
                "Vorteile und Nachteile",
                "Beispiele aus Ihrem Arbeitsalltag oder Ihrem Umfeld",
                "ein Vorschlag, wie man den Test gestalten könnte",
              ],
              muster:
                "Liebe Kolleginnen und Kollegen,\n\ndie Idee, die Vier-Tage-Woche ein Jahr lang zu testen, finde ich grundsätzlich gut – allerdings nur unter bestimmten Bedingungen.\n\nDer größte Vorteil liegt für mich auf der Hand: Ein zusätzlicher freier Tag bedeutet mehr Zeit für Familie, Erholung und Termine, für die man sonst Urlaub nehmen müsste. Wer wie ich jeden Tag 40 Minuten pendelt, spart außerdem Fahrzeit und Benzin. Ich bin überzeugt, dass ausgeruhte Mitarbeitende motivierter sind und seltener krank werden.\n\nAndererseits darf man die Nachteile nicht unterschätzen. Neuneinhalb Stunden am Tag sind gerade in der Produktion sehr anstrengend, und gegen Ende der Schicht steigt das Unfallrisiko. Eine Kollegin von mir hat zwei kleine Kinder; da die Kita um 16:30 Uhr schließt, könnte sie bei längeren Tagen gar nicht mitmachen.\n\nDeshalb schlage ich vor, dass die Teilnahme freiwillig ist und dass Eltern andere Lösungen wie Gleitzeit bekommen. Außerdem sollte der freie Tag in den Teams wechseln, damit wir auch freitags für unsere Kunden erreichbar sind. Nach sechs Monaten könnten wir alle befragen und dann gemeinsam entscheiden, ob wir weitermachen.\n\nViele Grüße\n[Ihr Name], Versand",
            },
            {
              h: "Thema B: Erreichbarkeit nach Feierabend",
              situation:
                "Seit einigen Monaten haben viele Beschäftigte ein Diensthandy. Die Geschäftsleitung fragt im Mitarbeiterforum, ob es Regeln für die Erreichbarkeit nach Feierabend und am Wochenende geben soll.",
              task: "Schreiben Sie einen Forumsbeitrag: Sollen Beschäftigte nach Feierabend für die Firma erreichbar sein?",
              points: [
                "Ihre Meinung zur Erreichbarkeit nach Feierabend",
                "Gründe dafür und dagegen",
                "Beispiele aus Ihrem Arbeitsalltag",
                "ein Vorschlag für klare Regeln",
              ],
              muster:
                "Hallo zusammen,\n\nich finde es richtig, dass wir über dieses Thema sprechen, denn das Diensthandy hat unseren Arbeitsalltag stark verändert. Meiner Meinung nach sollten wir nach Feierabend grundsätzlich nicht erreichbar sein müssen – mit wenigen, klar geregelten Ausnahmen.\n\nNatürlich verstehe ich, dass es manchmal schnell gehen muss. Wenn zum Beispiel ein Lkw mit Kühlware am Abend nicht entladen werden kann, ist ein kurzer Anruf sinnvoll. Solche Notfälle sind aber selten. In meinem Team bekommen wir dagegen fast jeden Abend E-Mails, die problemlos bis zum nächsten Morgen warten könnten. Viele lesen sie trotzdem, weil sie Angst haben, etwas zu verpassen. Das führt dazu, dass man innerlich nie richtig abschaltet. Eine Kollegin hat mir erzählt, dass sie deshalb schlecht schläft.\n\nIch schlage daher vor, dass wir eine feste Regel einführen: Nach 18 Uhr und am Wochenende werden keine E-Mails erwartet. Für echte Notfälle sollte es eine Rufbereitschaft geben, die im Voraus geplant und zusätzlich bezahlt wird. So weiß jede und jeder, wann sie oder er zuständig ist – und wann nicht.\n\nViele Grüße\n[Ihr Name], Disposition",
            },
          ],
          minWords: 150,
          check: [
            "Einleitung mit klarer eigener Meinung",
            "mindestens zwei Gründe, gut begründet (weil, da, denn, deshalb …)",
            "konkrete Beispiele aus Arbeitsalltag oder Umfeld",
            "Gegenargumente berücksichtigt (einerseits – andererseits, zwar – aber)",
            "konkreter Vorschlag am Ende",
            "passender Ton für ein Mitarbeiterforum (Anrede an Kolleginnen und Kollegen, Gruß)",
            "Absätze und Konnektoren, abwechslungsreicher Wortschatz",
            "ca. 150 Wörter (Richtwert)",
          ],
        },
      ],
    },

    // ───────────────────────────── SPRECHEN ─────────────────────────────
    {
      id: "sprechen",
      title: "Sprechen",
      minutes: 16,
      prepMinutes: 0,
      note: "Paarprüfung ohne Vorbereitungszeit. In Teil 1A und 1B sprichst du allein mit den Prüfenden, in Teil 1C erklärst du einen Aspekt aus dem Beitrag deiner Partnerin oder deines Partners, Teil 2 und 3 sprecht ihr zusammen. Sprich laut – nutze die Muster nach deinem Versuch zum Vergleich.",
      parts: [
        {
          kind: "speak",
          title: "Teil 1A: Über ein Thema sprechen",
          skill: "sprechen",
          pts: 10,
          minutes: 2,
          instr:
            "Wählen Sie eines der beiden Themen und sprechen Sie ca. 2 Minuten darüber. Die Prüfenden unterbrechen Sie nicht.",
          task: "Thema A: Weiterbildung im Beruf\nThema B: Homeoffice\n\nSprechen Sie über:\n– Ihre eigenen Erfahrungen\n– die Situation in Ihrem Beruf / Ihrer Branche (oder in Ihrem Herkunftsland)\n– Vor- und Nachteile\n– Ihre Meinung",
          redemittel: [
            "Ich habe mich für das Thema … entschieden, weil …",
            "In meinem Beruf als … habe ich die Erfahrung gemacht, dass …",
            "In meiner Branche ist es üblich, dass …",
            "Ein großer Vorteil ist …, ein Nachteil dagegen …",
            "Zusammenfassend würde ich sagen, dass …",
          ],
          muster:
            "Ich habe mich für das Thema „Weiterbildung im Beruf“ entschieden, weil es für mich gerade sehr aktuell ist.\n\nIch arbeite seit vier Jahren als Lagerhelfer bei einer Spedition. Letztes Jahr habe ich den Staplerschein gemacht – die Firma hat den Kurs bezahlt, und er fand in der Arbeitszeit statt. Seitdem darf ich andere Aufgaben übernehmen und verdiene auch etwas mehr. Jetzt überlege ich, den Abschluss als Fachkraft für Lagerlogistik nachzuholen.\n\nIn der Logistik verändert sich gerade sehr viel: Fast alles läuft über Scanner und Software. Wer da nicht mitlernt, wird schnell abgehängt. In meinem Herkunftsland war Weiterbildung eher etwas für Akademiker; in Deutschland habe ich gemerkt, dass es auch für Arbeiter viele Möglichkeiten gibt, zum Beispiel über die Agentur für Arbeit.\n\nDie Vorteile liegen auf der Hand: bessere Chancen, mehr Sicherheit und oft mehr Geld. Ein Nachteil ist, dass viele Kurse abends oder am Wochenende stattfinden. Mit Familie und Schichtarbeit ist das ziemlich anstrengend.\n\nMeiner Meinung nach sollten Betriebe Weiterbildungen stärker unterstützen – zum Beispiel mit Freistellung oder flexiblen Schichten. Davon profitieren am Ende beide Seiten.",
          check: [
            "Thema klar eingeleitet",
            "eigene Erfahrungen konkret geschildert",
            "Situation in Branche/Herkunftsland beschrieben",
            "Vor- und Nachteile genannt",
            "eigene Meinung mit Begründung und kurzer Schluss",
            "ca. 2 Minuten frei gesprochen, Konnektoren verwendet",
          ],
        },
        {
          kind: "speak",
          title: "Teil 1B: Prüferfragen beantworten",
          skill: "sprechen",
          pts: 14,
          minutes: 2,
          instr:
            "Die Prüfenden stellen Ihnen Fragen zu Ihrem Thema. (Teil 1C, die Erläuterung eines Aspekts, ist hier nicht dabei.) Antworten Sie ausführlich (2–4 Sätze) und begründen Sie Ihre Antworten. (Hier: Fragen zum Thema „Weiterbildung im Beruf“; zum Thema Homeoffice wären die Fragen ähnlich.)",
          task: "Beantworten Sie die Nachfragen der Prüfenden zu Ihrem Thema.",
          prompts: [
            "Sie haben gesagt, Weiterbildung ist mit Familie und Schichtarbeit anstrengend. Wer sollte Ihrer Meinung nach die Kosten tragen, der Betrieb oder die Beschäftigten?",
            "Sollten Weiterbildungen in der Arbeitszeit oder in der Freizeit stattfinden?",
            "Und was würden Sie tun, wenn Ihr Arbeitgeber eine Weiterbildung ablehnt?",
            "Eine letzte Frage noch: Glauben Sie, dass Online-Kurse eine gute Alternative sind?",
          ],
          redemittel: [
            "Das ist eine gute Frage. Ich denke, …",
            "Das hängt davon ab, ob …",
            "Wenn das passieren würde, würde ich zuerst …",
            "Einerseits …, andererseits …",
          ],
          muster:
            "1) Ich finde, das hängt vom Kurs ab. Wenn die Weiterbildung direkt für die Arbeit im Betrieb nötig ist, wie der Staplerschein, sollte die Firma zahlen. Wenn jemand dagegen einen Kurs für einen ganz anderen Beruf macht, ist es fair, dass er sich beteiligt.\n\n2) Am liebsten in der Arbeitszeit, weil man sonst nach einer Frühschicht einfach zu müde zum Lernen ist. Ein Kompromiss wäre: halb Arbeitszeit, halb Freizeit.\n\n3) Zuerst würde ich nach den Gründen fragen, vielleicht ist es nur ein Zeitproblem. Dann würde ich mit dem Betriebsrat sprechen oder mich informieren, ob ich Bildungsurlaub nehmen kann.\n\n4) Teilweise ja. Für Theorie, zum Beispiel Software, sind Online-Kurse praktisch, weil man sich die Zeit selbst einteilen kann. Aber für praktische Dinge, etwa Staplerfahren, braucht man Präsenzunterricht.",
          check: [
            "auf jede Frage direkt eingegangen",
            "Antworten begründet (weil, deshalb, wenn …)",
            "Beispiele genannt",
            "Konjunktiv II für Hypothesen genutzt (würde, könnte)",
            "flüssig, ohne lange Pausen",
          ],
        },
        {
          kind: "speak",
          title: "Teil 2: Mit Kolleginnen und Kollegen sprechen",
          skill: "sprechen",
          pts: 16,
          minutes: 3,
          instr:
            "Sie sprechen mit einer Kollegin / einem Kollegen in der Pause. Sie arbeiten beide in einem Seniorenzentrum. Reagieren Sie auf die Fragen, erzählen Sie von Ihren Erfahrungen und geben Sie Tipps. Fragen Sie auch nach.",
          task: "Ihr Kollege wechselt nächsten Monat von der festen Frühschicht in den Wechseldienst (Früh-, Spät- und Nachtdienst). Sie arbeiten schon seit Jahren im Wechseldienst. Er fragt Sie nach Ihren Erfahrungen.\n\n– Erzählen Sie von Ihren Erfahrungen.\n– Geben Sie Tipps (Schlaf, Familie, Freizeit).\n– Fragen Sie nach seiner Situation.\n– Bieten Sie Hilfe an.",
          prompts: [
            "Du, sag mal, ich muss ab nächstem Monat in den Wechseldienst. Du machst das doch schon lange. Wie ist das so?",
            "Und die Nachtdienste? Davor hab ich ehrlich gesagt am meisten Angst. Wie schaffst du das, tagsüber zu schlafen?",
            "Hm. Meine Frau arbeitet auch Vollzeit, und wir haben zwei Kinder. Wie kriegst du das mit der Familie hin?",
            "Meinst du, ich kann mit der Pflegedienstleitung mal über meinen Dienstplan reden?",
          ],
          redemittel: [
            "Also, am Anfang war das für mich auch …",
            "Was mir sehr geholfen hat, ist …",
            "An deiner Stelle würde ich …",
            "Wie ist das denn bei euch zu Hause?",
            "Wenn du willst, kann ich …",
          ],
          muster:
            "A (Kollege): Du, ich muss ab nächstem Monat in den Wechseldienst. Du machst das doch schon lange – wie ist das so?\nB (Sie): Ehrlich gesagt war es am Anfang auch für mich schwierig. Aber inzwischen finde ich es gar nicht schlecht. Ich habe öfter mal unter der Woche frei und kann Termine erledigen, wenn die Ämter offen sind.\nA: Und die Nachtdienste? Davor habe ich am meisten Angst. Wie schaffst du es, tagsüber zu schlafen?\nB: Das ist wirklich der wichtigste Punkt. Ich habe mir Verdunklungsrollos gekauft und schalte das Handy aus. Und nach dem Nachtdienst esse ich nur etwas Leichtes und gehe direkt ins Bett. Hast du ein ruhiges Schlafzimmer?\nA: Na ja, es geht zur Straße raus. Meine Frau arbeitet auch Vollzeit, und wir haben zwei Kinder. Wie bekommst du das mit der Familie hin?\nB: Bei uns hängt der Dienstplan groß in der Küche, so weiß jeder Bescheid. Wir planen die Woche immer am Sonntag zusammen. Wie alt sind eure Kinder denn?\nA: Fünf und acht.\nB: Dann würde ich an deiner Stelle mit der Pflegedienstleitung sprechen. Vielleicht kannst du feste Tage für Nachtdienste bekommen, zum Beispiel immer am Wochenende, wenn deine Frau zu Hause ist.\nA: Meinst du, das klappt?\nB: Fragen kostet nichts. Bei mir hat es geklappt. Wenn du willst, komme ich mit, oder wir tauschen am Anfang mal einen Dienst. Und bei deinem ersten Nachtdienst bin ich sowieso auch eingeteilt – dann zeige ich dir alles.\nA: Super, danke dir!",
          check: [
            "Erfahrungen anschaulich erzählt",
            "konkrete Tipps gegeben",
            "Rückfragen gestellt (Interesse gezeigt)",
            "Hilfe angeboten",
            "informelles „du“ durchgehend und passend",
            "auf die Äußerungen des Kollegen eingegangen",
          ],
        },
        {
          kind: "speak",
          title: "Teil 3: Lösungswege diskutieren",
          skill: "sprechen",
          pts: 20,
          minutes: 5,
          instr:
            "Sie arbeiten mit Ihrer Partnerin / Ihrem Partner im selben Team. Es gibt ein Problem. Sammeln Sie Vorschläge, diskutieren Sie Vor- und Nachteile und einigen Sie sich auf eine Lösung.",
          task: "Situation: Sie arbeiten in einem Seniorenzentrum. Für Weihnachten und Silvester fehlt Personal: Drei Kolleginnen sind länger krank, und sehr viele haben Urlaub beantragt. Die Wohnbereichsleitung bittet Sie beide, bis Freitag einen Vorschlag zu machen.\n\nMögliche Ideen:\n– Zeitarbeitskräfte oder Springer\n– Bonus / höhere Zuschläge für Feiertagsdienste\n– Rotation: Wer letztes Jahr frei hatte, arbeitet dieses Jahr\n– Teilzeitkräfte fragen, ob sie freiwillig mehr arbeiten\n– kürzere Dienste an den Feiertagen\n– eigene Ideen",
          prompts: [
            "Also, ich hab mir das mal angeschaut. Uns fehlen an beiden Feiertagen jeweils drei Leute im Frühdienst. Was meinst du, was sollen wir vorschlagen?",
            "Hm, Zeitarbeit find ich schwierig. Die kennen die Bewohner nicht. Und gerade an Weihnachten sind viele traurig und brauchen vertraute Gesichter.",
            "Eine Rotation klingt fair, ja. Aber was ist mit Kolleginnen mit kleinen Kindern? Die wollen an Heiligabend natürlich zu Hause sein.",
            "Und wie überzeugen wir die Teilzeitkräfte? Nur mit einem freundlichen Bitte wird das nicht klappen.",
            "Okay, dann fassen wir mal zusammen. Was schlagen wir der Wohnbereichsleitung vor?",
          ],
          redemittel: [
            "Ich schlage vor, dass …",
            "Was hältst du davon, wenn …?",
            "Das ist ein guter Punkt, aber …",
            "Da hast du recht. Wie wäre es dann mit …?",
            "Ich sehe das etwas anders, weil …",
            "Könnten wir uns darauf einigen, dass …?",
            "Gut, dann machen wir es so: Erstens …, zweitens …",
          ],
          muster:
            "A: Also, ich habe mir das angeschaut – es fehlen uns an beiden Feiertagen jeweils drei Leute im Frühdienst. Was meinst du, was sollen wir vorschlagen?\nB: Hm, schwierig. Ich würde als Erstes an Zeitarbeitskräfte denken. Dann wäre das Problem schnell gelöst.\nA: Zeitarbeit finde ich schwierig. Die kennen die Bewohner nicht, und gerade an Weihnachten sind viele traurig und brauchen vertraute Gesichter.\nB: Da hast du recht. Vielleicht nur eine Zeitarbeitskraft für einfachere Aufgaben, und sonst unser eigenes Team? Was hältst du von einer Rotation? Wer letztes Jahr frei hatte, arbeitet dieses Jahr.\nA: Eine Rotation klingt fair, aber was ist mit Kolleginnen mit kleinen Kindern? Die wollen an Heiligabend natürlich zu Hause sein.\nB: Das verstehe ich. Man könnte es so machen: Eltern bekommen Heiligabend frei, arbeiten dafür aber an Silvester. Dann ist es trotzdem gerecht.\nA: Gute Idee. Und wie überzeugen wir die Teilzeitkräfte? Nur mit „bitte“ wird das nicht klappen.\nB: Ich schlage vor, dass wir einen Bonus anbieten, zum Beispiel 100 Euro extra pro Feiertagsdienst, zusätzlich zu den normalen Zuschlägen. Und die Stunden können sie im Januar abbauen.\nA: Das fände ich auch motivierend. Ob die Leitung das Geld genehmigt, wissen wir natürlich nicht.\nB: Stimmt, das müssen wir fragen. Aber eine Zeitarbeitskraft kostet ja auch viel.\nA: Okay, fassen wir zusammen: Was schlagen wir der Wohnbereichsleitung vor?\nB: Erstens: Rotation, aber Eltern haben Heiligabend frei und arbeiten an Silvester. Zweitens: Teilzeitkräfte freiwillig mit Bonus und Freizeitausgleich im Januar. Und drittens: nur wenn dann noch jemand fehlt, eine Zeitarbeitskraft.\nA: Einverstanden. Ich schreibe das morgen zusammen und schicke es dir, bevor wir es abgeben.",
          check: [
            "eigene Vorschläge eingebracht",
            "Vor- und Nachteile abgewogen",
            "auf Argumente der Partnerin / des Partners reagiert",
            "Kompromisse gesucht",
            "am Ende klare gemeinsame Lösung zusammengefasst",
            "Redemittel für Zustimmung, Widerspruch und Vorschläge verwendet",
            "höflich und kooperativ",
          ],
        },
      ],
    },
  ],

  // ───────────────────────────── VORBEREITUNG ─────────────────────────────
  prep: {
    // shown above the exam parts; facts and sources: DIGITAL in pruefung-fakten.js (#pruefungsinfo/dtb-digital)
    digital: {
      h: "Ab 01.05.2027: Prüfung am Computer",
      p: "Dann kannst du in den Lesetexten nichts markieren oder unterstreichen. Auch Notizen auf Papier sind während der schriftlichen Prüfung nicht erlaubt. Tipps wie „markieren“, „durchstreichen“ oder „am Rand notieren“ sind für die Prüfung auf Papier. Die Telefonnotiz bleibt eine Aufgabe: Du tippst sie am Computer. Übe auch ohne Stift und Papier.",
      stand: "15.12.2026",
    },
    lead: "Der DTB B2 ist die Abschlussprüfung der Berufssprachkurse auf B2-Niveau. Alle Texte und Gespräche kommen aus dem Arbeitsleben: E-Mails, Protokolle, Telefonate, Besprechungen. Wer den Aufbau kennt und die typischen Fallen vermeidet, holt deutlich mehr Punkte.",
    facts: [
      [
        "Dauer",
        "ca. 125 Minuten schriftlich + ca. 16 Minuten mündlich (Paarprüfung, keine Vorbereitungszeit)",
      ],
      ["Punkte", "240 Punkte, je 60 für Lesen, Hören, Schreiben und Sprechen"],
      [
        "Bestehen (B2)",
        "mind. 144 Punkte gesamt; in mind. drei Fertigkeiten mind. 60 % (36 Punkte), in der schwächsten Fertigkeit mind. 40 % (24 Punkte)",
      ],
      ["Anbieter", "telc gGmbH im Auftrag des BAMF"],
      [
        "Wer braucht sie?",
        "Teilnehmende am Berufssprachkurs B2 (Abschluss), Nachweis für Anerkennungsverfahren (z. B. Pflege), Bewerbung und Arbeit",
      ],
    ],
    parts: [
      {
        "name": "Lesen Teil 1: Informationen zum Arbeitsmarkt",
        "skill": "Lesen",
        "time": "ca. 12 Min.",
        "what": "Du liest die Anfänge von acht Artikeln aus einer Online-Zeitung (Wirtschaft und Arbeit) und fünf Sätze über Personen. Welcher Artikel interessiert welche Person? Drei Artikel bleiben übrig.",
        "steps": [
          "Lies zuerst die fünf Personen. Formuliere für jede in einem Satz: Was genau will sie wissen?",
          "Lies dann die acht Artikelanfänge ganz. Die Überschrift allein reicht nicht, sie ist oft ein Wortspiel.",
          "Beginne mit der Person, bei der du sicher bist.",
          "Prüfe am Ende: Beantwortet der Artikel wirklich diese Frage, oder ist nur das Thema gleich?"
        ],
        "traps": [
          "Das Thema stimmt, aber der Artikel behandelt einen anderen Aspekt (Kosten statt Ausbildung).",
          "Gleiche Wörter bei Person und Artikel: Das ist oft die falsche Spur.",
          "Bildhafte Überschriften, die man wörtlich versteht."
        ],
        "tip": "Die richtige Lösung sagt meist dasselbe mit anderen Wörtern. Such nach dem Sinn, nicht nach dem gleichen Wort.",
        "mini": {
          "instr": "Welcher Artikel passt zu welcher Person? Ein Artikel bleibt übrig.",
          "material": [
            {
              "h": "a) Der Meister geht, wer kommt?",
              "t": "Dreißig Jahre lang hat er Dächer gedeckt, jetzt will er aufhören. Doch für seinen gut laufenden Betrieb findet sich niemand. Wie die Übergabe trotzdem gelingen kann und wo beide Seiten Beratung bekommen …"
            },
            {
              "h": "b) Wenn der Chef mitliest",
              "t": "Viele Betriebe speichern, wer wann am Computer arbeitet. Was erlaubt ist, wo die Grenzen liegen und warum offene Regeln allen helfen …"
            },
            {
              "h": "c) Ziegel vom Roboter",
              "t": "Auf einer Baustelle setzt eine Maschine die Steine, zwei Menschen schauen zu. Ob sich die teure Technik auch für kleine Firmen rechnet …"
            }
          ],
          "opts": [
            "a) Der Meister geht, wer kommt?",
            "b) Wenn der Chef mitliest",
            "c) Ziegel vom Roboter"
          ],
          "items": [
            {
              "q": "Milena hat ihre Prüfung im Handwerk bestanden und würde gern eine bestehende Firma übernehmen.",
              "a": 0,
              "why": "Text a: Für einen „gut laufenden Betrieb“ wird jemand gesucht, der ihn weiterführt. In c geht es nur um Technik."
            },
            {
              "q": "Tarek fragt sich, ob seine Firma seine Arbeit am Bildschirm kontrollieren darf.",
              "a": 1,
              "why": "Text b erklärt, „was erlaubt ist“ und „wo die Grenzen liegen“."
            }
          ]
        }
      },
      {
        "name": "Lesen Teil 2: Anweisungen verstehen",
        "skill": "Lesen",
        "time": "ca. 10 Min.",
        "what": "Du liest zwei Texte aus einer Willkommensmappe für neue Beschäftigte, z. B. zu Sicherheit, Datenschutz oder Dienstreisen. Zu jedem Text gibt es eine Aussage (richtig oder falsch) und eine Aufgabe mit a, b, c.",
        "steps": [
          "Lies zuerst die zwei Aufgaben zu einem Text.",
          "Such den passenden Absatz und lies ihn ganz.",
          "Achte auf Wörter wie „nur“, „außer“, „sofern“, „spätestens“, „in der Regel“.",
          "Bei Richtig/Falsch: Ein einziges falsches Detail macht die Aussage falsch."
        ],
        "traps": [
          "In der Aussage steht „jeder“, „alle“ oder „immer“, im Text gibt es aber eine Ausnahme.",
          "Vertauschte Zuständigkeiten (Empfang statt Personalabteilung).",
          "Eine Bedingung aus dem Nebensatz wird übersehen."
        ],
        "tip": "Solche Texte haben oft Ausnahmen in einem Nebensatz. Lies jeden Satz bis zum Punkt.",
        "mini": {
          "instr": "Lesen Sie den Text. Richtig oder falsch?",
          "material": [
            {
              "h": "Hygieneregel Küche",
              "t": "Schmuck und Uhren sind in der Küche nicht erlaubt. Ausgenommen sind schlichte Eheringe, sofern Sie bei der Arbeit Einmalhandschuhe tragen. Die Haare müssen vollständig unter der Haube sein."
            }
          ],
          "opts": [
            "Richtig",
            "Falsch"
          ],
          "items": [
            {
              "q": "In der Küche darf man keinerlei Ringe tragen.",
              "a": 1,
              "why": "„Ausgenommen sind schlichte Eheringe“, wenn man Handschuhe trägt."
            },
            {
              "q": "Die Haare müssen ganz bedeckt sein.",
              "a": 0,
              "why": "„Die Haare müssen vollständig unter der Haube sein.“"
            }
          ]
        }
      },
      {
        "name": "Lesen Teil 3: Arbeitsbedingungen",
        "skill": "Lesen",
        "time": "ca. 10 Min.",
        "what": "In einem Online-Forum stellen vier Personen Fragen zur Arbeit, z. B. zu Urlaub, Elternzeit oder Kündigung. Du ordnest sechs Antworten zu. Für eine Frage gibt es keine passende Antwort (x).",
        "steps": [
          "Formuliere für jede Frage in einem Satz: Was genau will die Person wissen?",
          "Lies alle sechs Antworten und merk dir das Kernthema.",
          "Prüfe: Löst die Antwort genau DIESES Problem?",
          "Eine Frage bleibt sicher ohne Antwort. Dort wählst du x."
        ],
        "traps": [
          "Eine Antwort hat dasselbe Thema, beantwortet aber eine andere Frage.",
          "Zwei Antworten klingen ähnlich, nur eine passt zur Situation.",
          "Man vergisst x und erzwingt eine Zuordnung."
        ],
        "tip": "Wenn du schwankst, frag dich: Weiß die Person nach dem Lesen, was sie tun kann?",
        "mini": {
          "instr": "Welche Antwort passt? Wenn keine passt: x.",
          "material": [
            {
              "h": "a) Antwort von Birk",
              "t": "Kommt mir bekannt vor! In der Probezeit können beide Seiten mit zwei Wochen Frist kündigen, wenn im Vertrag nichts anderes steht. Einen Grund musst du nicht nennen."
            },
            {
              "h": "b) Antwort von Samira77",
              "t": "Bei mehr als sechs Stunden sind mindestens 30 Minuten vorgeschrieben, bei mehr als neun Stunden 45. Du darfst sie auch in Blöcke von 15 Minuten teilen."
            }
          ],
          "opts": [
            "a) Antwort von Birk",
            "b) Antwort von Samira77",
            "x) keine passende Antwort"
          ],
          "items": [
            {
              "q": "Leo: Ich arbeite acht Stunden am Stück in der Küche und esse meistens nebenbei im Stehen. Steht mir nicht eigentlich eine richtige Unterbrechung zu?",
              "a": 1,
              "why": "Antwort b: Bei mehr als sechs Stunden sind „mindestens 30 Minuten vorgeschrieben“."
            },
            {
              "q": "Ines: Meine Probezeit endet nächsten Monat. Kann mein Chef sie einfach verlängern?",
              "a": 2,
              "why": "Antwort a hat dasselbe Thema, sagt aber nur etwas zur Kündigung, nicht zur Verlängerung → x."
            }
          ]
        }
      },
      {
        "name": "Lesen Teil 4: Aufgaben und Aufgabenverteilung",
        "skill": "Lesen",
        "time": "ca. 13 Min.",
        "what": "Du liest das Protokoll einer Besprechung mit mehreren Abteilungen (rund 550 Wörter, sechs Tagesordnungspunkte) und löst fünf Aufgaben mit a, b, c.",
        "steps": [
          "Lies zuerst den Kopf: Wer nimmt teil, wer hat welche Funktion, welches Kürzel?",
          "Lies dann die fünf Satzanfänge. Sie folgen meist der Reihenfolge im Text.",
          "Such den passenden TOP und kläre: Wer macht was, bis wann?",
          "Vergleiche alle drei Lösungen mit dem Text, nicht nur die erste passende."
        ],
        "traps": [
          "Personen werden vertauscht (wer schlägt vor, wer entscheidet, wer erledigt es).",
          "Etwas wurde nur vorgeschlagen, die Lösung tut so, als wäre es beschlossen.",
          "Daten aus verschiedenen TOPs werden gemischt."
        ],
        "tip": "Achte auf die indirekte Rede: „Herr Kaya schlägt vor, man könne …“ ist noch kein Beschluss.",
        "mini": {
          "instr": "Lesen Sie den Protokollauszug. Welche Lösung ist richtig?",
          "material": [
            {
              "h": "Protokoll Wohnbereich 2 (Auszug)",
              "t": "TOP 1: Die neue Software wird am 1. November eingeführt. Herr Brenner schlägt vor, vorher zwei Schulungen anzubieten. Frau Ilić hält eine für ausreichend, da das Programm einfach sei. Man einigt sich auf einen Termin am 25. Oktober, den Frau Ilić übernimmt. Herr Brenner kümmert sich um die Tablets."
            }
          ],
          "items": [
            {
              "q": "Vor der Einführung der Software …",
              "opts": [
                "findet eine Schulung statt.",
                "finden zwei Schulungen statt.",
                "testet Frau Ilić die Tablets."
              ],
              "a": 0,
              "why": "„Man einigt sich auf einen Termin am 25. Oktober“. Zwei Schulungen waren nur ein Vorschlag."
            },
            {
              "q": "Herr Brenner …",
              "opts": [
                "leitet die Schulung.",
                "ist für die Geräte zuständig.",
                "findet das Programm einfach."
              ],
              "a": 1,
              "why": "„Herr Brenner kümmert sich um die Tablets.“ Einfach findet es Frau Ilić, und sie leitet auch die Schulung."
            }
          ]
        }
      },
      {
        name: "Lesen und Schreiben Teil 1: Beschwerde und Anweisung lesen",
        skill: "Lesen",
        time: "ca. 5 Min.",
        what: "Du liest eine Kundenbeschwerde und eine interne Anweisung deiner Vorgesetzten und beantwortest zwei Fragen. Diese Texte sind gleichzeitig die Grundlage für deine Antwort-E-Mail.",
        steps: [
          "Markiere in der Beschwerde ALLE Kritikpunkte.",
          "Nummeriere in der Anweisung jeden Auftrag (1, 2, 3 …).",
          "Markiere besonders, was du NICHT schreiben sollst.",
          "Beantworte dann die zwei Fragen – du hast die Informationen schon gefunden.",
        ],
        traps: [
          "Lob im Text („das Essen war in Ordnung“) wird als Kritik verstanden.",
          "„Bitte NICHT …“ in der Anweisung wird überlesen.",
        ],
        tip: "Die Zeit hier ist knapp. Wer beim Lesen schon nummeriert, hat beim Schreiben eine fertige Checkliste.",
        mini: {
          instr: "Lesen Sie die Texte. Welche Lösung ist richtig?",
          material: [
            {
              h: "Kunde",
              t: "Ihr Monteur kam statt um 8 Uhr erst um 11 Uhr. Die Reparatur selbst war gut. Ich erwarte, dass Sie die Anfahrt nicht berechnen.",
            },
            {
              h: "Chef",
              t: "Bitte entschuldigen, Anfahrt streichen. Grund: Vorheriger Auftrag dauerte länger. Keine weiteren Rabatte anbieten!",
            },
          ],
          items: [
            {
              q: "Was kritisiert der Kunde?",
              opts: [
                "die Qualität der Reparatur",
                "die Verspätung des Monteurs",
                "den Preis der Ersatzteile",
              ],
              a: 1,
              why: "„kam statt um 8 Uhr erst um 11 Uhr“; die Reparatur war gut.",
            },
            {
              q: "Was soll die Antwort enthalten?",
              opts: [
                "Die Anfahrt wird nicht berechnet.",
                "Der Kunde bekommt 10 % Rabatt.",
                "Der Monteur kommt noch einmal.",
              ],
              a: 0,
              why: "„Anfahrt streichen. … Keine weiteren Rabatte“.",
            },
          ],
        },
      },
      {
        name: "Lesen und Schreiben Teil 2: Antwort an den Kunden",
        skill: "Schreiben",
        time: "ca. 15 Min.",
        what: "Du schreibst im Auftrag deiner Vorgesetzten eine Antwort an den Kunden (im Modelltest ohne feste Wortzahl; Richtwert ca. 100 Wörter). Bewertet wird vor allem, ob alle Anweisungen umgesetzt sind und ob der Ton professionell ist.",
        steps: [
          "Betreff mit Bezug (Datum, Auftragsnummer).",
          "Anrede, Dank für die Rückmeldung, Entschuldigung.",
          "Jeden Punkt der Anweisung in einem eigenen Satz/Absatz abarbeiten – in der Reihenfolge deiner Nummerierung.",
          "Angebot klar formulieren, Schluss mit Kontaktangebot, Gruß mit „i. A.“.",
          "Am Ende: Checkliste abhaken – fehlt ein Auftrag?",
        ],
        traps: [
          "Interne Informationen wörtlich an den Kunden weitergeben („Meine Chefin sagt …“).",
          "Einen Auftrag vergessen (z. B. alte Rechnung nicht bezahlen).",
          "Zu umgangssprachlich („sorry“, „kein Ding“).",
        ],
        tip: "Prüfende zählen die umgesetzten Aufträge. Lieber kurze, klare Sätze zu jedem Punkt als ein langer schöner Text, in dem einer fehlt.",
      },
      {
        name: "Hören Teil 1: Arbeitsabläufe, Probleme, Vorschläge",
        skill: "Hören",
        time: "ca. 5 Min.",
        what: "Drei kurze Gespräche unter Kolleginnen und Kollegen, je eine Richtig/Falsch-Aussage und eine Frage mit a, b, c. Du hörst nur einmal.",
        steps: [
          "Lies vor jedem Gespräch beide Aufgaben und markiere Schlüsselwörter.",
          "Achte auf Vorschläge: „Weißt du was?“, „Mein Vorschlag wäre …“, „Nimm doch …“.",
          "Entscheide sofort nach dem Gespräch – es gibt keine Wiederholung.",
        ],
        traps: [
          "Ein Vorschlag wird gemacht und dann verworfen.",
          "Die Lösung betrifft die andere Person (wer macht was?).",
          "Zeitangaben werden später korrigiert.",
        ],
        tip: "Die Antwort steht fast nie im ersten Satz. Warte auf das Ende – dort wird meist entschieden.",
        mini: {
          instr: "Hören Sie das Gespräch einmal. Lösen Sie die Aufgaben.",
          audio: [
            {
              h: "Im Pflegeteam",
              lines: [
                {
                  s: "f",
                  t: "Du, Ali, kannst du am Samstag meinen Frühdienst übernehmen? Meine Schwester heiratet.",
                },
                {
                  s: "m",
                  t: "Oh, Glückwunsch! Aber Samstag früh geht leider nicht, da hab ich schon was vor. Sonntag könnt ich.",
                },
                {
                  s: "f",
                  t: "Hm, Sonntag bringt mir nichts. Na gut, dann frag ich mal Petra.",
                },
              ],
            },
          ],
          plays: 1,
          items: [
            {
              au: 0,
              q: "Ali übernimmt den Dienst am Samstag.",
              opts: ["Richtig", "Falsch"],
              a: 1,
              why: "„Samstag früh geht leider nicht.“",
            },
            {
              au: 0,
              q: "Was macht die Frau jetzt?",
              opts: [
                "Sie arbeitet am Sonntag.",
                "Sie fragt eine andere Kollegin.",
                "Sie sagt die Hochzeit ab.",
              ],
              a: 1,
              why: "„Na gut, dann frag ich mal Petra.“",
            },
          ],
        },
      },
      {
        name: "Hören Teil 2: Argumente",
        skill: "Hören",
        time: "ca. 5 Min.",
        what: "Laut offiziellem Modelltest (telc, 2022) hörst du vier kurze Gespräche und ordnest jedem Gespräch einen von sechs Sätzen (a–f) zu; zwei Sätze bleiben übrig. Vorher hast du eine Minute Lesezeit, jedes Gespräch hörst du einmal.",
        steps: [
          "Nutze die Lesezeit: Markiere in jedem der sechs Sätze das Schlüsselwort (z. B. „sofort notieren“, „Personal“).",
          "Überleg vor dem Hören: Welche Situation im Beruf könnte zu welchem Satz passen?",
          "Hör auf die Person, die argumentiert: Was schlägt sie vor, und warum?",
          "Streich Sätze, die du schon vergeben hast – jeder Satz passt höchstens einmal."
        ],
        traps: [
          "Ein Vorschlag wird im Gespräch genannt, aber abgelehnt („Das kann ja keine Lösung sein“).",
          "Ein Thema passt (z. B. Gäste, Kunden), aber das Argument ist ein anderes.",
          "Der Satz ist umformuliert, nicht wörtlich."
        ],
        tip: "Es geht um das Argument, nicht um das Thema. Frag dich nach jedem Gespräch: Was will die Person erreichen – und mit welcher Begründung?",
        mini: {
          instr: "Sie hören zwei kurze Gespräche einmal. Welcher Satz (a–d) passt? Zwei Sätze passen nicht.",
          audio: [
            {
              h: "Gespräch 1",
              lines: [
                {
                  s: "f",
                  t: "Sollen wir die Teamsitzung nicht auf Montag legen? Dann starten alle informiert in die Woche."
                },
                {
                  s: "m",
                  t: "Montag? Da kommen im Lager die meisten Lieferungen, da hat keiner Zeit. Mittwoch ist viel ruhiger. Dann sind auch wirklich alle dabei."
                }
              ]
            },
            {
              h: "Gespräch 2",
              lines: [
                {
                  s: "m",
                  t: "Der Drucker ist schon wieder kaputt. Ich bestell einfach einen neuen."
                },
                {
                  s: "f",
                  t: "Warte mal. Der ist doch erst zwei Jahre alt. Ruf lieber den Service an – eine Reparatur ist viel billiger als ein neues Gerät."
                }
              ]
            }
          ],
          plays: 1,
          opts: [
            "a) Man sollte Besprechungen an einem ruhigeren Tag machen.",
            "b) Besprechungen sollten kürzer sein.",
            "c) Reparieren ist günstiger als neu kaufen.",
            "d) Jedes Team sollte einen eigenen Drucker bekommen."
          ],
          items: [
            {
              au: 0,
              q: "Gespräch 1",
              a: 0,
              why: "Der Mann: „Mittwoch ist viel ruhiger. Dann sind auch wirklich alle dabei.“"
            },
            {
              au: 1,
              q: "Gespräch 2",
              a: 2,
              why: "Die Frau: „eine Reparatur ist viel billiger als ein neues Gerät“."
            }
          ]
        }
      },
      {
        name: "Hören Teil 3: Unternehmensinformationen",
        skill: "Hören",
        time: "ca. 5 Min.",
        what: "Du hörst eine Präsentation oder einen Vortrag über ein Unternehmen (Geschichte, Pläne, Leistungen) und löst vier Aufgaben mit a, b, c. Einmal hören.",
        steps: [
          "Lies alle vier Aufgaben vorher – sie folgen der Reihenfolge des Vortrags.",
          "Achte auf Zeitformen: Was war, was ist, was wird?",
          "Achte auf Einschränkungen: „nur“, „noch nicht“, „erst einmal“.",
        ],
        traps: [
          "Vergangenes wird als Plan angeboten (die Halle wurde schon gebaut).",
          "Etwas wird erwähnt, aber nur für eine Gruppe (Firmenwagen nur Außendienst).",
          "„Wir sind im Gespräch“ ≠ „Es gibt …“.",
        ],
        tip: "Bei Präsentationen kommen oft Zahlen. Notiere sie kurz – Distraktoren spielen gern mit Zahlen.",
        mini: {
          instr: "Hören Sie den Ausschnitt einmal. Welche Lösung ist richtig?",
          audio: [
            {
              h: "Vorstellung Bäckerei Hollmann",
              lines: [
                {
                  s: "m",
                  t: "Ja, also, wir haben heute vierzehn Filialen. Und eine fünfzehnte, in Herne, die eröffnen wir im März. Ach, und wer bei uns anfängt, bekommt ab dem ersten Tag einen Rabatt von zwanzig Prozent auf alle Produkte.",
                },
              ],
            },
          ],
          plays: 1,
          items: [
            {
              au: 0,
              q: "Wie viele Filialen hat die Bäckerei jetzt?",
              opts: ["14", "15", "20"],
              a: 0,
              why: "„Wir haben heute vierzehn Filialen.“ Die fünfzehnte kommt erst im März.",
            },
            {
              au: 0,
              q: "Was bekommen neue Mitarbeitende?",
              opts: [
                "einen Gutschein für Herne",
                "eine Prämie nach drei Monaten",
                "Rabatt auf die Produkte",
              ],
              a: 2,
              why: "„Rabatt von zwanzig Prozent auf alle Produkte.“",
            },
          ],
        },
      },
      {
        name: "Hören Teil 4: Anliegen am Telefon",
        skill: "Hören",
        time: "ca. 5 Min.",
        what: "Du hörst fünf Nachrichten auf dem Anrufbeantworter und beantwortest je eine Frage. Du hörst jede Nachricht einmal.",
        steps: [
          "Lies die Frage genau: Warum ruft jemand an? Was soll man tun? Was ändert sich?",
          "Du hörst jede Nachricht nur einmal: Lies die Frage vorher und achte gezielt auf das gefragte Detail.",
          "Achte auf Korrekturen: „äh, nein“, „das ist nicht das Problem“, „haben wir schon“.",
        ],
        traps: [
          "Der Anrufer nennt etwas, das KEIN Problem ist („Ich wäre zwar zu Hause …“).",
          "Dinge, die schon erledigt sind, stehen als Option da.",
          "Zahlen werden korrigiert.",
        ],
        tip: "Die Bitte steht oft am Ende: „Könnten Sie bitte …?“, „Denken Sie bitte an …“.",
        mini: {
          instr:
            "Hören Sie die Nachrichten einmal. Welche Lösung ist richtig?",
          audio: [
            {
              h: "Nachricht 1",
              lines: [
                {
                  s: "m",
                  t: "Ja, hallo, hier ist Thomas Kurz. Äh, der Termin für die Wartung am Freitag, der passt mir leider nicht mehr. Könnten wir das auf Montag verschieben? Rufen Sie mich einfach kurz zurück. Danke!",
                },
              ],
            },
            {
              h: "Nachricht 2",
              lines: [
                {
                  s: "f",
                  t: "Hallo, hier ist Selin Engin aus der Buchhaltung. Ihre Reisekostenabrechnung ist angekommen, danke. Es fehlt aber noch die Hotelrechnung. Bringen Sie die bitte bis Mittwoch vorbei, ja? Danke, tschüss.",
                },
              ],
            },
          ],
          plays: 1,
          items: [
            {
              au: 0,
              q: "Was möchte Herr Kurz?",
              opts: [
                "einen neuen Termin",
                "eine zusätzliche Wartung",
                "den Auftrag stornieren",
              ],
              a: 0,
              why: "„Könnten wir das auf Montag verschieben?“",
            },
            {
              au: 1,
              q: "Was fehlt Frau Engin?",
              opts: [
                "die Reisekostenabrechnung",
                "die Fahrkarten",
                "die Hotelrechnung",
              ],
              a: 2,
              why: "„Es fehlt aber noch die Hotelrechnung.“",
            },
          ],
        },
      },
      {
        name: "Hören und Schreiben: Anruf und Telefonnotiz",
        skill: "Hören / Schreiben",
        time: "ca. 5 Min.",
        what: "Du hörst einen Anruf (einmal), beantwortest eine Frage und schreibst eine Telefonnotiz für eine Kollegin. Die Notiz muss alle wichtigen Informationen enthalten.",
        steps: [
          "Leg vor dem Hören ein Raster an: Anrufer – Firma – Rückruf – Anliegen – Details – zu tun.",
          "Beim Hören (nur einmal!) sofort Namen, Anliegen und Zahlen notieren.",
          "Telefonnummern und Adressen direkt mitschreiben – es gibt keine Wiederholung.",
          "Notiz so schreiben, dass die Kollegin sofort handeln kann.",
        ],
        traps: [
          "Telefonnummern falsch notiert (Ziffern vertauscht).",
          "Plan B vergessen („falls es heute nicht geht …“).",
          "Zu kurz: „Herr L. hat angerufen, Heizung kaputt“ – Adresse, Termin, Rückruf fehlen.",
        ],
        tip: "Stichpunkte sind erlaubt, aber vollständig. Prüfe: Könnte deine Kollegin damit ohne Rückfrage arbeiten?",
        mini: {
          instr: "Hören Sie den Anruf einmal. Welche Lösung ist richtig?",
          audio: [
            {
              h: "Anruf",
              lines: [
                {
                  s: "f",
                  t: "Ja, guten Tag, Weber hier, vom Getränkehandel Krause. Es geht um die Lieferung für Ihr Restaurant. Die kommt leider nicht heute, sondern erst morgen um neun Uhr. Bitte rufen Sie mich zurück, falls dann niemand da ist. Unter null zwei null eins, vierundvierzig, achtzehn, zwanzig. Ich wiederhole: null zwei null eins, vier vier, eins acht, zwei null. Danke, tschüss.",
                },
              ],
            },
          ],
          plays: 1,
          items: [
            {
              au: 0,
              q: "Wann kommt die Lieferung?",
              opts: ["heute um 9 Uhr", "morgen um 9 Uhr", "morgen Nachmittag"],
              a: 1,
              why: "„nicht heute, sondern erst morgen um neun Uhr“.",
            },
            {
              au: 0,
              q: "Wann soll man zurückrufen?",
              opts: [
                "wenn morgen um 9 Uhr niemand da ist",
                "in jedem Fall",
                "nur wenn man mehr bestellen möchte",
              ],
              a: 0,
              why: "„Bitte rufen Sie mich zurück, falls dann niemand da ist.“",
            },
          ],
        },
      },
      {
        name: "Sprachbausteine Teil 1",
        skill: "Schreiben",
        time: "ca. 5 Min.",
        what: "Ein Text aus dem Betrieb mit sechs Lücken und zehn Wörtern zur Auswahl. Vier Wörter bleiben übrig. Geprüft werden vor allem Konnektoren und Präpositionen.",
        steps: [
          "Lies den Satz um die Lücke ganz: Wo steht das Verb? (Ende → Nebensatz-Konnektor)",
          "Prüfe die Bedeutung: Grund, Zweck, Bedingung, Gegensatz, Zeit?",
          "Prüfe den Kasus: Folgt ein Genitiv (aufgrund, bezüglich)?",
          "Streiche verwendete Wörter.",
        ],
        traps: [
          "„deshalb/trotzdem“ (Verb direkt danach) statt „weil/obwohl“ (Verb am Ende).",
          "Grammatisch passt ein Wort, inhaltlich nicht (obwohl statt falls).",
        ],
        tip: "Ordne die zehn Wörter vorher in drei Gruppen: Verb am Ende / Verb auf Position 2 / Präposition.",
        mini: {
          instr: "Welches Wort passt? Drei Wörter bleiben übrig.",
          material: [
            {
              h: "Info",
              t: "{1} des Streiks fahren morgen keine Busse. Bitte planen Sie mehr Zeit ein, {2} Sie pünktlich sind.",
            },
          ],
          opts: ["a) obwohl", "b) wegen", "c) damit", "d) deshalb", "e) sowie"],
          items: [
            {
              q: "",
              a: 1,
              why: "„Wegen des Streiks“ – Präposition mit Genitiv.",
            },
            {
              q: "",
              a: 2,
              why: "„…, damit Sie pünktlich sind“ – Zweck, Verb am Ende.",
            },
          ],
        },
      },
      {
        name: "Sprachbausteine Teil 2",
        skill: "Schreiben",
        time: "ca. 5 Min.",
        what: "Eine E-Mail mit sechs Lücken, je drei Möglichkeiten. Geprüft werden feste Wendungen, Präpositionen und der passende Ton im Geschäftsbrief.",
        steps: [
          "Lerne typische Briefformeln als Block („zur Verfügung stehen“, „Ihre E-Mail vom …“).",
          "Prüfe Präposition und Kasus nach dem Verb.",
          "Wenn zwei Optionen möglich scheinen: Welche ist höflich-neutral?",
        ],
        traps: [
          "Ähnlich klingende Verben (bestätigen / bescheinigen / bestimmen).",
          "Ähnliche Konnektoren (sofern / sodass / sobald).",
        ],
        tip: "Lies die fertigen Sätze leise vor. Feste Wendungen „klingen“ richtig, wenn man sie oft gelesen hat.",
        mini: {
          instr: "Welche Lösung passt?",
          material: [
            {
              h: "E-Mail",
              t: "Wir freuen uns {1} Ihre Bewerbung. Bitte senden Sie uns {2} Ihre Zeugnisse.",
            },
          ],
          items: [
            {
              q: "",
              opts: ["über", "für", "auf"],
              a: 0,
              why: "„sich über etwas freuen“ (etwas ist schon da). „auf“ = Zukünftiges.",
            },
            {
              q: "",
              opts: ["noch", "doch noch mal", "eben mal"],
              a: 0,
              why: "„Bitte senden Sie uns noch …“ – neutral; die anderen sind umgangssprachlich.",
            },
          ],
        },
      },
      {
        name: "Schreiben: Forumsbeitrag",
        skill: "Schreiben",
        time: "ca. 25 Min.",
        what: "Du schreibst einen Beitrag im Mitarbeiterforum zu einem von zwei Themen (im Modelltest ohne feste Wortzahl; Richtwert ca. 150 Wörter). Du äußerst deine Meinung, begründest sie, nennst Beispiele und machst einen Vorschlag.",
        steps: [
          "2 Minuten planen: Meinung – 2 Gründe – 1 Gegenargument – Beispiel – Vorschlag.",
          "Einleitung mit klarer Position.",
          "Hauptteil in zwei Absätzen: Pro und Contra mit Beispielen.",
          "Schluss mit konkretem Vorschlag und Gruß.",
          "3 Minuten Korrektur: Verbposition, Endungen, Konnektoren.",
        ],
        traps: [
          "Nur Meinung ohne Begründung und Beispiele.",
          "Gegenargumente fehlen – das wirkt einseitig.",
          "Briefform statt Forum („Sehr geehrte Damen und Herren“).",
        ],
        tip: "B2 zeigt sich an Verbindungen: zwar … aber, einerseits … andererseits, je … desto, dadurch, dass … Bau bewusst drei davon ein.",
      },
      {
        name: "Sprechen Teil 1A, 1B und 1C: Über ein Thema sprechen, Fragen beantworten, einen Aspekt erläutern",
        skill: "Sprechen",
        time: "ca. 4–5 Min. pro Person",
        what: "Du wählst eines von zwei Themen und sprichst ca. 2 Minuten frei (1A). Danach stellen dir die Prüfenden Fragen dazu (1B). In 1C erklärst du einen Aspekt aus dem Beitrag deiner Partnerin bzw. deines Partners mit eigenen Worten – und umgekehrt. Insgesamt ca. 4–5 Minuten pro Person.",
        steps: [
          "Gliedere im Kopf: Einleitung – Erfahrung – Situation – Vor-/Nachteile – Meinung.",
          "Erzähl konkrete Erlebnisse aus deinem Beruf.",
          "Bei den Fragen: erst direkt antworten, dann begründen, dann Beispiel.",
          "Wenn du etwas nicht verstehst: höflich nachfragen.",
        ],
        traps: [
          "Auswendig gelernter Text, der nicht zum Thema passt.",
          "Nur Ja/Nein auf Nachfragen.",
          "Zu kurz – nach 40 Sekunden ist man fertig.",
        ],
        tip: "Bereite zu typischen Themen (Weiterbildung, Homeoffice, Teamarbeit, Digitalisierung, Work-Life-Balance) je ein echtes Beispiel aus deinem Leben vor.",
      },
      {
        name: "Sprechen Teil 2: Mit Kolleginnen und Kollegen sprechen",
        skill: "Sprechen",
        time: "ca. 3 Min.",
        what: "Ein informelles Gespräch mit einer Kollegin / einem Kollegen: Erfahrungen austauschen, Tipps geben, nachfragen.",
        steps: [
          "Reagiere natürlich: „Ach, echt?“, „Das kenne ich.“",
          "Erzähl von eigenen Erfahrungen.",
          "Gib mindestens zwei konkrete Tipps.",
          "Stell Rückfragen und biete Hilfe an.",
        ],
        traps: [
          "Monolog statt Gespräch.",
          "„Sie“ statt „du“ unter Kollegen (oder umgekehrt plötzlich wechseln).",
          "Nur Tipps, keine Nachfragen.",
        ],
        tip: "Ein gutes Gespräch ist ein Ping-Pong: Antwort + Frage zurück. Das zeigt Interaktion – dafür gibt es Punkte.",
      },
      {
        name: "Sprechen Teil 3: Lösungswege diskutieren",
        skill: "Sprechen",
        time: "ca. 5 Min.",
        what: "Du diskutierst mit deiner Partnerin / deinem Partner ein Problem am Arbeitsplatz. Ihr wägt Vorschläge ab und einigt euch auf eine Lösung.",
        steps: [
          "Problem kurz zusammenfassen.",
          "Eigene Vorschläge machen und begründen.",
          "Auf Vorschläge der Partnerin / des Partners reagieren (zustimmen, einschränken, widersprechen).",
          "Kompromiss suchen.",
          "Ergebnis gemeinsam zusammenfassen.",
        ],
        traps: [
          "Sofort einverstanden mit allem – keine Diskussion.",
          "Keine Einigung am Ende.",
          "Den Partner nicht zu Wort kommen lassen.",
        ],
        tip: "Plane die letzte Minute für die Einigung ein: „Gut, dann schlagen wir vor: erstens …, zweitens …“",
      },
    ],
    redemittel: [
      {
        h: "Antwort auf eine Kundenbeschwerde",
        list: [
          "Vielen Dank für Ihre E-Mail vom … und Ihre offene Rückmeldung.",
          "Wir bedauern sehr, dass … / Bitte entschuldigen Sie …",
          "Der Grund dafür war, dass … / Leider ist es zu … gekommen.",
          "Damit so etwas nicht wieder vorkommt, werden wir ab sofort …",
          "Als Entschuldigung bieten wir Ihnen … an. / Sie erhalten …",
          "Für Rückfragen stehe ich Ihnen gern zur Verfügung.",
          "Mit freundlichen Grüßen, i. A. …",
        ],
      },
      {
        h: "Forumsbeitrag schreiben",
        list: [
          "Ich möchte mich gern zum Thema … äußern.",
          "Meiner Meinung nach … / Ich bin davon überzeugt, dass …",
          "Ein wichtiger Grund dafür ist, dass …",
          "Zwar …, aber … / Einerseits …, andererseits …",
          "Ein Beispiel aus meinem Arbeitsalltag: …",
          "Ich schlage deshalb vor, dass … / Wie wäre es, wenn …?",
          "Ich bin gespannt auf eure Meinungen!",
        ],
      },
      {
        h: "Telefonnotiz",
        list: [
          "Anrufer/in: … (Firma …), Rückruf unter …",
          "Anliegen: … / Grund des Anrufs: …",
          "Details: Adresse …, Ansprechpartner vor Ort …",
          "Bitte erledigen: 1. … 2. …",
          "Bitte bis … zurückrufen. / Dringend!",
          "Falls … nicht möglich: …",
        ],
      },
      {
        h: "Sprechen Teil 3: Lösungswege diskutieren",
        list: [
          "Ich schlage vor, dass wir …",
          "Was hältst du davon, wenn …?",
          "Das ist eine gute Idee, aber wir müssen auch bedenken, dass …",
          "Da bin ich anderer Meinung, weil …",
          "Wie wäre es mit einem Kompromiss: …",
          "Könnten wir uns darauf einigen, dass …?",
          "Gut, dann fassen wir zusammen: …",
        ],
      },
      {
        h: "Sprechen Teil 1 und 2: Erfahrungen und Tipps",
        list: [
          "Ich habe mich für das Thema … entschieden, weil …",
          "In meinem Beruf habe ich die Erfahrung gemacht, dass …",
          "Am Anfang war das für mich …, inzwischen …",
          "An deiner Stelle würde ich …",
          "Was mir sehr geholfen hat, war …",
          "Wie ist das denn bei dir?",
        ],
      },
    ],
    fehler: [
      [
        "Ich will mich beschweren, weil das Essen war spät.",
        "Ich möchte mich beschweren, weil das Essen zu spät geliefert wurde.",
        "Nach „weil“ steht das Verb am Ende; „möchte“ ist höflicher als „will“.",
      ],
      [
        "Hallo Frau Hoffmann, sorry für das Problem!",
        "Sehr geehrte Frau Hoffmann, bitte entschuldigen Sie das Versehen.",
        "Kundenkorrespondenz: formelle Anrede, kein „sorry“.",
      ],
      [
        "Kannst du uns bitte die Unterlagen schicken?",
        "Könnten Sie uns bitte die Unterlagen schicken?",
        "Kunden und Vorgesetzte siezen; Konjunktiv II wirkt höflich.",
      ],
      [
        "Meine Chefin sagt, ich soll Ihnen 25 % geben.",
        "Als Entschuldigung erhalten Sie 25 % Nachlass auf die Rechnung.",
        "Interne Anweisungen nicht wörtlich weitergeben – du schreibst im Namen der Firma.",
      ],
      [
        "Wir geben Rabatt. Wir schicken neue Rechnung. Wir hoffen, Sie sind zufrieden.",
        "Sie erhalten 25 % Nachlass; die neue Rechnung senden wir Ihnen nächste Woche zu.",
        "B2 heißt: Sätze verbinden, Artikel nicht weglassen, Wiederholungen vermeiden.",
      ],
      [
        "Wegen dem Stau kam der Fahrer später.",
        "Wegen des Staus kam der Fahrer später.",
        "In formellen Texten „wegen“ mit Genitiv.",
      ],
      [
        "Homeoffice ist gut und schlecht.",
        "Homeoffice hat aus meiner Sicht sowohl Vorteile als auch Nachteile.",
        "Zweiteilige Konnektoren und genauer Wortschatz zeigen B2-Niveau.",
      ],
      [
        "Ich bin einverstanden mit dir.",
        "Ich bin mit dir einverstanden. / Da stimme ich dir zu.",
        "„mit + Dativ“ steht vor „einverstanden“.",
      ],
      [
        "Herr L. hat angerufen. Heizung kaputt.",
        "Herr Lindner (Hausverwaltung): Heizung Breite Str. 17 ausgefallen – heute Techniker schicken, Rückruf 0172/…",
        "Telefonnotiz: Stichpunkte ja, aber mit Namen, Adresse, Nummer und Auftrag.",
      ],
      [
        "Ich denke, dass Vier-Tage-Woche ist besser.",
        "Ich denke, dass die Vier-Tage-Woche besser ist.",
        "Nach „dass“ Verb ans Ende; Artikel nicht vergessen.",
      ],
    ],
    plan: [
      {
        w: "Woche 1",
        tasks: [
          "Prüfungsaufbau kennenlernen: diese Simulation einmal ohne Zeitdruck durchsehen",
          "Lesen Teil 1 und 2: zwei Übungen, die Kernaussage jedes Textes in einem Satz sagen",
          "Redemittel „Kundenbeschwerde“ lernen und eine Antwort schreiben",
          "Sprechen Teil 1A: zu zwei Themen je 2 Minuten sprechen und aufnehmen",
          "Konnektoren-Liste anlegen (weil, obwohl, damit, falls, sowie …)",
        ],
      },
      {
        w: "Woche 2",
        tasks: [
          "Lesen Teil 3 und 4: Protokolle lesen, Kürzel am Rand üben",
          "Hören Teil 1 und 2: jeden Tag einen Podcast oder ein Gespräch, Meinungen notieren",
          "Telefonnotiz: drei Anrufbeantworter-Nachrichten (z. B. von Kolleginnen gesprochen) mitschreiben",
          "Sprachbausteine: 20 feste Wendungen aus Geschäftsbriefen lernen",
          "Sprechen Teil 2 mit Lernpartner: zwei Gespräche unter Kollegen spielen",
        ],
      },
      {
        w: "Woche 3",
        tasks: [
          "Forumsbeitrag: zwei Texte zu je einem Thema schreiben und korrigieren lassen",
          "Hören Teil 3 und 4: Präsentationen und Telefonnachrichten, Zahlen mitschreiben",
          "Sprechen Teil 3: drei Probleme diskutieren und sich jedes Mal einigen",
          "Fehlerliste durchgehen: eigene typische Fehler notieren",
          "Lesen und Schreiben komplett in 20 Minuten üben",
        ],
      },
      {
        w: "Woche 4",
        tasks: [
          "Komplette Simulation mit Zeit (schriftlicher Teil an einem Vormittag)",
          "Ergebnisse auswerten: schwächste Fertigkeit gezielt üben (mind. 24 Punkte nötig!)",
          "Sprechen: ganze mündliche Prüfung mit Partner/in durchspielen",
          "Checklisten für Kundenantwort und Telefonnotiz auswendig können",
          "Am Tag vor der Prüfung: nur wiederholen, ausreichend schlafen, Ausweis bereitlegen",
        ],
      },
    ],
  },
};
