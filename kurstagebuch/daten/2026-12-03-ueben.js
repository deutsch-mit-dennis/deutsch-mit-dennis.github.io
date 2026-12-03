// Exercises for lesson 5 (2026-12-03). Format: see ../SCHEMA.md
// All names in the examples are invented.
window.KT_UEBEN = {
  date: '2026-12-03',
  title: 'Übungen: Im Café – bestellen und bezahlen',
  sets: [
    {
      id: 'cafe-woerter', icon: '☕', title: 'Getränke und Essen im Café', type: 'match',
      items: [
        { pairs: [
          ['☕', 'der Kaffee'],
          ['🫖', 'der Tee'],
          ['💧', 'das Wasser'],
          ['🥛', 'die Milch'],
          ['🥨', 'die Brezel'],
          ['🍕', 'die Minipizza'],
          ['🍨', 'das Eis'],
          ['🍅', 'die Tomatensuppe']
        ] }
      ]
    },
    {
      id: 'einen-ein-eine', icon: '🛎️', title: 'Ich möchte …: einen, ein oder eine?', type: 'gap',
      items: [
        { text: 'Ich möchte ___ Kakao. (der)', options: ['ein', 'eine', 'einen'], answer: 2,
          why: 'möchten → Akkusativ. der → einen: einen Kakao.' },
        { text: 'Ich möchte ___ Wasser. (das)', options: ['eine', 'einen', 'ein'], answer: 2,
          why: 'das bleibt gleich → ein Wasser.' },
        { text: 'Ich möchte ___ Brezel. (die)', options: ['eine', 'einen', 'ein'], answer: 0,
          why: 'die bleibt gleich → eine Brezel.' },
        { text: 'Ich nehme ___ Apfelsaft. (der)', options: ['eine', 'einen', 'ein'], answer: 1,
          why: 'nehmen → Akkusativ. der → einen: einen Apfelsaft.' },
        { text: 'Möchtest du ___ Käsekuchen? (der)', options: ['ein', 'eine', 'einen'], answer: 2,
          why: 'Auch in der Frage: der → einen Käsekuchen.' },
        { text: 'Nein, danke. Ich möchte ___ Käsebrötchen. (das)', options: ['eine', 'einen', 'ein'], answer: 2,
          why: 'das Käsebrötchen → ein Käsebrötchen. Bei „das“ ändert sich nichts.' },
        { text: 'Ich trinke ___ Cola. (die)', options: ['ein', 'eine', 'einen'], answer: 1,
          why: 'trinken → Akkusativ. die bleibt gleich → eine Cola.' }
      ]
    },
    {
      id: 'keinen-kein-keine', icon: '🚫', title: 'Leider nicht: keinen, kein oder keine?', type: 'gap',
      items: [
        { text: 'Wir haben heute leider ___ Tomatensuppe. (die)', options: ['kein', 'keine', 'keinen'], answer: 1,
          why: 'die Tomatensuppe → keine Tomatensuppe (mit -e).' },
        { text: 'Ich möchte ___ Milchkaffee. Ich nehme einen Kakao. (der)', options: ['keinen', 'keine', 'kein'], answer: 0,
          why: 'der Milchkaffee → keinen Milchkaffee (wie einen).' },
        { text: 'Wir haben heute leider ___ Müsli. (das)', options: ['kein', 'keinen', 'keine'], answer: 0,
          why: 'das Müsli → kein Müsli. Bei „das“ kein -en.' },
        { text: 'Möchtest du ein Salamibrötchen? – Nein, ich möchte ___ Salamibrötchen.', options: ['keinen', 'kein', 'keine'], answer: 1,
          why: 'das Salamibrötchen → kein Salamibrötchen.' },
        { text: 'Haben Sie einen Apfelsaft? – Nein, tut mir leid, wir haben ___ Apfelsaft.', options: ['keine', 'kein', 'keinen'], answer: 2,
          why: 'haben → Akkusativ. der Apfelsaft → keinen Apfelsaft.' },
        { text: 'Möchte Ihr Sohn eine Cola? – Nein, er möchte ___ Cola.', options: ['keinen', 'keine', 'kein'], answer: 1,
          why: 'die Cola → keine Cola.' },
        { text: 'Möchten Ihre Kinder einen Saft? – Nein, sie möchten ___ Saft.', options: ['kein', 'keine', 'keinen'], answer: 2,
          why: 'der Saft → keinen Saft. „sie“ ist hier Plural (die Kinder).' }
      ]
    },
    {
      id: 'moechten-endungen', icon: '✏️', title: 'Das Verb möchten', type: 'gap',
      items: [
        { text: 'Ich ___ eine Minipizza.', options: ['möchte', 'möchtest', 'möchten'], answer: 0,
          why: 'ich möchte – mit -e am Ende.' },
        { text: 'Was ___ du, Nina?', options: ['möchtest', 'möchtet', 'möchte'], answer: 0,
          why: 'du möchtest (mit -st).' },
        { text: 'Ali ___ einen Espresso.', options: ['möchten', 'möchte', 'möchtest'], answer: 1,
          why: 'Ali = er → er möchte (wie ich möchte).' },
        { text: 'Was ___ Sie, bitte?', options: ['möchte', 'möchtest', 'möchten'], answer: 2,
          why: 'Sie (formell) → möchten.' },
        { text: 'Kinder, ___ ihr ein Eis?', options: ['möchten', 'möchte', 'möchtet'], answer: 2,
          why: 'ihr möchtet – mit -et am Ende.' },
        { text: 'Wir ___ zahlen, bitte!', options: ['möchten', 'möchtet', 'möchte'], answer: 0,
          why: 'wir möchten (wie Sie möchten).' }
      ]
    },
    {
      id: 'komposita-cafe', icon: '🧩', title: 'Zwei Wörter = ein Wort: Welcher Artikel?', type: 'choice',
      items: [
        { q: 'der Apfel + der Saft = …', options: ['das Apfelsaft', 'der Apfelsaft', 'die Apfelsaft'], answer: 1,
          why: 'Das letzte Wort bestimmt den Artikel: der Saft → der Apfelsaft.' },
        { q: 'die Tomate + die Suppe = …', options: ['die Tomatensuppe', 'das Tomatensuppe', 'der Tomatensuppe'], answer: 0,
          why: 'die Suppe → die Tomatensuppe. Hier kommt ein -n dazu.' },
        { q: 'die Milch + der Kaffee = …', options: ['das Milchkaffee', 'der Milchkaffee', 'die Milchkaffee'], answer: 1,
          why: 'Nicht das erste Wort (die Milch) zählt, sondern das letzte: der Kaffee → der Milchkaffee.' },
        { q: 'die Salami + das Brötchen = …', options: ['die Salamibrötchen', 'der Salamibrötchen', 'das Salamibrötchen'], answer: 2,
          why: 'das Brötchen → das Salamibrötchen.' },
        { q: 'das Wasser + die Flasche = …', options: ['der Wasserflasche', 'die Wasserflasche', 'das Wasserflasche'], answer: 1,
          why: 'die Flasche → die Wasserflasche.' },
        { q: 'der Kaffee + die Tasse = …', options: ['die Kaffeetasse', 'das Kaffeetasse', 'der Kaffeetasse'], answer: 0,
          why: 'die Tasse → die Kaffeetasse.' }
      ]
    },
    {
      id: 'tasse-glas-flasche', icon: '🫖', title: 'Tasse, Glas, Flasche oder Stück?', type: 'gap',
      items: [
        { text: 'Eine ___ Tee, bitte.', options: ['Tasse', 'Glas', 'Stück'], answer: 0,
          why: 'Tee und Kaffee trinkt man aus einer Tasse. „eine“ passt zu die Tasse.' },
        { text: 'Ein ___ Cola, bitte.', options: ['Tafel', 'Tasse', 'Glas'], answer: 2,
          why: 'Cola trinkt man aus einem Glas. „ein“ passt zu das Glas.' },
        { text: 'Ich möchte ein ___ Apfelkuchen.', options: ['Flasche', 'Tasse', 'Stück'], answer: 2,
          why: 'Kuchen bestellt man als Stück: ein Stück Apfelkuchen.' },
        { text: 'Im Supermarkt kaufe ich zwei ___ Wasser.', options: ['Stücke', 'Flaschen', 'Tassen'], answer: 1,
          why: 'Wasser kauft man in Flaschen: die Flasche – die Flaschen.' },
        { text: 'Zwei ___ Kaffee, bitte!', options: ['Tafeln', 'Flasche', 'Tassen'], answer: 2,
          why: 'Kaffee → Tasse. Zwei → Plural: die Tassen.' },
        { text: 'Das Kind trinkt ein ___ Milch.', options: ['Glas', 'Tafel', 'Stück'], answer: 0,
          why: 'Milch trinkt man aus einem Glas: ein Glas Milch.' },
        { text: 'Ich habe heute eine ___ Schokolade gegessen – die ganze Packung!', options: ['Flasche', 'Tafel', 'Tasse'], answer: 1,
          why: 'eine Tafel Schokolade = die ganze Packung Schokolade.' },
        { text: 'Wir nehmen zwei ___ Käsekuchen.', options: ['Gläser', 'Stück', 'Stücken'], answer: 1,
          why: 'Kuchen → Stück. Nach einer Zahl bleibt „Stück“ meist gleich: zwei Stück Kuchen.' }
      ]
    },
    {
      id: 'ist-sind-kostet', icon: '💶', title: 'ist / sind – kostet / kosten', type: 'gap',
      items: [
        { text: 'Das ___ eine Cola.', options: ['ist', 'sind'], answer: 0,
          why: 'eine Cola = Singular → ist.' },
        { text: 'Das ___ zwei Brötchen.', options: ['ist', 'sind'], answer: 1,
          why: 'zwei Brötchen = Plural → sind.' },
        { text: 'Was ___ eine Brezel?', options: ['kosten', 'kostet'], answer: 1,
          why: 'eine Brezel = Singular → kostet.' },
        { text: 'Was ___ zwei Käsebrötchen?', options: ['kosten', 'kostet'], answer: 0,
          why: 'zwei Käsebrötchen = Plural → kosten.' },
        { text: 'Was ___ der Milchkaffee?', options: ['kosten', 'kostet'], answer: 1,
          why: 'der Milchkaffee = Singular → kostet.' },
        { text: 'Hier ___ 1 €.', options: ['ist', 'sind'], answer: 0,
          why: '1 € = Singular → ist.' },
        { text: 'Hier ___ 10 €. Stimmt so!', options: ['ist', 'sind'], answer: 1,
          why: '10 € = Plural → sind.' },
        { text: 'Die Brezeln ___ 1,20 €.', options: ['kostet', 'kosten'], answer: 1,
          why: 'die Brezeln (mit -n) = Plural → kosten.' }
      ]
    },
    {
      id: 'schmecken-gefallen', icon: '😋', title: 'schmecken oder gefallen?', type: 'gap',
      items: [
        { text: 'Die Suppe ___ gut.', options: ['schmeckt', 'gefällt', 'gefallen', 'schmecken'], answer: 0,
          why: 'Essen → schmecken. die Suppe = Singular → schmeckt.' },
        { text: 'Die Äpfel ___ sehr gut.', options: ['schmecken', 'gefällt', 'gefallen', 'schmeckt'], answer: 0,
          why: 'Essen → schmecken. die Äpfel = Plural → schmecken.' },
        { text: 'Meine neue Hose ___ mir gut.', options: ['gefallen', 'schmecken', 'gefällt', 'schmeckt'], answer: 2,
          why: 'Kleidung ist eine Sache → gefallen. die Hose = Singular → gefällt.' },
        { text: 'Deine Ohrringe ___ mir sehr.', options: ['schmecken', 'gefallen', 'gefällt', 'schmeckt'], answer: 1,
          why: 'Sachen → gefallen. die Ohrringe = Plural → gefallen.' },
        { text: 'Der Kaffee ___ mir nicht. Er ist kalt.', options: ['schmeckt', 'gefällt', 'schmecken', 'gefallen'], answer: 0,
          why: 'Trinken → schmecken. der Kaffee = Singular → schmeckt.' },
        { text: 'Der Film ___ mir gut.', options: ['schmeckt', 'schmecken', 'gefallen', 'gefällt'], answer: 3,
          why: 'Filme, Musik, Sachen → gefallen. der Film = Singular → gefällt.' },
        { text: 'Die Brezeln hier ___ super.', options: ['schmecken', 'schmeckt', 'gefallen', 'gefällt'], answer: 0,
          why: 'Essen → schmecken. die Brezeln = Plural → schmecken.' },
        { text: 'Die Fotos ___ mir sehr gut.', options: ['schmecken', 'gefallen', 'schmeckt', 'gefällt'], answer: 1,
          why: 'Fotos sind Sachen → gefallen. die Fotos = Plural → gefallen.' }
      ]
    },
    {
      id: 'bestellen-besteck', icon: '🍴', title: 'Bestellen: Speisekarte, Besteck, Serviette', type: 'choice',
      items: [
        { q: 'Sie sind im Café und möchten jetzt bestellen. Sie rufen den Kellner:', options: ['Stimmt so!', 'Danke, gleichfalls!', 'Entschuldigung, wir möchten bestellen.'], answer: 2,
          why: 'Zuerst „Entschuldigung“, dann sagen Sie, was Sie möchten: bestellen.' },
        { q: 'Was gehört zum Besteck?', options: ['die Tasse, das Glas, die Flasche', 'die Serviette, das Taschentuch, die Karte', 'die Gabel, der Löffel, das Messer'], answer: 2,
          why: 'Das Besteck = die Gabel, der Löffel und das Messer.' },
        { q: 'Sie essen eine Suppe. Sie brauchen einen …', options: ['Löffel', 'Messer', 'Serviette'], answer: 0,
          why: 'Suppe isst man mit dem Löffel. „einen“ passt nur zu der Löffel.' },
        { q: 'Ihr Mund ist nach dem Essen schmutzig. Sie brauchen eine …', options: ['Speisekarte', 'Serviette', 'Gabel'], answer: 1,
          why: 'Mit der Serviette macht man den Mund sauber.' },
        { q: 'Ein anderes Wort für „die Speisekarte“:', options: ['das Besteck', 'die Karte', 'die Rechnung'], answer: 1,
          why: 'die Speisekarte = die Karte (die Speise = das Essen). das Menü = ein Essen mit mehreren Teilen.' },
        { q: 'Was steht auf der Getränkekarte?', options: ['Kaffee, Tee und Cola', 'Brezel, Suppe und Eis', 'Gabel, Löffel und Messer'], answer: 0,
          why: 'Getränke = alles zum Trinken.' },
        { q: 'Der Kellner fragt: „Still oder mit Kohlensäure?“ Sie möchten Wasser ohne Kohlensäure. Sie sagen:', options: ['Heiß, bitte.', 'Still, bitte.', 'Mit Kohlensäure, bitte.'], answer: 1,
          why: 'still = ohne Kohlensäure. Mit Kohlensäure sagt man auch: Sprudel.' },
        { q: 'Was bedeutet dasselbe wie „Ich möchte einen Tee“?', options: ['Ich nehme einen Tee.', 'Ich habe einen Tee.', 'Ich koche einen Tee.'], answer: 0,
          why: 'Im Café: Ich möchte … = Ich nehme … = Bringen Sie mir bitte …' }
      ]
    },
    {
      id: 'statt-stadt-staat', icon: '🔁', title: 'statt, Stadt oder Staat?', type: 'gap',
      items: [
        { text: 'Kann ich ___ Fleisch Fisch haben?', options: ['Staat', 'Stadt', 'statt'], answer: 2,
          why: 'statt = nicht das, sondern etwas anderes: Ich möchte Fisch, nicht Fleisch.' },
        { text: 'Hamburg ist eine große ___.', options: ['Stadt', 'statt', 'Staat'], answer: 0,
          why: 'die Stadt = ein Ort wie Hamburg oder Berlin. Hier steht „eine“ → ein Nomen.' },
        { text: 'Deutschland ist ein ___ in Europa.', options: ['statt', 'Stadt', 'Staat'], answer: 2,
          why: 'der Staat = ein Land. „ein“ passt zu der Staat, nicht zu die Stadt.' },
        { text: 'Ich trinke heute Tee ___ Kaffee.', options: ['Stadt', 'Staat', 'statt'], answer: 2,
          why: 'statt Kaffee = nicht Kaffee, sondern Tee. „statt“ ist klein, es ist kein Nomen.' },
        { text: 'Bekomme ich Nudeln ___ Pommes?', options: ['Staat', 'statt', 'Stadt'], answer: 1,
          why: 'statt Pommes = Ich möchte keine Pommes, ich möchte Nudeln.' },
        { text: 'Berlin ist die größte ___ in Deutschland.', options: ['Staat', 'statt', 'Stadt'], answer: 2,
          why: 'die Stadt → „die größte Stadt“. Der Staat ist ganz Deutschland.' }
      ]
    },
    {
      id: 'bezahlen-trinkgeld', icon: '🧾', title: 'Bezahlen: Rechnung, Trinkgeld, bar oder mit Karte', type: 'choice',
      items: [
        { q: 'Sie möchten jetzt bezahlen. Sie sagen:', options: ['Die Rechnung, bitte!', 'Die Speisekarte, bitte!', 'Guten Appetit!'], answer: 0,
          why: 'Zum Bezahlen braucht man die Rechnung.' },
        { q: 'Sie bezahlen mit Geldscheinen und Münzen. Sie bezahlen …', options: ['mit Karte', 'bar', 'getrennt'], answer: 1,
          why: 'bar = mit Geld (Scheine und Münzen), nicht mit Karte.' },
        { q: 'Der Kellner fragt: „Zusammen oder getrennt?“ Sie bezahlen für sich und Ihre Freundin. Sie sagen:', options: ['Getrennt, bitte.', 'Bar, bitte.', 'Zusammen, bitte.'], answer: 2,
          why: 'Eine Person bezahlt für alle → zusammen.' },
        { q: 'Jede Person bezahlt nur ihr Essen und ihr Getränk. Das heißt:', options: ['zusammen', 'getrennt', 'mit Karte'], answer: 1,
          why: 'getrennt = jede Person bezahlt für sich.' },
        { q: 'Das macht 8,20 €. Sie geben 9 €. Der Rest ist für den Kellner. Sie sagen:', options: ['Schade!', 'Gleichfalls!', 'Stimmt so!'], answer: 2,
          why: '„Stimmt so!“ = Der Rest ist für Sie. Die 80 Cent sind das Trinkgeld.' },
        { q: 'Das macht zusammen 83 €. Sie geben 90 € und sagen: „Stimmt so!“ Wie viel Trinkgeld ist das?', options: ['3 €', '17 €', '7 €'], answer: 2,
          why: '90 – 83 = 7. Der Kellner bekommt 7 € Trinkgeld.' },
        { q: 'Im Supermarkt: „Das ist nicht meins.“ bedeutet: „Das gehört mir nicht.“', options: ['richtig', 'falsch'], answer: 0,
          why: 'Richtig. Das ist nicht meins = Das gehört mir nicht.' },
        { q: '„Wir möchten zahlen.“ bedeutet: „Wir möchten bestellen.“', options: ['richtig', 'falsch'], answer: 1,
          why: 'Falsch. zahlen = bezahlen (Geld geben). bestellen = sagen, was man essen oder trinken möchte.' }
      ]
    },
    {
      id: 'wuensche-danke', icon: '🌞', title: 'Wünsche: gleichfalls, schade, lecker', type: 'choice',
      items: [
        { q: 'Die Kassiererin sagt: „Ich wünsche Ihnen einen schönen Tag noch!“ Sie antworten:', options: ['Danke, gleichfalls!', 'Schade!', 'Stimmt so!'], answer: 0,
          why: 'gleichfalls = Ich wünsche Ihnen das auch.' },
        { q: 'Ihr Freund Ali sagt: „Schönes Wochenende!“ Sie antworten:', options: ['Nein, danke!', 'Danke, dir auch!', 'Danke, Ihnen auch!'], answer: 1,
          why: 'Ali ist ein Freund → du → dir auch.' },
        { q: 'Welches Wort bedeutet dasselbe wie „gleichfalls“?', options: ['ebenso', 'leider', 'lecker'], answer: 0,
          why: 'Danke, gleichfalls! = Danke, ebenso!' },
        { q: 'Der Kellner sagt: „Wir haben heute leider keinen Käsekuchen.“ Sie sagen:', options: ['Schade!', 'Gleichfalls!', 'Lecker!'], answer: 0,
          why: 'Schade! = Das finde ich nicht gut, aber es ist okay.' },
        { q: 'Wir haben … keinen Kakao. Welches Wort passt?', options: ['lecker', 'ebenso', 'leider'], answer: 2,
          why: 'leider = es tut mir leid: Wir haben leider keinen Kakao.' },
        { q: 'Wie ist der Käsekuchen? – Er ist sehr …', options: ['lecker', 'leider', 'getrennt'], answer: 0,
          why: 'lecker = schmeckt gut.' },
        { q: 'Sie sprechen mit Frau Martin (Sie). Was ist richtig?', options: ['Ich wünsche dir ein schönes Wochenende!', 'Ich wünsche Sie ein schönes Wochenende!', 'Ich wünsche Ihnen ein schönes Wochenende!'], answer: 2,
          why: 'Mit „Sie“ sagt man: Ich wünsche Ihnen … Mit „du“: Ich wünsche dir …' }
      ]
    },
    {
      id: 'dialog-cafe', icon: '💬', title: 'Dialoge im Café: Was fehlt?', type: 'gap',
      items: [
        { text: 'Kellnerin: Mit Milch und Zucker? – Herr Popescu: Mit Milch, ___ Zucker.', options: ['statt', 'mit', 'ohne'], answer: 2,
          why: 'Herr Popescu möchte Milch, aber keinen Zucker → ohne Zucker.' },
        { text: 'Kellnerin: Möchten Sie auch etwas ___? – Herr Popescu: Ja, eine Brezel, bitte.', options: ['essen', 'zahlen', 'trinken'], answer: 0,
          why: 'Eine Brezel isst man → essen.' },
        { text: 'Kellnerin: Gern. Einen Kaffee und ___ Brezel.', options: ['einen', 'ein', 'eine'], answer: 2,
          why: 'die Brezel → eine Brezel.' },
        { text: 'Mira möchte bestellen. Sie sagt: Entschuldigung, die ___, bitte.', options: ['Speisekarte', 'Tasse', 'Rechnung'], answer: 0,
          why: 'Vor dem Bestellen braucht man die Speisekarte. Die Rechnung kommt am Ende.' },
        { text: 'Kellner: Und was möchten Sie ___? – Mira: Ein Glas Wasser, bitte.', options: ['trinken', 'essen', 'bezahlen'], answer: 0,
          why: 'Wasser trinkt man → trinken.' },
        { text: 'Kellner: Das ___ 5,80 €. – Olena: Hier sind 6 €.', options: ['machen', 'macht', 'mache'], answer: 1,
          why: 'Das macht … € = So viel kostet es.' },
        { text: 'Kellner: Vielen Dank! Und Sie? – Sofia: Eine Cola und ___ Eis.', options: ['ein', 'eine', 'einen'], answer: 0,
          why: 'das Eis → ein Eis.' },
        { text: 'Kellner: Danke! Auf ___!', options: ['Appetit', 'gleichfalls', 'Wiedersehen'], answer: 2,
          why: 'Zum Abschied sagt man: Auf Wiedersehen!' }
      ]
    },
    {
      id: 'im-cafe-antworten', icon: '🙋', title: 'Im Café: Was passt zusammen?', type: 'match',
      items: [
        { pairs: [
          ['Zahlen, bitte!', 'Gern! Ich komme sofort.'],
          ['Zusammen oder getrennt?', 'Getrennt, bitte.'],
          ['Das macht 4,50 €.', 'Hier sind 5 €.'],
          ['Zahlen Sie bar oder mit Karte?', 'Mit Karte, bitte.'],
          ['Möchten Sie noch etwas?', 'Nein, danke. Das ist alles.'],
          ['Schmeckt Ihnen der Kuchen?', 'Ja, er ist sehr lecker.']
        ] }
      ]
    },
    {
      id: 'satzbau-cafe', icon: '🧩', title: 'Satzbau im Café', type: 'order',
      items: [
        { chunks: ['Ich', 'möchte', 'einen Kaffee', 'mit Milch.'],
          why: 'Verb auf Platz 2: Ich möchte … Der Kaffee → einen Kaffee.' },
        { chunks: ['Bringen', 'Sie', 'mir', 'bitte', 'die Rechnung!'],
          why: 'Bitte mit „Sie“: Das Verb steht auf Platz 1.' },
        { chunks: ['Kann', 'ich', 'statt Pommes Reis', 'haben?'],
          why: 'Ja/Nein-Frage: Verb auf Platz 1, „haben“ steht am Ende.' },
        { chunks: ['Was', 'kostet', 'ein Stück', 'Käsekuchen?'],
          why: 'W-Frage: Was + Verb auf Platz 2.' },
        { chunks: ['Schmeckt', 'Ihnen', 'die Suppe?'],
          why: 'Ja/Nein-Frage: Das Verb steht auf Platz 1.' },
        { chunks: ['Wir', 'bezahlen', 'heute', 'getrennt.'],
          why: 'Verb auf Platz 2: Wir bezahlen …' }
      ]
    },
    {
      id: 'meine-bestellung', icon: '📝', title: 'Meine Bestellung im Café', type: 'steckbrief',
      items: [
        {
          fields: [
            { key: 'getraenk', label: 'Getränk mit einen / ein / eine (der → einen · das → ein · die → eine)', placeholder: 'einen Tee' },
            { key: 'extra', label: 'Wie? (mit Milch, ohne Zucker, still …)', placeholder: 'mit Milch' },
            { key: 'essen', label: 'Essen mit einen / ein / eine', placeholder: 'eine Brezel' },
            { key: 'zahlen', label: 'Zahlen: zusammen oder getrennt?', placeholder: 'getrennt' },
            { key: 'wie', label: 'Bar oder mit Karte?', placeholder: 'mit Karte' }
          ],
          template: 'Kellner: Guten Tag! Was möchten Sie trinken?\nIch: Ich möchte {getraenk} {extra}, bitte.\nKellner: Und was möchten Sie essen?\nIch: Ich nehme {essen}.\nKellner: Gern!\n…\nIch: Zahlen, bitte!\nKellner: Zusammen oder getrennt?\nIch: Wir zahlen {zahlen}. Ich zahle {wie}.\nKellner: Vielen Dank! Einen schönen Tag noch!\nIch: Danke, gleichfalls!'
        }
      ]
    }
  ]
};
