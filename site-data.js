/* Deutsch mit Dennis – Inhalte der neuen Startseite, Lernwege, Schreibwerkstatt, Hörtraining und Videos.
   Alle Texte sind eigene Übungsmaterialien, keine offiziellen Prüfungsaufgaben. */
const DM = window.DM || (window.DM = {});

DM.teacher = {
  name: 'Dennis',
  fullName: 'Dzianis Prudnikau',
  email: 'dennis.prudnikau@gmail.com',
  phone: '+49 173 8775907',
  donate: 'https://www.paypal.com/paypalme/DennisPrudnikau',
  youtube: 'https://www.youtube.com/@deutsch-mit-Dennis',
  instagram: 'https://www.instagram.com/deutsch_mit_dennis/',
  tiktok: 'https://www.tiktok.com/@deutsch_mit_dennis',
  channelId: 'UCMacEMD2p8zCKY2UrGiMUrA',
  address: ['Dzianis Prudnikau', 'Sperberstr. 42', '58285 Gevelsberg']
};

/* Gruppen: für wen ist der Weg? */
DM.groups = {
  start: { label: 'Neu in Deutsch', color: 'mint' },
  alltag: { label: 'Ohne Prüfung', color: 'sky' },
  pruefung: { label: 'Prüfung', color: 'sun' },
  beruf: { label: 'Beruf', color: 'ink' }
};

/* Lernwege für die Zielgruppen der Gruppe. Jeder Schritt: [Titel, Link, Beschreibung, Art] */
DM.paths = {
 "start": {
  "icon": "👋",
  "group": "start",
  "level": "A1",
  "title": "Ich fange mit Deutsch an",
  "who": "Du lernst gerade die ersten Wörter.",
  "intro": "Kleine Schritte: hören, nachsprechen, einen Satz sagen. Jeden Tag 15 Minuten reichen.",
  "tip": "Sprich jeden Satz laut. Auch wenn er noch nicht perfekt ist.",
  "plan": [
   "5 Minuten hören und nachsprechen",
   "5 Minuten Wörter mit Artikel lernen",
   "5 Minuten einen eigenen Satz sagen oder schreiben"
  ],
  "steps": [
   [
    "Hallo, das bin ich",
    "#lektion/ankommen",
    "Die erste Lektion: sich vorstellen.",
    "Lektion"
   ],
   [
    "Die ersten 20 Wörter",
    "#wortschatz/ankommen/0",
    "Wortkarten mit Bild, Artikel und Beispiel.",
    "Wörter"
   ],
   [
    "Hören und nachsprechen",
    "#lektion/ankommen/3",
    "Ein Dialog zum Mitlesen und Nachsprechen.",
    "Hören"
   ],
   [
    "Mich vorstellen",
    "#ueben/sprechen/A1/0",
    "Name, Wohnort, Sprache – laut sprechen.",
    "Sprechen"
   ],
   [
    "Meine ersten Sätze schreiben",
    "#ueben/schreiben/A1/0",
    "Zwei, drei kurze Sätze über dich.",
    "Schreiben"
   ],
   [
    "Einkaufen",
    "#lektion/einkaufen",
    "Brot, Milch, Preise und Artikel.",
    "Lektion"
   ],
   [
    "Einen Termin machen",
    "#lektion/termine",
    "Uhrzeiten, Wochentage und höfliche Fragen.",
    "Lektion"
   ],
   [
    "Meine Wohnung",
    "#lektion/wohnen",
    "Zimmer beschreiben und „kein“ und „nicht“ benutzen.",
    "Lektion"
   ],
   [
    "Meine Familie",
    "#lektion/familie",
    "Mutter, Vater, Geschwister – mein, dein, sein, ihr.",
    "Lektion"
   ],
   [
    "Was machst du gern?",
    "#lektion/freizeit",
    "Hobbys, gern und lieber, „Ich kann …“.",
    "Lektion"
   ]
  ]
 },
 "sprechen": {
  "icon": "💬",
  "group": "alltag",
  "level": "A1–B2",
  "title": "Ich möchte mehr sprechen",
  "who": "Du brauchst keine Prüfung. Du willst im Alltag sicherer reden.",
  "intro": "Kurze Gespräche aus dem Alltag. Erst mit Hilfen, dann frei. Allein oder zu zweit.",
  "tip": "Übe ein Gespräch zweimal: einmal mit Satzanfängen, einmal ohne.",
  "plan": [
   "3 Minuten Redemittel ansehen",
   "7 Minuten ein Gespräch sprechen (beide Rollen)",
   "5 Minuten Hören und eine Sache verändern"
  ],
  "steps": [
   [
    "Einen Termin verschieben",
    "#ueben/sprechen/A2/0",
    "Am Telefon höflich um einen neuen Termin bitten.",
    "Sprechen"
   ],
   [
    "Ein Treffen verabreden",
    "#ueben/sprechen/A2/1",
    "Zeit und Treffpunkt vereinbaren.",
    "Sprechen"
   ],
   [
    "Alltagsansagen verstehen",
    "#hoeren/alltag",
    "Bahnhof, Arztpraxis, Supermarkt: hören und verstehen.",
    "Hören"
   ],
   [
    "Meine Meinung sagen",
    "#lektion/meinung",
    "weil, deshalb, obwohl – Meinung begründen.",
    "Lektion"
   ],
   [
    "Gemeinsam etwas planen",
    "#ueben/sprechen/B1/0",
    "Vorschläge machen und reagieren.",
    "Sprechen"
   ],
   [
    "Etwas reklamieren",
    "#ueben/sprechen/B1/1",
    "Ein Problem freundlich, aber klar ansprechen.",
    "Sprechen"
   ],
   [
    "Umgangssprache im Video",
    "#videos/deutsch",
    "Wie Muttersprachler wirklich reden.",
    "Video"
   ]
  ]
 },
 "schreiben": {
  "icon": "✍️",
  "group": "alltag",
  "level": "A1–B2",
  "title": "Ich möchte besser schreiben",
  "who": "Nachrichten, E-Mails und Briefe sollen klarer werden.",
  "intro": "Planen, schreiben, mit einem Muster vergleichen und verbessern. Dein Text bleibt auf deinem Gerät gespeichert.",
  "tip": "Schreib zuerst Stichwörter zu jedem Punkt. Dann erst ganze Sätze.",
  "plan": [
   "5 Minuten Aufgabe lesen und Stichwörter planen",
   "15 Minuten schreiben",
   "5 Minuten mit Checkliste und Muster verbessern"
  ],
  "steps": [
   [
    "Schreib-Bausteine",
    "#schreiben/bausteine",
    "Anrede, Gruß, Verbindungswörter und typische Sätze.",
    "Werkzeug"
   ],
   [
    "Eine kurze Nachricht",
    "#ueben/schreiben/A1/2",
    "Krank? Dem Kurs Bescheid sagen.",
    "Schreiben"
   ],
   [
    "Einen Termin verschieben",
    "#ueben/schreiben/A2/0",
    "Grund nennen und neuen Termin erfragen.",
    "Schreiben"
   ],
   [
    "An den Vermieter schreiben",
    "#ueben/schreiben/A2/2",
    "Etwas ist kaputt: höflich um Hilfe bitten.",
    "Schreiben"
   ],
   [
    "Eine Beschwerde",
    "#ueben/schreiben/B1/2",
    "Ein Problem beschreiben und eine Lösung fordern.",
    "Schreiben"
   ],
   [
    "DTZ: einen Brief schreiben",
    "#training/dtz-schreiben",
    "Alle vier Punkte bearbeiten – mit Mustertext.",
    "Prüfung"
   ],
   [
    "B2: Kundenantwort",
    "#training/dtb-schreiben",
    "Professionell auf eine Beschwerde reagieren.",
    "Beruf"
   ]
  ]
 },
 "dtz": {
  "icon": "🎯",
  "group": "pruefung",
  "level": "A2–B1",
  "title": "Ich bereite mich auf den DTZ vor",
  "who": "Du bist im Integrationskurs oder hast die Prüfung bald.",
  "intro": "Alle Teile des Deutsch-Tests für Zuwanderer: Sprechen, Schreiben, Lesen und Hören. Übe zuerst gezielt – dann machst du die Probeprüfung mit echter Zeit.",
  "tip": "Im Sprechen zählt nicht Perfektion. Antworte vollständig und reagiere auf deinen Partner.",
  "plan": [
   "Montag: Sprechen Teil 1 und 2",
   "Mittwoch: Brief schreiben",
   "Freitag: Lesen und Hören",
   "Wochenende: Sprechen Teil 3 zu zweit",
   "Alle zwei Wochen: eine Probeprüfung mit Uhr"
  ],
  "steps": [
   [
    "Sprechen 1: sich vorstellen",
    "#training/dtz-vorstellen",
    "Mit eigenen Informationen antworten.",
    "Sprechen"
   ],
   [
    "Sprechen 2: Bild beschreiben",
    "#training/dtz-bild",
    "Beschreiben und von eigenen Erfahrungen erzählen.",
    "Sprechen"
   ],
   [
    "Sprechen 3: gemeinsam planen",
    "#training/dtz-sprechen",
    "Vorschlagen, reagieren, gemeinsam entscheiden.",
    "Sprechen"
   ],
   [
    "Schreiben: einen Brief",
    "#training/dtz-schreiben",
    "Alle Leitpunkte bearbeiten und den Text prüfen.",
    "Schreiben"
   ],
   [
    "Schreib-Bausteine für Briefe",
    "#schreiben/bausteine",
    "Anrede, Gruß und feste Formulierungen.",
    "Werkzeug"
   ],
   [
    "Lesen: Mitteilungen verstehen",
    "#training/dtz-lesen",
    "Wichtige Informationen finden.",
    "Lesen"
   ],
   [
    "Hören: Ansagen und Nachrichten",
    "#hoeren/alltag",
    "Durchsagen, Anrufbeantworter, Radio.",
    "Hören"
   ],
   [
    "Probeprüfung schriftlich",
    "#simulation/dtz/schriftlich",
    "Hören, Lesen und Schreiben am Stück – 100 Minuten mit einer Uhr, danach Punkte und Ergebnis A2/B1.",
    "Simulation"
   ],
   [
    "Probeprüfung mündlich",
    "#simulation/dtz/muendlich",
    "Alle drei Sprechteile – 16 Minuten, mit Musterantworten zum Vergleich.",
    "Simulation"
   ],
   [
    "Test „Leben in Deutschland“",
    "#lernweg/lid",
    "Gehört zum Integrationskurs: eigener Lernweg mit allen 310 Fragen.",
    "Orientierung"
   ],
   [
    "Videos zur Prüfung",
    "#videos/pruefung",
    "Bildbeschreibung, Planen, Briefe – erklärt von Dennis.",
    "Video"
   ]
  ]
 },
 "bridge": {
  "icon": "🌉",
  "group": "beruf",
  "level": "B1 → B2 Beruf",
  "title": "Ich möchte in den B2-Kurs starten",
  "who": "Du hast den Integrationskurs geschafft und willst weiter zu B2 Beruf.",
  "intro": "Baue auf B1 auf: erst sicher begründen, dann genauer formulieren und im Beruf höflich reagieren.",
  "tip": "Lerne Redemittel als ganze Sätze. Im Beruf wirken sie sofort professioneller.",
  "plan": [
   "10 Minuten eine B2-Lektion",
   "10 Minuten berufliche Nachricht schreiben",
   "5 Minuten Hören im Beruf"
  ],
  "steps": [
   [
    "B1 wiederholen: Meinung begründen",
    "#lektion/meinung/2",
    "weil, deshalb und obwohl sicher benutzen.",
    "Lektion"
   ],
   [
    "Über Berufserfahrung sprechen",
    "#lektion/arbeit/3",
    "Einen Dialog lesen und eigene Erfahrungen ergänzen.",
    "Lektion"
   ],
   [
    "Beruflich weiterkommen",
    "#lektion/bewerbung-b2",
    "Die erste B2-Lektion.",
    "Lektion"
   ],
   [
    "Ein Gespräch im Beruf",
    "#ueben/sprechen/B2/0",
    "Nachfragen, erklären, einen Vorschlag machen.",
    "Sprechen"
   ],
   [
    "Eine berufliche E-Mail",
    "#ueben/schreiben/B2/2",
    "Eine Weiterbildung beantragen.",
    "Schreiben"
   ],
   [
    "Hören im Beruf",
    "#hoeren/dtbb1-1",
    "Mailbox, Durchsagen im Betrieb, Gespräche im Team – wie im DTB B1.",
    "Hören"
   ],
   [
    "Alle B2-Lektionen",
    "#lernen/B2",
    "Ausgewählte Themen zur Vorbereitung auf den Kurs.",
    "Lektion"
   ],
   [
    "Wie sieht die B2-Prüfung aus?",
    "#vorbereitung/dtb-b2",
    "Aufbau, Zeiten und Strategien des DTB B2 – damit du weißt, worauf der Kurs hinarbeitet.",
    "Prüfung"
   ]
  ]
 },
 "repeat": {
  "icon": "🔄",
  "group": "beruf",
  "level": "B2 Beruf",
  "title": "Ich möchte B2 gezielt wiederholen",
  "who": "Du hast B2 nicht bestanden und willst es noch einmal versuchen.",
  "intro": "Du musst nicht von vorne beginnen. Schau in dein Ergebnis und wähle den Teil, der dir gefehlt hat.",
  "tip": "Übe den schwächsten Teil zuerst – jeden Tag ein bisschen, nicht einmal pro Woche viel.",
  "plan": [
   "Ergebnis ansehen: Welcher Teil hat gefehlt?",
   "Jeden Tag 20 Minuten nur diesen Teil",
   "Einmal pro Woche den ganzen Teil in der Simulation",
   "Vor der Prüfung: schriftlich und mündlich komplett mit Uhr"
  ],
  "steps": [
   [
    "Sprechen 1: über ein Thema sprechen",
    "#training/dtb-thema",
    "Strukturieren, Beispiele geben, Nachfragen beantworten.",
    "Sprechen"
   ],
   [
    "Sprechen 2: mit Kollegen sprechen",
    "#training/dtb-kollegen",
    "Auf das Gegenüber eingehen und nachfragen.",
    "Sprechen"
   ],
   [
    "Sprechen 3: Lösungen diskutieren",
    "#training/dtb-sprechen",
    "Vergleichen und sich einigen.",
    "Sprechen"
   ],
   [
    "Schreiben: Kundenantwort",
    "#training/dtb-schreiben",
    "Mit internen Informationen antworten.",
    "Schreiben"
   ],
   [
    "Schreiben: Forumsbeitrag",
    "#ueben/schreiben/B2/3",
    "Eine Position mit Argumenten vertreten.",
    "Schreiben"
   ],
   [
    "Lesen: betriebliche Regelung",
    "#training/dtb-lesen",
    "Auf Einschränkungen und Fristen achten.",
    "Lesen"
   ],
   [
    "Hören im Beruf",
    "#hoeren/beruf",
    "Mailbox, Durchsagen, Gespräche.",
    "Hören"
   ],
   [
    "Probeprüfung schriftlich",
    "#simulation/dtb-b2/schriftlich",
    "125 Minuten mit einer Uhr – zeigt dir, ob dein schwacher Teil jetzt reicht.",
    "Simulation"
   ],
   [
    "Probeprüfung mündlich",
    "#simulation/dtb-b2/muendlich",
    "16 Minuten Sprechen – mit Musterdialogen und Checkliste.",
    "Simulation"
   ]
  ]
 },
 "lid": {
  "icon": "🇩🇪",
  "group": "pruefung",
  "level": "Orientierungskurs",
  "title": "Ich mache den Test „Leben in Deutschland“",
  "who": "Für den Orientierungskurs oder die Einbürgerung – 33 Fragen in 60 Minuten.",
  "intro": "Lerne die 300 allgemeinen Fragen und die 10 Fragen für NRW in kleinen Blöcken. Wiederhole deine Fehler und mach dann den Test mit echter Zeit.",
  "tip": "Lerne jeden Tag einen Block mit 30 Fragen. Wenn du im Test dreimal über 28 Punkte hast, bist du gut vorbereitet.",
  "plan": [
   "10 Minuten einen Block lernen",
   "5 Minuten Fehler wiederholen",
   "Einmal pro Woche: Test mit 33 Fragen und Uhr"
  ],
  "steps": [
   [
    "Fragen 1–30 lernen",
    "#lid/lernen/1",
    "Mit Erklärung und Vorlesen – starte mit dem ersten Block.",
    "Lernen"
   ],
   [
    "Alle Blöcke und NRW-Fragen",
    "#lid",
    "Lerne Block für Block bis zu allen 310 Fragen.",
    "Lernen"
   ],
   [
    "Fehler wiederholen",
    "#lid/fehler",
    "Nur die Fragen, die du noch falsch beantwortest.",
    "Wiederholen"
   ],
   [
    "Deutschland verstehen",
    "#orientierungskurs",
    "Demokratie, Geschichte, Zusammenleben – einfach erklärt.",
    "Orientierung"
   ],
   [
    "LiD-Spiele",
    "#spiele/lid",
    "Zeitstrahl, Wer macht was im Staat? – spielerisch wiederholen.",
    "Spiel"
   ],
   [
    "Videos zum Test",
    "#videos/orientierung",
    "Wahlen, Grundrechte, Bundestag – erklärt von Dennis.",
    "Video"
   ],
   [
    "Probetest mit Uhr",
    "#simulation/lid",
    "33 Fragen, 60 Minuten – bestanden ab 15, Einbürgerung ab 17 richtigen Antworten.",
    "Simulation"
   ]
  ]
 },
 "telcb1": {
  "icon": "📘",
  "group": "pruefung",
  "level": "B1",
  "title": "Ich mache die telc-Prüfung B1",
  "who": "Zum Beispiel für die Einbürgerung, eine Ausbildung oder die Arbeit.",
  "intro": "Das Zertifikat telc Deutsch B1: Leseverstehen, Sprachbausteine, Hören, ein Brief und eine mündliche Paarprüfung. Erst gezielt üben, dann mit Uhr testen.",
  "tip": "Bestanden ist, wer schriftlich UND mündlich je 60 % hat. Übe deshalb nie nur einen Teil.",
  "plan": [
   "Montag: ein Lese- oder Hörteil",
   "Mittwoch: Sprachbausteine und ein Brief",
   "Freitag: Sprechen – Thema und gemeinsam planen",
   "Alle zwei Wochen: Probeprüfung schriftlich oder mündlich"
  ],
  "steps": [
   [
    "Aufbau und Strategien",
    "#vorbereitung/telc-b1",
    "Alle Prüfungsteile mit Zeiten, typischen Fallen und Mini-Übungen.",
    "Vorbereitung"
   ],
   [
    "Lesen üben",
    "#lesen/alltag",
    "Mitteilungen, Anzeigen und Artikel verstehen.",
    "Lesen"
   ],
   [
    "Hören üben",
    "#hoeren/telcb1-1",
    "Radiomeldungen, Interview und Durchsagen – wie in der telc-Prüfung.",
    "Hören"
   ],
   [
    "Einen Brief schreiben",
    "#ueben/schreiben/B1/2",
    "Leitpunkte bearbeiten, mit Mustertext vergleichen.",
    "Schreiben"
   ],
   [
    "Gemeinsam etwas planen",
    "#ueben/sprechen/B1/0",
    "Vorschläge machen, reagieren, sich einigen.",
    "Sprechen"
   ],
   [
    "Probeprüfung schriftlich",
    "#simulation/telc-b1/schriftlich",
    "150 Minuten mit einer Uhr – mit Punkten und allen Lösungen.",
    "Simulation"
   ],
   [
    "Probeprüfung mündlich",
    "#simulation/telc-b1/muendlich",
    "20 Minuten Vorbereitung und 15 Minuten Gespräch.",
    "Simulation"
   ]
  ]
 },
 "telcb2": {
  "icon": "📗",
  "group": "pruefung",
  "level": "B2",
  "title": "Ich mache die telc-Prüfung B2",
  "who": "Die allgemeine B2-Prüfung, zum Beispiel für Arbeit, Anerkennung oder Studium.",
  "intro": "telc Deutsch B2: längere Texte, Sprachbausteine, ein Interview im Radio, eine formelle E-Mail und eine Diskussion. Strategien zuerst, dann die Probeprüfung.",
  "tip": "In der Diskussion zählt, dass du auf dein Gegenüber eingehst – nicht nur deine eigene Meinung vorträgst.",
  "plan": [
   "Zweimal pro Woche: ein Leseteil oder Sprachbausteine",
   "Einmal pro Woche: eine formelle E-Mail",
   "Einmal pro Woche: Diskussion zu zweit",
   "Alle zwei Wochen: Probeprüfung"
  ],
  "steps": [
   [
    "Aufbau und Strategien",
    "#vorbereitung/telc-b2",
    "Alle Prüfungsteile mit Zeiten, typischen Fallen und Mini-Übungen.",
    "Vorbereitung"
   ],
   [
    "Lesen auf B2",
    "#lesen/beruf",
    "Längere Texte, Regelungen und Artikel.",
    "Lesen"
   ],
   [
    "Wortschatz und Grammatik B2",
    "#spiele/b2",
    "Nomen-Verb-Verbindungen, Präpositionen, Konnektoren.",
    "Spiel"
   ],
   [
    "Eine formelle E-Mail",
    "#ueben/schreiben/B2/2",
    "Bitte um Information oder Beschwerde – mit Muster.",
    "Schreiben"
   ],
   [
    "Meinung vertreten",
    "#ueben/schreiben/B2/3",
    "Argumente sammeln und gewichten.",
    "Schreiben"
   ],
   [
    "Probeprüfung schriftlich",
    "#simulation/telc-b2/schriftlich",
    "140 Minuten mit einer Uhr – mit Punkten und allen Lösungen.",
    "Simulation"
   ],
   [
    "Probeprüfung mündlich",
    "#simulation/telc-b2/muendlich",
    "20 Minuten Vorbereitung und 15 Minuten Gespräch.",
    "Simulation"
   ]
  ]
 },
 "dtbb1": {
  "icon": "🧰",
  "group": "beruf",
  "level": "B1 Beruf",
  "title": "Ich mache den DTB B1",
  "who": "Du bist im Berufssprachkurs B1 und hast bald die Prüfung.",
  "intro": "Der Deutsch-Test für den Beruf B1: Stellenanzeigen, Arbeitsanweisungen, Kunden-E-Mails, Telefonnotizen und Gespräche im Team.",
  "tip": "Lies bei jeder Schreibaufgabe zuerst die Notiz der Chefin – dort steht, was in deine Antwort muss.",
  "plan": [
   "10 Minuten Lesen oder Hören im Beruf",
   "10 Minuten eine kurze berufliche Nachricht",
   "5 Minuten Sprechen: über die eigene Arbeit",
   "Alle zwei Wochen: Probeprüfung"
  ],
  "steps": [
   [
    "Aufbau und Strategien",
    "#vorbereitung/dtb-b1",
    "Alle Prüfungsteile mit Zeiten, typischen Fallen und Mini-Übungen.",
    "Vorbereitung"
   ],
   [
    "Lesen im Beruf",
    "#lesen/beruf",
    "Regelungen, E-Mails und Anzeigen verstehen.",
    "Lesen"
   ],
   [
    "Hören im Beruf",
    "#hoeren/dtbb1-1",
    "Mailbox, Durchsagen im Betrieb, Gespräche im Team – wie im DTB B1.",
    "Hören"
   ],
   [
    "Über die eigene Arbeit sprechen",
    "#lektion/arbeit/3",
    "Einen Dialog lesen und eigene Erfahrungen ergänzen.",
    "Lektion"
   ],
   [
    "Probeprüfung schriftlich",
    "#simulation/dtb-b1/schriftlich",
    "95 Minuten mit einer Uhr – mit Punkten und allen Lösungen.",
    "Simulation"
   ],
   [
    "Probeprüfung mündlich",
    "#simulation/dtb-b1/muendlich",
    "16 Minuten Sprechen – mit Musterdialogen und Checkliste.",
    "Simulation"
   ]
  ]
 },
 "dtbb2": {
  "icon": "💼",
  "group": "beruf",
  "level": "B2 Beruf",
  "title": "Ich mache den DTB B2",
  "who": "Du bist im Berufssprachkurs B2 und hast bald die Prüfung.",
  "intro": "Der Deutsch-Test für den Beruf B2: Kundenantwort, Telefonnotiz, Forumsbeitrag, Gespräche mit Kollegen und Lösungen finden. Übe Teil für Teil, dann mit Uhr.",
  "tip": "Beim DTB zählen alle vier Fertigkeiten. Eine schwache Fertigkeit kannst du ausgleichen – aber nur, wenn sie mindestens 40 % hat.",
  "plan": [
   "Montag: Lesen oder Hören im Beruf",
   "Mittwoch: Kundenantwort oder Forumsbeitrag",
   "Freitag: Sprechen Teil 3 – Lösungen finden",
   "Alle zwei Wochen: Probeprüfung"
  ],
  "steps": [
   [
    "Aufbau und Strategien",
    "#vorbereitung/dtb-b2",
    "Alle Prüfungsteile mit Zeiten, typischen Fallen und Mini-Übungen.",
    "Vorbereitung"
   ],
   [
    "Schreiben: Kundenantwort",
    "#training/dtb-schreiben",
    "Mit internen Informationen antworten.",
    "Schreiben"
   ],
   [
    "Sprechen 1: über ein Thema sprechen",
    "#training/dtb-thema",
    "Strukturieren, Beispiele geben, Nachfragen beantworten.",
    "Sprechen"
   ],
   [
    "Sprechen 3: Lösungen diskutieren",
    "#training/dtb-sprechen",
    "Vergleichen und sich einigen.",
    "Sprechen"
   ],
   [
    "Wortschatz und Grammatik B2",
    "#spiele/b2",
    "Nomen-Verb-Verbindungen, Präpositionen, Konnektoren.",
    "Spiel"
   ],
   [
    "Probeprüfung schriftlich",
    "#simulation/dtb-b2/schriftlich",
    "125 Minuten mit einer Uhr – mit Punkten und allen Lösungen.",
    "Simulation"
   ],
   [
    "Probeprüfung mündlich",
    "#simulation/dtb-b2/muendlich",
    "16 Minuten Sprechen – mit Musterdialogen und Checkliste.",
    "Simulation"
   ]
  ]
 }
};
DM.pathOrder = ["start","sprechen","schreiben","dtz","lid","telcb1","telcb2","bridge","dtbb1","dtbb2","repeat"];
/* Auf der Startseite gezeigte Wege (alle unter #lernweg) */
DM.pathHome = ["start", "sprechen", "dtz", "lid", "telcb1", "dtbb2"];

