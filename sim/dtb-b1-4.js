/* DTB B1 – Modelltest 4. Eigene Übungsaufgaben im Stil der Prüfung (Format: tools/sim/SCHEMA.md). */
(() => {
const CALL = [
  { s: 'f', t: 'Seniorenzentrum Am Rosenhang, Wohnbereich zwei, Sie sprechen mit Frau Nikolić. Guten Tag.' },
  { s: 'm', t: 'Guten Tag, Wagner hier, vom Sanitätshaus Mobil. Ist Frau Petrović da? Es geht um den Rollstuhl für Herrn Krause.' },
  { s: 'f', t: 'Frau Petrović ist gerade in einer Besprechung. Kann ich ihr etwas ausrichten?' },
  { s: 'm', t: 'Ja, bitte. Wir können den Rollstuhl leider nicht am Montag liefern. Die Krankenkasse hat noch nicht zugestimmt. Die Genehmigung kommt wahrscheinlich am Mittwoch, und dann liefern wir am Donnerstagnachmittag.' },
  { s: 'f', t: 'Donnerstagnachmittag, okay. Aber Herr Krause braucht den Rollstuhl eigentlich jetzt schon, er kann nicht mehr gut laufen.' },
  { s: 'm', t: 'Das weiß ich. Deshalb bringen wir morgen Vormittag einen Leihrollstuhl vorbei. Der ist natürlich kostenlos.' },
  { s: 'f', t: 'Ah, sehr gut. Morgen Vormittag, Leihrollstuhl, kostenlos.' },
  { s: 'm', t: 'Genau. Und Frau Petrović soll mir bitte bis Freitag noch die Körpergröße und das Gewicht von Herrn Krause schicken. Das brauchen wir für den neuen Rollstuhl.' },
  { s: 'f', t: 'Größe und Gewicht bis Freitag. Wie kann sie Sie erreichen?' },
  { s: 'm', t: 'Am besten unter meiner Durchwahl: null zwei null eins, drei sechs, vier zwei, null acht. Ich wiederhole: null zwei null eins, drei sechs, vier zwei, null acht.' },
  { s: 'f', t: 'Alles klar, Herr Wagner. Ich gebe es Frau Petrović gleich nach der Besprechung.' },
  { s: 'm', t: 'Danke schön. Auf Wiederhören!' }
];
(window.SIM = window.SIM || {})['dtb-b1-4'] = {
  id: 'dtb-b1-4', title: 'DTB B1 – Deutsch-Test für den Beruf (Modelltest 4)', short: 'DTB B1 · Test 4', provider: 'telc', level: 'B1',
  intro: 'Der vierte komplette Übungstest für den DTB B1 – mit neuen Situationen aus Altenpflege, Restaurantküche, Kfz-Werkstatt, Gebäudereinigung, Paketdienst und Arztpraxis.',
  rule: 'dtb',
  skills: { lesen: { label: 'Lesen', max: 60 }, hoeren: { label: 'Hören', max: 60 }, schreiben: { label: 'Schreiben', max: 60 }, sprechen: { label: 'Sprechen', max: 60 } },
  sections: [
    { id: 'lesen', title: 'Lesen', minutes: 40, note: 'Vier Teile. Arbeite zügig – pro Teil ca. 10 Minuten.', parts: [
      { title: 'Lesen Teil 1: Stellenanzeigen', skill: 'lesen', pts: 3,
        instr: 'Lesen Sie die Situationen 1–5 und die Anzeigen a–h. Welche Anzeige passt zu welcher Person? Jede Anzeige können Sie nur einmal verwenden. Drei Anzeigen bleiben übrig.',
        material: [
          { h: 'a) Seniorenzentrum Am Rosenhang', t: 'Pflegehelfer/innen (m/w/d) in Voll- oder Teilzeit, Früh- und Spätdienst. Den Pflegebasiskurs (200 Stunden) bezahlen wir und Sie lernen ihn in der Arbeitszeit. Deutsch ab B1.' },
          { h: 'b) Restaurant „Zur Linde“', t: 'Küchenhilfe (m/w/d) für den Abendservice, Di–Sa von 17 bis 23 Uhr. Minijob oder Teilzeit. Gemüse vorbereiten, Salate anrichten, Ordnung in der Küche. Ein warmes Essen pro Schicht ist gratis.' },
          { h: 'c) Autohaus Becker', t: 'Kfz-Mechatroniker/in (m/w/d) mit abgeschlossener Ausbildung. Sie arbeiten selbstständig an Pkw aller Marken. Führerschein Klasse B ist Pflicht.' },
          { h: 'd) Gebäudereinigung Blitzblank', t: 'Reinigungskräfte für Büros in der Innenstadt, Mo–Fr von 5 bis 8 Uhr – ideal als Nebenjob. Alle Einsatzorte sind gut mit Bus und Bahn zu erreichen.' },
          { h: 'e) Paketdienst FlinkExpress', t: 'Zusteller/innen (m/w/d) in Vollzeit, Mo–Sa ab 7 Uhr. Sie fahren mit unseren Elektro-Transportern. Führerschein Klasse B notwendig, Ortskenntnisse von Vorteil.' },
          { h: 'f) Reifenservice Kolbe', t: 'Helfer/in (m/w/d) für unsere Werkstatt in Vollzeit. Sie wechseln Reifen und Öl und helfen bei Reparaturen. Eine Ausbildung brauchen Sie nicht: Unsere Meisterin zeigt Ihnen Schritt für Schritt alles.' },
          { h: 'g) Stadtbibliothek', t: 'Aushilfe (m/w/d) am Samstag von 10 bis 16 Uhr. Sie sortieren zurückgegebene Bücher und helfen Besucherinnen und Besuchern am Computer.' },
          { h: 'h) Gärtnerei Grünfink', t: 'Saisonarbeit von März bis Oktober: Pflanzen gießen, umtopfen, Kunden helfen. Keine Vorkenntnisse nötig. Die Gärtnerei liegt außerhalb, ein eigenes Auto ist notwendig.' }
        ],
        opts: ['a) Seniorenzentrum Am Rosenhang', 'b) Restaurant „Zur Linde“', 'c) Autohaus Becker', 'd) Gebäudereinigung Blitzblank', 'e) Paketdienst FlinkExpress', 'f) Reifenservice Kolbe', 'g) Stadtbibliothek', 'h) Gärtnerei Grünfink'],
        items: [
          { q: '1. Mariam hat in Syrien als Krankenschwester gearbeitet. Ihre Anerkennung dauert noch. Bis dahin möchte sie in der Pflege arbeiten und eine Weiterbildung machen.', a: 0, why: 'Seniorenzentrum: Pflegehelferin, den Pflegebasiskurs „bezahlen wir“, Deutsch ab B1.' },
          { q: '2. Dimitri arbeitet tagsüber in einem Büro. Er sucht einen Nebenjob am frühen Morgen. Ein Auto hat er nicht.', a: 3, why: 'Blitzblank: 5 bis 8 Uhr, „ideal als Nebenjob“, gut mit Bus und Bahn zu erreichen.' },
          { q: '3. Fatou hat einen Führerschein und fährt gern. Sie möchte auch bei der Arbeit viel fahren und sucht eine Vollzeitstelle.', a: 4, why: 'FlinkExpress: Zusteller/in in Vollzeit, Führerschein Klasse B.' },
          { q: '4. Kenan repariert gern Autos, hat aber keine Ausbildung. Er sucht eine Stelle in einer Werkstatt, wo er alles lernen kann.', a: 5, why: 'Reifenservice Kolbe: Hilfe in der Werkstatt, „Eine Ausbildung brauchen Sie nicht“. Das Autohaus (c) verlangt eine abgeschlossene Ausbildung.' },
          { q: '5. Ana kocht sehr gern. Morgens bringt sie ihre Kinder in die Schule, deshalb kann sie nur abends arbeiten.', a: 1, why: 'Restaurant „Zur Linde“: Küchenhilfe für den Abendservice von 17 bis 23 Uhr.' }
        ] },
      { title: 'Lesen Teil 2: Informationen für neue Mitarbeitende', skill: 'lesen', pts: 3,
        instr: 'Lesen Sie den Text und die Aufgaben 6–9. Welche Antwort (a, b oder c) passt am besten?',
        material: [{ h: 'Seniorenzentrum Am Rosenhang – Wichtige Informationen für neue Mitarbeitende', t: '1. Dienstplan\nDer Dienstplan für den nächsten Monat hängt immer am 20. im Dienstzimmer und steht auch in der Mitarbeiter-App. Möchten Sie einen Dienst tauschen, sprechen Sie bitte mit Ihrer Wohnbereichsleitung – spätestens drei Tage vorher. Tauschen Sie nicht nur unter Kollegen.\n\n2. Pflichtfortbildungen\nErste Hilfe und Brandschutz sind für alle Pflicht, einmal im Jahr. Die Fortbildungen zählen als Arbeitszeit. Die Termine finden Sie am Schwarzen Brett neben der Küche.\n\n3. Essen\nIn der Cafeteria kostet das Mittagessen für Mitarbeitende 3,50 Euro. Wer Spätdienst hat, bekommt das Abendessen kostenlos. Getränke wie Wasser, Tee und Kaffee sind immer gratis.\n\n4. Kinderbetreuung\nWir haben fünf Plätze in der Kita „Kleine Hände“ direkt neben dem Haus. Wenn Sie Interesse haben, melden Sie sich bei Frau Reuter im Personalbüro. Bitte rechnen Sie mit einer Wartezeit von ungefähr drei Monaten.' }],
        items: [
          { q: '6. Wer einen Dienst tauschen möchte, …', opts: ['a) macht das direkt mit einer Kollegin.', 'b) spricht vorher mit der Wohnbereichsleitung.', 'c) schreibt es am 20. in die App.'], a: 1, why: '„… sprechen Sie bitte mit Ihrer Wohnbereichsleitung – spätestens drei Tage vorher. Tauschen Sie nicht nur unter Kollegen.“' },
          { q: '7. Die Fortbildung in Erster Hilfe …', opts: ['a) gilt als Arbeitszeit.', 'b) macht man nur im ersten Jahr.', 'c) ist freiwillig.'], a: 0, why: '„Die Fortbildungen zählen als Arbeitszeit.“ Sie sind Pflicht, einmal im Jahr.' },
          { q: '8. Was gilt für das Essen?', opts: ['a) Das Mittagessen ist für alle kostenlos.', 'b) Kaffee kostet 3,50 Euro.', 'c) Im Spätdienst muss man für das Abendessen nichts bezahlen.'], a: 2, why: '„Wer Spätdienst hat, bekommt das Abendessen kostenlos.“' },
          { q: '9. Einen Platz in der Kita „Kleine Hände“ …', opts: ['a) beantragt man bei der Wohnbereichsleitung.', 'b) gibt es nur für Kinder unter drei Jahren.', 'c) bekommt man meistens erst nach einigen Monaten.'], a: 2, why: '„Bitte rechnen Sie mit einer Wartezeit von ungefähr drei Monaten.“ Anmeldung bei Frau Reuter im Personalbüro.' }
        ] },
      { title: 'Lesen Teil 3: Arbeitsanweisungen verstehen', skill: 'lesen', pts: 3,
        instr: 'Lesen Sie den Text und die Aufgaben 10–13. Welche Antwort (a, b oder c) passt am besten?',
        material: [{ h: 'Restaurant „Zur Linde“ – Hygieneregeln für die Küche', t: '• Ringe, Armbänder und Uhren legen Sie vor Dienstbeginn ab und schließen sie in Ihren Spind ein.\n• Lieferungen: Kühlware kommt innerhalb von 15 Minuten in den Kühlraum. Ist eine Verpackung beschädigt, nehmen Sie die Ware nicht an, sondern holen Sie den Küchenchef.\n• Im Kühlraum liegt rohes Fleisch immer im untersten Regal, Gemüse und Salat oben.\n• Reste aus dem Abendservice bekommen ein Etikett mit Datum und Inhalt. Sie dürfen höchstens bis zum nächsten Tag verwendet werden.\n• Wenn Sie Durchfall oder Erbrechen haben, dürfen Sie nicht in der Küche arbeiten. Rufen Sie bitte bis 14 Uhr den Küchenchef an.\n• Nach dem letzten Spülgang reinigen Sie die Siebe der Spülmaschine und lassen die Tür offen, damit sie trocknen kann.' }],
        items: [
          { q: '10. Was muss man vor Dienstbeginn machen?', opts: ['a) Den Kühlraum kontrollieren.', 'b) Schmuck und Uhr in den Spind legen.', 'c) Die Spülmaschine öffnen.'], a: 1, why: '„Ringe, Armbänder und Uhren legen Sie vor Dienstbeginn ab und schließen sie in Ihren Spind ein.“' },
          { q: '11. Wenn die Verpackung einer Lieferung kaputt ist, …', opts: ['a) holt man den Küchenchef.', 'b) stellt man die Ware schnell in den Kühlraum.', 'c) legt man die Ware ins unterste Regal.'], a: 0, why: '„… nehmen Sie die Ware nicht an, sondern holen Sie den Küchenchef.“' },
          { q: '12. Reste vom Abend …', opts: ['a) muss man noch am selben Abend wegwerfen.', 'b) darf das Personal mit nach Hause nehmen.', 'c) bekommen ein Etikett mit Datum und Inhalt.'], a: 2, why: '„Reste aus dem Abendservice bekommen ein Etikett mit Datum und Inhalt.“' },
          { q: '13. Wenn man Durchfall hat, …', opts: ['a) arbeitet man nur an der Spülmaschine.', 'b) kommt man trotzdem und trägt Handschuhe.', 'c) ruft man bis 14 Uhr den Küchenchef an.'], a: 2, why: '„… dürfen Sie nicht in der Küche arbeiten. Rufen Sie bitte bis 14 Uhr den Küchenchef an.“' }
        ] },
      { title: 'Lesen Teil 4: Aufgaben und Aufgabenverteilung', skill: 'lesen', pts: 3,
        instr: 'Lesen Sie die E-Mail und die Aussagen 14–18. Sind die Aussagen richtig oder falsch?',
        material: [{ h: 'E-Mail', t: 'Von: Holger Becker (Werkstattleitung)\nAn: Team Werkstatt\nBetreff: Reifensaison ab 12. Oktober\n\nHallo zusammen,\n\nam Montag, 12. Oktober, beginnt die Reifensaison. In den nächsten drei Wochen öffnet die Werkstatt schon um 6:30 Uhr statt um 7 Uhr. Samstags arbeiten wir von 8 bis 13 Uhr. Die Samstage verteile ich im Team: Jede und jeder arbeitet höchstens zwei Samstage. Die Stunden bekommt ihr als Freizeit zurück oder ausgezahlt – das dürft ihr selbst wählen.\n\nTermine macht nur das Serviceteam, am Telefon oder online. Bitte nehmt keine Kunden spontan an, auch keine Stammkunden, sonst wird es zu voll. Ausnahme: Bei einer Reifenpanne helft ihr natürlich sofort.\n\nDie eingelagerten Reifen holt Goran jeden Morgen aus Halle 2. Dafür nimmt er den Gabelstapler, der Schlüssel liegt bei mir im Büro.\n\nNach jedem Reifenwechsel zieht ihr die Radmuttern mit dem Drehmomentschlüssel fest und unterschreibt im Auftrag. Sagt den Kunden bitte, dass sie nach 50 Kilometern die Schrauben bei uns nachziehen lassen sollen – das ist kostenlos.\n\nAls Dankeschön gibt es am Freitag, 30. Oktober, nach Feierabend Pizza für alle.\n\nViele Grüße\nHolger' }],
        opts: ['Richtig', 'Falsch'],
        items: [
          { q: '14. In der Reifensaison beginnt die Arbeit in der Werkstatt früher als sonst.', a: 0, why: '„… öffnet die Werkstatt schon um 6:30 Uhr statt um 7 Uhr.“' },
          { q: '15. Alle müssen in dieser Zeit jeden Samstag arbeiten.', a: 1, why: '„Jede und jeder arbeitet höchstens zwei Samstage.“' },
          { q: '16. Für die Arbeit am Samstag bekommt man nur Geld, keine Freizeit.', a: 1, why: '„… als Freizeit zurück oder ausgezahlt – das dürft ihr selbst wählen.“' },
          { q: '17. Bei einer Reifenpanne darf man Kunden auch ohne Termin helfen.', a: 0, why: '„Ausnahme: Bei einer Reifenpanne helft ihr natürlich sofort.“' },
          { q: '18. Das Nachziehen der Schrauben kostet für die Kunden extra.', a: 1, why: '„… nach 50 Kilometern die Schrauben bei uns nachziehen lassen – das ist kostenlos.“' }
        ] }
    ] },
    { id: 'lesen-schreiben', title: 'Lesen und Schreiben', minutes: 20, note: 'Erst die E-Mail und die Notiz genau lesen, dann die Aufgaben lösen und die Antwort schreiben.', parts: [
      { title: 'Lesen und Schreiben Teil 1: Eine Kundenbeschwerde verstehen', skill: 'lesen', pts: 3,
        instr: 'Sie arbeiten im Büro der Gebäudereinigung Blitzblank in Duisburg. Lesen Sie die E-Mail eines Kunden und die Notiz Ihrer Chefin. Lösen Sie die Aufgaben 19 und 20.',
        material: [
          { h: 'E-Mail von Herrn Lorenz', t: 'Von: Stefan Lorenz, Büro Lorenz & Partner, Duisburg\nAn: info@blitzblank-reinigung.de\nBetreff: Reinigung unserer Büroräume\n\nSehr geehrte Damen und Herren,\n\nseit zwei Wochen kommt eine neue Reinigungskraft zu uns. Sie ist sehr freundlich, aber in der Küche werden die Mülleimer nicht mehr geleert. Am Montagmorgen riecht es dort sehr unangenehm, und wir haben am Montag immer Besuch von Kunden.\n\nAußerdem möchte ich fragen, ob Sie im Frühjahr auch unsere Fenster putzen können. Wir haben zwölf Fenster im ersten Stock.\n\nMit freundlichen Grüßen\nStefan Lorenz' },
          { h: 'Notiz der Chefin', t: 'Bitte heute noch Herrn Lorenz antworten!\n– entschuldigen: Küche fehlte im Arbeitsplan der neuen Kollegin\n– Plan ist korrigiert, Objektleiterin Frau Kaya kontrolliert am Freitag\n– Fenster: ja, gern, im März oder April – Preis: 12 Fenster = 180 Euro\n– Wunschtermin für die Fenster erfragen\n– Kontakt Frau Kaya: 0176 4455 2310' }
        ],
        items: [
          { q: '19. Worüber beschwert sich Herr Lorenz?', opts: ['a) Die Reinigungskraft ist unfreundlich.', 'b) Die Reinigungskraft kommt zu spät.', 'c) Der Müll in der Küche wird nicht weggebracht.'], a: 2, why: '„… in der Küche werden die Mülleimer nicht mehr geleert.“ Die Reinigungskraft ist „sehr freundlich“.' },
          { q: '20. Was möchte Herr Lorenz außerdem wissen?', opts: ['a) Ob die Firma auch Fenster putzt.', 'b) Wie viel die Büroreinigung im Monat kostet.', 'c) Ob er eine andere Reinigungskraft bekommt.'], a: 0, why: '„… ob Sie im Frühjahr auch unsere Fenster putzen können.“' }
        ] },
      { kind: 'write', title: 'Lesen und Schreiben Teil 2: Eine Antwort-E-Mail schreiben', skill: 'schreiben', pts: 25,
        instr: 'Schreiben Sie eine Antwort an Herrn Lorenz. Berücksichtigen Sie alle Punkte aus der Notiz Ihrer Chefin. Schreiben Sie zu jedem Punkt mindestens zwei Sätze. Achten Sie auf Anrede, Gruß und eine passende Reihenfolge.',
        options: [{ h: 'Aufgabe', situation: 'Sie arbeiten im Büro der Gebäudereinigung Blitzblank. Herr Lorenz beschwert sich über die Reinigung in der Küche und fragt nach einer Fensterreinigung.', task: 'Antworten Sie Herrn Lorenz per E-Mail und setzen Sie die Anweisungen Ihrer Chefin um.',
          points: ['sich entschuldigen und den Grund nennen', 'die Lösung erklären (Plan korrigiert, Kontrolle am Freitag)', 'auf die Frage nach den Fenstern antworten (März/April, Preis)', 'nach einem Wunschtermin fragen und den Kontakt nennen'],
          muster: 'Sehr geehrter Herr Lorenz,\n\nvielen Dank für Ihre E-Mail. Es tut uns sehr leid, dass die Mülleimer in Ihrer Küche nicht geleert wurden. Leider fehlte die Küche im Arbeitsplan unserer neuen Kollegin.\n\nWir haben den Plan inzwischen korrigiert. Unsere Objektleiterin, Frau Kaya, kontrolliert am Freitag persönlich, ob jetzt alles in Ordnung ist.\n\nIhre Fenster putzen wir sehr gern. Das ist im März oder April möglich. Für zwölf Fenster kostet die Reinigung 180 Euro.\n\nWann würde es Ihnen am besten passen? Bitte nennen Sie uns einen Wunschtermin. Sie können auch direkt Frau Kaya anrufen: 0176 4455 2310.\n\nMit freundlichen Grüßen\nIhr Team der Gebäudereinigung Blitzblank' }],
        minWords: 70,
        check: ['Formelle Anrede („Sehr geehrter Herr Lorenz“) und Gruß („Mit freundlichen Grüßen“)', 'Entschuldigung mit Grund (Küche fehlte im Plan)', 'Lösung: Plan korrigiert, Kontrolle durch Frau Kaya am Freitag', 'Fenster: Zeitraum März/April und Preis 180 Euro', 'Frage nach dem Wunschtermin und Telefonnummer von Frau Kaya', 'Mindestens 70 Wörter, Sie-Form durchgehend'] }
    ] },
    { id: 'hoeren', title: 'Hören', minutes: 20, note: 'Du hörst alle vier Teile nur einmal. Lies die Aufgaben immer vor dem Hören.', parts: [
      { title: 'Hören Teil 1: Arbeitsabläufe, Probleme, Vorschläge', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören vier Gespräche. Sie hören jedes Gespräch einmal. Lösen Sie zu jedem Gespräch zwei Aufgaben: Ist die Aussage richtig oder falsch? Und welche Antwort (a, b oder c) passt am besten?',
        audio: [
          { h: 'Gespräch 1', lines: [
            { s: 'm', t: 'Ewa, geht dein Scanner schon wieder nicht?' },
            { s: 'f', t: 'Nein, der Akku ist leer. Dabei habe ich ihn gestern Abend in die Ladestation gesteckt.' },
            { s: 'm', t: 'Ach so, die Station in der Ecke ist kaputt. Das hat der Chef heute Morgen gesagt. Nimm einfach den Ersatzscanner aus dem Büro.' },
            { s: 'f', t: 'Okay, mach ich. Und meine Tour heute, ist das wieder die Nordstadt?' },
            { s: 'm', t: 'Nein, heute fährst du die Südstadt. Jan hat Urlaub. Die Liste liegt schon auf deinem Wagen.' },
            { s: 'f', t: 'Gut, Südstadt. Dann los.' }
          ] },
          { h: 'Gespräch 2', lines: [
            { s: 'f', t: 'Thomas, Frau Schäfer aus Zimmer vierzehn hat heute wieder fast nichts gegessen.' },
            { s: 'm', t: 'Hm, das ist schon der dritte Tag. Hat sie Schmerzen beim Kauen?' },
            { s: 'f', t: 'Ja, sie sagt, ihre Zahnprothese drückt.' },
            { s: 'm', t: 'Dann schreiben wir das in die Dokumentation, und ich rufe gleich die Zahnärztin an. Bis dahin bekommt sie weiches Essen, Suppe oder Kartoffelbrei.' },
            { s: 'f', t: 'Und trinkt sie genug?' },
            { s: 'm', t: 'Das kontrollierst du bitte. Schreib alles ins Trinkprotokoll.' }
          ] },
          { h: 'Gespräch 3', lines: [
            { s: 'f', t: 'Chef, Tisch acht fragt, ob im Pesto Nüsse sind. Der Gast hat eine Allergie.' },
            { s: 'm', t: 'Ja, da sind Pinienkerne und Cashews drin. Das darf er auf keinen Fall essen.' },
            { s: 'f', t: 'Was kann ich ihm stattdessen anbieten?' },
            { s: 'm', t: 'Die Nudeln mit Tomatensoße. Die mache ich ganz frisch in einem sauberen Topf. Das dauert aber zehn Minuten länger.' },
            { s: 'f', t: 'Okay, ich sage es ihm. Und der Nachtisch?' },
            { s: 'm', t: 'Im Tiramisu sind keine Nüsse. Aber frag mich lieber noch mal, bevor du es bringst.' }
          ] },
          { h: 'Gespräch 4', lines: [
            { s: 'm', t: 'Luca, der Kunde mit dem grauen Golf hat gerade angerufen. Sind die Bremsen fertig?' },
            { s: 'm2', t: 'Vorne ja. Aber für hinten fehlen noch die Bremsbeläge. Die Lieferung kommt erst um drei.' },
            { s: 'm', t: 'Hm. Der Kunde braucht das Auto heute Abend. Ruf ihn bitte an und sag ihm, dass er es um fünf abholen kann.' },
            { s: 'm2', t: 'Soll ich ihm einen Leihwagen anbieten?' },
            { s: 'm', t: 'Nein, er wohnt hier um die Ecke. Aber sag ihm, dass es nicht teurer wird.' }
          ] }
        ],
        items: [
          { au: 0, q: '21. Die Ladestation für die Scanner ist kaputt.', opts: ['Richtig', 'Falsch'], a: 0, why: '„… die Station in der Ecke ist kaputt. Das hat der Chef heute Morgen gesagt.“' },
          { au: 0, q: '22. Wohin fährt Ewa heute?', opts: ['a) In die Nordstadt.', 'b) In die Südstadt.', 'c) Ins Büro.'], a: 1, why: '„Nein, heute fährst du die Südstadt.“' },
          { au: 1, q: '23. Frau Schäfer hat ein Problem mit ihren Zähnen.', opts: ['Richtig', 'Falsch'], a: 0, why: '„… ihre Zahnprothese drückt.“' },
          { au: 1, q: '24. Was macht Thomas?', opts: ['a) Er schreibt das Trinkprotokoll.', 'b) Er bringt Frau Schäfer ins Krankenhaus.', 'c) Er ruft die Zahnärztin an.'], a: 2, why: '„… ich rufe gleich die Zahnärztin an.“ Das Trinkprotokoll macht die Kollegin.' },
          { au: 2, q: '25. Der Gast kann das Pesto essen.', opts: ['Richtig', 'Falsch'], a: 1, why: 'Im Pesto sind Nüsse: „Das darf er auf keinen Fall essen.“' },
          { au: 2, q: '26. Was kann der Gast stattdessen bestellen?', opts: ['a) Einen Salat ohne Nüsse.', 'b) Pesto ohne Pinienkerne.', 'c) Nudeln mit Tomatensoße.'], a: 2, why: '„Die Nudeln mit Tomatensoße. Die mache ich ganz frisch …“' },
          { au: 3, q: '27. Die Bremsen sind vorne und hinten fertig.', opts: ['Richtig', 'Falsch'], a: 1, why: '„Vorne ja. Aber für hinten fehlen noch die Bremsbeläge.“' },
          { au: 3, q: '28. Wann kann der Kunde das Auto abholen?', opts: ['a) Um drei Uhr.', 'b) Um fünf Uhr.', 'c) Morgen früh.'], a: 1, why: '„… sag ihm, dass er es um fünf abholen kann.“ Um drei kommen erst die Bremsbeläge.' }
        ] },
      { title: 'Hören Teil 2: Meinungen', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören eine Teambesprechung in einer Reinigungsfirma. Sie hören das Gespräch einmal. Was meinen die Personen? Ordnen Sie zu: Welche Aussage (a–d) passt zu welcher Person? Zwei Aussagen passen nicht.',
        audio: [{ h: 'Teambesprechung', lines: [
          { s: 'f', t: 'Zum Schluss noch ein Thema: Die Firma Lorenz möchte, dass wir ihre Büros ab nächstem Monat tagsüber reinigen, also während die Leute arbeiten, und nicht mehr abends. Frau Mendes, was meinen Sie?' },
          { s: 'f2', t: 'Also, für mich wäre das super. Ich habe zwei Kinder, und abends ist es immer schwierig, jemanden zu finden, der auf sie aufpasst. Wenn ich tagsüber arbeite, bin ich abends bei meiner Familie.' },
          { s: 'f', t: 'Und Sie, Herr Kowalczyk?' },
          { s: 'm', t: 'Hm, ich sehe da ein Problem. Wenn die Leute im Büro sitzen und telefonieren, können wir nicht staubsaugen, das ist viel zu laut. Dann müssen wir die Arbeit anders planen. Zum Beispiel die Büros in der Mittagspause und die Flure und Toiletten am Vormittag.' },
          { s: 'f', t: 'Gute Idee. Das bespreche ich mit dem Kunden.' }
        ] }],
        opts: ['a) Die Kunden wollen für die Reinigung weniger bezahlen.', 'b) Die Arbeit am Tag passt besser zum Familienleben.', 'c) Am Abend kann man gründlicher putzen.', 'd) Wegen des Lärms muss man die Arbeit am Tag anders organisieren.'],
        items: [
          { au: 0, q: '29. Frau Mendes', a: 1, why: '„Wenn ich tagsüber arbeite, bin ich abends bei meiner Familie.“' },
          { au: 0, q: '30. Herr Kowalczyk', a: 3, why: '„… können wir nicht staubsaugen, das ist viel zu laut. Dann müssen wir die Arbeit anders planen.“' }
        ] },
      { title: 'Hören Teil 3: Gespräche über Produkte und Abläufe', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören zwei Gespräche. Sie hören jedes Gespräch einmal. Lösen Sie zu jedem Gespräch zwei Aufgaben. Welche Antwort (a, b oder c) passt am besten?',
        audio: [
          { h: 'Gespräch 1', lines: [
            { s: 'm', t: 'Frau Çelik, ab heute benutzen alle Fahrerinnen und Fahrer die neue Zustell-App. Haben Sie sie schon auf dem Handy?' },
            { s: 'f', t: 'Ja, gestern installiert. Was ist denn anders?' },
            { s: 'm', t: 'Wenn niemand zu Hause ist und der Kunde einen Ablageort erlaubt hat, zum Beispiel die Garage, dann machen Sie ein Foto vom Paket. Die App schickt das Foto automatisch an den Kunden.' },
            { s: 'f', t: 'Und wenn er keinen Ablageort angegeben hat?' },
            { s: 'm', t: 'Dann versuchen Sie es zuerst bei den Nachbarn. Wenn das nicht klappt, bringen Sie das Paket in den Paketshop. Die Karte für den Briefkasten brauchen Sie nicht mehr. Der Kunde bekommt eine Nachricht aufs Handy.' },
            { s: 'f', t: 'Das spart Zeit. Danke!' }
          ] },
          { h: 'Gespräch 2', lines: [
            { s: 'f', t: 'Herr Yıldız, ab Montag können unsere Patienten ihre Termine auch online buchen.' },
            { s: 'm', t: 'Und was ändert sich dann für uns am Empfang?' },
            { s: 'f', t: 'Sie prüfen jeden Morgen um acht die neuen Online-Termine im Kalender. Wenn jemand eine Vorsorgeuntersuchung gebucht hat, rufen Sie ihn an und sagen ihm, dass er nüchtern kommen muss, also ohne Frühstück.' },
            { s: 'm', t: 'Okay. Und was ist mit Notfällen?' },
            { s: 'f', t: 'Akute Fälle kann man nicht online buchen. Diese Patienten rufen weiter an oder kommen einfach in die offene Sprechstunde, von acht bis zehn Uhr.' },
            { s: 'm', t: 'Alles klar.' }
          ] }
        ],
        items: [
          { au: 0, q: '31. Wann macht man ein Foto vom Paket?', opts: ['a) Bei jeder Zustellung.', 'b) Wenn man das Paket beim Nachbarn abgibt.', 'c) Wenn man das Paket an einem erlaubten Ort ablegt.'], a: 2, why: '„Wenn niemand zu Hause ist und der Kunde einen Ablageort erlaubt hat … dann machen Sie ein Foto vom Paket.“' },
          { au: 0, q: '32. Was ist neu?', opts: ['a) Man wirft keine Karte mehr in den Briefkasten.', 'b) Man bringt alle Pakete in den Paketshop.', 'c) Der Kunde macht das Foto selbst.'], a: 0, why: '„Die Karte für den Briefkasten brauchen Sie nicht mehr.“' },
          { au: 1, q: '33. Was macht Herr Yıldız jeden Morgen?', opts: ['a) Er bucht Termine für die Patienten.', 'b) Er kontrolliert die neuen Online-Termine.', 'c) Er ruft alle Patienten an.'], a: 1, why: '„Sie prüfen jeden Morgen um acht die neuen Online-Termine im Kalender.“ Anrufen nur bei Vorsorgeuntersuchungen.' },
          { au: 1, q: '34. Patienten mit akuten Beschwerden …', opts: ['a) können in die offene Sprechstunde kommen.', 'b) buchen einen Termin online.', 'c) müssen ohne Frühstück kommen.'], a: 0, why: '„Akute Fälle kann man nicht online buchen. Diese Patienten … kommen einfach in die offene Sprechstunde“.' }
        ] },
      { title: 'Hören Teil 4: Anliegen', skill: 'hoeren', pts: 3, plays: 1,
        instr: 'Sie hören fünf Nachrichten auf dem Anrufbeantworter bzw. der Mailbox. Sie hören jede Nachricht einmal. Welche Antwort (a, b oder c) passt am besten?',
        audio: [
          { h: 'Nachricht 1', lines: [{ s: 'm', t: 'Guten Tag, Frau Popescu, hier ist Herr Brandt von der Lohnbuchhaltung. In Ihrer Lohnabrechnung für März fehlen leider die Nachtzuschläge. Das war unser Fehler. Sie bekommen das Geld automatisch mit dem Gehalt für April. Sie müssen nichts tun. Entschuldigen Sie bitte!' }] },
          { h: 'Nachricht 2', lines: [{ s: 'f', t: 'Hi Samuel, hier ist Nadine aus der Küche. Du, kannst du morgen meinen Spätdienst übernehmen? Ich muss mit meinem Sohn zum Arzt. Ich mache dafür am Samstag deine Frühschicht. Schreib mir einfach kurz, ob das geht. Danke!' }] },
          { h: 'Nachricht 3', lines: [{ s: 'm', t: 'Guten Tag, hier ist Schulte vom Autohaus Becker. Ihr Auto ist fertig. Wir haben auch die Klimaanlage geprüft, die ist in Ordnung. Sie können das Auto heute bis achtzehn Uhr oder morgen ab sieben Uhr abholen. Den Schlüssel bekommen Sie an der Kasse.' }] },
          { h: 'Nachricht 4', lines: [{ s: 'f', t: 'Hallo, hier ist Frau Klein aus dem Gartenweg fünf, dritter Stock. Ihre Reinigungskraft hat heute im Treppenhaus den Boden gewischt, aber es gab kein Schild „Vorsicht, nass“. Meine Nachbarin ist fast gefallen. Bitte stellen Sie in Zukunft immer ein Schild auf.' }] },
          { h: 'Nachricht 5', lines: [{ s: 'm', t: 'Hallo zusammen, hier ist Dirk vom Betriebsrat. Die Grippeimpfung für alle Mitarbeitenden ist am Mittwoch von zehn bis vierzehn Uhr im Erste-Hilfe-Raum. Ihr braucht keinen Termin. Bringt aber bitte euren Impfpass mit.' }] }
        ],
        items: [
          { au: 0, q: '35. Was passiert mit den Nachtzuschlägen?', opts: ['a) Frau Popescu muss einen Antrag stellen.', 'b) Sie kommen mit dem nächsten Gehalt.', 'c) Sie werden nicht bezahlt.'], a: 1, why: '„Sie bekommen das Geld automatisch mit dem Gehalt für April. Sie müssen nichts tun.“' },
          { au: 1, q: '36. Was möchte Nadine?', opts: ['a) Sie möchte mit Samuel den Dienst tauschen.', 'b) Sie möchte am Samstag frei haben.', 'c) Sie möchte ihren Sohn mit zur Arbeit bringen.'], a: 0, why: 'Samuel soll ihren Spätdienst übernehmen, sie macht dafür seine Frühschicht am Samstag.' },
          { au: 2, q: '37. Wo bekommt der Kunde den Autoschlüssel?', opts: ['a) In der Werkstatt.', 'b) Bei Herrn Schulte.', 'c) An der Kasse.'], a: 2, why: '„Den Schlüssel bekommen Sie an der Kasse.“' },
          { au: 3, q: '38. Was soll die Reinigungsfirma tun?', opts: ['a) Das Treppenhaus öfter putzen.', 'b) Ein Warnschild aufstellen.', 'c) Mit der Nachbarin sprechen.'], a: 1, why: '„Bitte stellen Sie in Zukunft immer ein Schild auf.“' },
          { au: 4, q: '39. Was soll man zur Grippeimpfung mitbringen?', opts: ['a) Den Impfpass.', 'b) Eine Terminbestätigung.', 'c) Eine Bescheinigung vom Arzt.'], a: 0, why: '„Ihr braucht keinen Termin. Bringt aber bitte euren Impfpass mit.“' }
        ] }
    ] },
    { id: 'hoeren-schreiben', title: 'Hören und Schreiben', minutes: 5, note: 'Du hörst ein Telefonat zweimal. Mach schon beim ersten Hören Stichpunkte.', parts: [
      { title: 'Hören und Schreiben Teil 1: Ein Telefonat verstehen', skill: 'hoeren', pts: 3, plays: 2,
        instr: 'Sie arbeiten im Seniorenzentrum Am Rosenhang. Sie hören ein Telefongespräch zweimal. Lösen Sie die Aufgabe 40. Welche Antwort (a, b oder c) passt am besten?',
        audio: [{ h: 'Telefongespräch', lines: CALL }],
        items: [{ au: 0, q: '40. Was ist das Problem?', opts: ['a) Der Rollstuhl ist kaputt.', 'b) Herr Krause braucht keinen Rollstuhl mehr.', 'c) Der Rollstuhl wird später geliefert.'], a: 2, why: 'Die Krankenkasse hat noch nicht zugestimmt – Lieferung erst Donnerstagnachmittag statt Montag.' }] },
      { kind: 'write', title: 'Hören und Schreiben Teil 2: Eine Gesprächsnotiz schreiben', skill: 'schreiben', pts: 15, plays: 2,
        instr: 'Schreiben Sie für Ihre Chefin Frau Petrović eine Gesprächsnotiz. Notieren Sie die wichtigsten Informationen in Stichpunkten. In der Prüfung hören Sie das Gespräch insgesamt zweimal (für beide Aufgaben) – hier können Sie es zur Übung noch einmal abspielen.',
        audio: [{ h: 'Telefongespräch (noch einmal)', lines: CALL }],
        options: [{ h: 'Gesprächsnotiz', situation: 'Frau Petrović leitet den Wohnbereich 2 im Seniorenzentrum Am Rosenhang. Sie ist gerade in einer Besprechung.', task: 'Schreiben Sie eine Gesprächsnotiz für Frau Petrović. Füllen Sie die Felder in Stichpunkten aus.',
          points: ['Wer? (Name, Firma, Kontakt)', 'Problem', 'Lösung bis dahin', 'Was tun? (bis wann)'],
          muster: 'Gesprächsnotiz für Frau Petrović\n\nWer? Herr Wagner, Sanitätshaus Mobil, Tel. 0201 36 42 08\nProblem: Rollstuhl für Herrn Krause kommt nicht am Montag – Krankenkasse hat noch nicht zugestimmt; Lieferung voraussichtlich Donnerstagnachmittag\nLösung: morgen Vormittag Leihrollstuhl, kostenlos\nWas tun? Bis Freitag Größe und Gewicht von Herrn Krause an Herrn Wagner schicken' }],
        minWords: 15,
        check: ['Name und Firma richtig (Wagner, Sanitätshaus Mobil)', 'Telefonnummer vollständig und richtig', 'Problem: Krankenkasse fehlt noch, neue Lieferung Donnerstagnachmittag', 'Leihrollstuhl morgen Vormittag, kostenlos', 'Aufgabe mit Frist: bis Freitag Größe und Gewicht schicken'] }
    ] },
    { id: 'sprachbausteine', title: 'Sprachbausteine und Schreiben', minutes: 10, parts: [
      { title: 'Sprachbausteine Teil 1: Auf Anfragen und Vorschläge reagieren', skill: 'schreiben', pts: 1,
        instr: 'Lesen Sie die E-Mail. Welche Lösung (a, b oder c) passt in die Lücken 41–46?',
        material: [{ h: 'E-Mail an einen Kollegen', t: 'Lieber Herr Wolff,\n\nvielen Dank für Ihre Einladung zur Fortbildung „Erste Hilfe am Arbeitsplatz“. {1} komme ich mit, das Thema interessiert mich sehr.\n\nLeider habe ich am Dienstag, {2} der Kurs beginnt, bis 13 Uhr Frühdienst. Ich könnte also erst um 13:30 Uhr da sein. Ist es ein Problem, {3} ich die erste halbe Stunde verpasse?\n\nAußerdem wollte ich fragen, {4} wir zusammen fahren könnten. Ich habe kein Auto, und mit dem Bus dauert es fast eine Stunde.\n\n{5} Sie keine Zeit haben, ist das aber auch kein Problem. Dann nehme ich ein Taxi und reiche die Quittung ein. Ich freue mich schon {6} den Kurs!\n\nViele Grüße\nSvetlana Morozova' }],
        items: [
          { q: '', opts: ['a) Natürlich', 'b) Leider', 'c) Trotzdem'], a: 0, why: 'Sie sagt gern zu: „Natürlich komme ich mit“. „Leider“ und „Trotzdem“ passen nicht zur Freude über das Thema.' },
          { q: '', opts: ['a) an dem', 'b) dem', 'c) wann'], a: 0, why: 'Relativsatz zu „am Dienstag“ mit Präposition: „am Dienstag, an dem der Kurs beginnt“.' },
          { q: '', opts: ['a) obwohl', 'b) wenn', 'c) damit'], a: 1, why: 'Bedingung: „Ist es ein Problem, wenn ich … verpasse?“' },
          { q: '', opts: ['a) wenn', 'b) dass', 'c) ob'], a: 2, why: 'Indirekte Ja/Nein-Frage: „Ich wollte fragen, ob wir zusammen fahren könnten.“' },
          { q: '', opts: ['a) Falls', 'b) Weil', 'c) Obwohl'], a: 0, why: 'Bedingung: „Falls Sie keine Zeit haben, …“.' },
          { q: '', opts: ['a) für', 'b) über', 'c) auf'], a: 2, why: '„sich freuen auf“ = etwas kommt in der Zukunft: „Ich freue mich auf den Kurs.“' }
        ] },
      { kind: 'write', title: 'Sprachbausteine und Schreiben Teil 2: Seine Meinung im Team-Chat schreiben', skill: 'schreiben', pts: 14,
        instr: 'Lesen Sie die Nachricht Ihrer Chefin im Team-Chat. Schreiben Sie eine Antwort, in der Sie Ihre Meinung sagen und begründen. Schreiben Sie ganze Sätze.',
        material: [{ h: 'Team-Chat „Küche – Zur Linde“ – Nachricht von Küchenchefin Monika Hahn', t: 'Hallo zusammen, ab Januar möchte ich den Dienstplan nicht mehr auf Papier aufhängen, sondern in einer App machen. In der App könnt ihr auch selbst Schichten mit Kollegen tauschen. Was haltet ihr davon? Schreibt mir bitte bis Sonntag. Danke! Monika' }],
        options: [{ h: 'Aufgabe', situation: 'Sie arbeiten in der Küche des Restaurants „Zur Linde“. Ihre Chefin möchte den Dienstplan in einer App machen und fragt nach Ihrer Meinung.', task: 'Antworten Sie im Team-Chat: Sagen Sie Ihre Meinung, begründen Sie sie und machen Sie einen eigenen Vorschlag.',
          points: ['Meinung zur Dienstplan-App', 'Begründung (Vorteil oder Nachteil)', 'eigener Vorschlag oder Wunsch'],
          muster: 'Hallo Monika, danke für die Nachricht! Ich finde die Idee mit der App gut, weil ich den Plan dann auch zu Hause sehen kann. Bis jetzt muss ich oft extra ins Restaurant fahren oder Kollegen anrufen. Aber nicht alle im Team haben ein modernes Handy. Vielleicht könnten wir den Plan in den ersten Monaten trotzdem noch in der Küche aufhängen. Viele Grüße, Jonas' }],
        minWords: 40,
        check: ['Kurze Anrede und Gruß passend zum Team-Chat (du-Form möglich)', 'Meinung klar gesagt (Ich finde …, Meiner Meinung nach …)', 'Mindestens eine Begründung (weil …, denn …)', 'Eigener Vorschlag (Vielleicht könnten wir …)', 'Mindestens 40 Wörter'] }
    ] },
    { id: 'sprechen', title: 'Sprechen', minutes: 16, note: 'Keine Vorbereitungszeit. Teil 1 sprichst du allein, Teil 2 und 3 mit deiner Partnerin oder deinem Partner.', parts: [
      { kind: 'speak', title: 'Sprechen Teil 1A: Über ein Thema sprechen', skill: 'sprechen', pts: 12, minutes: 2,
        instr: 'Sprechen Sie etwa eine Minute über das Thema. Die Stichpunkte helfen Ihnen.',
        task: 'Thema: Arbeiten in einem internationalen Team\n\n• Aus welchen Ländern kommen Ihre Kolleginnen und Kollegen?\n• Welche Sprache sprechen Sie bei der Arbeit?\n• Was ist schön, was ist manchmal schwierig?\n• Ein Beispiel aus Ihrem Arbeitsalltag',
        prompts: ['Bitte erzählen Sie etwas über die Arbeit in einem internationalen Team. Sie haben ungefähr eine Minute.'],
        redemittel: ['Ich möchte über mein Team bei der Arbeit sprechen.', 'In meinem Team arbeiten Kolleginnen und Kollegen aus …', 'Bei der Arbeit sprechen wir meistens …', 'Schön finde ich, dass …', 'Manchmal ist es schwierig, weil …', 'Ich erinnere mich an eine Situation: …'],
        muster: 'Ich möchte über mein Team bei der Arbeit sprechen. Ich arbeite in der Küche eines Restaurants, und in unserem Team sind Kolleginnen und Kollegen aus sechs Ländern, zum Beispiel aus Polen, Eritrea, der Türkei und Deutschland. Bei der Arbeit sprechen wir immer Deutsch, so lernen alle schneller. Schön finde ich, dass wir oft Rezepte aus unseren Ländern ausprobieren. Manchmal ist es aber schwierig, weil nicht alle die Wörter für die Küche kennen. Ich erinnere mich an eine Situation: Ein neuer Kollege hat „Schneebesen“ nicht verstanden und mir einen Besen gebracht. Wir haben alle sehr gelacht.',
        check: ['Alle vier Stichpunkte angesprochen', 'Etwa eine Minute zusammenhängend gesprochen', 'Ein eigenes Beispiel erzählt (Vergangenheit: habe … gebracht, war …)', 'Mindestens eine Begründung mit „weil“ oder „denn“'] },
      { kind: 'speak', title: 'Sprechen Teil 1B: Anschlussfragen beantworten', skill: 'sprechen', pts: 12, minutes: 2,
        instr: 'Die Prüferin / der Prüfer stellt Ihnen Fragen zu Ihrem Thema. Antworten Sie in ganzen Sätzen und begründen Sie Ihre Antworten.',
        task: 'Antworten Sie auf die Fragen zum Thema „Arbeiten in einem internationalen Team“.',
        prompts: ['Sollten Kolleginnen und Kollegen bei der Arbeit nur Deutsch sprechen? Warum oder warum nicht?', 'Was kann eine Firma tun, damit sich neue Kollegen aus dem Ausland schnell wohlfühlen?', 'Haben Sie schon einmal ein Missverständnis im Team erlebt? Was ist passiert?'],
        redemittel: ['Ich finde, dass …, weil …', 'Das kommt darauf an, ob …', 'Eine Firma könnte zum Beispiel …', 'Einmal ist mir Folgendes passiert: …', 'Danach haben wir …'],
        muster: '1) Bei der Arbeit finde ich Deutsch wichtig, weil dann alle alles verstehen und niemand ausgeschlossen ist. In der Pause kann aber jeder seine Sprache sprechen.\n2) Eine Firma könnte zum Beispiel einen Paten aus dem Team geben und eine Liste mit wichtigen Wörtern machen. Ein gemeinsames Frühstück am ersten Tag hilft auch.\n3) Ja, einmal hat mein Kollege gesagt: „Mach mal langsam.“ Ich dachte, ich arbeite zu schnell. Aber er meinte: Mach eine Pause. Danach haben wir darüber gelacht.',
        check: ['Jede Frage direkt beantwortet', 'Jede Antwort mit Begründung oder Beispiel', 'Ganze Sätze, Verb an der richtigen Stelle'] },
      { kind: 'speak', title: 'Sprechen Teil 2: Mit Kollegen sprechen – Erfahrungen austauschen', skill: 'sprechen', pts: 16, minutes: 3,
        instr: 'Sie sind Kolleginnen / Kollegen und sprechen in der Pause über Ihre Erfahrungen. Erzählen Sie von sich, stellen Sie Fragen und reagieren Sie auf das, was Ihre Partnerin / Ihr Partner sagt.',
        task: 'Thema: Gesund bleiben bei der Arbeit\n\n• Was ist bei Ihrer Arbeit anstrengend (Rücken, Stress, Schicht …)?\n• Was machen Sie in den Pausen?\n• Was tun Sie nach der Arbeit für Ihre Gesundheit?\n• Was könnte der Betrieb anbieten?',
        prompts: ['Sie sind Kollegen und sitzen in der Pause zusammen. Erzählen Sie doch mal: Was ist bei Ihrer Arbeit besonders anstrengend?', 'Fragen Sie jetzt bitte Ihre Partnerin oder Ihren Partner: Was macht sie oder er für die Gesundheit?', 'Was könnte Ihr Betrieb anbieten, damit alle gesund bleiben?'],
        redemittel: ['Bei mir ist vor allem … anstrengend.', 'Und wie ist das bei dir?', 'Das geht mir genauso.', 'Ich mache in der Pause immer …', 'Hast du schon mal … probiert?', 'Es wäre schön, wenn der Betrieb …'],
        muster: 'A: Mein Rücken tut nach der Spätschicht oft weh. Ich stehe acht Stunden an der Spülmaschine. Und bei dir?\nB: Das geht mir genauso. Ich hebe im Lager viele schwere Kartons. Machst du in der Pause etwas dagegen?\nA: Ich gehe meistens kurz an die frische Luft und strecke mich. Und du?\nB: Ich esse in Ruhe und trinke viel Wasser. Nach der Arbeit fahre ich mit dem Fahrrad nach Hause, das tut mir gut.\nA: Gute Idee. Hast du schon mal Rückengymnastik probiert?\nB: Nein, aber es wäre schön, wenn der Betrieb so einen Kurs anbieten würde.\nA: Ja, oder bessere Hilfsmittel, zum Beispiel einen Wagen für die schweren Kisten.',
        check: ['Von eigenen Erfahrungen erzählt', 'Auch Fragen an den Partner gestellt', 'Auf den Partner reagiert (Das geht mir genauso, Gute Idee …)', 'Einen Vorschlag für den Betrieb gemacht'] },
      { kind: 'speak', title: 'Sprechen Teil 3: Gemeinsam etwas planen', skill: 'sprechen', pts: 20, minutes: 5,
        instr: 'Ihre Kollegin Frau Schneider geht nach 25 Jahren im Betrieb in Rente. Ihre Chefin hat Sie beide gebeten, die Abschiedsfeier zu planen. Machen Sie Vorschläge, reagieren Sie auf die Vorschläge Ihrer Partnerin / Ihres Partners und einigen Sie sich.',
        task: 'Eine Abschiedsfeier für eine Kollegin planen\n\n• Wann und wo feiern?\n• Essen und Getränke?\n• Geschenk?\n• Wer macht was?',
        prompts: ['Beginnen Sie bitte. Wann und wo möchten Sie feiern?', 'Was schenken Sie Frau Schneider?', 'Wer übernimmt welche Aufgabe?'],
        redemittel: ['Ich schlage vor, dass wir …', 'Was halten Sie von …?', 'Das ist eine gute Idee, aber …', 'Ich bin dafür, weil …', 'Dann machen wir es so: …', 'Ich kümmere mich um …'],
        muster: 'A: Ich schlage vor, dass wir am Freitag nach der Frühschicht feiern, um 14 Uhr. Dann können fast alle kommen.\nB: Gute Idee. Feiern wir im Pausenraum oder in einem Restaurant?\nA: Im Pausenraum ist es zu eng. Was halten Sie vom Garten hinter dem Haus? Im Juni ist das Wetter meistens schön.\nB: Einverstanden, aber wir brauchen einen Plan B, falls es regnet – dann nehmen wir die Kantine.\nA: Und zum Essen: Jeder bringt etwas mit, und die Getränke bezahlt die Firma?\nB: Ja, das frage ich die Chefin. Was schenken wir Frau Schneider? Sie liebt doch ihren Garten.\nA: Dann vielleicht einen Gutschein für eine Gärtnerei und ein Fotobuch mit Bildern vom Team.\nB: Schön! Ich sammle das Geld und kaufe den Gutschein. Machen Sie das Fotobuch?\nA: Gern. Dann machen wir es so: Freitag, 14 Uhr, Garten oder Kantine, jeder bringt Essen mit, Gutschein und Fotobuch.',
        check: ['Eigene Vorschläge gemacht', 'Auf die Vorschläge des Partners reagiert und begründet', 'Höflich widersprochen (Gute Idee, aber …)', 'Aufgaben verteilt und am Ende eine gemeinsame Lösung zusammengefasst'] }
    ] }
  ]
};
})();
