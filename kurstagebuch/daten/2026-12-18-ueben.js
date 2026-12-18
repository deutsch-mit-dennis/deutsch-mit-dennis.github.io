// Exercises for lesson 10 (2026-12-18). Format: see ../SCHEMA.md
// All names in the examples are invented.
window.KT_UEBEN = {
  date: '2026-12-18',
  title: 'Übungen: Adjektive und Farben – ein großer Tisch, eine schwarze Jacke',
  sets: [
    {
      id: 'ist-weiss-ohne-endung', icon: '⚪', title: 'Der Tisch ist weiß – ein weißer Tisch: mit oder ohne Endung?', type: 'gap',
      items: [
        { text: 'Der Tisch ist ___.', options: ['weißer', 'weiß', 'weißen'], answer: 1,
          why: 'Nach ist / sind hat das Adjektiv keine Endung: Der Tisch ist weiß.' },
        { text: 'Das ist ein ___ Tisch.', options: ['weiß', 'weißes', 'weißer'], answer: 2,
          why: 'Vor dem Nomen hat das Adjektiv eine Endung. der Tisch → ein weißer Tisch.' },
        { text: 'Die Maus ist ___.', options: ['schwarz', 'schwarze', 'schwarzes'], answer: 0,
          why: 'Die Maus ist … → keine Endung: schwarz.' },
        { text: 'Das Handy ist ___.', options: ['schwarzes', 'schwarz', 'schwarzen'], answer: 1,
          why: 'Das Handy ist … → keine Endung: schwarz.' },
        { text: 'Die Flaschen sind ___.', options: ['blauen', 'blaue', 'blau'], answer: 2,
          why: 'Auch im Plural: Nach sind hat das Adjektiv keine Endung.' },
        { text: 'Das ist eine ___ Flasche.', options: ['blaue', 'blau', 'blauer'], answer: 0,
          why: 'Vor dem Nomen: Endung. die Flasche → eine blaue Flasche.' },
        { text: 'Mein Auto ist ___ und schon alt.', options: ['braunes', 'braun', 'braune'], answer: 1,
          why: 'Mein Auto ist … → keine Endung: braun.' }
      ]
    },
    {
      id: 'farbe-gross-klein', icon: '🎨', title: 'Farbe: groß oder klein? Weiß oder weiß?', type: 'choice',
      items: [
        { q: 'Welcher Satz ist richtig?', options: ['Ich mag weiß.', 'Ich mag Weiß.', 'Ich mag weißen.'], answer: 1,
          why: 'Die Farbe steht allein, ohne Nomen. Dann ist sie ein Nomen → groß: das Weiß. Ich mag Weiß.' },
        { q: 'Welcher Satz ist richtig?', options: ['Meine Tasche ist Blau.', 'Meine Tasche ist blaue.', 'Meine Tasche ist blau.'], answer: 2,
          why: 'Die Tasche ist … → Adjektiv: klein und ohne Endung.' },
        { q: 'Welcher Satz ist richtig?', options: ['Schwarz mag ich nicht so gern.', 'schwarz mag ich nicht so gern.', 'Schwarze mag ich nicht so gern.'], answer: 0,
          why: 'Schwarz steht allein (ohne Nomen) → Nomen, groß. Und am Satzanfang immer groß.' },
        { q: 'Welcher Satz ist richtig?', options: ['Haben Sie eine Jacke in grau?', 'Haben Sie eine Jacke in Grau?', 'Haben Sie eine Jacke in graue?'], answer: 1,
          why: 'in + Farbe: Die Farbe ist ein Nomen → groß: in Grau, in Schwarz, in Rot.' },
        { q: 'Welcher Satz ist richtig?', options: ['Ich trage ein Rotes Kleid.', 'Ich trage ein rot Kleid.', 'Ich trage ein rotes Kleid.'], answer: 2,
          why: 'Vor dem Nomen: Adjektiv, klein und mit Endung. das Kleid → ein rotes Kleid.' }
      ]
    },
    {
      id: 'artikel-letztes-wort', icon: '🏷️', title: 'Lieblings- und Dinge im Kursraum: der, das oder die?', type: 'choice',
      items: [
        { q: '___ Lieblingsfilm', options: ['der', 'das', 'die'], answer: 0,
          why: 'Der Artikel kommt vom letzten Wort: der Film → der Lieblingsfilm.' },
        { q: '___ Lieblingsbuch', options: ['der', 'das', 'die'], answer: 1,
          why: 'das Buch → das Lieblingsbuch.' },
        { q: '___ Lieblingsstadt', options: ['der', 'das', 'die'], answer: 2,
          why: 'die Stadt → die Lieblingsstadt.' },
        { q: '___ Lieblingshobby', options: ['der', 'das', 'die'], answer: 1,
          why: 'das Hobby → das Lieblingshobby.' },
        { q: '___ Lieblingshose', options: ['der', 'das', 'die'], answer: 2,
          why: 'die Hose → die Lieblingshose.' },
        { q: '___ Radiergummi', options: ['der', 'das', 'die'], answer: 0,
          why: 'Es heißt der Radiergummi.' },
        { q: '___ Zettel', options: ['der', 'das', 'die'], answer: 0,
          why: 'Es heißt der Zettel.' },
        { q: '___ Notizblock', options: ['der', 'das', 'die'], answer: 0,
          why: 'der Block → der Notizblock.' },
        { q: '___ Notizheft', options: ['der', 'das', 'die'], answer: 1,
          why: 'das Heft → das Notizheft. Notizblock und Notizheft bedeuten fast das Gleiche – aber der Artikel ist anders!' }
      ]
    },
    {
      id: 'umlaut-a-o-u', icon: '🔤', title: 'Mit oder ohne Umlaut? a – ä, o – ö, u – ü', type: 'choice',
      items: [
        { q: 'eine Tochter – zwei …', options: ['Tochter', 'Töchter', 'Tochtern'], answer: 1,
          why: 'Plural mit Umlaut: die Töchter (o wird ö).' },
        { q: 'ein Sohn – zwei …', options: ['Söhne', 'Sohne', 'Söhnen'], answer: 0,
          why: 'Plural: die Söhne (o wird ö, + -e).' },
        { q: 'ein Bruder – zwei …', options: ['Bruder', 'Brüdern', 'Brüder'], answer: 2,
          why: 'Plural: die Brüder (u wird ü).' },
        { q: 'ein Vater – zwei …', options: ['Vatern', 'Väter', 'Vater'], answer: 1,
          why: 'Plural: die Väter (a wird ä).' },
        { q: 'Ich bin ___ fertig! (= früher als gedacht)', options: ['schon', 'schön'], answer: 0,
          why: 'schon (ohne Umlaut) = früher als gedacht. schön (mit ö) = hübsch, gut.' },
        { q: 'Die Blumen sind sehr ___. (= hübsch)', options: ['schon', 'schön'], answer: 1,
          why: 'schön mit ö = hübsch.' },
        { q: 'Wer macht Brot und Brötchen?', options: ['der Backer', 'der Becker', 'der Bäcker'], answer: 2,
          why: 'der Bäcker – mit ä. Das Verb heißt backen (mit a).' },
        { q: 'Heute wasche ich die …', options: ['Wäsche', 'Wasche', 'Wesche'], answer: 0,
          why: 'die Wäsche – mit ä. Das Verb heißt waschen (mit a).' },
        { q: 'Tomaten, Paprika und Zwiebeln sind …', options: ['Gemuse', 'Gemüse', 'Gemüße'], answer: 1,
          why: 'das Gemüse – mit ü und mit s.' },
        { q: 'Am Morgen esse ich zwei … mit Käse.', options: ['Brotchen', 'Brötschen', 'Brötchen'], answer: 2,
          why: 'das Brötchen – kleines Brot: o wird ö, + -chen.' }
      ]
    },
    {
      id: 'nominativ-endung', icon: '🪑', title: 'Nominativ (Subjekt): ein großer Tisch, der große Tisch', type: 'gap',
      items: [
        { text: 'Ein groß___ Tisch kostet 200 Euro. (der Tisch)', options: ['er', 'e', 'es'], answer: 0,
          why: 'Was kostet? Der Tisch = Subjekt → Nominativ. der-Wort + ein → -er: ein großer Tisch.' },
        { text: 'Der schwarz___ Kuli liegt auf dem Tisch. (der Kuli)', options: ['en', 'er', 'e'], answer: 2,
          why: 'Nominativ mit der → -e: der schwarze Kuli. Das -r steht schon bei der.' },
        { text: 'Ein groß___ Buch liegt auf dem Tisch. (das Buch)', options: ['e', 'es', 'er'], answer: 1,
          why: 'Nominativ, das-Wort + ein → -es: ein großes Buch.' },
        { text: 'Das klein___ Kind spielt im Park. (das Kind)', options: ['es', 'en', 'e'], answer: 2,
          why: 'Nominativ mit das → -e: das kleine Kind. Das -s steht schon bei das.' },
        { text: 'Eine groß___ Lampe kostet 20 Euro. (die Lampe)', options: ['e', 'en', 'er'], answer: 0,
          why: 'die-Wort → -e: eine große Lampe, die große Lampe.' },
        { text: 'Ein klein___ Junge spielt Fußball. (der Junge)', options: ['e', 'er', 'en'], answer: 1,
          why: 'Wer spielt? Der Junge = Subjekt. ein + der-Wort → -er: ein kleiner Junge.' },
        { text: 'Die neu___ Tasse ist gelb. (die Tasse)', options: ['en', 'es', 'e'], answer: 2,
          why: 'die-Wort, Nominativ → -e: die neue Tasse.' },
        { text: 'Die groß___ Bücher sind teuer. (Plural)', options: ['en', 'e', 'es'], answer: 0,
          why: 'Plural mit die → -en: die großen Bücher.' }
      ]
    },
    {
      id: 'akkusativ-endung', icon: '🛒', title: 'Akkusativ (Objekt): sehen, kaufen, tragen, haben, es gibt …', type: 'gap',
      items: [
        { text: 'Ich sehe einen weiß___ Tisch. (der Tisch)', options: ['er', 'en', 'e'], answer: 1,
          why: 'sehen + Akkusativ. der → den / einen: einen weißen Tisch.' },
        { text: 'Ich kaufe ein schwarz___ Buch. (das Buch)', options: ['es', 'en', 'e'], answer: 0,
          why: 'kaufen + Akkusativ. das bleibt wie im Nominativ: ein schwarzes Buch.' },
        { text: 'Der Mann trägt eine schwarz___ Brille. (die Brille)', options: ['en', 'er', 'e'], answer: 2,
          why: 'tragen + Akkusativ. die bleibt wie im Nominativ: eine schwarze Brille.' },
        { text: 'Im Park gibt es einen groß___ Spielplatz. (der Spielplatz)', options: ['en', 'e', 'er'], answer: 0,
          why: 'es gibt + Akkusativ: einen großen Spielplatz.' },
        { text: 'Ich rufe den neu___ Lehrer an. (der Lehrer)', options: ['e', 'en', 'er'], answer: 1,
          why: 'anrufen + Akkusativ. der → den: den neuen Lehrer.' },
        { text: 'Ich nehme die gelb___ Tasse. (die Tasse)', options: ['en', 'es', 'e'], answer: 2,
          why: 'nehmen + Akkusativ. die bleibt: die gelbe Tasse.' },
        { text: 'Ich habe einen klein___ Stuhl. (der Stuhl)', options: ['en', 'er', 'e'], answer: 0,
          why: 'haben + Akkusativ. der → einen kleinen Stuhl.' },
        { text: 'Ich bestelle einen heiß___ Kaffee. (der Kaffee)', options: ['er', 'en', 'es'], answer: 1,
          why: 'bestellen + Akkusativ: einen heißen Kaffee.' }
      ]
    },
    {
      id: 'nominativ-oder-akkusativ', icon: '🔍', title: 'Nominativ oder Akkusativ? Das Verb entscheidet', type: 'choice',
      items: [
        { q: 'Hier ist ___ Rucksack. (der Rucksack)', options: ['einen blauen', 'ein blauer', 'ein blaues'], answer: 1,
          why: 'Hier ist … (sein) → kein Akkusativ, Nominativ: ein blauer Rucksack.' },
        { q: 'Ich suche ___ Rucksack. (der Rucksack)', options: ['ein blauer', 'einen blauer', 'einen blauen'], answer: 2,
          why: 'suchen + Akkusativ: einen blauen Rucksack.' },
        { q: '___ Pullover kostet 30 Euro. (der Pullover)', options: ['Ein warmer', 'Einen warmen', 'Ein warmes'], answer: 0,
          why: 'Was kostet 30 Euro? Der Pullover = Subjekt → Nominativ: ein warmer Pullover.' },
        { q: 'Die Frau trägt ___ Pullover. (der Pullover)', options: ['ein schwarzer', 'einen schwarzen', 'ein schwarzes'], answer: 1,
          why: 'tragen + Akkusativ: einen schwarzen Pullover.' },
        { q: 'Mein Bruder hat ___ Auto. (das Auto)', options: ['einen neuen', 'ein neuer', 'ein neues'], answer: 2,
          why: 'haben + Akkusativ. Bei das ist der Akkusativ wie der Nominativ: ein neues Auto.' },
        { q: 'Das ist ___ Brille. (die Brille)', options: ['eine schwarze', 'einen schwarzen', 'ein schwarzes'], answer: 0,
          why: 'Das ist … (sein) → Nominativ. die → eine schwarze Brille.' },
        { q: 'Gibt es hier ___ Tisch? (der Tisch)', options: ['ein freier', 'ein freies', 'einen freien'], answer: 2,
          why: 'es gibt + Akkusativ: einen freien Tisch.' }
      ]
    },
    {
      id: 'in-schwarz', icon: '🧥', title: 'Eine Jacke in Schwarz = eine schwarze Jacke', type: 'choice',
      items: [
        { q: 'Ich suche eine Jacke in Schwarz. = Ich suche …', options: ['einen schwarzen Jacke', 'eine schwarze Jacke', 'ein schwarzes Jacke'], answer: 1,
          why: 'die Jacke → eine schwarze Jacke.' },
        { q: 'Ich möchte ein Hemd in Rot. = Ich möchte …', options: ['ein rotes Hemd', 'ein roter Hemd', 'einen roten Hemd'], answer: 0,
          why: 'das Hemd → ein rotes Hemd.' },
        { q: 'Ich kaufe einen Pullover in Blau. = Ich kaufe …', options: ['einen blauer Pullover', 'ein blaues Pullover', 'einen blauen Pullover'], answer: 2,
          why: 'der Pullover, kaufen + Akkusativ → einen blauen Pullover.' },
        { q: 'Ich suche ein Auto in Schwarz. = Ich suche …', options: ['eine schwarze Auto', 'ein schwarzes Auto', 'einen schwarzen Auto'], answer: 1,
          why: 'das Auto → ein schwarzes Auto.' },
        { q: 'Wir nehmen Blumen in Rot. = Wir nehmen …', options: ['rote Blumen', 'roten Blumen', 'roter Blumen'], answer: 0,
          why: 'Plural ohne Artikel (Nominativ und Akkusativ) → -e: rote Blumen.' },
        { q: 'Ich nehme die Tasse in Gelb. = Ich nehme …', options: ['die gelben Tasse', 'der gelben Tasse', 'die gelbe Tasse'], answer: 2,
          why: 'die Tasse → die gelbe Tasse.' }
      ]
    },
    {
      id: 'dativ-mit-en', icon: '🤝', title: 'Dativ: mit, helfen, geben – das Adjektiv hat -en', type: 'gap',
      items: [
        { text: 'Ich helfe dem klein___ Mädchen. (das Mädchen)', options: ['es', 'e', 'en'], answer: 2,
          why: 'helfen + Dativ. Im Dativ hat das Adjektiv immer -en: dem kleinen Mädchen.' },
        { text: 'Auf dem Bild sehe ich einen alten Mann mit dem klein___ Kind. (das Kind)', options: ['en', 'es', 'e'], answer: 0,
          why: 'mit + Dativ: mit dem kleinen Kind.' },
        { text: 'Ich sehe einen großen Tisch mit dem schwarz___ Laptop. (der Laptop)', options: ['e', 'en', 'er'], answer: 1,
          why: 'mit + Dativ: mit dem schwarzen Laptop.' },
        { text: 'Die Frau trägt einen schwarzen Pullover mit der braun___ Jacke. (die Jacke)', options: ['en', 'e', 'er'], answer: 0,
          why: 'mit + Dativ. die → der braunen Jacke.' },
        { text: 'Der Mann trägt eine blaue Jeans mit ___ schwarzen Jacke. (die Jacke)', options: ['eine', 'einer', 'einem'], answer: 1,
          why: 'mit + Dativ. eine → einer: mit einer schwarzen Jacke.' },
        { text: 'Ich kaufe einen schönen Stuhl mit ___ großen Tisch. (der Tisch)', options: ['dem', 'den', 'der'], answer: 0,
          why: 'mit + Dativ. der → dem: mit dem großen Tisch.' },
        { text: 'Wir fahren mit dem neu___ Auto nach Italien. (das Auto)', options: ['es', 'en', 'e'], answer: 1,
          why: 'mit + Dativ: mit dem neuen Auto.' },
        { text: 'Ich gebe der neu___ Nachbarin ein Buch. (die Nachbarin)', options: ['e', 'er', 'en'], answer: 2,
          why: 'geben: Wem? → Dativ. der neuen Nachbarin.' },
        { text: 'Die Kinder spielen mit den schönen ___. (das Spielzeug – die Spielzeuge)', options: ['Spielzeuge', 'Spielzeug', 'Spielzeugen'], answer: 2,
          why: 'mit + Dativ Plural: Das Nomen bekommt -n: mit den schönen Spielzeugen.' }
      ]
    },
    {
      id: 'satzbau-adjektive', icon: '🧱', title: 'Satzbau: Subjekt + Verb + Objekt – und Schüttelsätze', type: 'order',
      items: [
        { chunks: ['Der Mann', 'trägt', 'eine blaue Jacke.'],
          why: 'Subjekt (der Mann) + Verb (trägt) + Objekt (eine blaue Jacke).' },
        { chunks: ['Ein kleiner Junge', 'spielt', 'Fußball.'],
          why: 'Subjekt auf Platz 1, das Verb auf Platz 2.' },
        { chunks: ['Ich', 'reise', 'diesen Sommer', 'nach Italien.'],
          why: 'Das Verb steht auf Platz 2. Wann? (diesen Sommer) vor Wohin? (nach Italien).' },
        { chunks: ['Auf dem Bild', 'gibt', 'es', 'ein schönes Mädchen.'],
          why: 'Auf dem Bild steht auf Platz 1, das Verb (gibt) auf Platz 2, dann es.' },
        { chunks: ['Sara', 'kann', 'Kaffee kochen.'],
          why: 'kann auf Platz 2, kochen (Infinitiv) am Ende.' },
        { chunks: ['Nina', 'muss', 'den Elternabend', 'organisieren.'],
          why: 'muss auf Platz 2, organisieren am Ende.' },
        { chunks: ['Wir', 'müssen', 'die Kinder', 'abholen.'],
          why: 'müssen auf Platz 2, abholen am Ende.' },
        { chunks: ['Kannst', 'du', 'bitte', 'Blumen kaufen?'],
          why: 'Ja/Nein-Frage: kannst auf Platz 1, kaufen am Ende.' },
        { chunks: ['Lukas', 'muss', 'am Montag', 'lange arbeiten.'],
          why: 'muss auf Platz 2, arbeiten am Ende.' }
      ]
    },
    {
      id: 'koennen-muessen-tag10', icon: '💪', title: 'können oder müssen? (Wiederholung von Tag 9)', type: 'gap',
      items: [
        { text: 'Ich habe keine Zeit. Ich ___ heute lange arbeiten.', options: ['muss', 'musst', 'müssen'], answer: 0,
          why: 'ich muss – ohne Endung.' },
        { text: '___ du morgen Lina abholen?', options: ['Kann', 'Kannst', 'Könnt'], answer: 1,
          why: 'du kannst. Frage: Kannst auf Platz 1, abholen am Ende.' },
        { text: 'Wir ___ noch Obst und Kekse für den Elternabend kaufen.', options: ['muss', 'müsst', 'müssen'], answer: 2,
          why: 'wir müssen.' },
        { text: 'Nina und Timo ___ am Samstag nicht kommen.', options: ['können', 'kann', 'könnt'], answer: 0,
          why: 'Nina und Timo = sie (Plural) → können.' },
        { text: '___ ihr am Freitag den Raum vorbereiten?', options: ['Können', 'Könnt', 'Kannst'], answer: 1,
          why: 'ihr könnt.' },
        { text: 'Du ___ zuerst deine Hausaufgaben machen!', options: ['muss', 'müssen', 'musst'], answer: 2,
          why: 'du musst – ohne ü.' }
      ]
    },
    {
      id: 'war-hatte-tag10', icon: '⏪', title: 'Heute und gestern: war oder hatte? (Wiederholung von Tag 9)', type: 'gap',
      items: [
        { text: 'Heute bin ich fit. Gestern ___ ich total müde!', options: ['hatte', 'war', 'waren'], answer: 1,
          why: 'heute: ich bin → gestern: ich war.' },
        { text: 'Heute haben wir Zeit. Gestern ___ wir viel Arbeit.', options: ['hatten', 'waren', 'hattet'], answer: 0,
          why: 'heute: wir haben → gestern: wir hatten.' },
        { text: 'Der Elternabend gestern ___ sehr interessant.', options: ['hatte', 'waren', 'war'], answer: 2,
          why: 'Der Elternabend ist interessant → gestern: war.' },
        { text: 'Die Eltern ___ viele Fragen.', options: ['hatte', 'hatten', 'waren'], answer: 1,
          why: 'Fragen haben. die Eltern (sie, Plural) → hatten.' },
        { text: 'Wo ___ du gestern Abend, Lukas?', options: ['warst', 'war', 'hattest'], answer: 0,
          why: 'Wo bist du? → Wo warst du?' },
        { text: 'Wo warst du gestern Abend? – Ich ___ zu Hause.', options: ['warst', 'hatte', 'war'], answer: 2,
          why: 'Ich bin zu Hause. → Ich war zu Hause.' },
        { text: 'Ihr ___ gestern Glück!', options: ['wart', 'hattet', 'hatten'], answer: 1,
          why: 'Glück haben. ihr habt → ihr hattet.' },
        { text: 'Das Wetter ___ gestern super.', options: ['war', 'hatte', 'waren'], answer: 0,
          why: 'Das Wetter ist super. → Das Wetter war super.' },
        { text: 'Wir ___ gestern leider keine Getränke mehr.', options: ['waren', 'hattet', 'hatten'], answer: 2,
          why: 'Getränke haben. wir haben → wir hatten.' }
      ]
    },
    {
      id: 'smalltalk-herkunft', icon: '☕', title: 'Smalltalk und Herkunft: Was passt zusammen? (Wiederholung)', type: 'match',
      items: [
        { pairs: [
          ['Ist hier noch frei?', 'Ja, bitte setzen Sie sich!'],
          ['Kennen Sie sich schon?', 'Nein, noch nicht. Guten Abend, freut mich!'],
          ['Kommst du aus der Türkei?', 'Nein, ich bin Albaner.'],
          ['Woher kommst du?', 'Ich komme aus Syrien und spreche Arabisch.'],
          ['Wie geht es Ihnen?', 'Danke, sehr gut, aber ich habe heute viel Arbeit.'],
          ['Wie heißt du?', 'Ich heiße Arben.']
        ] }
      ]
    },
    {
      id: 'hoeren-olena', icon: '👩‍👧‍👦', title: 'Text 1: Olena und ihre Familie', type: 'choice',
      items: [
        { q: 'Text: „Olena kommt aus der Ukraine und lebt jetzt mit ihrer Familie in Berlin.“<br>Olena kommt aus Albanien.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Olena kommt aus der Ukraine.' },
        { q: 'Text: „Sie ist verheiratet und hat zwei Kinder: einen Sohn und eine Tochter.“<br>Olena ist verheiratet und hat zwei Kinder.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Genau so steht es im Text.' },
        { q: 'Text: „Ihr Sohn ist fünf Jahre alt.“<br>Ihr Sohn ist neun Jahre alt.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Der Sohn ist fünf Jahre alt.' },
        { q: 'Text: „Ihre Schwester und ihre Eltern wohnen noch in der Ukraine.“<br>Ihre Eltern wohnen auch in Berlin.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Die Eltern wohnen noch in der Ukraine, nicht in Berlin.' },
        { q: 'Text: „Ihr Lieblingsessen ist Tomatensuppe. Die Kinder mögen Tomatensuppe auch sehr gern.“<br>Olenas Lieblingsessen ist Tomatensuppe.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Ihr Lieblingsessen ist Tomatensuppe.' },
        { q: 'Text: „Ihre Tochter ist neun Jahre alt.“<br>Wie alt ist die Tochter von Olena?', options: ['Fünf Jahre.', 'Neun Jahre.', 'Sieben Jahre.'], answer: 1,
          why: 'Die Tochter ist neun Jahre alt. Fünf Jahre alt ist der Sohn.' },
        { q: 'Text: „Sie muss am Morgen einkaufen und am Nachmittag ihre Kinder abholen.“<br>Was muss Olena am Nachmittag machen?', options: ['Einkaufen.', 'Lange arbeiten.', 'Ihre Kinder abholen.'], answer: 2,
          why: 'Am Morgen: einkaufen. Am Nachmittag: die Kinder abholen.' },
        { q: 'Text: „Olenas Lieblingsfarbe ist Grün.“<br>Was ist Olenas Lieblingsfarbe?', options: ['Grün.', 'Blau.', 'Rot.'], answer: 0,
          why: 'Ihre Lieblingsfarbe ist Grün.' }
      ]
    },
    {
      id: 'hoeren-lukas', icon: '🏫', title: 'Text 2: Gestern und heute bei Lukas', type: 'choice',
      items: [
        { q: 'Text: „Lukas hatte am Abend den Elternabend im Kindergarten.“<br>Gestern war der Elternabend in der Schule.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Der Elternabend war im Kindergarten, nicht in der Schule.' },
        { q: 'Text: „Neben Lukas war ein neuer Vater aus Syrien.“<br>Neben Lukas war ein Mann aus Syrien.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Ein Vater ist ein Mann. Er kommt aus Syrien.' },
        { q: 'Text: „Der Elternabend war sehr interessant.“<br>Der Elternabend war sehr langweilig.', options: ['richtig', 'falsch'], answer: 1,
          why: 'interessant ist das Gegenteil von langweilig.' },
        { q: 'Text: „Er muss heute nicht lange arbeiten.“<br>Heute muss Lukas lange arbeiten.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Lukas muss heute nicht lange arbeiten.' },
        { q: 'Text: „Am Abend möchte Lukas eine Pizza machen und früh schlafen.“<br>Am Abend möchte Lukas eine Pizza machen.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Genau so steht es im Text.' },
        { q: 'Text: „Auf dem Tisch waren Wasser, Kaffee und Kekse.“<br>Was war beim Elternabend auf dem Tisch?', options: ['Obst, Tee und Kuchen.', 'Wasser, Kaffee und Kekse.', 'Pizza und Wasser.'], answer: 1,
          why: 'Wasser, Kaffee und Kekse – drei Dinge.' },
        { q: 'Text: „… ein neuer Vater aus Syrien. Er heißt Ali.“<br>Wie heißt der neue Vater?', options: ['Lukas.', 'Timo.', 'Ali.'], answer: 2,
          why: 'Der neue Vater heißt Ali.' },
        { q: 'Text: „Er war um 18 Uhr in der Kita.“<br>Um wie viel Uhr war Lukas gestern im Kindergarten?', options: ['Um 18 Uhr.', 'Um 21 Uhr.', 'Um 17 Uhr.'], answer: 0,
          why: 'die Kita = der Kindergarten. Um 18 Uhr war er dort. Um 21 Uhr war er müde.' }
      ]
    },
    {
      id: 'hoeren-lukas-wann', icon: '📅', title: 'Text 2: Gestern oder heute?', type: 'choice',
      items: [
        { q: 'Text: „Gestern war Donnerstag. Lukas hatte am Abend den Elternabend.“<br>Elternabend im Kindergarten:', options: ['gestern', 'heute'], answer: 0,
          why: 'Gestern war Donnerstag – da war der Elternabend. Auch hatte zeigt: gestern.' },
        { q: 'Text: „Vor dem Elternabend hatte er viel Arbeit.“<br>viel Arbeit vor dem Abend:', options: ['gestern', 'heute'], answer: 0,
          why: 'hatte = gestern (Präteritum von haben).' },
        { q: 'Text: „Aber um 21 Uhr war Lukas total müde.“<br>total müde um 21 Uhr:', options: ['gestern', 'heute'], answer: 0,
          why: 'war = gestern (Präteritum von sein).' },
        { q: 'Text: „Heute ist Freitag. Heute geht es Lukas gut und er ist fit.“<br>fit und nicht lange arbeiten:', options: ['gestern', 'heute'], answer: 1,
          why: 'Heute ist Lukas fit.' },
        { q: 'Text: „Am Nachmittag kann er seine Tochter Mila abholen und Obst kaufen.“ (Das ist am Freitag.)<br>Mila abholen und Obst kaufen:', options: ['gestern', 'heute'], answer: 1,
          why: 'Heute ist Freitag. kann = Präsens → heute.' }
      ]
    },
    {
      id: 'meine-lieblingssachen', icon: '📝', title: 'Meine Lieblingssachen', type: 'steckbrief',
      items: [
        {
          fields: [
            { key: 'farbe', label: 'Ihre Lieblingsfarbe (Blau · Grün · Rot · Schwarz)', placeholder: 'Grün' },
            { key: 'kleidung', label: 'Was tragen Sie heute? (einen schwarzen Pullover · eine blaue Jeans · ein weißes Hemd)', placeholder: 'eine blaue Jeans und einen grauen Pullover' },
            { key: 'ding', label: 'Was sehen Sie auf Ihrem Tisch? (einen roten Kuli · eine gelbe Tasse · ein grünes Heft · zwei Bücher)', placeholder: 'einen roten Kuli und eine gelbe Tasse' },
            { key: 'kaufen', label: 'Was möchten Sie kaufen? (eine warme Jacke · einen neuen Laptop · ein rotes Fahrrad)', placeholder: 'eine warme Jacke' },
            { key: 'hobby', label: 'Ihr Lieblingshobby (Lesen · Kochen · Fußball · Schwimmen)', placeholder: 'Kochen' },
            { key: 'stadt', label: 'Ihre Lieblingsstadt (Paris · Istanbul · Rom)', placeholder: 'Paris' },
            { key: 'reise', label: 'Wohin möchten Sie reisen? (nach Italien · in die Türkei · zu meiner Familie)', placeholder: 'nach Italien' }
          ],
          template: 'Meine Lieblingsfarbe ist {farbe}.\nHeute trage ich {kleidung}.\nAuf meinem Tisch sehe ich {ding}.\nIch möchte gern {kaufen} kaufen.\nMein Lieblingshobby ist {hobby}.\nMeine Lieblingsstadt ist {stadt}.\nIch möchte gern {reise} reisen.'
        }
      ]
    }
  ]
};
