/* Exam fact pages (#pruefungsinfo, #pruefungsinfo/<id>). Lazy-loaded for route "pruefungsinfo".
   RULE: only facts that were checked against an official or clearly reliable source.
   Every block carries its sources; STAND is the day the sources were checked.
   Where nothing could be verified the page says "Bitte beim Prüfungszentrum fragen" – never guess.
   To update: check the source again, change the text, then set STAND. */
(() => {
  const STAND = "11.11.2026";
  const S = {
    bamfTrs15: [
      "BAMF – Trägerrundschreiben Berufssprachkurse 15/26 (27.07.2026)",
      "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Berufsbezsprachf-ESF-BAMF/BSK-Rundschreiben/2026/260727-traegerrundschreiben-15-26.html",
    ],
    bamfInfo0926: [
      "BAMF – Infoschreiben für die Träger der Berufssprachkurse (30.09.2026, PDF bei bag arbeit)",
      "https://www.bagarbeit.de/wp-content/uploads/2026/10/260930_BSK_Infoschreiben_digitaler-DTB-und-BL.pdf",
    ],
    bamfTrs18: [
      "BAMF – Trägerrundschreiben Berufssprachkurse 18/26 mit Anlagen (04.11.2026)",
      "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Berufsbezsprachf-ESF-BAMF/BSK-Rundschreiben/2026/261104-traegerrundschreiben-18-26.html",
    ],
    telcDigital: [
      "telc – Deutsch-Tests für den Beruf (DTB) digital",
      "https://www.telc.net/sprachpruefungen/deutsch-tests-fuer-den-beruf-digital/",
    ],
    gastFaq: [
      "g.a.s.t. – DTZ: Fragen und Antworten",
      "https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/faq",
    ],
    gastBlick: [
      "g.a.s.t. – Der DTZ auf einen Blick",
      "https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/der-dtz-auf-einen-blick",
    ],
    gastDtz: [
      "g.a.s.t. – Deutsch-Test für Zuwanderer",
      "https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz",
    ],
    gastUeb: [
      "g.a.s.t. – DTZ Übungssatz 2 (Erwachsene), Oktober 2026 (PDF)",
      "https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/DTZ_UEbungssatz_2_Erwachsene.pdf",
    ],
    bamfAbschluss: [
      "BAMF – Abschlussprüfung im Integrationskurs",
      "https://www.bamf.de/DE/Themen/Integration/ZugewanderteTeilnehmende/Integrationskurse/Abschlusspruefung/abschlusspruefung-node.html",
    ],
    bamfEinb: [
      "BAMF – Einbürgerung",
      "https://www.bamf.de/DE/Themen/Integration/ZugewanderteTeilnehmende/Einbuergerung/einbuergerung-node.html",
    ],
    bamfNachweis: [
      "BAMF – Sprachnachweise und Zertifikate",
      "https://www.bamf.de/DE/Themen/Integration/AkteureEhrenamtlicheInteressierte/SprachnachweiseZertifikate/sprachnachweise_zertifikate-node.html",
    ],
    bamfLidInfo: [
      "BAMF – Informationsblatt zum Test „Leben in Deutschland“ (PDF)",
      "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Einbuergerung/informationsblatt-test-leben-in-deutschland.pdf?__blob=publicationFile&v=6",
    ],
    bamfKatalog: [
      "BAMF – Gesamtfragenkatalog",
      "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Einbuergerung/gesamtfragenkatalog-lebenindeutschland.html",
    ],
    intTestV: [
      "§ 10 Integrationskurstestverordnung (Gesetze im Internet)",
      "https://www.gesetze-im-internet.de/inttestv/__10.html",
    ],
    bgblDtz: [
      "BGBl. 2026 I Nr. 306 vom 20.10.2026",
      "https://www.recht.bund.de/bgbl/1/2026/306/VO.html",
    ],
    intV17: [
      "§ 17 Integrationskursverordnung (Gesetze im Internet)",
      "https://www.gesetze-im-internet.de/intv/__17.html",
    ],
    deufv15: [
      "§ 15 Deutschsprachförderverordnung (Gesetze im Internet)",
      "https://www.gesetze-im-internet.de/deuf_v/__15.html",
    ],
    stag38: [
      "§ 38 Staatsangehörigkeitsgesetz (Gesetze im Internet)",
      "https://www.gesetze-im-internet.de/stag/__38.html",
    ],
    stag9: [
      "§ 9 Staatsangehörigkeitsgesetz (Gesetze im Internet)",
      "https://www.gesetze-im-internet.de/stag/__9.html",
    ],
    stag10: [
      "§ 10 Staatsangehörigkeitsgesetz (Gesetze im Internet)",
      "https://www.gesetze-im-internet.de/stag/__10.html",
    ],
    telcB1: [
      "telc – Zertifikat Deutsch / telc Deutsch B1",
      "https://www.telc.net/en/language-examinations/certificate-exams/german/certificate-german-telc-german-b1/",
    ],
    telcB1Ueb: [
      "telc – Übungstest 1 Zertifikat Deutsch B1 (PDF)",
      "https://shop.telc.net/media/catalog/product/file/telc_deutsch_b1_zd_uebungstest_1.pdf",
    ],
    uebDtbB1: [
      "telc – Übungstest 1, Deutsch-Test für den Beruf B1 (2022)",
      "https://www.telc.net/en/language-examinations/certificate-exams/german/german-for-business/german-for-business-b1/",
    ],
    uebDtbB2: [
      "telc – Übungstest 1, Deutsch-Test für den Beruf B2 (2022)",
      "https://shop.telc.net/media/catalog/product/file/1/0/1011431_20220708_5015-b00-010102_web.pdf",
    ],
    uebTelcB2: [
      "telc – Übungstest 1, telc Deutsch B2 (2019)",
      "https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-b2/",
    ],
    uebDtz: [
      "g.a.s.t. – DTZ Übungssatz 1 (Erwachsene), Oktober 2026 (PDF)",
      "https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/DTZ_UEbungssatz_1_Erwachsene.pdf",
    ],
    telcB2: [
      "telc – telc Deutsch B2",
      "https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-b2/",
    ],
    telcB2Hb: [
      "telc – Handbuch Deutsch B2 (PDF)",
      "https://www.telc.net/fileadmin/user_upload/pdfs/Handbuch_und_Tipps_fuer_Pruefungsvorbereitung/Deutsch_B2_Handbuch.pdf",
    ],
    telcReg: [
      "telc – Prüfungsregularien, gültig ab 15.04.2025 (PDF)",
      "https://www.telc.net/fileadmin/user_upload/pdfs/AGB_Pruefungsordnung/9994-P00-150010.pdf",
    ],
    telcDtbB1: [
      "telc – Deutsch-Test für den Beruf B1",
      "https://www.telc.net/en/language-examinations/certificate-exams/german/german-for-business/german-for-business-b1/",
    ],
    telcDtbB2: [
      "telc – Deutsch-Test für den Beruf B2",
      "https://www.telc.net/en/language-examinations/certificate-exams/german/german-for-business/german-for-business-b2/",
    ],
    telcDtbHb: [
      "telc – Prüfungshandbuch Deutsch-Tests für den Beruf (PDF)",
      "https://shop.telc.net/media/catalog/product/file//5/0/5083-b01-010101_web.pdf",
    ],
    bamfDtbB1: [
      "BAMF – Übungstest 1 Deutsch-Test für den Beruf B1 (PDF)",
      "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Berufsbezsprachf-ESF-BAMF/BSK-Konzepte/b1-modelltest-bsk.pdf?__blob=publicationFile&v=9",
    ],
    bamfDtbB2: [
      "BAMF – Übungstest 1 Deutsch-Test für den Beruf B2 (PDF)",
      "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Berufsbezsprachf-ESF-BAMF/BSK-Konzepte/b2-modelltest-bsk.pdf?__blob=publicationFile&v=10",
    ],
    bamfDtbDurch: [
      "BAMF – Durchführungshinweise zu den Deutsch-Tests für den Beruf, gültig ab Juni 2024 (PDF)",
      "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Berufsbezsprachf-ESF-BAMF/BSK-DTB-Zulassungsverfahren/durchfuehrungshinweise-dtb.pdf?__blob=publicationFile&v=3",
    ],
  };
  const ASK = "Bitte beim Prüfungszentrum fragen.";
  const LEGAL =
    "Keine Rechtsberatung. Ob dein Zertifikat reicht, entscheidet immer die Behörde.";

  /* parts: [name, time, what, points] · blocks: { h, list: [...], src: [keys], legal? } */
  const X = {
    dtz: {
      short: "DTZ",
      title: "DTZ – Deutsch-Test für Zuwanderer",
      tag: "A2–B1 · Integrationskurs",
      g: "sun",
      sim: "dtz",
      lead: "Der DTZ ist die Sprachprüfung am Ende des Integrationskurses. Er zeigt, ob du Deutsch auf dem Niveau A2 oder B1 kannst.",
      parts: [
        [
          "Hören",
          "ca. 25 Min.",
          "4 Teile · 20 Aufgaben · Du hörst alle Texte einmal.",
          "zusammen mit Lesen: 45 Punkte",
        ],
        ["Lesen", "45 Min.", "5 Teile · 25 Aufgaben", "zusammen mit Hören: 45 Punkte"],
        [
          "Schreiben",
          "30 Min.",
          "1 Text. Du wählst Aufgabe A oder B.",
          "20 Punkte",
        ],
        [
          "Sprechen",
          "ca. 16 Min.",
          "Zu zweit, 2 Prüfende, keine Vorbereitungszeit: Teil 1 Über sich sprechen (ca. 4 Min.), Teil 2 Über Erfahrungen sprechen mit Bild (ca. 6 Min.), Teil 3 Gemeinsam etwas planen (ca. 6 Min.). In Teil 1 und 2 stellen die Prüfenden Nachfragen.",
          "100 Punkte",
        ],
      ],
      partsSrc: ["uebDtz", "gastFaq", "gastBlick", "gastUeb"],
      blocks: [
        {
          h: "Was ist der DTZ? Wer braucht ihn?",
          list: [
            "Der DTZ ist der Abschlusstest für Deutsch im Integrationskurs.",
            "Die Prüfung macht seit Januar 2023 g.a.s.t. Du machst sie bei einer Prüfstelle. Das sind Kursträger, die das BAMF zugelassen hat.",
            "Für das „Zertifikat Integrationskurs“ brauchst du zwei Dinge: im DTZ das Gesamtergebnis B1 und den bestandenen Test „Leben in Deutschland“.",
          ],
          src: ["gastDtz", "bamfAbschluss"],
        },
        {
          h: "Ergebnis: A2 oder B1",
          list: [
            "Es gibt drei Ergebnisse: Hören und Lesen zusammen, Schreiben, Sprechen.",
            "B1 in Hören/Lesen: 33–45 Punkte. A2: 20–32 Punkte.",
            "B1 im Schreiben: 15–20 Punkte. A2: 7–14 Punkte.",
            "B1 im Sprechen: 75–100 Punkte. A2: 35–74,5 Punkte.",
            "Gesamtergebnis B1: Du brauchst B1 im Sprechen und B1 in einem schriftlichen Teil (Hören/Lesen oder Schreiben). Im anderen Teil brauchst du mindestens A2.",
            "Unter A2 bekommst du kein Zertifikat. Du bekommst nur einen Ergebnisbogen.",
          ],
          src: ["gastFaq"],
        },
        {
          h: "Neu seit 1. November 2026",
          list: [
            "Früher reichte für B1: Sprechen B1 und ein schriftlicher Teil B1. Der dritte Teil war egal.",
            "Jetzt muss auch der dritte Teil mindestens A2 sein. Ein leeres Blatt beim Schreiben reicht also nicht mehr.",
            "Die Änderung steht in der Integrationskurstestverordnung (§ 10 Abs. 1 IntTestV). Sie wurde am 20. Oktober 2026 im Bundesgesetzblatt veröffentlicht.",
            "Auf der BAMF-Seite „Abschlussprüfung“ stand am 25.12.2026 noch die alte Regel. Es gilt der Text der Verordnung.",
          ],
          src: ["intTestV", "bgblDtz", "gastFaq", "bamfAbschluss"],
          stand: "25.12.2026",
          note: "Das Startdatum steht in Artikel 2 der Änderungsverordnung (BGBl. 2026 I Nr. 306).",
        },
        {
          h: "Anmeldung und Termine",
          list: [
            "Im Integrationskurs meldet dich dein Kursträger an.",
            "Prüfungen gibt es alle zwei Wochen, an einem Freitag und an einem Samstag.",
            "Anmeldung: bis 21 Tage vor dem Termin.",
          ],
          src: ["gastDtz", "gastFaq"],
        },
        {
          h: "Kosten und Wiederholung",
          list: [
            "Mit Zulassung zum Integrationskurs zahlt das BAMF eine Teilnahme am DTZ.",
            "Eine zweite Teilnahme zahlt das BAMF nur in bestimmten Fällen: zum Beispiel wenn du den ersten Test gemacht hast, bevor alle Unterrichtsstunden aufgebraucht waren, oder nach einer zugelassenen Kurswiederholung. Frag deinen Kursträger.",
            "Preis für Selbstzahler: verschieden. " + ASK,
            "Du kannst den DTZ beliebig oft wiederholen, aber immer komplett: schriftlich und mündlich. Alte Teilergebnisse zählen nicht.",
          ],
          src: ["intV17", "gastFaq"],
          stand: "25.11.2026",
        },
        {
          h: "Am Prüfungstag",
          list: [
            "Bring deinen Ausweis mit. Er liegt bei der Prüfung auf dem Tisch.",
            "Die schriftliche Prüfung dauert insgesamt 100 Minuten. In dieser Zeit gibt es keine Pausen. Den Raum darfst du nur im Ausnahmefall und nur einzeln verlassen. Verpasste Zeit kannst du nicht nachholen.",
            "Auf dem Tisch erlaubt: Ausweis, ein Kugelschreiber in Schwarz oder Blau (auch ein Ersatzstift), die Prüfungsunterlagen und ein Getränk in einer durchsichtigen Flasche ohne Etikett.",
            "Nicht erlaubt: Bleistifte, Wörterbücher, Handys und andere elektronische Geräte.",
          ],
          src: ["uebDtz"],
          stand: "25.12.2026",
        },
        {
          h: "Wofür brauchst du das Zertifikat?",
          list: [
            "Für die Niederlassungserlaubnis und für die Einbürgerung braucht man in der Regel Deutsch B1.",
            "Das „Zertifikat Integrationskurs“ kannst du dafür als Nachweis für Deutsch B1 benutzen.",
            "Für die Einbürgerung zeigt es auch dein Wissen über Deutschland – aber nur, wenn du im Test „Leben in Deutschland“ mindestens 17 von 33 Punkten hast. Mit 15 oder 16 Punkten musst du noch den Einbürgerungstest machen.",
            "Mit dem DTZ kannst du auch A2 nachweisen.",
          ],
          src: ["bamfNachweis", "bamfAbschluss", "bamfEinb"],
          stand: "22.11.2026",
          legal: true,
        },
        // new blocks go to the end: answers.json refers to blocks by index
        {
          h: "Wann kommt das DTZ-Ergebnis?",
          list: [
            "In der Regel schickt g.a.s.t. die Ergebnisse zweieinhalb Wochen nach der Prüfung an das BAMF. Danach prüft das BAMF die Ergebnisse. Wie lange diese Prüfung dauert, nennt g.a.s.t. nicht.",
            "Danach liegen Zertifikate und Ergebnisbögen im Portal für Prüfstellen. Frag bei der Prüfstelle nach, bei der du den DTZ gemacht hast.",
            "Du kannst deine Prüfungsunterlagen ansehen. Den Antrag kannst du bis zu drei Monate nach deinem Ergebnis stellen. Die Bearbeitung kann bis zu acht Wochen dauern.",
            "Du zweifelst an deinem Ergebnis? Frag zuerst deine Prüfstelle. Ein Einspruch muss spätestens drei Monate nach der Bekanntgabe deines Ergebnisses vorliegen.",
          ],
          src: ["gastFaq"],
          stand: "25.11.2026",
        },
        {
          h: "Wie muss der Brief aussehen?",
          list: [
            "Eine Mindestzahl an Wörtern gibt es nicht. Bei einem sehr kurzen Text, zum Beispiel unter 40 Wörtern, ist B1 bei Korrektheit und Wortschatz aber kaum möglich.",
            "Betreff, Datum, Ort und Adresse darfst du schreiben, du musst aber nicht. Dafür gibt es keine Extrapunkte und keinen Abzug. Ob Brief oder E-Mail, spielt für die Bewertung keine Rolle.",
          ],
          src: ["gastFaq"],
          stand: "25.12.2026",
        },
        {
          h: "DTZ mit Krankheit oder Behinderung",
          list: [
            "Möglich sind zum Beispiel mehr Zeit, größere Prüfungsunterlagen oder eine Einzelprüfung. Das beantragst du zusammen mit deiner Prüfstelle.",
            "Melde dich spätestens drei Monate vor dem Termin an. Bei Blindheit sprichst du mindestens sechs Monate vorher mit deiner Prüfstelle.",
            "Du brauchst ein ärztliches Attest auf Deutsch oder Englisch. Es darf nicht älter als zwei Jahre sein. Bei Blindheit und Gehörlosigkeit reicht der Schwerbehindertenausweis.",
          ],
          src: ["gastFaq"],
          stand: "25.12.2026",
        },
      ],
    },
    lid: {
      short: "LiD",
      title: "Test „Leben in Deutschland“",
      tag: "Orientierungskurs · Einbürgerung",
      g: "mint",
      sim: "lid",
      lead: "Der Test fragt nach Politik, Geschichte und Gesellschaft in Deutschland. Die gleichen Fragen gibt es im Einbürgerungstest.",
      parts: [
        [
          "33 Fragen",
          "60 Min.",
          "Zu jeder Frage gibt es 4 Antworten. Eine ist richtig. 30 Fragen sind für ganz Deutschland, 3 Fragen sind zu deinem Bundesland.",
          "33 Punkte",
        ],
      ],
      partsSrc: ["bamfEinb", "bamfLidInfo"],
      blocks: [
        {
          h: "Was ist der Test? Wer braucht ihn?",
          list: [
            "Der Test „Leben in Deutschland“ ist der Abschlusstest im Orientierungskurs.",
            "Für die Einbürgerung macht man den Einbürgerungstest. Er ist gleich aufgebaut.",
            "Alle Fragen sind öffentlich: 300 Fragen für ganz Deutschland und 10 Fragen für jedes Bundesland.",
          ],
          src: ["bamfAbschluss", "bamfEinb", "bamfKatalog"],
        },
        {
          h: "Bestanden?",
          list: [
            "Orientierungskurs: bestanden mit mindestens 15 richtigen Antworten.",
            "Einbürgerungstest: bestanden mit mindestens 17 richtigen Antworten.",
            "Danach bekommst du vom BAMF eine Bescheinigung mit deinem Ergebnis.",
          ],
          src: ["bamfAbschluss", "bamfEinb"],
        },
        {
          h: "Anmeldung und Kosten",
          list: [
            "Im Integrationskurs meldet dich dein Kursträger an. Mit Zulassung zum Integrationskurs zahlt das BAMF die einmalige Teilnahme am Abschlusstest.",
            "Einbürgerungstest: Du meldest dich bei einer Prüfstelle des BAMF an. Deine Einbürgerungsbehörde nennt dir Prüfstellen in deiner Nähe.",
            "Der Einbürgerungstest kostet 25 Euro.",
            "Weniger als 17 richtige Antworten im Einbürgerungstest? Dann kannst du den Test wiederholen. Wartezeit: " + ASK,
          ],
          src: ["bamfEinb", "bamfAbschluss", "intV17"],
          stand: "25.11.2026",
        },
        {
          h: "Am Prüfungstag",
          list: [
            "Bring einen gültigen Ausweis mit Foto mit. Er liegt gut sichtbar auf deinem Tisch.",
            // the evaluation date below ages: read it again on the BAMF page at every fact check, or take the sentence out
            "Eine feste Dauer bis zum Ergebnis nennt das BAMF nicht. Auf seiner Seite „Abschlussprüfung“ steht aber, bis zu welchem Prüfungsdatum es die Tests gerade auswertet. Am 25.12.2026 waren das Tests bis zum 27.10.2026. Das sind etwa acht Wochen Abstand.",
            "Schalte dein Handy vor dem Test aus und gib es der Prüfungsaufsicht, genauso Smartwatch und Tablet. Auf dem Tisch dürfen nur dein Ausweis, der Fragebogen und dein Kugelschreiber (blau oder schwarz) liegen. Eigene Notizen sind verboten.",
            "Findet die Aufsicht während des Tests verbotene Hilfsmittel bei dir, wirst du sofort ausgeschlossen.",
          ],
          src: ["bamfLidInfo", "bamfAbschluss"],
          stand: "25.12.2026",
        },
        {
          h: "Wofür brauchst du das Ergebnis?",
          list: [
            "Für das „Zertifikat Integrationskurs“ brauchst du diesen Test und im DTZ das Ergebnis B1.",
            "Bei der Einbürgerung zeigt der Einbürgerungstest in der Regel, dass du die Rechts- und Gesellschaftsordnung kennst.",
            "Hast du im Test „Leben in Deutschland“ im Integrationskurs mindestens 17 Punkte, brauchst du für die Einbürgerung keinen extra Einbürgerungstest. Mit 15 oder 16 Punkten musst du ihn noch machen.",
          ],
          src: ["bamfAbschluss", "bamfEinb"],
          stand: "22.11.2026",
          legal: true,
        },
        {
          h: "Wer braucht den Einbürgerungstest nicht?",
          list: [
            "Wer einen deutschen Schulabschluss hat, braucht den Einbürgerungstest in der Regel nicht.",
            "Ausnahmen gibt es auch bei Krankheit, Behinderung oder aus Altersgründen, wenn man die Anforderungen deshalb nicht erfüllen kann. Das gilt auch für die Deutschkenntnisse. Die Behörde prüft das.",
            "Wer als Gastarbeiter bis zum 30. Juni 1974 in die Bundesrepublik oder als Vertragsarbeitnehmer bis zum 13. Juni 1990 in die DDR gekommen ist, braucht keinen Einbürgerungstest und kein B1-Zertifikat. Es reicht, wenn man sich im Alltag gut auf Deutsch verständigen kann. Das gilt auch für Ehepartner, die in zeitlichem Zusammenhang nachgekommen sind.",
            "Härtefall: Du hast dich ernsthaft und lange bemüht, schaffst B1 aber nicht? Wenn du das nachweist, kann es reichen, dass du dich im Alltag gut auf Deutsch verständigen kannst. Dann brauchst du auch keinen Einbürgerungstest. Darüber entscheidet die Einbürgerungsbehörde.",
            "Die Einbürgerung selbst kostet 255 Euro pro Person. Für minderjährige Kinder, die zusammen mit ihren Eltern eingebürgert werden und keine eigenen Einkünfte haben, sind es 51 Euro.",
          ],
          src: ["bamfEinb", "stag10", "stag38"],
          stand: "25.12.2026",
          legal: true,
        },
        {
          h: "Nach wie vielen Jahren kann ich mich einbürgern lassen?",
          list: [
            "In der Regel nach fünf Jahren rechtmäßigem Aufenthalt in Deutschland.",
            "Bist du mit einer Deutschen oder einem Deutschen verheiratet oder in einer eingetragenen Lebenspartnerschaft? Dann reichen in der Regel drei Jahre, wenn die Ehe oder Partnerschaft seit zwei Jahren besteht.",
            "Es gibt noch weitere Voraussetzungen. Ob du sie erfüllst, prüft deine Einbürgerungsbehörde.",
          ],
          src: ["stag10", "stag9", "bamfEinb"],
          stand: "25.12.2026",
          legal: true,
        },
      ],
    },
    "telc-b1": {
      short: "telc B1",
      title: "telc Deutsch B1 (Zertifikat Deutsch)",
      tag: "telc · B1 allgemein",
      g: "sky",
      sim: "telc-b1",
      lead: "Eine allgemeine Deutschprüfung auf dem Niveau B1. Du kannst sie ohne Kurs machen.",
      parts: [
        [
          "Leseverstehen und Sprachbausteine",
          "90 Min.",
          "Lesen: 3 Teile. Sprachbausteine: 2 Teile.",
          "Lesen 75 · Sprachbausteine 30",
        ],
        [
          "Hörverstehen",
          "ca. 30 Min.",
          "3 Teile: 5 + 10 + 5 Aufgaben (richtig oder falsch). Teil 1 hörst du einmal, Teil 2 und 3 zweimal.",
          "75 Punkte",
        ],
        [
          "Schriftlicher Ausdruck",
          "30 Min.",
          "1 E-Mail (persönlich oder halbformell) mit 4 Leitpunkten",
          "45 Punkte",
        ],
        [
          "Mündliche Prüfung",
          "ca. 15 Min.",
          "3 Teile zu zweit: Einander kennenlernen (ca. 3 Min.), Über ein Thema sprechen (ca. 6 Min.), Gemeinsam etwas planen (ca. 6 Min.) · vorher 20 Min. Vorbereitung",
          "75 Punkte",
        ],
      ],
      partsSrc: ["telcB1", "telcB1Ueb"],
      blocks: [
        {
          h: "Bestanden?",
          list: [
            "Insgesamt gibt es 300 Punkte.",
            "Du brauchst 60 % in der schriftlichen Prüfung (135 von 225 Punkten) und 60 % in der mündlichen Prüfung (45 von 75 Punkten).",
          ],
          src: ["telcB1Ueb"],
        },
        {
          h: "So wird der Brief bewertet",
          list: [
            "Drei Kriterien: Berücksichtigung der Leitpunkte, kommunikative Gestaltung, formale Richtigkeit.",
          ],
          src: ["telcB1Ueb"],
        },
        {
          h: "Anmeldung und Kosten",
          list: [
            "Du meldest dich bei einem telc Prüfungszentrum an.",
            "Preis und Termine: verschieden. " + ASK,
          ],
          src: ["telcB1"],
        },
        {
          h: "Ergebnis und Wiederholung",
          list: [
            "Du kannst die ganze Prüfung beliebig oft wiederholen.",
            "Nur ein Teil nicht bestanden (schriftlich oder mündlich)? Diesen Teil kannst du innerhalb von 12 Monaten allein wiederholen. Die Frist beginnt mit dem Ausstellungsdatum des Ergebnisbogens. Sag das bei der Anmeldung.",
            "Auf dem Zertifikat steht kein Ablaufdatum. Ob ein älteres Zertifikat reicht, entscheidet die Stelle, die es verlangt.",
            "Eine feste Gesamtdauer bis zum Ergebnis nennt telc nicht. Fest ist nur: Hat das Prüfungszentrum dein Ergebnis bekommen, muss es dir das Ergebnis innerhalb von zwei Wochen geben. Du musst dafür deinen Vertrag erfüllt haben, zum Beispiel die Prüfung bezahlt haben.",
            "Zweifel am Ergebnis? Innerhalb von 6 Wochen kannst du es bei telc prüfen lassen. Das kostet 40 Euro. Das Ergebnis kann dabei auch schlechter werden. Wird es geändert, bekommst du die Kosten zurück.",
            "Zertifikat verloren? Du kannst direkt bei telc ein Duplikat beantragen, bis zu zehn Jahre nach der Ausstellung. Das kostet 40 Euro.",
          ],
          src: ["telcReg"],
          stand: "25.12.2026",
        },
        {
          h: "Am Prüfungstag",
          list: ["Bring deinen Ausweis mit. Was du noch brauchst: " + ASK],
          src: ["telcReg"],
        },
        {
          h: "Wofür brauchst du das Zertifikat?",
          list: [
            "Für die Niederlassungserlaubnis und für die Einbürgerung braucht man in der Regel Deutsch B1.",
            "Das Gesetz verlangt für die Einbürgerung die Anforderungen einer Sprachprüfung auf dem Niveau B1. Das BAMF hat eine Übersicht anerkannter B1-Sprachnachweise für den Integrationskurs (Link unten). Ob dein Zertifikat reicht: Bitte frag vorher bei deiner Behörde.",
          ],
          src: ["bamfNachweis", "stag10"],
          stand: "25.11.2026",
          legal: true,
        },
      ],
    },
    "telc-b2": {
      short: "telc B2",
      title: "telc Deutsch B2",
      tag: "telc · B2 allgemein",
      g: "sky",
      sim: "telc-b2",
      lead: "Eine allgemeine Deutschprüfung auf dem Niveau B2. Du kannst sie ohne Kurs machen.",
      parts: [
        [
          "Leseverstehen und Sprachbausteine",
          "90 Min.",
          "Lesen: 3 Teile (5 + 5 + 10 Aufgaben). Sprachbausteine: 2 Teile (10 + 10 Aufgaben).",
          "Lesen 75 · Sprachbausteine 30",
        ],
        [
          "Hörverstehen",
          "ca. 20 Min.",
          "3 Teile: 5 + 10 + 5 Aufgaben (richtig oder falsch). Du hörst alle Texte nur einmal.",
          "75 Punkte",
        ],
        [
          "Schriftlicher Ausdruck",
          "30 Min.",
          "1 halbformelle E-Mail. Du wählst Aufgabe A oder B (zum Beispiel Bitte um Informationen oder Beschwerde).",
          "45 Punkte",
        ],
        [
          "Mündliche Prüfung",
          "ca. 15 Min.",
          "Kurzes Kennenlernen (ca. 1 Min., ohne Bewertung), dann 3 Teile, je ca. 5 Min.: Über Erfahrungen sprechen (1 von 7 Themen, zu Hause vorbereitet, max. 1,5 Min. sprechen), Diskussion, Gemeinsam etwas planen · zu zweit (zu dritt ca. 25 Min.) · 20 Min. Vorbereitung für Teil 2 und 3",
          "75 Punkte",
        ],
      ],
      partsSrc: ["telcB2", "telcB2Hb", "uebTelcB2"],
      blocks: [
        {
          h: "Bestanden?",
          list: [
            "Insgesamt gibt es 300 Punkte.",
            "Du brauchst 60 % in der schriftlichen Prüfung (135 von 225 Punkten) und 60 % in der mündlichen Prüfung (45 von 75 Punkten).",
          ],
          src: ["telcB2Hb"],
        },
        {
          h: "So wird das Sprechen bewertet",
          list: [
            "Vier Kriterien: Ausdrucksfähigkeit, Aufgabenbewältigung, formale Richtigkeit, Aussprache und Intonation.",
          ],
          src: ["telcB2Hb"],
        },
        {
          h: "Anmeldung und Kosten",
          list: [
            "Du meldest dich bei einem telc Prüfungszentrum an.",
            "Preis und Termine: verschieden. " + ASK,
          ],
          src: ["telcB2"],
        },
        {
          h: "Ergebnis und Wiederholung",
          list: [
            "Du kannst die ganze Prüfung beliebig oft wiederholen.",
            "Nur ein Teil nicht bestanden (schriftlich oder mündlich)? Diesen Teil kannst du innerhalb von 12 Monaten allein wiederholen. Die Frist beginnt mit dem Ausstellungsdatum des Ergebnisbogens. Sag das bei der Anmeldung.",
            "Auf dem Zertifikat steht kein Ablaufdatum. Ob ein älteres Zertifikat reicht, entscheidet die Stelle, die es verlangt.",
            "Eine feste Gesamtdauer bis zum Ergebnis nennt telc nicht. Fest ist nur: Hat das Prüfungszentrum dein Ergebnis bekommen, muss es dir das Ergebnis innerhalb von zwei Wochen geben. Du musst dafür deinen Vertrag erfüllt haben, zum Beispiel die Prüfung bezahlt haben.",
            "Zweifel am Ergebnis? Innerhalb von 6 Wochen kannst du es bei telc prüfen lassen. Das kostet 40 Euro. Das Ergebnis kann dabei auch schlechter werden. Wird es geändert, bekommst du die Kosten zurück.",
            "Zertifikat verloren? Du kannst direkt bei telc ein Duplikat beantragen, bis zu zehn Jahre nach der Ausstellung. Das kostet 40 Euro.",
          ],
          src: ["telcReg"],
          stand: "25.12.2026",
        },
        {
          h: "Am Prüfungstag",
          list: ["Bring deinen Ausweis mit. Was du noch brauchst: " + ASK],
          src: ["telcReg"],
        },
        {
          h: "Wofür brauchst du das Zertifikat?",
          list: [
            "Viele Stellen verlangen B2, zum Beispiel für eine Ausbildung, einen Beruf oder die Anerkennung eines Abschlusses.",
            "Ob dein Zertifikat reicht, entscheidet die Stelle, die es verlangt. Bitte frag dort vorher.",
          ],
          src: ["telcReg"],
          legal: true,
        },
      ],
    },
    "dtb-b1": {
      short: "DTB B1",
      title: "DTB B1 – Deutsch-Test für den Beruf",
      tag: "telc · BAMF · B1 Beruf",
      g: "ink",
      sim: "dtb-b1",
      lead: "Der DTB B1 ist die Prüfung am Ende eines Berufssprachkurses B1. Es geht um Deutsch am Arbeitsplatz.",
      parts: [
        ["Lesen", "40 Min.", "4 Teile · 18 Aufgaben", "60 Punkte"],
        [
          "Lesen und Schreiben",
          "20 Min.",
          "2 Aufgaben zu einer Kunden-E-Mail, dann eine Antwort-E-Mail schreiben",
          "",
        ],
        [
          "Hören",
          "20 Min.",
          "4 Teile · 19 Aufgaben · Du hörst alle Texte nur einmal.",
          "60 Punkte",
        ],
        [
          "Hören und Schreiben",
          "5 Min.",
          "Eine Mitteilung am Telefon: 1 Aufgabe, dann eine Notiz schreiben. Du hörst die Mitteilung zweimal.",
          "",
        ],
        [
          "Sprachbausteine und Schreiben",
          "10 Min.",
          "6 Aufgaben, dann eine Kurznachricht schreiben",
          "Schreiben insgesamt: 60 Punkte",
        ],
        [
          "Sprechen",
          "ca. 16 Min.",
          "Zu zweit, keine Vorbereitungszeit: Teil 1A Über ein Thema sprechen und 1B Anschlussfragen (je ca. 2 Min. pro Person), Teil 2 Mit Kolleginnen und Kollegen sprechen (ca. 3 Min.), Teil 3 Gemeinsam etwas planen (ca. 5 Min.)",
          "60 Punkte",
        ],
      ],
      partsSrc: ["uebDtbB1", "telcDtbB1", "bamfDtbB1"],
      blocks: [
        {
          h: "Was ist der DTB? Wer macht ihn?",
          list: [
            "Der Deutsch-Test für den Beruf gehört zu den Berufssprachkursen des BAMF.",
            "Die Anmeldung läuft über den Träger deines Berufssprachkurses. Er informiert dich auch über den Ablauf.",
          ],
          src: ["bamfDtbDurch"],
        },
        {
          h: "Punkte und Bestehen",
          list: [
            "Du kannst 240 Punkte erreichen: je 60 für Lesen, Hören, Schreiben und Sprechen.",
            "Bestanden hast du mit mindestens 144 Punkten (60 Prozent).",
            "Dazu brauchst du in mindestens drei der vier Teile mindestens 36 von 60 Punkten. Im Übungstest von telc und BAMF steht: „ein Ergebnis über 60 Prozent … (36 Punkte)“. Ob genau 36 reichen, ist dort nicht eindeutig. Frag im Zweifel deine Prüfungsstelle. Ein schwächerer Teil ist möglich, wenn er mindestens 24 Punkte (40 %) hat.",
          ],
          src: ["bamfDtbB1", "uebDtbB1"],
          stand: "25.11.2026",
        },
        {
          h: "Kosten und Wiederholung",
          list: [
            "Im Berufssprachkurs übernimmt das BAMF die Kosten der Prüfung. Das gilt auch für eine Wiederholung.",
            "In der Regel kannst du den Test nur ganz wiederholen, nicht einzelne Teile.",
            "Nicht bestanden? Dann kannst du die Prüfung einmal wiederholen. Wann: Bitte frag deinen Kursträger.",
          ],
          src: ["deufv15", "bamfDtbDurch"],
          stand: "25.11.2026",
        },
        {
          h: "Am Prüfungstag",
          list: [
            "Bring auf jeden Fall deinen Ausweis mit. Was du noch brauchst: Bitte frag deinen Kursträger.",
            "Wie lange das Ergebnis dauert: Bitte frag deinen Kursträger.",
          ],
          src: ["bamfDtbDurch"],
        },
        {
          h: "Wofür brauchst du das Zertifikat?",
          list: [
            "Das Zertifikat zeigt Arbeitgebern und Behörden dein Deutsch für den Beruf.",
            "Ob es für dein Ziel reicht, entscheidet die Stelle, die es verlangt.",
          ],
          src: ["telcDtbB1"],
          legal: true,
        },
      ],
    },
    "dtb-b2": {
      short: "DTB B2",
      title: "DTB B2 – Deutsch-Test für den Beruf",
      tag: "telc · BAMF · B2 Beruf",
      g: "ink",
      sim: "dtb-b2",
      lead: "Der DTB B2 ist die Prüfung am Ende eines Berufssprachkurses B2. Es geht um Deutsch am Arbeitsplatz.",
      parts: [
        ["Lesen", "45 Min.", "4 Teile · 18 Aufgaben", "60 Punkte"],
        [
          "Lesen und Schreiben",
          "20 Min.",
          "2 Aufgaben zu einer Beschwerde, dann eine Antwort schreiben",
          "",
        ],
        [
          "Hören",
          "20 Min.",
          "4 Teile · 19 Aufgaben · Du hörst alle Texte nur einmal.",
          "60 Punkte",
        ],
        [
          "Hören und Schreiben",
          "5 Min.",
          "Eine Mitteilung am Telefon: 1 Aufgabe, dann die Informationen notieren. Du hörst die Mitteilung einmal.",
          "",
        ],
        [
          "Sprachbausteine und Schreiben",
          "35 Min.",
          "12 Aufgaben, dann einen Forumsbeitrag schreiben (du wählst eines von zwei Themen)",
          "Schreiben insgesamt: 60 Punkte",
        ],
        [
          "Sprechen",
          "ca. 16 Min.",
          "Zu zweit, keine Vorbereitungszeit: Teil 1A Über ein Thema sprechen, 1B Prüferfragen, 1C Erläuterung eines Aspekts (zusammen ca. 4–5 Min. pro Person), Teil 2 Mit Kolleginnen und Kollegen sprechen (ca. 3 Min.), Teil 3 Lösungswege diskutieren (ca. 4–5 Min.)",
          "60 Punkte",
        ],
      ],
      partsSrc: ["uebDtbB2", "telcDtbB2", "bamfDtbB2"],
      blocks: [
        {
          h: "Was ist der DTB? Wer macht ihn?",
          list: [
            "Der Deutsch-Test für den Beruf gehört zu den Berufssprachkursen des BAMF.",
            "Die Anmeldung läuft über den Träger deines Berufssprachkurses. Er informiert dich auch über den Ablauf.",
            "Die schriftliche Prüfung dauert 125 Minuten. Du kannst nicht nur einen Teil machen.",
          ],
          src: ["bamfDtbDurch", "telcDtbB2"],
        },
        {
          h: "Punkte und Bestehen",
          list: [
            "Insgesamt gibt es 240 Punkte: je 60 für Lesen, Hören, Schreiben und Sprechen.",
            "Bestanden: mindestens 144 Punkte (60 %).",
            "Dazu kommt: In mindestens drei Fertigkeiten brauchst du mindestens 36 von 60 Punkten. Im Übungstest von telc und BAMF steht: „ein Ergebnis über 60 Prozent … (36 Punkte)“. Ob genau 36 reichen, ist dort nicht eindeutig. Frag im Zweifel deine Prüfungsstelle. Eine schwächere Fertigkeit ist erlaubt, wenn sie mindestens 24 Punkte hat.",
          ],
          src: ["bamfDtbB2", "telcDtbHb", "bamfDtbDurch"],
        },
        {
          h: "So wird das Schreiben bewertet",
          list: [
            "Zwei Bereiche: inhaltliche Angemessenheit (Aufgabe erfüllt?) und sprachliche Angemessenheit (kommunikative Gestaltung, formale Richtigkeit, Spektrum sprachlicher Mittel). Die sprachlichen Kriterien gelten für beide Texte zusammen.",
          ],
          src: ["bamfDtbB2", "uebDtbB2"],
        },
        {
          h: "Kosten und Wiederholung",
          list: [
            "Im Berufssprachkurs übernimmt das BAMF die Kosten der Prüfung. Das gilt auch für eine Wiederholung.",
            "In der Regel kannst du den Test nur ganz wiederholen, nicht einzelne Teile.",
            "Nicht bestanden? Dann kannst du die Prüfung einmal wiederholen. Es gibt einen Kurs zur Prüfungsvorbereitung für Wiederholende. Bitte frag deinen Kursträger.",
          ],
          src: ["deufv15", "bamfDtbDurch"],
          stand: "25.11.2026",
        },
        {
          h: "Am Prüfungstag",
          list: [
            "Bring auf jeden Fall deinen Ausweis mit. Was du noch brauchst: Bitte frag deinen Kursträger.",
            "Wie lange das Ergebnis dauert: Bitte frag deinen Kursträger.",
          ],
          src: ["bamfDtbDurch"],
        },
        {
          h: "Wofür brauchst du das Zertifikat?",
          list: [
            "Viele Stellen verlangen B2, zum Beispiel für eine Ausbildung, einen Beruf oder die Anerkennung eines Abschlusses.",
            "Ob dein Zertifikat reicht, entscheidet die Stelle, die es verlangt. Bitte frag dort vorher.",
          ],
          src: ["telcDtbB2"],
          legal: true,
        },
      ],
    },
  };
  // Digital DTB (#pruefungsinfo/dtb-digital): one page for all levels A2–C1, the DTB B1/B2 pages only link to it.
  // UPDATE HERE when BAMF/telc publish news (then set "stand"):
  //   more model tests  -> block "modelltest" (list + cta)
  //   costs / financing -> new block; nothing is published yet, so the page says nothing about it
  //   teacher webinars  -> new block; dates are not listed on purpose
  const DIGITAL = {
    id: "dtb-digital",
    stand: "15.12.2026",
    short: "DTB digital",
    title: "Der DTB wird digital",
    tag: "DTB · A2 bis C1",
    g: "ink",
    lead: "Ab dem 01.05.2027 gibt es den Deutsch-Test für den Beruf (DTB) nur noch am Computer. Hier steht, was sich ändert und was man jetzt üben kann.",
    teaser: "Ab dem 01.05.2027 finden die DTB-Prüfungen nur noch am Computer statt. Die Aufgaben bleiben gleich.",
    blocks: [
      {
        h: "Was ist neu? Was bleibt gleich?",
        list: [
          "Ab dem 01.05.2027 finden die DTB-Prüfungen für A2, B1, B2 und C1 nur noch am Computer statt.",
          "Die Prüfung läuft auf DIGItelc 2.0. Das ist die Prüfungsplattform von telc.",
          "Aufgaben, Inhalte und Struktur bleiben gleich. Nur das Format ändert sich.",
        ],
        src: ["bamfTrs15", "bamfInfo0926", "telcDigital"],
      },
      {
        id: "modelltest",
        h: "Kostenloser Modelltest B2",
        list: [
          "telc bietet einen kostenlosen digitalen Modelltest für den DTB B2 an. So lernt man die Prüfung am Computer schon vorher kennen.",
          "Den aktuellen Zugangscode findet man auf der telc-Seite.",
          "Modelltests für andere Niveaustufen folgen schrittweise.",
        ],
        cta: ["Digitalen Modelltest B2 ausprobieren (telc)", "https://www.telc.net/sprachpruefungen/deutsch-tests-fuer-den-beruf-digital/", "Externer Link, Angebot von telc. Öffnet in einem neuen Tab."],
        src: ["telcDigital"],
      },
      {
        h: "Das sollte man jetzt üben",
        // own practice test on this site (internal link)
        own: ["Am Computer üben: DTB B2 Modelltest 5", "simulation/dtb-b2-5", "Eigene Übung von Deutsch mit Dennis im Stil der Prüfung, nicht das Programm von telc."],
        // more own practice (app route), shown as quiet buttons under "own"
        more: [["Tippfehler finden: 5 Arbeits-Mails ohne Rechtschreibhilfe", "diktat/tippfehler"]],
        list: [
          "Auf einer richtigen Tastatur schreiben und mit der Maus arbeiten. An manchen Geräten gibt es zusätzlich ein Touchpad.",
          "Längere Texte am Bildschirm lesen. Im Text kann man nichts markieren und keine Notizen machen.",
          "Längere Texte tippen, gliedern und danach verbessern.",
          "Tippfehler selbst finden. Es gibt keine automatische Rechtschreibkorrektur.",
          "Ohne Notizen auf Papier arbeiten. Handschriftliche Notizen sind während der Prüfung am Computer nicht erlaubt.",
          "Einfache technische Probleme selbst lösen. Beispiel: Alle Buchstaben sind groß? Dann ist die Feststelltaste an.",
          "Wissen, wann man sich melden muss. Beispiel: Das Programm reagiert nicht mehr.",
        ],
        src: ["bamfTrs18"],
      },
      {
        h: "Welches Gerät braucht man?",
        list: [
          "Ein Smartphone oder ein Tablet ohne Tastatur reicht zum Üben nicht. Besser ist ein Computer oder Laptop mit Tastatur und Maus.",
          "In der Prüfung benutzt man nur Geräte der Prüfungsstelle. Private Geräte sind nicht erlaubt.",
        ],
        src: ["bamfTrs18"],
      },
      {
        h: "Tipp: Alte Übungen bleiben nützlich",
        list: [
          "Übungsbücher und Arbeitsblätter auf Papier kann man weiter benutzen. Die Aufgabenformate ändern sich nicht.",
        ],
        src: ["bamfTrs18"],
      },
      {
        h: "Hinweis für B2-Kurse",
        list: [
          "Seit Mai 2026 wird in B2-Berufssprachkursen „Blended Learning“ getestet. Das bedeutet: Unterricht mit einer Lehrkraft (im Kursraum oder online) plus digitale Phasen, in denen man selbst lernt.",
        ],
        src: ["bamfInfo0926"],
      },
    ],
    // short answers for search engines and AI answers (readable page only, FAQPage schema) – same facts as the blocks above
    kurz: [
      "Start: 01.05.2027. Das gilt für alle DTB-Prüfungen von A2 bis C1.",
      "Plattform: DIGItelc 2.0 von telc.",
      "Gleich bleiben: Aufgaben, Inhalte und Struktur.",
      "Wichtig zum Üben: Tastatur, Maus und lange Texte am Bildschirm.",
      "Jetzt schon möglich: ein kostenloser digitaler Modelltest für B2 von telc.",
    ],
    faq: [
      ["Ab wann ist der DTB nur noch digital?", "Ab dem 01.05.2027. Das gilt für den Deutsch-Test für den Beruf A2, B1, B2 und C1."],
      ["Wird der DTB am Computer schwerer?", "Aufgaben, Inhalte und Struktur ändern sich nicht. Neu ist, dass man am Computer arbeitet. Deshalb sollte man das Tippen und das Lesen am Bildschirm vorher üben."],
      ["Darf man im digitalen DTB Notizen machen?", "Nein. Handschriftliche Notizen sind während der Prüfung am Computer nicht erlaubt. Auch in den Lesetexten kann man nichts markieren und keine Notizen machen."],
      ["Gibt es im digitalen DTB eine Rechtschreibkorrektur?", "Nein. Das Programm korrigiert keine Fehler und markiert auch keine falschen Wörter. Tippfehler muss man selbst finden."],
      ["Darf man den eigenen Laptop zur DTB-Prüfung mitbringen?", "Nein, private Geräte sind nicht erlaubt. Die Prüfungsstelle stellt die Geräte."],
      ["Kann man den digitalen DTB kostenlos üben?", "Ja. telc bietet einen kostenlosen digitalen Modelltest für den DTB B2 an. Andere Niveaustufen folgen schrittweise."],
    ],
    official: "Offizielle Termine und Regeln stehen in den Mitteilungen von BAMF und telc.",
    allSrc: ["bamfTrs15", "bamfInfo0926", "bamfTrs18", "telcDigital"],
  };
  const ORDER = ["dtz", "lid", "telc-b1", "telc-b2", "dtb-b1", "dtb-b2"];

  const e = (s) => DM.esc(s);
  // stand: optional per-block date when only that block was re-checked later than STAND
  const srcLine = (keys, stand) =>
    `<p class="pf-src">Quelle: ${keys.map((k) => `<a href="${S[k][1]}" target="_blank" rel="noopener">${e(S[k][0])}</a>`).join(" · ")} · Stand: ${e(stand || STAND)}</p>`;

  function hub() {
    DM.page(
      `${DM.crumbs([["Prüfungstraining", "#pruefung"], ["Prüfungsinfos"]])}
      <div class="dm-head"><h1>Prüfungsinfos</h1><p class="dm-lead">Dauer, Punkte, Anmeldung und Kosten für sechs Prüfungen. Jede Angabe hat eine Quelle und ein Datum.</p></div>
      <div class="pf-grid">${ORDER.map((id) => {
        const x = X[id];
        return `<a class="pf-card dm-g-${x.g}" href="#pruefungsinfo/${id}"><span class="dm-tag">${e(x.tag)}</span><b>${e(x.title)}</b><span>${e(x.lead)}</span></a>`;
      }).join("")}<a class="pf-card dm-g-${DIGITAL.g}" href="#pruefungsinfo/${DIGITAL.id}"><span class="dm-tag">${e(DIGITAL.tag)}</span><b>${e(DIGITAL.title)}</b><span>${e(DIGITAL.teaser)}</span></a></div>
      <section class="dm-card pf-how"><h2>So liest du diese Seiten</h2>
        <ul><li>Unter jedem Abschnitt steht die Quelle. Dort kannst du selbst nachlesen.</li>
        <li>Regeln können sich ändern. Schau auf das Datum „Stand“.</li>
        <li>Steht dort „Bitte beim Prüfungszentrum fragen“? Dann ist die Antwort überall anders – oder ich konnte sie nicht sicher prüfen.</li></ul>
        <p class="dm-small">Unabhängiges Angebot, nicht von g.a.s.t., telc oder BAMF. ${LEGAL}</p></section>
      <div class="dm-row"><a class="dm-btn" href="#simulation">Zu den Prüfungssimulationen</a><a class="dm-btn dm-btn-quiet" href="#vorbereitung">Gezielte Vorbereitung</a></div>`,
      "pf-page",
    );
  }

  const digitalTeaser = () =>
    `<section class="dm-card pf-block"><h2>${e(DIGITAL.title)}</h2><p>${e(DIGITAL.teaser)}</p><div class="dm-row"><a class="dm-btn dm-btn-quiet" href="#pruefungsinfo/${DIGITAL.id}">Was ändert sich? Was üben?</a></div>${srcLine(["bamfInfo0926", "telcDigital"], DIGITAL.stand)}</section>`;

  function digitalPage() {
    const x = DIGITAL;
    DM.page(
      `${DM.crumbs([["Prüfungstraining", "#pruefung"], ["Prüfungsinfos", "#pruefungsinfo"], [x.short]])}
      <div class="dm-head"><span class="dm-tag">${e(x.tag)}</span><h1>${e(x.title)}</h1><p class="dm-lead">${e(x.lead)}</p></div>
      ${x.blocks
        .map(
          (b) =>
            `<section class="dm-card pf-block"><h2>${e(b.h)}</h2><ul>${b.list.map((t) => `<li>${e(t)}</li>`).join("")}</ul>${b.cta ? `<div class="dm-row"><a class="dm-btn" href="${b.cta[1]}" target="_blank" rel="noopener noreferrer">${e(b.cta[0])}</a></div><p class="dm-small">${e(b.cta[2])}</p>` : ""}${b.own ? `<div class="dm-row"><a class="dm-btn" href="#${b.own[1]}">${e(b.own[0])}</a></div><p class="dm-small">${e(b.own[2])}</p>` : ""}${b.more ? `<div class="dm-row">${b.more.map((m) => `<a class="dm-btn dm-btn-quiet" href="#${m[1]}">${e(m[0])}</a>`).join("")}</div>` : ""}${srcLine(b.src, x.stand)}</section>`,
        )
        .join("")}
      <section class="dm-card pf-cta"><h2>Aufgaben üben</h2><p>Die Probeprüfungen hier sind eigene Übungen im Stil der Prüfung. Sie sehen anders aus als die Plattform von telc.</p>
        <div class="dm-row"><a class="dm-btn dm-btn-quiet" href="#simulation/dtb-b1">Simulation DTB B1</a><a class="dm-btn dm-btn-quiet" href="#simulation/dtb-b2">Simulation DTB B2</a></div></section>
      <p class="dm-small"><b>${e(x.official)}</b></p>
      ${srcLine(x.allSrc, x.stand)}
      <p class="dm-small">Alle Angaben ohne Gewähr. Privates, unabhängiges Angebot, nicht von telc oder BAMF.</p>`,
      "pf-page",
    );
  }

  function page(id) {
    const x = X[id];
    const parts = `<ul class="pf-parts">${x.parts.map(([n, t, w, p]) => `<li><b>${e(n)}</b><span class="pf-time">⏱ ${e(t)}</span>${w ? `<span>${e(w)}</span>` : ""}${p ? `<span class="pf-pts">${e(p)}</span>` : ""}</li>`).join("")}</ul>`;
    const blocks = x.blocks
      .map(
        (b) =>
          `<section class="dm-card pf-block"><h2>${e(b.h)}</h2><ul>${b.list.map((t) => `<li>${e(t)}</li>`).join("")}</ul>${b.note ? `<p class="dm-small">${e(b.note)}</p>` : ""}${b.legal ? `<p class="dm-small pf-legal">${LEGAL}</p>` : ""}${srcLine(b.src, b.stand)}</section>`,
      )
      .join("");
    DM.page(
      `${DM.crumbs([["Prüfungstraining", "#pruefung"], ["Prüfungsinfos", "#pruefungsinfo"], [x.short]])}
      <div class="dm-head"><span class="dm-tag">${e(x.tag)}</span><h1>${e(x.title)}</h1><p class="dm-lead">${e(x.lead)}</p></div>
      <nav class="dm-tabs dm-tabs-small pf-tabs" aria-label="Prüfung wählen">${ORDER.map((k) => `<a href="#pruefungsinfo/${k}"${k === id ? ' aria-current="page"' : ""}><b>${e(X[k].short)}</b></a>`).join("")}</nav>
      <section class="dm-card pf-block"><h2>Die Teile der Prüfung</h2>${parts}${srcLine(x.partsSrc)}</section>
      ${/^dtb-/.test(id) ? digitalTeaser() : ""}
      ${blocks}
      <section class="dm-card pf-cta"><h2>Jetzt üben</h2><p>Teste dich mit der echten Zeit. Am Ende siehst du deine Punkte.</p>
        <div class="dm-row"><a class="dm-btn" href="#simulation/${x.sim}">⏱ Simulation ${e(x.short)}</a>${id === "dtz" ? '<a class="dm-btn dm-btn-quiet" href="#lernweg/dtz">Lernweg DTZ</a>' : id === "lid" ? '<a class="dm-btn dm-btn-quiet" href="#lid">Alle Fragen üben</a>' : `<a class="dm-btn dm-btn-quiet" href="#vorbereitung/${x.sim}">Gezielte Vorbereitung</a>`}</div></section>
      <p class="dm-small">Alle Angaben ohne Gewähr. Unabhängiges Angebot, nicht von g.a.s.t., telc oder BAMF. ${LEGAL}</p>`,
      "pf-page",
    );
  }

  DM.routes ||= {};
  DM.routes.pruefungsinfo = (p) => (p[1] === DIGITAL.id ? digitalPage() : X[p[1]] ? page(p[1]) : hub());
  window.DMFakten = { STAND, ids: ORDER, data: X, sources: S, digital: DIGITAL }; // data + sources: read by tools/make-learn-pages.py
})();