/* Zusätzliche Situationen für Sprechen & Schreiben. Die ersten zwei je Niveau stammen aus der bisherigen Website. */
DM.extraScenes = {
  A1: [
    { title: 'Ich bin krank', image: 'sprechen/arzt', task: 'Du bist krank und kannst heute nicht zum Kurs kommen. Schreib deiner Lehrerin eine kurze Nachricht.', prompts: ['An wen schreibst du?', 'Was ist los?', 'Wann kommst du wieder?'], starters: ['Hallo Frau …,', 'Ich bin krank.', 'Ich komme am … wieder.'], model: 'Hallo Frau Weber,\nich bin krank. Ich kann heute nicht kommen. Ich komme am Montag wieder.\nViele Grüße\nAli', reply: 'Gute Besserung, Ali! Bis Montag.', checks: ['Ich schreibe eine Anrede.', 'Ich sage, was los ist.', 'Ich schreibe einen Gruß und meinen Namen.'], lesson: 'termine' },
    { title: 'Meine Familie', image: 'alltag', task: 'Erzähl von deiner Familie. Wer gehört dazu? Wo wohnen sie?', prompts: ['Hast du Kinder oder Geschwister?', 'Wie heißen sie?', 'Wo wohnen sie?'], starters: ['Ich habe …', 'Sie heißt … / Er heißt …', 'Meine Eltern wohnen in …'], model: 'Ich habe zwei Kinder. Meine Tochter heißt Lea. Mein Sohn heißt Tim. Meine Eltern wohnen in der Ukraine.', reply: 'Wie alt sind deine Kinder?', checks: ['Ich nenne zwei Personen.', 'Ich benutze „mein“ und „meine“.', 'Das Verb steht auf Platz 2.'], lesson: 'ankommen' },
    { title: 'Im Bus: Eine Fahrkarte kaufen', image: 'sprechen/bus', task: 'Du steigst in den Bus. Du möchtest zum Bahnhof fahren. Kauf beim Busfahrer eine Fahrkarte und frag, wo du aussteigen musst.', prompts: ['Wohin möchtest du fahren?', 'Was kostet die Fahrkarte?', 'Wo musst du aussteigen?'], starters: ['Ich möchte zum … fahren.', 'Eine Fahrkarte, bitte.', 'Was kostet das?', 'Wo muss ich aussteigen?'], model: 'Guten Tag! Ich möchte zum Bahnhof fahren. Eine Fahrkarte, bitte. Was kostet das? Und wo muss ich aussteigen?', reply: 'Das kostet drei Euro zwanzig. Sie steigen an der vierten Haltestelle aus, am Hauptbahnhof.', checks: ['Ich sage, wohin ich fahre.', 'Ich frage nach dem Preis.', 'Ich frage nach der Haltestelle.', 'Ich sage bitte und danke.'], lesson: 'unterwegs' },
    { title: 'Ein Paket für mich', image: 'alltag', task: 'Morgen kommt ein Paket für dich, aber du bist nicht zu Hause. Schreib deiner Nachbarin Frau Schulz eine kurze Nachricht. Kann sie das Paket annehmen?', prompts: ['Was kommt morgen?', 'Warum bist du nicht zu Hause?', 'Wann holst du das Paket ab?'], starters: ['Liebe Frau …,', 'Morgen kommt ein Paket für mich.', 'Können Sie bitte …?', 'Ich hole das Paket am … ab.'], model: 'Liebe Frau Schulz,\nmorgen kommt ein Paket für mich. Ich bin morgen nicht zu Hause, ich arbeite. Können Sie das Paket bitte annehmen? Ich hole es am Abend ab.\nVielen Dank!\nViele Grüße\nAmira', reply: 'Ja, gern! Ich bin den ganzen Tag zu Hause. Klingeln Sie einfach am Abend.', checks: ['Ich schreibe eine Anrede.', 'Ich stelle eine höfliche Frage mit „Können Sie …?“', 'Ich sage, wann ich das Paket abhole.', 'Ich schreibe einen Gruß und meinen Namen.'], lesson: 'wohnen' }
  ],
  A2: [
    { title: 'Die Heizung ist kaputt', image: 'sprechen/umzug', task: 'In deiner Wohnung funktioniert die Heizung nicht. Schreib deinem Vermieter. Sag, was das Problem ist, seit wann, und wann du zu Hause bist.', prompts: ['Was ist kaputt?', 'Seit wann?', 'Wann kann jemand kommen?'], starters: ['Sehr geehrter Herr …,', 'seit … funktioniert … nicht.', 'Ich bin am … ab … Uhr zu Hause.', 'Mit freundlichen Grüßen'], model: 'Sehr geehrter Herr Schmitz,\nseit Montag funktioniert die Heizung in meiner Wohnung nicht. Es ist sehr kalt, besonders im Kinderzimmer. Bitte schicken Sie schnell einen Handwerker. Ich bin am Donnerstag und Freitag ab 14 Uhr zu Hause.\nMit freundlichen Grüßen\nMila Petrova', reply: 'Der Handwerker kann erst am Montag um 9 Uhr kommen. Passt das?', checks: ['Ich nenne das Problem und seit wann.', 'Ich bitte um Hilfe.', 'Ich nenne Zeiten, an denen ich zu Hause bin.', 'Anrede und Gruß sind formell.'], lesson: 'wohnen' },
    { title: 'Eine Einladung absagen', image: 'sprechen/park', task: 'Eine Kollegin lädt dich zu ihrer Geburtstagsfeier ein. Du kannst nicht kommen. Bedank dich, sag ab und erkläre warum.', prompts: ['Wofür bedankst du dich?', 'Warum kannst du nicht kommen?', 'Was schlägst du stattdessen vor?'], starters: ['Vielen Dank für die Einladung!', 'Leider kann ich nicht kommen, weil …', 'Wollen wir uns am … treffen?'], model: 'Liebe Sara,\nvielen Dank für die Einladung! Leider kann ich am Samstag nicht kommen, weil meine Schwester uns besucht. Wollen wir nächste Woche zusammen einen Kaffee trinken? Ich wünsche dir eine schöne Feier!\nViele Grüße\nOmar', reply: 'Schade! Ja, Kaffee nächste Woche ist eine gute Idee. Hast du am Dienstag Zeit?', checks: ['Ich bedanke mich.', 'Ich sage ab und nenne einen Grund.', 'Ich mache einen Vorschlag.', 'Nach „weil“ steht das Verb am Ende.'], lesson: 'schule' },
    {"title":"In der Kita: Heute holt jemand anderes ab","image":"sprechen/kita","task":"Du musst heute länger arbeiten und kannst dein Kind nicht pünktlich aus der Kita abholen. Deine Schwester holt es ab. Ruf in der Kita an und sag der Erzieherin Bescheid.","prompts":["Wer bist du, und wie heißt dein Kind?","Warum kannst du heute nicht kommen?","Wer holt das Kind ab, und wann?","Was muss die Person mitbringen?"],"starters":["Guten Tag, hier ist … , die Mutter / der Vater von …","Ich muss heute leider länger arbeiten.","Heute holt meine Schwester … ab. Sie kommt um …","Muss sie etwas mitbringen?"],"model":"Guten Tag, hier ist Samira Haddad, die Mutter von Yusuf aus der Bärengruppe. Ich muss heute leider bis 17 Uhr arbeiten und kann Yusuf nicht abholen. Meine Schwester Leila holt ihn ab. Sie kommt so gegen 16 Uhr. Muss sie etwas mitbringen?","reply":"Danke für Ihren Anruf. Ihre Schwester muss bitte ihren Ausweis zeigen. Und wir brauchen von Ihnen eine kurze schriftliche Erlaubnis. Können Sie die heute noch per E-Mail schicken?","checks":["Ich sage meinen Namen und den Namen von meinem Kind.","Ich erkläre, warum ich nicht kommen kann.","Ich sage, wer das Kind abholt und wann.","Ich frage nach, was nötig ist."],"lesson":"schule"},
    {"title":"Schicht tauschen: Nachricht an einen Kollegen","image":"sprechen/buero","task":"Du hast am Samstag Frühschicht. Aber am Samstag hat deine Tochter Geburtstag, und ihr feiert mit der Familie. Schreib deinem Kollegen Marek eine Nachricht: Kann er mit dir tauschen? Du kannst dafür eine andere Schicht übernehmen.","prompts":["Warum schreibst du?","Warum kannst du am Samstag nicht arbeiten?","Was bietest du Marek an?","Bis wann brauchst du eine Antwort?"],"starters":["Hallo Marek,","ich habe eine Bitte: …","Am Samstag habe ich Frühschicht, aber …","Dafür kann ich gern … übernehmen.","Kannst du mir bis … Bescheid sagen?"],"model":"Hallo Marek,\nich habe eine Bitte: Am Samstag habe ich Frühschicht, aber an dem Tag hat meine Tochter Geburtstag, und wir feiern mit der ganzen Familie. Kannst du vielleicht mit mir tauschen? Dafür übernehme ich gern deine Spätschicht am Dienstag. Ich muss es bis Donnerstag dem Chef sagen. Kannst du mir bis Mittwoch Bescheid sagen?\nDanke dir!\nViele Grüße\nOlena","reply":"Hallo Olena, das passt! Samstag früh ist für mich okay, dann nehme ich gern deine Hilfe am Dienstag. Sagst du es dem Chef?","checks":["Ich schreibe eine passende Anrede und einen Gruß.","Ich erkläre meinen Grund.","Ich mache ein Angebot für einen Tausch.","Ich sage, bis wann ich eine Antwort brauche."],"lesson":"arbeit"}
  ],
  B1: [
    { title: 'Zu laut im Haus', image: 'sprechen/umzug', task: 'Deine Nachbarn sind seit Wochen nachts sehr laut. Ein Gespräch hat nicht geholfen. Schreib an die Hausverwaltung.', prompts: ['Was ist das Problem und seit wann?', 'Was hast du schon versucht?', 'Was soll die Hausverwaltung tun?'], starters: ['Ich wende mich an Sie, weil …', 'Ich habe bereits …', 'Deshalb bitte ich Sie, …', 'Ich würde mich über eine schnelle Antwort freuen.'], model: 'Sehr geehrte Damen und Herren,\nich wende mich an Sie, weil es in unserem Haus seit etwa drei Wochen nachts sehr laut ist. Die Mieter in der Wohnung über mir hören bis 2 Uhr laute Musik. Ich habe bereits mit ihnen gesprochen, aber leider hat sich nichts geändert. Da ich früh aufstehen muss, schlafe ich zu wenig. Deshalb bitte ich Sie, die Mieter an die Hausordnung zu erinnern. Ich würde mich über eine schnelle Antwort freuen.\nMit freundlichen Grüßen\nMila Petrova', reply: 'Vielen Dank für Ihre Nachricht. Können Sie uns genau mitteilen, an welchen Tagen es laut war?', checks: ['Ich beschreibe das Problem genau.', 'Ich erkläre, was ich schon versucht habe.', 'Ich formuliere eine klare Bitte.', 'Ich bleibe sachlich und höflich.'], lesson: 'reklamation' },
    { title: 'Informationen erfragen', image: 'alltag', task: 'Du interessierst dich für einen Computerkurs an der Volkshochschule. Schreib eine E-Mail und frag nach Terminen, Kosten und Voraussetzungen.', prompts: ['Warum schreibst du?', 'Was möchtest du genau wissen?', 'Wie kann man dich erreichen?'], starters: ['Ich habe gelesen, dass …', 'Ich hätte gern Informationen zu …', 'Könnten Sie mir bitte mitteilen, …?', 'Vielen Dank im Voraus.'], model: 'Sehr geehrte Damen und Herren,\nich habe auf Ihrer Internetseite gelesen, dass Sie im Herbst einen Computerkurs für Anfänger anbieten. Ich hätte gern mehr Informationen dazu. Könnten Sie mir bitte mitteilen, an welchen Tagen der Kurs stattfindet und wie viel er kostet? Außerdem möchte ich wissen, ob ich einen eigenen Laptop brauche. Sie erreichen mich am besten per E-Mail.\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nYusuf Demir', reply: 'Der Kurs findet dienstags von 18 bis 20 Uhr statt. Leider ist er schon voll. Möchten Sie auf die Warteliste?', checks: ['Ich nenne den Grund meiner E-Mail.', 'Ich stelle mindestens drei konkrete Fragen.', 'Ich benutze indirekte Fragen (ob, wie viel, wann).', 'Anrede und Gruß sind formell.'], lesson: 'arbeit' },
    {"title":"Bei der Berufsberatung: Einen Praktikumsplatz finden","image":"sprechen/amt","task":"Du möchtest in Deutschland als Elektroniker oder Elektronikerin arbeiten und suchst zuerst ein Praktikum. Du hast einen Termin bei der Berufsberatung der Agentur für Arbeit. Erkläre deine Situation und stelle Fragen.","prompts":["Was hast du in deinem Heimatland gelernt oder gearbeitet?","Warum möchtest du zuerst ein Praktikum machen?","Wann und wie lange hast du Zeit?","Welche Hilfe brauchst du (Bewerbung, Kontakte, Anerkennung)?"],"starters":["In meinem Heimatland habe ich … als … gearbeitet.","Ich möchte zuerst ein Praktikum machen, weil …","Ich habe ab … Zeit, weil mein Deutschkurs …","Könnten Sie mir helfen, …?","Wissen Sie, ob …?"],"model":"Guten Tag, ich heiße Ahmad Karimi. In Afghanistan habe ich sechs Jahre als Elektriker gearbeitet, vor allem in Wohnhäusern. Ich möchte zuerst ein Praktikum machen, weil ich die deutschen Normen und die Fachwörter noch nicht gut kenne. Mein Deutschkurs endet im Dezember, also habe ich ab Januar Zeit, am liebsten für drei Monate. Könnten Sie mir helfen, passende Firmen zu finden? Und wissen Sie, ob ich meinen Abschluss anerkennen lassen kann?","reply":"Das klingt gut. Für die Anerkennung gibt es eine Beratungsstelle, dort bekommen Sie einen Termin. Haben Sie schon einen Lebenslauf auf Deutsch? Den brauchen wir für die Firmen.","checks":["Ich erkläre meine Ausbildung und Erfahrung.","Ich begründe meinen Wunsch mit „weil“.","Ich sage, ab wann ich Zeit habe.","Ich stelle mindestens zwei höfliche Fragen."],"lesson":"arbeit"},
    {"title":"E-Mail an die Volkshochschule: Den Kurs wechseln","image":"sprechen/deutschkurs","task":"Du besuchst einen B1-Abendkurs an der Volkshochschule. Ab nächstem Monat arbeitest du in der Spätschicht und kannst abends nicht mehr kommen. Schreib eine E-Mail an die Kursverwaltung: Du möchtest in einen Vormittagskurs wechseln.","prompts":["Welchen Kurs besuchst du jetzt?","Warum kannst du nicht mehr kommen?","Was möchtest du stattdessen?","Was fragst du noch (Prüfung, Kosten, Bescheinigung)?"],"starters":["Sehr geehrte Damen und Herren,","ich besuche zurzeit den Kurs …","Leider kann ich ab … nicht mehr …, weil …","Deshalb möchte ich Sie bitten, …","Außerdem möchte ich wissen, ob …","Mit freundlichen Grüßen"],"model":"Sehr geehrte Damen und Herren,\nich besuche zurzeit den B1-Abendkurs bei Frau Becker (montags und mittwochs, 18 bis 21 Uhr). Ab dem 1. Dezember arbeite ich leider in der Spätschicht und kann deshalb abends nicht mehr kommen. Deshalb möchte ich Sie bitten, mich in einen Vormittagskurs auf dem gleichen Niveau zu wechseln. Außerdem möchte ich wissen, ob ich am Ende trotzdem die DTZ-Prüfung machen kann und ob für den Wechsel Kosten entstehen.\nÜber eine kurze Antwort freue ich mich.\nMit freundlichen Grüßen\nTetiana Moroz","reply":"Sehr geehrte Frau Moroz, im Vormittagskurs von Herrn Arslan ist ab dem 2. Dezember ein Platz frei. Der Wechsel ist kostenlos, und die Prüfung ist wie geplant im Februar.","checks":["Ich schreibe eine formelle Anrede und einen passenden Gruß.","Ich nenne meinen jetzigen Kurs genau.","Ich begründe meine Bitte.","Ich stelle mindestens eine Frage mit „ob“."],"lesson":"termine"}
  ],
  B2: [
    { title: 'Eine Weiterbildung beantragen', image: 'beruf', task: 'Du möchtest an einer zweitägigen Weiterbildung teilnehmen. Schreib deiner Vorgesetzten. Begründe den Nutzen für das Team und kläre die Vertretung.', prompts: ['Welche Weiterbildung, wann und wo?', 'Welchen Nutzen hat sie für das Team?', 'Wer übernimmt deine Aufgaben?'], starters: ['Ich möchte Sie bitten, …', 'Die Weiterbildung wäre für unser Team hilfreich, da …', 'Meine Aufgaben würde in dieser Zeit … übernehmen.', 'Für Rückfragen stehe ich gern zur Verfügung.'], model: 'Sehr geehrte Frau Krüger,\nich möchte Sie bitten, mir die Teilnahme an der Weiterbildung „Professionell telefonieren mit Kunden“ am 14. und 15. November zu genehmigen. Die Schulung findet bei der IHK in Hagen statt und kostet 280 Euro.\nDie Weiterbildung wäre für unser Team hilfreich, da wir zunehmend Anfragen per Telefon bekommen und ich die Inhalte anschließend an die Kolleginnen und Kollegen weitergeben könnte. Meine Aufgaben würde in dieser Zeit Herr Aydın übernehmen; ich habe das bereits mit ihm abgesprochen.\nFür Rückfragen stehe ich Ihnen gern zur Verfügung.\nMit freundlichen Grüßen\nMila Petrova', reply: 'Die Weiterbildung klingt sinnvoll. Das Budget für dieses Jahr ist aber fast aufgebraucht. Gibt es eine günstigere Alternative?', checks: ['Ich nenne alle wichtigen Angaben (Titel, Datum, Ort, Kosten).', 'Ich begründe den Nutzen für das Team.', 'Ich kläre die Vertretung.', 'Mein Ton ist höflich und sachlich.', 'Ich verwende Konjunktiv II für Höflichkeit.'], lesson: 'bewerbung-b2' },
    { title: 'Forumsbeitrag: Homeoffice für alle?', image: 'beruf', task: 'Im Mitarbeiterforum wird diskutiert: Soll es für alle Abteilungen zwei Tage Homeoffice pro Woche geben? Schreib einen Beitrag mit deiner Meinung, Argumenten und einem Beispiel.', speak: 'Im Betrieb wird diskutiert: Soll es für alle Abteilungen zwei Tage Homeoffice pro Woche geben? Sag in der Teambesprechung deine Meinung. Nenne Argumente und ein Beispiel.', prompts: ['Was ist deine Position?', 'Welche zwei Argumente hast du?', 'Welches Gegenargument nimmst du auf?'], starters: ['Meiner Ansicht nach …', 'Ein wichtiges Argument dafür ist, dass …', 'Man könnte zwar einwenden, dass …, allerdings …', 'Abschließend möchte ich vorschlagen, …'], model: 'Liebe Kolleginnen und Kollegen,\nmeiner Ansicht nach ist Homeoffice eine gute Möglichkeit – allerdings nicht für alle Abteilungen in gleichem Umfang. Ein wichtiges Argument dafür ist, dass viele von uns lange Fahrtwege haben. Wer zu Hause arbeitet, spart Zeit und kann sich oft besser konzentrieren. In unserer Buchhaltung hat das in der Testphase gut funktioniert.\nMan könnte zwar einwenden, dass die Zusammenarbeit leidet, allerdings lässt sich das mit festen Teamtagen lösen. In der Produktion oder im Lager ist Homeoffice dagegen kaum möglich. Abschließend möchte ich vorschlagen, dass jede Abteilung selbst eine passende Regelung entwickelt.\nViele Grüße\nMila', reply: 'Ich finde, dann entsteht eine Ungerechtigkeit zwischen den Abteilungen. Wie sollen wir damit umgehen?', checks: ['Meine Position ist klar.', 'Ich nenne mindestens zwei Argumente.', 'Ich gehe auf ein Gegenargument ein.', 'Ich gebe ein Beispiel.', 'Ich verbinde meine Sätze mit Konnektoren.'], lesson: 'forum-b2' },
    /* B2 exam speaking tasks (telc B2 Mündlich, DTB B2 Sprechen) in exam format, own content */
    {"title": "telc B2 · Teil 1: Eine wichtige Entscheidung", "image": "beruf", "task": "telc Deutsch B2, Mündlich Teil 1 – Über Erfahrungen sprechen. Thema: „Eine wichtige Entscheidung in meinem Leben“. Halte eine kurze Präsentation und erzähle von deinen Erfahrungen. In der Prüfung bereitest du dein Thema zu Hause vor; danach stellt dir deine Partnerin oder dein Partner Fragen. Zeit: höchstens 1½ Minuten.", "prompts": ["Welche Entscheidung war es, und in welcher Situation hast du sie getroffen?", "Wie bist du zu der Entscheidung gekommen – wer oder was hat dir geholfen?", "Was hat sich dadurch verändert, positiv und negativ?", "Was würdest du heute anders machen?"], "starters": ["Ich möchte heute über … sprechen.", "Damals stand ich vor der Frage, ob …", "Den Ausschlag gegeben hat schließlich, dass …", "Rückblickend muss ich sagen, dass …", "Wenn ich noch einmal entscheiden müsste, würde ich …"], "model": "Ich möchte heute über eine Entscheidung sprechen, die mein Leben ziemlich verändert hat: meinen Berufswechsel. Ich habe acht Jahre als Buchhalterin gearbeitet, aber irgendwann hat mir die Arbeit keinen Spaß mehr gemacht. Ich saß den ganzen Tag allein vor Zahlen. Damals stand ich vor der Frage, ob ich eine sichere Stelle aufgeben soll, um eine Ausbildung zur Pflegefachfrau zu machen. Meine Familie war am Anfang skeptisch, vor allem wegen des Geldes. Den Ausschlag gegeben hat schließlich ein Praktikum in einem Pflegeheim. Da habe ich gemerkt, wie gut mir der Kontakt mit Menschen tut. Natürlich war die Ausbildung anstrengend: Schichtdienst, Prüfungen und weniger Einkommen. Rückblickend muss ich aber sagen, dass es die richtige Entscheidung war. Ich gehe heute viel lieber zur Arbeit. Wenn ich noch einmal entscheiden müsste, würde ich mich früher beraten lassen und nicht so lange zögern.", "reply": "Hattest du nie Angst, dass du den Wechsel bereust? Und was sagt deine Familie heute dazu?", "checks": ["Ich nenne das Thema und gliedere meine Präsentation.", "Ich erzähle von eigenen Erfahrungen mit Beispielen.", "Ich vergleiche oder bewerte und ziehe ein Fazit.", "Ich spreche frei und höchstens 1½ Minuten."]},
    {"title": "telc B2 · Teil 1: Lernen mit Handy und Internet", "image": "sprechen/medien", "task": "telc Deutsch B2, Mündlich Teil 1 – Über Erfahrungen sprechen. Thema: „Lernen mit dem Handy und im Internet“. Halte eine kurze Präsentation und erzähle von deinen Erfahrungen. In der Prüfung bereitest du dein Thema zu Hause vor; danach stellt dir deine Partnerin oder dein Partner Fragen. Zeit: höchstens 1½ Minuten.", "prompts": ["Wie und wofür nutzt du Apps, Videos oder Online-Kurse zum Lernen?", "Welche Erfahrungen hast du damit gemacht – gute und schlechte?", "Wie hast du früher gelernt, zum Beispiel in der Schule in deinem Herkunftsland?", "Was würdest du anderen empfehlen?"], "starters": ["In meiner Präsentation geht es um …", "Ich persönlich nutze vor allem …", "Eine gute Erfahrung war, als …", "Im Vergleich zu früher …", "Ein Nachteil ist allerdings, dass …", "Deshalb würde ich empfehlen, …"], "model": "In meiner Präsentation geht es um das Lernen mit dem Handy und im Internet. Ich persönlich nutze vor allem eine Vokabel-App und Videos auf YouTube. Die App benutze ich jeden Morgen in der Straßenbahn, ungefähr zehn Minuten. Eine gute Erfahrung war, als ich mich auf ein Vorstellungsgespräch vorbereitet habe: Ich habe mir Beispielgespräche angesehen und die Sätze laut nachgesprochen. Das hat mir viel Sicherheit gegeben. Im Vergleich zu früher ist das ein großer Unterschied. In meiner Schulzeit in Syrien haben wir fast nur mit dem Lehrbuch gearbeitet und vieles auswendig gelernt. Ein Nachteil ist allerdings, dass man im Internet schnell abgelenkt wird. Man will nur ein Video sehen, und plötzlich ist eine Stunde vorbei. Außerdem fehlt manchmal das Gespräch mit echten Menschen. Deshalb würde ich empfehlen, Apps als Ergänzung zu nutzen, aber regelmäßig auch mit anderen zu sprechen, zum Beispiel in einem Kurs oder in einem Sprachcafé.", "reply": "Wie schaffst du es, dich beim Lernen am Handy nicht ablenken zu lassen?", "checks": ["Ich nenne das Thema und gliedere meine Präsentation.", "Ich erzähle von eigenen Erfahrungen mit Beispielen.", "Ich vergleiche oder bewerte und ziehe ein Fazit.", "Ich spreche frei und höchstens 1½ Minuten."]},
    {"title": "telc B2 · Teil 1: Ehrenamtlich helfen", "image": "alltag", "task": "telc Deutsch B2, Mündlich Teil 1 – Über Erfahrungen sprechen. Thema: „Ehrenamtliches Engagement“. Halte eine kurze Präsentation und erzähle von deinen Erfahrungen. In der Prüfung bereitest du dein Thema zu Hause vor; danach stellt dir deine Partnerin oder dein Partner Fragen. Zeit: höchstens 1½ Minuten.", "prompts": ["Wo und wie engagierst du dich – oder wen kennst du, der sich engagiert?", "Warum hast du damit angefangen?", "Wie ist das in deinem Herkunftsland organisiert?", "Welche Schwierigkeiten gibt es, und was ist dein Fazit?"], "starters": ["Ich möchte über meine Erfahrungen mit … sprechen.", "Zu Beginn wollte ich eigentlich nur …", "Inzwischen …", "In meinem Herkunftsland ist das eher so, dass …", "Es gibt natürlich auch Schwierigkeiten: …", "Trotzdem finde ich, dass …"], "model": "Ich möchte über meine Erfahrungen mit ehrenamtlicher Arbeit sprechen. Seit zwei Jahren helfe ich einmal pro Woche bei der Tafel in unserem Stadtteil. Dort sortieren wir Lebensmittel und geben sie an Menschen mit wenig Geld weiter. Zu Beginn wollte ich eigentlich nur mein Deutsch verbessern, weil ich zu Hause wenig Kontakt mit Deutschen hatte. Inzwischen ist es viel mehr geworden: Ich habe nette Leute kennengelernt und fühle mich in meinem Viertel mehr zu Hause. In meinem Herkunftsland hilft man sich eher in der Familie oder in der Nachbarschaft, aber nicht so organisiert wie hier in Vereinen. Es gibt natürlich auch Schwierigkeiten. Neben Arbeit und Familie ist es nicht immer leicht, die Zeit zu finden. Und manchmal sind die Geschichten der Menschen ziemlich belastend. Trotzdem finde ich, dass ehrenamtliches Engagement für beide Seiten ein Gewinn ist. Ich kann es allen empfehlen, die neu in einer Stadt sind.", "reply": "Wie hast du die Stelle bei der Tafel gefunden? Braucht man dafür besondere Voraussetzungen?", "checks": ["Ich nenne das Thema und gliedere meine Präsentation.", "Ich erzähle von eigenen Erfahrungen mit Beispielen.", "Ich vergleiche oder bewerte und ziehe ein Fazit.", "Ich spreche frei und höchstens 1½ Minuten."]},
    {"title": "telc B2 · Teil 1: Sport und Bewegung im Alltag", "image": "sprechen/fitness", "task": "telc Deutsch B2, Mündlich Teil 1 – Über Erfahrungen sprechen. Thema: „Sport und Bewegung im Alltag“. Halte eine kurze Präsentation und erzähle von deinen Erfahrungen. In der Prüfung bereitest du dein Thema zu Hause vor; danach stellt dir deine Partnerin oder dein Partner Fragen. Zeit: höchstens 1½ Minuten.", "prompts": ["Welche Rolle spielen Sport und Bewegung in deinem Leben?", "Gab es einen Auslöser, etwas zu ändern?", "Welche Unterschiede siehst du zwischen Deutschland und deinem Herkunftsland?", "Was ist dein persönliches Fazit?"], "starters": ["Mein Thema ist …", "Ehrlich gesagt war ich lange …", "Seitdem …", "Am Anfang war das …, aber nach einigen Wochen …", "In meiner Heimat … Hier in Deutschland …", "Mein Fazit: …"], "model": "Mein Thema ist Sport und Bewegung im Alltag. Ehrlich gesagt war ich lange ziemlich unsportlich. Ich habe im Büro gearbeitet, bin mit dem Auto gefahren und hatte abends keine Energie mehr. Vor drei Jahren hatte ich dann starke Rückenschmerzen, und mein Arzt hat mir dringend geraten, mich mehr zu bewegen. Seitdem fahre ich, wenn das Wetter es zulässt, mit dem Fahrrad zur Arbeit. Das sind zwölf Kilometer pro Strecke. Außerdem gehe ich einmal pro Woche mit Kolleginnen schwimmen. Am Anfang war das hart, aber nach einigen Wochen habe ich gemerkt, dass ich besser schlafe und weniger gestresst bin. In meiner Heimat machen viele Leute Sport eher im Verein oder im Fitnessstudio. Hier in Deutschland gefällt mir, dass Bewegung oft einfach zum Alltag gehört, zum Beispiel das Wandern am Wochenende. Mein Fazit: Man muss kein Leistungssportler sein. Wichtig ist, dass man etwas findet, das Spaß macht und regelmäßig möglich ist.", "reply": "Und was machst du im Winter, wenn es draußen kalt und dunkel ist?", "checks": ["Ich nenne das Thema und gliedere meine Präsentation.", "Ich erzähle von eigenen Erfahrungen mit Beispielen.", "Ich vergleiche oder bewerte und ziehe ein Fazit.", "Ich spreche frei und höchstens 1½ Minuten."]},
    {"title": "telc B2 · Teil 2: Handyverbot an Schulen?", "image": "sprechen/elternabend", "task": "telc Deutsch B2, Mündlich Teil 2 – Diskussion. Ausgangsposition (kurzer Zeitungsbericht): Eine Stadt plant, private Smartphones an allen Schulen während des ganzen Schultags zu verbieten – auch in den Pausen. Die Schulleitungen erhoffen sich mehr Konzentration und weniger Streit in Klassenchats. Viele Eltern kritisieren, dass ihre Kinder dann nicht erreichbar sind und den Umgang mit Medien nicht üben. Gib die Position zuerst kurz wieder (höchstens 1 Minute). Diskutiere danach: Sag deine Meinung, begründe sie, geh auf Gegenargumente ein und mach einen Vorschlag. Zeit: zu zweit ca. 5 Minuten – allein übst du ca. 2 Minuten.", "prompts": ["Worum geht es im Bericht? Fasse beide Positionen kurz zusammen.", "Was ist deine Meinung? Nenne zwei Gründe.", "Welche Erfahrungen gibt es dazu (eigene Kinder, eigene Schulzeit, Herkunftsland)?", "Welchen Kompromiss schlägst du vor?"], "starters": ["In dem Artikel geht es darum, dass …", "Befürworter meinen, … Kritiker halten dagegen, dass …", "Ich persönlich bin der Meinung, dass …", "Da muss ich widersprechen: …", "Ein Kompromiss könnte sein, dass …"], "model": "In dem Artikel geht es darum, dass eine Stadt private Handys an Schulen den ganzen Tag verbieten möchte. Die Schulleitungen hoffen auf mehr Konzentration und weniger Ärger in Klassenchats. Kritiker, vor allem Eltern, sagen dagegen, dass die Kinder dann nicht erreichbar sind und den Umgang mit Medien nicht lernen. Ich persönlich bin der Meinung, dass ein Verbot im Unterricht sinnvoll ist. Ich sehe bei meinem Sohn, wie schnell man sich ablenken lässt, wenn das Handy auf dem Tisch liegt. Ein komplettes Verbot auch in den Pausen finde ich aber übertrieben. Gerade ältere Schüler müssen lernen, selbst verantwortungsvoll mit dem Smartphone umzugehen, und das klappt nicht, wenn man es einfach wegschließt. Außerdem gibt es Notfälle, in denen Eltern ihr Kind erreichen wollen. Ein Kompromiss könnte sein, dass die Handys im Unterricht ausgeschaltet in der Tasche bleiben, in der Mittagspause aber erlaubt sind. Und im Unterricht sollte man den Umgang mit Medien als eigenes Thema behandeln.", "reply": "Aber in den Pausen sollen die Kinder doch miteinander reden und sich bewegen, nicht auf den Bildschirm schauen. Findest du nicht?", "checks": ["Ich gebe beide Positionen kurz und neutral wieder.", "Ich sage klar meine Meinung und begründe sie.", "Ich gehe auf ein Gegenargument ein.", "Ich mache einen konkreten Vorschlag."]},
    {"title": "telc B2 · Teil 2: Vier-Tage-Woche für alle?", "image": "beruf", "task": "telc Deutsch B2, Mündlich Teil 2 – Diskussion. Ausgangsposition (kurzer Zeitungsbericht): Ein Unternehmen hat ein Jahr lang die Vier-Tage-Woche bei vollem Lohn getestet. Die Firma berichtet von weniger Krankmeldungen und zufriedeneren Beschäftigten. Ein Wirtschaftsverband warnt dagegen: In Pflege, Handwerk und Handel sei das Modell kaum umsetzbar, und der Mangel an Fachkräften werde noch größer. Gib die Position zuerst kurz wieder (höchstens 1 Minute). Diskutiere danach: Sag deine Meinung, begründe sie, geh auf Gegenargumente ein und mach einen Vorschlag. Zeit: zu zweit ca. 5 Minuten – allein übst du ca. 2 Minuten.", "prompts": ["Was hat das Unternehmen getestet, und was sagt der Verband?", "Was spricht für die Vier-Tage-Woche, was dagegen?", "Wie wäre das in deinem Beruf oder in deinem Herkunftsland?", "Welche Lösung schlägst du vor?"], "starters": ["Der Bericht beschreibt …", "Ich finde die Idee grundsätzlich …, weil …", "Allerdings muss ich zugeben, dass …", "Deshalb bin ich gegen / für …", "Mein Vorschlag wäre, dass …"], "model": "Der Bericht beschreibt ein Unternehmen, das ein Jahr lang die Vier-Tage-Woche bei gleichem Gehalt ausprobiert hat. Die Firma berichtet von weniger Krankmeldungen und zufriedeneren Beschäftigten. Ein Wirtschaftsverband sieht das kritisch: In Branchen wie Pflege, Handwerk oder Handel sei das kaum möglich, und es würden noch mehr Fachkräfte fehlen. Ich finde die Idee grundsätzlich gut. Wer einen Tag mehr frei hat, kann sich besser erholen und hat mehr Zeit für die Familie. Ich glaube auch, dass man in vier Tagen oft genauso viel schafft, weil man konzentrierter arbeitet und weniger unnötige Besprechungen hat. Allerdings muss ich zugeben, dass der Verband in einem Punkt recht hat. Ein Krankenhaus kann nicht einfach freitags schließen. Deshalb bin ich gegen eine Pflicht für alle. Mein Vorschlag wäre, dass Betriebe das Modell freiwillig testen können und dabei Beratung bekommen. In der Pflege könnte man stattdessen über kürzere Schichten oder mehr Personal nachdenken.", "reply": "Ich bin skeptisch. Wenn alle weniger arbeiten, wird doch alles teurer, oder?", "checks": ["Ich gebe beide Positionen kurz und neutral wieder.", "Ich sage klar meine Meinung und begründe sie.", "Ich gehe auf ein Gegenargument ein.", "Ich mache einen konkreten Vorschlag."]},
    {"title": "telc B2 · Teil 2: Autofreie Innenstadt?", "image": "sprechen/bus", "task": "telc Deutsch B2, Mündlich Teil 2 – Diskussion. Ausgangsposition (kurzer Zeitungsbericht): Der Stadtrat einer Großstadt will die Innenstadt ab nächstem Jahr für private Autos sperren. Busse, Lieferverkehr und Fahrzeuge von Menschen mit Behinderung bleiben erlaubt. Umweltgruppen begrüßen den Plan. Viele Geschäftsleute befürchten weniger Kundschaft, Pendlerinnen und Pendler aus dem Umland längere Wege. Gib die Position zuerst kurz wieder (höchstens 1 Minute). Diskutiere danach: Sag deine Meinung, begründe sie, geh auf Gegenargumente ein und mach einen Vorschlag. Zeit: zu zweit ca. 5 Minuten – allein übst du ca. 2 Minuten.", "prompts": ["Was plant die Stadt, und wer ist dafür oder dagegen?", "Welche Vorteile hätte eine autofreie Innenstadt?", "Welche Sorgen kannst du verstehen?", "Wie könnte man das Projekt sinnvoll umsetzen?"], "starters": ["Im Text geht es um …", "Meiner Meinung nach …", "Ich habe selbst erlebt, dass …", "Die Sorgen der … kann ich aber verstehen.", "Alles hängt davon ab, ob …", "Ich würde vorschlagen, …"], "model": "Im Text geht es um den Plan einer Großstadt, die Innenstadt für private Autos zu sperren. Busse, Lieferwagen und Fahrzeuge von Menschen mit Behinderung dürften weiter fahren. Umweltgruppen finden das gut, Geschäftsleute haben dagegen Angst, Kundschaft zu verlieren, und Pendler befürchten längere Wege. Meiner Meinung nach ist eine autofreie Innenstadt ein guter Schritt. Die Luft wird besser, es ist leiser, und es gibt mehr Platz für Fußgänger, Radfahrer und Cafés. Ich war letztes Jahr in Kopenhagen und habe dort gesehen, wie lebendig eine Stadt mit wenigen Autos sein kann. Die Sorgen der Händler kann ich aber verstehen. Wenn Kunden nicht mehr bequem hinkommen, fahren sie vielleicht ins Einkaufszentrum am Stadtrand. Deshalb hängt alles davon ab, ob Busse und Bahnen gut genug sind. Ich würde vorschlagen, das Projekt schrittweise einzuführen: zuerst nur am Wochenende, dazu große Parkplätze am Stadtrand mit günstigen Bussen ins Zentrum. Nach einem Jahr sollte man dann prüfen, wie es den Geschäften geht.", "reply": "Und was ist mit älteren Menschen, die nicht mehr gut laufen können? Für sie ist das Auto oft die einzige Möglichkeit.", "checks": ["Ich gebe beide Positionen kurz und neutral wieder.", "Ich sage klar meine Meinung und begründe sie.", "Ich gehe auf ein Gegenargument ein.", "Ich mache einen konkreten Vorschlag."]},
    {"title": "telc B2 · Teil 3: Abschied für die Kursleiterin", "image": "sprechen/deutschkurs", "task": "telc Deutsch B2, Mündlich Teil 3 – Gemeinsam etwas planen. Situation: Eure Kursleiterin geht nach dem Kurs in Rente. Ihr möchtet eine kleine Abschiedsfeier im Kurs organisieren. Plant gemeinsam; die Punkte unten helfen. Allein üben: Mach zu jedem Punkt einen eigenen Vorschlag mit Begründung und reagiere danach auf die Rückfrage. Zeit: zu zweit ca. 5 Minuten – allein ca. 2–3 Minuten.", "prompts": ["Wann und wo soll die Feier stattfinden?", "Essen und Getränke: Wer bringt was mit?", "Welches Geschenk? Wie sammelt ihr das Geld?", "Programm: Rede, Fotos, Musik …?", "Wer übernimmt welche Aufgabe?"], "starters": ["Ich würde vorschlagen, dass wir …", "Das hätte den Vorteil, dass …", "Was hältst du davon, wenn …?", "Das ist eine gute Idee, aber …", "Dann machen wir es so: …", "Ich kümmere mich um …, und du …"], "model": "Ich würde vorschlagen, dass wir die Feier am letzten Kurstag direkt im Kursraum machen, und zwar in der zweiten Hälfte des Unterrichts. Das hätte den Vorteil, dass alle da sind und wir nichts mieten müssen. Beim Essen finde ich ein Buffet am besten: Alle bringen etwas aus ihrem Herkunftsland mit. So wird es bunt, und es kostet nicht viel. Getränke könnten wir zusammen im Supermarkt kaufen. Als Geschenk könnten wir einen Gutschein für ein Wellness-Wochenende schenken, denn sie hat ja bald viel Zeit zum Entspannen. Dafür sammeln wir zehn Euro pro Person. Außerdem fände ich ein Fotobuch schön, in das jeder ein paar persönliche Zeilen schreibt. Was hältst du davon, wenn du die Rede hältst? Du sprichst sehr gut frei. Ich kümmere mich um das Geld und das Fotobuch. Dann müssen wir nur noch klären, wer Teller und Becher mitbringt.", "reply": "Ein Buffet finde ich schön. Aber eine Rede halte ich nicht gern. Können wir nicht lieber gemeinsam ein kurzes Video machen?", "checks": ["Ich mache zu jedem Punkt einen Vorschlag.", "Ich begründe meine Vorschläge.", "Ich reagiere auf einen anderen Vorschlag (zustimmen, ablehnen, Kompromiss).", "Am Ende ist klar, wer was macht."]},
    {"title": "telc B2 · Teil 3: Ein Hoffest planen", "image": "sprechen/park", "task": "telc Deutsch B2, Mündlich Teil 3 – Gemeinsam etwas planen. Situation: In eurem Wohnhaus kennen sich viele Nachbarinnen und Nachbarn kaum. Ihr möchtet im Sommer ein Hoffest organisieren, damit sich alle besser kennenlernen. Plant gemeinsam; die Punkte unten helfen. Allein üben: Mach zu jedem Punkt einen eigenen Vorschlag mit Begründung und reagiere danach auf die Rückfrage. Zeit: zu zweit ca. 5 Minuten – allein ca. 2–3 Minuten.", "prompts": ["Termin und Uhrzeit", "Wie informiert ihr die Nachbarn?", "Essen, Getränke, Grill", "Programm für Kinder und Erwachsene", "Was macht ihr bei schlechtem Wetter? Wer räumt auf?"], "starters": ["Ich würde vorschlagen, dass …", "Dann …, und außerdem …", "Um … zu erreichen, könnten wir …", "Ich glaube, dann …", "Was meinst du?", "Wir sollten vorher genau festlegen, wer …"], "model": "Ich würde vorschlagen, dass wir das Fest an einem Samstagnachmittag im Juli machen, so ab 15 Uhr. Dann arbeiten die meisten nicht, und es ist lange hell. Um die Nachbarn zu informieren, könnten wir einen Aushang im Treppenhaus machen und zusätzlich einen Zettel in jeden Briefkasten werfen. So erreichen wir auch die Leute, die nie aufs schwarze Brett schauen. Beim Essen schlage ich vor, dass jede Wohnung einen Salat oder Kuchen mitbringt. Den Grill könnten wir uns von Herrn Becker aus dem Erdgeschoss leihen. Für die Kinder wäre ein kleines Programm wichtig, zum Beispiel Kinderschminken oder ein Ballspiel. Ich glaube, dann kommen auch mehr Eltern. Bei schlechtem Wetter könnten wir im Fahrradkeller feiern, oder wir verschieben das Fest einfach um eine Woche. Was meinst du? Und beim Aufräumen sollten wir vorher genau festlegen, wer hilft, sonst bleibt am Ende alles an uns hängen.", "reply": "Gute Ideen! Aber sollten wir nicht vorher die Hausverwaltung fragen? Grillen im Hof ist vielleicht gar nicht erlaubt.", "checks": ["Ich mache zu jedem Punkt einen Vorschlag.", "Ich begründe meine Vorschläge.", "Ich reagiere auf einen anderen Vorschlag (zustimmen, ablehnen, Kompromiss).", "Am Ende ist klar, wer was macht."]},
    {"title": "DTB B2 · Teil 1A: Weiterbildung im Beruf", "image": "beruf", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 1A – Über ein Thema sprechen. Thema: „Weiterbildung im Beruf – wer sollte dafür sorgen?“ Sprich zusammenhängend über Erfahrungen, Beispiele, Vor- und Nachteile und deine Meinung. In der Prüfung gibt es keine Vorbereitungszeit: Lies das Thema, notiere höchstens drei Stichwörter und fang an. Zeit: ca. 2 Minuten.", "prompts": ["Welche Erfahrungen hast du mit Weiterbildungen gemacht?", "Welche Vorteile haben sie für Beschäftigte und Betriebe?", "Welche Probleme gibt es (Zeit, Kosten, Organisation)?", "Wer sollte die Kosten tragen – und warum?"], "starters": ["Ich spreche über das Thema …", "Aus eigener Erfahrung kann ich sagen, dass …", "Ein großer Vorteil ist …", "Auf der anderen Seite darf man nicht vergessen, dass …", "Zusammenfassend bin ich der Meinung, dass …"], "model": "Ich spreche über das Thema Weiterbildung im Beruf. Aus eigener Erfahrung kann ich sagen, dass Weiterbildungen sehr wichtig sind. Ich arbeite in der Lagerlogistik, und vor zwei Jahren hat mein Betrieb ein neues Computersystem eingeführt. Ohne die Schulung hätte ich mit dem Programm gar nicht arbeiten können. Ein großer Vorteil ist also, dass man mit neuen Entwicklungen Schritt hält und bessere Chancen auf eine andere Stelle hat. Auch der Betrieb profitiert davon, weil die Beschäftigten schneller und mit weniger Fehlern arbeiten. Auf der anderen Seite darf man nicht vergessen, dass Weiterbildungen Zeit und Geld kosten. Wenn ein Kurs am Abend oder am Wochenende stattfindet, ist das für Menschen mit Kindern schwierig. Und nicht jeder kleine Betrieb kann es sich leisten, Leute mehrere Tage freizustellen. Zusammenfassend bin ich der Meinung, dass sich beide Seiten beteiligen sollten: Der Arbeitgeber zahlt den Kurs und gibt Zeit dafür, und die Beschäftigten bringen die Bereitschaft mit, Neues zu lernen.", "reply": "Sie haben die Schulung zum neuen Computersystem erwähnt. Wie lief die genau ab, und was hätte man besser machen können?", "checks": ["Ich nenne das Thema und spreche gegliedert.", "Ich bringe eigene Erfahrungen und Beispiele ein.", "Ich nenne Vor- und Nachteile.", "Ich komme zu einem klaren Fazit.", "Ich spreche ca. 2 Minuten frei."]},
    {"title": "DTB B2 · Teil 1A: Im Team oder allein arbeiten?", "image": "sprechen/kita", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 1A – Über ein Thema sprechen. Thema: „Arbeiten im Team oder allein – was ist besser?“ Sprich zusammenhängend über Erfahrungen, Beispiele, Vor- und Nachteile und deine Meinung. In der Prüfung gibt es keine Vorbereitungszeit: Lies das Thema, notiere höchstens drei Stichwörter und fang an. Zeit: ca. 2 Minuten.", "prompts": ["Wie arbeitest du – eher im Team oder allein?", "Was spricht für Teamarbeit? Nenne ein Beispiel.", "Welche Nachteile oder Probleme gibt es?", "Was ist dein Fazit?"], "starters": ["Mein Thema ist die Frage, ob …", "In meinem Beruf als … arbeite ich …", "Für Teamarbeit spricht, dass …", "Allerdings hat … auch Nachteile.", "Insgesamt denke ich, dass …"], "model": "Mein Thema ist die Frage, ob man lieber im Team oder allein arbeitet. In meinem Beruf als Erzieherin arbeite ich fast immer im Team. Wir sind drei Kolleginnen in einer Gruppe mit zwanzig Kindern, und ohne gute Absprachen würde gar nichts funktionieren. Für Teamarbeit spricht, dass man sich gegenseitig unterstützt. Wenn ich einmal nicht weiterweiß, zum Beispiel vor einem schwierigen Elterngespräch, kann ich meine Kolleginnen um Rat fragen. Außerdem entstehen im Team oft bessere Ideen, weil alle andere Erfahrungen mitbringen. Allerdings hat Teamarbeit auch Nachteile. Besprechungen dauern manchmal sehr lange, und wenn es Konflikte gibt, leidet die Stimmung. Manche Aufgaben, etwa die Dokumentation, erledige ich lieber allein, weil ich mich dann besser konzentrieren kann. Insgesamt denke ich, dass die Mischung entscheidend ist. Ein gutes Team braucht klare Zuständigkeiten, und jeder sollte auch Zeit für Aufgaben haben, die man in Ruhe allein erledigt.", "reply": "Sie haben Konflikte im Team erwähnt. Wie gehen Sie in Ihrem Team damit um?", "checks": ["Ich nenne das Thema und spreche gegliedert.", "Ich bringe eigene Erfahrungen und Beispiele ein.", "Ich nenne Vor- und Nachteile.", "Ich komme zu einem klaren Fazit.", "Ich spreche ca. 2 Minuten frei."]},
    {"title": "DTB B2 · Teil 1A: Digitalisierung am Arbeitsplatz", "image": "sprechen/arzt", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 1A – Über ein Thema sprechen. Thema: „Digitalisierung am Arbeitsplatz – Chance oder Belastung?“ Sprich zusammenhängend über Erfahrungen, Beispiele, Vor- und Nachteile und deine Meinung. In der Prüfung gibt es keine Vorbereitungszeit: Lies das Thema, notiere höchstens drei Stichwörter und fang an. Zeit: ca. 2 Minuten.", "prompts": ["Was hat sich an deinem Arbeitsplatz durch digitale Technik verändert?", "Welche Vorteile siehst du?", "Welche Probleme oder Risiken gibt es?", "Was ist deine Meinung, und was ist dabei wichtig?"], "starters": ["Ich möchte über … sprechen.", "Bei uns in … gibt es inzwischen …", "Ein klarer Vorteil ist, dass …", "Es gibt aber auch Schattenseiten: …", "Nicht zuletzt …", "Meiner Meinung nach …"], "model": "Ich möchte über die Digitalisierung am Arbeitsplatz sprechen. In den letzten Jahren hat sich in fast allen Berufen viel verändert. Bei uns in der Arztpraxis zum Beispiel gibt es inzwischen die elektronische Patientenakte und Online-Terminbuchungen. Früher haben wir den ganzen Vormittag telefoniert, heute buchen viele Patientinnen und Patienten ihre Termine selbst. Ein klarer Vorteil ist, dass man Zeit spart und Informationen schneller findet. Außerdem passieren weniger Fehler, weil man keine Handschriften mehr entziffern muss. Es gibt aber auch Schattenseiten. Wenn die Technik ausfällt, steht die ganze Praxis still. Ältere Menschen kommen mit den Online-Angeboten oft nicht zurecht und fühlen sich ausgeschlossen. Und nicht zuletzt ist der Datenschutz ein wichtiges Thema, gerade bei Gesundheitsdaten. Meiner Meinung nach ist die Digitalisierung nicht aufzuhalten, und das ist auch gut so. Wichtig ist aber, dass alle Beschäftigten gut geschult werden und dass es für Menschen ohne Internet weiterhin einen persönlichen Weg gibt.", "reply": "Wie wurden Sie und Ihre Kolleginnen auf die neue Technik vorbereitet?", "checks": ["Ich nenne das Thema und spreche gegliedert.", "Ich bringe eigene Erfahrungen und Beispiele ein.", "Ich nenne Vor- und Nachteile.", "Ich komme zu einem klaren Fazit.", "Ich spreche ca. 2 Minuten frei."]},
    {"title": "DTB B2 · Teil 1B: Fragen zu flexiblen Arbeitszeiten", "image": "sprechen/buero", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 1B – Fragen beantworten. Du hast in Teil 1A über das Thema „Flexible Arbeitszeiten“ gesprochen. Jetzt stellt dir die prüfende Person Anschlussfragen. Beantworte die drei Fragen unten nacheinander, jeweils ca. 30–40 Sekunden, mit Begründung und Beispiel. Zeit: Teil 1A–1C dauern zusammen ca. 4–5 Minuten pro Person.", "prompts": ["„Welche Arbeitszeitregelung gibt es in Ihrem Betrieb?“", "„Was wäre für Sie persönlich das ideale Arbeitszeitmodell?“", "„Sehen Sie bei flexiblen Arbeitszeiten auch Risiken?“"], "starters": ["Zur ersten Frage: In meinem Betrieb ist es so, dass …", "Für mich persönlich wäre ideal, wenn …", "Das hängt natürlich davon ab, ob …", "Ein Risiko sehe ich darin, dass …", "Um das zu vermeiden, müsste man …"], "model": "Zur ersten Frage: In meinem Betrieb ist es so, dass wir Gleitzeit haben. Wir müssen zwischen 9 und 14 Uhr da sein, den Rest können wir selbst einteilen. Die Stunden tragen wir in ein Zeitkonto ein. Zur zweiten Frage: Für mich persönlich wäre ideal, wenn ich zwei Tage pro Woche im Homeoffice arbeiten könnte. Ich habe einen Arbeitsweg von fast einer Stunde, und diese Zeit würde ich lieber mit meinen Kindern verbringen. Die anderen Tage im Büro sind mir aber wichtig, weil ich den direkten Kontakt mit dem Team brauche. Zur dritten Frage: Ja, ein Risiko sehe ich darin, dass die Grenze zwischen Arbeit und Freizeit verschwimmt. Wenn man flexibel arbeitet, liest man abends schnell noch E-Mails, und dann hat man nie richtig Feierabend. Außerdem ist es schwieriger, gemeinsame Termine zu finden. Um das zu vermeiden, müsste man klare Regeln vereinbaren, zum Beispiel feste Kernzeiten und keine dienstlichen Nachrichten nach 19 Uhr.", "reply": "„Und wie wird bei Ihnen kontrolliert, ob die Stunden stimmen?“", "checks": ["Ich beantworte jede Frage direkt.", "Ich begründe meine Antworten.", "Ich gebe ein konkretes Beispiel.", "Ich spreche zusammenhängend, nicht nur in einem Satz."]},
    {"title": "DTB B2 · Teil 1B: Fragen zur Gesundheit im Betrieb", "image": "beruf", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 1B – Fragen beantworten. Du hast in Teil 1A über das Thema „Gesund bleiben im Beruf“ gesprochen. Jetzt stellt dir die prüfende Person Anschlussfragen. Beantworte die drei Fragen unten nacheinander, jeweils ca. 30–40 Sekunden, mit Begründung und Beispiel. Zeit: Teil 1A–1C dauern zusammen ca. 4–5 Minuten pro Person.", "prompts": ["„Was tut Ihr Arbeitgeber für die Gesundheit der Beschäftigten?“", "„Was machen Sie selbst, um gesund zu bleiben?“", "„Sollten Arbeitgeber verpflichtet werden, mehr anzubieten?“"], "starters": ["Zur ersten Frage: Bei uns gibt es …", "Ich selbst achte vor allem auf …", "Das ist eine schwierige Frage.", "Einerseits …, andererseits …", "Ich würde sagen, …"], "model": "Zur ersten Frage: Mein Arbeitgeber ist ein Paketdienst, und dort wird schon einiges getan. Wir haben höhenverstellbare Arbeitstische, damit wir uns nicht so oft bücken müssen, und einmal im Jahr gibt es eine Schulung zum richtigen Heben. Außerdem zahlt die Firma einen Teil vom Fitnessstudio. Zur zweiten Frage: Ich selbst achte vor allem auf meine Pausen. Ich nehme mir Essen von zu Hause mit, statt am Automaten Süßigkeiten zu kaufen, und nach der Schicht gehe ich oft noch eine halbe Stunde spazieren. Das hilft mir, abzuschalten. Zur dritten Frage: Das ist eine schwierige Frage. Einerseits finde ich, dass Betriebe eine Verantwortung haben, besonders bei körperlich schwerer Arbeit. Andererseits können sich kleine Firmen teure Angebote oft nicht leisten. Ich würde sagen, Grundlegendes wie Arbeitsschutz und vernünftige Pausen muss Pflicht sein. Zusätzliche Angebote wie Kurse oder Zuschüsse sollten freiwillig bleiben, vielleicht mit Unterstützung der Krankenkassen.", "reply": "„Nutzen Ihre Kolleginnen und Kollegen diese Angebote auch?“", "checks": ["Ich beantworte jede Frage direkt.", "Ich begründe meine Antworten.", "Ich gebe ein konkretes Beispiel.", "Ich spreche zusammenhängend, nicht nur in einem Satz."]},
    {"title": "DTB B2 · Teil 1C: Einen Aspekt erläutern", "image": "sprechen/buero", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 1C – Einen Aspekt erläutern. Deine Partnerin hat in Teil 1A über das Thema „Neue Kolleginnen und Kollegen gut einarbeiten“ gesprochen. Sie hat unter anderem gesagt: „Bei uns bekommt jede neue Person für die ersten Wochen eine Patin oder einen Paten.“ Die prüfende Person bittet dich: „Erläutern Sie bitte, was Ihre Partnerin mit dem Patensystem gemeint hat, und sagen Sie, was Sie davon halten.“ Übungszeit allein: ca. 1 Minute. Zeit: Teil 1A–1C dauern zusammen ca. 4–5 Minuten pro Person.", "prompts": ["Was hat deine Partnerin gesagt? Gib es mit eigenen Worten wieder.", "Wie funktioniert so ein Patensystem wahrscheinlich?", "Welche Vor- und Nachteile siehst du?", "Kennst du etwas Ähnliches aus deinem Beruf?"], "starters": ["Meine Partnerin hat erklärt, dass …", "Damit meint sie, dass …", "Das heißt konkret: …", "Ich halte das für sinnvoll, weil …", "Bei uns gibt es etwas Ähnliches: …"], "model": "Meine Partnerin hat erklärt, dass in ihrem Betrieb jede neue Kollegin und jeder neue Kollege am Anfang eine Patin oder einen Paten bekommt. Damit meint sie, dass eine erfahrene Person aus dem Team für die ersten Wochen fest zuständig ist. Das heißt konkret: Die neue Person kann sich mit allen Fragen an diese Patin wenden, sie zeigt ihr die Abläufe und stellt sie den anderen vor. Ich halte das für sehr sinnvoll, weil man sich am Anfang oft nicht traut, ständig verschiedene Leute zu fragen. Wenn man eine feste Ansprechperson hat, fühlt man sich schneller sicher und macht weniger Fehler. Ein Nachteil könnte sein, dass die Patin selbst mehr Arbeit hat. Deshalb sollte sie dafür auch Zeit bekommen. Bei uns im Hotel gibt es etwas Ähnliches, allerdings nur für Auszubildende. Ich fände es gut, wenn man das auf alle neuen Beschäftigten ausweiten würde.", "reply": "„Was sollte eine Patin oder ein Pate Ihrer Meinung nach mitbringen?“", "checks": ["Ich gebe die Aussage meiner Partnerin richtig wieder.", "Ich erkläre den Aspekt mit eigenen Worten und einem Beispiel.", "Ich sage meine Meinung und begründe sie.", "Ich spreche ca. 1 Minute."]},
    {"title": "DTB B2 · Teil 2: Pausengespräch über Urlaub", "image": "beruf", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 2 – Mit Kolleginnen und Kollegen sprechen. Situation: Ihr sitzt in der Pause zusammen. In eurer Abteilung wird gerade der Urlaub für den Sommer geplant. Sprecht locker über die zwei Impulsfragen unten, ihr duzt euch. Zeit: zu zweit ca. 3 Minuten – allein übst du ca. 1½ Minuten und stellst am Ende eine Gegenfrage.", "prompts": ["Impuls 1: Wie machst du das mit deinem Urlaub – planst du lange im Voraus oder eher spontan?", "Impuls 2: Wie sollte man im Team entscheiden, wer in den Schulferien Urlaub bekommt?", "Erzähl ein Beispiel und frag dein Gegenüber nach seiner Meinung."], "starters": ["Also, bei mir ist es meistens so, dass …", "Letztes Jahr zum Beispiel …", "Ich finde es fair, wenn …", "Vielleicht könnte man es so machen: …", "Wie siehst du das eigentlich?"], "model": "Also, bei mir ist es meistens so, dass ich meinen Urlaub schon im Januar plane. Wir fliegen im Sommer immer zu meinen Eltern nach Rumänien, und je früher man bucht, desto günstiger sind die Flüge. Letztes Jahr habe ich zu spät gebucht und fast das Doppelte bezahlt, das passiert mir nicht noch mal. Zur Frage mit den Schulferien: Das ist bei uns ja jedes Jahr ein Streitthema. Ich finde es fair, wenn Kolleginnen und Kollegen mit Schulkindern zuerst wählen dürfen, weil sie keine andere Möglichkeit haben. Aber es sollte auch nicht immer dieselben treffen. Vielleicht könnte man es so machen, dass man sich abwechselt: Wer dieses Jahr die ersten drei Ferienwochen hat, nimmt nächstes Jahr die letzten. Dann ist es für alle gerecht. Wie siehst du das eigentlich? Du hast ja keine Kinder – stört es dich, dass du in den Ferien meistens arbeiten musst?", "reply": "Ehrlich gesagt manchmal schon. Ich würde auch gern mal im August ans Meer fahren. Aber die Idee mit dem Abwechseln finde ich gut. Willst du sie nicht in der nächsten Teambesprechung vorschlagen?", "checks": ["Ich gehe auf beide Impulsfragen ein.", "Ich erzähle von eigenen Erfahrungen.", "Mein Ton ist locker und kollegial (du-Form).", "Ich stelle meinem Gegenüber eine Frage."]},
    {"title": "DTB B2 · Teil 2: Pausengespräch über die Kantine", "image": "sprechen/restaurant", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 2 – Mit Kolleginnen und Kollegen sprechen. Situation: Seit diesem Monat gibt es in der Kantine an drei Tagen pro Woche nur vegetarische Gerichte, und man muss das Essen am Vortag per App bestellen. Sprecht locker über die zwei Impulsfragen unten, ihr duzt euch. Zeit: zu zweit ca. 3 Minuten – allein übst du ca. 1½ Minuten und stellst am Ende eine Gegenfrage.", "prompts": ["Impuls 1: Wie findest du die Änderungen in der Kantine?", "Impuls 2: Wo und wie machst du am liebsten Mittagspause?", "Frag nach, wie dein Gegenüber das sieht."], "starters": ["Ehrlich gesagt war ich am Anfang …", "Aber ich muss zugeben, dass …", "Mit … komme ich dagegen gar nicht klar.", "Am liebsten mache ich …", "Und du? …"], "model": "Also, ehrlich gesagt war ich am Anfang ziemlich skeptisch, als ich gehört habe, dass es an drei Tagen nur noch vegetarisches Essen gibt. Ich esse gern Fleisch. Aber ich muss zugeben, dass die Gerichte bisher richtig gut waren, gestern zum Beispiel das Gemüsecurry. Mit der App komme ich dagegen gar nicht klar. Ich weiß doch am Vortag nicht, worauf ich morgen Lust habe! Und wenn man das Bestellen vergisst, bekommt man nur noch belegte Brötchen. Das finde ich schon ein bisschen unpraktisch. Zu deiner zweiten Frage: Am liebsten mache ich die Mittagspause gar nicht in der Kantine, sondern draußen. Wenn das Wetter schön ist, setze ich mich mit meinem Essen in den kleinen Park hinter dem Gebäude. Da kann ich wirklich abschalten und bekomme ein bisschen frische Luft. In der Kantine ist es mir oft zu laut. Und du? Bestellst du jetzt jeden Tag über die App, oder bringst du lieber etwas von zu Hause mit?", "reply": "Ich bringe meistens etwas mit. Aber die App finde ich eigentlich praktisch, weil weniger Essen weggeworfen wird. Das war doch der Grund für die Umstellung, oder?", "checks": ["Ich gehe auf beide Impulsfragen ein.", "Ich erzähle von eigenen Erfahrungen.", "Mein Ton ist locker und kollegial (du-Form).", "Ich stelle meinem Gegenüber eine Frage."]},
    {"title": "DTB B2 · Teil 2: Pausengespräch über den Arbeitsweg", "image": "sprechen/bahnsteig", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 2 – Mit Kolleginnen und Kollegen sprechen. Situation: Eure Firma bietet seit Kurzem an, ein Dienstfahrrad zu leasen. Die Rate wird direkt vom Gehalt abgezogen. Deine Kollegin hat sich gerade ein E-Bike geholt. Sprecht locker über die zwei Impulsfragen unten, ihr duzt euch. Zeit: zu zweit ca. 3 Minuten – allein übst du ca. 1½ Minuten und stellst am Ende eine Gegenfrage.", "prompts": ["Impuls 1: Wie kommst du zur Arbeit, und wie zufrieden bist du damit?", "Impuls 2: Was hältst du von dem Angebot mit dem Dienstfahrrad?", "Frag dein Gegenüber nach seinen Erfahrungen."], "starters": ["Ich fahre im Moment noch mit …", "Eigentlich bin ich damit ganz zufrieden, weil …", "In den letzten Wochen …", "Soweit ich verstanden habe, …", "Ich frage mich nur, …", "Du hast doch gerade …, oder? Wie …?"], "model": "Ich fahre im Moment noch mit der S-Bahn. Eigentlich bin ich damit ganz zufrieden, weil ich unterwegs lesen oder Musik hören kann. Aber in den letzten Wochen gab es ständig Verspätungen, und zweimal bin ich deswegen zu spät zur Frühbesprechung gekommen. Das war mir richtig unangenehm. Deshalb finde ich das Angebot mit dem Dienstfahrrad ziemlich interessant. Soweit ich verstanden habe, zahlt man eine monatliche Rate direkt vom Gehalt, und am Ende ist es günstiger, als wenn man das Rad selbst kauft. Mein Weg ist ungefähr acht Kilometer lang, das wäre mit einem E-Bike gut machbar. Ich frage mich nur, was im Winter ist. Bei Regen und Glatteis habe ich ehrlich gesagt keine Lust zu fahren. Dann bräuchte ich zusätzlich doch wieder ein Ticket. Du hast dir doch gerade so ein Rad geholt, oder? Wie sind denn deine Erfahrungen bisher? Lohnt sich das wirklich?", "reply": "Total! Ich bin viel fitter und ärgere mich nicht mehr über die Bahn. Bei richtig schlechtem Wetter nehme ich einfach den Bus. Willst du meins mal am Wochenende ausprobieren?", "checks": ["Ich gehe auf beide Impulsfragen ein.", "Ich erzähle von eigenen Erfahrungen.", "Mein Ton ist locker und kollegial (du-Form).", "Ich stelle meinem Gegenüber eine Frage."]},
    {"title": "DTB B2 · Teil 3: Personalausfall vor einem Auftrag", "image": "sprechen/handwerk", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 3 – Lösungswege diskutieren. Situation: Ihr arbeitet in einer kleinen Druckerei. Bis Freitag müssen 5.000 Flyer für einen wichtigen Kunden fertig sein. Jetzt sind zwei Kollegen für den Rest der Woche krank. Besprecht: 1. Wie löst ihr das Problem kurzfristig? 2. Wer übernimmt welche Aufgabe? 3. Wie lässt sich die Situation langfristig verbessern? Allein üben: Schlag zu allen drei Punkten Lösungen vor, wäge sie ab und verteile Aufgaben. Zeit: zu zweit ca. 4–5 Minuten – allein ca. 2–3 Minuten.", "prompts": ["Was ist das Problem, und was passiert, wenn der Auftrag zu spät fertig wird?", "Welche kurzfristigen Lösungen gibt es? Was spricht dafür, was dagegen?", "Wer übernimmt welche Aufgabe?", "Was ändert ihr langfristig?"], "starters": ["Das Hauptproblem ist, dass …", "Eine Möglichkeit wäre, … Der Nachteil ist allerdings, dass …", "Deshalb schlage ich vor, dass wir …", "Ich könnte …, und du kümmerst dich um …", "Damit das nicht noch einmal passiert, sollten wir …"], "model": "Das Hauptproblem ist, dass uns zwei Leute fehlen und der Kunde am Freitag seine Flyer braucht. Wenn wir zu spät liefern, verlieren wir vielleicht einen wichtigen Auftraggeber. Eine Möglichkeit wäre, eine Aushilfe von einer Zeitarbeitsfirma zu holen. Der Nachteil ist allerdings, dass die Person unsere Maschinen nicht kennt und erst eingearbeitet werden muss. Deshalb schlage ich vor, dass wir zuerst intern umplanen: Die kleineren Aufträge, die erst nächste Woche fällig sind, schieben wir nach hinten. Außerdem könnten wir am Donnerstag und Freitag zwei Stunden länger arbeiten, natürlich mit Freizeitausgleich. Ich könnte die Druckmaschine übernehmen, und du kümmerst dich um das Schneiden und Verpacken. Den Chef sollten wir sofort informieren, damit er dem Kunden Bescheid gibt, falls es knapp wird. Damit das nicht noch einmal passiert, sollten wir langfristig mehr Leute an allen Maschinen schulen. Dann kann jeder im Notfall einspringen.", "reply": "Überstunden finde ich schwierig, ich muss meine Tochter um fünf von der Kita abholen. Können wir die Mehrarbeit nicht anders verteilen?", "checks": ["Ich beschreibe das Problem kurz.", "Ich mache mehrere Lösungsvorschläge und wäge sie ab.", "Ich verteile konkrete Aufgaben.", "Ich nenne eine langfristige Verbesserung.", "Ich gehe auf Einwände ein und suche einen Kompromiss."]},
    {"title": "DTB B2 · Teil 3: Kundenanfragen bleiben liegen", "image": "sprechen/buero", "task": "Deutsch-Test für den Beruf B2, Sprechen Teil 3 – Lösungswege diskutieren. Situation: Ihr arbeitet im Kundenservice eines Online-Shops. Seit ein paar Wochen bleiben viele E-Mails von Kundinnen und Kunden tagelang unbeantwortet. Im Internet gibt es schon die ersten schlechten Bewertungen. Besprecht: 1. Wie löst ihr das Problem kurzfristig? 2. Wer übernimmt welche Aufgabe? 3. Wie lässt sich die Situation langfristig verbessern? Allein üben: Schlag zu allen drei Punkten Lösungen vor, wäge sie ab und verteile Aufgaben. Zeit: zu zweit ca. 4–5 Minuten – allein ca. 2–3 Minuten.", "prompts": ["Was ist das Problem, und welche Folgen hat es?", "Wie baut ihr den Rückstand schnell ab?", "Wer übernimmt welche Aufgabe?", "Wie löst ihr das Problem langfristig?"], "starters": ["Das Problem ist, dass …", "Kurzfristig würde ich vorschlagen, dass …", "Was hältst du davon, wenn ich …, und du …?", "Langfristig müssen wir herausfinden, warum …", "Außerdem wäre … sinnvoll, damit …"], "model": "Das Problem ist, dass sich bei uns mehrere Hundert E-Mails angesammelt haben und die Kunden schon schlechte Bewertungen schreiben. Das schadet dem Shop natürlich enorm. Kurzfristig würde ich vorschlagen, dass wir die E-Mails zuerst sortieren: Reklamationen und Fragen zu fehlenden Lieferungen sind am dringendsten, einfache Fragen zu Größen oder Farben können warten. Außerdem könnten wir für die häufigsten Fragen Textbausteine schreiben, damit es schneller geht. Was hältst du davon, wenn ich die Textbausteine vorbereite, und du beantwortest in der Zeit die dringenden Reklamationen? Die Kollegin aus dem Marketing hat angeboten, für zwei Tage auszuhelfen. Sie könnte die einfachen Anfragen übernehmen. Langfristig müssen wir aber herausfinden, warum es plötzlich so viele Anfragen gibt. Ich vermute, das liegt am neuen Versanddienst, weil sich viele über verspätete Pakete beschweren. Dann sollten wir mit der Geschäftsleitung sprechen. Außerdem wäre eine Seite mit häufigen Fragen auf der Website sinnvoll, damit die Kunden manche Antworten selbst finden.", "reply": "Textbausteine sind gut, aber die Kunden merken sofort, wenn eine Antwort nicht persönlich ist. Ich hätte lieber ein kleines Telefon-Team für die schwierigen Fälle.", "checks": ["Ich beschreibe das Problem kurz.", "Ich mache mehrere Lösungsvorschläge und wäge sie ab.", "Ich verteile konkrete Aufgaben.", "Ich nenne eine langfristige Verbesserung.", "Ich gehe auf Einwände ein und suche einen Kompromiss."]}
  ]
};

/* Schreib-Bausteine: Redemittel und Checklisten */
DM.toolkit = [
  { title: 'Anrede und Gruß', level: 'A1–B2', groups: [
    ['Formell (Amt, Vermieter, Firma, Lehrkraft)', ['Sehr geehrte Damen und Herren,', 'Sehr geehrte Frau Weber,', 'Sehr geehrter Herr Schmitz,', 'Mit freundlichen Grüßen']],
    ['Informell (Freunde, Familie, Kursleute)', ['Liebe Sara, / Lieber Omar,', 'Hallo Mila,', 'Viele Grüße', 'Liebe Grüße / Bis bald!']]
  ], note: 'Nach der Anrede steht ein Komma. Danach schreibst du klein weiter: „Sehr geehrte Frau Weber, ich schreibe Ihnen, weil …“' },
  { title: 'Der Brief im DTZ', level: 'A2–B1', groups: [
    ['So baust du den Brief auf', ['Anrede', 'Grund: Warum schreibe ich?', 'Zu jedem Leitpunkt 1–2 Sätze', 'Bitte oder Frage am Ende', 'Gruß und Name']],
    ['Nützliche Sätze', ['Ich schreibe Ihnen, weil …', 'Leider muss ich Ihnen mitteilen, dass …', 'Könnten Sie mir bitte sagen, …?', 'Vielen Dank für Ihre Hilfe.']]
  ], note: 'Bearbeite alle Leitpunkte. Ein fehlender Punkt kostet mehr als ein kleiner Grammatikfehler.' },
  { title: 'Sätze verbinden', level: 'A1–B2', groups: [
    ['A1–A2: Verb auf Platz 2', ['und, aber, oder, denn', 'dann, danach, deshalb (Verb direkt danach)']],
    ['A2–B1: Verb am Ende', ['weil, dass, wenn, ob', 'obwohl, damit, als', 'Ich komme nicht, weil ich krank bin.']],
    ['B2: genauer verbinden', ['zwar …, aber …', 'sodass / sofern / indem', 'trotzdem, dennoch, allerdings', 'nicht nur …, sondern auch …']]
  ], note: 'Ein Text wirkt sofort besser, wenn die Sätze verbunden sind. Benutze nicht immer „und dann“.' },
  { title: 'Bitten, beschweren, vorschlagen', level: 'B1–B2', groups: [
    ['Höflich bitten', ['Könnten Sie mir bitte …?', 'Ich wäre Ihnen dankbar, wenn …', 'Ich möchte Sie bitten, …']],
    ['Sich beschweren', ['Leider muss ich mich über … beschweren.', 'Ich bin mit … nicht zufrieden, da …', 'Ich erwarte, dass …']],
    ['Vorschlagen und reagieren', ['Ich würde vorschlagen, dass …', 'Wie wäre es, wenn wir …?', 'Das verstehe ich, allerdings …']]
  ], note: 'Im Beruf: lieber Konjunktiv II (könnten, wäre, würde) – das klingt höflicher.' },
  { title: 'Vor dem Abschicken prüfen', level: 'A1–B2', groups: [
    ['Meine Fehler-Checkliste', ['Steht das Verb im Hauptsatz auf Platz 2?', 'Steht das Verb nach weil, dass, wenn am Ende?', 'Schreibe ich Nomen groß?', 'Schreibe ich „Sie“, „Ihnen“, „Ihr“ in der höflichen Form groß?', 'Passt die Verbendung zur Person (ich wohne, du wohnst)?', 'Habe ich alle Punkte der Aufgabe bearbeitet?']]
  ], note: 'Lies deinen Text einmal laut. Was komisch klingt, ist oft falsch.' }
];

/* Hörtraining. Die Texte liest die Stimme deines Geräts vor (Sprachausgabe des Browsers). */
const HQ = (q, options, answer, why) => ({ q, options, answer, why });
DM.listening = {
  alltag: {
    title: 'Hören im Alltag', level: 'A2–B1', exam: 'DTZ-Vorbereitung',
    intro: 'Kurze Ansagen und Nachrichten wie im Alltag und im DTZ. Lies zuerst die Frage. Zum Üben kannst du jeden Text zweimal hören. Im DTZ hörst du jeden Text nur einmal – versuch es zuerst mit einem Mal.',
    items: [
      { type: 'Ansage am Bahnhof', text: 'Achtung an Gleis 4. Der Regionalexpress nach Dortmund, planmäßige Abfahrt 14 Uhr 12, fährt heute von Gleis 7. Wir bitten um Beachtung.', questions: [HQ('Von welchem Gleis fährt der Zug heute?', ['Gleis 4', 'Gleis 7', 'Gleis 12'], 1, 'Planmäßig wäre Gleis 4. Heute fährt der Zug von Gleis 7.')] },
      { type: 'Anrufbeantworter', text: 'Guten Tag, hier ist die Praxis Doktor Kaya. Frau Novak, Ihr Termin am Mittwoch um zehn Uhr muss leider ausfallen. Wir können Ihnen Donnerstag um halb neun anbieten. Bitte rufen Sie uns bis morgen Mittag zurück.', questions: [HQ('Was soll Frau Novak tun?', ['Am Mittwoch um zehn kommen', 'Bis morgen Mittag zurückrufen', 'Eine E-Mail schreiben'], 1, 'Die Praxis bittet um einen Rückruf bis morgen Mittag.'), HQ('Welchen neuen Termin bietet die Praxis an?', ['Donnerstag, 8:30 Uhr', 'Donnerstag, 9:30 Uhr', 'Mittwoch, 10 Uhr'], 0, '„Halb neun“ bedeutet 8:30 Uhr.')] },
      { type: 'Durchsage im Supermarkt', text: 'Liebe Kundinnen und Kunden, nur heute bis 20 Uhr: Alle Obst- und Gemüsesorten sind zwanzig Prozent günstiger. Außerdem ist Kasse 3 ab sofort für Sie geöffnet.', questions: [HQ('Was ist heute billiger?', ['Brot und Milch', 'Obst und Gemüse', 'Alle Getränke'], 1, 'Obst und Gemüse sind heute 20 Prozent günstiger.')] },
      { type: 'Verkehrsmeldung im Radio', text: 'Und nun der Verkehr: Auf der A 1 zwischen Hagen und Wuppertal gibt es nach einem Unfall fünf Kilometer Stau. Bitte weichen Sie auf die A 43 aus.', questions: [HQ('Was empfiehlt das Radio?', ['Auf der A 1 warten', 'Über die A 43 fahren', 'Mit dem Zug fahren'], 1, 'Die Meldung empfiehlt die A 43 als Umweg.')] },
      { type: 'Nachricht von einem Freund', text: 'Hallo Mila, hier ist Omar. Wir treffen uns heute nicht um drei, sondern um vier, weil mein Bus Verspätung hat. Und wir treffen uns direkt am Kino, nicht am Bahnhof. Bis dann!', questions: [HQ('Wann treffen sich Mila und Omar?', ['Um drei', 'Um vier', 'Um fünf'], 1, 'Omar sagt: nicht um drei, sondern um vier.'), HQ('Wo treffen sie sich?', ['Am Bahnhof', 'An der Bushaltestelle', 'Am Kino'], 2, 'Der neue Treffpunkt ist direkt am Kino.')] },
      { type: 'Telefonansage einer Behörde', text: 'Willkommen beim Bürgerbüro. Für Termine zum Personalausweis drücken Sie die Eins. Für Fragen zur Anmeldung einer Wohnung drücken Sie die Zwei. Unsere Öffnungszeiten: Montag bis Freitag von 8 bis 13 Uhr, donnerstags zusätzlich bis 18 Uhr.', questions: [HQ('Du willst deine neue Wohnung anmelden. Welche Taste drückst du?', ['Die Eins', 'Die Zwei', 'Keine – ich warte'], 1, 'Für die Anmeldung einer Wohnung drückt man die Zwei.'), HQ('An welchem Tag ist das Bürgerbüro auch am Nachmittag geöffnet?', ['Montag', 'Donnerstag', 'Freitag'], 1, 'Donnerstags ist zusätzlich bis 18 Uhr geöffnet.')] },
      { type: 'Ansage in der Schule', text: 'Liebe Eltern, am Freitag endet der Unterricht schon um 11 Uhr 30, weil die Lehrkräfte eine Konferenz haben. Die Nachmittagsbetreuung findet wie immer statt.', questions: [HQ('Was ist am Freitag anders?', ['Es gibt keine Betreuung.', 'Der Unterricht endet früher.', 'Der Unterricht beginnt später.'], 1, 'Der Unterricht endet um 11:30 Uhr. Die Betreuung findet normal statt.')] },
      { type: 'Wetterbericht', text: 'Das Wetter für morgen: Im Ruhrgebiet wird es regnerisch und kühl, die Temperaturen erreichen höchstens zwölf Grad. Am Wochenende scheint dann wieder die Sonne.', questions: [HQ('Wie wird das Wetter morgen?', ['Sonnig und warm', 'Regnerisch und kühl', 'Schnee und Wind'], 1, 'Morgen wird es regnerisch und kühl, höchstens 12 Grad.')] }
    ]
  },
  beruf: {
    title: 'Hören im Beruf', level: 'B1–B2', exam: 'B2 Beruf',
    intro: 'Mailbox-Nachrichten, Durchsagen und Gespräche aus dem Arbeitsalltag. Achte auf Aufgaben, Fristen und Zuständigkeiten.',
    items: [
      { type: 'Mailbox der Teamleitung', text: 'Hallo Frau Jovanović, hier ist Markus Lenz. Das Meeting mit dem Kunden wird auf Donnerstag um neun Uhr verschoben. Könnten Sie bitte bis Mittwochabend die aktuellen Verkaufszahlen vorbereiten und an alle Teilnehmenden schicken? Die Präsentation übernehme ich selbst.', questions: [HQ('Was soll Frau Jovanović tun?', ['Die Präsentation halten', 'Die Verkaufszahlen vorbereiten und verschicken', 'Den Kunden anrufen'], 1, 'Sie soll die Zahlen bis Mittwochabend vorbereiten und an alle schicken.'), HQ('Wer hält die Präsentation?', ['Frau Jovanović', 'Herr Lenz', 'Der Kunde'], 1, 'Herr Lenz sagt: Die Präsentation übernehme ich selbst.')] },
      { type: 'Durchsage im Betrieb', text: 'Wegen Wartungsarbeiten ist das Zeiterfassungssystem am Samstag zwischen 6 und 14 Uhr nicht verfügbar. Bitte tragen Sie Ihre Arbeitszeiten in dieser Zeit in die ausliegenden Listen ein. Die Personalabteilung überträgt die Daten am Montag.', questions: [HQ('Was sollen die Mitarbeitenden am Samstag tun?', ['Zu Hause bleiben', 'Die Arbeitszeit in eine Liste eintragen', 'Die Personalabteilung anrufen'], 1, 'Die Arbeitszeiten werden in die ausliegenden Listen eingetragen.')] },
      { type: 'Gespräch unter Kollegen', text: 'Hast du schon gehört, dass die Spätschicht ab nächsten Monat eine Stunde früher beginnt? – Ja, aber nur in der Logistik. In der Produktion bleibt alles beim Alten. – Dann muss ich meine Kinderbetreuung neu organisieren.', questions: [HQ('Für wen ändert sich die Arbeitszeit?', ['Für die Produktion', 'Für die Logistik', 'Für alle Abteilungen'], 1, 'Die Änderung gilt nur in der Logistik.')] },
      { type: 'Anruf einer Kundin', text: 'Guten Tag, Schulz von der Firma Brandt. Wir haben gestern 200 Kartons bestellt, brauchen aber dringend 300. Falls die zusätzliche Menge nicht bis Freitag lieferbar ist, nehmen wir vorerst nur die 200 und bestellen den Rest später.', questions: [HQ('Was möchte Frau Schulz, wenn 300 Kartons bis Freitag nicht möglich sind?', ['Die Bestellung stornieren', 'Erst 200 Kartons bekommen', 'Bis nächste Woche warten'], 1, 'Dann nimmt die Firma vorerst nur die 200 Kartons.')] },
      { type: 'Hinweis der Personalabteilung', text: 'Liebe Kolleginnen und Kollegen, Urlaubsanträge für die Zeit zwischen Weihnachten und Neujahr müssen bis zum 15. November über das Mitarbeiterportal gestellt werden. Später eingereichte Anträge können wir leider nur berücksichtigen, wenn die Abteilung zustimmt.', questions: [HQ('Was gilt für Anträge nach dem 15. November?', ['Sie werden immer abgelehnt.', 'Sie brauchen die Zustimmung der Abteilung.', 'Sie müssen auf Papier eingereicht werden.'], 1, 'Spätere Anträge werden nur berücksichtigt, wenn die Abteilung zustimmt.')] }
    ]
  }
};

/* Niveau-Wegweiser */
DM.wegweiser = {
  level: {
    q: 'Welchen Satz verstehst du gut? Wähle den schwersten Satz, den du ohne Hilfe verstehst.',
    options: [
      ['A0', 'Ich verstehe noch fast nichts auf Deutsch.'],
      ['A1', 'Ich heiße Ali und wohne in Essen.'],
      ['A2', 'Gestern bin ich zum Arzt gefahren, weil ich krank war.'],
      ['B1', 'Obwohl die Wohnung teuer ist, haben wir sie genommen, weil sie nah an der Schule liegt.'],
      ['B2', 'Sofern die Lieferung nicht fristgerecht erfolgt, behalten wir uns vor, vom Vertrag zurückzutreten.']
    ]
  },
  goal: {
    q: 'Was ist dein Ziel?',
    options: [
      ['dtz', 'Ich mache bald den DTZ (Deutsch-Test für Zuwanderer).'],
      ['lid', 'Ich mache den Test „Leben in Deutschland“ (Orientierungskurs oder Einbürgerung).'],
      ['telcb1', 'Ich mache die telc-Prüfung B1 (z. B. für die Einbürgerung).'],
      ['telcb2', 'Ich mache die telc-Prüfung B2 (allgemein).'],
      ['dtbb1', 'Ich mache den DTB B1 (Berufssprachkurs).'],
      ['dtbb2', 'Ich mache den DTB B2 (Berufssprachkurs).'],
      ['bridge', 'Ich möchte einen B2-Kurs (Beruf) beginnen.'],
      ['repeat', 'Ich habe B2 nicht bestanden und will es wiederholen.'],
      ['sprechen', 'Keine Prüfung – ich möchte mehr sprechen.'],
      ['schreiben', 'Ich möchte besser schreiben.']
    ]
  }
};

/* Sicherheitskopie der Videoliste. Die Website lädt zuerst youtube-feed.json; diese Liste gilt nur, wenn die Datei fehlt. */
DM.videoSnapshot = [
  { id: '6wdCdGV1nWE', title: 'Wählen in Deutschland: Recht oder Pflicht? | Bundestagswahl einfach erklärt | LiD-Test', published: '2026-09-30T22:00:05+00:00', category: 'orientierung' },
  { id: '5EcgHJ2-7OQ', title: 'Wer regiert Deutschland? Bundestag, Bundesrat & Bundesregierung einfach erklärt | LiD-Test', published: '2026-09-30T13:42:54+00:00', category: 'orientierung' },
  { id: '2xV67QRP8B8', title: 'Grundrechte & Rechtsstaat einfach erklärt | Leben in Deutschland Test (LiD)', published: '2026-09-25T10:57:59+00:00', category: 'orientierung' },
  { id: 'o-25cZxNKDo', title: 'Trennbare Verben im Deutschen | Einfache Erklärung + Übungen', published: '2026-09-24T08:51:21+00:00', category: 'deutsch' },
  { id: 'bk1qXM6Ngbc', title: 'Machst du diese Fehler auch? | Empfindlich vs. Empfindsam, Wissen vs. Kennen & Co. | Deutsch lernen', published: '2025-06-25T13:00:08+00:00', category: 'deutsch' },
  { id: 'ey2Taffihac', title: 'Briefe schreiben (DTZ-Prüfung) mit echten Beispielen', published: '2025-05-16T09:40:16+00:00', category: 'pruefung' },
  { id: 'qL8vvlug8eQ', title: 'DTZ mündliche Prüfung: So planst du richtig! Mit echten Prüfungsbeispielen!', published: '2025-03-17T08:14:40+00:00', category: 'pruefung' },
  { id: 'P0_U5Y6V2FU', title: '🔥 50 Wichtige Umgangssprachliche Ausdrücke im Deutschen – So sprechen die Muttersprachler! 🔥', published: '2025-03-11T11:31:29+00:00', category: 'deutsch' },
  { id: 'kIlIwRPwGC0', title: 'Lerne Deutsch mit einer spannenden Geschichte!', published: '2025-02-28T09:17:08+00:00', category: 'deutsch' },
  { id: 'LBIJHgabfU4', title: 'DTZ Prüfung Teil 2: Perfekte Bildbeschreibung – So bereitest du dich vor!', published: '2025-02-18T10:51:19+00:00', category: 'pruefung' },
  { id: 'NMOVVhapeiM', title: 'Разговорная немецкая лексика для работы – 30 крутых выражений, которые используют носители!', published: '2025-02-06T16:12:29+00:00', category: 'deutsch' },
  { id: 'O4XAHW0eSqw', title: 'Не говори всегда «gut»! – Лучшие альтернативы для твоего словарного запаса | Учим немецкий B1-B2', published: '2025-01-30T23:00:30+00:00', category: 'deutsch' },
  { id: 'dV_f55rvHuA', title: 'Как успешно подготовиться к устному экзамену DTZ: типичные ошибки', published: '2025-01-23T18:13:48+00:00', category: 'pruefung' },
  { id: '9P8dxdZ7ckU', title: '🎄 Волшебная зимняя история: Миньоны и эльф Финн 🌟', published: '2025-01-14T12:05:05+00:00', category: 'deutsch' },
  { id: 'uybcrLV_zkM', title: 'Легкий способ выучить немецкие предлоги Dativ и Akkusativ', published: '2025-01-07T10:58:24+00:00', category: 'deutsch' }
];
DM.videoCategories = {
  alle: 'Alle Videos',
  deutsch: 'Deutsch lernen',
  pruefung: 'Prüfung',
  orientierung: 'Leben in Deutschland'
};

/* Arbeitsblätter zum Herunterladen (mit Wasserzeichen „created by D.Prudnikau“). Automatisch erzeugt. */
DM.materialCats = {"grammatik": "Grammatik", "wortschatz": "Wortschatz und Themen", "sprechen": "Sprechen", "lesen-hoeren": "Lesen und Hören", "pruefung": "Prüfung (DTZ, telc, DTB)", "unterricht": "Ganze Unterrichtsstunden"};
DM.materials = [{"file":"material/arbeitsblaetter/es-hallo.pdf","title":"Erste Schritte: Hallo! Begrüßen und verabschieden","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":2,"kb":183,"loes":true},{"file":"material/arbeitsblaetter/es-alphabet.pdf","title":"Erste Schritte: Das Alphabet","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen – Ton und Übungen online unter „Erste Schritte“.","pages":2,"kb":39},{"file":"material/arbeitsblaetter/es-zahlen.pdf","title":"Erste Schritte: Zahlen von 0 bis 100","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":2,"kb":51,"loes":true},{"file":"material/arbeitsblaetter/es-farben.pdf","title":"Erste Schritte: Farben","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":2,"kb":39,"loes":true},{"file":"material/arbeitsblaetter/es-kurs.pdf","title":"Erste Schritte: Im Deutschkurs","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":145,"loes":true},{"file":"material/arbeitsblaetter/es-kurssaetze.pdf","title":"Erste Schritte: Wichtige Sätze im Kurs","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":2,"kb":47,"loes":true},{"file":"material/arbeitsblaetter/es-ich.pdf","title":"Erste Schritte: Ich über mich","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":2,"kb":47,"loes":true},{"file":"material/arbeitsblaetter/es-familie.pdf","title":"Erste Schritte: Meine Familie","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":154,"loes":true},{"file":"material/arbeitsblaetter/es-essen.pdf","title":"Erste Schritte: Essen und Trinken","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":142,"loes":true},{"file":"material/arbeitsblaetter/es-zeit.pdf","title":"Erste Schritte: Tage und Tageszeiten","level":"A1","cat":"wortschatz","desc":"Für ganz neue Lernende (A0). Bildwörterbuch mit Artikel und Plural, Übungen – Ton und Übungen online unter „Erste Schritte“.","pages":1,"kb":37},{"file":"material/arbeitsblaetter/es-uhrzeit.pdf","title":"Bildwörter: Die Uhrzeit","level":"A1","cat":"wortschatz","desc":"Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":2,"kb":40,"loes":true},{"file":"material/arbeitsblaetter/es-kleidung.pdf","title":"Bildwörter: Kleidung","level":"A1","cat":"wortschatz","desc":"Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":142,"loes":true},{"file":"material/arbeitsblaetter/es-wetter.pdf","title":"Bildwörter: Wetter und Jahreszeiten","level":"A1","cat":"wortschatz","desc":"Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":151,"loes":true},{"file":"material/arbeitsblaetter/es-stadt.pdf","title":"Bildwörter: In der Stadt","level":"A1","cat":"wortschatz","desc":"Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":170,"loes":true},{"file":"material/arbeitsblaetter/es-verkehr.pdf","title":"Bildwörter: Unterwegs: Verkehrsmittel","level":"A1","cat":"wortschatz","desc":"Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":140,"loes":true},{"file":"material/arbeitsblaetter/es-koerper.pdf","title":"Bildwörter: Der Körper","level":"A1","cat":"wortschatz","desc":"Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":131,"loes":true},{"file":"material/arbeitsblaetter/es-moebel.pdf","title":"Bildwörter: Möbel und Wohnung","level":"A1","cat":"wortschatz","desc":"Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":3,"kb":131,"loes":true},{"file":"material/arbeitsblaetter/es-berufe.pdf","title":"Bildwörter: Berufe","level":"A1","cat":"wortschatz","desc":"Bildwörterbuch mit Artikel und Plural, Übungen und Lösungen – Ton und Übungen online unter „Erste Schritte“.","pages":2,"kb":159,"loes":true},{"file":"material/arbeitsblaetter/karten-cafe-und-supermarkt.pdf","title":"Bildkarten: Im Café und im Supermarkt","level":"A1","cat":"wortschatz","desc":"80 Bildkarten zum Ausschneiden (Café, Supermarkt, Komposita, Mengen) mit Artikel in Farbe, Plural und Beispielsatz, dazu 5 Dialoge zum Vorlesen und Spielideen. Bilder mit KI erstellt.","pages":12,"kb":1057,"loes":false},{"file":"material/arbeitsblaetter/freizeit-und-hobbys.pdf","title":"Freizeit und Hobbys: Was machst du gern?","level":"A1","cat":"wortschatz","desc":"14 Hobbys mit Satz, gern – lieber – am liebsten, immer bis nie – fünf Übungen von Verben bis Partnerinterview.","pages":3,"kb":65,"loes":true},{"file":"material/arbeitsblaetter/zweiteilige-konnektoren.pdf","title":"Zweiteilige Konnektoren: sowohl … als auch, weder … noch, je … desto","level":"B2","cat":"grammatik","desc":"Sieben Konnektorpaare mit Bedeutung und Wortstellung – fünf Übungen von Lücke bis Meinungstext „Ein Auto in der Stadt?“.","pages":3,"kb":46,"loes":true},{"file":"material/arbeitsblaetter/dtz-lesen-teil-1-wegweiser.pdf","title":"DTZ Lesen Teil 1: Wegweiser verstehen","level":"B1","cat":"pruefung","desc":"Rathaus und Gesundheitszentrum: In welchen Stock gehen Sie? Zwei Wegweiser im Stil der Prüfung, mit Tipps gegen Fallen.","pages":3,"kb":74,"loes":true},{"file":"material/arbeitsblaetter/aushaenge-im-wohnhaus-verstehen.pdf","title":"Aushänge im Wohnhaus verstehen","level":"A2","cat":"lesen-hoeren","desc":"Wasser abgestellt, Zählerablesung, Treppenhaus, Fest im Hof – vier Aushänge mit fünf Übungen wie im DTZ.","pages":3,"kb":83,"loes":true},{"file":"material/arbeitsblaetter/am-telefon-einen-termin-machen.pdf","title":"Am Telefon: einen Termin machen","level":"A1","cat":"sprechen","desc":"Beim Arzt, beim Friseur oder in der Kita anrufen – wichtige Sätze, am/um, zwei Dialoge und Rollenkarten.","pages":3,"kb":64,"loes":true},{"file":"material/arbeitsblaetter/nomen-verb-verbindungen-beruf-und-behoerden.pdf","title":"Nomen-Verb-Verbindungen: Beruf und Behörden","level":"B2","cat":"wortschatz","desc":"Einen Antrag stellen, Bescheid geben, Widerspruch einlegen – 16 feste Verbindungen mit fünf Übungen.","pages":3,"kb":66,"loes":true},{"file":"material/arbeitsblaetter/passiv-und-passiversatz.pdf","title":"Passiv und Passiversatz: wird gemacht, ist zu machen, lässt sich machen, machbar","level":"B2","cat":"grammatik","desc":"Passiv mit werden und Modalverb plus die Ersatzformen sein + zu, sich lassen und -bar/-lich, mit Tabelle und Stolperfallen – fünf Übungen von Lücke über Umformung und muss/kann-Unterscheidung bis zum eigenen Aushang für neue Mieter.","pages":3,"kb":52,"loes":true},{"file":"material/arbeitsblaetter/indirekte-rede-konjunktiv-1.pdf","title":"Indirekte Rede mit Konjunktiv I: Berichte, Protokolle, Nachrichten","level":"B2","cat":"grammatik","desc":"Konjunktiv I mit Formentabelle, Ersatz durch Konjunktiv II, Zeiten, Fragen und Bitten – fünf Übungen von Formen in der Teambesprechung über Zeitungsmeldungen bis zum eigenen Protokoll.","pages":3,"kb":52,"loes":true},{"file":"material/arbeitsblaetter/nominalstil-und-verbalstil.pdf","title":"Nominalstil und Verbalstil: Texte formell und präzise schreiben","level":"B2","cat":"grammatik","desc":"Zehn Präpositionen (bei, nach, wegen, trotz, zur …) mit Nebensatz-Partner und Umformungsregeln – fünf Übungen vom Verb-zu-Nomen bis zur formellen E-Mail an die Vorgesetzte.","pages":3,"kb":44,"loes":true},{"file":"material/arbeitsblaetter/partizipialattribute.pdf","title":"Partizipialattribute: der gestern eingereichte Antrag","level":"B2","cat":"grammatik","desc":"Partizip I, Partizip II und zu + Partizip I als erweitertes Attribut statt Relativsatz – fünf Übungen von Endungen über Zeitungsmeldung und Behördenbrief bis zur Arbeitsanweisung für eine neue Kollegin.","pages":3,"kb":44,"loes":true},{"file":"material/arbeitsblaetter/meinung-und-argumentieren-b2.pdf","title":"Meinung äußern und argumentieren: Redemittel für Diskussion und Prüfung","level":"B2","cat":"sprechen","desc":"Zustimmen, widersprechen, abwägen, Kompromiss finden – Redemittel mit Wortstellung und fünf Übungen bis zur Diskussion „Bewerbung ohne Foto?“.","pages":3,"kb":45,"loes":true},{"file":"material/arbeitsblaetter/grafik-beschreiben-b2.pdf","title":"Eine Grafik beschreiben: Zahlen, Trends und Vergleiche","level":"B2","cat":"pruefung","desc":"Steigen, sinken, sich verdoppeln, Prozent oder Prozentpunkte – zwei Grafiken mit erfundenen Beispielzahlen, fünf Übungen und Mustertext.","pages":3,"kb":45,"loes":true},{"file":"material/arbeitsblaetter/telc-b2-leseverstehen.pdf","title":"telc B2 Leseverstehen: Überschriften, Detailverstehen, Anzeigen","level":"B2","cat":"pruefung","fmt":"telc","desc":"Alle drei Teile des telc-B2-Leseverstehens mit Ablauf, Strategien und typischen Fallen, dazu eigene Übungen im Prüfungsformat (Überschriften, Artikel mit a/b/c-Aufgaben, Anzeigen mit x) und Lösungen mit Begründung.","pages":5,"kb":99,"loes":true},{"file":"material/arbeitsblaetter/telc-b2-sprachbausteine.pdf","title":"telc B2 Sprachbausteine: Grammatik und Wortschatz im Text","level":"B2","cat":"pruefung","fmt":"telc","desc":"Sprachbausteine Teil 1 (formelle E-Mail, a/b/c) und Teil 2 (15 Wörter, 10 Lücken) mit Aufwärmübung zu festen Präpositionen, Strategien, Fallen, einer Transfer-E-Mail und Lösungen mit Grammatik-Begründung.","pages":4,"kb":95,"loes":true},{"file":"material/arbeitsblaetter/telc-b2-hoerverstehen.pdf","title":"telc B2 Hörverstehen: Meinungen, Interview, Durchsagen","level":"B2","cat":"pruefung","fmt":"telc","desc":"Hörverstehen Teil 1 bis 3 ohne Audio: Aufgaben mit richtig/falsch, Strategien und Fallen, dazu alle Hörtexte zum Vorlesen für Partner oder Lehrkraft und Lösungen mit der passenden Textstelle.","pages":4,"kb":56,"loes":true},{"file":"material/arbeitsblaetter/telc-b2-schriftlicher-ausdruck.pdf","title":"telc B2 Schriftlicher Ausdruck: formelle E-Mail mit Leitpunkten","level":"B2","cat":"pruefung","fmt":"telc","desc":"Bitte um Informationen oder Beschwerde in 30 Minuten: Aufbau, Strategie, Fallen, Redemittel, 4 Übungen, zwei Prüfungsaufgaben (A/B) mit Schreibplan und zwei Mustertexte.","pages":5,"kb":97,"loes":true},{"file":"material/arbeitsblaetter/telc-b2-muendliche-pruefung.pdf","title":"telc B2 Mündliche Prüfung: Präsentation, Diskussion, gemeinsam planen","level":"B2","cat":"pruefung","fmt":"telc","desc":"Ablauf der Paarprüfung, Strategien und Fallen, Redemittel-Tabellen und Aufgabenkarten zum Üben zu zweit für alle drei Teile – mit Musterdialogen.","pages":5,"kb":59,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-telefonnotiz.pdf","title":"DTB B2 Hören und Schreiben: Anruf verstehen, Telefonnotiz schreiben","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Zwei Mailbox-Anrufe im Prüfungsformat mit a/b/c-Aufgabe und Telefonnotiz-Formular, dazu Zahlen-Diktat, Strategien, Fallen und Vorlesetexte samt Musternotizen.","pages":4,"kb":68,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-sprachbausteine-forum.pdf","title":"DTB B2 Sprachbausteine und Beitrag im Mitarbeiterforum","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Sprachbausteine Teil 1 und 2 mit Merkhilfe zu Konnektoren und Briefformeln, dazu der Forumsbeitrag mit Aufbau, Redemitteln, Planungsraster, Mustertext und begründeten Lösungen.","pages":5,"kb":50,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-sprechen.pdf","title":"DTB B2 Sprechen: Thema präsentieren, mit Kollegen sprechen, Lösungen finden","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Alle Sprechteile (1A, 1B/1C, 2, 3) mit Redemittel-Tabellen, Aufgabenkarten für Partnerarbeit und Musterantworten bzw. Musterdialogen.","pages":5,"kb":50,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-lesen.pdf","title":"DTB B2 Lesen: Strategien und Übungen zu allen vier Teilen","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Alle vier Leseteile des DTB B2 (Arbeitsmarkt, Anweisungen, Arbeitsbedingungen, Protokoll) mit Ablauf, Strategien, typischen Fallen und eigenen Übungen im Prüfungsformat.","pages":5,"kb":99,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-kundenbeschwerde.pdf","title":"DTB B2 Lesen und Schreiben: eine Kundenbeschwerde beantworten","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Beschwerde und interne Anweisung lesen, dann die Antwort-E-Mail schreiben: mit Aufbau, Redemitteln, Übung von intern zu extern, Checkliste und Mustertext.","pages":4,"kb":55,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-hoeren.pdf","title":"DTB B2 Hören: Arbeitsabläufe, Argumente, Firmeninfos und Telefon","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Hören Teil 1–4 des DTB B2 (Teil 2 im offiziellen Format: vier Gespräche, sechs Sätze) mit Strategien, Fallen und Aufgaben im Prüfungsformat; die Hörtexte stehen zum Vorlesen durch Partner oder Lehrkraft im Lösungsteil.","pages":6,"kb":103,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-lesen-teil-1-wirtschaft.pdf","title":"DTB B2 Lesen Teil 1: Kurzmeldungen aus der Wirtschaftszeitung","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Zwei komplette Übungssätze mit je 5 Personen und 8 Meldungen aus einer erfundenen Wirtschaftszeitung (3 bleiben übrig), dazu Strategie, Fallen, Wortschatz und Lösungen mit Begründung.","pages":4,"kb":95,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-lesen-teil-2-und-3.pdf","title":"DTB B2 Lesen Teil 2 und 3: Anweisungen und Arbeitsbedingungen","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Ein kompletter Übungssatz mit den Aufgabennummern wie in der Prüfung: Teil 2 mit zwei Anweisungen (Aufgaben 6–9: je richtig/falsch und a/b/c), Teil 3 mit 4 Fragen und 6 Intranet-Texten (Aufgaben 10–13, einmal x, 3 Texte bleiben übrig), Lösungen mit Textstelle.","pages":4,"kb":56,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-hoeren-teil-2.pdf","title":"DTB B2 Hören Teil 2: vier kurze Gespräche, sechs Sätze","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Zwei komplette Übungssätze im Prüfungsformat (4 Gespräche, Sätze a–f, 2 übrig, 1 Min. Lesezeit, einmal hören) mit Signalwort-Übung, Strategien, Fallen und allen Gesprächen zum Vorlesen.","pages":4,"kb":95,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-anruf-grund-und-notiz.pdf","title":"DTB B2 Hören und Schreiben: Warum ruft der Kunde an? Notiz schreiben","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Grund des Anrufs erkennen (Angebot, Bestellung/Buchung oder Beschwerde) und eine Notiz mit Name, Telefonnummer, weiteren Informationen und „zu erledigen“ schreiben – mit 3 Anrufen zum Vorlesen und Musternotizen.","pages":5,"kb":48,"loes":true},{"file":"material/arbeitsblaetter/dtb-b2-sprechen-teil-1c.pdf","title":"DTB B2 Sprechen Teil 1B/1C: Fragen beantworten und einen Aspekt erläutern","level":"B2","cat":"pruefung","fmt":"dtb","desc":"Ablauf von Teil 1A–1C, Redemittel zum Nachfragen, Begründen und Erläutern, eine Übung zu ausführlichen Antworten und 6 Übungskarten zu zweit mit Musterantworten.","pages":4,"kb":86,"loes":true},{"file":"material/arbeitsblaetter/telc-b2-hoeren-teil-1-nachrichten.pdf","title":"telc B2 Hörverstehen Teil 1: eine Nachrichtensendung verstehen","level":"B2","cat":"pruefung","fmt":"telc","desc":"Nachrichtensprache entschlüsseln, typische Fallen erkennen und zwei komplette erfundene Radiosendungen im Prüfungsformat lösen (je 5 Aussagen richtig/falsch, 30 Sekunden Lesezeit, einmal hören), mit Texten zum Vorlesen und Lösungen.","pages":4,"kb":55,"loes":true},{"file":"material/arbeitsblaetter/telc-b2-lesen-teil-2-zwei-artikel.pdf","title":"telc B2 Leseverstehen Teil 2: zwei Zeitungsartikel","level":"B2","cat":"pruefung","fmt":"telc","desc":"Ein kompletter Übungssatz mit zwei Artikeln zum Thema Wohnen und den Aufgaben 6–10 (Multiple Choice a/b/c), dazu Strategien, Fallen-Typen und Lösungen mit Textstelle.","pages":4,"kb":95,"loes":true},{"file":"material/arbeitsblaetter/telc-b2-muendlich-themen.pdf","title":"telc B2 Mündliche Prüfung: 7 Themen für Teil 1 und Textwiedergabe in Teil 2","level":"B2","cat":"pruefung","fmt":"telc","desc":"Sieben eigene Themen für Teil 1, je mit Stichpunkt-Gerüst und Musterpräsentation, dazu Training für die kurze Wiedergabe eines Zeitungstextes in Teil 2 (höchstens 1 Minute) mit drei Texten und Musterwiedergaben.","pages":5,"kb":58,"loes":true},{"file":"material/arbeitsblaetter/b2-wortliste-pruefungsthemen.pdf","title":"B2-Wortliste nach Prüfungsthemen","level":"B2","cat":"wortschatz","desc":"176 Wörter in 8 Prüfungsthemen (telc B2 / DTB B2) mit Artikel, Plural, Verbformen, Beispielsatz und je 5 festen Nomen-Verb-Verbindungen, dazu 24 Karteikarten zum Ausschneiden.","pages":10,"kb":77,"loes":false},{"file":"material/arbeitsblaetter/c1-wortliste-themen.pdf","title":"C1-Wortliste nach Themen","level":"C1","cat":"wortschatz","desc":"200 Wörter und Wendungen in 8 Abschnitten (telc C1, Goethe C1, Studium): 6 Themen mit Artikel, Plural, Verbformen, Beispielsatz und kurzer Erklärung auf Deutsch, dazu 25 Nomen-Verb-Verbindungen und 25 gehobene Konnektoren – plus 24 Karteikarten zum Ausschneiden.","pages":17,"kb":95,"loes":false},{"file":"material/arbeitsblaetter/b2-thema-medien-und-digitales.pdf","title":"telc B2 Thema: Medien und digitales Leben","level":"B2","cat":"wortschatz","fmt":"telc","desc":"Smartphone-Verzicht, Falschmeldungen und soziale Netzwerke: 25 Wörter, Lesetext mit Multiple Choice, Radio-Interview zum Vorlesen (richtig/falsch), Diskussion „Soziale Netzwerke erst ab 16?“ und E-Mail mit Leitpunkten.","pages":5,"kb":100,"loes":true},{"file":"material/arbeitsblaetter/b2-thema-umwelt-und-konsum.pdf","title":"telc B2 Thema: Umwelt, Klima und Konsum","level":"B2","cat":"wortschatz","fmt":"telc","desc":"Reparatur-Café, Radfahren in der Stadt und Lebensmittel spenden: 25 Wörter, Lesetext mit Multiple Choice, Hörtext zum Vorlesen, Diskussion und E-Mail an die Stadtwerke.","pages":5,"kb":61,"loes":true},{"file":"material/arbeitsblaetter/b2-thema-gesundheit-und-ernaehrung.pdf","title":"telc B2 Thema: Gesundheit, Sport und Ernährung","level":"B2","cat":"wortschatz","fmt":"telc","desc":"Gesunde Kantine, Bewegung im Alltag und Zuckersteuer: 25 Wörter, Lesetext mit Multiple Choice, Hörtext zum Vorlesen, Diskussion und E-Mail an einen Sportverein.","pages":5,"kb":60,"loes":true},{"file":"material/arbeitsblaetter/b2-thema-wohnen-und-zusammenleben.pdf","title":"telc B2 Thema: Wohnen, Stadt und Zusammenleben","level":"B2","cat":"wortschatz","fmt":"telc","desc":"„Wohnen für Hilfe“, Streit mit Nachbarn und Bauen im Stadtpark: 25 Wörter, Lesetext mit Multiple Choice, Hörtext zum Vorlesen, Diskussion und Beschwerde-E-Mail an die Hausverwaltung.","pages":5,"kb":61,"loes":true},{"file":"material/arbeitsblaetter/dtz-lesen-teil-4.pdf","title":"DTZ Lesen Teil 4: Informationsbroschüre verstehen","level":"A2–B1","cat":"pruefung","desc":"Ablauf, Strategien und typische Fallen, drei Broschüren im Prüfungsformat (richtig/falsch) und Übungen zu Wortschatz und Korrektur.","pages":5,"kb":77,"loes":true},{"file":"material/arbeitsblaetter/dtz-lesen-uebungssatz.pdf","title":"DTZ Lesen: ein kompletter Übungssatz (Teil 1–5)","level":"A2–B1","cat":"pruefung","desc":"Ein ganzer Prüfungsteil Lesen mit 25 Aufgaben (Wegweiser, Anzeigen, Pressetexte, Broschüre, Brief mit Lücken), dazu Zeitplan, Strategie, Punktetabelle und Lösungen mit Begründung.","pages":6,"kb":81,"loes":true},{"file":"material/arbeitsblaetter/dtz-hoeren-teil-1-und-2.pdf","title":"DTZ Hören Teil 1 und 2: Ansagen und Radio verstehen","level":"A2–B1","cat":"lesen-hoeren","desc":"Hören Teil 1 (Ansagen am Telefon und Durchsagen) und Teil 2 (Informationen im Radio) mit Strategien, Fallen, Zahlen-Training und je einem Übungssatz im Prüfungsformat; Lösungen mit Textstelle und Texte zum Vorlesen.","pages":5,"kb":57,"loes":true},{"file":"material/arbeitsblaetter/dtz-hoeren-teil-3-und-4.pdf","title":"DTZ Hören Teil 3 und 4: Gespräche und Meinungen","level":"A2–B1","cat":"lesen-hoeren","desc":"Hören Teil 3 (Gespräche im Alltag) und Teil 4 (Meinungen im Radio) mit Strategien, Fallen, Aufwärmübungen und je einem Übungssatz im Prüfungsformat; Lösungen mit Textstelle und Texte zum Vorlesen.","pages":6,"kb":59,"loes":true},{"file":"material/arbeitsblaetter/dtz-sprechen-teil-1-vorstellen.pdf","title":"DTZ Sprechen Teil 1: Sich vorstellen und Fragen beantworten","level":"A2–B1","cat":"sprechen","desc":"Ablauf, Redemittel zu allen Stichpunkten (A2/B1), typische Nachfragen, zwei Mustervorstellungen, Übungskarten zu zweit und Fehler-Checkliste.","pages":5,"kb":58,"loes":true},{"file":"material/arbeitsblaetter/dtz-sprechen-teil-3-planen-extra.pdf","title":"DTZ Sprechen Teil 3: 8 neue Planungsaufgaben mit Musterdialog","level":"A2–B1","cat":"sprechen","desc":"Acht neue Alltagssituationen mit Stichpunkten und passenden Sätzen zum Vorschlagen, Zustimmen, Ablehnen und Einigen, dazu drei Musterdialoge und Übungen.","pages":8,"kb":55,"loes":true},{"file":"material/arbeitsblaetter/dtz-schreiben-6-neue-briefe.pdf","title":"DTZ Schreiben: 6 neue Brieftypen mit Musterbrief","level":"A2–B1","cat":"pruefung","desc":"Sechs neue Alltagsbriefe im DTZ-Format (Paket bei Nachbarn, Einladung, Krankmeldung Kita, Termin verschieben, Reparatur beim Vermieter, VHS-Anmeldung), je mit Aufgabe, Redemitteln, Checkliste und Musterbriefen A2/B1.","pages":10,"kb":92,"loes":true},{"file":"material/arbeitsblaetter/a1-wortliste-alltagsthemen.pdf","title":"A1-Wortliste nach Alltagsthemen","level":"A1","cat":"wortschatz","desc":"145 Grundwörter aus 8 Alltagsthemen von Familie bis Freizeit und Wetter, mit Artikel, Plural bzw. Perfekt, kurzem Beispielsatz, je 3 festen Wendungen und 24 Karteikarten zum Ausschneiden.","pages":10,"kb":73,"loes":false},{"file":"material/arbeitsblaetter/b1-wortliste-pruefungsthemen.pdf","title":"B1-Wortliste nach Prüfungsthemen","level":"B1","cat":"wortschatz","desc":"144 Wörter in 8 Prüfungsthemen (telc B1 / DTB B1) mit Artikel, Plural, Verbformen, Beispielsatz und je 4 festen Nomen-Verb-Verbindungen, dazu 24 Karteikarten zum Ausschneiden.","pages":10,"kb":76,"loes":false},{"file":"material/arbeitsblaetter/dtb-b1-lesen.pdf","title":"DTB B1 Lesen: Strategien und Übungen zu allen vier Teilen","level":"B1","cat":"pruefung","fmt":"dtb","desc":"Alle vier Leseteile des DTB B1 (Stellenanzeigen, Infos für Mitarbeitende, Arbeitsanweisung, E-Mail der Teamleitung) mit Ablauf, Strategien, typischen Fallen und 18 eigenen Aufgaben im Prüfungsformat samt begründeten Lösungen.","pages":5,"kb":61,"loes":true},{"file":"material/arbeitsblaetter/dtb-b1-lesen-und-schreiben-kunden-email.pdf","title":"DTB B1 Lesen und Schreiben: auf eine Kunden-E-Mail antworten","level":"B1","cat":"pruefung","fmt":"dtb","desc":"Kunden-E-Mail und Notiz der Chefin lesen, zwei Aufgaben lösen und die Antwort-E-Mail schreiben – mit Aufbau, Redemitteln, Übung „Notiz wird Satz“, zwei Übungssätzen, Checkliste und Mustertexten.","pages":5,"kb":59,"loes":true},{"file":"material/arbeitsblaetter/dtb-b1-hoeren-und-telefonnotiz.pdf","title":"DTB B1 Hören und Telefonnotiz: alle Teile mit Hörtexten","level":"B1","cat":"pruefung","fmt":"dtb","desc":"Hören Teil 1–4 (alles nur einmal hören) und Hören und Schreiben (Telefonat zweimal hören, Gesprächsnotiz) mit Strategien, Fallen, Aufgaben im Prüfungsformat und allen Hörtexten zum Vorlesen samt Musternotiz.","pages":5,"kb":59,"loes":true},{"file":"material/arbeitsblaetter/dtb-b1-sprachbausteine-und-sprechen.pdf","title":"DTB B1 Sprachbausteine, Kurznachricht und Sprechen","level":"B1","cat":"pruefung","fmt":"dtb","desc":"Sechs Sprachbausteine mit Merkhilfe, eine Kurznachricht im Team-Chat mit Planungsraster sowie alle Sprechteile (1A, 1B, 2, 3) mit Redemitteln, Aufgabenkarten für Partnerarbeit und Musterdialogen.","pages":5,"kb":51,"loes":true},{"file":"material/arbeitsblaetter/telc-b1-leseverstehen.pdf","title":"telc B1 Leseverstehen: Überschriften, Detailverstehen, Anzeigen","level":"B1","cat":"pruefung","fmt":"telc","desc":"Alle drei Teile des telc-B1-Leseverstehens mit Ablauf, Strategien und typischen Fallen, dazu eigene Übungen im Prüfungsformat (Überschriften zuordnen, Zeitungsartikel mit a/b/c-Aufgaben, Anzeigen mit x) und Lösungen mit Begründung.","pages":5,"kb":60,"loes":true},{"file":"material/arbeitsblaetter/telc-b1-sprachbausteine.pdf","title":"telc B1 Sprachbausteine: Grammatik und Wortschatz im Brief","level":"B1","cat":"pruefung","fmt":"telc","desc":"Sprachbausteine Teil 1 und 2 im Stil der telc-B1-Prüfung: Präpositionen, Konnektoren, Relativpronomen und Endungen in einer E-Mail (a/b/c) und in einem formellen Brief mit Wortliste a–o, mit Strategien und erklärten Lösungen.","pages":4,"kb":56,"loes":true},{"file":"material/arbeitsblaetter/telc-b1-hoerverstehen.pdf","title":"telc B1 Hörverstehen: Radio, Interview, Durchsagen","level":"B1","cat":"pruefung","fmt":"telc","desc":"Die drei Teile des telc-B1-Hörverstehens (Radiomeldungen einmal, Interview und Durchsagen zweimal hören) mit Richtig-falsch-Aufgaben, Strategien und allen Hörtexten zum Vorlesen – so geht das Üben auch ohne Audio.","pages":5,"kb":60,"loes":true},{"file":"material/arbeitsblaetter/telc-b1-schriftlicher-ausdruck.pdf","title":"telc B1 Schriftlicher Ausdruck: halbformelle E-Mail mit 4 Leitpunkten","level":"B1","cat":"pruefung","fmt":"telc","desc":"Die halbformelle E-Mail für telc B1 Schritt für Schritt: Aufbau, Zeitplan, Redemittel, drei Prüfungsaufgaben mit vier Leitpunkten, Musterlösung und Checkliste zum Kontrollieren.","pages":4,"kb":57,"loes":true},{"file":"material/arbeitsblaetter/telc-b1-muendliche-pruefung.pdf","title":"telc B1 Mündliche Prüfung: kennenlernen, Thema, gemeinsam planen","level":"B1","cat":"pruefung","fmt":"telc","desc":"Ablauf, Strategien und Redemittel für alle drei Teile der mündlichen telc-B1-Prüfung, dazu drei Sätze Aufgabenkarten zum Üben zu zweit und ein Musterdialog zum gemeinsamen Planen.","pages":5,"kb":59},{"file":"material/arbeitsblaetter/dtz-wortliste-themen.pdf","title":"DTZ-Wortliste nach Prüfungsthemen (A2–B1)","level":"A2–B1","cat":"wortschatz","desc":"174 Alltagswörter aus 8 DTZ-Themen von Wohnen bis Freizeit und Kurs, mit Artikel, Plural bzw. Perfekt, Beispielsatz, je 5 festen Wendungen und 24 Karteikarten zum Ausschneiden.","pages":10,"kb":76,"loes":false},{"file":"material/arbeitsblaetter/nebensaetze-mit-weil-dass-wenn-obwohl.pdf","title":"Nebensätze mit weil, dass, wenn, obwohl","level":"B1","cat":"grammatik","desc":"Das Verb steht am Ende – fünf Übungen mit Sätzen aus Arbeit, Amt und Alltag.","pages":3,"kb":73,"loes":true},{"file":"material/arbeitsblaetter/dativ-nomen-durch-pronomen-ersetzen.pdf","title":"Dativ: Nomen durch Pronomen ersetzen","level":"A2","cat":"grammatik","desc":"Ich danke meinem Vater → Ich danke ihm.","pages":3,"kb":176,"loes":true},{"file":"material/arbeitsblaetter/dativ-und-akkusativ-saetze-kurz-machen.pdf","title":"Dativ und Akkusativ: Sätze kurz machen","level":"A2","cat":"grammatik","desc":"Zwei Objekte im Satz durch Pronomen ersetzen.","pages":3,"kb":143,"loes":true},{"file":"material/arbeitsblaetter/dativ-und-akkusativ-person-oder-sache-ersetzen.pdf","title":"Dativ und Akkusativ: Person oder Sache ersetzen","level":"A2","cat":"grammatik","desc":"Ein Satz, zwei Möglichkeiten.","pages":2,"kb":121,"loes":true},{"file":"material/arbeitsblaetter/trennbare-verben-partizip-ii.pdf","title":"Trennbare Verben: Partizip II","level":"A2","cat":"grammatik","desc":"einkaufen → eingekauft.","pages":3,"kb":61,"loes":true},{"file":"material/arbeitsblaetter/trennbare-verben-im-perfekt.pdf","title":"Trennbare Verben im Perfekt","level":"A2","cat":"grammatik","desc":"Sätze vom Präsens ins Perfekt – mit haben oder sein.","pages":2,"kb":156,"loes":true},{"file":"material/arbeitsblaetter/trennbare-verben-verb-und-vorsilbe-finden.pdf","title":"Trennbare Verben: Verb und Vorsilbe finden","level":"A1","cat":"grammatik","desc":"Peter ruft seine Freundin an.","pages":2,"kb":205,"loes":true},{"file":"material/arbeitsblaetter/imperativ-die-du-form.pdf","title":"Imperativ: die du-Form","level":"A1","cat":"grammatik","desc":"machen → mach!","pages":3,"kb":204,"loes":true},{"file":"material/arbeitsblaetter/imperativ-du-oder-sie.pdf","title":"Imperativ: du oder Sie?","level":"A1","cat":"grammatik","desc":"Bitten an die Lehrerin und an einen Freund.","pages":2,"kb":148,"loes":true},{"file":"material/arbeitsblaetter/personalpronomen-er-sie-es.pdf","title":"Personalpronomen: er, sie, es","level":"A1","cat":"grammatik","desc":"Der Laptop → er.","pages":2,"kb":169,"loes":true},{"file":"material/arbeitsblaetter/personalpronomen-im-akkusativ.pdf","title":"Personalpronomen im Akkusativ","level":"A1","cat":"grammatik","desc":"Ich verstehe dich sehr gut.","pages":2,"kb":148,"loes":true},{"file":"material/arbeitsblaetter/possessivartikel-einsetzen.pdf","title":"Possessivartikel einsetzen","level":"A1","cat":"grammatik","desc":"mein, dein, sein, ihr …","pages":2,"kb":120,"loes":true},{"file":"material/arbeitsblaetter/tabelle-ein-mein-dein-kein.pdf","title":"Tabelle: ein, mein, dein, kein","level":"A1","cat":"grammatik","desc":"Alle Formen auf einer Seite.","pages":4,"kb":139,"loes":true},{"file":"material/arbeitsblaetter/praepositionen-mit-akkusativ-fudgo.pdf","title":"Präpositionen mit Akkusativ (FUDGO)","level":"A2","cat":"grammatik","desc":"für, um, durch, gegen, ohne.","pages":5,"kb":168,"loes":true},{"file":"material/arbeitsblaetter/praepositionen-mit-dativ.pdf","title":"Präpositionen mit Dativ","level":"A2","cat":"grammatik","desc":"aus, bei, mit, nach, seit, von, zu.","pages":5,"kb":226,"loes":true},{"file":"material/arbeitsblaetter/verben-mit-dativ.pdf","title":"Verben mit Dativ","level":"A2","cat":"grammatik","desc":"Liste der wichtigsten Verben: Wem?","pages":5,"kb":174,"loes":true},{"file":"material/arbeitsblaetter/verben-mit-akkusativ.pdf","title":"Verben mit Akkusativ","level":"A2","cat":"grammatik","desc":"Liste der wichtigsten Verben: Wen? Was?","pages":5,"kb":113,"loes":true},{"file":"material/arbeitsblaetter/praeteritum-war-und-hatte.pdf","title":"Präteritum: war und hatte","level":"A2","cat":"grammatik","desc":"Über die Vergangenheit sprechen.","pages":3,"kb":243,"loes":true},{"file":"material/arbeitsblaetter/fragen-mit-modalverben-muessen-koennen.pdf","title":"Fragen mit Modalverben (müssen, können)","level":"A1","cat":"grammatik","desc":"Ja-/Nein-Fragen und W-Fragen.","pages":3,"kb":51,"loes":true},{"file":"material/arbeitsblaetter/ja-nein-fragen-bilden.pdf","title":"Ja-/Nein-Fragen bilden","level":"A1","cat":"grammatik","desc":"Kommen Sie aus Syrien? – Ja, Nein oder Doch.","pages":3,"kb":52,"loes":true},{"file":"material/arbeitsblaetter/im-supermarkt-ein-eine-einen.pdf","title":"Im Supermarkt: ein, eine, einen","level":"A1","cat":"grammatik","desc":"Unbestimmter Artikel im Akkusativ.","pages":2,"kb":192,"loes":true},{"file":"material/arbeitsblaetter/lebensmittel-der-die-oder-das.pdf","title":"Lebensmittel: der, die oder das?","level":"A1","cat":"wortschatz","desc":"Grundwortschatz Lebensmittel mit Artikel.","pages":5,"kb":190,"loes":true},{"file":"material/arbeitsblaetter/im-caf-und-beim-einkaufen.pdf","title":"Im Café und beim Einkaufen","level":"A1","cat":"wortschatz","desc":"Nomen mit Artikel, Nominativ und Akkusativ.","pages":8,"kb":233,"loes":true},{"file":"material/arbeitsblaetter/berufe-maennlich-und-weiblich.pdf","title":"Berufe: männlich und weiblich","level":"A1","cat":"wortschatz","desc":"der Arzt – die Ärztin, mit Beispielsätzen.","pages":8,"kb":96,"loes":true},{"file":"material/arbeitsblaetter/berufe-mit-uebersetzungen.pdf","title":"Berufe – mit Übersetzungen","level":"A1","cat":"wortschatz","desc":"Beispielsätze mit Übersetzungen in mehrere Sprachen.","pages":12,"kb":247,"loes":true},{"file":"material/arbeitsblaetter/gute-gruende-fuer-traumberufe.pdf","title":"Gute Gründe für Traumberufe","level":"A1","cat":"wortschatz","desc":"Warum ist ein Beruf schön?","pages":6,"kb":199,"loes":true},{"file":"material/arbeitsblaetter/uhrzeit-offiziell-und-im-alltag.pdf","title":"Die Uhrzeit – offiziell und im Alltag","level":"A1","cat":"wortschatz","desc":"18:45 = Viertel vor sieben: Uhren lesen, Zeiger zeichnen, Termine, Partnerdialog (A1–A2).","pages":4,"kb":67,"loes":true},{"file":"material/arbeitsblaetter/die-uhrzeit-digital-und-inoffiziell.pdf","title":"Die Uhrzeit: digital und inoffiziell","level":"A1","cat":"wortschatz","desc":"07:30 → halb acht.","pages":2,"kb":229,"loes":true},{"file":"material/arbeitsblaetter/uhrzeiten-auf-einen-blick.pdf","title":"Uhrzeiten auf einen Blick","level":"A1","cat":"wortschatz","desc":"Viertel nach, halb, Viertel vor.","pages":3,"kb":29,"loes":true},{"file":"material/arbeitsblaetter/fragen-zur-uhrzeit.pdf","title":"Fragen zur Uhrzeit","level":"A1","cat":"wortschatz","desc":"Wann? Wie lange? Um wie viel Uhr?","pages":2,"kb":166,"loes":true},{"file":"material/arbeitsblaetter/staedte-in-deutschland.pdf","title":"Städte in Deutschland","level":"A1","cat":"wortschatz","desc":"Kurze Texte über deutsche Städte.","pages":5,"kb":191,"loes":true},{"file":"material/arbeitsblaetter/personen-und-kleidung-beschreiben.pdf","title":"Personen und Kleidung beschreiben","level":"A2","cat":"wortschatz","desc":"Wortschatz für die Bildbeschreibung.","pages":7,"kb":225,"loes":true},{"file":"material/arbeitsblaetter/sich-vorstellen.pdf","title":"Sich vorstellen","level":"A1","cat":"sprechen","desc":"Name, Herkunft, Wohnort – Fragen und Antworten.","pages":5,"kb":126,"loes":true},{"file":"material/arbeitsblaetter/ueber-die-heimat-sprechen.pdf","title":"Über die Heimat sprechen","level":"A1","cat":"sprechen","desc":"W-Fragen und Antworten zum Thema Heimat.","pages":2,"kb":151,"loes":true},{"file":"material/arbeitsblaetter/ein-gespraech-am-esstisch.pdf","title":"Ein Gespräch am Esstisch","level":"A2","cat":"sprechen","desc":"Impulse und wichtige Sätze für ein Gespräch.","pages":6,"kb":127,"loes":true},{"file":"material/arbeitsblaetter/mein-lieblingsgericht.pdf","title":"Mein Lieblingsgericht","level":"A1","cat":"sprechen","desc":"Ein Gericht vorstellen – Schritt für Schritt.","pages":5,"kb":113,"loes":true},{"file":"material/arbeitsblaetter/dialoge-zum-vorlesen.pdf","title":"Dialoge zum Vorlesen","level":"A1","cat":"sprechen","desc":"Kurze Szenen mit verteilten Rollen.","pages":4,"kb":156,"loes":true},{"file":"material/arbeitsblaetter/im-caf-dialog-zum-mitlesen.pdf","title":"Im Café: Dialog zum Mitlesen","level":"A1","cat":"lesen-hoeren","desc":"Ein Gespräch im Café – mit Fragen zum Text und Rollenspiel.","pages":4,"kb":140,"loes":true},{"file":"material/arbeitsblaetter/fragen-zum-text-1-hoerverstehen.pdf","title":"Fragen zum Text 1 (Hörverstehen)","level":"A1","cat":"lesen-hoeren","desc":"Preise, Hausnummern und Telefonnummern verstehen. Hörtext: Dialog 1 in „Dialoge zum Vorlesen“.","pages":2,"kb":128,"loes":true},{"file":"material/arbeitsblaetter/fragen-zum-text-2-hoerverstehen.pdf","title":"Fragen zum Text 2 (Hörverstehen)","level":"A1","cat":"lesen-hoeren","desc":"Zeiten und Gleise am Bahnhof. Hörtext: „Am Bahnschalter“ in „Dialoge zum Vorlesen“.","pages":2,"kb":117,"loes":true},{"file":"material/arbeitsblaetter/am-bahnhof-richtig-oder-falsch.pdf","title":"Am Bahnhof: richtig oder falsch?","level":"A1","cat":"lesen-hoeren","desc":"Dialog am Fahrkartenschalter und eine Durchsage – mit Rollenspiel.","pages":4,"kb":53,"loes":true},{"file":"material/arbeitsblaetter/durchsagen-verstehen.pdf","title":"Durchsagen verstehen","level":"A2","cat":"lesen-hoeren","desc":"Sechs Durchsagen: Welche Überschrift passt?","pages":3,"kb":53,"loes":true},{"file":"material/arbeitsblaetter/dtz-lesen-teil-2-anzeigen.pdf","title":"DTZ Lesen Teil 2: Anzeigen","level":"B1","cat":"pruefung","desc":"Fünf Personen, acht Anzeigen – welche passt?","pages":3,"kb":32,"loes":true},{"file":"material/arbeitsblaetter/dtz-lesen-teil-3-fragen-zum-text.pdf","title":"DTZ Lesen Teil 3: Fragen zum Text","level":"B1","cat":"pruefung","desc":"Drei Alltagstexte mit Prüfungsfragen.","pages":3,"kb":53,"loes":true},{"file":"material/arbeitsblaetter/dtz-lesen-teil-4-lueckentext.pdf","title":"DTZ Lesen Teil 5: Lückentext","level":"B1","cat":"pruefung","desc":"Zwei E-Mails: das passende Wort wählen.","pages":3,"kb":52,"loes":true},{"file":"material/arbeitsblaetter/bild-beschreiben-buero.pdf","title":"Bild beschreiben (DTZ): Pause im Büro","level":"A2–B1","cat":"pruefung","desc":"Adjektivendungen im Akkusativ und Relativsätze an einem Bild üben – mit Musterbeschreibung.","pages":3,"kb":128,"loes":true},{"file":"material/arbeitsblaetter/bild-beschreiben-park.pdf","title":"Bild beschreiben (DTZ): Familie im Park","level":"A2–B1","cat":"pruefung","desc":"Adjektivendungen im Akkusativ und Relativsätze an einem Bild üben – mit Musterbeschreibung.","pages":3,"kb":140,"loes":true},{"file":"material/arbeitsblaetter/bild-beschreiben-supermarkt.pdf","title":"Bild beschreiben (DTZ): An der Kasse im Supermarkt","level":"A2–B1","cat":"pruefung","desc":"Adjektivendungen im Akkusativ und Relativsätze an einem Bild üben – mit Musterbeschreibung.","pages":3,"kb":165,"loes":true},{"file":"material/arbeitsblaetter/bild-beschreiben-arzt.pdf","title":"Bild beschreiben (DTZ): Im Wartezimmer beim Arzt","level":"A2–B1","cat":"pruefung","desc":"Adjektivendungen im Akkusativ und Relativsätze an einem Bild üben – mit Musterbeschreibung.","pages":3,"kb":180,"loes":true},{"file":"material/arbeitsblaetter/dtz-bild-beschreiben-redemittel.pdf","title":"DTZ Bild beschreiben: Redemittel","level":"B1","cat":"pruefung","desc":"Einleitung, Ort, Personen, Vermutungen.","pages":6,"kb":253,"loes":true},{"file":"material/arbeitsblaetter/dtz-sprechen-teil-3-wortschatz-zum-planen.pdf","title":"DTZ Sprechen Teil 3: Wortschatz zum Planen","level":"B1","cat":"pruefung","desc":"Vorschläge machen, zustimmen, ablehnen.","pages":9,"kb":285,"loes":true},{"file":"material/arbeitsblaetter/dtz-schreiben-briefe-schritt-fuer-schritt.pdf","title":"DTZ Schreiben: Briefe Schritt für Schritt","level":"B1","cat":"pruefung","desc":"Formell, halbformell, informell – mit Checkliste.","pages":20,"kb":392,"loes":true},{"file":"material/arbeitsblaetter/dtz-bild-beschreiben-alle-themen.pdf","title":"DTZ Bild beschreiben: alle Themen","level":"B1","cat":"pruefung","desc":"Die 5 Themenbereiche mit Beispielantworten.","pages":34,"kb":1836,"loes":true},{"file":"material/arbeitsblaetter/dtz-gemeinsam-etwas-planen.pdf","title":"DTZ Gemeinsam etwas planen","level":"B1","cat":"pruefung","desc":"Situationen, Wortschatz und Redemittel.","pages":16,"kb":353,"loes":true},{"file":"material/arbeitsblaetter/dtz-hoeren-loesungen-zum-uebungssatz-1-g-a-s-t.pdf","title":"DTZ Hören: Lösungen zum Übungssatz 1 (g.a.s.t.)","level":"B1","cat":"pruefung","desc":"Lösungen mit Begründung. Den Übungssatz selbst gibt es kostenlos bei g.a.s.t.","pages":8,"kb":177,"loes":true},{"file":"material/unterricht/sich-vorstellen-berufe.pdf","title":"Sich vorstellen und über Berufe sprechen","level":"A1","cat":"unterricht","desc":"Du stellst dich vor, fragst andere Personen nach ihren Angaben und sprichst über Berufe und deinen Traumberuf.","topics":["Sich vorstellen: Fragen und Antworten","Ist das dein …? – mein, dein, Ihr","Berufe: männlich und weiblich","Mein Traumberuf ist …, weil …"],"date":"11.09.25","pages":6,"kb":57},{"file":"material/unterricht/artikel-der-kasus-bitten-cafe.pdf","title":"Artikel, Fälle, höfliche Bitten und im Café","level":"A1","cat":"unterricht","desc":"Du erkennst maskuline Nomen, unterscheidest Nominativ, Akkusativ und Dativ, ersetzt Nomen durch er, sie, es, formulierst Bitten und bestellst im Café.","topics":["Wann heißt es der? Regeln für maskuline Nomen","Nominativ, Akkusativ, Dativ","er, sie, es für Dinge","Höfliche Bitten mit dem Imperativ","Im Café: bestellen und bezahlen"],"date":"18.09.2025","pages":6,"kb":57},{"file":"material/unterricht/artikel-das-cafe-zahlen-wie-gehts.pdf","title":"Artikel das, im Café, Zahlen verstehen und Wie geht's?","level":"A1","cat":"unterricht","desc":"Du erkennst neutrale Nomen, bestellst und bezahlst im Café, verstehst Preise und Nummern, antwortest auf „Wie geht's?“ und benutzt ein, mein, dein, kein.","topics":["Wann heißt es das? Regeln für neutrale Nomen","Im Café: bestellen, nachfragen, bezahlen","Zahlen verstehen: Preise, Nummern, Uhrzeiten","Wie geht's? – Antworten","ein, mein, dein, kein"],"date":"25.09.25","pages":6,"kb":58},{"file":"material/unterricht/uhrzeit-zeitfragen-trennbare-verben.pdf","title":"Die Uhrzeit, Fragen zur Zeit und trennbare Verben","level":"A1","cat":"unterricht","desc":"Du sagst die Uhrzeit im Alltag, fragst nach Zeitpunkt und Dauer und benutzt trennbare Verben wie aufstehen und anrufen.","topics":["Die Uhrzeit im Alltag (inoffiziell)","Fragen zur Zeit: Wann? Um wie viel Uhr? Wie lange?","Trennbare Verben"],"date":"2.10.2025","pages":7,"kb":57},{"file":"material/unterricht/ihr-lebensmittel-akkusativ-esstisch.pdf","title":"ihr und sie, Lebensmittel, Akkusativ und Gespräche am Esstisch","level":"A1","cat":"unterricht","desc":"Du sprichst mehrere Personen mit ihr an, benennst und beschreibst Lebensmittel, benutzt den Akkusativ mit kein und führst ein Gespräch beim Essen.","topics":["ihr oder sie? Mehrere Personen ansprechen","Lebensmittel: Wörter und Mengen","Der Akkusativ beim Essen und Einkaufen","Ein Gespräch am Esstisch"],"date":"9.10.2025","pages":6,"kb":57},{"file":"material/unterricht/email-elternabend-modalverben-praeteritum.pdf","title":"Eine E-Mail verstehen und beantworten, Fragen mit Modalverben, war und hatte","level":"A1–A2","cat":"unterricht","desc":"Du verstehst eine kurze E-Mail, schreibst eine Antwort, stellst Fragen mit können und müssen und erzählst mit war und hatte von früher.","topics":["Eine E-Mail verstehen: Der Elternabend","Eine Antwort schreiben","Fragen mit Modalverben","Über früher sprechen: war und hatte"],"date":"16.10.2025","pages":6,"kb":56},{"file":"material/unterricht/modalverben-wohnen-zahlen.pdf","title":"Modalverben, Wohnen und große Zahlen","level":"A1–A2","cat":"unterricht","desc":"Du benutzt alle Modalverben, sprichst über deine Wohnung, suchst eine Wohnung und liest Mieten, Jahreszahlen und Postleitzahlen richtig.","topics":["Die Modalverben","Wohnen: Wörter und Sätze","Zahlen richtig lesen"],"date":"30.10.25","pages":5,"kb":55},{"file":"material/unterricht/possessivartikel-pronomen-perfekt.pdf","title":"Possessivartikel und Pronomen im Akkusativ, Perfekt mit haben","level":"A1","cat":"unterricht","desc":"Du sagst, wem etwas gehört, benutzt mein, dein, sein … und mich, dich, ihn … im Akkusativ und erzählst im Perfekt, was du gemacht hast.","topics":["Wem gehört das? Possessivartikel","Possessivartikel im Akkusativ","Personalpronomen im Akkusativ","Das Perfekt mit haben"],"date":"6.11.2025","pages":5,"kb":54},{"file":"material/unterricht/perfekt-trennbar-imperativ-anmeldung.pdf","title":"Perfekt mit sein, trennbare Verben, Imperativ und Anmeldung","level":"A1–A2","cat":"unterricht","desc":"Du bildest das Perfekt auch mit sein, mit trennbaren Verben und ohne ge-, gibst Anweisungen im Imperativ und stellst dich bei einer Anmeldung vor.","topics":["Perfekt mit sein","Perfekt bei trennbaren Verben","Perfekt ohne ge-","Der Imperativ: Anweisungen und Bitten","Die Anmeldung: Persönliche Daten"],"date":"13.11.25","pages":8,"kb":60},{"file":"material/unterricht/dativ-wortstellung-einladungen.pdf","title":"Der Dativ, Wortstellung mit zwei Objekten und Einladungen","level":"A1–A2","cat":"unterricht","desc":"Du benutzt Verben mit Dativ, ersetzt Nomen durch Pronomen, stellst zwei Objekte richtig in den Satz und lädst zu einer Feier ein, sagst zu oder ab.","topics":["Verben mit Dativ: Wem?","Artikel und Pronomen im Dativ","Wortstellung: Dativ und Akkusativ im Satz","Einladungen und Feste"],"date":"19.11.25","pages":7,"kb":57},{"file":"material/unterricht/bahnhof-datum-wo-wohin-wegbeschreibung.pdf","title":"Am Bahnhof, das Datum, in/an/bei/zu und Wegbeschreibungen","level":"A1–A2","cat":"unterricht","desc":"Du findest dich am Bahnhof zurecht, verstehst Durchsagen, sagst das Datum mit Ordinalzahlen, sagst wo und wohin und beschreibst einen Weg im Imperativ.","topics":["Am Bahnhof","Ordinalzahlen und das Datum","Wo? und Wohin? – in, an, bei, zu","Der Imperativ: drei Formen und Wegbeschreibungen"],"date":"27.11.25","pages":7,"kb":58},{"file":"material/unterricht/heimat-himmelsrichtungen-hoeflich-bitten.pdf","title":"Heimat, Himmelsrichtungen, Städte in Deutschland und höflich bitten","level":"A2","cat":"unterricht","desc":"Du sagst, wo eine Stadt liegt, sprichst über deine Heimat, stellst eine deutsche Stadt vor, beschreibst Kleidung auf einem Bild und bittest höflich um etwas.","topics":["Himmelsrichtungen: Wo liegt das?","Meine Heimat","Städte in Deutschland","Bild beschreiben: Menschen und Kleidung","Höflich bitten: Imperativ mit bitte und Fragen"],"date":"2.12.25","pages":5,"kb":55},{"file":"material/unterricht/beim-arzt-krankmeldung-sollen.pdf","title":"Beim Arzt, sich krankmelden und Ratschläge mit sollen","level":"A2","cat":"unterricht","desc":"Du beschreibst Beschwerden, machst einen Termin, verstehst den Arzt, meldest dich krank und gibst Ratschläge mit sollen, sollten und doch / mal.","topics":["Krankheit und Beschwerden","In der Arztpraxis","Sich krankmelden","Ratschläge: sollen, sollten, doch und mal"],"date":"4.12.25","pages":7,"kb":57},{"file":"material/unterricht/seit-vor-arbeitswelt-wen-wem.pdf","title":"seit und vor, Arbeitswelt und Stellenanzeigen, Wen oder Wem?","level":"A2","cat":"unterricht","desc":"Du unterscheidest seit und vor, sprichst über Arbeit und Bewerbung, liest Stellenanzeigen wie im DTZ und entscheidest zwischen Akkusativ und Dativ.","topics":["seit oder vor?","Arbeitswelt: eine neue Stelle","Prüfungstraining DTZ Lesen: Anzeigen zuordnen","Wen oder Wem? Akkusativ oder Dativ"],"date":"11.12.2025","pages":6,"kb":56},{"file":"material/unterricht/ja-nein-doch-lesetraining-musik.pdf","title":"Ja, Nein, Doch, Lesetraining und Musik","level":"A2","cat":"unterricht","desc":"Du antwortest richtig auf negative Fragen, trainierst kurze Lesetexte wie im DTZ und sprichst über Musik und Instrumente.","topics":["Ja, Nein oder Doch?","Lesetraining: kurze Nachrichten verstehen","Musik und Instrumente"],"date":"18.12.25","pages":4,"kb":53},{"file":"material/unterricht/adjektive-kleidung-bild-welcher-dieser.pdf","title":"Adjektivendungen, Kleidung, Bild beschreiben und welcher/dieser","level":"A2–B1","cat":"unterricht","desc":"Du setzt Adjektivendungen nach ein/eine richtig, beschreibst Kleidung und ein Bild wie in der Prüfung und fragst mit welcher, antwortest mit dieser.","topics":["Adjektivendungen nach ein, eine, kein","Kleidung beschreiben","Ein Bild beschreiben (Prüfung Sprechen)","welcher? – dieser!"],"date":"12.2.26","pages":5,"kb":54}];

/* Lernpakete: Selbstlernmaterial zum Kaufen über Digistore24.
   Die vollständigen PDFs liegen NICHT auf dieser Website – nur die Leseproben.
   Sobald ein Produkt bei Digistore24 angelegt ist: buy = Kauflink eintragen, price = Preis. */
/* Verkauf über Digistore24: price = Preis als Text (z. B. '12,90 €'), buy = Link zum Digistore24-Bestellformular. */
DM.shop = { refundDays: 14 };
DM.packages = [
  { id: 'dtz-komplettpaket', pages: 122, img: 'assets/pakete/dtz-komplettpaket.jpg', preview: 'material/leseproben/dtz-sprechen-schreiben-8.pdf', group: 'lernende', icon: '📦', title: 'DTZ-Komplettpaket: Sprechen, Schreiben und Bild beschreiben', level: 'A2–B1', target: 'DTZ', price: '19,90 €', save: 'Du sparst 18,80 € gegenüber den drei Einzelpaketen (3 × 12,90 € = 38,70 €).', buy: 'https://www.checkout-ds24.com/product/756912',
    desc: 'Alles für die mündliche Prüfung und das Schreiben im DTZ in einem Paket – drei Lernpakete zusammen: das Prüfungstraining Sprechen Teil 1–3 und Schreiben, 20 Briefe mit Musterlösung und 20 Bilder mit Redemitteln.',
    contents: ['Prüfungstraining: Sprechen Teil 1–3 und Schreiben (54 Seiten, 8 Varianten)', 'DTZ Schreiben: 20 Briefe mit Musterlösung (35 Seiten)', 'Bild beschreiben: 20 Bilder mit Redemitteln (33 Seiten)', 'Alle Musterlösungen, Redemittel und Checklisten'],
    note: 'Du bekommst drei PDF-Dateien. Die Leseprobe zeigt Seiten aus dem Prüfungstraining; Leseproben der anderen beiden Pakete findest du auf deren Seiten.' },
  { id: 'dtz-sprechen-schreiben-8', pages: 54, img: 'assets/pakete/dtz-sprechen-schreiben-8.jpg', preview: 'material/leseproben/dtz-sprechen-schreiben-8.pdf', group: 'lernende', icon: '🗣️', title: 'DTZ Prüfungstraining: Sprechen Teil 1–3 und Schreiben', level: 'A2–B1', target: 'DTZ', price: '12,90 €', buy: 'https://www.checkout-ds24.com/product/756910',
    desc: 'Die ganze mündliche Prüfung und das Schreiben: Sich vorstellen mit Mustervorstellungen und 8 komplette Übungsvarianten im bekannten Prüfungsformat – Foto mit Prüferfragen A2 und B1, Planungsaufgabe mit Notizzettel und zwei Schreibaufgaben. Dazu Redemittel und zu jeder Variante Musterlösungen: Bildbeschreibung, Planungsdialog und Musterbriefe.',
    contents: ['Sprechen Teil 1: Aufgabe, Redemittel, 3 Mustervorstellungen', '8 Varianten: Sprechen Teil 2 A und B, Teil 3, Schreiben A oder B', '16 Fotos zu Prüfungsthemen mit A2- und B1-Fragen', 'Musterlösungen: 16 Bildbeschreibungen, 8 Dialoge, 16 Musterbriefe'] },
  { id: 'dtz-schreiben-20-briefe', pages: 35, img: 'assets/pakete/dtz-schreiben-20-briefe.jpg', preview: 'material/leseproben/dtz-schreiben-20-briefe.pdf', group: 'lernende', icon: '✉️', title: 'DTZ Schreiben: 20 Briefe mit Musterlösung', level: 'A2–B1', target: 'DTZ', price: '12,90 €', buy: 'https://www.checkout-ds24.com/product/742155',
    desc: '20 Aufgaben wie im Deutsch-Test für Zuwanderer – vom Brief an den Vermieter bis zur Entschuldigung beim Kurs. Zu jeder Aufgabe eine Musterlösung, die wichtigsten Redemittel und eine Checkliste zum Selbstkontrollieren.',
    contents: ['20 Schreibaufgaben mit vier Leitpunkten', '20 Musterbriefe (formell und informell)', 'Baukasten: Anrede, Einleitung, Bitte, Entschuldigung, Gruß', 'Checkliste und typische Fehler'] },
  { id: 'bild-beschreiben-20-bilder', pages: 33, img: 'assets/pakete/bild-beschreiben-20-bilder.jpg', preview: 'material/leseproben/bild-beschreiben-20-bilder.pdf', group: 'lernende', icon: '🖼️', title: 'Bild beschreiben: 20 Bilder mit Redemitteln', level: 'A2–B1', target: 'DTZ', price: '12,90 €', buy: 'https://www.checkout-ds24.com/product/742170',
    desc: '20 Alltagsbilder in Farbe – Arbeit, Familie, Gesundheit, Wohnen, Ämter, Freizeit. Zu jedem Bild Wortschatz, Leitfragen, eine Musterbeschreibung und Fragen zu eigenen Erfahrungen.',
    contents: ['20 farbige Bilder zu den Prüfungsthemen', 'Wortschatz und Leitfragen zu jedem Bild', '20 Musterbeschreibungen zum Vorlesen', 'Redemittel: Ort, Personen, Kleidung, Vermutungen'] },
  { id: 'dtz-wiederholer', pages: 51, img: 'assets/pakete/dtz-wiederholer.jpg', preview: 'material/leseproben/dtz-wiederholer.pdf', group: 'lernende', icon: '🔁', title: 'DTZ noch einmal: Dein Weg von A2 zu B1', level: 'A2–B1', target: 'DTZ', price: '14,90 €', buy: 'https://www.checkout-ds24.com/product/806263',
    desc: 'Du hast im DTZ A2 bekommen und brauchst B1? Finde heraus, wo dir Punkte fehlen. Dann übst du 6 Wochen nach Plan genau das: Hören und Lesen, Schreiben oder Sprechen.',
    contents: ['Punkte und Regeln einfach erklärt, Fragebogen und Standort-Check mit 30 Aufgaben', '6-Wochen-Plan mit 3 Wegen: Du nimmst den Weg für deinen schwächsten Teil', '8 Texte: Finde den Grund für falsche Antworten · 6 einfache Texte: Mach sie selbst besser', '24 Fragen zum Sprechen mit kurzer und langer Antwort, dazu alle Lösungen'],
    note: 'PDF ohne Ton. Zum Hören nutzt der Plan die kostenlosen Übungen auf dieser Website.' },
  { id: 'dtz-grammatik', pages: 55, img: 'assets/pakete/dtz-grammatik.jpg', preview: 'material/leseproben/dtz-grammatik.pdf', group: 'lernende', icon: '🧩', title: 'DTZ-Grammatik: 15 Themen für Brief, Lückentext und Sprechen', level: 'A2–B1', target: 'DTZ', price: '12,90 €', buy: 'https://www.checkout-ds24.com/product/806264',
    desc: 'Du machst beim Schreiben und Sprechen oft die gleichen Fehler? Der Selbsttest zeigt dir deine Themen. Dann übst du sie: zu jedem Thema 2 Seiten mit Regel, Beispielen und 20 Aufgaben. Danach übst du mit 12 Briefen mit Lücken.',
    contents: ['Selbsttest mit 30 Aufgaben: Er zeigt dir, welche Kapitel du brauchst', '15 Kapitel mit 300 Aufgaben – mit Sätzen aus Briefen und Gesprächen', '12 Lückenbriefe im Stil von Lesen Teil 5, dazu ein Abschlusstest mit 30 neuen Aufgaben', 'Merkblatt „Prüf deinen Text in 3 Minuten“ und Lösungen zu allen 432 Aufgaben'],
    note: 'Grammatikregeln findest du auch kostenlos auf dieser Website. Im Paket bekommst du 15 ausgewählte Themen, neue Aufgaben und alles zusammen zum Ausdrucken.' },
  { id: 'dtz-andere-woerter', pages: 54, img: 'assets/pakete/dtz-andere-woerter.jpg', preview: 'material/leseproben/dtz-andere-woerter.pdf', group: 'lernende', icon: '🔎', title: 'DTZ Hören und Lesen: Andere Wörter, gleiche Bedeutung', level: 'A2–B1', target: 'DTZ', price: '12,90 €', buy: 'https://www.checkout-ds24.com/product/806265',
    desc: 'Im Text steht „Die Praxis bleibt geschlossen“. In der Aufgabe steht das Gleiche mit anderen Wörtern. Genau das übst du hier: gleiche Bedeutung erkennen und Fallen sehen – zu Wohnen, Arbeit, Gesundheit, Amt und sechs weiteren Alltagsthemen.',
    contents: ['120 Satzpaare mit gleicher Bedeutung zu 10 Alltagsthemen', '226 Aufgaben mit allen Lösungen und kurzen Erklärungen', '6 typische Fallen mit Beispielen und Übungen', 'Abschlusstraining im Stil der Prüfung: 14 kurze Texte, 20 Aufgaben', '48 Lernkarten zum Ausschneiden, Start-Check und Fehler-Check'],
    note: 'Das ist eine PDF-Datei ohne Ton. Die Hörtexte stehen als Text im Heft: zum Lesen oder zum Vorlesen zu zweit. Echtes Hören übst du kostenlos auf dieser Website im Bereich Hören.' },
  { id: 'telefonieren-a2-b1', pages: 55, img: 'assets/pakete/telefonieren-a2-b1.jpg', preview: 'material/leseproben/telefonieren-a2-b1.pdf', group: 'lernende', icon: '📞', title: 'Telefonieren auf Deutsch A2–B1: 15 Telefonate mit Ton', level: 'A2–B1', target: 'Alltag', price: '12,90 €', buy: null, order: 'https://www.checkout-ds24.com/product/808335',
    desc: 'Du telefonierst nicht gern auf Deutsch? Hör 15 Telefonate aus dem Alltag, sprich eine Rolle mit und übe dann deinen eigenen Anruf.',
    contents: ['15 Telefonate: Arzt, Kita, Krankmeldung, Vermieter, Bürgeramt, Hotline, Bewerbung, Reklamation und mehr', 'Jedes Telefonat auch zum Mitsprechen: Eine Stimme fehlt, du übernimmst die Rolle', 'Training: nachfragen, buchstabieren, Zahlen verstehen, auf die Mailbox sprechen', 'Telefonnotizen, 15 neue Situationen zum Sprechen, alle Transkripte und Lösungen'],
    note: 'PDF mit QR-Codes. Der Ton läuft online, du brauchst Internet. Alle Stimmen sind KI-Stimmen.' },
  { id: 'b2-beruf-redemittel', pages: 17, img: 'assets/pakete/b2-beruf-redemittel.jpg', preview: 'material/leseproben/b2-beruf-redemittel.pdf', group: 'lernende', icon: '💼', title: 'B2 Beruf: Redemittel für Telefonat, Besprechung und E-Mail', level: 'B2', target: 'DTB B2 / Berufssprachkurs', price: '9,90 €', buy: 'https://www.checkout-ds24.com/product/742173',
    desc: 'Die wichtigsten Formulierungen für den Arbeitsalltag und die Prüfung: Meinung äußern, widersprechen, Vorschläge machen, Probleme lösen, Kunden antworten – übersichtlich nach Situationen sortiert, mit Beispieldialogen.',
    contents: ['Redemittel nach 12 Situationen geordnet', 'Beispieldialoge Telefonat und Besprechung', 'E-Mail-Bausteine: Anfrage, Beschwerde, Antwort', 'Übungen mit Lösungen'] },
  { id: 'b2-wiederholer', pages: 21, img: 'assets/pakete/b2-wiederholer.jpg', preview: 'material/leseproben/b2-wiederholer.pdf', group: 'lernende', icon: '🔁', title: 'B2-Wiederholer-Paket: gezielt zum zweiten Versuch', level: 'B2', target: 'DTB B2', price: '14,90 €', buy: 'https://www.checkout-ds24.com/product/742176',
    desc: 'Für alle, die die B2-Prüfung wiederholen. Typische Gründe fürs Nichtbestehen, ein 4-Wochen-Plan, Grammatik-Schwerpunkte für B2 und Training für die schriftlichen und mündlichen Teile – mit Lösungen.',
    contents: ['Selbsttest: Wo liegen meine Lücken?', '4-Wochen-Lernplan zum Abhaken', 'Grammatik B2: Passiv, Konnektoren, Nomen-Verb-Verbindungen', 'Schreib- und Sprechtraining mit Mustern'] },
  { id: 'lid-lernheft', pages: 47, img: 'assets/pakete/lid-lernheft.jpg', preview: 'material/leseproben/lid-lernheft.pdf', group: 'lernende', icon: '🇩🇪', title: 'Leben in Deutschland: Lernheft – 300 Fragen + 10 Fragen NRW', level: 'A2–B1', target: 'Orientierungskurs / Einbürgerung', price: '7,90 €', buy: 'https://www.checkout-ds24.com/product/742179',
    desc: 'Alle 300 allgemeinen Fragen und die 10 Fragen für NRW zum Ausdrucken – mit markierter Lösung, Lernplan für 10 Tage und Checkboxen für deinen Fortschritt. Ideal zum Lernen ohne Handy.',
    contents: ['300 allgemeine + 10 NRW-Fragen mit markierter Lösung', 'Lernplan: 10 Tage, 31 Fragen pro Tag', 'Abhak-Kästchen für jede Frage', 'Wichtige Begriffe einfach erklärt'],
    note: 'Quelle der Fragen: Gesamtfragenkatalog zum Test „Leben in Deutschland“ und zum Einbürgerungstest, herausgegeben vom Bundesamt für Migration und Flüchtlinge (BAMF). Bezahlt wird die Aufbereitung (Lernplan, Erklärungen, Layout). Das Lernheft ist ein privates, unabhängiges Angebot. Es wird nicht vom BAMF unterstützt und nicht im Auftrag des BAMF oder der Bundesrepublik Deutschland erstellt.' },
  { id: 'lehrerpaket-16-stunden', pages: 123, img: 'assets/pakete/lehrerpaket-16-stunden.jpg', preview: 'material/leseproben/lehrerpaket-16-stunden.pdf', group: 'lehrende', icon: '🧑‍🏫', title: 'Lehrerpaket: 16 fertige Unterrichtsstunden A1–A2', level: 'A1–A2', target: 'für Lehrkräfte', price: '29,90 €', buy: 'https://www.checkout-ds24.com/product/742182',
    desc: '16 erprobte Unterrichtsstunden aus dem Integrationskurs – mit Lehrerblatt, Ablauf mit Zeiten, eigenem Kahoot-Quiz pro Stunde, Übungen und Lösungen. Sofort einsetzbar im Präsenz- oder Online-Unterricht.',
    contents: ['16 Lehrerblätter: Lernziele, Ablauf, Sozialformen', '16 Kahoot-Quiz mit je 9 Fragen und Bildern (Link + QR-Code)', 'Arbeitsblätter mit Regeln, Übungen und Lösungen', 'Kopierrecht für den eigenen Unterricht'] },
  { id: 'lehrer-briefe-dtz', pages: 57, img: 'assets/pakete/lehrer-briefe-dtz.jpg', preview: 'material/leseproben/lehrer-briefe-dtz.pdf', group: 'lehrende', icon: '✉️', title: 'Lehrerpaket: Briefe schreiben DTZ', level: 'A2–B1', target: 'für Lehrkräfte', price: '19,90 €', buy: 'https://www.checkout-ds24.com/product/742186',
    desc: 'Alles für den Schreibunterricht zur DTZ-Vorbereitung: 5 fertige Unterrichtseinheiten à 90 Minuten, Kopiervorlagen, 20 Schreibaufgaben mit Musterlösung und ein Korrekturraster – geschrieben von einem lizenzierten DTZ-Prüfer.',
    contents: ['5 Unterrichtseinheiten mit Ablaufplan', '18 Kopiervorlagen: Redemittel-Karten, Lückentexte, Fehlertexte', '20 Schreibaufgaben mit Musterlösung', 'Korrekturraster, Korrekturzeichen, Peer-Feedback-Bogen'] },
  { id: 'lehrer-briefe-dtb-b2', pages: 54, img: 'assets/pakete/lehrer-briefe-dtb-b2.jpg', preview: 'material/leseproben/lehrer-briefe-dtb-b2.pdf', group: 'lehrende', icon: '💼', title: 'Lehrerpaket: E-Mails im Beruf – DTB B2', level: 'B1–B2', target: 'für Lehrkräfte', price: '19,90 €', buy: 'https://www.checkout-ds24.com/product/742188',
    desc: 'Schreiben im Berufssprachkurs: Beschwerden beantworten, interne E-Mails, Stellungnahmen. 5 Unterrichtseinheiten, Kopiervorlagen und 16 Aufgaben mit Musterlösung – von einem DTB-Prüfenden entwickelt.',
    contents: ['5 Unterrichtseinheiten à 90 Minuten', 'Register-Training und Auftrag-Analyse', '16 Aufgaben (E-Mail und Forumsbeitrag) mit Musterlösung', 'Korrekturraster und Peer-Feedback'] },
  { id: 'lehrer-sprechen-dtz', pages: 24, img: 'assets/pakete/lehrer-sprechen-dtz.jpg', preview: 'material/leseproben/lehrer-sprechen-dtz.pdf', group: 'lehrende', icon: '🗣️', title: 'Lehrerpaket: Sprechen DTZ – Kärtchen und Rollenspiele', level: 'A2–B1', target: 'für Lehrkräfte', price: '24,90 €', buy: 'https://www.checkout-ds24.com/product/760163',
    desc: 'Freies Sprechen für die mündliche DTZ-Prüfung trainieren: 5 fertige Unterrichtseinheiten à 90 Minuten und Kopiervorlagen zum Ausschneiden – Redemittel-Karten, Fragekarten, Erfahrungs- und Planungskarten, Rollenspiele mit Karte A und B, Sprechspiele und ein Beobachtungsbogen. Mit Musterlösungen und Musterdialogen – von einem lizenzierten DTZ-Prüfer.',
    contents: ['5 Unterrichtseinheiten mit Ablaufplan (Sich vorstellen, Erfahrungen, Planen, Rollenspiele, Simulation)', '24 Redemittel-Karten und 30 Fragekarten „Sich vorstellen“', '12 Erfahrungskarten (A2/B1-Fragen) und 12 Planungskarten', '10 Alltagsrollenspiele mit Karte A und B', 'Sprechspiele, Beobachtungsbogen, Selbsteinschätzung', 'Musterlösungen, Mustervorstellungen A2/B1 und Musterdialoge'] },
  { id: 'lehrer-hoeren-lesen-dtz', pages: 19, img: 'assets/pakete/lehrer-hoeren-lesen-dtz.jpg', preview: 'material/leseproben/lehrer-hoeren-lesen-dtz.pdf', group: 'lehrende', icon: '🎧', title: 'Lehrerpaket: Hören und Lesen DTZ – Strategien, Hörtexte und Lesetexte', level: 'A2–B1', target: 'für Lehrkräfte', price: '19,90 €', buy: 'https://www.checkout-ds24.com/product/760221',
    desc: 'Hören und Lesen für den DTZ gezielt trainieren: 5 fertige Unterrichtseinheiten à 90 Minuten, 16 Hörtexte zum Vorlesen (Ansagen, Gespräche, Meinungen), Lesetexte mit Wegweiser, Anzeigen, Mitteilungen und Lückentext, 12 Strategiekarten, Spiele und Fehlerprotokoll – mit allen Lösungen. Von einem lizenzierten DTZ-Prüfer.',
    contents: ['5 Unterrichtseinheiten mit Ablaufplan (Ansagen, Gespräche, Wegweiser und Anzeigen, Briefe, Simulation)', '16 Hörtexte zum Vorlesen mit Aufgabenblättern', 'Lesetexte: Wegweiser, 8 Anzeigen, Mitteilungen, Lückentext-Brief', '12 Strategiekarten und 4 Spiele', 'Antwortbogen, Fehlerprotokoll, Selbsteinschätzung', 'Alle Lösungen mit Begründung und typische Fallen'] },
  { id: 'lehrer-bewerten-dtz', pages: 54, img: 'assets/pakete/lehrer-bewerten-dtz.jpg', preview: 'material/leseproben/lehrer-bewerten-dtz.pdf', group: 'lehrende', icon: '🔎', title: 'Lehrerpaket: DTZ-Leistungen einschätzen – 12 Texte und 10 Gespräche mit Kommentar', level: 'A2–B1', target: 'für Lehrkräfte', price: '24,90 €', buy: null, order: 'https://www.checkout-ds24.com/product/806266',
    desc: 'Ist das schon B1 oder noch A2? Üben Sie das Einschätzen von Texten und Gesprächen für die DTZ-Vorbereitung: erst selbst beurteilen, dann mit dem Kommentar vergleichen. Alle Beispiele sind erfunden, viele liegen nah an der Grenze zwischen A2 und B1. Dazu Bögen, Satzbausteine und zwei fertige Unterrichtsentwürfe. Übungseinschätzungen, keine offizielle Bewertung.',
    contents: ['12 erfundene Lernertexte zu 3 Schreibaufgaben mit Einschätzungsfeld und Kommentar', '10 Gesprächsmitschriften zu allen drei Teilen mit Kommentar', 'Kriterien und Punkte einfach erklärt, mit der Regel seit 1. November 2026', '10 Grenzfälle A2/B1 als Frage und Antwort', '24 Satzbausteine und 2 Beispiele für Rückmeldungen', '2 Unterrichtsentwürfe à 90 Minuten mit Ablaufplan, dazu 1 Arbeitsblatt', '4 Kopiervorlagen: 2 Einschätzungsbögen, Kursübersicht, Rückmeldebogen'] },
  { id: 'lehrer-lernstand-dtz', pages: 53, img: 'assets/pakete/lehrer-lernstand-dtz.jpg', preview: 'material/leseproben/lehrer-lernstand-dtz.pdf', group: 'lehrende', icon: '📊', title: 'Lehrerpaket: Lernstand DTZ – 3 Kurztests mit Auswertung und Förderplan', level: 'A2–B1', target: 'für Lehrkräfte', price: '24,90 €', buy: 'https://www.checkout-ds24.com/product/806267',
    desc: 'Sehen, was im Kurs noch fehlt, und gezielt üben: 3 Kurztests à 45 Minuten für Start, Mitte und die Zeit vor der Anmeldung. Die Kursübersicht zeigt die Lücken, zu jeder Lücke gibt es einen fertigen 20-Minuten-Förderblock mit Arbeitsblatt. Mit allen Lösungen, Sprech-Checks und Leitfaden für das Beratungsgespräch. Von einem lizenzierten DTZ-Prüfer.',
    contents: ['3 gleich gebaute Kurztests (A, B, C) à 45 Minuten: Hören, Lesen, Lückenbrief, Schreiben', '21 Hörtexte zum Vorlesen (keine Tonaufnahmen)', 'Lösungen mit Begründung, typischen Fallen und Beispieltext zum Schreiben', '3 Sprech-Checks à 5 Minuten mit Karten und Beobachtungsbogen', 'Auswertungsbogen und Kursübersicht für 20 Personen, dazu ein ausgefülltes Beispiel', 'Fördermatrix mit 12 Teilfertigkeiten: von der Aufgabe direkt zum passenden Förderblock', '12 Förderblöcke à 20 Minuten mit Arbeitsblatt und Lösungen', 'Leitfaden für das Beratungsgespräch vor der Anmeldung mit 4 Fallbeispielen'] },
  { id: 'lehrer-drei-niveaus-dtz', pages: 58, img: 'assets/pakete/lehrer-drei-niveaus-dtz.jpg', preview: 'material/leseproben/lehrer-drei-niveaus-dtz.pdf', group: 'lehrende', icon: '🧩', title: 'Lehrerpaket: Ein Thema, drei Niveaus – 8 DTZ-Stunden für gemischte Kurse', level: 'A2–B1', target: 'für Lehrkräfte', price: '24,90 €', buy: 'https://www.checkout-ds24.com/product/806268',
    desc: 'Problem: In einem Kurs sitzen Teilnehmende, die A2 noch nicht sicher können, neben Teilnehmenden, die fast B1 können. Eine Aufgabe ist für die einen zu schwer, für die anderen zu leicht. Hier bekommen Sie 8 fertige Stunden à 90 Minuten: gleiches Thema, gleiche Situation, drei Arbeitsblätter (leicht, mittel, schwer) und am Ende eine Aufgabe, bei der alle zusammenarbeiten.',
    contents: ['8 Lehrerblätter mit Lernzielen, Ablauf (90 Minuten) und Tafelwörtern', '24 Arbeitsblätter: jedes Thema in drei Stufen, mit 24 eigenen Lesetexten', '72 Übungen: Lesen, Grammatik, Schreiben oder Sprechen', '8 gemeinsame Aufgaben mit je drei Infokarten zum Ausschneiden', 'Lösungen und Beispiellösungen zu allen Arbeitsblättern', '12 Hilfekarten, 8 Zusatzaufgaben, Rollenkarten, Selbsteinschätzung und Kursplan', 'Kopierrecht für den eigenen Unterricht (eine Lehrkraft)'] },
  { id: 'lehrer-hoeren-beruf', pages: 60, img: 'assets/pakete/lehrer-hoeren-beruf.jpg', preview: 'material/leseproben/lehrer-hoeren-beruf.pdf', group: 'lehrende', icon: '🎧', title: 'Lehrerpaket: Hören im Beruf B1–B2 – 6 fertige Stunden mit Ton', level: 'B1–B2', target: 'für Lehrkräfte', price: '24,90 €', buy: null, order: 'https://www.checkout-ds24.com/product/808336',
    desc: 'Problem: Für den Berufssprachkurs fehlen oft kurze Hörtexte aus dem echten Arbeitsalltag, und im Kurs sitzen B1 und B2 zusammen. Hier bekommen Sie 6 fertige Stunden à 90 Minuten mit 12 Hörtexten: Alle hören denselben Text, aber jedes Niveau bekommt ein eigenes Arbeitsblatt. Den Ton hören Sie online per QR-Code. Dafür brauchen Sie Internet. Die Texte werden von KI-Stimmen gesprochen.',
    contents: ['6 Verlaufspläne (je 90 Minuten) mit Lernzielen, Tafelwörtern und Tipps', '12 Hörtexte online, per QR-Code oder Adresse (KI-Stimmen, Internet nötig)', '24 Arbeitsblätter als Kopiervorlage: zu jedem Hörtext eines für B1 und eines für B2', '5 Seiten mit Rollenkarten und eine Simulation für Vierergruppen, mit Redemitteln', 'Lösungen zu allen Aufgaben, bei Höraufgaben mit Beleg aus dem Hörtext', 'Alle 12 Transkripte zum Mitlesen oder Vorlesen', 'Kopierrecht für den eigenen Unterricht (eine Lehrkraft)'] }
];

/* Zulassungen und Nachweise (Bilder in assets/nachweise, persönliche Daten geschwärzt) */
DM.teacher.music = 'https://www.youtube.com/@PrudnikauMusic';
DM.credentials = [
  { id: 'dtz-pruefer', icon: '🎙', kind: 'Prüferlizenz', title: 'DTZ-Prüfer', org: 'g.a.s.t. · Deutsch-Test für Zuwanderer', desc: 'Lizenz zur Abnahme und Bewertung der mündlichen DTZ-Prüfung (A2/B1).' },
  { id: 'telc-pruefer', icon: '📝', kind: 'Prüferlizenzen', title: 'telc Deutsch B1–B2 und DTB B2–C1', org: 'telc gGmbH', desc: 'Prüferlizenz telc Deutsch B1–B2 und Prüfendenlizenz DTB (Deutsch-Test für den Beruf) B2–C1.' },
  { id: 'bamf-integrationskurs', icon: '🏛', kind: 'Zulassung BAMF', title: 'Lehrkraft in Integrationskursen', org: 'Bundesamt für Migration und Flüchtlinge', desc: 'Zulassung zur Lehrtätigkeit in Integrationskursen nach § 15 IntV.' },
  { id: 'bamf-berufssprachkurs', icon: '💼', kind: 'Zulassung BAMF', title: 'Berufssprachkurse bis C2', org: 'Bundesamt für Migration und Flüchtlinge', desc: 'Erweiterung der Zulassung auf Berufssprachkurse (DeuFöV) bis Sprachniveau C2.' },
  { id: 'master-germanistik', icon: '🎓', kind: 'Studium', title: 'Master of Arts Germanistik', org: 'Ruhr-Universität Bochum', desc: 'Masterarbeit über linguistische Aspekte des deutsch-russischen Sprachkontakts.' },
  { id: 'nlp-practitioner', icon: '🧠', kind: 'Weiterbildung', title: 'NLP-Practitioner (DVNLP)', org: 'Mea Voß Seminare', desc: 'Kommunikation und Lernbegleitung: 145 Stunden Ausbildung nach DVNLP-Richtlinien.' }
];

/* Besucherstatistik (Cloudflare Web Analytics, ohne Cookies). Token aus dem Cloudflare-Dashboard eintragen – leer = aus. */
DM.analytics = { cloudflareToken: '5baa2db512e542b7b389b4a14fd188aa' };

/* Bücher bei Amazon (Taschenbücher über KDP).
   Ein Buch erscheint auf der Website erst, wenn amazon = Link zur Amazon-Produktseite eingetragen ist.
   price = Preis auf Amazon.de als Text. */
DM.books = [
  { id: 'dtz-schreiben', img: 'assets/buecher/dtz-schreiben.jpg?v=2', title: 'DTZ Schreiben A2–B1 – Das Übungsbuch', level: 'A2–B1', target: 'DTZ', pages: 78, price: '12,99 €', amazon: 'https://www.amazon.de/dp/B0HNTX6KSF',
    desc: '30 Prüfungsaufgaben im Stil des Deutsch-Tests für Zuwanderer mit Schreiblinien direkt im Buch, 30 Musterbriefen, Redemitteln und einem 30-Tage-Lernplan.' },
  { id: 'dtz-lesen', img: 'assets/buecher/dtz-lesen.jpg?v=2', title: 'DTZ Lesen A2–B1 – Das Übungsbuch', level: 'A2–B1', target: 'DTZ', pages: 50, price: '11,99 €', amazon: 'https://www.amazon.de/dp/B0HNTP3TMP',
    desc: '4 komplette Lesetests im Prüfungsformat mit 100 Aufgaben, Strategien für jeden Teil, Lösungen mit Erklärungen und Prüfungswortschatz.' },
  { id: 'dtz-sprechen-uk', img: 'assets/buecher/dtz-sprechen-uk.jpg', title: 'DTZ Sprechen A2–B1 – Das Übungsbuch (Deutsch – Українська)', level: 'A2–B1', target: 'DTZ', pages: 187, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HV2M2JVV?tag=deutschmitden-21',
    desc: 'Alle drei Teile der mündlichen Prüfung: sich vorstellen, 18 Fotopaare, 18 Planungsaufgaben und 3 komplette Prüfungen – mit Musterantworten, Redemitteln und Erklärungen auf Deutsch und Ukrainisch.' },
  { id: 'dtz-sprechen-ar', img: 'assets/buecher/dtz-sprechen-ar.jpg', title: 'DTZ Sprechen A2–B1 – Das Übungsbuch (Deutsch – العربية)', level: 'A2–B1', target: 'DTZ', pages: 187, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HXYLQ4CR',
    desc: 'Alle drei Teile der mündlichen Prüfung: sich vorstellen, 18 Fotopaare, 18 Planungsaufgaben und 3 komplette Prüfungen – mit Musterantworten, Redemitteln und Erklärungen auf Deutsch und Arabisch.' },
  { id: 'dtz-sprechen-fa', img: 'assets/buecher/dtz-sprechen-fa.jpg', title: 'DTZ Sprechen A2–B1 – Das Übungsbuch (Deutsch – فارسی)', level: 'A2–B1', target: 'DTZ', pages: 190, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HXYMPC3J',
    desc: 'Alle drei Teile der mündlichen Prüfung: sich vorstellen, 18 Fotopaare, 18 Planungsaufgaben und 3 komplette Prüfungen – mit Musterantworten, Redemitteln und Erklärungen auf Deutsch und Persisch.' },
  { id: 'dtb-b2-lesen', img: 'assets/buecher/dtb-b2-lesen.jpg?v=2', title: 'DTB B2 Lesen – Das Übungsbuch', level: 'B2', target: 'DTB B2', pages: 46, price: '12,99 €', amazon: '',
    desc: '4 komplette Lesetests mit 72 Aufgaben aus Logistik, Pflege, Gastronomie und Büro – mit Strategien, Lösungen und Wortschatz Beruf.' },
  { id: 'dtb-b2-schreiben', img: 'assets/buecher/dtb-b2-schreiben.jpg?v=2', title: 'DTB B2 Schreiben – Das Übungsbuch', level: 'B2', target: 'DTB B2', pages: 76, price: '14,99 €', amazon: '',
    desc: 'Kundenbeschwerden beantworten, Forumsbeiträge, Telefonnotizen und Sprachbausteine – mit allen Musterlösungen, Redemitteln und Checklisten.' },
  { id: 'wortschatz-uk', img: 'assets/buecher/wortschatz-uk.jpg', title: 'Deutscher Wortschatz nach Themen – Deutsch–Ukrainisch', level: 'A1–B1', target: 'Alltag & Beruf', pages: 150, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HP89B351',
    desc: 'Rund 700 wichtige Wörter in 24 Themen – von Wohnen und Einkaufen bis Amt, Arbeit und Gesundheit. Jedes Wort mit Artikel, Plural, Übersetzung ins Ukrainische und Beispielsatz, dazu Dialoge und Übungen.' },
  { id: 'wortschatz-ru', img: 'assets/buecher/wortschatz-ru.jpg?v=2', title: 'Deutscher Wortschatz nach Themen – Deutsch–Russisch', level: 'A1–B1', target: 'Alltag & Beruf', pages: 150, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HQ5BZG93',
    desc: 'Rund 700 wichtige Wörter in 24 Themen – von Wohnen und Einkaufen bis Amt, Arbeit und Gesundheit. Jedes Wort mit Artikel, Plural, Übersetzung ins Russische und Beispielsatz, dazu Dialoge und Übungen.' },
  { id: 'wortschatz-ar', img: 'assets/buecher/wortschatz-ar.jpg', title: 'Deutscher Wortschatz nach Themen – Deutsch–Arabisch', level: 'A1–B1', target: 'Alltag & Beruf', pages: 156, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HP8FLQS7',
    desc: 'Rund 700 wichtige Wörter in 24 Themen – von Wohnen und Einkaufen bis Amt, Arbeit und Gesundheit. Jedes Wort mit Artikel, Plural, Übersetzung ins Arabische und Beispielsatz, dazu Dialoge und Übungen.' },
  { id: 'wortschatz-tr', img: 'assets/buecher/wortschatz-tr.jpg?v=2', title: 'Deutscher Wortschatz nach Themen – Deutsch–Türkisch', level: 'A1–B1', target: 'Alltag & Beruf', pages: 150, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HQ5NVBQL',
    desc: 'Rund 700 wichtige Wörter in 24 Themen – von Wohnen und Einkaufen bis Amt, Arbeit und Gesundheit. Jedes Wort mit Artikel, Plural, Übersetzung ins Türkische und Beispielsatz, dazu Dialoge und Übungen.' },
  { id: 'wortschatz-fa', img: 'assets/buecher/wortschatz-fa.jpg?v=2', title: 'Deutscher Wortschatz nach Themen – Deutsch–Persisch', level: 'A1–B1', target: 'Alltag & Beruf', pages: 156, price: '16,99 €', amazon: '',
    desc: 'Rund 700 wichtige Wörter in 24 Themen – von Wohnen und Einkaufen bis Amt, Arbeit und Gesundheit. Jedes Wort mit Artikel, Plural, Übersetzung ins Persische und Beispielsatz, dazu Dialoge und Übungen.' },
  { id: 'wortschatz-en', img: 'assets/buecher/wortschatz-en.jpg?v=2', title: 'Deutscher Wortschatz nach Themen – Deutsch–Englisch', level: 'A1–B1', target: 'Alltag & Beruf', pages: 150, price: '16,99 €', amazon: '',
    desc: 'Rund 700 wichtige Wörter in 24 Themen – von Wohnen und Einkaufen bis Amt, Arbeit und Gesundheit. Jedes Wort mit Artikel, Plural, Übersetzung ins Englische und Beispielsatz, dazu Dialoge und Übungen.' },
  { id: 'mikula-uk', img: 'assets/buecher/mikula-uk.jpg?v=2', title: 'Mikula sucht den Weg nach Hause – Deutsch–Ukrainisch', level: 'A1–B1', target: 'Alltag & DTZ', pages: 217, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HQY8C8RF',
    desc: 'Mikula kommt aus dem Jahr 1024 und muss im Deutschland von heute zurechtkommen. 6 Stationen aus dem Alltag, jede Geschichte in A1, A2 und B1, über 180 Übungen mit Lösungen und Hörtexte per QR-Code. Anleitungen und Grammatik auf Ukrainisch.' },
  { id: 'mikula-ar', img: 'assets/buecher/mikula-ar.jpg?v=2', title: 'Mikula sucht den Weg nach Hause – Deutsch–Arabisch', level: 'A1–B1', target: 'Alltag & DTZ', pages: 232, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HQY345BC',
    desc: 'Mikula kommt aus dem Jahr 1024 und muss im Deutschland von heute zurechtkommen. 6 Stationen aus dem Alltag, jede Geschichte in A1, A2 und B1, über 180 Übungen mit Lösungen und Hörtexte per QR-Code. Anleitungen und Grammatik auf Arabisch.' },
  { id: 'mikula-ru', img: 'assets/buecher/mikula-ru.jpg?v=2', title: 'Mikula sucht den Weg nach Hause – Deutsch–Russisch', level: 'A1–B1', target: 'Alltag & DTZ', pages: 211, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HS3N6NYG',
    desc: 'Mikula kommt aus dem Jahr 1024 und muss im Deutschland von heute zurechtkommen. 6 Stationen aus dem Alltag, jede Geschichte in A1, A2 und B1, über 180 Übungen mit Lösungen und Hörtexte per QR-Code. Anleitungen und Grammatik auf Russisch.' },
  { id: 'mikula-tr', img: 'assets/buecher/mikula-tr.jpg?v=2', title: 'Mikula sucht den Weg nach Hause – Deutsch–Türkisch', level: 'A1–B1', target: 'Alltag & DTZ', pages: 219, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HS3GLBSH',
    desc: 'Mikula kommt aus dem Jahr 1024 und muss im Deutschland von heute zurechtkommen. 6 Stationen aus dem Alltag, jede Geschichte in A1, A2 und B1, über 180 Übungen mit Lösungen und Hörtexte per QR-Code. Anleitungen und Grammatik auf Türkisch.' },
  { id: 'mikula-fa', img: 'assets/buecher/mikula-fa.jpg', title: 'Mikula sucht den Weg nach Hause – Deutsch–Persisch', level: 'A1–B1', target: 'Alltag & DTZ', pages: 225, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HSW8RG2N',
    desc: 'Mikula kommt aus dem Jahr 1024 und muss im Deutschland von heute zurechtkommen. 6 Stationen aus dem Alltag, jede Geschichte in A1, A2 und B1, über 180 Übungen mit Lösungen und Hörtexte per QR-Code. Anleitungen und Grammatik auf Persisch.' },
  { id: 'mikula-en', img: 'assets/buecher/mikula-en.jpg', title: 'Mikula sucht den Weg nach Hause – Deutsch–Englisch', level: 'A1–B1', target: 'Alltag & DTZ', pages: 219, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HSWGKSZW',
    desc: 'Mikula kommt aus dem Jahr 1024 und muss im Deutschland von heute zurechtkommen. 6 Stationen aus dem Alltag, jede Geschichte in A1, A2 und B1, über 180 Übungen mit Lösungen und Hörtexte per QR-Code. Anleitungen und Grammatik auf Englisch.' },
  { id: 'mikula-es', img: 'assets/buecher/mikula-es.jpg', title: 'Mikula sucht den Weg nach Hause – Deutsch–Spanisch', level: 'A1–B1', target: 'Alltag & DTZ', pages: 219, price: '16,99 €', amazon: 'https://www.amazon.de/dp/B0HVXXSNK9',
    desc: 'Mikula kommt aus dem Jahr 1024 und muss im Deutschland von heute zurechtkommen. 6 Stationen aus dem Alltag, jede Geschichte in A1, A2 und B1, über 180 Übungen mit Lösungen und Hörtexte per QR-Code. Anleitungen und Grammatik auf Spanisch.' },
  { id: 'satzlexikon-ru', img: 'assets/buecher/satzlexikon-ru.jpg', title: 'Das große Satzlexikon Deutsch – Russisch', level: 'A1–C1', target: 'Alltag, Amt & Beruf', pages: 362, price: '25,00 €', amazon: 'https://www.amazon.de/dp/B0HV2FBYL7?tag=deutschmitden-21',
    desc: '5.000 Sätze aus 50 Themen für Alltag, Amt und Beruf – von A1 bis C1, Schlüsselwörter fett, russische Übersetzung neben jedem Satz und Mini-Dialoge zum Üben.' },
  { id: 'satzlexikon-ar', img: 'assets/buecher/satzlexikon-ar.jpg', title: 'Das große Satzlexikon Deutsch – Arabisch', level: 'A1–C1', target: 'Alltag, Amt & Beruf', pages: 354, price: '25,00 €', amazon: 'https://www.amazon.de/dp/B0HVY5DWFC',
    desc: '5.000 Sätze aus 50 Themen für Alltag, Amt und Beruf – von A1 bis C1, Schlüsselwörter fett, arabische Übersetzung neben jedem Satz und Mini-Dialoge zum Üben.' },
  { id: 'satzlexikon-uk', img: 'assets/buecher/satzlexikon-uk.jpg', title: 'Das große Satzlexikon Deutsch – Ukrainisch', level: 'A1–C1', target: 'Alltag, Amt & Beruf', pages: 360, price: '25,00 €', amazon: 'https://www.amazon.de/dp/B0HX11GCF9',
    desc: '5.000 Sätze aus 50 Themen für Alltag, Amt und Beruf – von A1 bis C1, Schlüsselwörter fett, ukrainische Übersetzung neben jedem Satz und Mini-Dialoge zum Üben.' },
  { id: 'satzlexikon-tr', img: 'assets/buecher/satzlexikon-tr.jpg', title: 'Das große Satzlexikon Deutsch – Türkisch', level: 'A1–C1', target: 'Alltag, Amt & Beruf', pages: 352, price: '25,00 €', amazon: 'https://www.amazon.de/dp/B0HX13CWND',
    desc: '5.000 Sätze aus 50 Themen für Alltag, Amt und Beruf – von A1 bis C1, Schlüsselwörter fett, türkische Übersetzung neben jedem Satz und Mini-Dialoge zum Üben.' },
];

/* Buch-Empfehlungen anderer Verlage (unter „Meine Übungsbücher“, nach Kategorie gruppiert).
   amazon = schlichter Produktlink amazon.de/dp/ASIN – den Partner-Tag ergänzt affiliate.js. Keine Amazon-Bilder (Partnerbedingungen). */
DM.bookTips = [
  { cat: 'DTZ', title: 'Mit Erfolg zum Deutsch-Test für Zuwanderer A2–B1', publisher: 'Klett', amazon: 'https://www.amazon.de/dp/3126768636', why: 'Übungs- und Testbuch mit kompletten Modelltests – der Klassiker im Integrationskurs.' },
  { cat: 'DTZ', title: 'Fit für den Deutsch-Test für Zuwanderer A2–B1', publisher: 'Hueber', amazon: 'https://www.amazon.de/dp/3191516891', why: 'Strategien und Training für jeden Prüfungsteil, gut zum Selbstlernen.' },
  { cat: 'telc / DTB B2', title: 'Mit Erfolg zum Deutsch-Test für den Beruf B2 – Testbuch', publisher: 'Klett', amazon: 'https://www.amazon.de/dp/3126768326', why: 'Modelltests im echten DTB-Format mit Audios.' },
  { cat: 'telc / DTB B2', title: 'Prüfungstraining DaF B2 – Deutsch-Test für den Beruf', publisher: 'Cornelsen', amazon: 'https://www.amazon.de/dp/3061212744', why: 'Übungsbuch mit Lösungen und Audios, ideal für Berufssprachkurse.' },
  { cat: 'Grammatik', title: 'Grammatik aktiv A1–B1', publisher: 'Cornelsen', amazon: 'https://www.amazon.de/dp/3061229647', why: 'Kurze Erklärungen, viele Übungen – passt genau zu A1 bis B1.' },
  { cat: 'Grammatik', title: 'Lehr- und Übungsbuch der deutschen Grammatik – aktuell', publisher: 'Hueber', amazon: 'https://www.amazon.de/dp/3193072559', why: 'Das Standardwerk für B1 bis C1 zum Nachschlagen und Üben.' },
  { cat: 'Wortschatz', title: 'Großer Lernwortschatz Deutsch als Fremdsprache', publisher: 'Hueber', amazon: 'https://www.amazon.de/dp/3190074720', why: 'Rund 15.000 Wörter nach Themen, mit Beispielsätzen.' },
  { cat: 'Wortschatz', title: 'Langenscheidt Grundwortschatz Deutsch als Fremdsprache', publisher: 'Langenscheidt', amazon: 'https://www.amazon.de/dp/312563184X', why: 'Die wichtigsten Wörter für den Anfang, mit Audio-Download.' }
];
