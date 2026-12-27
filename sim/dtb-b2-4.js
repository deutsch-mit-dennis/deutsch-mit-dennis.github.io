/* DTB B2 – Modelltest 4. Eigene Übungsaufgaben im Stil der Prüfung (Format: tools/sim/SCHEMA.md). */
(() => {
const MAILBOX = [
  { s: 'm', t: 'Guten Tag, hier spricht Daniel Stöver, Marketingleiter der Firma Optivis in Mainz. Wir haben bei Ihnen den Messestand für die Fachmesse Medizintechnik in Köln bestellt, vom vierten bis zum siebten Juni. Ich rufe an, weil wir ein paar Änderungen brauchen. Statt zwei Besprechungstischen hätten wir gern drei, und zusätzlich eine kleine Küche mit Kaffeemaschine und Kühlschrank. Außerdem haben wir seit Kurzem ein neues Logo. Die Druckdatei schicke ich Ihnen bis Mittwoch per E-Mail – bitte auf keinen Fall die alte Datei verwenden. Ganz wichtig ist mir auch: Der Aufbau muss am dritten Juni bis achtzehn Uhr fertig sein, weil wir am Abend noch die Bildschirme und die Technik testen wollen. Bitte schicken Sie mir bis Ende der Woche ein neues Angebot mit den Mehrkosten. Sie erreichen mich unter null sechs eins drei eins, zwei vier, neun null, siebenundfünfzig. Ich wiederhole: null sechs eins drei eins, zwei vier, neun null, fünf sieben. Vielen Dank, auf Wiederhören.' }
];
(window.SIM = window.SIM || {})['dtb-b2-4'] = {
  id: 'dtb-b2-4', title: 'DTB B2 – Deutsch-Test für den Beruf (Modelltest 4)', short: 'DTB B2 · Test 4', provider: 'telc', level: 'B2',
  intro: 'Der vierte komplette Übungstest für den DTB B2 – mit neuen Aufgaben aus Maschinenbau, Steuerbüro, Arztpraxis, Apotheke, Messebau und Büroausstattung.',
  rule: 'dtb',
  skills: { lesen: { label: 'Lesen', max: 60 }, hoeren: { label: 'Hören', max: 60 }, schreiben: { label: 'Schreiben', max: 60 }, sprechen: { label: 'Sprechen', max: 60 } },
  sections: [
    { id: 'lesen', title: 'Lesen', minutes: 45, note: 'Vier Teile. Du markierst deine Lösungen direkt. Teil dir die Zeit ein: ca. 10–12 Minuten pro Teil.', parts: [
      {
        "title": "Lesen Teil 1: Informationen zum Arbeitsmarkt",
        "skill": "lesen",
        "pts": 3,
        "instr": "Sie lesen eine Online-Zeitung mit Wirtschaftsthemen und möchten Ihren Bekannten passende Artikel schicken. Lesen Sie die Sätze 1–5 und die Artikelanfänge a–h. Welcher Artikel passt zu welcher Person? Jeden Artikel können Sie nur einmal verwenden. Drei Artikel bleiben übrig.",
        "material": [
          {
            "h": "a) Zurück aus Fernost",
            "t": "Getriebe in Asien bauen, in Europa verkaufen: Für manche Hersteller geht diese Rechnung nicht mehr auf. Lange Transportwege und teure Container fressen die Ersparnis auf. Nun holen erste Betriebe ihre Montage nach Deutschland zurück. Ob sich das auf Dauer lohnt, …"
          },
          {
            "h": "b) Mein Chef, mein Kollege, ich",
            "t": "Niemand schaut kurz über den Entwurf, niemand kommt mit in die Mittagspause: So hatten sich viele die Freiheit nicht vorgestellt. In Erfurt teilen sich zwölf Selbstständige deshalb eine alte Druckerei. Was das kostet, wer die Küche putzt und wie aus Nachbarn …"
          },
          {
            "h": "c) Akten, die niemand mehr trägt",
            "t": "Kilometerlange Regale, Wagen voller Papier: In den Kellern vieler Rathäuser sieht es aus wie vor fünfzig Jahren. Eine Kreisstadt in Hessen hat ihr Archiv nun komplett eingescannt. Was dabei alles schiefging und warum die Regale trotzdem noch stehen, …"
          },
          {
            "h": "d) Eine Halle wird leise",
            "t": "Wer hier früher etwas sagen wollte, musste schreien. Nun stehen die Pressen in dicken Kabinen, und Platten an der Decke schlucken den Schall. Ein Zulieferer aus dem Saarland hat dafür viel Geld ausgegeben. Was die Belegschaft davon hat und ob sich …"
          },
          {
            "h": "e) Vom Bauzaun ins Bauamt",
            "t": "Weniger Gehalt, dafür planbare Tage und ein sicherer Arbeitsplatz: Städte und Kreise werben gezielt um Fachleute aus Unternehmen. Drei von ihnen haben den Schritt gewagt. Sie erzählen, woran sie sich erst gewöhnen mussten und warum sie heute …"
          },
          {
            "h": "f) Vormittags angestellt, abends Chefin",
            "t": "Nadja Tillner sortiert Post in einer Kanzlei, nach Dienstschluss verkauft sie selbst gemachte Seifen. Wer so startet, geht ein geringeres Risiko ein, braucht aber viel Ausdauer. Was man dem Arbeitgeber sagen muss und wann der richtige Moment ist, ganz …"
          },
          {
            "h": "g) Was ist meine Stunde wert?",
            "t": "Wer zum ersten Mal ein Angebot für eigene Kunden schreibt, verlangt meist zu wenig. Vergessen werden Krankheitstage, Versicherungen und die Zeit am Schreibtisch. Eine Gründungsberaterin zeigt an drei Beispielen, wie man einen fairen Preis berechnet, ohne …"
          },
          {
            "h": "h) Plötzlich auf der anderen Seite des Schreibtischs",
            "t": "Gestern haben sie noch zusammen über die Leitung geschimpft, heute verteilt eine von ihnen die Aufgaben. In Behörden wird häufig aus den eigenen Reihen befördert. Wie man sich Respekt verschafft, ohne Freundschaften zu verlieren, erklärt …"
          }
        ],
        "opts": [
          "a) Zurück aus Fernost",
          "b) Mein Chef, mein Kollege, ich",
          "c) Akten, die niemand mehr trägt",
          "d) Eine Halle wird leise",
          "e) Vom Bauzaun ins Bauamt",
          "f) Vormittags angestellt, abends Chefin",
          "g) Was ist meine Stunde wert?",
          "h) Plötzlich auf der anderen Seite des Schreibtischs"
        ],
        "items": [
          {
            "q": "Ludmila montiert seit Jahren Getriebe und hat nach der Schicht oft ein Pfeifen in den Ohren.",
            "a": 3,
            "why": "In Artikel d geht es um Schutz vor Lärm: „Platten an der Decke schlucken den Schall“. Artikel a nennt zwar Getriebe und Montage, behandelt aber den Standort der Produktion und nicht die Belastung bei der Arbeit."
          },
          {
            "q": "Anselm hat sich als Grafiker selbstständig gemacht und vermisst den Austausch mit anderen.",
            "a": 1,
            "why": "Artikel b beschreibt genau dieses Gefühl („niemand kommt mit in die Mittagspause“) und zeigt eine Lösung. Artikel g richtet sich auch an Selbstständige, dort geht es aber um den richtigen Preis."
          },
          {
            "q": "Selma ist im Landratsamt aufgestiegen und leitet jetzt die Gruppe, zu der sie vorher selbst gehört hat.",
            "a": 7,
            "why": "Artikel h handelt von Menschen, die in einer Behörde Vorgesetzte ihrer früheren Kollegen werden: „In Behörden wird häufig aus den eigenen Reihen befördert.“ Artikel e spielt auch in der Verwaltung, richtet sich aber an Leute, die von außen kommen."
          },
          {
            "q": "Farhad arbeitet als Bauleiter in einer Privatfirma und denkt über eine Stelle bei der Stadt nach.",
            "a": 4,
            "why": "Artikel e stellt Menschen vor, die diesen Wechsel hinter sich haben: „Städte und Kreise werben gezielt um Fachleute aus Unternehmen“. Artikel c spielt zwar im Rathaus, dort geht es aber um das Einscannen alter Akten."
          },
          {
            "q": "Mai-Lan möchte einen kleinen Onlineshop eröffnen, ihre feste Stelle aber vorerst behalten.",
            "a": 5,
            "why": "Artikel f erzählt von einer Angestellten, die nebenbei ein Geschäft aufbaut: „Wer so startet, geht ein geringeres Risiko ein“. Artikel g richtet sich auch an Selbstständige, erklärt aber nur, wie man Preise berechnet."
          }
        ]
      },
      {
        "title": "Lesen Teil 2: Anweisungen verstehen",
        "skill": "lesen",
        "pts": 3,
        "instr": "Sie sind neu bei der Kelmroth Maschinenbau GmbH und lesen zwei Texte aus der Willkommensmappe. Zu jedem Text gibt es zwei Aufgaben. Entscheiden Sie, ob die Aussage richtig oder falsch ist und welche Ergänzung (a, b oder c) am besten passt.",
        "material": [
          {
            "h": "Text 1: Werksausweis und Besuch",
            "t": "Ihr Werksausweis öffnet das Tor und alle Bereiche, für die Sie freigeschaltet sind. Tragen Sie ihn auf dem Gelände stets sichtbar. Der Ausweis ist persönlich und darf auch innerhalb der Abteilung nicht verliehen werden. Haben Sie ihn zu Hause vergessen, stellt Ihnen die Pforte eine Tageskarte aus.\n\nEinen Verlust melden Sie bitte unverzüglich dem Werkschutz, auch außerhalb Ihrer Arbeitszeit. Der Ausweis wird dann sofort und endgültig gesperrt, und Sie erhalten kostenlos einen neuen. Taucht der alte Ausweis später wieder auf, geben Sie ihn an der Pforte ab.\n\nBesucherinnen und Besucher holen Sie persönlich an der Pforte ab und begleiten sie nach dem Termin dorthin zurück. In den Bürogebäuden genügt es, wenn Ihr Besuch sich in die Liste an der Pforte einträgt. Für einen Rundgang durch die Produktionshallen benötigen Sie zusätzlich die Zustimmung der Produktionsleitung; diese ist vor dem Termin einzuholen, und zwar auch bei langjährigen Geschäftspartnern. Pro Rundgang sind höchstens acht Gäste zugelassen.\n\nPrivater Besuch ist ausschließlich in der Kantine und während Ihrer Pause gestattet. Kinder dürfen die Hallen nicht betreten. Eine Ausnahme gilt nur am jährlichen Familientag."
          },
          {
            "h": "Text 2: Arbeitskleidung und Schließfächer",
            "t": "In der Produktion und im Lager tragen Sie die Arbeitskleidung, die Ihnen das Unternehmen kostenlos zur Verfügung stellt. Sie erhalten fünf Garnituren, die mit Ihrem Namen gekennzeichnet sind. Getragene Kleidung werfen Sie in die blauen Container vor den Umkleiden. Sie wird dort jeden Dienstag abgeholt und eine Woche später sauber zurückgebracht. Bitte waschen Sie die Kleidung nicht zu Hause, da Öl und Metallspäne nicht in den privaten Haushalt gelangen sollen.\n\nIst etwas zerrissen oder fehlt ein Knopf, befestigen Sie einen roten Anhänger daran und geben das Kleidungsstück ebenfalls in den blauen Container. Die Reparatur übernimmt die Wäscherei. Beschäftigte aus der Verwaltung erhalten keine eigene Arbeitskleidung. Betreten sie eine Halle, müssen sie jedoch Sicherheitsschuhe tragen, die sie an der Materialausgabe ausleihen können.\n\nIn den Umkleiden steht Ihnen ein Schließfach zu. Das Vorhängeschloss bringen Sie selbst mit. Bewahren Sie Straßen- und Arbeitskleidung bitte in getrennten Fachhälften auf. Zuständig für die Vergabe ist die Materialausgabe, nicht Ihre Teamleitung. Bei einem Wechsel der Abteilung behalten Sie Ihr Fach, bis in der Nähe Ihres neuen Arbeitsplatzes eines frei wird. Verlassen Sie das Unternehmen, räumen Sie es spätestens an Ihrem letzten Arbeitstag."
          }
        ],
        "items": [
          {
            "q": "Text 1: Wer einen verlorenen Werksausweis nach der Meldung wiederfindet, kann ihn weiter benutzen.",
            "opts": [
              "Richtig",
              "Falsch"
            ],
            "a": 1,
            "why": "Nach der Meldung wird der Ausweis „sofort und endgültig gesperrt“. Man bekommt einen neuen und gibt den alten an der Pforte ab."
          },
          {
            "q": "Text 1: Wer Geschäftspartnern die Produktion zeigen möchte, …",
            "opts": [
              "kann darauf verzichten, sie an der Pforte abzuholen, wenn sie das Werk schon kennen.",
              "muss sich das vorher von der Produktionsleitung genehmigen lassen.",
              "kann das nur am jährlichen Familientag tun."
            ],
            "a": 1,
            "why": "Für die Hallen braucht man „zusätzlich die Zustimmung der Produktionsleitung“, und zwar vor dem Termin. Für Gäste, die das Werk kennen (a), gibt es keine Ausnahme, und der Familientag (c) betrifft nur Kinder."
          },
          {
            "q": "Text 2: Beschädigte Arbeitskleidung kommt in denselben Container wie schmutzige.",
            "opts": [
              "Richtig",
              "Falsch"
            ],
            "a": 0,
            "why": "Man markiert sie mit einem roten Anhänger und gibt sie „ebenfalls in den blauen Container“, in den auch die getragene Kleidung kommt."
          },
          {
            "q": "Text 2: Wer innerhalb des Unternehmens die Abteilung wechselt, …",
            "opts": [
              "bekommt von der neuen Teamleitung ein Schließfach zugeteilt.",
              "räumt sein Schließfach am letzten Tag in der alten Abteilung.",
              "nutzt sein bisheriges Schließfach unter Umständen noch eine Weile."
            ],
            "a": 2,
            "why": "Man behält das Fach, „bis in der Nähe Ihres neuen Arbeitsplatzes eines frei wird“. Räumen (b) muss man es erst, wenn man das Unternehmen verlässt, und zuständig ist die Materialausgabe, nicht die Teamleitung (a)."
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
            "h": "a) Antwort von Werkbank88",
            "t": "Verlang das Zwischenzeugnis am besten schriftlich und nenn einen guten Grund. Den hast du zum Beispiel, wenn du versetzt wirst und deine bisherige Leitung dich danach nicht mehr beurteilen kann. Drinstehen sollte alles, was du bisher gemacht hast und wie gut. Einfach so, aus Neugier, muss der Betrieb dir keins ausstellen."
          },
          {
            "h": "b) Antwort von Seestern",
            "t": "Nein, so geht das normalerweise nicht. Bei deiner Schichtlänge steht dir mindestens eine halbe Stunde zu. Aufteilen darf man sie zwar, aber jedes Stück muss wenigstens eine Viertelstunde dauern. Kürzere Unterbrechungen sind nur erlaubt, wenn ein Tarifvertrag das für Schichtbetriebe zulässt. Frag also beim Betriebsrat nach."
          },
          {
            "h": "c) Antwort von Bert_aus_Ulm",
            "t": "Sag in der Firma rechtzeitig Bescheid: In den ersten drei Lebensjahren des Kindes sind es spätestens sieben Wochen vorher. Ist es nach April 2025 geboren, genügt eine E-Mail. Du musst dich dabei gleich für die nächsten zwei Jahre festlegen. Du kannst die Elternzeit auch in bis zu drei Abschnitte teilen, die Partnerin oder der Partner ebenso."
          },
          {
            "h": "d) Antwort von Morgenmuffel",
            "t": "Da hat sie leider oft recht. Wer selbst zustimmt, dass Schluss ist, gilt meist als mitverantwortlich. Dann zahlt die Agentur bis zu zwölf Wochen nichts, es sei denn, du hattest einen wichtigen Grund. Lass dich also nicht drängen und hol dir Rat, bevor du etwas unterschreibst."
          },
          {
            "h": "e) Antwort von Wolkenkuckuck",
            "t": "Warte damit nicht, bis dein letzter Tag da ist! Spätestens drei Monate vorher muss die Agentur für Arbeit Bescheid wissen. Erfährst du es erst später, hast du nur drei Tage Zeit. Das geht online und dauert ein paar Minuten."
          },
          {
            "h": "f) Antwort von Regenschirm",
            "t": "Nein, das ist zu kurz. Je länger man dabei ist, desto mehr Zeit muss die Firma einem lassen. Nach fünf Jahren sind es zwei Monate, gerechnet bis zum Monatsende. Kürzer geht es nur in Ausnahmefällen, zum Beispiel mit einem Tarifvertrag. Willst du dich wehren, hast du ab Erhalt des Briefs drei Wochen Zeit für eine Klage."
          }
        ],
        "opts": [
          "a) Antwort von Werkbank88",
          "b) Antwort von Seestern",
          "c) Antwort von Bert_aus_Ulm",
          "d) Antwort von Morgenmuffel",
          "e) Antwort von Wolkenkuckuck",
          "f) Antwort von Regenschirm",
          "x) keine passende Antwort"
        ],
        "items": [
          {
            "q": "Valentina: Ich arbeite seit sechs Jahren bei einem Hersteller von Kartons. Am 2. März lag plötzlich ein Brief von der Geschäftsleitung in meinem Fach: Wegen der schlechten Auftragslage sei am 31. März für mich Schluss. Ich bin immer noch geschockt. Können die mich wirklich innerhalb von vier Wochen vor die Tür setzen?",
            "a": 5,
            "why": "Antwort f nennt die Frist, die für Valentina gilt: „Nach fünf Jahren sind es zwei Monate, gerechnet bis zum Monatsende.“ Antwort e ist für sie auch nützlich, sagt aber nichts dazu, ob der Termin im Brief stimmt."
          },
          {
            "q": "Kwabena: Wir arbeiten an der Drehmaschine jeweils acht Stunden. Weil gerade so viel los ist, will unser Schichtleiter, dass wir nicht mehr alle zusammen essen gehen. Stattdessen soll jeder dreimal zehn Minuten Pause machen, wenn es gerade passt. Zusammen kommt zwar dasselbe heraus, aber richtig erholen kann ich mich so nicht. Ist das okay?",
            "a": 1,
            "why": "Antwort b erklärt, wie man die Pause teilen darf: „jedes Stück muss wenigstens eine Viertelstunde dauern“. Zehn Minuten sind also normalerweise zu kurz."
          },
          {
            "q": "Tuan: Ab Mai bleibe ich acht Monate bei unserer kleinen Tochter zu Hause, die Firma hat mir das schon bestätigt. Nun hat mich ein Freund gefragt, ob ich in dieser Zeit in seinem Fahrradladen aushelfen möchte, ungefähr zwölf Stunden pro Woche und gegen Bezahlung. Darf ich das überhaupt, obwohl mein alter Vertrag weiterläuft?",
            "a": 6,
            "why": "Tuan möchte wissen, ob er in der Elternzeit bei jemand anderem arbeiten darf. Antwort c hat dasselbe Thema, erklärt aber nur die Anmeldung („Sag in der Firma rechtzeitig Bescheid“) und die Aufteilung. Zum Job im Fahrradladen steht nirgends etwas, deshalb x."
          },
          {
            "q": "Vesna: Unsere Abteilung wird verkleinert. Die Personalchefin hat mir 9.000 Euro angeboten, wenn ich freiwillig gehe und ein Papier unterschreibe, dass wir uns einvernehmlich trennen. Eine neue Stelle habe ich noch nicht. Eine Kollegin meint, dass ich danach erst einmal kein Arbeitslosengeld bekomme. Stimmt das?",
            "a": 3,
            "why": "Antwort d bestätigt die Warnung der Kollegin: „Dann zahlt die Agentur bis zu zwölf Wochen nichts“. Antwort e nennt ebenfalls die Agentur für Arbeit, dort geht es aber nur darum, wann man sich melden muss."
          }
        ]
      },
      {
        "title": "Lesen Teil 4: Aufgaben und Aufgabenverteilung",
        "skill": "lesen",
        "pts": 3,
        "instr": "Lesen Sie das Protokoll einer Besprechung der Abteilungsleitungen. Welche Ergänzung (a, b oder c) passt am besten?",
        "material": [
          {
            "h": "Protokoll der Abteilungsleitungsrunde – Kelmroth Maschinenbau GmbH",
            "t": "Datum: Montag, 18. Januar 2027, 9:00–10:30 Uhr\nLeitung: Dr. Karin Ostermeyer (KO), Geschäftsführung\nTeilnehmende: Cem Arıkan (CA), Leitung Einkauf; Judit Farkas (JF), Leitung Vertrieb; Malte Brodersen (MB), Leitung Produktion; Adaeze Nnamdi (AN), Leitung Personal\nEntschuldigt: Piotr Zieliński (PZ), Leitung IT\nProtokoll: Lennart Voss (LV), Leitung Logistik\n\nTOP 1: Lieferengpass bei Steuerungen\nCA berichtet, dass der Stammlieferant die Steuerungen für die Abfüllanlagen erst Mitte April liefern könne. Der Lagerbestand reiche noch für vier Anlagen. Ein Anbieter aus Österreich könne ab Anfang März einspringen, verlange aber rund 20 Prozent mehr. MB gibt zu bedenken, dass dessen Geräte vor dem Einbau geprüft werden müssten. Einzelne Geräte seien sofort lieferbar. KO entscheidet, dass CA dort zunächst zwei Testgeräte bestellt. Über eine größere Menge werde erst gesprochen, wenn das Ergebnis vorliege. MB schließt den Test bis zum 12. Februar ab.\n\nTOP 2: Reihenfolge der Aufträge\nBis Ende März sind sieben Anlagen zugesagt, mit dem Lagerbestand lassen sich jedoch nur vier fertigstellen. MB schlägt vor, streng nach dem Bestelldatum vorzugehen. JF widerspricht: Zwei Kunden hätten sich für den Fall einer Verspätung eine Vertragsstrafe zusichern lassen, obwohl sie erst spät bestellt hätten. Man einigt sich darauf, diese beiden Anlagen zuerst zu bauen; danach gilt das Bestelldatum. JF ruft die Kunden, die länger warten müssen, bis Freitag, 22. Januar, persönlich an. Die neuen Liefertermine bestätigt LV anschließend schriftlich.\n\nTOP 3: Messestand in Kassel\nAuf der Fachmesse vom 13. bis 16. April sollte eigentlich die neue Abfüllanlage vorgeführt werden. MB hält das für nicht vertretbar, da auch dafür eine der knappen Steuerungen nötig wäre. JF befürchtet, dass ein Stand ohne Maschine kaum Publikum anziehe. KO beschließt daher einen Kompromiss: Gezeigt wird das Vorgängermodell aus dem Schulungsraum, die neue Anlage wird auf einem großen Bildschirm in einem kurzen Film vorgestellt. MB lässt das Vorgängermodell bis zum 19. März überholen. JF beauftragt eine Agentur mit dem Film.\n\nTOP 4: Personal für die Messe\nAN teilt mit, dass sich bisher sechs Personen gemeldet hätten, alle aus dem Vertrieb. JF wünscht sich zusätzlich Fachleute aus der Montage, weil Kunden häufig technische Fragen stellten. MB kann wegen der Auftragslage nur zwei Personen entbehren, und auch diese nur für die ersten beiden Messetage. JF ist damit einverstanden. MB nennt AN die Namen bis zum 5. Februar. Die Hotelzimmer bucht AN für alle gemeinsam. Den Aufbau am 12. April übernimmt die Logistik.\n\nTOP 5: Samstagsarbeit im Mai\nSobald der Stammlieferant wieder liefert, müssen die verspäteten Anlagen zügig gebaut werden. MB schlägt deshalb zusätzliche Schichten an drei Samstagen im Mai vor. KO unterstützt den Vorschlag. AN weist darauf hin, dass der Betriebsrat zustimmen müsse; sie werde das Thema am 2. Februar in der gemeinsamen Sitzung ansprechen. KO bittet darum, die Belegschaft bis dahin nicht zu informieren. MB ergänzt, viele in seiner Abteilung hätten lieber freie Tage als mehr Geld. AN nimmt diesen Punkt in das Gespräch mit.\n\nTOP 6: Verschiedenes\nPZ lässt ausrichten, dass das Bestellsystem am Samstag, 30. Januar, wegen Wartungsarbeiten nicht erreichbar sei. LV erinnert daran, dass Lieferungen seit Jahresbeginn nur noch über Tor 3 angenommen werden. Einige Lieferanten hielten sich noch nicht daran; CA schreibt sie an. Nächste Besprechung: Montag, 15. Februar 2027, 9:00 Uhr."
          }
        ],
        "items": [
          {
            "q": "Bei dem Anbieter aus Österreich …",
            "opts": [
              "sind die Steuerungen billiger als beim Stammlieferanten.",
              "bestellt die Firma vorerst nur Geräte zum Ausprobieren.",
              "wird gekauft, sobald der eigene Lagerbestand verbraucht ist."
            ],
            "a": 1,
            "why": "KO entscheidet, dass CA „dort zunächst zwei Testgeräte bestellt“. Billiger (a) ist der Anbieter nicht, er verlangt mehr. Ob man weitere Geräte kauft (c), hängt vom Testergebnis ab und nicht vom Lagerbestand."
          },
          {
            "q": "Zuerst gebaut werden die Anlagen für die Kunden, …",
            "opts": [
              "die am frühesten bestellt haben.",
              "denen Frau Farkas am Telefon neue Termine nennt.",
              "bei denen eine Verspätung die Firma Geld kosten würde."
            ],
            "a": 2,
            "why": "Zwei Kunden haben sich „für den Fall einer Verspätung eine Vertragsstrafe zusichern lassen“, ihre Anlagen kommen zuerst. Das Bestelldatum (a) zählt erst danach, und Frau Farkas ruft diejenigen an, „die länger warten müssen“ (b)."
          },
          {
            "q": "Auf der Messe in Kassel …",
            "opts": [
              "ist die neue Abfüllanlage nur im Film zu sehen.",
              "führt die Firma die neue Abfüllanlage ohne Steuerung vor.",
              "kommt der Stand ganz ohne Maschine aus."
            ],
            "a": 0,
            "why": "Die neue Anlage wird „in einem kurzen Film vorgestellt“. Eine Maschine steht trotzdem auf dem Stand (c), nämlich „das Vorgängermodell aus dem Schulungsraum“."
          },
          {
            "q": "Die Fachleute aus der Montage …",
            "opts": [
              "sind nur in der ersten Hälfte der Messe dabei.",
              "bauen den Messestand vor der Eröffnung auf.",
              "melden sich selbst bei Frau Nnamdi an."
            ],
            "a": 0,
            "why": "Sie kommen „nur für die ersten beiden Messetage“, und die Messe dauert vier Tage. Den Aufbau (b) übernimmt die Logistik, und die Namen gibt Herr Brodersen weiter (c)."
          },
          {
            "q": "Die Samstagsschichten im Mai …",
            "opts": [
              "werden der Belegschaft noch im Januar angekündigt.",
              "werden auf Wunsch der Produktion mit freien Tagen ausgeglichen.",
              "stehen noch nicht fest, weil eine Zustimmung fehlt."
            ],
            "a": 2,
            "why": "Frau Nnamdi weist darauf hin, „dass der Betriebsrat zustimmen müsse“, und spricht erst am 2. Februar mit ihm. Bis dahin soll die Belegschaft nichts erfahren (a). Freie Tage (b) sind bisher nur ein Wunsch, der besprochen wird."
          }
        ]
      }
    ] },
    { id: 'lesen-schreiben', title: 'Lesen und Schreiben', minutes: 20, note: 'Erst die beiden Texte lesen und die Aufgaben 1–2 lösen, dann die Antwort-E-Mail schreiben. Plane ca. 5 Minuten zum Lesen und 15 Minuten zum Schreiben ein.', parts: [
      { title: 'Lesen und Schreiben Teil 1: Kundenbeschwerde verstehen', skill: 'lesen', pts: 3,
        instr: 'Sie arbeiten im Kundenservice der Firma Haldenried Büromöbel GmbH in Essen (Büromöbel). Lesen Sie die E-Mail einer Kundin und die Nachricht Ihres Chefs. Welche Lösung (a, b oder c) ist richtig?',
        material: [
          { h: 'E-Mail der Kundin', t: 'Von: Kerstin Albrecht, Leiterin Verwaltung, Wohnungsbau Ruhr eG, Bochum\nAn: Haldenried Büromöbel GmbH, Kundenservice\nBetreff: Lieferung von 20 höhenverstellbaren Schreibtischen\n\nSehr geehrte Damen und Herren,\n\nam 14. Januar haben Sie endlich unsere 20 Schreibtische geliefert – eine Woche später als vereinbart. Niemand hat uns über die Verspätung informiert, sodass sechs Kolleginnen und Kollegen eine Woche lang an provisorischen Tischen arbeiten mussten. Drei Tischplatten haben außerdem tiefe Kratzer, und Ihre Monteure haben die ganze Verpackung im Flur liegen lassen.\n\nIn Ihrer Rechnung finde ich zudem 900 Euro für die Montage, obwohl in Ihrem Angebot ausdrücklich „Montage inklusive“ stand.\n\nIch erwarte eine Erklärung, eine schnelle Lösung für die beschädigten Tische und eine korrigierte Rechnung. Sonst werden wir unsere nächste Bestellung für das neue Bürogebäude bei einem anderen Anbieter aufgeben.\n\nMit freundlichen Grüßen\nKerstin Albrecht' },
          { h: 'Nachricht des Chefs', t: 'Bitte antworten Sie Frau Albrecht heute noch in meinem Namen:\n– entschuldigen, Kritik berechtigt\n– Verspätung: Produktionsproblem beim Hersteller; wir hätten informieren müssen\n– Kratzer: 3 neue Tischplatten, Austausch nächsten Dienstag oder Mittwoch → Wunschtermin erfragen\n– Verpackung: wird morgen Vormittag abgeholt\n– Rechnung: Montage war ein Fehler, 900 € storniert, neue Rechnung kommt per E-Mail\n– als Entschuldigung: 10 % Rabatt auf die Bestellung für das neue Bürogebäude\n– Ansprechpartner ab jetzt: Herr Kaminski, Tel. 0171 39200 56\nGruß, R. Busch' }
        ],
        items: [
          { q: 'Worüber beschwert sich Frau Albrecht unter anderem?', opts: ['a) über die falsche Farbe der Schreibtische', 'b) über unfreundliche Monteure', 'c) über beschädigte Tischplatten und Verpackung im Flur'], a: 2, why: '„Drei Tischplatten haben … tiefe Kratzer, und Ihre Monteure haben die ganze Verpackung im Flur liegen lassen.“' },
          { q: 'Was bietet die Firma an?', opts: ['a) alle 20 Schreibtische zurückzunehmen', 'b) neue Tischplatten und eine korrigierte Rechnung', 'c) die kostenlose Montage bei der nächsten Bestellung'], a: 1, why: '3 neue Tischplatten, Montage storniert, neue Rechnung – dazu 10 % Rabatt auf die nächste Bestellung.' }
        ] },
      { kind: 'write', title: 'Lesen und Schreiben Teil 2: Antwort an die Kundin', skill: 'schreiben', pts: 16,
        instr: 'Schreiben Sie im Namen Ihres Chefs eine Antwort-E-Mail an Frau Albrecht. Setzen Sie alle Anweisungen Ihres Chefs um. Richtwert: ca. 100 Wörter (der offizielle Modelltest gibt keine Wortzahl vor). Achten Sie auf Anrede, Gruß und einen höflichen, professionellen Ton.',
        options: [{ h: 'Antwort an Frau Albrecht', situation: 'Sie arbeiten im Kundenservice der Haldenried Büromöbel GmbH. Frau Albrecht hat sich über eine Lieferung von Schreibtischen beschwert. Ihr Chef, Herr Busch, bittet Sie, in seinem Namen zu antworten.', task: 'Schreiben Sie eine Antwort-E-Mail an Frau Albrecht und setzen Sie alle Punkte aus der Nachricht Ihres Chefs um.',
          points: ['Entschuldigung, Kritik ist berechtigt', 'Grund für die Verspätung – und dass man hätte informieren müssen', 'Lösung für die Kratzer (neue Tischplatten, Terminfrage) und für die Verpackung', 'Korrektur der Rechnung', 'Entschuldigungsangebot: 10 % Rabatt auf die nächste Bestellung', 'neuer Ansprechpartner mit Telefonnummer'],
          muster: 'Betreff: Ihre Beschwerde zur Lieferung vom 14. Januar\n\nSehr geehrte Frau Albrecht,\n\nvielen Dank für Ihre E-Mail. Ihre Kritik ist völlig berechtigt, und ich möchte mich bei Ihnen und Ihrem Team aufrichtig entschuldigen.\n\nDie Lieferung hat sich verzögert, weil es beim Hersteller ein Produktionsproblem gab. Wir hätten Sie darüber selbstverständlich sofort informieren müssen.\n\nFür die drei beschädigten Tische erhalten Sie neue Tischplatten. Der Austausch ist am nächsten Dienstag oder Mittwoch möglich – bitte teilen Sie uns mit, welcher Tag Ihnen besser passt. Die Verpackung holen wir bereits morgen Vormittag ab.\n\nDie Montage hätte nicht berechnet werden dürfen. Wir haben die 900 Euro storniert, die korrigierte Rechnung erhalten Sie per E-Mail.\n\nAls Entschuldigung gewähren wir Ihnen 10 % Rabatt auf Ihre Bestellung für das neue Bürogebäude. Ihr Ansprechpartner ist ab sofort Herr Kaminski, Tel. 0171 39200 56.\n\nMit freundlichen Grüßen\nRalf Busch\nHaldenried Büromöbel GmbH' }],
        minWords: 100,
        check: ['Formelle Anrede und passender Gruß', 'Dank und Entschuldigung am Anfang', 'Grund für die Verspätung genannt und Fehler zugegeben (nicht informiert)', 'Neue Tischplatten mit Terminfrage, Abholung der Verpackung', 'Rechnungskorrektur klar beschrieben (900 € storniert)', 'Rabatt auf die nächste Bestellung angeboten', 'Ansprechpartner mit Telefonnummer', 'Höflicher, professioneller Ton (keine Ausreden, kein Umgangston)'] }
    ] },
    { id: 'hoeren', title: 'Hören', minutes: 20, note: 'Lies vor jedem Hörtext die Aufgaben. Du hörst alle Teile nur einmal.', parts: [
      { title: 'Hören Teil 1: Arbeitsabläufe, Probleme, Vorschläge', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören drei kurze Gespräche unter Kolleginnen und Kollegen. Zu jedem Gespräch gibt es eine Aussage (richtig oder falsch) und eine Aufgabe (a, b oder c). Sie hören jedes Gespräch einmal.',
        audio: [
          { h: 'Gespräch 1 – in der Produktion', lines: [
            { s: 'm', t: 'Dariusz, die Fräsmaschine vier ist heute schon dreimal stehen geblieben.' },
            { s: 'm2', t: 'Ich weiß. Wahrscheinlich ist es wieder der Temperatursensor. Die Instandhaltung kommt aber erst nach der Mittagspause.' },
            { s: 'm', t: 'Bis dahin verlieren wir zu viel Zeit. Der Auftrag für Schneider muss am Donnerstag raus.' },
            { s: 'm2', t: 'Wir könnten die restlichen Teile auf der Sechs fertigen. Die ist zwar langsamer, aber sie läuft wenigstens.' },
            { s: 'm', t: 'Und das Programm?' },
            { s: 'm2', t: 'Das spiele ich in zehn Minuten rüber. Sag bitte nur der Spätschicht Bescheid, dass die Sechs heute belegt ist.' }
          ] },
          { h: 'Gespräch 2 – in der Arztpraxis', lines: [
            { s: 'f', t: 'Sabine, der Grippeimpfstoff ist gerade gekommen. Zweihundert Dosen. Wohin damit? Unser Kühlschrank ist voll.' },
            { s: 'f2', t: 'Oh. Nimm erst mal die Getränke vom Team raus, die gehören da sowieso nicht rein.' },
            { s: 'f', t: 'Hab ich schon. Es reicht trotzdem nicht.' },
            { s: 'f2', t: 'Dann bring die Hälfte in den Kühlschrank im Labor. Aber trag die Temperatur dort jeden Morgen ins Protokoll ein, das kontrolliert das Gesundheitsamt.' },
            { s: 'f', t: 'Okay. Sollen wir eigentlich mehr Impftermine anbieten?' },
            { s: 'f2', t: 'Ja, ab nächster Woche auch dienstags nachmittags. Ich sag es Doktor Weber, und du stellst die Termine bitte online.' }
          ] },
          { h: 'Gespräch 3 – im Kundenservice', lines: [
            { s: 'm', t: 'Frau Ahrens, ich habe hier einen Kunden in der Leitung, der seit zwei Wochen kein Internet hat. Er will sofort kündigen.' },
            { s: 'f', t: 'Zwei Wochen? War denn noch kein Techniker da?' },
            { s: 'm', t: 'Doch, letzten Montag. Aber die Störung liegt wohl am Verteilerkasten auf der Straße. Da muss die Netzabteilung ran, und die hat erst nächste Woche einen Termin.' },
            { s: 'f', t: 'Okay. Bieten Sie ihm erst mal Folgendes an: Wir erstatten ihm die Grundgebühr für den ganzen Monat und schicken ihm einen mobilen WLAN-Router, bis alles wieder läuft.' },
            { s: 'm', t: 'Und wenn er trotzdem kündigen will?' },
            { s: 'f', t: 'Dann verbinden Sie ihn mit der Kollegin von der Kundenbindung. Die kann noch mehr anbieten.' }
          ] }
        ],
        items: [
          { au: 0, q: 'Die Instandhaltung repariert die Maschine sofort.', opts: ['Richtig', 'Falsch'], a: 1, why: '„Die Instandhaltung kommt aber erst nach der Mittagspause.“' },
          { au: 0, q: 'Was schlägt Dariusz vor?', opts: ['a) Den Auftrag für Schneider zu verschieben.', 'b) Die Teile auf einer anderen Maschine zu fertigen.', 'c) Die Spätschicht länger arbeiten zu lassen.'], a: 1, why: '„Wir könnten die restlichen Teile auf der Sechs fertigen.“' },
          { au: 1, q: 'Die Temperatur im Labor-Kühlschrank muss jeden Tag notiert werden.', opts: ['Richtig', 'Falsch'], a: 0, why: '„… trag die Temperatur dort jeden Morgen ins Protokoll ein“.' },
          { au: 1, q: 'Was soll die Mitarbeiterin tun, die den Impfstoff angenommen hat?', opts: ['a) Mehr Impfstoff bestellen.', 'b) Doktor Weber informieren.', 'c) Die neuen Impftermine online stellen.'], a: 2, why: '„Ich sag es Doktor Weber, und du stellst die Termine bitte online.“' },
          { au: 2, q: 'Beim Kunden war noch kein Techniker.', opts: ['Richtig', 'Falsch'], a: 1, why: '„Doch, letzten Montag.“ Die Störung liegt am Verteilerkasten.' },
          { au: 2, q: 'Was soll der Mitarbeiter dem Kunden zuerst anbieten?', opts: ['a) Die Erstattung der Grundgebühr und einen mobilen Router.', 'b) Einen neuen Vertrag mit Rabatt.', 'c) Einen schnelleren Termin mit einem Techniker.'], a: 0, why: '„Wir erstatten ihm die Grundgebühr für den ganzen Monat und schicken ihm einen mobilen WLAN-Router“.' }
        ] },
      { title: 'Hören Teil 2: Argumente', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören vier kurze Gespräche. Welcher Satz (a–f) passt zu welchem Gespräch? Zwei Sätze passen nicht. Sie haben jetzt eine Minute Zeit, die Sätze a–f zu lesen. Sie hören jedes Gespräch einmal.',
        audio: [
          { h: 'Gespräch 1 – im Maschinenbau', lines: [
            { s: 'm', t: 'Herr Brückner, Sie gehen doch im Sommer in Rente. Wer kümmert sich dann eigentlich um die alten Pressen? Die kennt doch keiner so gut wie Sie.' },
            { s: 'm2', t: 'Genau das ist das Problem. Ich habe der Werksleitung vorgeschlagen, dass ich die letzten sechs Monate im Tandem mit einem jüngeren Kollegen arbeite. Der läuft überall mit, und ich zeige ihm die ganzen Tricks, die in keinem Handbuch stehen.' },
            { s: 'm', t: 'Und, hat die Werksleitung zugestimmt?' },
            { s: 'm2', t: 'Noch nicht. Die sagen, das kostet doppelt. Aber wenn hier mal eine Presse drei Tage steht, weil keiner weiß, was los ist, dann kostet das viel mehr.' }
          ] },
          { h: 'Gespräch 2 – im Messebau', lines: [
            { s: 'f', t: 'Ich habe gehört, ihr macht jetzt jeden Morgen so eine Runde im Stehen?' },
            { s: 'm', t: 'Ja, seit einem Monat. Um acht treffen wir uns zehn Minuten am Whiteboard. Jeder sagt kurz: Was mache ich heute, wo hakt es? Fertig.' },
            { s: 'f', t: 'Und das bringt was? Wir haben einmal pro Woche unsere Teamsitzung, und die dauert anderthalb Stunden.' },
            { s: 'm', t: 'Genau deshalb. Seit wir das machen, brauchen wir die lange Sitzung kaum noch. Viele Probleme lösen wir gleich am Morgen und nicht erst am Freitag. Und weil alle stehen, redet keiner endlos.' }
          ] },
          { h: 'Gespräch 3 – in der Apotheke', lines: [
            { s: 'f', t: 'Jana, du bist ja ganz blass. Was ist los?' },
            { s: 'f2', t: 'Ich habe gestern einer Kundin die falsche Dosierung auf das Etikett geschrieben. Gemerkt habe ich es erst heute Morgen.' },
            { s: 'f', t: 'Oh je. Hast du es der Chefin schon gesagt?' },
            { s: 'f2', t: 'Noch nicht. Ich habe Angst, dass sie sauer wird.' },
            { s: 'f', t: 'Sag es ihr sofort. Je schneller, desto besser, dann kann man die Kundin noch anrufen. Bei uns wird niemand wegen eines Fehlers fertiggemacht. Schlimm ist nur, wenn man ihn verschweigt. Und wir können alle daraus lernen, damit es nicht noch einmal passiert.' }
          ] },
          { h: 'Gespräch 4 – im Steuerbüro', lines: [
            { s: 'm', t: 'Herr Hansen, darf ich mal etwas vorschlagen? Unsere Kernarbeitszeit von acht bis sechzehn Uhr – brauchen wir die eigentlich noch?' },
            { s: 'm2', t: 'Wie meinen Sie das?' },
            { s: 'm', t: 'Na ja, die meisten Mandanten schicken ihre Unterlagen inzwischen digital. Ob ich die Buchhaltung um sieben oder um zehn mache, ist doch egal, solange die Fristen eingehalten werden. Ich könnte morgens mein Kind in die Kita bringen und dafür abends länger arbeiten.' },
            { s: 'm2', t: 'Und wenn ein Mandant anruft?' },
            { s: 'm', t: 'Dafür machen wir einen Telefondienst, abwechselnd. Wichtig ist doch, dass die Arbeit gut und pünktlich erledigt wird, und nicht, wann genau ich am Schreibtisch sitze.' }
          ] }
        ],
        opts: ['a) Wer neu im Betrieb ist, sollte zuerst alle Abteilungen kennenlernen.', 'b) Kurze tägliche Besprechungen sparen dem Team Zeit.', 'c) Beschäftigte sollten ihre Arbeitszeit selbst einteilen dürfen, wenn die Arbeit erledigt wird.', 'd) Erfahrene Beschäftigte sollten ihr Wissen rechtzeitig an Jüngere weitergeben.', 'e) Kunden schätzen eine persönliche Beratung mehr als eine Hotline.', 'f) Fehler sollte man offen ansprechen, statt sie zu verstecken.'],
        items: [
          { au: 0, q: 'Gespräch 1: Welcher Satz passt?', a: 3, why: 'Herr Brückner will im Tandem einem jüngeren Kollegen „die ganzen Tricks“ zeigen, bevor er in Rente geht.' },
          { au: 1, q: 'Gespräch 2: Welcher Satz passt?', a: 1, why: 'Zehn Minuten am Morgen: „… brauchen wir die lange Sitzung kaum noch.“' },
          { au: 2, q: 'Gespräch 3: Welcher Satz passt?', a: 5, why: '„Schlimm ist nur, wenn man ihn verschweigt. Und wir können alle daraus lernen …“' },
          { au: 3, q: 'Gespräch 4: Welcher Satz passt?', a: 2, why: '„Wichtig ist doch, dass die Arbeit gut und pünktlich erledigt wird, und nicht, wann genau ich am Schreibtisch sitze.“' }
        ] },
      { title: 'Hören Teil 3: Unternehmensinformationen', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören eine Information für alle Mitarbeiterinnen und Mitarbeiter. Welche Lösung (a, b oder c) ist richtig? Sie hören die Information einmal.',
        audio: [{ h: 'Information zum Umzug – Haldenried Büromöbel GmbH', lines: [
          { s: 'f', t: 'Guten Morgen zusammen! Ich möchte Ihnen heute die wichtigsten Informationen zu unserem Umzug in das neue Gebäude am Stadthafen geben. Der Umzug findet vom zwölften bis zum vierzehnten März statt, also von Freitag bis Sonntag. Ab Montag, dem fünfzehnten, arbeiten dann alle am neuen Standort.' },
          { s: 'f', t: 'Jede Abteilung bekommt nächste Woche Umzugskartons. Bitte packen Sie Ihre Sachen bis Donnerstag, den elften März, und beschriften Sie jeden Karton mit Ihrem Namen und Ihrer neuen Raumnummer. Computer und Bildschirme packen Sie bitte nicht selbst ein, darum kümmert sich die IT.' },
          { s: 'f', t: 'Im neuen Gebäude gibt es leider keine festen Parkplätze mehr. Wir haben aber einen Vertrag mit den Verkehrsbetrieben: Wer mit Bus und Bahn zur Arbeit kommt, bekommt das Deutschlandticket komplett von der Firma bezahlt. Für Fahrräder gibt es eine abschließbare Garage mit Ladestationen für E-Bikes.' },
          { s: 'f', t: 'Die Kantine im neuen Haus öffnet erst im April. Bis dahin kommt mittags ein Foodtruck auf den Hof, und Sie bekommen pro Arbeitstag einen Essenszuschuss von fünf Euro.' },
          { s: 'f', t: 'Und zum Schluss noch etwas Schönes: Am Samstag, dem siebenundzwanzigsten März, laden wir zu einem Tag der offenen Tür ein. Bringen Sie gern Ihre Familien mit, es gibt Führungen durch das Haus und ein Programm für Kinder.' }
        ] }],
        items: [
          { q: '1. Was müssen die Mitarbeitenden bis zum 11. März tun?', opts: ['a) Ihre Computer und Bildschirme einpacken.', 'b) Ihre Sachen packen und die Kartons beschriften.', 'c) Der IT ihre neue Raumnummer melden.'], a: 1, why: '„Bitte packen Sie Ihre Sachen bis Donnerstag, den elften März, und beschriften Sie jeden Karton …“' },
          { q: '2. Wer mit Bus und Bahn zur Arbeit kommt, …', opts: ['a) bekommt ein E-Bike von der Firma.', 'b) bekommt einen Platz in der Fahrradgarage.', 'c) muss für das Deutschlandticket nichts bezahlen.'], a: 2, why: '„… bekommt das Deutschlandticket komplett von der Firma bezahlt.“' },
          { q: '3. Was gilt bis April für das Mittagessen?', opts: ['a) Man bekommt jeden Arbeitstag einen Zuschuss.', 'b) Die alte Kantine bleibt geöffnet.', 'c) Es gibt am neuen Standort kein Essen.'], a: 0, why: '„… Sie bekommen pro Arbeitstag einen Essenszuschuss von fünf Euro.“' },
          { q: '4. Was findet am 27. März statt?', opts: ['a) Der Umzug der IT.', 'b) Ein Tag der offenen Tür für die Familien.', 'c) Die Eröffnung der Kantine.'], a: 1, why: '„Am Samstag, dem siebenundzwanzigsten März, laden wir zu einem Tag der offenen Tür ein. Bringen Sie gern Ihre Familien mit“.' }
        ] },
      { title: 'Hören Teil 4: Anliegen am Telefon', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören fünf Nachrichten auf dem Anrufbeantworter. Welche Lösung (a, b oder c) ist richtig? Sie hören jede Nachricht einmal.',
        audio: [
          { h: 'Nachricht 1', lines: [{ s: 'm', t: 'Guten Tag, hier spricht Kessler vom Ausstellerservice der Messe Köln. Ihr Antrag auf einen Starkstromanschluss für Ihren Stand in Halle drei ist bei uns eingegangen. Leider fehlt noch die Unterschrift der verantwortlichen Person. Bitte schicken Sie uns das unterschriebene Formular bis Freitag, sonst können wir den Anschluss nicht rechtzeitig verlegen.' }] },
          { h: 'Nachricht 2', lines: [{ s: 'f', t: 'Guten Tag, hier ist die Praxis Doktor Weber. Ihre Laborwerte sind da, und es ist alles in Ordnung. Sie müssen also nicht noch einmal zur Blutabnahme kommen. Das neue Rezept für Ihr Schilddrüsenmedikament liegt ab morgen bei uns am Empfang für Sie bereit.' }] },
          { h: 'Nachricht 3', lines: [{ s: 'm', t: 'Ja, guten Tag, Polat hier, Spedition Rhein-Ruhr. Die Ersatzteile für Ihre Fräsmaschine kommen schon heute Nachmittag und nicht erst morgen. Bitte sorgen Sie dafür, dass jemand mit einem Gabelstapler an Tor drei wartet, die Kiste wiegt über dreihundert Kilo.' }] },
          { h: 'Nachricht 4', lines: [{ s: 'f', t: 'Hallo Herr Okoro, hier ist Maria Lehmann. Unsere Mandantin, Frau Brenner, hat angerufen. Sie braucht ihre Steuererklärung nicht erst Ende Mai, sondern schon bis zum fünfzehnten April, weil sie bei ihrer Bank einen Kredit beantragen möchte. Können Sie das schaffen? Rufen Sie sie bitte direkt zurück.' }] },
          { h: 'Nachricht 5', lines: [{ s: 'm', t: 'Guten Tag, hier ist Weidner vom Straßenverkehrsamt. Ihr Antrag auf eine Halteverbotszone für den Umzugswagen vor Ihrem Firmengebäude am zwölften März ist genehmigt. Die Halteverbotsschilder müssen Sie aber selbst aufstellen, und zwar spätestens drei Tage vorher. Die Schilder kann man bei einer Verleihfirma mieten.' }] }
        ],
        items: [
          { au: 0, q: '1. Was fehlt der Messe noch?', opts: ['a) Die Bezahlung des Anschlusses.', 'b) Eine Unterschrift auf dem Formular.', 'c) Der Plan für den Stand.'], a: 1, why: '„Leider fehlt noch die Unterschrift der verantwortlichen Person.“' },
          { au: 1, q: '2. Was soll der Patient tun?', opts: ['a) Ab morgen das Rezept am Empfang abholen.', 'b) Einen neuen Termin für die Blutabnahme machen.', 'c) Die Praxis zurückrufen.'], a: 0, why: '„Das neue Rezept … liegt ab morgen bei uns am Empfang für Sie bereit.“ Eine neue Blutabnahme ist nicht nötig.' },
          { au: 2, q: '3. Was soll die Firma tun?', opts: ['a) Die Lieferung auf morgen verschieben.', 'b) Die Ersatzteile selbst abholen.', 'c) Jemanden mit einem Gabelstapler zum Tor schicken.'], a: 2, why: '„… dass jemand mit einem Gabelstapler an Tor drei wartet“.' },
          { au: 3, q: '4. Warum braucht Frau Brenner die Steuererklärung früher?', opts: ['a) Sie möchte einen Kredit beantragen.', 'b) Das Finanzamt hat die Frist geändert.', 'c) Sie zieht im Mai um.'], a: 0, why: '„… weil sie bei ihrer Bank einen Kredit beantragen möchte.“' },
          { au: 4, q: '5. Was muss die Firma selbst machen?', opts: ['a) Den Antrag noch einmal stellen.', 'b) Die Halteverbotsschilder rechtzeitig aufstellen.', 'c) Den Umzugswagen beim Amt anmelden.'], a: 1, why: '„Die Halteverbotsschilder müssen Sie aber selbst aufstellen, und zwar spätestens drei Tage vorher.“' }
        ] }
    ] },
    { id: 'hoeren-schreiben', title: 'Hören und Schreiben', minutes: 5, note: 'Du hörst einen Anruf einmal. Löse Aufgabe 1 und schreib dann eine Telefonnotiz für deine Kollegin. Mach dir schon beim Hören Notizen.', parts: [
      { title: 'Hören und Schreiben Teil 1: Anruf eines Kunden', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie arbeiten bei der Firma Messebau Rhein GmbH in Düsseldorf. Sie hören eine Nachricht auf der Mailbox. Welche Lösung (a, b oder c) ist richtig? Sie hören die Nachricht einmal.',
        audio: [{ h: 'Mailbox – Messebau Rhein', lines: MAILBOX }],
        items: [{ au: 0, q: 'Was möchte Herr Stöver?', opts: ['a) den Messestand stornieren, weil die Messe ausfällt', 'b) Änderungen am Messestand und ein neues Angebot', 'c) einen früheren Termin für den Aufbau, weil die Messe früher beginnt'], a: 1, why: 'Er möchte einen dritten Tisch, eine Küche und das neue Logo – und bis Ende der Woche ein neues Angebot mit den Mehrkosten.' }] },
      { kind: 'write', title: 'Hören und Schreiben Teil 2: Telefonnotiz', skill: 'schreiben', pts: 6, plays: 1,
        instr: 'Schreiben Sie für Ihre Kollegin Frau Neumann eine Telefonnotiz zu diesem Anruf. Notieren Sie alle wichtigen Informationen. Stichpunkte sind erlaubt, die Notiz muss aber für Frau Neumann ohne Rückfrage verständlich sein. In der Prüfung hören Sie die Nachricht nur einmal (für beide Aufgaben) – hier können Sie sie zur Übung noch einmal abspielen.',
        audio: [{ h: 'Mailbox – Messebau Rhein (Wiederholung)', lines: MAILBOX }],
        options: [{ h: 'Telefonnotiz', situation: 'Frau Neumann ist bei Messebau Rhein die Projektleiterin für den Messestand der Firma Optivis.', task: 'Schreiben Sie eine Telefonnotiz für Frau Neumann mit allen wichtigen Informationen.',
          points: ['Anrufer und Firma', 'Rückrufnummer', 'Anliegen und Messe (Ort, Termin)', 'Details: Tische, Küche, neues Logo, Aufbau bis wann', 'Was Frau Neumann tun soll (inkl. Frist)'],
          muster: 'Telefonnotiz für Frau Neumann – Mailbox\n\nAnrufer: Daniel Stöver, Marketingleiter, Optivis (Mainz)\nRückruf: 06131 24 90 57\nAnliegen: Änderungen am Messestand Fachmesse Medizintechnik Köln, 4.–7. Juni\nDetails: 3 statt 2 Besprechungstische; zusätzlich kleine Küche (Kaffeemaschine, Kühlschrank); neues Logo – Druckdatei kommt bis Mittwoch per Mail, alte Datei NICHT verwenden; Aufbau muss am 3. Juni bis 18 Uhr fertig sein (Techniktest am Abend)\nTo do: bis Ende der Woche neues Angebot mit Mehrkosten an Herrn Stöver schicken' }],
        minWords: 20,
        check: ['Name, Funktion und Firma des Anrufers', 'Rückrufnummer vollständig und richtig', 'Messe mit Ort und Termin', 'Alle Änderungen: dritter Tisch, Küche, neues Logo (alte Datei nicht verwenden)', 'Aufbau am 3. Juni bis 18 Uhr fertig', 'Aufgabe mit Frist (neues Angebot bis Ende der Woche)'] }
    ] },
    { id: 'sprachbausteine', title: 'Sprachbausteine und Schreiben', minutes: 35, note: 'Löse die Sprachbausteine zügig (ca. 10 Minuten) und nutze die restliche Zeit für den Forumsbeitrag.', parts: [
      { title: 'Sprachbausteine Teil 1', skill: 'schreiben', pts: 0.5,
        instr: 'Lesen Sie die Mitarbeiterinformation. Welches Wort (a–j) passt in die Lücken 1–6? Jedes Wort können Sie nur einmal verwenden. Vier Wörter bleiben übrig.',
        opts: ['a) außerdem', 'b) bevor', 'c) indem', 'd) je', 'e) sobald', 'f) sondern', 'g) sowohl', 'h) statt', 'i) während', 'j) wodurch'],
        material: [{ h: 'Mitarbeiterinformation – Maschinenbau Krone GmbH', t: 'Liebe Kolleginnen und Kollegen,\n\nab April bieten wir {1} in der Produktion als auch im Büro ein neues Gesundheitsprogramm an. Sie können {2} der Arbeitszeit an einer kurzen Rückenschule direkt am Arbeitsplatz teilnehmen. Die genauen Termine finden Sie im Intranet, {3} die Planung abgeschlossen ist.\n\nWer regelmäßig mitmacht, unterstützt nicht nur die eigene Gesundheit, {4} auch das Team: Weniger Krankheitstage bedeuten weniger Mehrarbeit für alle. {5} erhalten alle Teilnehmenden einen Zuschuss von 20 Euro im Monat für ein Fitnessstudio.\n\nBitte sprechen Sie mit Ihrer Schichtleitung, {6} Sie sich anmelden, damit die Termine in den Schichtplan passen.\n\nIhre Personalabteilung' }],
        items: [
          { q: '', a: 6, why: '„sowohl … als auch“: sowohl in der Produktion als auch im Büro.' },
          { q: '', a: 8, why: '„während der Arbeitszeit“ – Präposition mit Genitiv: in dieser Zeit.' },
          { q: '', a: 4, why: '„sobald die Planung abgeschlossen ist“ – direkt nach diesem Zeitpunkt, Verb am Ende.' },
          { q: '', a: 5, why: '„nicht nur …, sondern auch …“' },
          { q: '', a: 0, why: '„Außerdem erhalten alle …“ – eine weitere Information; danach steht das Verb auf Position 2.' },
          { q: '', a: 1, why: 'Zuerst mit der Schichtleitung sprechen, dann anmelden: „bevor Sie sich anmelden“.' }
        ] },
      { title: 'Sprachbausteine Teil 2', skill: 'schreiben', pts: 0.5,
        instr: 'Lesen Sie die E-Mail. Welche Lösung (a, b oder c) passt in die Lücken 1–6?',
        material: [{ h: 'E-Mail an einen Kunden', t: 'Betreff: Ihr Angebot für höhenverstellbare Schreibtische\n\nSehr geehrter Herr Demirci,\n\nBezug nehmend {1} Ihre Anfrage vom 3. Mai senden wir Ihnen gern unser Angebot für 15 höhenverstellbare Schreibtische. Wir würden uns sehr freuen, Sie bald {2} Kunden begrüßen zu dürfen.\n\nDas Angebot ist bis zum 31. Mai {3}. Bitte teilen Sie uns mit, {4} Sie die Montage selbst übernehmen möchten oder ob unser Team das für Sie erledigen soll. Die Lieferung erfolgt innerhalb {5} drei Wochen nach Ihrer Bestellung.\n\n{6} Rückfragen stehe ich Ihnen jederzeit gern zur Verfügung.\n\nMit freundlichen Grüßen\nLukas Kaminski\nHaldenried Büromöbel GmbH' }],
        items: [
          { q: '', opts: ['a) an', 'b) auf', 'c) für'], a: 1, why: 'Feste Wendung: „Bezug nehmend auf + Akkusativ“.' },
          { q: '', opts: ['a) wie', 'b) zu', 'c) als'], a: 2, why: '„jemanden als Kunden begrüßen“ – „als“ nennt die Rolle.' },
          { q: '', opts: ['a) gültig', 'b) gilt', 'c) geltend'], a: 0, why: '„ist … gültig“ – nach „sein“ steht ein Adjektiv. „gilt“ ist schon ein Verb, „geltend“ passt nicht.' },
          { q: '', opts: ['a) dass', 'b) ob', 'c) wenn'], a: 1, why: 'Indirekte Frage mit zwei Möglichkeiten: „ob Sie … oder ob unser Team …“.' },
          { q: '', opts: ['a) vor', 'b) seit', 'c) von'], a: 2, why: '„innerhalb von drei Wochen“ – ohne Artikel steht „innerhalb von“.' },
          { q: '', opts: ['a) Bei', 'b) Mit', 'c) Zu'], a: 0, why: 'Feste Wendung: „Bei Rückfragen stehe ich Ihnen … zur Verfügung.“' }
        ] },
      { kind: 'write', title: 'Schreiben: Beitrag im Mitarbeiterforum', skill: 'schreiben', pts: 32,
        instr: 'Im Intranet Ihrer Firma gibt es ein Mitarbeiterforum. Wählen Sie eines der beiden Themen und schreiben Sie einen Beitrag. Äußern Sie Ihre Meinung, begründen Sie sie und nennen Sie Beispiele aus Ihrer Erfahrung. Richtwert: ca. 150 Wörter (der offizielle Modelltest gibt keine Wortzahl vor).',
        options: [
          { h: 'Thema A: Vier-Tage-Woche?', situation: 'Die Geschäftsleitung überlegt, eine Vier-Tage-Woche einzuführen: Alle arbeiten weiterhin 38 Stunden, aber an vier statt an fünf Tagen, also fast zehn Stunden pro Tag. Im Forum wird diskutiert.', task: 'Schreiben Sie einen Beitrag zum Thema Vier-Tage-Woche.',
            points: ['Ihre Meinung zur Vier-Tage-Woche', 'Vorteile und Nachteile', 'Beispiele aus Ihrem Arbeitsalltag oder Ihrem Umfeld', 'ein Vorschlag, wie man das Modell testen oder gestalten könnte'],
            muster: 'Liebe Kolleginnen und Kollegen,\n\ndie Idee einer Vier-Tage-Woche finde ich grundsätzlich spannend, ich sehe aber auch einige Probleme.\n\nEin klarer Vorteil wäre der zusätzliche freie Tag. Man hätte mehr Zeit für die Familie, für Arzttermine oder einfach zur Erholung. Außerdem würden viele von uns einen Tag weniger pendeln, was Zeit und Geld spart.\n\nAllerdings sind fast zehn Stunden pro Tag sehr lang. Ich arbeite im Kundenservice, und schon nach acht Stunden am Telefon bin ich ziemlich erschöpft. Zudem frage ich mich, wie Kolleginnen mit kleinen Kindern das schaffen sollen, wenn die Kita um 16 Uhr schließt. Und unsere Kunden erwarten, dass wir an fünf Tagen erreichbar sind.\n\nMein Vorschlag wäre deshalb, die Vier-Tage-Woche zunächst freiwillig und in einer Abteilung für drei Monate zu testen. Wichtig wäre ein Plan, damit an jedem Tag genug Personal da ist. Danach könnten wir gemeinsam entscheiden.\n\nViele Grüße\nMarina Petrova, Kundenservice' },
          { h: 'Thema B: Betriebsausflug oder Prämie?', situation: 'Bisher gab es jedes Jahr einen Betriebsausflug für alle. Einige Kolleginnen und Kollegen schlagen vor, das Geld lieber als Prämie an alle auszuzahlen. Im Forum wird diskutiert.', task: 'Schreiben Sie einen Beitrag zum Thema Betriebsausflug oder Prämie.',
            points: ['Ihre Meinung: Ausflug oder Prämie?', 'Gründe dafür und dagegen', 'Beispiele aus Ihrer Erfahrung', 'ein Vorschlag, wie man es in Zukunft machen könnte'],
            muster: 'Hallo zusammen,\n\nich habe die Diskussion mit Interesse gelesen und möchte mich klar für den Betriebsausflug aussprechen.\n\nNatürlich verstehe ich, dass eine Prämie für viele attraktiv ist. Gerade in Zeiten hoher Preise freut sich jeder über etwas mehr Geld. Allerdings wären es pro Person vermutlich nur etwa 80 Euro, nach Steuern noch weniger.\n\nDer Ausflug bringt dagegen etwas, das man nicht kaufen kann. Beim letzten Ausflug an den Rhein habe ich zum ersten Mal länger mit Kollegen aus der Produktion gesprochen. Seitdem klären wir viele Probleme direkt am Telefon statt per E-Mail – das spart Zeit und Ärger. Außerdem lernen neue Kolleginnen und Kollegen das Team viel schneller kennen.\n\nWas mich stört: Bisher hat immer die Geschäftsleitung das Ziel bestimmt. Mein Vorschlag ist daher, dass wir im Intranet über zwei oder drei Ziele abstimmen. Wer nicht mitfahren kann, zum Beispiel wegen der Kinderbetreuung, sollte einen Gutschein bekommen.\n\nViele Grüße\nTomasz Wójcik, Lager' }
        ],
        minWords: 150,
        check: ['Passende Anrede und Gruß für das Forum (mit Namen und Abteilung)', 'Eigene Meinung klar formuliert', 'Vorteile und Nachteile bzw. Gründe dafür und dagegen', 'Mindestens ein konkretes Beispiel aus der Erfahrung', 'Eigener Vorschlag', 'Klare Gliederung mit Absätzen und Konnektoren (allerdings, zudem, deshalb …)', 'ca. 150 Wörter (Richtwert)'] }
    ] },
    { id: 'sprechen', title: 'Sprechen', minutes: 16, note: 'Paarprüfung ohne Vorbereitungszeit. In Teil 1A und 1B sprichst du allein mit den Prüfenden, in Teil 1C erklärst du einen Aspekt aus dem Beitrag deiner Partnerin oder deines Partners, Teil 2 und 3 sprecht ihr zusammen. Sprich laut – nutze die Muster nach deinem Versuch zum Vergleich.', parts: [
      { kind: 'speak', title: 'Teil 1A: Über ein Thema sprechen', skill: 'sprechen', pts: 10, minutes: 2,
        instr: 'Wählen Sie eines der beiden Themen und sprechen Sie ca. 2 Minuten darüber. Die Prüfenden unterbrechen Sie nicht.',
        task: 'Thema A: Arbeiten im Alter\n• Bis zu welchem Alter möchten Sie arbeiten?\n• Welche Vorteile haben ältere Beschäftigte für eine Firma?\n• Welche Probleme kann es geben?\n• Wie ist die Situation in Ihrem Herkunftsland?\n\nThema B: Nachhaltigkeit im Betrieb\n• Was tut Ihr Betrieb für die Umwelt?\n• Was kann jede und jeder Einzelne tun?\n• Welche Kosten oder Nachteile gibt es?\n• Wie ist die Situation in Ihrem Herkunftsland?',
        prompts: ['Bitte wählen Sie ein Thema und sprechen Sie etwa zwei Minuten darüber.'],
        redemittel: ['Ich habe mich für das Thema … entschieden, weil …', 'Was mich persönlich betrifft, …', 'Ein großer Vorteil ist, dass …', 'Man darf allerdings nicht vergessen, dass …', 'In meinem Herkunftsland sieht es ganz anders aus: …', 'Zusammenfassend möchte ich sagen, dass …'],
        muster: 'Ich habe mich für das Thema Arbeiten im Alter entschieden, weil es in meiner Firma gerade viel diskutiert wird. Was mich persönlich betrifft, möchte ich bis 67 arbeiten, vielleicht am Ende in Teilzeit. Ein großer Vorteil älterer Beschäftigter ist ihre Erfahrung. In unserer Werkstatt kennt zum Beispiel ein Kollege mit 62 Jahren jede Maschine und hilft den Jüngeren bei schwierigen Reparaturen. Außerdem sind ältere Kolleginnen und Kollegen oft sehr zuverlässig. Man darf allerdings nicht vergessen, dass körperliche Arbeit mit dem Alter schwerer wird. Deshalb brauchen Firmen passende Arbeitsplätze, etwa mit Hebehilfen oder kürzeren Schichten. In meinem Herkunftsland sieht es ganz anders aus: Dort gehen viele schon mit 60 in Rente, aber die Rente ist so niedrig, dass viele nebenbei weiterarbeiten. Zusammenfassend möchte ich sagen, dass Firmen ältere Beschäftigte unbedingt halten sollten – aber mit fairen Bedingungen.',
        check: ['Thema klar eingeleitet und begründet', 'Alle vier Leitpunkte angesprochen', 'Eigene Beispiele aus dem Beruf genannt', 'Vorteile und Probleme abgewogen', 'Strukturiert mit Konnektoren (außerdem, allerdings, deshalb)', 'Zusammenfassung am Ende'] },
      { kind: 'speak', title: 'Teil 1B: Prüferfragen beantworten', skill: 'sprechen', pts: 14, minutes: 2,
        instr: 'Die Prüfenden stellen Ihnen Fragen zu Ihrem Thema. (Teil 1C, die Erläuterung eines Aspekts, ist hier nicht dabei.) Antworten Sie ausführlich (2–4 Sätze) und begründen Sie Ihre Antworten. (Hier: Fragen zum Thema „Arbeiten im Alter“; zum Thema Nachhaltigkeit wären die Fragen ähnlich.)',
        task: 'Beantworten Sie die Nachfragen der Prüfenden zu Ihrem Thema.',
        prompts: ['Sollte es eine feste Altersgrenze für die Rente geben, oder sollte jeder selbst entscheiden?', 'Was können jüngere Beschäftigte von älteren lernen – und umgekehrt?', 'Wie könnte eine Firma den Übergang in die Rente gut gestalten?', 'Würden Sie nach der Rente gern noch in Ihrem Beruf arbeiten? Warum oder warum nicht?'],
        redemittel: ['Ich bin eher der Meinung, dass …', 'Das hängt stark davon ab, …', 'Umgekehrt können Ältere …', 'Eine gute Lösung wäre zum Beispiel …', 'Ich könnte mir gut vorstellen, …, vorausgesetzt …'],
        muster: '1) Ich bin eher der Meinung, dass jeder selbst entscheiden sollte, innerhalb eines bestimmten Rahmens. Eine Dachdeckerin kann mit 67 kaum noch arbeiten, ein Steuerberater vielleicht schon.\n2) Jüngere können von der Erfahrung und der Ruhe der Älteren lernen, zum Beispiel im Umgang mit schwierigen Kunden. Umgekehrt können Ältere von den Jüngeren viel über digitale Werkzeuge lernen.\n3) Eine gute Lösung wäre zum Beispiel, die Arbeitszeit in den letzten zwei Jahren langsam zu reduzieren. So hat man Zeit, das Wissen an Nachfolger weiterzugeben.\n4) Ich könnte mir gut vorstellen, noch ein paar Stunden pro Woche zu arbeiten, vorausgesetzt, ich bin gesund. Ganz ohne Arbeit würde mir der Kontakt zu Menschen fehlen.',
        check: ['Jede Frage direkt beantwortet', 'Jede Antwort begründet', 'Ausführlich (2–4 Sätze) und mit Beispielen', 'Abwechslungsreiche Redemittel statt immer „Ich denke“'] },
      { kind: 'speak', title: 'Teil 2: Mit Kolleginnen und Kollegen sprechen', skill: 'sprechen', pts: 16, minutes: 3,
        instr: 'Sie sprechen mit einer Kollegin / einem Kollegen in der Pause. Sie arbeiten beide im Vertrieb einer Firma für Büromöbel. Reagieren Sie auf die Fragen, erzählen Sie von Ihren Erfahrungen und geben Sie Tipps. Fragen Sie auch nach.',
        task: 'Ihre Kollegin oder Ihr Kollege soll nächste Woche zum ersten Mal vor wichtigen Kunden eine Präsentation halten. Sie haben damit schon viel Erfahrung.\n\n• Wie bereitet man die Präsentation vor?\n• Was hilft gegen Nervosität?\n• Was macht man, wenn die Technik nicht funktioniert?\n• Wie reagiert man auf schwierige Fragen?',
        prompts: ['Du, ich muss nächste Woche zum ersten Mal vor Kunden präsentieren. Du machst das doch ständig, oder?', 'Wie bereitest du dich normalerweise vor?', 'Ich werde bestimmt total nervös. Was hilft dir dagegen?', 'Und was mache ich, wenn der Beamer plötzlich nicht funktioniert?', 'Was mache ich, wenn jemand eine Frage stellt, die ich nicht beantworten kann?'],
        redemittel: ['Ja, das kenne ich. Bei meiner ersten Präsentation …', 'Ich würde dir empfehlen, …', 'Mir hilft es immer, wenn …', 'Auf keinen Fall solltest du …', 'Wie ist das denn bei dir, …?', 'Das schaffst du bestimmt.'],
        muster: 'A: Du, ich muss nächste Woche zum ersten Mal vor Kunden präsentieren. Du machst das doch ständig, oder?\nB: Ja, und bei meiner ersten Präsentation hatte ich auch weiche Knie. Ich würde dir empfehlen, nicht zu viele Folien zu machen – lieber zehn gute als dreißig volle.\nA: Und wie bereitest du dich vor?\nB: Ich übe die Präsentation zweimal laut, einmal davon vor einer Kollegin. Und ich informiere mich vorher, wer im Raum sitzt und was die Kunden brauchen.\nA: Was hilft dir gegen Nervosität?\nB: Mir hilft es, den Anfang auswendig zu können. Wenn die ersten zwei Minuten gut laufen, bin ich ruhig. Wie ist das bei dir, wirst du schnell rot?\nA: Leider ja. Und wenn der Beamer nicht geht?\nB: Druck die wichtigsten Folien vorher aus und nimm sie mit. Dann kannst du einfach weitermachen.\nA: Und bei Fragen, die ich nicht beantworten kann?\nB: Auf keinen Fall solltest du etwas erfinden. Sag ehrlich: „Das kläre ich und melde mich morgen bei Ihnen.“ Das wirkt sogar professionell.\nA: Super, danke! Dann übe ich am Montag vor dir.',
        check: ['Auf alle Fragen eingegangen', 'Von eigenen Erfahrungen erzählt', 'Konkrete Tipps gegeben', 'Selbst nachgefragt', 'Kollegialer, passender Ton (du-Form)'] },
      { kind: 'speak', title: 'Teil 3: Lösungswege diskutieren', skill: 'sprechen', pts: 20, minutes: 5,
        instr: 'Sie arbeiten mit Ihrer Partnerin / Ihrem Partner im selben Team. Es gibt ein Problem. Sammeln Sie Vorschläge, diskutieren Sie Vor- und Nachteile und einigen Sie sich auf eine Lösung.',
        task: 'Situation: Sie arbeiten am Empfang einer großen Hausarztpraxis. Das Telefon ist ständig besetzt, viele Patientinnen und Patienten beschweren sich, und im Wartezimmer warten manche über eine Stunde. Die Ärztin bittet Ihr Team um Vorschläge.\n\nMögliche Ideen: Online-Terminbuchung · feste Telefonzeiten · Rückrufservice · zusätzliche Kraft am Empfang · Videosprechstunde · ?',
        prompts: ['Beginnen Sie bitte. Was könnte die Praxis Ihrer Meinung nach tun?', 'Was halten Sie von einer Online-Terminbuchung?', 'Wäre eine zusätzliche Kraft am Empfang eine Lösung?', 'Welche Nachteile sehen Sie bei diesem Vorschlag?', 'Worauf können Sie sich einigen?'],
        redemittel: ['Ich würde vorschlagen, dass wir …', 'Das wäre eine Möglichkeit, allerdings …', 'Ein Vorteil wäre, dass …', 'Ich bin mir nicht sicher, ob das realistisch ist, weil …', 'Da gebe ich Ihnen recht.', 'Wie wäre es mit einem Kompromiss: …', 'Dann halten wir fest: …'],
        muster: 'A: Ich würde vorschlagen, dass wir eine Online-Terminbuchung einführen. Dann rufen viele Patienten gar nicht mehr an.\nB: Das wäre eine Möglichkeit, allerdings haben wir viele ältere Patientinnen und Patienten. Die buchen eher nicht im Internet.\nA: Stimmt. Für sie könnten wir einen Rückrufservice anbieten: Man hinterlässt eine Nachricht, und wir rufen innerhalb von zwei Stunden zurück.\nB: Gute Idee. Und was halten Sie von festen Telefonzeiten, zum Beispiel nur von acht bis elf?\nA: Ein Vorteil wäre, dass wir danach in Ruhe am Empfang arbeiten können. Ich bin mir aber nicht sicher, ob das bei akuten Fällen funktioniert.\nB: Für Notfälle müsste es natürlich immer eine Nummer geben. Und eine zusätzliche Kraft am Empfang?\nA: Das wäre ideal, aber die Ärztin hat gesagt, dass das Budget knapp ist. Vielleicht eine Aushilfe nur am Montagvormittag, da ist am meisten los.\nB: Da gebe ich Ihnen recht. Und gegen die Wartezeiten könnten wir die Termine besser verteilen und für Rezepte keine Termine mehr vergeben.\nA: Dann halten wir fest: Online-Buchung plus Rückrufservice, eine Notfallnummer, eine Aushilfe am Montag und Rezepte ohne Termin.\nB: Einverstanden. Das schlagen wir der Ärztin vor.',
        check: ['Eigene Vorschläge gemacht', 'Vor- und Nachteile abgewogen', 'Auf die Partnerin / den Partner eingegangen', 'Höflich widersprochen', 'Gemeinsame Lösung zusammengefasst'] }
    ] }
  ]
};
})();
