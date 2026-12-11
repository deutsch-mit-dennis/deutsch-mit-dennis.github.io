// Exercises for lesson 8 (2026-12-11). Format: see ../SCHEMA.md
// All names in the examples are invented.
window.KT_UEBEN = {
  date: '2026-12-11',
  title: 'Übungen: Essen, Einkaufen, Einladung – Artikel und Fragen',
  sets: [
    {
      id: 'artikel-endung', icon: '🏷️', title: 'der, die oder das? Die Endung hilft', type: 'gap',
      items: [
        { text: '___ Zeitung liegt auf dem Tisch.', options: ['Der', 'Die', 'Das'], answer: 1,
          why: 'Zeit-ung: Wörter auf -ung haben die (wie die Rechnung).' },
        { text: '___ Brötchen ist frisch.', options: ['Der', 'Die', 'Das'], answer: 2,
          why: 'Bröt-chen: Wörter auf -chen haben das (wie das Mädchen).' },
        { text: '___ Freiheit ist wichtig.', options: ['Der', 'Die', 'Das'], answer: 1,
          why: 'Frei-heit: Wörter auf -heit haben die (wie die Sicherheit).' },
        { text: '___ Dokument ist im Ordner.', options: ['Der', 'Die', 'Das'], answer: 2,
          why: 'Doku-ment: Wörter auf -ment haben meistens das (wie das Instrument).' },
        { text: '___ Bäckerei macht um sieben Uhr auf.', options: ['Der', 'Die', 'Das'], answer: 1,
          why: 'Bäcker-ei: Wörter auf -ei haben die.' },
        { text: '___ Museum ist am Montag zu.', options: ['Der', 'Die', 'Das'], answer: 2,
          why: 'Muse-um: Wörter auf -um haben meistens das.' },
        { text: '___ Rot von deinem Pullover ist sehr schön.', options: ['Der', 'Die', 'Das'], answer: 2,
          why: 'Farben als Nomen haben das: das Rot, das Blau, das Grün.' },
        { text: '___ Dezember hat 31 Tage.', options: ['Der', 'Die', 'Das'], answer: 0,
          why: 'Monate haben der: der Januar, der Juli, der Dezember.' },
        { text: '___ Freitag ist mein Lieblingstag.', options: ['Der', 'Die', 'Das'], answer: 0,
          why: 'Wochentage haben der: der Montag, der Freitag.' },
        { text: '___ Firma ist groß.', options: ['Der', 'Die', 'Das'], answer: 1,
          why: 'Wörter auf -ma haben meistens das (das Klima). Aber: die Firma – eine Ausnahme!' },
        { text: '___ Moment ist schön.', options: ['Der', 'Die', 'Das'], answer: 0,
          why: 'Wörter auf -ment haben meistens das. Aber: der Moment – eine Ausnahme! (Einen Moment, bitte!)' }
      ]
    },
    {
      id: 'zwei-teile', icon: '✂️', title: 'Wiederholung: Das Verb in zwei Teilen', type: 'gap',
      items: [
        { text: 'Nina ___ die Wohnung auf. (aufräumen)', options: ['räumt', 'räumst', 'räume'], answer: 0,
          why: 'Nina = sie → räumt. „auf“ steht am Ende.' },
        { text: 'Wir ___ heute im Supermarkt ein. (einkaufen)', options: ['kauft', 'kaufen', 'kaufst'], answer: 1,
          why: 'wir → kaufen. „ein“ steht am Ende.' },
        { text: '___ du deine Freunde am Samstag ein? (einladen)', options: ['Ladest', 'Lädt', 'Lädst'], answer: 2,
          why: 'einladen: du lädst, er lädt – mit ä! In der Ja/Nein-Frage steht das Verb auf Platz 1.' },
        { text: 'Ali ___ am Abend fern. (fernsehen)', options: ['seht', 'sieht', 'siehst'], answer: 1,
          why: 'fernsehen: er sieht (e → ie). „seht“ ist für ihr.' },
        { text: 'Herr Adam ruft seinen Kollegen ___. (anrufen)', options: ['an', 'ein', 'auf'], answer: 0,
          why: 'an + rufen = anrufen: Er ruft … an.' },
        { text: 'Ich lade Freunde ein. → Du ___ Freunde ein.', options: ['ladest', 'lädst', 'lädt'], answer: 1,
          why: 'du lädst – mit ä und -st.' },
        { text: 'Ich sehe gern fern. → Lina sieht gern ___.', options: ['an', 'aus', 'fern'], answer: 2,
          why: 'fern + sehen = fernsehen. „fern“ steht am Ende.' },
        { text: 'Ich stehe früh auf. → Du ___ früh auf.', options: ['stehst', 'steht', 'stehen'], answer: 0,
          why: 'du → -st: du stehst … auf.' },
        { text: 'Ich rufe meine Mutter an. → Nina ___ ihre Mutter an.', options: ['rufst', 'ruft', 'rufen'], answer: 1,
          why: 'Nina = sie → ruft.' },
        { text: 'Ich kaufe Brot ein. → Du kaufst Brot ___.', options: ['ab', 'an', 'ein'], answer: 2,
          why: 'ein + kaufen = einkaufen: Du kaufst … ein.' },
        { text: 'Ich sehe heute nicht fern. → ___ du heute nicht fern?', options: ['Siehst', 'Sehst', 'Sieht'], answer: 0,
          why: 'du siehst (e → ie). In der Ja/Nein-Frage steht das Verb auf Platz 1.' }
      ]
    },
    {
      id: 'saetze-fragen-bauen', icon: '🧩', title: 'Sätze und Fragen bauen – achte auf das Ende!', type: 'order',
      items: [
        { chunks: ['Ich', 'lade', 'am Wochenende Freunde', 'ein.'],
          why: 'Das Verb steht auf Platz 2, der kleine Teil „ein“ am Ende.' },
        { chunks: ['Wir', 'stehen', 'am Sonntag spät', 'auf.'],
          why: 'aufstehen: „stehen“ auf Platz 2, „auf“ am Ende.' },
        { chunks: ['Timo', 'räumt', 'die Wohnung', 'auf.'],
          why: 'aufräumen: „räumt“ auf Platz 2, „auf“ am Ende.' },
        { chunks: ['Olena', 'kauft', 'im Supermarkt', 'ein.'],
          why: 'einkaufen: „kauft“ auf Platz 2, „ein“ am Ende.' },
        { chunks: ['Sieht', 'Ali', 'am Abend oft', 'fern?'],
          why: 'Ja/Nein-Frage: Das Verb steht auf Platz 1. „fern“ steht trotzdem am Ende.' },
        { chunks: ['Rufst', 'du', 'heute deine Mutter', 'an?'],
          why: 'Ja/Nein-Frage: Verb auf Platz 1, „an“ am Ende.' },
        { chunks: ['Wann', 'siehst', 'du', 'fern?'],
          why: 'W-Frage: Fragewort auf Platz 1, Verb auf Platz 2, „fern“ am Ende.' },
        { chunks: ['Woher', 'kommst', 'du?'],
          why: 'W-Frage: Fragewort + Verb + Subjekt.' },
        { chunks: ['Muss', 'ich', 'ein Formular', 'ausfüllen?'],
          why: 'Mit Modalverb: „muss“ auf Platz 1, das zweite Verb ganz am Ende.' },
        { chunks: ['Was', 'möchtet', 'ihr', 'trinken?'],
          why: 'W-Frage mit möchten: „trinken“ steht am Ende.' },
        { chunks: ['Haben', 'Sie', 'heute einen Termin?'],
          why: 'Ja/Nein-Frage: Verb + Subjekt, dann der Rest.' }
      ]
    },
    {
      id: 'ja-nein-oder-w', icon: '❓', title: 'W-Frage oder Ja/Nein-Frage?', type: 'choice',
      items: [
        { q: 'Wohnst du in Köln?', options: ['W-Frage', 'Ja/Nein-Frage'], answer: 1,
          why: 'Kein Fragewort, das Verb steht auf Platz 1. Die Antwort ist Ja oder Nein.' },
        { q: 'Woher kommen Sie?', options: ['W-Frage', 'Ja/Nein-Frage'], answer: 0,
          why: '„Woher“ ist ein Fragewort. Antwort: Ich komme aus …' },
        { q: 'Möchtest du einen Kaffee?', options: ['W-Frage', 'Ja/Nein-Frage'], answer: 1,
          why: 'Das Verb steht auf Platz 1. Antwort: Ja, gern. / Nein, danke.' },
        { q: 'Wann fängt der Deutschkurs an?', options: ['W-Frage', 'Ja/Nein-Frage'], answer: 0,
          why: '„Wann“ ist ein Fragewort. Antwort: Um … Uhr.' },
        { q: 'Arbeitest du am Samstag?', options: ['W-Frage', 'Ja/Nein-Frage'], answer: 1,
          why: 'Das Verb steht auf Platz 1. Antwort: Ja oder Nein.' },
        { q: 'Wie viele Brötchen brauchen wir?', options: ['W-Frage', 'Ja/Nein-Frage'], answer: 0,
          why: '„Wie viele“ ist ein Fragewort. Antwort: eine Zahl.' },
        { q: 'Wer kommt heute mit?', options: ['W-Frage', 'Ja/Nein-Frage'], answer: 0,
          why: '„Wer“ ist ein Fragewort. Achtung: „Wer“ ist hier auch das Subjekt – dann kommt gleich das Verb.' }
      ]
    },
    {
      id: 'fragewort-passt', icon: '🔎', title: 'Welches Fragewort passt?', type: 'gap',
      items: [
        { text: '___ heißt du? – Ich heiße Ali.', options: ['Wo', 'Wie', 'Wer'], answer: 1,
          why: 'Nach dem Namen fragt man: Wie heißt du?' },
        { text: '___ kommst du? – Aus Syrien.', options: ['Woher', 'Wo', 'Wann'], answer: 0,
          why: 'Antwort mit „aus …“ → Woher?' },
        { text: '___ wohnen Sie? – In Berlin.', options: ['Woher', 'Wann', 'Wo'], answer: 2,
          why: 'Antwort mit „in …“ (ein Ort) → Wo?' },
        { text: '___ fängt der Film an? – Um acht Uhr.', options: ['Wann', 'Wo', 'Was'], answer: 0,
          why: 'Antwort mit Uhrzeit → Wann?' },
        { text: '___ isst du gern? – Fisch und Reis.', options: ['Wer', 'Was', 'Wie'], answer: 1,
          why: 'Antwort ist ein Essen (eine Sache) → Was?' },
        { text: '___ kostet der Apfelkuchen? – Zwei Euro achtzig.', options: ['Wo', 'Wer', 'Wie viel'], answer: 2,
          why: 'Nach dem Preis fragt man: Wie viel kostet …? Auch richtig: Was kostet …?' },
        { text: '___ ist das? – Das ist meine Lehrerin, Frau Martin.', options: ['Was', 'Wer', 'Wo'], answer: 1,
          why: 'Eine Person → Wer? Eine Sache → Was?' },
        { text: '___ ist das? – Das ist eine Flasche.', options: ['Was', 'Wer', 'Wen'], answer: 0,
          why: 'Eine Sache → Was ist das?' },
        { text: 'Wer ___ das? – Das sind meine Freunde.', options: ['sind', 'ist', 'isst'], answer: 1,
          why: 'Die Frage ist immer Singular: Wer ist das? Erst die Antwort hat Plural: Das sind …' }
      ]
    },
    {
      id: 'frage-bilden', icon: '🙋', title: 'Welche Frage ist richtig?', type: 'choice',
      items: [
        { q: 'Sie arbeiten heute im Café. Frag nach dem Ort (wo?).', options: ['Wo arbeiten Sie heute?', 'Wann arbeiten Sie im Café?', 'Wo Sie arbeiten heute?'], answer: 0,
          why: 'Ort → Wo? Dann das Verb auf Platz 2: Wo arbeiten Sie …?' },
        { q: 'Ihr habt am Freitag frei. Frag nach der Zeit (wann?).', options: ['Habt ihr am Freitag frei?', 'Wann ihr habt frei?', 'Wann habt ihr frei?'], answer: 2,
          why: 'Fragewort + Verb + Subjekt: Wann habt ihr frei?' },
        { q: 'Ali steht am Sonntag früh auf. Frag nach der Zeit (wann?).', options: ['Wann steht Ali am Sonntag?', 'Wann steht Ali am Sonntag auf?', 'Wann Ali steht am Sonntag auf?'], answer: 1,
          why: 'aufstehen: Auch in der Frage steht „auf“ am Ende.' },
        { q: 'Nina lädt Freunde ein. Frag nach den Freunden.', options: ['Wen lädt Nina ein?', 'Wer lädt Nina ein?', 'Wen Nina lädt ein?'], answer: 0,
          why: 'Die Freunde sind Akkusativ → Wen? „Wer lädt Nina ein?“ fragt etwas anderes: Welche Person lädt Nina ein?' },
        { q: 'Du kannst heute mitkommen. Mach eine Ja/Nein-Frage.', options: ['Wann kannst du mitkommen?', 'Kannst du heute mitkommen?', 'Kannst du heute kommen mit?'], answer: 1,
          why: 'Ja/Nein-Frage: Modalverb auf Platz 1, „mitkommen“ ganz am Ende.' },
        { q: 'Antwort: „Ja, ich wohne in Berlin.“ Welche Frage passt?', options: ['Wo wohnst du?', 'Wohnst du in Berlin?', 'Wohnt er in Berlin?'], answer: 1,
          why: 'Die Antwort beginnt mit „Ja“ → Ja/Nein-Frage. „ich“ antwortet auf „du“.' },
        { q: 'Antwort: „Ich wohne in Köln.“ Welche Frage passt?', options: ['Woher kommst du?', 'Wohnst du in Berlin?', 'Wo wohnst du?'], answer: 2,
          why: 'Kein Ja, kein Nein, aber ein Ort → W-Frage mit Wo.' },
        { q: 'Antwort: „Nein, ich bin nicht müde.“ Welche Frage passt?', options: ['Bist du müde?', 'Wie geht es dir?', 'Ist sie müde?'], answer: 0,
          why: 'Antwort mit „Nein“ → Ja/Nein-Frage. „ich bin“ antwortet auf „du bist“.' },
        { q: 'Antwort: „Ja, ich räume mein Zimmer auf.“ Welche Frage passt?', options: ['Räume ich mein Zimmer auf?', 'Räumst du mein Zimmer auf?', 'Räumst du dein Zimmer auf?'], answer: 2,
          why: 'Frage mit du → Antwort mit ich. „dein Zimmer“ → „mein Zimmer“.' },
        { q: 'Antwort: „Ich möchte eine Tomatensuppe essen.“ Welche Frage passt?', options: ['Was möchtest du essen?', 'Möchtest du eine Tomatensuppe?', 'Was möchtest du trinken?'], answer: 0,
          why: 'Die Antwort hat kein Ja und kein Nein. Sie nennt ein Essen → Was möchtest du essen?' }
      ]
    },
    {
      id: 'wer-oder-wen', icon: '👥', title: 'Wer oder wen?', type: 'gap',
      items: [
        { text: '___ kommt heute? – Nina und Timo.', options: ['Wer', 'Wen'], answer: 0,
          why: 'Die Person macht etwas (sie kommt) → Subjekt → wer.' },
        { text: '___ rufst du an? – Meine Schwester.', options: ['Wer', 'Wen'], answer: 1,
          why: '„du“ ist das Subjekt. Die Schwester ist Akkusativ → wen.' },
        { text: '___ lädst du zum Geburtstag ein? – Meine Freunde.', options: ['Wen', 'Wer'], answer: 0,
          why: '„du“ lädt ein. Die Freunde sind Akkusativ → wen.' },
        { text: '___ schreibt heute die Prüfung? – Ali und Lina.', options: ['Wen', 'Wer'], answer: 1,
          why: 'Ali und Lina schreiben → Subjekt → wer.' },
        { text: '___ besuchst du heute? – Meine Oma.', options: ['Wer', 'Wen'], answer: 1,
          why: '„du“ besuchst. Die Oma ist Akkusativ → wen.' },
        { text: '___ holst du vom Bahnhof ab? – Meinen Bruder.', options: ['Wen', 'Wer'], answer: 0,
          why: 'Die Antwort ist Akkusativ (meinen Bruder) → wen.' },
        { text: '___ kocht heute Abend? – Lukas.', options: ['Wer', 'Wen'], answer: 0,
          why: 'Lukas kocht → Subjekt → wer.' }
      ]
    },
    {
      id: 'den-das-die', icon: '🍽️', title: 'Akkusativ: den, das oder die?', type: 'gap',
      items: [
        { text: 'Ich decke ___ Tisch. (der Tisch)', options: ['den', 'das', 'die'], answer: 0,
          why: 'Nur der ändert sich: der → den.' },
        { text: 'Ich mache ___ Salat. (der Salat)', options: ['den', 'das', 'die'], answer: 0,
          why: 'der Salat → Ich mache den Salat.' },
        { text: 'Wir kochen ___ Suppe. (die Suppe)', options: ['den', 'das', 'die'], answer: 2,
          why: 'die bleibt die.' },
        { text: 'Du holst ___ Getränke. (die Getränke, Plural)', options: ['den', 'das', 'die'], answer: 2,
          why: 'Plural: die bleibt die.' },
        { text: 'Ich finde ___ Gemüse super! (das Gemüse)', options: ['den', 'das', 'die'], answer: 1,
          why: 'das bleibt das.' },
        { text: 'Wie findest du ___ Fisch? (der Fisch)', options: ['den', 'das', 'die'], answer: 0,
          why: 'finden + Akkusativ: der Fisch → den Fisch.' },
        { text: 'Ich hole ___ Brot. (das Brot)', options: ['den', 'das', 'die'], answer: 1,
          why: 'das bleibt das.' },
        { text: 'Lukas holt ___ Tomaten. (die Tomaten, Plural)', options: ['den', 'das', 'die'], answer: 2,
          why: 'Plural: die bleibt die.' },
        { text: 'Timo isst ___ Kuchen von Oma sehr gern. (der Kuchen)', options: ['den', 'das', 'die'], answer: 0,
          why: 'essen + Akkusativ: der Kuchen → den Kuchen.' }
      ]
    },
    {
      id: 'einen-keinen', icon: '🚫', title: 'einen / keinen, ein / kein, eine / keine?', type: 'gap',
      items: [
        { text: 'Ich habe viel Obst. Ich mache heute ___ Obstsalat. (der)', options: ['einen', 'ein', 'eine'], answer: 0,
          why: 'der Obstsalat → einen Obstsalat (Akkusativ).' },
        { text: 'Ali mag Gemüse nicht. Er kocht ___ Gemüsereis, er kocht Fisch. (der)', options: ['einen', 'ein', 'keinen'], answer: 2,
          why: 'Ali mag kein Gemüse. Er kocht Fisch → keinen Gemüsereis. der → keinen.' },
        { text: 'Wir haben Durst. Wir kaufen ___ Mineralwasser. (das)', options: ['kein', 'ein', 'einen'], answer: 1,
          why: 'Durst → wir kaufen Wasser. das → ein.' },
        { text: 'Bringst du bitte ___ Flasche Rotwein mit? (die)', options: ['einen', 'keine', 'eine'], answer: 2,
          why: 'Eine Bitte → eine Flasche. die → eine.' },
        { text: 'Ich trinke keinen Alkohol. Ich trinke ___ Wein. (der)', options: ['keinen', 'einen', 'kein'], answer: 0,
          why: 'Wein ist Alkohol → keinen Wein. der → keinen.' },
        { text: 'Ich habe Durst. Ich trinke ___ Apfelsaft. (der)', options: ['ein', 'einen', 'eine'], answer: 1,
          why: 'der Apfelsaft → einen Apfelsaft (Akkusativ).' },
        { text: 'Wir essen nur Fisch. Es gibt heute ___ Fleisch. (das)', options: ['kein', 'ein', 'keinen'], answer: 0,
          why: 'nur Fisch → kein Fleisch. das → kein.' },
        { text: 'Lina isst kein Fleisch. Sie kauft ___ Wurst. (die)', options: ['eine', 'keine', 'keinen'], answer: 1,
          why: 'Wurst ist Fleisch → keine Wurst. die → keine.' }
      ]
    },
    {
      id: 'moegen-nehmen-essen', icon: '🥔', title: 'mögen, nehmen, essen: Welche Form?', type: 'gap',
      items: [
        { text: 'Ich ___ Spaghetti und Salat. (mögen)', options: ['mag', 'mögen', 'magst'], answer: 0,
          why: 'mögen: ich mag – ohne Endung!' },
        { text: 'Was ___ du nicht? (mögen)', options: ['mag', 'magst', 'mögt'], answer: 1,
          why: 'mögen: du magst.' },
        { text: 'Wir ___ keinen Fisch. (mögen)', options: ['mögen', 'mögt', 'mag'], answer: 0,
          why: 'wir mögen – wie der Infinitiv.' },
        { text: 'Herr Adam ___ Gemüse und Pilze. (mögen)', options: ['mögt', 'mag', 'magst'], answer: 1,
          why: 'mögen: er mag – wie ich mag, ohne Endung.' },
        { text: 'Nina ___ 500 Gramm Tomaten. (nehmen)', options: ['nehmt', 'nimmt', 'nimmst'], answer: 1,
          why: 'nehmen: er/sie nimmt (e → i, mit mm). „nehmt“ ist für ihr.' },
        { text: 'Was ___ du zum Frühstück, Ali? (nehmen)', options: ['nimmst', 'nehmst', 'nimmt'], answer: 0,
          why: 'nehmen: du nimmst (e → i).' },
        { text: 'Lina ___ nicht gern Fleisch. (essen)', options: ['esst', 'isst', 'esse'], answer: 1,
          why: 'essen: er/sie isst (e → i). „esst“ ist für ihr.' },
        { text: 'Was ___ ihr gern? (essen)', options: ['isst', 'essen', 'esst'], answer: 2,
          why: 'essen: ihr esst.' },
        { text: 'Wir ___ sehr gern Kartoffeln. (essen)', options: ['essen', 'esst', 'isst'], answer: 0,
          why: 'wir essen – wie der Infinitiv.' }
      ]
    },
    {
      id: 'essen-platz-eins', icon: '🥗', title: 'Satzbau: Das Essen auf Platz 1 – das Verb bleibt auf Platz 2', type: 'order',
      items: [
        { chunks: ['Mineralwasser', 'trinken', 'wir', 'gern.'],
          why: 'Wir trinken Mineralwasser gern. → Mineralwasser steht auf Platz 1, das Verb bleibt auf Platz 2.' },
        { chunks: ['Fleisch', 'isst', 'er', 'nicht gern.'],
          why: 'Er isst Fleisch nicht gern. → Fleisch auf Platz 1, „isst“ auf Platz 2, dann das Subjekt.' },
        { chunks: ['Die Suppe', 'findet', 'sie', 'fantastisch.'],
          why: 'Sie findet die Suppe fantastisch. → „Die Suppe“ ist Platz 1 (zwei Wörter = ein Platz).' },
        { chunks: ['Zum Frühstück', 'esse', 'ich', 'nichts.'],
          why: 'Ich esse zum Frühstück nichts. → „Zum Frühstück“ auf Platz 1, „esse“ auf Platz 2.' },
        { chunks: ['Den Nachtisch', 'holt', 'Timo.'],
          why: 'Timo holt den Nachtisch. → „Den Nachtisch“ auf Platz 1, „holt“ auf Platz 2.' }
      ]
    },
    {
      id: 'im-geschaeft', icon: '🛒', title: 'Auf dem Markt und im Geschäft: Was fehlt?', type: 'gap',
      items: [
        { text: 'Verkäuferin: Guten Tag! Was ___ Sie gern?', options: ['hätten', 'sind', 'kosten'], answer: 0,
          why: 'Was hätten Sie gern? = Was möchten Sie? Eine höfliche Frage im Geschäft.' },
        { text: 'Herr Adam: Ich ___ gern zwei Kilo Kartoffeln, bitte.', options: ['bin', 'hätte', 'mache'], answer: 1,
          why: 'Ich hätte gern … = höflich für „Ich möchte …“.' },
        { text: 'Verkäuferin: Gern. Noch ___?', options: ['nichts', 'alles', 'etwas'], answer: 2,
          why: 'Noch etwas? = Möchten Sie noch mehr?' },
        { text: 'Verkäuferin: Ist das ___?', options: ['alles', 'noch', 'gern'], answer: 0,
          why: 'Ist das alles? = War’s das? Antwort: Ja, das ist alles. / Ja, das war’s.' },
        { text: 'Herr Adam: Ja, danke. Was ___ das?', options: ['kosten', 'kostet', 'kauft'], answer: 1,
          why: 'das → kostet. Auch richtig: Wie viel kostet das?' },
        { text: 'Verkäuferin: Das ___ vier Euro fünfzig.', options: ['macht', 'nimmt', 'hat'], answer: 0,
          why: 'Das macht … Euro = Das kostet … Euro.' },
        { text: 'Verkäufer: Tut mir leid, diese Wurst haben wir heute ___.', options: ['gern', 'leider nicht', 'auch'], answer: 1,
          why: '„Tut mir leid“ → schlechte Nachricht: Die Wurst gibt es heute nicht.' },
        { text: 'Frau Martin: Kein Problem! Dann ___ ich nur den Käse.', options: ['nimmt', 'nehme', 'nimmst'], answer: 1,
          why: 'ich nehme. Hier bedeutet nehmen = kaufen.' }
      ]
    },
    {
      id: 'was-passt-zusammen', icon: '🔗', title: 'Im Geschäft und beim Essen: Was passt zusammen?', type: 'match',
      items: [
        { pairs: [
          ['Was hätten Sie gern?', 'Ich hätte gern ein Kilo Äpfel.'],
          ['Noch etwas?', 'Nein, das ist alles. Danke!'],
          ['Wie findest du den Salat?', 'Er schmeckt fantastisch!'],
          ['Guten Appetit!', 'Danke, gleichfalls!'],
          ['Die Blumen sind für Sie!', 'Oh, danke! Die sind sehr schön!'],
          ['Vielen Dank für die Einladung!', 'Schön, dass Sie da sind!'],
          ['Soll ich etwas mitbringen?', 'Ja, bring bitte einen Obstsalat mit!']
        ] }
      ]
    },
    {
      id: 'essen-einladung', icon: '🍲', title: 'Lieblingsessen, Tisch decken, Markt', type: 'choice',
      items: [
        { q: 'Welche Frage ist richtig?', options: ['Was sind dein Lieblingsessen?', 'Was ist dein Lieblingsessen?', 'Wer ist dein Lieblingsessen?'], answer: 1,
          why: 'das Lieblingsessen ist Singular → ist. Auch gut: Was isst du am liebsten?' },
        { q: 'Was ist dein Lieblingsessen? Welche Antwort ist richtig?', options: ['Meine Lieblingsessen ist Fleisch mit Kartoffeln.', 'Mein Lieblingsessen sind Fleisch mit Kartoffeln.', 'Mein Lieblingsessen ist Fleisch mit Kartoffeln.'], answer: 2,
          why: 'das Lieblingsessen → mein (nicht meine). Es ist ein Gericht → ist.' },
        { q: '„Ich esse gern Fisch.“ Was bedeutet das?', options: ['Ich mag Fisch.', 'Ich möchte jetzt Fisch kaufen.', 'Ich esse keinen Fisch.'], answer: 0,
          why: 'gern = ich mag das. „Ich hätte gern Fisch“ bedeutet dagegen: Ich möchte jetzt Fisch.' },
        { q: '„Wie findest du das Essen?“ bedeutet:', options: ['Kochst du gern?', 'Wo ist das Essen?', 'Schmeckt dir das Essen?'], answer: 2,
          why: 'Wie findest du …? = Was ist deine Meinung? Beim Essen: Schmeckt es dir?' },
        { q: 'Ich esse eine Tomatensuppe. Was brauche ich?', options: ['ein Messer', 'einen Löffel', 'eine Gabel'], answer: 1,
          why: 'Suppe isst man mit dem Löffel.' },
        { q: 'Olena sagt: „Die Gäste kommen gleich!“ Lukas legt Teller, Gläser, Messer und Gabeln auf den Tisch. Was macht Lukas?', options: ['Er deckt den Tisch.', 'Er räumt auf.', 'Er kauft ein.'], answer: 0,
          why: 'Teller, Gläser und Besteck auf den Tisch stellen und legen = den Tisch decken.' },
        { q: 'Ich kaufe Obst und Gemüse auf dem Markt. Warum?', options: ['Auf dem Markt gibt es kein Obst.', 'Die Lebensmittel sind frisch.', 'Der Markt ist immer offen.'], answer: 1,
          why: 'Auf dem Markt: Die Lebensmittel sind frisch, oft regional, und die Qualität ist besser.' },
        { q: 'Ich kaufe lieber im Supermarkt ein. Warum?', options: ['Er ist praktisch und günstig.', 'Er hat keine Auswahl.', 'Ich mag keine Lebensmittel.'], answer: 0,
          why: 'Supermarkt: praktisch (bequem), günstig und eine große Auswahl.' }
      ]
    },
    {
      id: 'hoeren-sonntag', icon: '🚲', title: 'Hörtext: Ein Sonntag bei Timo und Olena', type: 'choice',
      items: [
        { q: '„Heute ist Sonntag. Timo und Olena haben frei. Sie stehen erst um zehn Uhr auf.“ Richtig oder falsch? Sie stehen am Sonntag früh auf.', options: ['richtig', 'falsch'], answer: 1,
          why: '„erst um zehn Uhr“ = spät, nicht früh.' },
        { q: '„Am Vormittag trinken sie Kaffee und räumen zusammen die Wohnung auf.“ Was machen Timo und Olena am Vormittag?', options: ['Sie sehen fern.', 'Sie räumen die Wohnung auf.', 'Sie fahren Fahrrad.'], answer: 1,
          why: 'Am Vormittag: Kaffee trinken und die Wohnung aufräumen.' },
        { q: '„Danach kauft Timo im Supermarkt ein. Er kauft Brötchen, Obst und Mineralwasser.“ Richtig oder falsch? Olena kauft im Supermarkt ein.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Timo kauft ein, nicht Olena.' },
        { q: '„Um zwölf Uhr ruft Olena ihre Freunde Ali und Nina an. Sie lädt Ali und Nina zum Picknick ein.“ Wen lädt Olena ein?', options: ['Ali und Nina', 'Timo', 'ihre Mutter'], answer: 0,
          why: 'Olena lädt Ali und Nina zum Picknick ein.' },
        { q: '„Am Nachmittag fahren alle zusammen Fahrrad und machen ein Picknick im Park.“ Wo machen sie das Picknick?', options: ['zu Hause', 'im Supermarkt', 'im Park'], answer: 2,
          why: 'Das Picknick ist im Park.' },
        { q: '„Am Abend sind Timo und Olena zu Hause. Sie sind ein bisschen müde und sehen zusammen fern.“ Richtig oder falsch? Am Abend sehen sie fern.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Am Abend sind sie zu Hause und sehen fern – sie gehen nicht ins Kino.' }
      ]
    },
    {
      id: 'hoeren-sonntag-wann', icon: '🕙', title: 'Hörtext: Ein Sonntag bei Timo und Olena – Wann machen sie was?', type: 'match',
      items: [
        { pairs: [
          ['um 10 Uhr', 'stehen Timo und Olena auf.'],
          ['am Vormittag', 'räumen sie auf und Timo kauft ein.'],
          ['um 12 Uhr', 'ruft Olena ihre Freunde an.'],
          ['am Nachmittag', 'fahren sie Fahrrad und machen ein Picknick.'],
          ['am Abend', 'sehen sie zusammen fern.']
        ] }
      ]
    },
    {
      id: 'hoeren-einkauf', icon: '🛍️', title: 'Hörtext: Der Einkauf am Freitag', type: 'choice',
      items: [
        { q: '„Heute ist Freitag. Ali und Nina machen am Abend ein Essen für Freunde. Sie gehen zusammen einkaufen.“ Richtig oder falsch? Ali und Nina kaufen am Samstag ein.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Sie kaufen am Freitag ein.' },
        { q: '„Ali mag Fisch sehr gern. Er nimmt einen Fisch und zwei Kilo Kartoffeln.“ Wie viele Kartoffeln nimmt Ali?', options: ['ein Kilo', 'zwei Kilo', 'fünf Kilo'], answer: 1,
          why: 'Ali nimmt zwei Kilo Kartoffeln.' },
        { q: '„Fleisch isst Ali nicht gern. Er kauft kein Schnitzel und keine Wurst.“ Richtig oder falsch? Ali isst gern Fleisch.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Ali isst Fleisch nicht gern.' },
        { q: '„Für den Nachtisch nimmt Nina Orangen und Bananen. Sie macht am Abend einen Obstsalat.“ Was nimmt Nina für den Obstsalat?', options: ['Orangen und Bananen', 'Äpfel und Pilze', 'Tomaten und Salat'], answer: 0,
          why: 'Für den Obstsalat: Orangen und Bananen.' },
        { q: '„Cola mag Nina nicht, aber Apfelsaft trinkt sie sehr gern. Also nimmt sie eine Flasche Apfelsaft.“ Was trinkt Nina sehr gern?', options: ['Cola', 'Rotwein', 'Apfelsaft'], answer: 2,
          why: 'Nina trinkt sehr gern Apfelsaft. Cola mag sie nicht.' },
        { q: 'Ali kauft einen Fisch, Kartoffeln und zwei Flaschen Mineralwasser. Nina kauft Tomaten, Pilze, einen Salat, Orangen, Bananen und Apfelsaft. Was kaufen sie NICHT?', options: ['Mineralwasser', 'Cola', 'Orangen'], answer: 1,
          why: 'Cola steht nicht auf der Liste – Nina mag keine Cola.' },
        { q: '„An der Kasse zahlt Ali zwanzig Euro.“ Richtig oder falsch? Der Einkauf kostet zwanzig Euro.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Ali zahlt zwanzig Euro → der Einkauf kostet zwanzig Euro.' }
      ]
    },
    {
      id: 'hoeren-abendessen', icon: '🌷', title: 'Hörtext: Das Abendessen bei Sara', type: 'choice',
      items: [
        { q: '„Heute ist Samstag. Timo und Olena kommen um 19 Uhr zu Sara zum Abendessen.“ Richtig oder falsch? Das Abendessen ist um 18 Uhr.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Das Abendessen ist um 19 Uhr.' },
        { q: '„Sara kocht Gemüsereis und macht eine Tomatensuppe. Danach deckt sie den Tisch.“ Was macht Sara nach dem Kochen?', options: ['Sie kauft ein.', 'Sie deckt den Tisch.', 'Sie sieht fern.'], answer: 1,
          why: '„Danach deckt sie den Tisch.“' },
        { q: '„Auf dem Tisch stehen drei Teller und drei Gläser. Links liegen die Messer, die Gabeln, die Löffel und die Servietten.“ Wo liegen die Messer, Gabeln und Löffel?', options: ['rechts', 'auf dem Teller', 'links'], answer: 2,
          why: 'Das Besteck und die Servietten liegen links.' },
        { q: '„Olena bringt schöne Blumen für Sara mit. Timo bringt eine Flasche Rotwein mit.“ Richtig oder falsch? Timo bringt Blumen mit.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Olena bringt Blumen mit. Timo bringt Rotwein mit.' },
        { q: '„Alle essen zusammen. Die Tomatensuppe schmeckt fantastisch! Auch der Gemüsereis ist sehr lecker.“ Richtig oder falsch? Die Tomatensuppe schmeckt fantastisch.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Die Suppe schmeckt fantastisch, der Reis ist sehr lecker.' },
        { q: '„Zum Nachtisch gibt es Eis. Der Abend ist spitze.“ Was gibt es zum Nachtisch?', options: ['Obstsalat', 'Eis', 'Kuchen'], answer: 1,
          why: 'Zum Nachtisch gibt es Eis.' }
      ]
    },
    {
      id: 'meine-einladung', icon: '📝', title: 'Meine Einladung', type: 'steckbrief',
      items: [
        {
          fields: [
            { key: 'gast', label: 'Wen lädst du ein? (nur der Vorname)', placeholder: 'Nina' },
            { key: 'tag', label: 'An welchem Tag? (Freitag · Samstag · Sonntag)', placeholder: 'Samstag' },
            { key: 'uhr', label: 'Um wie viel Uhr? (nur die Zahl)', placeholder: '19' },
            { key: 'essen', label: 'Was kochst du? (Gemüsereis · Spaghetti · Fisch mit Reis)', placeholder: 'Gemüsereis' },
            { key: 'extra', label: 'Was machst du noch? (einen Salat · eine Suppe · einen Nachtisch)', placeholder: 'einen Salat' },
            { key: 'mit', label: 'Was bringt der Gast mit? (eine Flasche Mineralwasser · einen Obstsalat · Brot)', placeholder: 'eine Flasche Mineralwasser' },
            { key: 'ich', label: 'Dein Vorname', placeholder: 'Ali' }
          ],
          template: 'Hallo {gast},\nkommst du am {tag} um {uhr} Uhr zum Abendessen?\nIch koche {essen} und mache {extra}.\nBringst du bitte {mit} mit?\nIch freue mich!\nLiebe Grüße\n{ich}'
        }
      ]
    }
  ]
};
