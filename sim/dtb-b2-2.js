/* DTB B2 – Modelltest 2. Eigene Übungsaufgaben im Stil der Prüfung (Format: tools/sim/SCHEMA.md). */
(() => {
const MAILBOX = [{ s: 'f', t: 'Guten Tag, hier spricht Claudia Reinhardt von der Kita Sonnenschein in Gelsenkirchen-Buer. Ich hätte gern Herrn Demir gesprochen, aber ich erreiche ihn leider nicht, deshalb spreche ich Ihnen das jetzt auf. Es geht um unseren Auftrag, die Malerarbeiten in den Gruppenräumen. Die sollten ja eigentlich in den Herbstferien stattfinden, also ab dem zwanzigsten Oktober. Jetzt haben wir aber erfahren, dass in dieser Zeit die Notbetreuung in genau diesen Räumen stattfinden muss. Wir müssten die Arbeiten also verschieben, am liebsten auf die Weihnachtsferien, vom dreiundzwanzigsten Dezember bis zum dritten Januar. Da ist die Kita komplett geschlossen. Wichtig ist noch: Wir brauchen unbedingt Farbe ohne Lösungsmittel, wegen der Kinder, das hatten wir ja schon besprochen. Und den Schlüssel bekommt Ihr Team dann beim Hausmeister, Herrn Pohl, unter null zwei null neun, vier vier, sieben eins, null drei. Ich wiederhole: null zwei null neun, vier vier, sieben eins, null drei. Bitte rufen Sie mich bis Freitag zurück, ob das klappt, sonst müssten wir uns leider eine andere Firma suchen. Meine Nummer ist null zwei null neun, vier vier, sieben eins, null null. Vielen Dank und auf Wiederhören.' }];
(window.SIM = window.SIM || {})['dtb-b2-2'] = {
  id: 'dtb-b2-2', title: 'DTB B2 – Deutsch-Test für den Beruf (Modelltest 2)', short: 'DTB B2 · Test 2', provider: 'telc', level: 'B2',
  intro: 'Der zweite komplette Übungstest für den DTB B2 – mit neuen Aufgaben aus Büro, Handwerk, Gesundheit, Handel und Logistik.',
  rule: 'dtb',
  skills: { lesen: { label: 'Lesen', max: 60 }, hoeren: { label: 'Hören', max: 60 }, schreiben: { label: 'Schreiben', max: 60 }, sprechen: { label: 'Sprechen', max: 60 } },
  sections: [
    { id: 'lesen', title: 'Lesen', minutes: 45, note: 'Vier Teile. Du markierst deine Lösungen direkt. Teil dir die Zeit ein: ca. 10–12 Minuten pro Teil.', parts: [
      {
        "title": "Lesen Teil 1: Informationen zum Arbeitsmarkt",
        "skill": "lesen",
        "pts": 3,
        "instr": "Sie lesen eine Online-Zeitung mit Wirtschaftsthemen und möchten Ihren Bekannten passende Artikel schicken. Welcher Artikel (a–h) passt zu welcher Person (1–5)? Jeden Artikel können Sie nur einmal verwenden. Drei Artikel bleiben übrig.",
        "material": [
          {
            "h": "a) Der Vertreter klingelt nicht mehr",
            "t": "Früher kam er zum Kaffee und ging mit einer Unterschrift. Heute schließen gerade Jüngere ihre Verträge in wenigen Minuten auf dem Handy ab. Für viele Agenturen wird das zum Problem. Drei Versicherungsvermittler berichten, womit sie ihre Stammkundschaft trotzdem …"
          },
          {
            "h": "b) Nur mal schauen kostet",
            "t": "Zwanzig Minuten Beratung, vier Modelle ausprobiert, und bestellt wird abends vom Sofa aus. Ein Sporthändler verlangt deshalb seit dem Frühjahr eine Gebühr, die er beim Einkauf verrechnet. Ob das die Leute abschreckt und welche anderen Wege es gibt, …"
          },
          {
            "h": "c) Treue hat ihren Preis",
            "t": "Hier zehn Cent gespart, dort ein Kaffee gratis: Mit Karten und Apps wollen Supermärkte und Drogerien ihre Kundschaft an sich binden. Im Gegenzug erfahren sie genau, was im Einkaufswagen liegt. Ein Verbraucherschützer hat nachgerechnet, für wen sich das Punktesammeln lohnt und …"
          },
          {
            "h": "d) Was im Ernstfall wirklich zählt",
            "t": "Ein Rohrbruch über Nacht, ein Sturz vor der Ladentür: Schon ein einziger Vorfall kann einen jungen Betrieb ruinieren. Doch nicht jeder Vertrag, den man Gründern anbietet, ist sinnvoll. Unsere Übersicht zeigt, worauf man nicht verzichten sollte und was …"
          },
          {
            "h": "e) Nach dem Auflegen tief durchatmen",
            "t": "Vorwürfe, Beschimpfungen, sogar Drohungen: Im Kundendienst ist der Ton rauer geworden. Eine Arbeitspsychologin zeigt einfache Übungen, mit denen man Abstand gewinnt, und sagt, wann man ein Gespräch beenden darf. Auch die Arbeitgeber sieht sie in der Pflicht, denn …"
          },
          {
            "h": "f) Zurück an den Absender",
            "t": "Drei Größen bestellt, zwei wieder eingepackt: Rücksendungen kosten Onlinehändler viel Geld, und nicht alles lässt sich noch einmal verkaufen. Mit genaueren Maßtabellen und kurzen Videos wollen einige Anbieter nun gegensteuern. Erste Erfahrungen zeigen allerdings, dass …"
          },
          {
            "h": "g) Die Akte, die sich selbst bearbeitet",
            "t": "Ein Foto vom kaputten Fahrrad, drei Minuten Wartezeit, Geld überwiesen: Kleine Fälle regelt bei manchen Versicherern inzwischen ein Programm. Menschen prüfen nur noch, was kompliziert oder verdächtig ist. Was das für die Belegschaft bedeutet und welche Aufgaben neu …"
          },
          {
            "h": "h) Vom Kleiderständer an den Verhandlungstisch",
            "t": "Welche Jacken hängen nächsten Herbst in den Läden? Das entscheiden Fachleute in der Zentrale, die selten selbst jemanden bedienen. Einige haben aber genau so angefangen. Zwei Frauen erzählen, wie ihnen der Aufstieg gelang und welche Fortbildung …"
          }
        ],
        "opts": [
          "a) Der Vertreter klingelt nicht mehr",
          "b) Nur mal schauen kostet",
          "c) Treue hat ihren Preis",
          "d) Was im Ernstfall wirklich zählt",
          "e) Nach dem Auflegen tief durchatmen",
          "f) Zurück an den Absender",
          "g) Die Akte, die sich selbst bearbeitet",
          "h) Vom Kleiderständer an den Verhandlungstisch"
        ],
        "items": [
          {
            "q": "Milena verkauft in einem Modehaus und würde künftig lieber über das Sortiment mitentscheiden.",
            "a": 7,
            "why": "Im Artikel geht es um Menschen, die früher selbst bedient haben und heute festlegen, was verkauft wird: „Einige haben aber genau so angefangen.“ In f geht es zwar auch um Kleidung, aber um Rücksendungen, nicht um den beruflichen Aufstieg."
          },
          {
            "q": "Duc eröffnet im Sommer eine Fahrradwerkstatt und möchte sich gegen finanzielle Risiken absichern.",
            "a": 3,
            "why": "Der Artikel nennt Gefahren für neue Betriebe und hilft bei der Auswahl von Versicherungen: „Unsere Übersicht zeigt, worauf man nicht verzichten sollte“. In g kommt nur ein kaputtes Fahrrad vor; dort geht es um die Arbeit bei Versicherern."
          },
          {
            "q": "Radmila hat ein Schuhgeschäft, in dem sich viele ausführlich informieren und dann nichts kaufen.",
            "a": 1,
            "why": "Genau dieses Verhalten beschreibt der Artikel: „Zwanzig Minuten Beratung, vier Modelle ausprobiert, und bestellt wird abends vom Sofa aus.“ In f geht es um Onlinehändler, die zu viel Ware zurückbekommen."
          },
          {
            "q": "Enrico prüft bei einer Versicherung Schadensmeldungen und fürchtet, dass Technik ihn bald ersetzt.",
            "a": 6,
            "why": "Der Artikel zeigt, dass solche Fälle schon automatisch bearbeitet werden: „Kleine Fälle regelt bei manchen Versicherern inzwischen ein Programm.“ In a geht es um den Verkauf von Versicherungen, nicht um die Bearbeitung von Schäden."
          },
          {
            "q": "Karim arbeitet an einer Hotline und kann nach Feierabend oft schlecht abschalten.",
            "a": 4,
            "why": "Der Artikel nennt „einfache Übungen, mit denen man Abstand gewinnt“, wenn Gespräche am Telefon belasten. In g geht es auch um Beschäftigte, aber um neue Technik bei Versicherern und nicht um Erholung nach der Arbeit."
          }
        ]
      },
      {
        "title": "Lesen Teil 2: Anweisungen verstehen",
        "skill": "lesen",
        "pts": 3,
        "instr": "Sie sind neu bei der Handelskette „Tischlein & Truhe“ und lesen zwei Texte aus der Willkommensmappe. Zu jedem Text gibt es zwei Aufgaben. Entscheiden Sie, ob die Aussage richtig oder falsch ist und welche Ergänzung (a, b oder c) am besten passt.",
        "material": [
          {
            "h": "Text 1: Umgang mit Kundendaten",
            "t": "In unseren Filialen erhalten Sie täglich Namen, Adressen und Telefonnummern von Kundinnen und Kunden, etwa bei Bestellungen, Lieferungen oder Reklamationen. Erfragen Sie nur die Angaben, die für den jeweiligen Vorgang nötig sind, und tragen Sie diese direkt in das Kassensystem ein. Notizen auf Papier sind nur zulässig, wenn das System ausgefallen ist. Übertragen Sie die Angaben in diesem Fall noch am selben Tag und werfen Sie den Zettel anschließend in den verschlossenen Datenschutzbehälter, nicht in den Papierkorb.\nAm Telefon geben wir grundsätzlich keine Auskünfte. Eine Ausnahme gilt, wenn die anrufende Person die Bestellnummer und die angegebene Postleitzahl nennen kann. Dann dürfen Sie den Stand der Bestellung mitteilen, jedoch keine weiteren Daten. Anfragen von Behörden, zum Beispiel von der Polizei, beantwortet ausschließlich die Filialleitung.\nMöchte jemand wissen, welche Daten wir über ihn gespeichert haben, nehmen Sie den Wunsch schriftlich auf und schicken ihn noch am selben Tag an unsere Datenschutzbeauftragte, Frau Tavares (datenschutz@tischlein-truhe.example). Nur sie bearbeitet solche Anfragen. Haben Sie versehentlich Daten an die falsche Person weitergegeben, melden Sie dies sofort Frau Tavares und Ihrer Filialleitung, auch wenn vermutlich kein Schaden entstanden ist."
          },
          {
            "h": "Text 2: Personalkauf und Geschenke",
            "t": "Nach Ablauf der Probezeit erhalten alle Beschäftigten, auch Teilzeitkräfte und Auszubildende, 15 Prozent Rabatt auf unser Sortiment. Ausgenommen sind Geschenkgutscheine und bereits reduzierte Ware. Der Rabatt gilt für Ihren eigenen Bedarf und für Personen, die mit Ihnen in einem Haushalt leben. Für andere Verwandte oder für Freunde dürfen Sie nicht vergünstigt einkaufen; auch der Weiterverkauf ist untersagt. Ihre eigenen Einkäufe kassieren Sie nie selbst, sondern bitten eine Kollegin oder einen Kollegen darum. Einkaufen können Sie vor oder nach der Arbeit sowie in der Pause.\nKleine Aufmerksamkeiten von Kundinnen und Kunden, etwa eine Packung Pralinen, dürfen Sie bis zu einem Wert von 15 Euro annehmen. Wertvollere Geschenke lehnen Sie freundlich ab. Ist das nicht möglich, weil etwas zum Beispiel mit der Post gekommen ist, geben Sie es bei der Filialleitung ab. Die Personalabteilung entscheidet dann, welcher sozialen Einrichtung es gespendet wird. Bargeld dürfen Sie unabhängig von der Höhe nicht annehmen. Bei Lieferanten gelten strengere Regeln: Von ihnen nehmen Sie weder Geschenke noch Einladungen an, auch keine Kleinigkeiten."
          }
        ],
        "items": [
          {
            "q": "Text 1: Unter bestimmten Umständen darf man Kundendaten zunächst auf Papier notieren.",
            "opts": [
              "Richtig",
              "Falsch"
            ],
            "a": 0,
            "why": "Es gibt eine Ausnahme: „Notizen auf Papier sind nur zulässig, wenn das System ausgefallen ist.“ Im Normalfall trägt man die Daten direkt in das Kassensystem ein."
          },
          {
            "q": "Text 1: Fragt ein Kunde, welche Daten über ihn gespeichert sind, …",
            "opts": [
              "beantwortet die Filialleitung seine Frage schriftlich.",
              "leitet man sein Anliegen an die zuständige Stelle weiter.",
              "braucht man für die Auskunft seine Bestellnummer."
            ],
            "a": 1,
            "why": "Man schickt den Wunsch „noch am selben Tag an unsere Datenschutzbeauftragte“. Die Filialleitung ist für Anfragen von Behörden zuständig, die Bestellnummer braucht man nur bei Fragen zum Stand einer Bestellung."
          },
          {
            "q": "Text 2: Für ihre Eltern, die eine eigene Wohnung haben, können Beschäftigte mit Rabatt einkaufen.",
            "opts": [
              "Richtig",
              "Falsch"
            ],
            "a": 1,
            "why": "Der Rabatt gilt nur für den eigenen Bedarf und für Personen, „die mit Ihnen in einem Haushalt leben“. Eltern mit eigener Wohnung gehören zu den anderen Verwandten, für die er nicht gilt."
          },
          {
            "q": "Text 2: Schickt eine Kundin ein teures Geschenk per Post in die Filiale, …",
            "opts": [
              "übergibt man es der Filialleitung.",
              "sendet man es freundlich zurück.",
              "darf man es mit Erlaubnis der Personalabteilung behalten."
            ],
            "a": 0,
            "why": "Kommt etwas Wertvolles mit der Post, gilt: „geben Sie es bei der Filialleitung ab“. Die Personalabteilung entscheidet nur, wohin das Geschenk gespendet wird; behalten darf man es nicht."
          }
        ]
      },
      {
        "title": "Lesen Teil 3: Arbeitsbedingungen",
        "skill": "lesen",
        "pts": 3,
        "instr": "Sie lesen in einem Online-Forum Fragen zu Arbeitsbedingungen. Welche Antwort (a–f) passt zu welcher Frage (1–4)? Jede Antwort können Sie nur einmal verwenden. Für eine Frage gibt es keine passende Antwort. Markieren Sie dort x.",
        "material": [
          {
            "h": "a) Antwort von Kieselstein",
            "t": "Für jeden Sonntag, an dem du im Laden stehst, bekommst du einen freien Tag als Ersatz, und zwar innerhalb von zwei Wochen. Außerdem müssen mindestens 15 Sonntage im Jahr für dich frei bleiben. Ob es zusätzlich Geld gibt, steht im Arbeits- oder Tarifvertrag. Schau dort mal nach."
          },
          {
            "h": "b) Antwort von Paulchen",
            "t": "Nein, so einfach geht das nicht. Normalerweise sollst du die Tage vor deinem Ausscheiden nehmen. Wenn das nicht mehr klappt, weil zu viel los ist, muss die Firma sie dir auszahlen. Schreib ihr am besten kurz, wie viele Tage noch offen sind, und prüf dann deine letzte Abrechnung."
          },
          {
            "h": "c) Antwort von Frau_Holle",
            "t": "In den ersten Monaten kann es schnell gehen: Bis zum letzten Tag der Probezeit können beide Seiten kündigen, meistens mit einer Frist von zwei Wochen. Einen Grund muss dein Chef dir dabei nicht nennen. Eine Mail reicht aber nicht, die Kündigung muss auf Papier kommen und unterschrieben sein."
          },
          {
            "h": "d) Antwort von Schreibtischlampe",
            "t": "Da kannst du beruhigt sein. Ein unbefristeter Vertrag gilt auch ohne Unterschrift auf Papier. Die wichtigsten Bedingungen darf dir die Firma in deiner Branche als Datei schicken, wenn du sie speichern und ausdrucken kannst. Willst du sie trotzdem unterschrieben auf Papier haben, dann verlang das einfach. Das steht dir zu."
          },
          {
            "h": "e) Antwort von Mira_K",
            "t": "Sag in der Firma möglichst früh Bescheid. Erst dann kann deine Chefin Rücksicht nehmen, zum Beispiel beim Heben von schweren Kartons. In den letzten sechs Wochen vor dem Termin musst du nicht mehr arbeiten, in den acht Wochen nach der Geburt darfst du es gar nicht. Geld bekommst du in dieser Zeit trotzdem."
          },
          {
            "h": "f) Antwort von Himbeereis",
            "t": "Bei einem wäre das so, bei zweien leider nicht. Neben einer Hauptstelle bleibt nur der erste Minijob weitgehend abgabenfrei. Der nächste wird mit deiner Hauptstelle zusammengerechnet, also gehen davon Beiträge ab. Rechne vorher aus, ob sich das für dich noch lohnt. Und frag, ob du ihn melden musst."
          }
        ],
        "opts": [
          "a) Antwort von Kieselstein",
          "b) Antwort von Paulchen",
          "c) Antwort von Frau_Holle",
          "d) Antwort von Schreibtischlampe",
          "e) Antwort von Mira_K",
          "f) Antwort von Himbeereis",
          "x) keine passende Antwort"
        ],
        "items": [
          {
            "q": "Danuta: Ich arbeite 25 Stunden pro Woche bei einem Optiker und helfe seit einem Jahr samstags für wenig Geld in einer Bäckerei aus. Davon wird mir kaum etwas abgezogen. Jetzt könnte ich sonntags noch in einem Museumscafé anfangen, auch auf Minijob-Basis. Bleibt von diesem Lohn dann genauso viel übrig?",
            "a": 5,
            "why": "Danuta hätte neben der Hauptstelle zwei Minijobs. Dazu steht in f: „Der nächste wird mit deiner Hauptstelle zusammengerechnet, also gehen davon Beiträge ab.“ Antwort a spricht zwar über Sonntage, sagt aber nichts zu den Abzügen."
          },
          {
            "q": "Theo: Hallo, ich bin seit fünf Monaten in einem Möbelhaus, im Vertrag stehen sechs Monate Probezeit. Im Herbst war ich nach einem Unfall vier Wochen krank. Mein Chef meint nun, dass sich meine Probezeit dadurch automatisch um diese vier Wochen verlängert. Hat er recht?",
            "a": 6,
            "why": "Theo möchte wissen, ob die Probezeit durch seine Krankheit länger wird. Antwort c hat zwar das gleiche Thema, erklärt aber nur, wie man „Bis zum letzten Tag der Probezeit“ kündigen kann. Zur Verlängerung sagt niemand etwas."
          },
          {
            "q": "Defne: Vor zwei Wochen habe ich in einem Versicherungsbüro angefangen, zum Glück unbefristet. Meinen Vertrag habe ich nur als PDF per Mail bekommen, niemand hat etwas unterschrieben. Meine Mutter findet das unseriös und sagt, ohne Papier hätte ich nichts in der Hand. Muss ich mir Sorgen machen?",
            "a": 3,
            "why": "Antwort d beruhigt Defne: „Ein unbefristeter Vertrag gilt auch ohne Unterschrift auf Papier.“ In c geht es ebenfalls um Mail und Papier, aber dort ist die Kündigung gemeint, nicht der Vertrag."
          },
          {
            "q": "Gregor: Ende März höre ich in meiner Firma auf, ich habe selbst gekündigt. Acht Urlaubstage habe ich noch. Weil gerade zwei Leute fehlen, lässt mich meine Chefin vorher aber nicht mehr weg. Sie sagt, die Tage seien dann eben verloren. Stimmt das?",
            "a": 1,
            "why": "Antwort b widerspricht der Chefin: Wenn der Urlaub vor dem letzten Arbeitstag nicht mehr möglich ist, „muss die Firma sie dir auszahlen“. In c geht es zwar um Kündigungen, aber nicht um offene Urlaubstage."
          }
        ]
      },
      {
        "title": "Lesen Teil 4: Aufgaben und Aufgabenverteilung",
        "skill": "lesen",
        "pts": 3,
        "instr": "Lesen Sie das Protokoll und die Aufgaben 1–5. Welche Ergänzung (a, b oder c) passt am besten?",
        "material": [
          {
            "h": "Protokoll: Umbau der Filiale Hafenstraße – Hellkamp Märkte GmbH",
            "t": "Datum: Donnerstag, 14. Januar 2027, 10:00–11:45 Uhr, Zentrale, Raum 2\nTeilnehmende: Ferhat Doğan (FD), Leitung Vertrieb (Sitzungsleitung); Annika Thorwald (AT), Leitung Bau und Einrichtung; Chukwudi Nwosu (CN), Leitung IT; Beata Lisowska (BL), Leitung Personal; Jonte Maibaum (JM), Leitung der Filiale Hafenstraße\nProtokoll: Silke Renner (SR), Leitung Marketing\n\nTOP 1: Zeitplan für den Umbau\nAT berichtet, dass der Umbau der Filiale Hafenstraße nicht wie geplant am 1. März, sondern erst am 5. April beginne. Die Genehmigung liege zwar vor, der Hersteller könne die neuen Kühlregale aber nicht früher liefern. In den ersten vier Wochen werde nur eine Hälfte der Verkaufsfläche gesperrt, der Verkauf laufe in der anderen weiter. Ab dem 3. Mai müsse die Filiale ganz schließen. Die Wiedereröffnung sei für Donnerstag, den 20. Mai, vorgesehen.\n\nTOP 2: Selbstbedienungskassen\nCN erklärt, dass vier Selbstbedienungskassen zwei der fünf bisherigen Kassen ersetzen sollen. An zwei der neuen Geräte könne man auch bar bezahlen. In der Testfiliale habe die Waage anfangs oft Fehler gemeldet, der Hersteller habe die Software inzwischen verbessert. JM gibt zu bedenken, dass viele ältere Kunden Wert auf persönliche Bedienung legten. Alle sind sich einig, dass während der gesamten Öffnungszeit mindestens eine Kasse mit Personal besetzt sein muss. Den Vorschlag von CN, für das Selbstscannen einen kleinen Rabatt zu geben, lehnt FD ab, weil dies Stammkunden verärgern könne.\n\nTOP 3: Personaleinsatz\nBL betont, dass wegen des Umbaus niemand seine Stelle verliere. Der Betriebsrat sei informiert. Solange die Filiale geschlossen sei, würden die 23 Beschäftigten grundsätzlich in den Nachbarfilialen eingesetzt. Wer in dieser Zeit lieber Urlaub nehmen oder Überstunden abbauen wolle, könne dies freiwillig tun. Entstehen durch den Einsatz höhere Fahrtkosten, werden diese auf Antrag vom Unternehmen übernommen. JM fragt die Wünsche in Einzelgesprächen ab und schickt BL bis zum 26. Februar eine Übersicht. Auf dieser Grundlage erstellt BL den Einsatzplan.\n\nTOP 4: Schulungen\nCN weist darauf hin, dass der Hersteller zunächst nur eine Online-Schulung angeboten habe. Diese sei in der Testfiliale als zu theoretisch kritisiert worden. Nun komme am 18. und 19. Mai eine Trainerin des Herstellers in die Filiale und schule das gesamte Team direkt an den neuen Geräten. Da höchstens acht Personen gleichzeitig teilnehmen können, bildet JM drei Gruppen. BL ergänzt, dass es dabei nicht nur um die Technik gehen dürfe. Das Personal müsse auch wissen, wie man mit ungeduldigen Kunden umgehe. Dazu bereitet sie eine kurze Übung vor, die jede Gruppe am Ende der Schulung macht.\n\nTOP 5: Information der Kundschaft\nSR stellt Plakate und einen Flyer vor. Beides soll ab Mitte März in der Filiale zu sehen sein. AT prüft vor dem Druck, ob alle Termine stimmen. JM wünscht sich zusätzlich eine Liste mit Antworten auf häufige Fragen, damit alle dasselbe sagen. SR liefert sie bis zum 12. März. Außerdem schlägt SR vor, die Wiedereröffnung gleich am 20. Mai groß zu feiern. CN rät davon ab: Bei neuer Technik müsse man in den ersten Tagen mit Störungen rechnen. FD entscheidet, dass die Filiale am 20. Mai ohne Programm öffnet und das Fest am Samstag, dem 5. Juni, stattfindet.\n\nTOP 6: Verschiedenes\nJM teilt mit, dass die Bäckerei im Eingangsbereich während der Schließung gern einen Verkaufswagen auf dem Parkplatz aufstellen würde. AT klärt bis zur nächsten Sitzung, ob dafür eine Erlaubnis nötig ist. Die nächste Besprechung findet am Donnerstag, dem 11. Februar, um 10:00 Uhr statt."
          }
        ],
        "items": [
          {
            "q": "Der Umbau beginnt später als geplant, weil …",
            "opts": [
              "die Genehmigung noch fehlt.",
              "Teile der Einrichtung nicht rechtzeitig kommen.",
              "die Filiale im März nicht schließen kann."
            ],
            "a": 1,
            "why": "Der Grund steht in TOP 1: „der Hersteller könne die neuen Kühlregale aber nicht früher liefern“. Die Genehmigung ist dagegen schon da, und von einer Schließung im März ist keine Rede."
          },
          {
            "q": "Nach dem Umbau können Kunden in der Filiale …",
            "opts": [
              "jederzeit auch bei einem Menschen bezahlen.",
              "mit Bargeld nur noch an den besetzten Kassen bezahlen.",
              "etwas sparen, wenn sie ihre Waren selbst scannen."
            ],
            "a": 0,
            "why": "Alle sind sich einig, „dass während der gesamten Öffnungszeit mindestens eine Kasse mit Personal besetzt sein muss“. Bar bezahlen kann man auch an zwei der neuen Geräte, und den Rabatt hat Herr Doğan abgelehnt."
          },
          {
            "q": "Während die Filiale geschlossen ist, …",
            "opts": [
              "müssen die Beschäftigten ihre Überstunden abbauen.",
              "bezahlen die Beschäftigten längere Arbeitswege selbst.",
              "arbeitet das Personal in der Regel an anderen Standorten."
            ],
            "a": 2,
            "why": "In TOP 3 steht, dass die Beschäftigten „grundsätzlich in den Nachbarfilialen eingesetzt“ werden. Überstunden kann man abbauen, das ist aber freiwillig; höhere Fahrtkosten übernimmt das Unternehmen."
          },
          {
            "q": "Frau Lisowska sorgt dafür, dass die Beschäftigten …",
            "opts": [
              "in drei Gruppen eingeteilt werden.",
              "die neuen Kassen zuerst online kennenlernen.",
              "auch den Umgang mit schwierigen Kunden trainieren."
            ],
            "a": 2,
            "why": "Ihr ist wichtig, dass das Personal weiß, „wie man mit ungeduldigen Kunden umgehe“, und dazu bereitet sie eine Übung vor. Die Gruppen (a) bildet Herr Maibaum, und die Online-Schulung (b) galt schon in der Testfiliale als zu theoretisch."
          },
          {
            "q": "Das Fest zur Wiedereröffnung …",
            "opts": [
              "findet am ersten Verkaufstag nach dem Umbau statt.",
              "wird später gefeiert, weil es anfangs technische Probleme geben könnte.",
              "wird verschoben, weil die Werbung nicht rechtzeitig fertig ist."
            ],
            "a": 1,
            "why": "Herr Nwosu warnt: „Bei neuer Technik müsse man in den ersten Tagen mit Störungen rechnen.“ Deshalb wird erst am 5. Juni gefeiert. Die Feier am 20. Mai war nur ein Vorschlag, und die Werbung ist schon ab Mitte März zu sehen."
          }
        ]
      }
    ] },
    { id: 'lesen-schreiben', title: 'Lesen und Schreiben', minutes: 20, note: 'Erst die beiden Texte lesen und die Aufgaben 1–2 lösen, dann die Antwort-E-Mail schreiben. Plane ca. 5 Minuten zum Lesen und 15 Minuten zum Schreiben ein.', parts: [
      { title: 'Lesen und Schreiben Teil 1: Kundenbeschwerde verstehen', skill: 'lesen', pts: 3,
        instr: 'Sie arbeiten im Kundenservice der Firma Möbelhaus Wohnwelt in Dortmund. Lesen Sie die E-Mail eines Kunden und die Nachricht Ihres Chefs. Welche Lösung (a, b oder c) ist richtig?',
        material: [
          { h: 'E-Mail des Kunden', t: 'Von: Dr. Stefan Brückner, Zahnarztpraxis Brückner\nAn: Möbelhaus Wohnwelt, Kundenservice\nBetreff: Lieferung Wartezimmermöbel – Auftrag 2026-3341\n\nSehr geehrte Damen und Herren,\n\nam 14. Oktober sollten Sie die neuen Möbel für unser Wartezimmer liefern und aufbauen: zwölf Stühle, zwei Sitzbänke und einen Tisch. Vereinbart war die Lieferung zwischen 8 und 10 Uhr, damit wir vor der Sprechstunde fertig sind. Ihre Monteure kamen jedoch erst um 11:30 Uhr, als das Wartezimmer schon voller Patienten war. Der Aufbau musste daher während der Sprechstunde stattfinden, was sehr störend war.\n\nAußerdem haben Sie statt der bestellten anthrazitfarbenen Stühle hellgraue geliefert. Diese passen überhaupt nicht zu unserer Einrichtung.\n\nIch erwarte eine Lösung und eine Erklärung.\n\nMit freundlichen Grüßen\nDr. Stefan Brückner' },
          { h: 'Nachricht des Chefs', t: 'Bitte beantworten Sie die Beschwerde von Dr. Brückner heute noch – in meinem Namen.\n– Entschuldigung für beides!\n– Verspätung: Unfall auf der A40, Monteure standen im Stau. Leider hat niemand die Praxis informiert – das darf nicht passieren.\n– Falsche Farbe: Fehler im Lager, Etiketten vertauscht\n– Lösung: Austausch gegen anthrazit, Lieferung Samstag, 8 Uhr (Praxis geschlossen) – Termin bestätigen lassen\n– als Entschuldigung: 15 % Rabatt auf den Gesamtpreis\n– Rückfragen: direkt an mich, 0171 39200 34\nJ. Hoffmeister, Leitung Kundenservice' }
        ],
        items: [
          { q: 'Worüber beschwert sich Dr. Brückner?', opts: ['über die späte Lieferung und die falsche Farbe der Stühle', 'über beschädigte Möbel und eine zu hohe Rechnung', 'über unfreundliche Monteure und fehlende Teile'], a: 0, why: 'Die Monteure kamen um 11:30 statt zwischen 8 und 10 Uhr, und die Stühle waren hellgrau statt anthrazit.' },
          { q: 'Was bietet das Möbelhaus an?', opts: ['Die Stühle werden in der nächsten Woche während der Sprechstunde getauscht.', 'Dr. Brückner bekommt den vollen Preis zurück.', 'Die Stühle werden an einem Samstag getauscht, und es gibt einen Rabatt.'], a: 2, why: '„Austausch …, Lieferung Samstag, 8 Uhr“ und „15 % Rabatt auf den Gesamtpreis“.' }
        ] },
      { kind: 'write', title: 'Lesen und Schreiben Teil 2: Antwort an den Kunden', skill: 'schreiben', pts: 16,
        instr: 'Schreiben Sie im Auftrag von Herrn Hoffmeister eine Antwort-E-Mail an Dr. Brückner. Setzen Sie alle Anweisungen Ihres Chefs um. Richtwert: ca. 100 Wörter (der offizielle Modelltest gibt keine Wortzahl vor). Achten Sie auf Anrede, Gruß und einen höflichen, professionellen Ton.',
        options: [{ h: 'Antwort an Dr. Brückner', situation: 'Sie arbeiten im Kundenservice vom Möbelhaus Wohnwelt. Dr. Brückner (Zahnarztpraxis) hat sich über die Lieferung der Wartezimmermöbel beschwert. Ihr Chef, Herr Hoffmeister, hat Ihnen Anweisungen gegeben.', task: 'Beantworten Sie die Beschwerde von Dr. Brückner im Namen von Herrn Hoffmeister.',
          points: ['Dank für die Rückmeldung und Entschuldigung für beide Probleme', 'Erklärung der Verspätung (Unfall, Stau, fehlende Information)', 'Erklärung der falschen Farbe (Fehler im Lager)', 'Angebot: Austausch am Samstag, 8 Uhr – Bitte um Bestätigung', '15 % Rabatt auf den Gesamtpreis', 'Kontaktmöglichkeit bei Rückfragen'],
          muster: 'Betreff: Ihre Beschwerde zum Auftrag 2026-3341\n\nSehr geehrter Herr Dr. Brückner,\n\nvielen Dank für Ihre E-Mail und Ihre offene Rückmeldung. Wir möchten uns ausdrücklich für beide Probleme entschuldigen.\n\nAm 14. Oktober gab es auf der A40 einen Unfall, und unsere Monteure standen im Stau. Leider hat niemand Ihre Praxis darüber informiert. Das hätte nicht passieren dürfen.\n\nDie falsche Farbe der Stühle ist auf einen Fehler in unserem Lager zurückzuführen: Dort wurden die Etiketten vertauscht.\n\nSelbstverständlich tauschen wir die Stühle gegen anthrazitfarbene aus. Wir schlagen vor, die Lieferung am Samstag um 8 Uhr durchzuführen, wenn Ihre Praxis geschlossen ist. Bitte bestätigen Sie uns kurz, ob dieser Termin für Sie passt.\n\nAls Entschuldigung erhalten Sie außerdem 15 % Rabatt auf den Gesamtpreis.\n\nBei Rückfragen erreichen Sie Herrn Hoffmeister direkt unter 0171 39200 34.\n\nMit freundlichen Grüßen\ni. A. Leyla Arslan\nMöbelhaus Wohnwelt, Kundenservice' }],
        minWords: 100,
        check: ['Betreff, formelle Anrede („Sehr geehrter Herr Dr. Brückner“) und passender Gruß (mit „i. A.“)', 'Dank und Entschuldigung für BEIDE Probleme', 'Verspätung erklärt (Unfall, Stau) und fehlende Information bedauert', 'Fehler im Lager erklärt (Etiketten vertauscht)', 'Austausch am Samstag, 8 Uhr, mit Bitte um Bestätigung', '15 % Rabatt genannt', 'Rückfragen: Herr Hoffmeister mit Telefonnummer', 'durchgehend Sie-Form, verbundene Sätze statt Stichpunkte'] }
    ] },
    { id: 'hoeren', title: 'Hören', minutes: 20, note: 'Lies vor jedem Hörtext die Aufgaben. Du hörst alle Teile nur einmal.', parts: [
      { title: 'Hören Teil 1: Arbeitsabläufe, Probleme, Vorschläge', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören drei kurze Gespräche unter Kolleginnen und Kollegen. Zu jedem Gespräch gibt es eine Aussage (richtig oder falsch) und eine Aufgabe (a, b oder c). Sie hören jedes Gespräch einmal.',
        audio: [
          { h: 'Gespräch 1 – in der Arztpraxis', lines: [
            { s: 'f', t: 'Du, Selin, das Kartenlesegerät an der Anmeldung funktioniert schon wieder nicht. Die Patienten stehen schon Schlange.' },
            { s: 'f2', t: 'Echt jetzt? Hast du das Kabel überprüft? Letztes Mal war es einfach locker.' },
            { s: 'f', t: 'Ja, hab ich. Das Kabel ist in Ordnung, das Gerät zeigt einfach nichts an.' },
            { s: 'f2', t: 'Okay. Dann nimm erst mal das Ersatzgerät, das liegt im Schrank im Labor, unterste Schublade. Und ich ruf gleich den Techniker an, die Firma ist ja ab acht erreichbar.' },
            { s: 'f', t: 'Und was mach ich mit den Patienten, die schon da sind?' },
            { s: 'f2', t: 'Die Karten von denen kannst du später einlesen. Schreib dir die Namen auf eine Liste.' }
          ] },
          { h: 'Gespräch 2 – in der Schreinerei', lines: [
            { s: 'm', t: 'Chef, ich hab ein Problem mit dem Auftrag für Familie Schäfer. Die Küchenplatte ist zwei Zentimeter zu kurz.' },
            { s: 'm2', t: 'Wie bitte? Wer hat denn gemessen?' },
            { s: 'm', t: 'Das war ich, vor drei Wochen. Ich hab die Zahlen wohl falsch notiert. Tut mir echt leid.' },
            { s: 'm2', t: 'Na ja, das passiert. Aber wir müssen das schnell lösen, die Schäfers wollen am Freitag einziehen. Bestell bitte heute noch eine neue Platte, und diesmal misst du zusammen mit Lukas noch mal nach. Zwei Leute, vier Augen.' },
            { s: 'm', t: 'Mach ich. Soll ich die Schäfers informieren?' },
            { s: 'm2', t: 'Nein, das übernehme ich selbst. Das ist Chefsache.' }
          ] },
          { h: 'Gespräch 3 – im Büro', lines: [
            { s: 'm', t: 'Frau Kowalczyk, haben Sie die Präsentation für die Kundenkonferenz morgen schon fertig?' },
            { s: 'f', t: 'Fast. Mir fehlen nur noch die Verkaufszahlen vom dritten Quartal. Die sollte Herr Engel schicken, aber er ist seit heute krank.' },
            { s: 'm', t: 'Hm. Haben Sie Zugriff auf seinen Ordner im Netzwerk?' },
            { s: 'f', t: 'Nein, leider nicht.' },
            { s: 'm', t: 'Dann frag ich Frau Wagner aus der Buchhaltung, die hat die Zahlen auch. Ich schick sie Ihnen in einer Stunde. Und bitte machen Sie die Folien nicht zu voll. Lieber weniger Text und mehr Grafiken.' },
            { s: 'f', t: 'In Ordnung, mach ich.' }
          ] }
        ],
        items: [
          { au: 0, q: 'Das Kartenlesegerät funktioniert nicht, weil das Kabel locker ist.', opts: ['Richtig', 'Falsch'], a: 1, why: '„Das Kabel ist in Ordnung, das Gerät zeigt einfach nichts an.“' },
          { au: 0, q: 'Was soll die Frau mit den wartenden Patienten machen?', opts: ['Sie nach Hause schicken.', 'Ihre Namen notieren und die Karten später einlesen.', 'Sie zum Labor schicken.'], a: 1, why: '„Die Karten … kannst du später einlesen. Schreib dir die Namen auf eine Liste.“' },
          { au: 1, q: 'Der Mann hat beim Messen einen Fehler gemacht.', opts: ['Richtig', 'Falsch'], a: 0, why: '„Ich hab die Zahlen wohl falsch notiert.“' },
          { au: 1, q: 'Was entscheidet der Chef?', opts: ['Der Mann soll die Familie Schäfer anrufen.', 'Die Familie soll später einziehen.', 'Eine neue Platte wird bestellt und zu zweit gemessen.'], a: 2, why: '„Bestell bitte heute noch eine neue Platte, und diesmal misst du zusammen mit Lukas noch mal nach.“' },
          { au: 2, q: 'Frau Kowalczyk kann die Zahlen selbst im Netzwerk finden.', opts: ['Richtig', 'Falsch'], a: 1, why: 'Sie hat keinen Zugriff auf den Ordner.' },
          { au: 2, q: 'Was rät der Mann für die Präsentation?', opts: ['Mehr Grafiken und weniger Text verwenden.', 'Die Zahlen vom zweiten Quartal nehmen.', 'Die Präsentation auf nächste Woche verschieben.'], a: 0, why: '„Lieber weniger Text und mehr Grafiken.“' }
        ] },
      { title: 'Hören Teil 2: Argumente', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören vier kurze Gespräche. Welcher Satz (a–f) passt zu welchem Gespräch? Zwei Sätze passen nicht. Sie haben jetzt eine Minute Zeit, die Sätze a–f zu lesen. Sie hören jedes Gespräch einmal.',
        audio: [
          { h: 'Gespräch 1 – im Logistikzentrum', lines: [
            { s: 'm2', t: 'Frau Mbeki, haben Sie kurz Zeit? Der neue Kollege, Herr Sørensen, stand heute Morgen zwanzig Minuten in der falschen Halle. Keiner hat ihm gesagt, wo er hinsoll.' },
            { s: 'f2', t: 'Oh nein. Ich hatte ihm doch den Plan per E-Mail geschickt.' },
            { s: 'm2', t: 'Ja, schon. Aber so ein Plan beantwortet halt keine Fragen. Wo ist der Pausenraum, wen ruf ich an, wenn der Scanner spinnt … Ich finde, jeder Neue sollte in den ersten Wochen einen festen Kollegen an der Seite haben. Einen, den er alles fragen kann, ohne sich dumm zu fühlen.' },
            { s: 'f2', t: 'Hm, das bindet aber auch Zeit.' },
            { s: 'm2', t: 'Am Anfang ein bisschen, klar. Aber wenn die Leute sich verloren fühlen, sind sie nach drei Monaten wieder weg. Und dann fangen wir ganz von vorne an.' },
            { s: 'f2', t: 'Da ist was dran. Würden Sie das bei Herrn Sørensen übernehmen?' }
          ] },
          { h: 'Gespräch 2 – in der Kita', lines: [
            { s: 'f', t: 'Anna, mir ist heute was Blödes passiert. Beim Mittagessen hätte ich dem kleinen Emil fast den Nachtisch mit Nüssen gegeben. Dabei hat er doch eine Allergie. Zum Glück hat Merve es noch gesehen.' },
            { s: 'f2', t: 'Oh, Mensch. Aber es ist ja nichts passiert. Musst du jetzt nicht an die große Glocke hängen.' },
            { s: 'f', t: 'Doch, ich will das in der Teamsitzung am Donnerstag ansprechen. Nicht, weil ich mich schlecht fühlen will. Aber wenn mir das passiert, kann das jedem passieren. Die Allergieliste hängt in der Küche, aber nicht im Gruppenraum. Vielleicht müssen wir da was ändern.' },
            { s: 'f2', t: 'Stimmt eigentlich. Wenn keiner was sagt, ändert sich auch nichts.' },
            { s: 'f', t: 'Genau. Lieber einmal kurz unangenehm als irgendwann ein echter Notfall.' }
          ] },
          { h: 'Gespräch 3 – in der Physiotherapie-Praxis', lines: [
            { s: 'm', t: 'Frau Kühn, das Telefon klingelt schon wieder. Ich bin heute schon dreimal aus der Behandlung gerannt.' },
            { s: 'f', t: 'Ich weiß, am Empfang ist es genauso. Die Hälfte der Anrufe sind Leute, die einfach nur einen Termin wollen.' },
            { s: 'm', t: 'Eben. Und genau deshalb sollten wir endlich die Terminbuchung über die Website anbieten. Die Patienten sehen dann selbst, wann was frei ist, und buchen auch abends um elf, wenn sie Zeit haben. Wir hätten mehr Ruhe für die Behandlung.' },
            { s: 'f', t: 'Und die älteren Patienten? Die buchen doch nicht im Internet.' },
            { s: 'm', t: 'Die können ja weiter anrufen. Aber wenn nur die Hälfte online bucht, sparen wir jeden Tag bestimmt eine Stunde.' },
            { s: 'f', t: 'Okay. Ich frag mal, was so ein Programm kostet.' }
          ] },
          { h: 'Gespräch 4 – in der Stadtverwaltung', lines: [
            { s: 'm2', t: 'Herr Osei, Sie essen ja schon wieder am Schreibtisch. Kommen Sie doch mit in die Kantine.' },
            { s: 'm', t: 'Ach, ich hab so viel auf dem Tisch. So kann ich nebenbei noch ein paar E-Mails lesen.' },
            { s: 'm2', t: 'Genau das meine ich. Das ist doch keine Pause. Sie schauen die ganze Zeit auf denselben Bildschirm, und um drei sind Sie todmüde. Eine halbe Stunde raus aus dem Büro, mit anderen reden, ein paar Schritte gehen – danach arbeiten Sie viel konzentrierter. Glauben Sie mir, ich hab das früher auch so gemacht wie Sie.' },
            { s: 'm', t: 'Hm. Na gut, heute komm ich mit. Aber nur eine halbe Stunde.' }
          ] }
        ],
        opts: ['a) Fehler sollte man offen ansprechen, damit sich etwas verbessern kann.', 'b) In der Pause sollte man den Arbeitsplatz verlassen, um sich wirklich zu erholen.', 'c) Im Sommer sollte die Arbeit früher am Morgen beginnen.', 'd) Neue Beschäftigte sollten am Anfang eine feste Ansprechperson bekommen.', 'e) Es lohnt sich, Geräte reparieren zu lassen, statt sofort neue zu kaufen.', 'f) Wenn man Termine online buchen kann, spart das allen Zeit.'],
        items: [
          { au: 0, q: 'Gespräch 1: Welcher Satz passt?', a: 3, why: 'Der Kollege: „jeder Neue sollte in den ersten Wochen einen festen Kollegen an der Seite haben“.' },
          { au: 1, q: 'Gespräch 2: Welcher Satz passt?', a: 0, why: 'Die Erzieherin will den Fehler im Team ansprechen: „Wenn keiner was sagt, ändert sich auch nichts.“' },
          { au: 2, q: 'Gespräch 3: Welcher Satz passt?', a: 5, why: 'Der Therapeut: „Terminbuchung über die Website anbieten … Wir hätten mehr Ruhe für die Behandlung.“' },
          { au: 3, q: 'Gespräch 4: Welcher Satz passt?', a: 1, why: 'Der Kollege: „Das ist doch keine Pause … Eine halbe Stunde raus aus dem Büro“.' }
        ] },
      { title: 'Hören Teil 3: Unternehmensinformationen', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören eine Präsentation am ersten Arbeitstag neuer Mitarbeiterinnen und Mitarbeiter. Welche Lösung (a, b oder c) ist richtig? Sie hören die Präsentation einmal.',
        audio: [{ h: 'Begrüßung bei Solartechnik Emscher', lines: [
          { s: 'm', t: 'Guten Morgen und herzlich willkommen bei Solartechnik Emscher! Mein Name ist Rainer Holtkamp, ich bin einer der beiden Geschäftsführer. Schön, dass Sie da sind – acht neue Kolleginnen und Kollegen auf einmal, das zeigt, wie sehr wir wachsen.' },
          { s: 'm', t: 'Kurz zu unserer Geschichte: Die Firma hat mein Vater zweitausendvier als ganz normalen Elektrobetrieb gegründet. Damals waren wir zu viert und haben vor allem Leitungen in Neubauten verlegt. Die erste Solaranlage haben wir zweitausendneun gebaut, eher aus Neugier. Heute machen Solaranlagen und Wärmepumpen fast neunzig Prozent unseres Umsatzes aus, und wir haben vierundsechzig Beschäftigte.' },
          { s: 'm', t: 'Ein paar praktische Dinge für Ihre erste Woche: Ihre Arbeitskleidung bekommen Sie heute Nachmittag im Lager bei Herrn Szymański. Bitte probieren Sie alles an, Umtauschen geht nur diese Woche. Die Montageteams starten jeden Morgen um sieben auf dem Hof. Wer im Büro arbeitet, hat Gleitzeit zwischen sieben und neun Uhr.' },
          { s: 'm', t: 'Was uns besonders wichtig ist: Sicherheit auf dem Dach. In den ersten zwei Wochen darf niemand von Ihnen allein auf ein Dach steigen, auch nicht, wenn Sie schon Erfahrung haben. Sie machen zuerst unsere interne Sicherheitsschulung, die ist am Donnerstag.' },
          { s: 'm', t: 'Und noch etwas Schönes zum Schluss: Jedes Jahr im Juni machen wir ein Sommerfest mit allen Familien. Und wer einen neuen Kollegen oder eine Kollegin für uns gewinnt, bekommt nach der Probezeit fünfhundert Euro Prämie. Also: Erzählen Sie ruhig, wie es Ihnen bei uns gefällt!' }
        ] }],
        items: [
          { q: '1. Wie hat die Firma angefangen?', opts: ['Als Hersteller von Solaranlagen.', 'Als kleiner Elektrobetrieb.', 'Als Firma für Wärmepumpen.'], a: 1, why: '„als ganz normalen Elektrobetrieb gegründet. Damals waren wir zu viert“.' },
          { q: '2. Was sollen die neuen Mitarbeiter mit der Arbeitskleidung machen?', opts: ['Sie in dieser Woche anprobieren, weil man sie nur jetzt umtauschen kann.', 'Sie selbst kaufen und die Rechnung abgeben.', 'Sie erst nach der Sicherheitsschulung abholen.'], a: 0, why: '„Bitte probieren Sie alles an, Umtauschen geht nur diese Woche.“' },
          { q: '3. Was gilt in den ersten zwei Wochen?', opts: ['Erfahrene Mitarbeiter dürfen allein auf Dächer steigen.', 'Alle arbeiten nur im Büro.', 'Niemand darf allein auf ein Dach steigen.'], a: 2, why: '„darf niemand von Ihnen allein auf ein Dach steigen, auch nicht, wenn Sie schon Erfahrung haben.“' },
          { q: '4. Wann bekommt man eine Prämie?', opts: ['Wenn man einen neuen Mitarbeiter für die Firma findet.', 'Wenn man die Probezeit besteht.', 'Wenn man beim Sommerfest hilft.'], a: 0, why: '„wer einen neuen Kollegen oder eine Kollegin für uns gewinnt, bekommt … fünfhundert Euro Prämie.“' }
        ] },
      { title: 'Hören Teil 4: Anliegen am Telefon', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören fünf Nachrichten auf dem Anrufbeantworter. Welche Lösung (a, b oder c) ist richtig? Sie hören jede Nachricht einmal.',
        audio: [
          { h: 'Nachricht 1', lines: [{ s: 'm', t: 'Guten Tag, hier spricht Henrik Vogel vom Großhandel Vogel und Söhne. Es geht um Ihre Bestellung von letzter Woche, die Kühlregale. Leider können wir nur drei statt fünf Regale liefern, die anderen zwei kommen erst Ende des Monats. Sie können natürlich auch die ganze Bestellung zusammen Ende des Monats bekommen, dann sparen Sie die zweite Lieferpauschale. Bitte teilen Sie mir bis Mittwoch mit, was Ihnen lieber ist.' }] },
          { h: 'Nachricht 2', lines: [{ s: 'f', t: 'Hallo, hier ist Doris Wendt aus der Personalabteilung. Ihr Antrag auf Bildungsurlaub für das Seminar im Februar ist genehmigt. Bitte reichen Sie nach dem Seminar die Teilnahmebescheinigung bei uns ein, sonst wird der Bildungsurlaub als normaler Urlaub gerechnet. Viel Spaß beim Seminar!' }] },
          { h: 'Nachricht 3', lines: [{ s: 'm', t: 'Hallo Frau Yıldırım, hier ist Tobias Kern, ich bin der neue Fahrer für die Tour Nord. Ich stehe hier vor der Firma Brandt, aber die Laderampe ist zu. Am Tor steht, dass Anlieferungen heute nur bis zwölf Uhr möglich sind, und es ist jetzt halb eins. Soll ich die Ware wieder mitbringen, oder können Sie bei Brandt anrufen, ob jemand aufmacht? Rufen Sie mich bitte schnell zurück.' }] },
          { h: 'Nachricht 4', lines: [{ s: 'f', t: 'Guten Morgen, hier spricht Praxis Doktor Lorenz, Betriebsärztin. Für Ihre Vorsorgeuntersuchung am Dienstag um neun Uhr müssen Sie bitte nüchtern kommen, also vorher nichts essen. Wasser trinken ist erlaubt. Bringen Sie bitte auch Ihren Impfpass mit. Falls Sie den Termin nicht wahrnehmen können, sagen Sie bitte spätestens am Freitag ab.' }] },
          { h: 'Nachricht 5', lines: [{ s: 'm', t: 'Hi, hier ist Marco aus der IT. Du hattest ja ein Problem mit deinem Laptop. Ich hab jetzt einen neuen für dich vorbereitet, den kannst du morgen ab zehn bei mir im Raum drei null fünf abholen. Bring bitte den alten mit und dein Ladekabel. Deine Dateien hab ich schon übertragen, du musst also nichts mehr sichern.' }] }
        ],
        items: [
          { au: 0, q: '1. Was soll der Kunde bis Mittwoch tun?', opts: ['Zwei Regale abbestellen.', 'Sagen, ob er alles zusammen oder in zwei Teilen geliefert bekommen möchte.', 'Die Lieferpauschale überweisen.'], a: 1, why: '„Bitte teilen Sie mir bis Mittwoch mit, was Ihnen lieber ist.“' },
          { au: 1, q: '2. Was muss die Mitarbeiterin nach dem Seminar tun?', opts: ['Eine Teilnahmebescheinigung abgeben.', 'Einen neuen Antrag stellen.', 'Ihren normalen Urlaub verschieben.'], a: 0, why: '„reichen Sie nach dem Seminar die Teilnahmebescheinigung bei uns ein“.' },
          { au: 2, q: '3. Welches Problem hat der Fahrer?', opts: ['Er hat die falsche Ware geladen.', 'Er findet die Firma Brandt nicht.', 'Er ist zu spät, und die Rampe ist geschlossen.'], a: 2, why: 'Anlieferungen nur bis zwölf Uhr, „und es ist jetzt halb eins“.' },
          { au: 3, q: '4. Was muss man vor der Untersuchung beachten?', opts: ['Man darf vorher nichts essen.', 'Man darf vorher nichts trinken.', 'Man muss bis Freitag den Termin bestätigen.'], a: 0, why: '„nüchtern kommen, also vorher nichts essen. Wasser trinken ist erlaubt.“' },
          { au: 4, q: '5. Was soll die Kollegin morgen mitbringen?', opts: ['Eine Sicherung ihrer Dateien.', 'Den alten Laptop und das Ladekabel.', 'Einen Antrag für den neuen Laptop.'], a: 1, why: '„Bring bitte den alten mit und dein Ladekabel.“' }
        ] }
    ] },
    { id: 'hoeren-schreiben', title: 'Hören und Schreiben', minutes: 5, note: 'Du hörst einen Anruf einmal. Löse Aufgabe 1 und schreib dann eine Telefonnotiz für deinen Kollegen. Mach dir schon beim Hören Notizen.', parts: [
      { title: 'Hören und Schreiben Teil 1: Anruf einer Kundin', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie arbeiten bei der Malerfirma Demir & Kollegen in Gelsenkirchen. Sie hören eine Nachricht auf der Mailbox. Welche Lösung (a, b oder c) ist richtig? Sie hören die Nachricht einmal.',
        audio: [{ h: 'Mailbox – Demir & Kollegen', lines: MAILBOX }],
        items: [{ au: 0, q: 'Was möchte Frau Reinhardt?', opts: ['den Auftrag absagen, weil die Kita geschlossen ist', 'die Malerarbeiten auf die Weihnachtsferien verschieben', 'eine andere Farbe für die Gruppenräume bestellen'], a: 1, why: '„Wir müssten die Arbeiten also verschieben, am liebsten auf die Weihnachtsferien“.' }] },
      { kind: 'write', title: 'Hören und Schreiben Teil 2: Telefonnotiz', skill: 'schreiben', pts: 6, plays: 1,
        instr: 'Schreiben Sie für Ihren Kollegen Herrn Demir eine Telefonnotiz zu diesem Anruf. Notieren Sie alle wichtigen Informationen. Stichpunkte sind erlaubt, die Notiz muss aber für Herrn Demir ohne Rückfrage verständlich sein. In der Prüfung hören Sie die Nachricht nur einmal (für beide Aufgaben) – hier können Sie sie zur Übung noch einmal abspielen.',
        audio: [{ h: 'Mailbox – Demir & Kollegen (Wiederholung)', lines: MAILBOX }],
        options: [{ h: 'Telefonnotiz', situation: 'Herr Demir ist Inhaber der Malerfirma und plant die Aufträge. Er war nicht erreichbar.', task: 'Schreiben Sie eine Telefonnotiz für Herrn Demir.',
          points: ['Anruferin und Einrichtung', 'Rückrufnummer', 'Anliegen (was soll sich ändern?)', 'Details: neuer Zeitraum, Farbe, Schlüssel mit Telefonnummer', 'Was Herr Demir tun soll (inkl. Frist)'],
          muster: 'Telefonnotiz für Herrn Demir – Mailbox, 28.09., 9:40 Uhr\n\nAnruferin: Frau Claudia Reinhardt, Kita Sonnenschein, Gelsenkirchen-Buer\nRückruf: 0209 / 44 71 00\n\nAnliegen: Malerarbeiten in den Gruppenräumen können NICHT in den Herbstferien (ab 20.10.) stattfinden – dort ist Notbetreuung.\nNeuer Wunschtermin: Weihnachtsferien, 23.12. bis 03.01. (Kita dann ganz geschlossen)\nWichtig: nur lösungsmittelfreie Farbe (wegen der Kinder)\nSchlüssel: beim Hausmeister Herrn Pohl, Tel. 0209 / 44 71 03\n\nBitte bis Freitag zurückrufen und sagen, ob der Termin klappt – sonst sucht die Kita eine andere Firma!\n\nAysel Kaya, Büro' }],
        minWords: 20,
        check: ['Name der Anruferin, Kita und Rückrufnummer korrekt notiert', 'Anliegen klar: Verschiebung, Herbstferien nicht möglich', 'Neuer Zeitraum (23.12.–03.01.) vollständig', 'Lösungsmittelfreie Farbe erwähnt', 'Schlüssel beim Hausmeister mit Name und Telefonnummer', 'Frist: Rückruf bis Freitag, sonst andere Firma'] }
    ] },
    { id: 'sprachbausteine', title: 'Sprachbausteine und Schreiben', minutes: 35, note: 'Löse die Sprachbausteine zügig (ca. 10 Minuten) und nutze die restliche Zeit für den Forumsbeitrag.', parts: [
      { title: 'Sprachbausteine Teil 1', skill: 'schreiben', pts: 0.5,
        instr: 'Lesen Sie die Mitarbeiterinformation. Welches Wort (a–j) passt in die Lücken 1–6? Jedes Wort können Sie nur einmal verwenden. Vier Wörter bleiben übrig.',
        opts: ['a) anstatt', 'b) bevor', 'c) dennoch', 'd) innerhalb', 'e) laut', 'f) sobald', 'g) sodass', 'h) während', 'i) wegen', 'j) weder'],
        material: [{ h: 'Mitarbeiterinformation – Logistikzentrum Rheinhafen GmbH, Duisburg', t: 'Liebe Mitarbeiterinnen und Mitarbeiter,\n\n{1} der hohen Energiekosten wird die Heizung in den Lagerhallen ab November nachts auf 12 Grad abgesenkt. Tagsüber bleibt die Temperatur unverändert bei 17 Grad.\n\nDie Heizung startet morgens um 4:30 Uhr, {2} die Hallen zu Schichtbeginn um 6 Uhr wieder warm sind. Bitte halten Sie die großen Hallentore geschlossen, wenn dort nicht gearbeitet wird. Auch {3} des Be- und Entladens sollen die Tore nicht länger als nötig offen stehen.\n\n{4} Sie feststellen, dass es an Ihrem Arbeitsplatz zu kalt ist, melden Sie dies bitte sofort der Schichtleitung. {5} der Arbeitsstättenregel ASR A3.5 muss es an Arbeitsplätzen mit mittelschwerer Arbeit im Stehen mindestens 17 Grad warm sein.\n\nZusätzliche warme Arbeitskleidung kann ab sofort im Lager bestellt werden. Die Lieferung erfolgt {6} von zwei Wochen.\n\nVielen Dank für Ihr Verständnis\nIhre Geschäftsführung' }],
        items: [
          { q: '', a: 8, why: '„Wegen der hohen Energiekosten“ – Grund, Präposition mit Genitiv.' },
          { q: '', a: 6, why: 'Folge mit Verb am Ende: „sodass die Hallen … wieder warm sind“.' },
          { q: '', a: 7, why: 'Zeitraum: „während des Be- und Entladens“ (+ Genitiv).' },
          { q: '', a: 5, why: 'Zeitpunkt/Bedingung mit Verb am Ende: „Sobald Sie feststellen, …, melden Sie …“.' },
          { q: '', a: 4, why: 'Quelle einer Regel: „Laut der Arbeitsstättenregel ASR A3.5“.' },
          { q: '', a: 3, why: 'Frist: „innerhalb von zwei Wochen“.' }
        ] },
      { title: 'Sprachbausteine Teil 2', skill: 'schreiben', pts: 0.5,
        instr: 'Lesen Sie die E-Mail. Welche Lösung (a, b oder c) passt in die Lücken 1–6?',
        material: [{ h: 'E-Mail an einen Lieferanten', t: 'Betreff: Ihr Angebot vom 15. Oktober\n\nSehr geehrter Herr Lindqvist,\n\nvielen Dank für Ihr Angebot über 200 Bürostühle {1} Modell „ErgoFlex“. Wir haben es mit großem Interesse geprüft.\n\nBevor wir uns endgültig {2}, hätten wir noch einige Fragen. Zunächst möchten wir wissen, ob Sie uns zehn Musterstühle für eine Testphase von zwei Wochen {3} könnten. Unsere Mitarbeiterinnen und Mitarbeiter sollen die Stühle vorher ausprobieren.\n\nDarüber hinaus wäre es für uns wichtig, dass die Lieferung bis spätestens Mitte Januar {4}, da wir dann in unsere neuen Büroräume umziehen.\n\nIn Ihrem Angebot ist ein Rabatt von 8 % angegeben. Angesichts der großen Bestellmenge würden wir uns {5} freuen, wenn Sie uns einen Rabatt von 12 % gewähren könnten.\n\nWir würden uns freuen, {6} Sie uns bis Ende des Monats antworten.\n\nMit freundlichen Grüßen\nSabine Hartmann\nEinkauf, Versicherungsgruppe Rheinland' }],
        items: [
          { q: '', opts: ['a) für das', 'b) vom', 'c) im'], a: 1, why: 'Herkunft/Typ: „200 Bürostühle vom Modell „ErgoFlex““ (= von dem Modell).' },
          { q: '', opts: ['a) entscheiden', 'b) bestellen', 'c) beschließen'], a: 0, why: 'Reflexiv: „uns endgültig entscheiden“.' },
          { q: '', opts: ['a) zur Verfügung stellen', 'b) in Auftrag geben', 'c) in Frage stellen'], a: 0, why: 'Feste Verbindung: „etwas zur Verfügung stellen“ = leihen/geben.' },
          { q: '', opts: ['a) erfolgt', 'b) erfolgen', 'c) erfolgte'], a: 0, why: 'Subjekt „die Lieferung“ (Singular), Gegenwart im Nebensatz: „bis … erfolgt“.' },
          { q: '', opts: ['a) gern', 'b) sehr', 'c) viel'], a: 1, why: 'Verstärkung: „würden wir uns sehr freuen, wenn …“ – „gern freuen“ und „viel freuen“ sagt man nicht.' },
          { q: '', opts: ['a) dass', 'b) wenn', 'c) ob'], a: 1, why: 'Höfliche Wendung: „Wir würden uns freuen, wenn Sie …“.' }
        ] },
      { kind: 'write', title: 'Schreiben: Beitrag im Mitarbeiterforum', skill: 'schreiben', pts: 32,
        instr: 'Im Intranet Ihrer Firma gibt es ein Mitarbeiterforum. Wählen Sie eines der beiden Themen und schreiben Sie einen Beitrag. Äußern Sie Ihre Meinung, begründen Sie sie und nennen Sie Beispiele aus Ihrer Erfahrung. Richtwert: ca. 150 Wörter (der offizielle Modelltest gibt keine Wortzahl vor).',
        options: [
          { h: 'Thema A: Großraumbüro statt Einzelbüros', situation: 'Die Firma zieht im nächsten Jahr in ein neues Gebäude. Die Geschäftsleitung plant ein offenes Großraumbüro ohne feste Arbeitsplätze, mit Ruhezonen und Besprechungsräumen. Im Mitarbeiterforum wird darüber diskutiert.', task: 'Schreiben Sie einen Forumsbeitrag zu dem Plan.',
            points: ['Ihre Meinung zum Großraumbüro', 'Vorteile und Nachteile', 'Beispiele aus Ihrem Arbeitsalltag oder Ihrem Umfeld', 'ein Vorschlag, wie man die Planung verbessern könnte'],
            muster: 'Liebe Kolleginnen und Kollegen,\n\nich möchte mich gern an der Diskussion über das Großraumbüro beteiligen. Ehrlich gesagt sehe ich den Plan mit gemischten Gefühlen.\n\nEinerseits kann ein offenes Büro die Zusammenarbeit verbessern. In meinem Team müssen wir uns oft kurz abstimmen, und im Moment laufen wir dafür ständig über den Flur oder schreiben E-Mails, die eigentlich überflüssig wären. In einem Großraumbüro ginge das schneller.\n\nAndererseits mache ich mir Sorgen wegen der Lautstärke. Ich arbeite in der Buchhaltung und muss mich stark konzentrieren. Bei meinem früheren Arbeitgeber gab es ebenfalls ein Großraumbüro, und dort haben viele Kollegen den ganzen Tag mit Kopfhörern gearbeitet, um ihre Ruhe zu haben. Auch die Idee ohne feste Arbeitsplätze finde ich schwierig, weil man jeden Morgen einen Platz suchen und seine Sachen ein- und auspacken muss.\n\nDeshalb schlage ich vor, das Gebäude in Zonen einzuteilen: einen offenen Bereich für Teams, die viel kommunizieren, und ruhige Räume für Tätigkeiten, die Konzentration erfordern. Außerdem sollten die Teams selbst mitentscheiden dürfen, wie ihr Bereich eingerichtet wird.\n\nViele Grüße\nIrina Volkova, Buchhaltung' },
          { h: 'Thema B: Kantine nur noch vegetarisch?', situation: 'Die Kantine Ihrer Firma möchte an zwei Tagen pro Woche nur noch vegetarische Gerichte anbieten – aus Gründen der Gesundheit und des Klimaschutzes. Im Mitarbeiterforum wird darüber diskutiert.', task: 'Schreiben Sie einen Forumsbeitrag zu dem Vorschlag.',
            points: ['Ihre Meinung zu den vegetarischen Tagen', 'Gründe dafür und dagegen', 'Beispiele aus Ihrem Arbeitsalltag', 'ein Vorschlag, wie man das Angebot gestalten könnte'],
            muster: 'Hallo zusammen,\n\nzum Vorschlag der Kantine möchte ich auch meine Meinung sagen: Ich finde die Idee grundsätzlich gut, würde sie aber etwas anders umsetzen.\n\nFür vegetarische Tage spricht vor allem die Gesundheit. Viele von uns sitzen den ganzen Tag am Schreibtisch, und ein schweres Fleischgericht am Mittag macht müde. Außerdem ist bekannt, dass weniger Fleisch gut für das Klima ist. In meinem Team essen schon jetzt mehrere Kolleginnen kaum Fleisch und würden sich über mehr Auswahl freuen.\n\nAllerdings verstehe ich auch die Kolleginnen und Kollegen aus der Produktion. Wer körperlich arbeitet, möchte mittags etwas Kräftiges essen. Wenn man ihnen das Fleisch einfach verbietet, entsteht schnell Ärger, und manche gehen dann lieber zum Imbiss nebenan.\n\nMein Vorschlag wäre deshalb: An den zwei Tagen gibt es ein besonders attraktives vegetarisches Hauptgericht, das nicht nur aus Gemüse besteht, sondern richtig satt macht, zum Beispiel Linsencurry oder Käsespätzle. Zusätzlich könnte es ein kleines Fleischgericht geben. Nach drei Monaten könnte man mit einer Umfrage prüfen, wie das Angebot ankommt.\n\nViele Grüße\nAhmet Doğan, Vertrieb' }
        ],
        minWords: 150,
        check: ['Einleitung mit klarer eigener Meinung', 'mindestens zwei Gründe, gut begründet (weil, da, denn, deshalb …)', 'konkrete Beispiele aus Arbeitsalltag oder Umfeld', 'Gegenargumente berücksichtigt (einerseits – andererseits, zwar – aber)', 'konkreter Vorschlag am Ende', 'passender Ton für ein Mitarbeiterforum (Anrede an Kolleginnen und Kollegen, Gruß)', 'Absätze und Konnektoren, abwechslungsreicher Wortschatz', 'ca. 150 Wörter (Richtwert)'] }
    ] },
    { id: 'sprechen', title: 'Sprechen', minutes: 16, prepMinutes: 0, note: 'Paarprüfung ohne Vorbereitungszeit. In Teil 1A und 1B sprichst du allein mit den Prüfenden, in Teil 1C erklärst du einen Aspekt aus dem Beitrag deiner Partnerin oder deines Partners, Teil 2 und 3 sprecht ihr zusammen. Sprich laut – nutze die Muster nach deinem Versuch zum Vergleich.', parts: [
      { kind: 'speak', title: 'Teil 1A: Über ein Thema sprechen', skill: 'sprechen', pts: 10, minutes: 2,
        instr: 'Wählen Sie eines der beiden Themen und sprechen Sie ca. 2 Minuten darüber. Die Prüfenden unterbrechen Sie nicht.',
        task: 'Thema A: Digitalisierung am Arbeitsplatz\nThema B: Arbeit und Familie vereinbaren\n\nSprechen Sie über:\n– Ihre eigenen Erfahrungen\n– die Situation in Ihrem Beruf / Ihrer Branche (oder in Ihrem Herkunftsland)\n– Vor- und Nachteile\n– Ihre Meinung',
        prompts: ['Bitte wählen Sie ein Thema und erzählen Sie. Sie haben ungefähr zwei Minuten.'],
        redemittel: ['Ich habe mich für das Thema … entschieden, weil …', 'In meinem Beruf als … habe ich die Erfahrung gemacht, dass …', 'In meiner Branche ist es üblich, dass …', 'Ein großer Vorteil besteht darin, dass …', 'Problematisch finde ich allerdings, dass …', 'In meinem Herkunftsland ist das anders: …', 'Insgesamt bin ich der Meinung, dass …'],
        muster: 'Ich habe mich für das Thema Digitalisierung am Arbeitsplatz entschieden, weil es meinen Arbeitsalltag in den letzten Jahren stark verändert hat. Ich arbeite als medizinische Fachangestellte in einer Hausarztpraxis. Früher haben wir alles auf Papier gemacht, heute gibt es elektronische Rezepte, eine digitale Patientenakte und Online-Termine.\n\nIn meiner Branche ist die Digitalisierung noch nicht überall angekommen. Viele Praxen arbeiten noch mit Fax, und die Technik funktioniert nicht immer. Ein großer Vorteil ist aber, dass wir viel Zeit sparen. Patienten müssen zum Beispiel nicht mehr wegen jedes Rezepts in die Praxis kommen.\n\nProblematisch finde ich allerdings, dass ältere Patienten oft nicht mitkommen. Sie haben kein Smartphone und fühlen sich ausgeschlossen. In meinem Herkunftsland, in Polen, ist das E-Rezept übrigens schon seit Jahren normal.\n\nInsgesamt bin ich der Meinung, dass die Digitalisierung uns hilft – aber nur, wenn alle Mitarbeitenden gut geschult werden und es für ältere Menschen weiterhin Alternativen gibt.',
        check: ['Thema klar eingeleitet', 'eigene Erfahrungen konkret geschildert', 'Situation in Branche/Herkunftsland beschrieben', 'Vor- und Nachteile genannt', 'eigene Meinung mit Begründung und kurzer Schluss', 'ca. 2 Minuten frei gesprochen, Konnektoren verwendet'] },
      { kind: 'speak', title: 'Teil 1B: Prüferfragen beantworten', skill: 'sprechen', pts: 14, minutes: 2,
        instr: 'Die Prüfenden stellen Ihnen Fragen zu Ihrem Thema. (Teil 1C, die Erläuterung eines Aspekts, ist hier nicht dabei.) Antworten Sie ausführlich (2–4 Sätze) und begründen Sie Ihre Antworten. (Hier: Fragen zum Thema „Digitalisierung am Arbeitsplatz“; zum Thema Arbeit und Familie wären die Fragen ähnlich.)',
        task: 'Beantworten Sie die Nachfragen der Prüfenden zu Ihrem Thema.',
        prompts: ['Sie haben gesagt, ältere Menschen kommen oft nicht mit. Wer sollte ihnen Ihrer Meinung nach helfen?', 'Glauben Sie, dass durch die Digitalisierung Arbeitsplätze verloren gehen?', 'Wie sollten Firmen ihre Mitarbeitenden auf neue Technik vorbereiten?', 'Gibt es in Ihrem Beruf etwas, das man nie digitalisieren sollte?'],
        redemittel: ['Meiner Meinung nach sollte …', 'Das sehe ich differenziert: Einerseits …, andererseits …', 'Ich könnte mir vorstellen, dass …', 'Wichtig wäre vor allem, dass …', 'Ein Beispiel dafür ist …'],
        muster: '1) Ich denke, zuerst die Familie, aber auch die Praxen und Apotheken. Bei uns nehmen wir uns Zeit und erklären älteren Patienten die App. Außerdem gibt es Kurse in Seniorentreffs.\n2) Das sehe ich differenziert. Einfache Aufgaben wie das Abtippen von Formularen werden wegfallen. Andererseits entstehen neue Aufgaben, zum Beispiel die Betreuung der Technik.\n3) Firmen sollten regelmäßige Schulungen während der Arbeitszeit anbieten. Und es sollte in jedem Team eine Person geben, die sich gut auskennt und die anderen unterstützt.\n4) Das persönliche Gespräch mit den Patienten. Gerade bei schweren Diagnosen braucht man einen Menschen und keinen Bildschirm.',
        check: ['Jede Frage direkt beantwortet', 'Antworten mit Begründung oder Beispiel (2–4 Sätze)', 'differenzierte Meinung (einerseits – andererseits)', 'flüssig gesprochen, bei Unklarheit nachgefragt'] },
      { kind: 'speak', title: 'Teil 2: Mit Kolleginnen und Kollegen sprechen', skill: 'sprechen', pts: 16, minutes: 3,
        instr: 'Sie sprechen mit einer Kollegin / einem Kollegen in der Pause. Sie arbeiten beide in einem Logistikunternehmen. Reagieren Sie auf die Fragen, erzählen Sie von Ihren Erfahrungen und geben Sie Tipps. Fragen Sie auch nach.',
        task: 'Ihre Kollegin wird nächsten Monat zum ersten Mal Teamleiterin von acht Personen. Sie haben schon seit drei Jahren eine Teamleitung. Sie fragt Sie nach Ihren Erfahrungen.\n\n– Erzählen Sie von Ihren Erfahrungen.\n– Geben Sie Tipps (Kommunikation, Konflikte, eigene Grenzen).\n– Fragen Sie nach ihren Sorgen und Plänen.',
        prompts: ['Du, ich bin echt nervös. Ab nächsten Monat leite ich das Team im Wareneingang. Wie war das bei dir am Anfang?', 'Und wie bist du mit den Kollegen umgegangen, die früher auf deiner Ebene waren? Das ist ja jetzt bei mir genauso.', 'Was machst du, wenn es im Team Streit gibt?', 'Ich hab Angst, dass ich jetzt immer erreichbar sein muss, auch nach Feierabend. Wie machst du das?', 'Danke dir! Hast du noch einen letzten Tipp für meine erste Woche?'],
        redemittel: ['Am Anfang war es für mich auch nicht leicht, weil …', 'Ich habe die Erfahrung gemacht, dass …', 'An deiner Stelle würde ich …', 'Hilfreich war für mich vor allem …', 'Was genau macht dir denn Sorgen?', 'Hast du schon überlegt, ob …?'],
        muster: 'A: Du, ich bin echt nervös. Wie war das bei dir am Anfang?\nB: Ehrlich gesagt war ich auch sehr unsicher. Ich hatte Angst, dass mich keiner ernst nimmt. Geholfen hat mir, dass ich in der ersten Woche mit jedem einzeln gesprochen habe. Was macht dir denn am meisten Sorgen?\nA: Die Kollegen, die früher auf meiner Ebene waren. Mit zwei von ihnen bin ich befreundet.\nB: Das kenne ich. Ich habe offen gesagt: Privat sind wir Freunde, bei der Arbeit muss ich aber manchmal Entscheidungen treffen, die euch nicht gefallen. Das haben die meisten verstanden.\nA: Und wenn es Streit gibt?\nB: Dann rede ich zuerst mit beiden getrennt und danach zusammen. Wichtig ist, dass man nicht Partei ergreift.\nA: Und die Erreichbarkeit nach Feierabend?\nB: An deiner Stelle würde ich von Anfang an klare Regeln machen. Bei mir ist das Diensthandy ab 18 Uhr aus, nur in Notfällen ruft mich der Schichtleiter an.\nA: Hast du noch einen letzten Tipp?\nB: Ja: Hör in den ersten Wochen mehr zu, als du redest. Und frag die Kollegen, was sie sich von dir wünschen.',
        check: ['Eigene Erfahrungen konkret geschildert', 'Hilfreiche Tipps gegeben und begründet', 'Nachgefragt (Sorgen, Pläne)', 'Auf die Kollegin eingegangen, Mitgefühl gezeigt', 'Du-Form und kollegialer Ton'] },
      { kind: 'speak', title: 'Teil 3: Lösungswege diskutieren', skill: 'sprechen', pts: 20, minutes: 5,
        instr: 'Sie arbeiten mit Ihrer Partnerin / Ihrem Partner im selben Team. Es gibt ein Problem. Sammeln Sie Vorschläge, diskutieren Sie Vor- und Nachteile und einigen Sie sich auf eine Lösung.',
        task: 'Situation: Sie arbeiten im Kundenservice einer Versicherung. Seit einigen Wochen müssen Kunden am Telefon oft über 20 Minuten warten, und es gibt viele Beschwerden. Gleichzeitig sind zwei Stellen im Team nicht besetzt. Ihre Teamleitung bittet Sie beide, Vorschläge zu machen.\n\nMögliche Ideen:\n– Rückrufservice statt Warteschleife\n– Chat oder FAQ auf der Website ausbauen\n– Aushilfen oder Kollegen aus anderen Abteilungen\n– Servicezeiten ändern\n– eigene Idee',
        prompts: ['Also, die Wartezeiten sind wirklich ein großes Problem. Was würden Sie vorschlagen?', 'Ein Rückrufservice klingt gut. Aber schaffen wir die Rückrufe überhaupt mit so wenig Personal?', 'Was halten Sie davon, Kolleginnen aus dem Vertrieb zur Unterstützung zu holen?', 'Und die Website? Viele Fragen sind ja immer dieselben.', 'Gut, dann einigen wir uns. Was schlagen wir der Teamleitung konkret vor?'],
        redemittel: ['Ich würde vorschlagen, dass …', 'Was halten Sie davon, wenn …?', 'Das hätte den Vorteil, dass …', 'Ein Nachteil wäre allerdings, dass …', 'Da habe ich Bedenken, weil …', 'Wie wäre es mit einem Kompromiss: …', 'Dann schlagen wir also vor, …'],
        muster: 'A: Die Wartezeiten sind wirklich ein Problem. Was würden Sie vorschlagen?\nB: Ich würde vorschlagen, einen Rückrufservice einzuführen. Die Kunden hinterlassen ihre Nummer und wir rufen zurück, wenn jemand frei ist. Das hätte den Vorteil, dass niemand in der Warteschleife hängt.\nA: Klingt gut. Aber schaffen wir die Rückrufe mit so wenig Personal?\nB: Das ist ein berechtigter Einwand. Deshalb sollten wir gleichzeitig dafür sorgen, dass weniger Anrufe kommen.\nA: Wie meinen Sie das?\nB: Viele Fragen sind immer dieselben, zum Beispiel zur Adressänderung oder zu Rechnungen. Diese könnten wir auf der Website in einem FAQ-Bereich oder im Chat beantworten.\nA: Gute Idee. Was halten Sie davon, Kolleginnen aus dem Vertrieb zur Unterstützung zu holen?\nB: Da habe ich Bedenken, weil sie unsere Produkte im Service nicht so gut kennen. Wie wäre es mit einem Kompromiss: Sie übernehmen nur einfache Anrufe in den Stoßzeiten, und wir schulen sie kurz?\nA: Einverstanden. Dann schlagen wir also vor: Rückrufservice, FAQ und Chat auf der Website ausbauen, Unterstützung aus dem Vertrieb in den Stoßzeiten – und die zwei offenen Stellen so schnell wie möglich besetzen.',
        check: ['Mehrere Vorschläge gemacht', 'Vor- und Nachteile abgewogen', 'Bedenken höflich geäußert und begründet', 'Kompromiss gesucht', 'Gemeinsame Lösung am Ende klar zusammengefasst'] }
    ] }
  ]
};
})();
