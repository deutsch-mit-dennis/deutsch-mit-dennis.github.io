/* Vocational German B2 (route #beruf-b2), topics of the BAMF vocational course B2. Rendered by grammatik.js (area "beruf"),
   readable pages /beruf-b2/<id>/ by tools/make-learn-pages.py. Same item format as grammatik-data.js, plus mc.text = short work text.
   Progress is stored per item INDEX: never insert or reorder items of a live topic, append new ones at the end. */
window.DMBerufB2 = [
{
 "id": "bewerbung",
 "level": "B2",
 "icon": "💼",
 "title": "Bewerbung und Vorstellungsgespräch",
 "kurz": "Du lernst wichtige Wörter und Sätze für deine Bewerbung. Du übst auch, wie du im Vorstellungsgespräch höflich und sicher antwortest.",
 "tabelle": {
  "head": [
   "Wort oder Ausdruck",
   "Das bedeutet es"
  ],
  "rows": [
   [
    "das Anschreiben",
    "der Brief, in dem man sagt, warum man zur Stelle passt"
   ],
   [
    "sich um eine Stelle bewerben",
    "einer Firma schreiben, dass man dort arbeiten möchte"
   ],
   [
    "über Kenntnisse verfügen",
    "etwas gut können oder wissen (formell)"
   ],
   [
    "die Gehaltsvorstellung",
    "so viel Geld möchte man verdienen"
   ],
   [
    "zur Verfügung stehen",
    "bereit sein und Zeit haben"
   ],
   [
    "einen guten Eindruck hinterlassen",
    "so auftreten, dass andere später gut über einen denken"
   ],
   [
    "die Zusage",
    "die Antwort: Ja, man bekommt die Stelle"
   ],
   [
    "die Absage",
    "die Antwort: Nein, man bekommt die Stelle nicht"
   ]
  ]
 },
 "beispiele": [
  "Mit großem Interesse *habe ich Ihre Stellenanzeige gelesen*.",
  "*Ich verfüge über* mehrere Jahre Berufserfahrung im Verkauf.",
  "*Zu meinen Aufgaben gehörte* die Betreuung der Kundschaft.",
  "*Ich könnte* ab dem 1. Mai bei Ihnen *anfangen*.",
  "*Dürfte ich fragen*, wie die Einarbeitung abläuft?",
  "*Über eine Einladung* zu einem Gespräch *würde ich mich sehr freuen*."
 ],
 "fehler": [
  [
   "Hiermit bewerbe ich mich als ein Koch.",
   "Hiermit bewerbe ich mich als Koch.",
   "Nach „als“ steht der Beruf ohne Artikel."
  ],
  [
   "Ich habe drei Jahren im Verkauf gearbeitet.",
   "Ich habe drei Jahre im Verkauf gearbeitet.",
   "Eine Zeitdauer ohne Präposition steht im Akkusativ: drei Jahre."
  ],
  [
   "Ich bin sehr interessiert für die Stelle.",
   "Ich bin sehr an der Stelle interessiert.",
   "Es heißt „interessiert sein an“ + Dativ."
  ]
 ],
 "faq": [
  [
   "Wie beginne ich ein Bewerbungsschreiben auf Deutsch?",
   "Zum Beispiel so: „Mit großem Interesse habe ich Ihre Stellenanzeige gelesen.“ Danach schreibst du, was du kannst: „Ich verfüge über mehrere Jahre Berufserfahrung im Verkauf.“"
  ],
  [
   "Was kann ich im Vorstellungsgespräch höflich fragen?",
   "Gut ist eine indirekte Frage: „Dürfte ich fragen, wie die Einarbeitung abläuft?“ Das klingt höflicher als eine direkte Frage."
  ]
 ],
 "items": [
  {"t":"mc","q":"Sie schreiben an eine Großküche. Welcher Satz ist richtig?","opts":["Ich bewerbe mich um die Stelle als Beikoch.","Ich bewerbe mich an die Stelle als Beikoch.","Ich bewerbe mir die Stelle als Beikoch."],"a":0,"why":"Das Verb heißt „sich bewerben um“ + Akkusativ.","step":1},
  {"t":"mc","q":"Die Personalleiterin begrüßt Sie: „Schön, dass Sie da sind! Haben Sie gut zu uns gefunden?“ Was antworten Sie am besten?","opts":["Ja, danke, Ihre Wegbeschreibung war sehr hilfreich.","Ja, ich habe die Stelle im Internet gefunden.","Nein, Ihre Firma liegt wirklich sehr ungünstig."],"a":0,"why":"Die Frage meint den Weg zur Firma, und eine kurze, freundliche Antwort ist ein guter Anfang.","step":1},
  {"t":"gap","q":"Ich ___ über gute Kenntnisse in der Lagerverwaltung. (Verb mit v, formell für: Kenntnisse haben)","a":["verfüge"],"why":"Die feste Verbindung heißt „über Kenntnisse verfügen“.","step":1},
  {"t":"gap","q":"Das Praktikum in der Werkstatt hat mein Interesse ___ diesem Beruf geweckt. (Präposition)","a":["an"],"why":"Das Nomen „Interesse“ steht mit „an“ + Dativ.","step":1},
  {"t":"order","words":["Gern","überzeuge","ich Sie","in einem","persönlichen Gespräch","von meinen Fähigkeiten."],"sol":"Gern überzeuge ich Sie in einem persönlichen Gespräch von meinen Fähigkeiten.","alt":["Gern überzeuge ich Sie von meinen Fähigkeiten in einem persönlichen Gespräch."],"why":"Nach „Gern“ auf Position 1 kommt sofort das Verb, dann das Subjekt.","step":1},
  {"t":"mc","text":"Sehr geehrter Herr Amadou,\nvielen Dank für Ihre Bewerbung als Fachinformatiker. Gern möchten wir Sie persönlich kennenlernen und laden Sie am 14. April um 10:30 Uhr in unsere Zentrale ein. Bitte bestätigen Sie den Termin bis Freitag per E-Mail und bringen Sie Ihre Zeugnisse im Original mit. Sollten Sie verhindert sein, rufen Sie uns bitte an.\nMit freundlichen Grüßen\nLena Vogt","q":"Was soll Herr Amadou bis Freitag tun?","opts":["per E-Mail mitteilen, dass er kommt","seine Zeugnisse per E-Mail schicken","in der Zentrale anrufen und zusagen"],"a":0,"why":"Im Text steht „bestätigen Sie den Termin bis Freitag per E-Mail“; die Zeugnisse bringt er erst zum Gespräch mit.","step":2},
  {"t":"mc","q":"Im Vorstellungsgespräch werden Sie gefragt: „Was fällt Ihnen bei der Arbeit noch schwer?“ Was antworten Sie am besten?","opts":["Vor Gruppen zu sprechen, fällt mir noch schwer. Deshalb übe ich das gerade in einem Kurs.","Eigentlich fällt mir gar nichts schwer. Sonst hätte ich mich hier ja nicht beworben.","Pünktlich anzufangen, fällt mir noch schwer. Aber daran gewöhnen sich die Kollegen meistens."],"a":0,"why":"Gut ist eine ehrliche, kleine Schwäche und ein Satz dazu, was Sie dagegen tun.","step":2},
  {"t":"gap","q":"Die Bewerbungsunterlagen müssen bis zum 30. Juni ___ werden. (einreichen)","a":["eingereicht"],"why":"Passiv mit Modalverb bildet man mit Partizip II + „werden“: eingereicht werden.","step":2},
  {"t":"mc","q":"Sie haben keine Ausbildung in der Pflege, aber drei Jahre Erfahrung. Welcher Satz passt ins Anschreiben?","opts":["Obwohl ich keine Pflegeausbildung habe, verfüge ich über drei Jahre Berufserfahrung.","Weil ich keine Pflegeausbildung habe, verfüge ich über drei Jahre Berufserfahrung.","Damit ich keine Pflegeausbildung habe, verfüge ich über drei Jahre Berufserfahrung."],"a":0,"why":"„Obwohl“ zeigt einen Gegensatz; „weil“ nennt einen Grund und „damit“ ein Ziel.","step":2},
  {"t":"fix","good":"Wegen meiner Berufserfahrung bin ich für die Stelle gut geeignet.","bad":"Wegen meiner Berufserfahrung ich bin für die Stelle gut geeignet.","why":"Das Verb steht im Hauptsatz auf Position 2, also direkt nach „Wegen meiner Berufserfahrung“.","step":2},
  {"t":"order","words":["Falls","Sie","weitere Unterlagen","benötigen,","sende ich","Ihnen diese","gern zu."],"sol":"Falls Sie weitere Unterlagen benötigen, sende ich Ihnen diese gern zu.","why":"Im Nebensatz mit „falls“ steht das Verb am Ende, danach beginnt der Hauptsatz mit dem Verb.","step":2},
  {"t":"mc","text":"Wir suchen zum nächstmöglichen Zeitpunkt eine Verkaufskraft (m/w/d) in Teilzeit, 25 Stunden pro Woche. Sie haben eine abgeschlossene Ausbildung im Einzelhandel oder vergleichbare Berufserfahrung. Die Bereitschaft zur Samstagsarbeit setzen wir voraus. Kenntnisse in einer Fremdsprache sind von Vorteil. Bitte senden Sie uns Ihre vollständigen Unterlagen unter Angabe Ihrer Gehaltsvorstellung.","q":"Was ist laut Anzeige unbedingt nötig?","opts":["Man muss bereit sein, auch samstags zu arbeiten.","Man muss sich in einer Fremdsprache gut verständigen können.","Man muss eine Ausbildung im Einzelhandel haben."],"a":0,"why":"„Setzen wir voraus“ heißt: Das ist Pflicht. Statt der Ausbildung reicht auch Berufserfahrung, und „von Vorteil“ heißt nur: Es hilft.","step":3},
  {"t":"mc","q":"Der Chef einer Werkstatt fragt Sie im Gespräch: „Welche Gehaltsvorstellung haben Sie?“ Was antworten Sie am besten?","opts":["Ich stelle mir 2.900 Euro brutto im Monat vor. Über die Details können wir gern sprechen.","Das Gehalt ist mir nicht so wichtig. Zahlen Sie einfach das, was Sie für richtig halten.","Ich erwarte mindestens 2.900 Euro brutto. Sonst brauchen wir gar nicht weiterzureden."],"a":0,"why":"Eine konkrete Zahl zeigt, dass Sie vorbereitet sind, und der zweite Satz bleibt offen und höflich.","step":3},
  {"t":"gap","q":"Über eine Einladung zu einem Vorstellungsgespräch ___ ich mich sehr freuen. (höflicher Wunsch, Konjunktiv II)","a":["würde"],"why":"Mit „würde“ + Infinitiv klingt der Wunsch am Ende des Anschreibens höflich.","step":3},
  {"t":"fix","good":"Für Rückfragen stehe ich Ihnen gern zur Verfügung.","bad":"Für Rückfragen stehe ich Ihnen gern zu Verfügung.","why":"Die feste Verbindung heißt „zur Verfügung stehen“; „zur“ ist kurz für „zu der“.","step":3},
  {"t":"mc","q":"„Nachdem ich die Ausbildung abgeschlossen hatte, habe ich in einem Hotel gearbeitet.“ Welcher formelle Satz bedeutet dasselbe?","opts":["Nach Abschluss der Ausbildung war ich in einem Hotel tätig.","Vor Abschluss der Ausbildung war ich in einem Hotel tätig.","Zum Abschluss der Ausbildung war ich in einem Hotel tätig."],"a":0,"why":"Im Nominalstil wird „nachdem“ zu „nach“ und „abschließen“ zu „Abschluss“.","step":3}
 ]
},
{
 "id": "arbeitsvertrag",
 "level": "B2",
 "icon": "📝",
 "title": "Arbeitsvertrag und Arbeitszeit",
 "kurz": "Du lernst wichtige Wörter aus dem Arbeitsvertrag. Du übst auch, höflich über Arbeitszeit, Schichten und Überstunden zu sprechen.",
 "tabelle": {
  "head": [
   "Wort oder Ausdruck",
   "Das bedeutet es"
  ],
  "rows": [
   [
    "einen Vertrag abschließen",
    "einen Vertrag mit jemandem machen und unterschreiben"
   ],
   [
    "in Kraft treten",
    "ab einem bestimmten Tag gültig sein"
   ],
   [
    "die Probezeit",
    "die erste Zeit im Betrieb, in der beide Seiten sich kennenlernen"
   ],
   [
    "die Kündigungsfrist",
    "die Zeit zwischen der Kündigung und dem Ende des Vertrags"
   ],
   [
    "das befristete Arbeitsverhältnis",
    "die Arbeit ist nur für eine bestimmte Zeit geplant"
   ],
   [
    "das Bruttogehalt",
    "das Gehalt, bevor Steuern und Versicherungen abgezogen werden"
   ],
   [
    "die Gleitzeit",
    "man kann Anfang und Ende der Arbeit in Grenzen selbst wählen"
   ],
   [
    "Überstunden abbauen",
    "weniger arbeiten, weil man vorher zu viel gearbeitet hat"
   ]
  ]
 },
 "beispiele": [
  "*Könnten Sie mir bitte erklären*, was dieser Absatz bedeutet?",
  "*Ich würde den Vertrag gern* in Ruhe *durchlesen*.",
  "*Mir ist aufgefallen, dass* die Stundenzahl nicht stimmt.",
  "*Wie werden* Überstunden bei Ihnen *vergütet*?",
  "*Wäre es möglich*, die Schicht am Freitag *zu tauschen*?",
  "*Hiermit beantrage ich* eine Verringerung meiner Arbeitszeit."
 ],
 "fehler": [
  [
   "Ich habe mit der Firma einen Vertrag abgemacht.",
   "Ich habe mit der Firma einen Vertrag abgeschlossen.",
   "Die feste Verbindung heißt „einen Vertrag abschließen“."
  ],
  [
   "Während die Probezeit lernt man den Betrieb kennen.",
   "Während der Probezeit lernt man den Betrieb kennen.",
   "Nach der Präposition „während“ steht der Genitiv."
  ],
  [
   "Ich mache diese Woche viel Überzeit.",
   "Ich mache diese Woche viele Überstunden.",
   "In Deutschland heißt das Wort „Überstunden“, meistens im Plural."
  ]
 ],
 "quellen": [
  [
   "Bürgerliches Gesetzbuch, § 622 (Kündigungsfristen)",
   "https://www.gesetze-im-internet.de/bgb/__622.html"
  ]
 ],
 "stand": "15.12.2026",
 "faq": [
  [
   "Wie frage ich nach, wenn ich etwas im Arbeitsvertrag nicht verstehe?",
   "Frag höflich: „Könnten Sie mir bitte erklären, was dieser Absatz bedeutet?“ Wenn du Zeit brauchst, sagst du: „Ich würde den Vertrag gern in Ruhe durchlesen.“"
  ],
  [
   "Wie bitte ich um einen Schichttausch?",
   "Zum Beispiel: „Wäre es möglich, die Schicht am Freitag zu tauschen?“"
  ]
 ],
 "items": [
  {"t":"mc","q":"In Ihrem Vertrag steht: „Das Arbeitsverhältnis ist bis zum 31. Dezember befristet.“ Was bedeutet das?","opts":["Das Arbeitsverhältnis ist nur bis zu diesem Tag geplant.","Der Vertrag muss bis zu diesem Tag unterschrieben sein.","Die Probezeit dauert genau bis zu diesem Tag."],"a":0,"why":"„Befristet“ heißt: Es gibt ein festes Ende.","step":1},
  {"t":"mc","q":"Ihre neue Kollegin im Büro sagt: „Wir haben hier übrigens Gleitzeit.“ Was fragen Sie am besten nach?","opts":["Gibt es eine Kernzeit, in der alle da sein müssen?","Wie viele Monate dauert die Gleitzeit bei Ihnen?","Um wie viel Uhr beginnt abends die Gleitzeitschicht?"],"a":0,"why":"Bei Gleitzeit wählt man Anfang und Ende selbst, oft gibt es aber eine Kernzeit für alle.","step":1},
  {"t":"gap","q":"Der neue Vertrag tritt am 1. August in ___. (Nomen mit K: Ab dann ist er gültig.)","a":["Kraft"],"why":"Die feste Verbindung heißt „in Kraft treten“.","step":1},
  {"t":"gap","q":"Bitte lesen Sie den Vertrag genau, bevor Sie ihn ___. (Verb mit u: den eigenen Namen daruntersetzen)","a":["unterschreiben","unterzeichnen"],"why":"Im Nebensatz mit „bevor“ steht das Verb am Ende.","step":1},
  {"t":"order","words":["Laut Vertrag","beträgt","die Probezeit","in unserem Betrieb","drei Monate."],"sol":"Laut Vertrag beträgt die Probezeit in unserem Betrieb drei Monate.","alt":["Laut Vertrag beträgt in unserem Betrieb die Probezeit drei Monate.","Die Probezeit beträgt laut Vertrag in unserem Betrieb drei Monate.","Die Probezeit beträgt in unserem Betrieb laut Vertrag drei Monate.","In unserem Betrieb beträgt die Probezeit laut Vertrag drei Monate."],"why":"Nach „Laut Vertrag“ auf Position 1 kommt sofort das Verb „beträgt“.","step":1},
  {"t":"fix","good":"Ich arbeite 39 Stunden pro Woche, weil es so im Vertrag steht.","bad":"Ich arbeite 39 Stunden pro Woche, weil so steht es im Vertrag.","why":"Im Nebensatz mit „weil“ steht das Verb am Ende.","step":1},
  {"t":"mc","text":"Liebe Kolleginnen und Kollegen,\nab dem 2. März ändern sich die Arbeitszeiten im Lager. Die Frühschicht beginnt künftig um 5:30 Uhr statt um 6:00 Uhr und endet entsprechend früher. Die Spätschicht bleibt unverändert. Wer aus familiären Gründen nicht so früh anfangen kann, meldet sich bitte bis Donnerstag bei Frau Demir. Der neue Dienstplan hängt ab morgen im Pausenraum.","q":"Für wen ändert sich ab dem 2. März die Arbeitszeit?","opts":["für alle in der Frühschicht","für alle in der Spätschicht","nur für Beschäftigte mit Familie"],"a":0,"why":"Nur die Frühschicht beginnt früher; im Text steht „Die Spätschicht bleibt unverändert“.","step":2},
  {"t":"mc","q":"Ihr Chef in der Werkstatt fragt: „Könnten Sie heute zwei Stunden länger bleiben?“ Sie haben aber einen wichtigen Termin. Was antworten Sie am besten?","opts":["Heute geht es leider nicht, ich habe einen Termin. Morgen könnte ich länger bleiben.","Heute geht es nicht. Fragen Sie doch jemanden, der sonst nichts zu tun hat.","Ja, das mache ich. Vielleicht muss ich dann aber doch pünktlich gehen."],"a":0,"why":"Die beste Antwort sagt klar Nein, nennt einen Grund und macht ein anderes Angebot.","step":2},
  {"t":"gap","q":"Überstunden müssen bei uns vorher von der Teamleitung ___ werden. (genehmigen)","a":["genehmigt"],"why":"Passiv mit Modalverb: Partizip II + „werden“; „genehmigen“ hat im Partizip kein zusätzliches „ge-“.","step":2},
  {"t":"mc","q":"Sie möchten weniger Stunden arbeiten. Welcher Satz passt in ein Schreiben an die Personalabteilung?","opts":["Hiermit beantrage ich eine Verringerung meiner Arbeitszeit auf 30 Stunden pro Woche.","Hiermit kündige ich meine Arbeitszeit von jetzt an auf 30 Stunden pro Woche.","Ich will ab nächstem Monat nur noch 30 Stunden kommen, das geht bestimmt klar."],"a":0,"why":"„Hiermit beantrage ich …“ ist formell und sagt genau, was Sie möchten; „kündigen“ heißt, einen Vertrag zu beenden.","step":2},
  {"t":"fix","good":"Obwohl ich viele Überstunden mache, bin ich zufrieden.","bad":"Trotzdem ich viele Überstunden mache, bin ich zufrieden.","why":"Einen Nebensatz leitet man mit „obwohl“ ein; „trotzdem“ steht in der Standardsprache im Hauptsatz.","step":2},
  {"t":"order","words":["Könnten","Sie mir","bitte erklären,","wie","die Überstunden","vergütet","werden?"],"sol":"Könnten Sie mir bitte erklären, wie die Überstunden vergütet werden?","why":"In der indirekten Frage stehen die Verbteile am Ende, beim Passiv zuerst das Partizip und dann „werden“.","step":2},
  {"t":"mc","text":"Guten Tag, Herr Nowak,\nanbei erhalten Sie den Entwurf Ihres Arbeitsvertrags. Sie beginnen wie besprochen am 1. Oktober mit 35 Wochenstunden. Das Feld für die Urlaubstage ist noch leer, weil die Geschäftsleitung die Zahl erst bestätigen muss. Bitte unterschreiben Sie daher noch nicht, sondern teilen Sie uns zunächst mit, ob alle übrigen Angaben stimmen.\nFreundliche Grüße\nMiriam Seidel, Personalabteilung","q":"Was soll Herr Nowak jetzt tun?","opts":["die Angaben prüfen und eine Rückmeldung geben","den Vertrag unterschreiben und zurückschicken","die Zahl der Urlaubstage selbst eintragen"],"a":0,"why":"In der E-Mail steht, dass er noch nicht unterschreiben, sondern zuerst sagen soll, ob die Angaben stimmen.","step":3},
  {"t":"gap","q":"Während der Probezeit kann das Arbeitsverhältnis in der Regel mit einer Frist von zwei Wochen gekündigt ___. (Passiv mit Modalverb)","a":["werden"],"why":"Nach dem Modalverb „kann“ steht beim Passiv am Ende Partizip II + „werden“.","step":3},
  {"t":"mc","q":"Die Personalleiterin sagt: „Unterschreiben Sie bitte gleich hier.“ Im Vertrag stehen aber weniger Stunden als besprochen. Was sagen Sie am besten?","opts":["Mir ist aufgefallen, dass die Stundenzahl nicht stimmt. Könnten wir das bitte vorher klären?","Die Stundenzahl stimmt zwar nicht, aber ich unterschreibe schon mal. Das klären wir später.","Die Stundenzahl stimmt nicht. Das haben Sie doch absichtlich falsch in den Vertrag geschrieben!"],"a":0,"why":"Sprechen Sie den Fehler sachlich an, bevor Sie unterschreiben, denn mit der Unterschrift stimmen Sie dem Text zu.","step":3},
  {"t":"mc","q":"„Wenn das Arbeitsverhältnis endet, müssen Sie den Laptop zurückgeben.“ Welcher Satz bedeutet dasselbe?","opts":["Bei Beendigung des Arbeitsverhältnisses ist der Laptop zurückzugeben.","Vor Beendigung des Arbeitsverhältnisses kann der Laptop zurückgegeben werden.","Bei Beendigung des Arbeitsverhältnisses darf der Laptop behalten werden."],"a":0,"why":"„Ist zurückzugeben“ bedeutet „muss zurückgegeben werden“, und „bei Beendigung“ ersetzt den Satz mit „wenn“.","step":3}
 ]
},
{
 "id": "ablauf",
 "level": "B2",
 "icon": "🔄",
 "title": "Arbeitsabläufe, Anweisungen und Übergabe",
 "kurz": "Du lernst, Anweisungen genau zu verstehen und Abläufe klar zu erklären. Du übst auch, was du bei der Übergabe an die nächste Schicht sagst.",
 "tabelle": {
  "head": [
   "Wort oder Ausdruck",
   "Das bedeutet es"
  ],
  "rows": [
   [
    "der Arbeitsablauf",
    "die Schritte einer Arbeit in der richtigen Reihenfolge"
   ],
   [
    "die Anweisung",
    "Jemand sagt oder schreibt, was man tun muss."
   ],
   [
    "die Übergabe",
    "Informationen und Aufgaben an die nächste Person weitergeben"
   ],
   [
    "in Betrieb nehmen",
    "eine Maschine oder Anlage zum ersten Mal oder wieder benutzen"
   ],
   [
    "außer Betrieb sein",
    "zurzeit nicht funktionieren oder nicht benutzt werden"
   ],
   [
    "eine Frist einhalten",
    "eine Arbeit bis zum vereinbarten Termin fertig machen"
   ],
   [
    "zur Verfügung stehen",
    "da sein und benutzt werden können"
   ],
   [
    "Vorrang haben",
    "wichtiger sein und zuerst gemacht werden"
   ]
  ]
 },
 "beispiele": [
  "*Zuerst* wird die Ware geprüft, *anschließend* wird sie eingeräumt.",
  "*Habe ich das richtig verstanden:* Ich soll zuerst das Lager aufräumen?",
  "*Bitte achten Sie darauf, dass* die Tür geschlossen bleibt.",
  "*Folgendes ist noch offen:* Zwei Pakete müssen abgeholt werden.",
  "*Sobald* Sie fertig sind, *geben Sie mir bitte Bescheid.*",
  "*Was hat Vorrang:* die Inventur oder die Bestellung?"
 ],
 "fehler": [
  [
   "Sie müssen das Kabel nicht anfassen, das ist gefährlich!",
   "Sie dürfen das Kabel nicht anfassen, das ist gefährlich!",
   "„Nicht müssen“ heißt „es ist nicht nötig“; ein Verbot drückt man mit „nicht dürfen“ aus."
  ],
  [
   "Der Bericht muss noch schreiben.",
   "Der Bericht muss noch geschrieben werden.",
   "Der Bericht tut nichts selbst, deshalb braucht man das Passiv."
  ],
  [
   "Ich bin mit die Übergabe fertig.",
   "Ich bin mit der Übergabe fertig.",
   "Nach „mit“ steht immer der Dativ."
  ]
 ],
 "faq": [
  [
   "Wie frage ich nach, ob ich eine Anweisung richtig verstanden habe?",
   "Wiederhole die Anweisung mit eigenen Worten: „Habe ich das richtig verstanden: Ich soll zuerst das Lager aufräumen?“"
  ],
  [
   "Was sage ich bei der Schichtübergabe?",
   "Nenne klar, was fertig ist und was noch fehlt: „Folgendes ist noch offen: Zwei Pakete müssen abgeholt werden.“"
  ]
 ],
 "items": [
  {"t":"mc","q":"Am Aufzug hängt ein Schild: „Außer Betrieb“. Was heißt das?","opts":["Der Aufzug funktioniert zurzeit nicht.","Der Aufzug ist nur für Mitarbeitende.","Der Aufzug befindet sich draußen."],"a":0,"why":"„Außer Betrieb“ bedeutet, dass man ein Gerät im Moment nicht benutzen kann.","step":1},
  {"t":"gap","q":"Zuerst wird der Teig geknetet, danach ___ er eine Stunde ruhen. (müssen)","a":["muss"],"why":"„Er“ ist die dritte Person Singular, deshalb heißt die Form „muss“.","step":1},
  {"t":"mc","q":"Im Lager ist es laut. Ihre Vorgesetzte erklärt Ihnen eine Aufgabe, aber Sie haben nur die Hälfte verstanden. Was sagen Sie am besten?","opts":["Könnten Sie das bitte noch einmal wiederholen?","Ja, alles klar, dann fange ich gleich damit an.","Bei diesem Lärm kann Sie ja niemand verstehen."],"a":0,"why":"Wer sofort höflich nachfragt, vermeidet Fehler bei der Arbeit.","step":1},
  {"t":"fix","good":"Bevor ich gehe, schalte ich das Licht aus.","bad":"Bevor ich gehe, ich schalte das Licht aus.","why":"Nach dem Nebensatz beginnt der Hauptsatz direkt mit dem Verb.","step":1},
  {"t":"gap","q":"Die Lieferung muss sofort nach der Ankunft ___ werden. (kontrollieren)","a":["kontrolliert"],"why":"Verben auf „-ieren“ bilden das Partizip II ohne „ge-“.","step":2},
  {"t":"mc","q":"Bei der Übergabe in der Pflege fragt der Kollege aus der Spätschicht: „Gab es heute etwas Besonderes?“ Was antworten Sie am besten?","opts":["Ja, Frau Kern hat mittags kaum gegessen und wenig getrunken.","Ja, es war richtig viel los und ich bin jetzt froh über den Feierabend.","Ich glaube schon, aber das steht sicher irgendwo in den Unterlagen."],"a":0,"why":"Bei der Übergabe zählen konkrete Informationen, die für die nächste Schicht wichtig sind.","step":2},
  {"t":"order","words":["Nachdem","Sie","die Arbeitsfläche","gereinigt haben,","desinfizieren Sie","bitte","Ihre Hände."],"sol":"Nachdem Sie die Arbeitsfläche gereinigt haben, desinfizieren Sie bitte Ihre Hände.","why":"Im Nebensatz mit „nachdem“ steht das Verb am Ende, danach folgt die Aufforderung.","step":2},
  {"t":"mc","text":"Wichtiger Hinweis der IT-Abteilung\nAm Donnerstag wird zwischen 18 und 20 Uhr ein Update installiert. In dieser Zeit steht das Kassensystem nicht zur Verfügung. Bitte speichern Sie vorher alle Daten und melden Sie sich ab. Die Rechner dürfen nicht ausgeschaltet werden, da das Update sonst abgebrochen wird. Bei Problemen erreichen Sie uns am Freitag ab 7 Uhr telefonisch.","q":"Was sollen die Mitarbeitenden am Donnerstag vor 18 Uhr tun?","opts":["sich abmelden, aber den Rechner anlassen","den Rechner herunterfahren und ausschalten","das Update auf dem Rechner selbst starten"],"a":0,"why":"Man soll sich abmelden, aber der Rechner darf nicht ausgeschaltet werden.","step":2},
  {"t":"gap","q":"Bitte geben Sie mir ___, sobald die Palette verladen ist. (mich informieren, B…)","a":["Bescheid"],"why":"„Jemandem Bescheid geben“ heißt, jemanden kurz zu informieren.","step":2},
  {"t":"mc","q":"Sie haben eine dringende Bestellung. Ihr Chef sagt: „Bitte machen Sie heute auch noch die Inventur.“ Beides schaffen Sie nicht. Was antworten Sie am besten?","opts":["Beides schaffe ich heute leider nicht. Was hat Vorrang?","Gut, dann bleibt die Bestellung heute eben einfach liegen.","Für die Inventur bin ich doch eigentlich gar nicht zuständig."],"a":0,"why":"Sie nennen das Problem ehrlich und lassen den Chef entscheiden, was wichtiger ist.","step":2},
  {"t":"mc","q":"In der Anleitung steht: „Die Maschine ist täglich zu reinigen.“ Was bedeutet das?","opts":["Die Maschine muss jeden Tag gereinigt werden.","Die Maschine wird jeden Tag automatisch gereinigt.","Die Maschine kann bei Bedarf gereinigt werden."],"a":0,"why":"„Ist zu“ mit Infinitiv bedeutet in Anweisungen: Man muss das tun.","step":3},
  {"t":"gap","q":"Die neue Anlage wird am Montag in ___ genommen. (Man benutzt sie zum ersten Mal, B…)","a":["Betrieb"],"why":"„In Betrieb nehmen“ ist eine feste Verbindung für Maschinen und Anlagen.","step":3},
  {"t":"order","words":["Die Schutzbrille","darf","während der Arbeit","auf keinen Fall","abgenommen","werden."],"sol":"Die Schutzbrille darf während der Arbeit auf keinen Fall abgenommen werden.","alt":["Die Schutzbrille darf auf keinen Fall während der Arbeit abgenommen werden.","Während der Arbeit darf die Schutzbrille auf keinen Fall abgenommen werden.","Auf keinen Fall darf die Schutzbrille während der Arbeit abgenommen werden."],"why":"„Darf“ steht auf Position 2, am Ende stehen Partizip II und „werden“.","step":3},
  {"t":"mc","text":"Hallo Elif,\nder Wagen von Herrn Brandt ist fast fertig. Der Ölwechsel ist erledigt. Die Bremsbeläge konnten noch nicht gewechselt werden, weil das falsche Teil geliefert wurde. Das richtige kommt morgen gegen neun. Bitte ruf Herrn Brandt heute noch an und sag ihm, dass er das Auto erst morgen Nachmittag abholen kann.\nDanke!\nJonas","q":"Was soll Elif heute noch machen?","opts":["den Kunden informieren","die Bremsbeläge wechseln","das richtige Teil bestellen"],"a":0,"why":"Das richtige Teil kommt erst morgen; heute soll Elif nur Herrn Brandt anrufen.","step":3},
  {"t":"fix","good":"Um Zeit zu sparen, bereiten wir alles am Vorabend vor.","bad":"Für Zeit zu sparen, bereiten wir alles am Vorabend vor.","why":"Ein Ziel mit Infinitiv drückt man mit „um … zu“ aus, nicht mit „für“.","step":3},
  {"t":"mc","q":"Auf einem Gerät steht: „Vor dem Öffnen des Gehäuses Netzstecker ziehen.“ Was müssen Sie tun?","opts":["erst den Stecker ziehen und dann das Gehäuse öffnen","erst das Gehäuse öffnen und dann den Stecker ziehen","den Stecker ziehen, während Sie das Gehäuse öffnen"],"a":0,"why":"„Vor dem Öffnen“ bedeutet „bevor Sie öffnen“, also kommt der Stecker zuerst.","step":3}
 ]
},
{
 "id": "besprechung",
 "level": "B2",
 "icon": "🗓️",
 "title": "Besprechung und Protokoll",
 "kurz": "Du lernst, in einer Besprechung höflich mitzureden und nachzufragen. Außerdem übst du, Ergebnisse sachlich in einem Protokoll festzuhalten.",
 "tabelle": {
  "head": [
   "Wort oder Ausdruck",
   "Das bedeutet es"
  ],
  "rows": [
   [
    "die Tagesordnung",
    "die Liste der Themen für eine Besprechung"
   ],
   [
    "das Protokoll führen",
    "aufschreiben, was besprochen und entschieden wird"
   ],
   [
    "einen Beschluss fassen",
    "gemeinsam und offiziell etwas entscheiden"
   ],
   [
    "zu Wort kommen",
    "die Möglichkeit haben, etwas zu sagen"
   ],
   [
    "etwas zur Sprache bringen",
    "ein Thema in einem Gespräch nennen"
   ],
   [
    "eine Einigung erzielen",
    "eine Lösung finden, die alle akzeptieren"
   ],
   [
    "die Zuständigkeit",
    "die Antwort auf die Frage: Wer macht was?"
   ],
   [
    "der Einwand",
    "ein Argument gegen einen Vorschlag"
   ]
  ]
 },
 "beispiele": [
  "*Darf ich dazu kurz etwas* ergänzen?",
  "*Ich schlage vor, dass* wir zuerst über den Dienstplan sprechen.",
  "*Da bin ich anderer Meinung,* denn die Zeit ist sehr knapp.",
  "*Könnten Sie das bitte* an einem Beispiel erklären?",
  "*Wir halten also fest:* Die Lieferung kommt am Montag.",
  "*Wer übernimmt* diese Aufgabe bis Freitag?"
 ],
 "fehler": [
  [
   "Können wir heute eine Entscheidung machen?",
   "Können wir heute eine Entscheidung treffen?",
   "Die feste Verbindung heißt „eine Entscheidung treffen“."
  ],
  [
   "Meiner Meinung nach wir brauchen mehr Zeit.",
   "Meiner Meinung nach brauchen wir mehr Zeit.",
   "Das Verb steht im Hauptsatz auf Position 2."
  ],
  [
   "Die Aufgaben wurden gestern verteilen.",
   "Die Aufgaben wurden gestern verteilt.",
   "Das Passiv bildet man mit „werden“ und Partizip II."
  ]
 ],
 "faq": [
  [
   "Wie widerspreche ich höflich in einer Besprechung?",
   "Sag deine Meinung und nenne einen Grund: „Da bin ich anderer Meinung, denn die Zeit ist sehr knapp.“"
  ],
  [
   "Wie mache ich in einer Besprechung einen Vorschlag?",
   "Zum Beispiel: „Ich schlage vor, dass wir zuerst über den Dienstplan sprechen.“ Nach „dass“ steht das Verb am Ende."
  ]
 ],
 "items": [
  {"t":"mc","q":"Welches Verb passt? „Wir müssen heute noch einen Beschluss …“","opts":["fassen","nehmen","geben"],"a":0,"why":"„Einen Beschluss fassen“ ist ein fester Ausdruck und bedeutet: gemeinsam etwas entscheiden.","step":1},
  {"t":"gap","q":"Der erste Punkt auf der ___ ist der neue Dienstplan. (Liste der Themen, T…)","a":["Tagesordnung"],"why":"Die Liste der Themen für eine Besprechung heißt „Tagesordnung“.","step":1},
  {"t":"mc","q":"In der Besprechung spricht ein Kollege schon lange. Jetzt macht er eine Pause und Sie möchten etwas sagen. Was sagen Sie am besten?","opts":["Darf ich dazu kurz etwas ergänzen?","Jetzt reicht es, nun bin ich einmal dran.","Sind Sie endlich fertig mit Ihrem Beitrag?"],"a":0,"why":"Mit „Darf ich …?“ bittet man höflich um das Wort und greift niemanden an.","step":1},
  {"t":"fix","good":"Ich bin mit dem Vorschlag einverstanden.","bad":"Ich bin mit dem Vorschlag verstanden.","why":"„Einverstanden sein mit“ heißt zustimmen, „verstanden“ kommt dagegen von „verstehen“.","step":1},
  {"t":"gap","q":"Das Protokoll muss bis morgen an alle ___ werden. (verschicken)","a":["verschickt"],"why":"Im Passiv mit Modalverb steht das Partizip II vor „werden“.","step":2},
  {"t":"mc","q":"Die Teamleiterin im Büro fragt: „Könnten Sie heute das Protokoll führen?“ Sie haben das noch nie gemacht. Was antworten Sie am besten?","opts":["Gern. Gibt es eine Vorlage, die ich nutzen kann?","Nein, das Protokoll habe ich noch nicht gelesen.","Warum ich? Das kann doch auch jemand anders machen."],"a":0,"why":"So zeigen Sie Bereitschaft und fragen zugleich nach der Hilfe, die Sie brauchen.","step":2},
  {"t":"order","words":["Könnten wir","diesen Punkt","bitte","noch einmal in Ruhe","besprechen?"],"sol":"Könnten wir diesen Punkt bitte noch einmal in Ruhe besprechen?","alt":["Könnten wir bitte diesen Punkt noch einmal in Ruhe besprechen?","Könnten wir bitte noch einmal in Ruhe diesen Punkt besprechen?"],"why":"In der höflichen Frage steht „könnten“ am Anfang und der Infinitiv am Ende.","step":2},
  {"t":"mc","text":"Protokoll Teambesprechung Lager, 12. März\nTOP 1: Die neuen Handscanner werden ab Montag eingesetzt. Frau Okafor schult vorher alle Schichten.\nTOP 2: Die Regale in Halle 2 müssen neu beschriftet werden. Eine Firma soll das übernehmen. Herr Weiß holt dafür bis Donnerstag zwei Angebote ein.\nTOP 3: Das Thema Pausenraum wird auf die nächste Sitzung verschoben.","q":"Was soll Herr Weiß tun?","opts":["Preise für die Beschriftung anfragen","die Regale in Halle 2 selbst beschriften","allen Schichten die Handscanner erklären"],"a":0,"why":"„Angebote einholen“ bedeutet, bei Firmen nach Preisen und Leistungen zu fragen.","step":2},
  {"t":"gap","q":"Ich schlage vor, das Thema auf nächste Woche ___. (verschieben, mit „zu“)","a":["zu verschieben"],"why":"Nach „Ich schlage vor“ kann ein Infinitiv mit „zu“ folgen; „ver-“ ist nicht trennbar, darum steht „zu“ davor.","step":2},
  {"t":"mc","q":"In der Werkstatt sagt Herr Novak am Ende der Besprechung: „Gut, dann machen wir das so.“ Sie wissen aber nicht, wer die Teile bestellt. Was sagen Sie am besten?","opts":["Eine Frage noch: Wer bestellt die Teile?","Genau, das haben wir ja ausführlich besprochen.","Das haben Sie leider sehr schlecht erklärt."],"a":0,"why":"Eine kurze, konkrete Frage klärt die Zuständigkeit, ohne jemandem einen Vorwurf zu machen.","step":2},
  {"t":"mc","q":"Welcher Satz passt am besten in ein offizielles Protokoll?","opts":["Es wurde beschlossen, die Lieferzeiten zu ändern.","Wir haben dann halt gesagt, dass die Lieferzeiten anders werden.","Irgendwie fanden alle, man sollte die Lieferzeiten mal ändern."],"a":0,"why":"Ein Protokoll ist sachlich; Wörter wie „halt“, „irgendwie“ und „mal“ gehören zur gesprochenen Sprache.","step":3},
  {"t":"gap","q":"Laut Protokoll sagte Frau Sato, sie ___ mit der Lösung zufrieden. (sein, Konjunktiv I)","a":["sei"],"why":"Im Protokoll gibt man mit dem Konjunktiv I neutral wieder, was eine andere Person gesagt hat.","step":3},
  {"t":"order","words":["Das Protokoll","muss","vor dem Versand","noch einmal","geprüft","werden."],"sol":"Das Protokoll muss vor dem Versand noch einmal geprüft werden.","alt":["Das Protokoll muss noch einmal vor dem Versand geprüft werden.","Vor dem Versand muss das Protokoll noch einmal geprüft werden."],"why":"Im Passiv mit Modalverb stehen am Satzende das Partizip II und „werden“.","step":3},
  {"t":"mc","text":"Liebe Kolleginnen und Kollegen,\ndie für morgen geplante Dienstbesprechung der Station 3 muss leider entfallen, da mehrere Personen krank sind. Einen Ersatztermin teile ich Ihnen mit, sobald der neue Dienstplan steht. Wer dringende Punkte hat, schickt sie mir bitte bis Freitag per E-Mail, damit ich sie auf die Tagesordnung setzen kann.\nViele Grüße\nJana Berger","q":"Was ist richtig?","opts":["Der neue Termin steht noch nicht fest.","Die Besprechung wird auf Freitag verschoben.","Neue Themen können nicht mehr genannt werden."],"a":0,"why":"Frau Berger nennt den Ersatztermin erst, wenn der neue Dienstplan fertig ist; bis Freitag kann man nur Themen schicken.","step":3},
  {"t":"fix","good":"Wir haben uns auf einen Termin geeinigt.","bad":"Wir haben uns für einen Termin geeinigt.","why":"Das Verb „sich einigen“ braucht die Präposition „auf“ mit Akkusativ.","step":3},
  {"t":"mc","q":"Sie schreiben im Nominalstil. Was passt? „Nachdem die Software eingeführt worden war, gab es viele Fragen.“","opts":["Nach der Einführung der Software gab es viele Fragen.","Nach dem Einführen die Software gab es viele Fragen.","Nachdem der Einführung der Software gab es viele Fragen."],"a":0,"why":"Aus „nachdem“ und Verb wird „nach“ mit Dativ und einem Nomen; danach folgt der Genitiv.","step":3}
 ]
},
{
 "id": "kunden",
 "level": "B2",
 "icon": "🤝",
 "title": "Kundengespräch und Beschwerde",
 "kurz": "Du lernst, auf Beschwerden ruhig und freundlich zu reagieren. Du übst höfliche Sätze für Telefon, E-Mail und Verkauf.",
 "tabelle": {
  "head": [
   "Wort oder Ausdruck",
   "Das bedeutet es"
  ],
  "rows": [
   [
    "die Reklamation",
    "eine Beschwerde, weil eine Ware oder Leistung einen Fehler hat"
   ],
   [
    "Verständnis haben für",
    "die Situation oder das Gefühl einer Person verstehen"
   ],
   [
    "die Unannehmlichkeiten (Plural)",
    "Ärger oder Probleme, die jemand hatte"
   ],
   [
    "aus Kulanz",
    "freiwillig, weil man dem Kunden helfen möchte"
   ],
   [
    "der Umtausch",
    "Man gibt eine Ware zurück und bekommt eine andere."
   ],
   [
    "jemandem entgegenkommen",
    "einen Wunsch zum Teil erfüllen, um eine Lösung zu finden"
   ],
   [
    "in Rechnung stellen",
    "Geld für eine Ware oder Leistung verlangen"
   ],
   [
    "Rücksprache halten mit",
    "vor einer Antwort noch mit jemandem sprechen"
   ]
  ]
 },
 "beispiele": [
  "*Es tut mir leid, dass* Sie so lange warten mussten.",
  "*Ich kann gut verstehen, dass* Sie verärgert sind.",
  "*Könnten Sie mir bitte* die Rechnungsnummer nennen?",
  "*Ich kümmere mich sofort darum* und rufe Sie heute noch zurück.",
  "*Wären Sie damit einverstanden, wenn* wir das Gerät austauschen?",
  "*Da muss ich kurz Rücksprache* mit der Werkstatt *halten.*"
 ],
 "fehler": [
  [
   "Ich entschuldige mich über den Fehler.",
   "Ich entschuldige mich für den Fehler.",
   "„Sich entschuldigen“ steht mit der Präposition „für“."
  ],
  [
   "Ich rufe Sie an, wenn ich habe eine Lösung.",
   "Ich rufe Sie an, wenn ich eine Lösung habe.",
   "Im Nebensatz mit „wenn“ steht das Verb am Ende."
  ],
  [
   "Wir kümmern uns für Ihr Problem.",
   "Wir kümmern uns um Ihr Problem.",
   "„Sich kümmern“ steht mit der Präposition „um“."
  ]
 ],
 "faq": [
  [
   "Wie reagiere ich auf Deutsch auf eine Beschwerde?",
   "Zeig zuerst Verständnis: „Ich kann gut verstehen, dass Sie verärgert sind.“ Dann sagst du, was du tust: „Ich kümmere mich sofort darum und rufe Sie heute noch zurück.“"
  ],
  [
   "Wie biete ich eine Lösung höflich an?",
   "Mit dem Konjunktiv II: „Wären Sie damit einverstanden, wenn wir das Gerät austauschen?“"
  ]
 ],
 "items": [
  {"t":"mc","q":"Eine Kundin an der Information sagt: „Ich warte schon seit zwanzig Minuten!“ Was antworten Sie am besten?","opts":["Das tut mir leid. Wie kann ich Ihnen helfen?","Zwanzig Minuten sind bei uns ganz normal.","Andere Kunden warten heute noch viel länger."],"a":0,"why":"Zuerst entschuldigt man sich kurz, dann bietet man Hilfe an; Vergleiche machen den Ärger nur größer.","step":1},
  {"t":"fix","good":"Kann ich Ihnen helfen?","bad":"Kann ich Sie helfen?","why":"Das Verb „helfen“ braucht den Dativ, also „Ihnen“.","step":1},
  {"t":"gap","q":"Ein Gast möchte sich über das laute Zimmer ___. (Er ist unzufrieden und sagt das, b…)","a":["beschweren","beklagen"],"why":"„Sich über etwas beschweren“ heißt: sagen, dass man unzufrieden ist.","step":1},
  {"t":"mc","q":"Am Telefon verstehen Sie den Namen eines Kunden nicht. Was sagen Sie am besten?","opts":["Könnten Sie Ihren Namen bitte buchstabieren?","Ihren Namen kann man leider nicht verstehen.","Sprechen Sie doch bitte endlich mal deutlicher."],"a":0,"why":"Die Frage mit „Könnten Sie …?“ ist höflich und führt direkt zur gewünschten Information.","step":1},
  {"t":"mc","q":"Welches Verb passt? „Wir möchten uns für die Unannehmlichkeiten …“","opts":["entschuldigen","beschweren","bedanken"],"a":0,"why":"Unannehmlichkeiten sind etwas Negatives, deshalb entschuldigt sich die Firma dafür.","step":2},
  {"t":"gap","q":"Wenn Sie möchten, ___ ich Ihnen ein Ersatzgerät anbieten. (können, Konjunktiv II)","a":["könnte"],"why":"Mit dem Konjunktiv II klingt ein Angebot höflich und vorsichtig.","step":2},
  {"t":"mc","q":"Sie arbeiten in der IT-Hotline. Ein Kunde sagt verärgert: „Das Programm stürzt ständig ab!“ Was antworten Sie am besten?","opts":["Das ist wirklich ärgerlich. Seit wann tritt der Fehler auf?","Das kann nicht sein. Bei uns läuft das Programm ohne Fehler.","Dann haben Sie etwas falsch gemacht. Was haben Sie angeklickt?"],"a":0,"why":"Sie zeigen Verständnis und stellen dann eine sachliche Frage, die bei der Lösung hilft.","step":2},
  {"t":"order","words":["Dürfte ich","Sie","um","Ihre Kundennummer","bitten?"],"sol":"Dürfte ich Sie um Ihre Kundennummer bitten?","why":"„Jemanden um etwas bitten“ steht mit Akkusativ und „um“; der Infinitiv kommt ans Ende.","step":2},
  {"t":"mc","text":"Sehr geehrte Damen und Herren,\nam 4. Mai habe ich bei Ihnen einen Bürostuhl bestellt. Gestern wurde er geliefert. Allerdings fehlt eine Rolle, sodass ich ihn nicht benutzen kann. Zurückgeben möchte ich den Stuhl nicht, denn er gefällt mir gut. Ich bitte Sie aber, mir die Rolle möglichst schnell zuzusenden.\nMit freundlichen Grüßen\nTomasz Krol","q":"Was möchte Herr Krol?","opts":["nur das fehlende Teil","sein Geld zurück","einen anderen Stuhl"],"a":0,"why":"Er bittet darum, ihm die fehlende Rolle zu schicken, und will den Stuhl behalten.","step":2},
  {"t":"gap","q":"Die Reparatur dauert leider länger. Wir bitten um Ihr ___. (Sie sollen unsere Situation verstehen, V…)","a":["Verständnis"],"why":"„Um Verständnis bitten“ ist eine feste formelle Wendung.","step":2},
  {"t":"mc","q":"Im Restaurant sagt ein Gast: „Meine Suppe ist kalt.“ Was antworten Sie am besten?","opts":["Entschuldigung, ich bringe Ihnen gleich eine neue.","Entschuldigung, aber für die Suppe ist die Küche zuständig.","Entschuldigung, das hätten Sie mir früher sagen müssen."],"a":0,"why":"Der Gast braucht eine Lösung; wer zuständig oder schuld ist, hilft ihm nicht.","step":2},
  {"t":"mc","q":"Sie müssen einen Kundenwunsch per E-Mail ablehnen. Welcher Satz ist höflich und formell?","opts":["Leider können wir Ihrem Wunsch nicht entsprechen.","Das geht nicht, so sind nun einmal unsere Regeln.","Da können wir leider echt nichts für Sie machen."],"a":0,"why":"„Einem Wunsch nicht entsprechen können“ ist eine höfliche formelle Absage; „echt“ ist Umgangssprache.","step":3},
  {"t":"gap","q":"Die defekte Lampe kann an der Kasse ___ werden. (umtauschen)","a":["umgetauscht"],"why":"„Umtauschen“ ist trennbar, darum steht „ge“ im Partizip II zwischen „um“ und „tauscht“.","step":3},
  {"t":"order","words":["Wir werden Ihnen","den Betrag","so schnell wie möglich","auf Ihr Konto","überweisen."],"sol":"Wir werden Ihnen den Betrag so schnell wie möglich auf Ihr Konto überweisen.","alt":["Wir werden Ihnen so schnell wie möglich den Betrag auf Ihr Konto überweisen."],"why":"Das Verb „werden“ steht auf Position 2, der Infinitiv „überweisen“ steht am Ende.","step":3},
  {"t":"mc","text":"Sehr geehrte Frau Albers,\ndie Garantie für Ihre Waschmaschine ist zwar abgelaufen, aus Kulanz übernehmen wir jedoch die Kosten für das Ersatzteil. Die Anfahrt des Technikers müssten wir Ihnen allerdings in Rechnung stellen. Die Arbeitszeit ist für Sie kostenlos. Sind Sie damit einverstanden? Dann geben Sie uns bitte kurz Bescheid, damit wir einen Termin vereinbaren können.\nMit freundlichen Grüßen\nIhr Serviceteam","q":"Was muss Frau Albers bezahlen, wenn sie einverstanden ist?","opts":["die Anfahrt des Technikers","das Ersatzteil für die Maschine","das Ersatzteil und die Anfahrt"],"a":0,"why":"Das Ersatzteil bezahlt die Firma aus Kulanz, nur die Anfahrt wird der Kundin in Rechnung gestellt.","step":3},
  {"t":"fix","good":"Trotz der Verspätung blieb der Kunde freundlich.","bad":"Obwohl der Verspätung blieb der Kunde freundlich.","why":"Vor einem Nomen steht „trotz“; „obwohl“ leitet einen Nebensatz mit Verb ein.","step":3}
 ]
},
{
 "id": "team",
 "level": "B2",
 "icon": "💬",
 "title": "Kritik, Konflikte und Feedback im Team",
 "kurz": "Du lernst, Kritik sachlich zu äußern und gut anzunehmen. Du übst Sätze, mit denen man Streit im Team ruhig klären kann.",
 "tabelle": {
  "head": [
   "Wort oder Ausdruck",
   "Das bedeutet es"
  ],
  "rows": [
   [
    "das Missverständnis",
    "Jemand hat etwas anders verstanden, als es gemeint war."
   ],
   [
    "eine Rückmeldung geben",
    "jemandem sagen, was gut war und was besser werden kann"
   ],
   [
    "Kritik üben an",
    "sagen, was man nicht gut findet"
   ],
   [
    "einen Kompromiss schließen",
    "Jeder gibt ein bisschen nach, damit es eine Lösung gibt."
   ],
   [
    "Rücksicht nehmen auf",
    "an die Bedürfnisse anderer denken"
   ],
   [
    "die Verantwortung übernehmen",
    "sagen: Ich bin dafür zuständig oder das war mein Fehler."
   ],
   [
    "unter Druck stehen",
    "viel Stress haben, zum Beispiel durch wenig Zeit"
   ],
   [
    "ein Gespräch unter vier Augen",
    "ein Gespräch nur zwischen zwei Personen"
   ]
  ]
 },
 "beispiele": [
  "*Mir ist aufgefallen, dass* die Listen oft nicht vollständig sind.",
  "*Ich würde mir wünschen, dass* wir uns besser absprechen.",
  "*Da haben Sie recht,* das habe ich übersehen.",
  "*Danke für den Hinweis,* ich achte in Zukunft darauf.",
  "*Hätten Sie kurz Zeit?* Ich möchte gern etwas klären.",
  "*Was halten Sie davon, wenn* wir uns jede Woche abwechseln?"
 ],
 "fehler": [
  [
   "Er hat mich kritisiert, deshalb ich bin sauer.",
   "Er hat mich kritisiert, deshalb bin ich sauer.",
   "„Deshalb“ steht auf Position 1, direkt danach kommt das Verb."
  ],
  [
   "Können Sie mir bitte Feedback machen?",
   "Können Sie mir bitte Feedback geben?",
   "Man „gibt“ jemandem Feedback oder eine Rückmeldung."
  ],
  [
   "Ich fühle mich nicht ernst nehmen.",
   "Ich fühle mich nicht ernst genommen.",
   "Nach „sich fühlen“ steht hier das Partizip II."
  ]
 ],
 "faq": [
  [
   "Wie sage ich Kritik höflich auf Deutsch?",
   "Beschreibe, was du siehst, und nenne einen Wunsch: „Mir ist aufgefallen, dass die Listen oft nicht vollständig sind. Ich würde mir wünschen, dass wir uns besser absprechen.“"
  ],
  [
   "Wie reagiere ich auf Kritik?",
   "Ruhig und kurz: „Danke für den Hinweis, ich achte in Zukunft darauf.“"
  ]
 ],
 "items": [
  {"t":"mc","q":"Welches Verb passt? „Beide geben ein bisschen nach. So können wir einen Kompromiss …“","opts":["schließen","treffen","nehmen"],"a":0,"why":"„Einen Kompromiss schließen“ ist eine feste Verbindung aus Nomen und Verb.","step":1},
  {"t":"mc","q":"Ihr Kollege in der Küche sagt: „Du hast gestern den Kühlraum offen gelassen.“ Er hat recht. Was antworten Sie am besten?","opts":["Stimmt, das tut mir leid. Ich passe künftig besser auf.","Stimmt, aber so schlimm ist das nun auch wieder nicht.","Na und? Das ist dir doch letzte Woche auch passiert."],"a":0,"why":"Sie geben den Fehler zu und sagen, was Sie ändern; damit ist das Thema meist schnell geklärt.","step":1},
  {"t":"gap","q":"Das war nur ein ___: Ich habe etwas ganz anderes gemeint. (Jemand hat etwas falsch verstanden, M…)","a":["Missverständnis"],"why":"Wenn jemand etwas anders versteht, als es gemeint war, ist das ein „Missverständnis“.","step":1},
  {"t":"fix","good":"Ich ärgere mich über den Lärm.","bad":"Ich ärgere mich auf den Lärm.","why":"„Sich ärgern“ steht mit „über“ und Akkusativ.","step":1},
  {"t":"gap","q":"Ich würde mich freuen, wenn wir offen darüber sprechen ___. (können, Konjunktiv II)","a":["könnten"],"why":"Bei einem höflichen Wunsch stehen beide Satzteile im Konjunktiv II; das Verb steht im Nebensatz am Ende.","step":2},
  {"t":"mc","q":"Ihre Chefin sagt: „Ihre Berichte sind gut, aber oft zu lang.“ Was antworten Sie am besten?","opts":["Danke für den Hinweis. Was könnte ich weglassen?","Danke, es freut mich, dass Ihnen alles gefällt.","Mir hat bisher noch niemand gesagt, dass sie zu lang sind."],"a":0,"why":"Sie nehmen die Kritik an und fragen konkret, wie Sie es besser machen können.","step":2},
  {"t":"order","words":["Ich würde","gern","mit Ihnen","über die Arbeitsteilung","sprechen."],"sol":"Ich würde gern mit Ihnen über die Arbeitsteilung sprechen.","alt":["Ich würde mit Ihnen gern über die Arbeitsteilung sprechen.","Ich würde gern über die Arbeitsteilung mit Ihnen sprechen.","Ich würde über die Arbeitsteilung gern mit Ihnen sprechen."],"why":"„Würde“ steht auf Position 2, der Infinitiv „sprechen“ am Satzende.","step":2},
  {"t":"mc","text":"Hallo Mira,\nich möchte noch einmal auf gestern zurückkommen. Mein Ton in der Werkstatt war nicht in Ordnung, das tut mir leid. Ich stand wegen des Liefertermins unter Druck. In der Sache bleibe ich aber dabei: Die Bremsen sollten immer von zwei Personen geprüft werden. Können wir morgen kurz darüber reden?\nGruß\nStefan","q":"Wofür entschuldigt sich Stefan?","opts":["für die Art, wie er gesprochen hat","für seine Meinung zur Bremsprüfung","dafür, dass er einen Termin vergessen hat"],"a":0,"why":"„Mein Ton war nicht in Ordnung“ heißt, dass er unfreundlich gesprochen hat; seine Meinung hat er nicht geändert.","step":2},
  {"t":"gap","q":"Bitte nehmen Sie ___ auf die Kollegen aus der Nachtschicht und seien Sie leise. (an die Bedürfnisse anderer denken, R…)","a":["Rücksicht"],"why":"„Rücksicht nehmen auf“ ist eine feste Verbindung und steht mit Akkusativ.","step":2},
  {"t":"mc","q":"Im Pflegeheim kritisiert eine Kollegin Sie laut vor den Bewohnern. Was sagen Sie am besten?","opts":["Lassen Sie uns das bitte gleich unter vier Augen klären.","Wenn Sie alles besser können, dann machen Sie es doch selbst.","Schreien Sie hier nicht so herum, das stört alle Bewohner."],"a":0,"why":"Sie bleiben ruhig und schlagen ein Gespräch vor, bei dem niemand anders zuhört.","step":2},
  {"t":"mc","q":"Sie möchten sachlich Kritik äußern. Welcher Satz passt am besten?","opts":["Mir ist aufgefallen, dass zweimal die Übergabe gefehlt hat.","Ihnen ist die Übergabe anscheinend überhaupt nicht wichtig.","Sie vergessen grundsätzlich immer die Übergabe an uns."],"a":0,"why":"Der Satz beschreibt nur, was passiert ist; „immer“ und „überhaupt nicht“ sind dagegen Vorwürfe.","step":3},
  {"t":"gap","q":"An Ihrer Stelle ___ ich zuerst mit dem Kollegen gesprochen. (haben, Konjunktiv II)","a":["hätte"],"why":"Der Konjunktiv II der Vergangenheit besteht hier aus „hätte“ und Partizip II und zeigt: Es war nicht so.","step":3},
  {"t":"mc","q":"Jemand hat Sie nicht informiert. Das war ein Fehler. Welcher Satz drückt das aus?","opts":["Sie hätten mich informieren sollen.","Sie sollen mich informiert haben.","Sie sollten mich bald informieren."],"a":0,"why":"„Hätte … sollen“ bedeutet: Es wäre richtig gewesen, aber es ist nicht passiert.","step":3},
  {"t":"order","words":["Statt","uns gegenseitig","Vorwürfe","zu machen,","sollten wir","eine Lösung","suchen."],"sol":"Statt uns gegenseitig Vorwürfe zu machen, sollten wir eine Lösung suchen.","why":"Nach „statt“ steht der Infinitiv mit „zu“; der Hauptsatz beginnt dann mit dem Verb.","step":3},
  {"t":"mc","text":"Liebes Verkaufsteam,\nmehrere von Ihnen sind mit der Verteilung der Samstagsdienste unzufrieden. Damit alle zu Wort kommen, treffen wir uns am Dienstag um 8 Uhr im Pausenraum. Das Gespräch wird von Frau Yilmaz aus der Personalabteilung moderiert. Eine fertige Lösung gibt es noch nicht. Eigene Vorschläge sind deshalb ausdrücklich erwünscht.\nIhre Filialleitung","q":"Was ist das Ziel des Treffens?","opts":["gemeinsam nach einer Lösung zu suchen","einen fertigen Dienstplan vorzustellen","eine neue Kollegin im Team zu begrüßen"],"a":0,"why":"Im Text steht, dass es noch keine fertige Lösung gibt und Vorschläge erwünscht sind.","step":3},
  {"t":"fix","good":"Je offener wir reden, desto schneller finden wir eine Lösung.","bad":"Je offener wir reden, desto schneller wir finden eine Lösung.","why":"Nach „desto“ und dem Komparativ kommt sofort das Verb.","step":3}
 ]
},
{
 "id": "krank-urlaub",
 "level": "B2",
 "icon": "🤒",
 "title": "Krankmeldung, Urlaub und Vertretung",
 "kurz": "Du lernst, wie du dich richtig krankmeldest und Urlaub beantragst. Du übst auch Sätze für die Vertretung und die Übergabe.",
 "tabelle": {
  "head": [
   "Wort oder Ausdruck",
   "Das bedeutet es"
  ],
  "rows": [
   [
    "sich krankmelden",
    "dem Betrieb sagen, dass man krank ist und nicht kommt"
   ],
   [
    "die Arbeitsunfähigkeit",
    "man kann nicht arbeiten, weil man krank ist"
   ],
   [
    "jemanden krankschreiben",
    "als Ärztin oder Arzt bescheinigen, dass jemand nicht arbeiten kann"
   ],
   [
    "einen Antrag stellen",
    "offiziell um etwas bitten, oft mit einem Formular"
   ],
   [
    "der Resturlaub",
    "die Urlaubstage, die man noch nicht genommen hat"
   ],
   [
    "die Vertretung übernehmen",
    "die Arbeit für eine Person machen, die nicht da ist"
   ],
   [
    "die Übergabe",
    "das Gespräch, in dem man Aufgaben und Informationen weitergibt"
   ],
   [
    "in Absprache mit",
    "nachdem man mit jemandem darüber gesprochen hat"
   ]
  ]
 },
 "beispiele": [
  "*Ich muss mich leider* für heute *krankmelden*.",
  "*Ich bin bis einschließlich* Freitag *krankgeschrieben*.",
  "*Hiermit beantrage ich Urlaub* vom 3. bis zum 14. August.",
  "*Könntest du mich* am Donnerstag *vertreten*?",
  "*In dringenden Fällen wenden Sie sich bitte an* meine Kollegin.",
  "*Offen ist noch* die Bestellung für nächste Woche."
 ],
 "fehler": [
  [
   "Der Arzt hat mich bis Freitag krankgemeldet.",
   "Der Arzt hat mich bis Freitag krankgeschrieben.",
   "Der Arzt schreibt krank; im Betrieb melden Sie sich selbst krank."
  ],
  [
   "Wenn ich krank bin, ich rufe im Betrieb an.",
   "Wenn ich krank bin, rufe ich im Betrieb an.",
   "Nach dem Nebensatz beginnt der Hauptsatz mit dem Verb."
  ],
  [
   "Ich freue mich an meinen Urlaub im Mai.",
   "Ich freue mich auf meinen Urlaub im Mai.",
   "Bei Dingen in der Zukunft heißt es „sich freuen auf“ + Akkusativ."
  ]
 ],
 "quellen": [
  [
   "Entgeltfortzahlungsgesetz, § 5 (Anzeige- und Nachweispflichten)",
   "https://www.gesetze-im-internet.de/entgfg/__5.html"
  ],
  [
   "Bundesurlaubsgesetz, § 9 (Erkrankung während des Urlaubs)",
   "https://www.gesetze-im-internet.de/burlg/__9.html"
  ]
 ],
 "stand": "15.12.2026",
 "faq": [
  [
   "Wie melde ich mich auf Deutsch krank?",
   "Am Telefon sagst du zum Beispiel: „Ich muss mich leider für heute krankmelden.“ Wenn du beim Arzt warst: „Ich bin bis einschließlich Freitag krankgeschrieben.“"
  ],
  [
   "Wie beantrage ich schriftlich Urlaub?",
   "Zum Beispiel: „Hiermit beantrage ich Urlaub vom 3. bis zum 14. August.“"
  ]
 ],
 "items": [
  {"t":"mc","q":"Sie sind krank und können heute nicht arbeiten. Was tun Sie?","opts":["Ich melde mich sofort im Betrieb krank.","Ich melde mich nach drei Tagen im Betrieb krank.","Ich melde mich erst, wenn ich wieder gesund bin."],"a":0,"why":"Laut Gesetz muss man dem Arbeitgeber die Arbeitsunfähigkeit „unverzüglich“ mitteilen, also so schnell wie möglich.","step":1},
  {"t":"mc","q":"Sie haben Fieber und rufen im Betrieb an. Ihre Chefin sagt: „Guten Morgen, was gibt es?“ Was antworten Sie am besten?","opts":["Guten Morgen, ich muss mich leider krankmelden. Ich gehe gleich zum Arzt und melde mich danach.","Guten Morgen, ich komme heute vielleicht später. Es kann aber auch sein, dass ich nicht komme.","Guten Morgen, ich habe Fieber. Wissen Sie vielleicht, welches Medikament ich nehmen sollte?"],"a":0,"why":"Die Chefin muss klar wissen, dass Sie nicht kommen und wann Sie sich wieder melden.","step":1},
  {"t":"gap","q":"Guten Morgen, ich möchte mich für heute ___. (dem Betrieb sagen, dass man krank ist)","a":["krankmelden"],"why":"„Sich krankmelden“ ist ein trennbares Verb; im Infinitiv am Satzende schreibt man es zusammen.","step":1},
  {"t":"gap","q":"Haben Sie Ihren Sommerurlaub schon ___? (beantragen)","a":["beantragt"],"why":"Das Perfekt braucht das Partizip II; Verben mit „be-“ bilden es ohne „ge-“.","step":1},
  {"t":"order","words":["Während","meines Urlaubs","werde ich","von Frau Okafor","vertreten."],"sol":"Während meines Urlaubs werde ich von Frau Okafor vertreten.","why":"Nach „während“ steht der Genitiv, und im Passiv steht das Partizip „vertreten“ am Ende.","step":1},
  {"t":"fix","good":"Können Sie mich am Montag bitte vertreten?","bad":"Können Sie mir am Montag bitte vertreten?","why":"Das Verb „vertreten“ steht mit dem Akkusativ: jemanden vertreten.","step":1},
  {"t":"mc","text":"Guten Tag,\nvielen Dank für Ihre Nachricht. Ich bin bis einschließlich 17. Juli nicht im Büro und lese in dieser Zeit keine E-Mails. Ihre Nachricht wird nicht automatisch weitergeleitet. In dringenden Fällen wenden Sie sich bitte an meinen Kollegen Jonas Petrov, Durchwahl 214. Alle anderen Anfragen beantworte ich nach meiner Rückkehr.\nMit freundlichen Grüßen\nAmira Hassan","q":"Ihr Anliegen ist dringend. Was müssen Sie tun?","opts":["Herrn Petrov selbst kontaktieren","warten, bis Herr Petrov sich meldet","Frau Hassan noch eine E-Mail schreiben"],"a":0,"why":"Die Nachricht wird nicht weitergeleitet, deshalb müssen Sie sich selbst an Herrn Petrov wenden.","step":2},
  {"t":"mc","q":"Ein Kollege auf der Pflegestation fragt: „Könntest du am Samstag meinen Dienst übernehmen?“ Sie haben nur bis 14 Uhr Zeit. Was antworten Sie am besten?","opts":["Bis 14 Uhr kann ich dich gern vertreten. Findest du für danach noch jemanden?","Ja, ich übernehme deinen Dienst. Wir sehen dann, was am Nachmittag passiert.","Am Samstag habe ich selbst etwas vor. Frag doch einfach die anderen im Team."],"a":0,"why":"Sie bieten die Hilfe an, die möglich ist, und sagen klar, ab wann noch jemand fehlt.","step":2},
  {"t":"gap","q":"Der Urlaubsantrag muss von der Abteilungsleitung ___ werden. (unterschreiben)","a":["unterschrieben"],"why":"Passiv mit Modalverb braucht das Partizip II: unterschreiben – unterschrieben.","step":2},
  {"t":"mc","q":"Frau Lindner ist krank. Herr Costa übernimmt ihre Aufgaben. Welcher Satz verbindet das richtig?","opts":["Da Frau Lindner krank ist, übernimmt Herr Costa ihre Aufgaben.","Da Frau Lindner krank ist, Herr Costa übernimmt ihre Aufgaben.","Frau Lindner ist krank, deshalb Herr Costa übernimmt ihre Aufgaben."],"a":0,"why":"Nach dem Nebensatz mit „da“ und auch nach „deshalb“ kommt sofort das Verb.","step":2},
  {"t":"fix","good":"Ich habe letzte Woche einen Antrag auf Urlaub gestellt.","bad":"Ich habe letzte Woche einen Antrag auf Urlaub gegeben.","why":"Die feste Verbindung heißt „einen Antrag stellen“.","step":2},
  {"t":"order","words":["Wäre es","möglich,","dass ich","meinen Resturlaub","im März","nehme?"],"sol":"Wäre es möglich, dass ich meinen Resturlaub im März nehme?","alt":["Wäre es möglich, dass ich im März meinen Resturlaub nehme?"],"why":"„Wäre es möglich“ klingt höflich, und im Satz mit „dass“ steht das Verb am Ende.","step":2},
  {"t":"mc","text":"Hallo Mehmet, danke, dass du mich ab Montag vertrittst! Die Bestellung bei Firma Kranz ist schon raus, da musst du nichts mehr machen. Offen ist noch das Angebot für das Hotel Seeblick: Im Entwurf fehlen die Lieferkosten. Die Frist läuft am Mittwoch ab. Falls die Kundin anruft, sag ihr bitte, dass ich ab dem 20. wieder da bin. Viele Grüße, Nora","q":"Was muss Mehmet bis Mittwoch erledigen?","opts":["das Angebot für das Hotel fertigstellen","die Bestellung bei Firma Kranz aufgeben","die Kundin vom Hotel Seeblick anrufen"],"a":0,"why":"Beim Angebot fehlen noch die Lieferkosten und die Frist endet am Mittwoch; die Bestellung ist schon erledigt.","step":3},
  {"t":"gap","q":"___ einer Erkältung konnte Herr Brandt die IT-Schulung nicht leiten. (Präposition für den Grund, mit Genitiv)","a":["Wegen","Aufgrund","Auf Grund","Infolge"],"why":"„Wegen“ und „aufgrund“ nennen den Grund und stehen mit dem Genitiv: einer Erkältung.","step":3},
  {"t":"mc","q":"Sie arbeiten im Verkauf. Ihr Chef sagt: „Im Dezember kann ich Ihnen leider keinen Urlaub geben, da ist zu viel los.“ Was antworten Sie am besten?","opts":["Das verstehe ich. Wäre stattdessen die zweite Januarwoche möglich?","Das verstehe ich. Die Reise im Dezember buche ich aber trotzdem.","Das ist schade. Dann werde ich im Dezember wahrscheinlich krank."],"a":0,"why":"Sie zeigen Verständnis und schlagen mit dem Konjunktiv II höflich einen anderen Termin vor.","step":3},
  {"t":"mc","q":"Sie werden im Urlaub krank und haben dafür eine ärztliche Bescheinigung. Was gilt für diese Krankheitstage?","opts":["Sie werden nicht auf den Jahresurlaub angerechnet.","Sie werden ganz auf den Jahresurlaub angerechnet.","Sie werden zur Hälfte auf den Jahresurlaub angerechnet."],"a":0,"why":"So steht es im Bundesurlaubsgesetz (§ 9): Ärztlich nachgewiesene Tage der Arbeitsunfähigkeit zählen nicht als Urlaub.","step":3}
 ]
},
{
 "id": "sicherheit",
 "level": "B2",
 "icon": "🦺",
 "title": "Arbeitssicherheit und Unfall",
 "kurz": "Du lernst Wörter für Schutz, Gefahr und Unfall bei der Arbeit. Du übst, Gefahren zu melden und einen Unfall sachlich zu beschreiben.",
 "tabelle": {
  "head": [
   "Wort oder Ausdruck",
   "Das bedeutet es"
  ],
  "rows": [
   [
    "die Schutzausrüstung",
    "Dinge, die den Körper schützen, z. B. Helm, Brille, Handschuhe"
   ],
   [
    "die Unterweisung",
    "der Betrieb erklärt, wie man sicher arbeitet"
   ],
   [
    "der Fluchtweg",
    "der Weg, auf dem man bei Gefahr schnell nach draußen kommt"
   ],
   [
    "der Beinaheunfall",
    "fast ist ein Unfall passiert, aber niemand wurde verletzt"
   ],
   [
    "Erste Hilfe leisten",
    "einer verletzten Person sofort helfen"
   ],
   [
    "Maßnahmen ergreifen",
    "etwas tun, um ein Problem zu lösen"
   ],
   [
    "eine Gefahr beseitigen",
    "dafür sorgen, dass etwas nicht mehr gefährlich ist"
   ],
   [
    "die Unfallanzeige",
    "die offizielle Meldung über einen Unfall"
   ]
  ]
 },
 "beispiele": [
  "*Ich möchte eine Gefahr melden:* Im Flur ist der Boden nass.",
  "*Vorsicht*, das Gerät *ist defekt*!",
  "Bitte *halten Sie den Fluchtweg frei*.",
  "*Wo finde ich* den Verbandkasten?",
  "*Könnten Sie mir zeigen*, wie man die Maschine sicher ausschaltet?",
  "*Der Unfall ereignete sich* gegen 10 Uhr in der Küche."
 ],
 "fehler": [
  [
   "Ich habe mich den Arm gebrochen.",
   "Ich habe mir den Arm gebrochen.",
   "Der Arm steht im Akkusativ, deshalb steht die Person im Dativ: mir."
  ],
  [
   "Passen Sie auf die Stufe!",
   "Passen Sie auf die Stufe auf!",
   "Das Verb „aufpassen“ ist trennbar: „auf“ steht noch einmal am Ende."
  ],
  [
   "Der Feuerlöscher hängt an die Wand.",
   "Der Feuerlöscher hängt an der Wand.",
   "Auf die Frage „Wo?“ steht nach „an“ der Dativ."
  ]
 ],
 "quellen": [
  [
   "Arbeitsschutzgesetz, § 16 (Besondere Unterstützungspflichten)",
   "https://www.gesetze-im-internet.de/arbschg/__16.html"
  ],
  [
   "Sozialgesetzbuch VII, § 193 (Pflicht zur Anzeige eines Versicherungsfalls)",
   "https://www.gesetze-im-internet.de/sgb_7/__193.html"
  ]
 ],
 "stand": "15.12.2026",
 "faq": [
  [
   "Wie melde ich eine Gefahr am Arbeitsplatz?",
   "Sag, was los ist und wo: „Ich möchte eine Gefahr melden: Im Flur ist der Boden nass.“"
  ],
  [
   "Wie beschreibe ich einen Arbeitsunfall?",
   "Sachlich, mit Zeit und Ort: „Der Unfall ereignete sich gegen 10 Uhr in der Küche.“"
  ]
 ],
 "items": [
  {"t":"mc","q":"An einer Tür im Lager steht: „Fluchtweg – bitte freihalten!“ Was bedeutet das?","opts":["Hier darf man nichts abstellen.","Hier darf man nicht durchgehen.","Hier muss man die Tür abschließen."],"a":0,"why":"„Freihalten“ heißt, dass nichts im Weg stehen darf, damit alle schnell hinauskommen.","step":1},
  {"t":"mc","q":"In der Küche ruft eine Kollegin: „Ich habe mich geschnitten, es blutet stark!“ Was antworten Sie am besten?","opts":["Setz dich hin. Ich hole sofort den Verbandkasten und den Ersthelfer.","Das ist nicht so schlimm. Mach noch das Gemüse fertig, dann schauen wir.","Das passiert, wenn man sich beeilt. Nimm beim nächsten Mal ein anderes Messer."],"a":0,"why":"Bei einer Verletzung ist schnelle Hilfe am wichtigsten; über die Ursache spricht man später.","step":1},
  {"t":"gap","q":"In der Werkstatt müssen Schutzbrillen ___ werden. (tragen)","a":["getragen"],"why":"Passiv mit Modalverb: Partizip II „getragen“ + „werden“.","step":1},
  {"t":"gap","q":"Nach dem Sturz hat eine Kollegin sofort Erste Hilfe ___. (leisten)","a":["geleistet"],"why":"Die feste Verbindung heißt „Erste Hilfe leisten“, im Perfekt: hat geleistet.","step":1},
  {"t":"order","words":["Defekte Geräte","dürfen","auf keinen Fall","weiter","benutzt","werden."],"sol":"Defekte Geräte dürfen auf keinen Fall weiter benutzt werden.","why":"Das Modalverb steht auf Position 2, Partizip und „werden“ stehen am Ende.","step":1,"alt":["Auf keinen Fall dürfen defekte Geräte weiter benutzt werden."]},
  {"t":"fix","good":"Im Lager darf man nicht rauchen, das ist verboten.","bad":"Im Lager muss man nicht rauchen, das ist verboten.","why":"Ein Verbot heißt „nicht dürfen“; „nicht müssen“ bedeutet nur, dass es nicht nötig ist.","step":1},
  {"t":"mc","text":"Achtung! Im Flur vor der Wäscherei ist der Boden wegen eines Wasserschadens rutschig. Der Bereich ist voraussichtlich bis Donnerstag gesperrt. Bitte benutzen Sie den Aufzug B, um Wäschewagen auf die Stationen zu bringen. Der Notausgang am Ende des Flurs darf nur im Notfall benutzt werden. Bei Fragen wenden Sie sich bitte an Herrn Yilmaz von der Haustechnik, Telefon 118.","q":"Sie sollen heute frische Wäsche auf die Station bringen. Was tun Sie?","opts":["Ich nehme den Aufzug B.","Ich gehe langsam durch den Flur.","Ich warte damit bis Donnerstag."],"a":0,"why":"Der Flur ist gesperrt, und im Aushang steht, dass man für die Wäschewagen den Aufzug B benutzen soll.","step":2},
  {"t":"mc","q":"Im Lager gilt Helmpflicht. Ein Kollege sagt: „Für die fünf Minuten brauche ich keinen Helm.“ Was antworten Sie am besten?","opts":["Setz ihn bitte trotzdem auf. Ein Unfall passiert in einer Sekunde.","Da hast du recht. Für so kurze Zeit lohnt sich das wirklich nicht.","Das musst du wissen. Pass aber auf, dass die Chefin dich nicht sieht."],"a":0,"why":"Die Helmpflicht gilt immer, auch für kurze Zeit, und der Satz erinnert freundlich daran.","step":2},
  {"t":"gap","q":"Nach dem Unfall wurden sofort Maßnahmen ___. (ergreifen)","a":["ergriffen"],"why":"Die feste Verbindung heißt „Maßnahmen ergreifen“, das Partizip II ist „ergriffen“.","step":2},
  {"t":"mc","q":"Welcher Satz passt in einen Unfallbericht?","opts":["Beim Ausladen der Kisten rutschte der Mitarbeiter auf dem nassen Boden aus.","Beim Ausladen der Kisten hat es den Mitarbeiter plötzlich voll hingehauen.","Beim Ausladen der Kisten rutschte der Mitarbeiter aus, weil er nie aufpasst."],"a":0,"why":"Ein Unfallbericht ist sachlich und nennt nur Tatsachen, keine Umgangssprache und keine Vorwürfe.","step":2},
  {"t":"fix","good":"Der Unfall ist passiert, als die Leiter umfiel.","bad":"Der Unfall ist passiert worden, als die Leiter umfiel.","why":"Das Verb „passieren“ hat in dieser Bedeutung kein Passiv; das Perfekt heißt „ist passiert“.","step":2},
  {"t":"order","words":["Nachdem","der Alarm","ausgelöst","worden war,","verließen","alle","das Gebäude."],"sol":"Nachdem der Alarm ausgelöst worden war, verließen alle das Gebäude.","why":"Der Alarm kam zuerst, deshalb steht nach „nachdem“ das Plusquamperfekt im Passiv: ausgelöst worden war.","step":2},
  {"t":"mc","text":"Am 12. Mai gegen 9:20 Uhr fiel in Halle 2 ein Karton aus dem oberen Regal. Verletzt wurde niemand. Der Karton war nicht gesichert, obwohl dies in der Betriebsanweisung vorgeschrieben ist. Die Schichtleiterin ließ den Bereich sofort sperren. Anschließend wurden alle Regale überprüft. Die Unterweisung zum sicheren Lagern wird in der nächsten Woche wiederholt.","q":"Warum fiel der Karton herunter?","opts":["Er war nicht nach Vorschrift gesichert.","Es gab keine Vorschrift für die Sicherung.","Die Regale wurden gerade überprüft."],"a":0,"why":"Der Karton war nicht gesichert, obwohl die Betriebsanweisung das vorschreibt; überprüft wurde erst danach.","step":3},
  {"t":"gap","q":"Vor der Reinigung ist die Maschine unbedingt ___. (ausschalten: „sein“ + „zu“ + Infinitiv)","a":["auszuschalten"],"why":"„Ist auszuschalten“ bedeutet „muss ausgeschaltet werden“; bei trennbaren Verben steht „zu“ in der Mitte.","step":3},
  {"t":"mc","q":"In der IT-Abteilung sehen Sie, dass das Stromkabel am Drucker beschädigt ist. Ihre Teamleiterin fragt: „Gibt es etwas Neues?“ Was antworten Sie am besten?","opts":["Ja, das Kabel am Drucker ist beschädigt. Das müsste sofort repariert werden.","Ja, das Kabel am Drucker ist beschädigt. Ich klebe es nächste Woche mal ab.","Nein, eigentlich nicht. Nur der Drucker sieht nicht mehr ganz neu aus."],"a":0,"why":"Eine ernste Gefahr müssen Beschäftigte laut Arbeitsschutzgesetz (§ 16) sofort melden, deshalb sagen Sie es klar und direkt.","step":3},
  {"t":"mc","q":"Eine Angestellte ist nach einem Arbeitsunfall mehr als drei Tage arbeitsunfähig. Wer muss den Unfall der Unfallversicherung anzeigen?","opts":["das Unternehmen","die verletzte Person","die Krankenkasse"],"a":0,"why":"Laut Sozialgesetzbuch VII (§ 193) ist die Unfallanzeige in diesem Fall die Pflicht des Unternehmens.","step":3}
 ]
}
];
