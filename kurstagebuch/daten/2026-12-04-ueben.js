// Exercises for lesson 6 (2026-12-04). Format: see ../SCHEMA.md
// All names in the examples are invented.
window.KT_UEBEN = {
  date: '2026-12-04',
  title: "Übungen: Wie geht's? Kursfest, der-Wörter und Plural",
  sets: [
    {
      id: 'wie-gehts-heute', icon: '🙂', title: 'Wie geht’s? Müde, frei, Hunger, Durst', type: 'gap',
      items: [
        { text: 'Hallo! Wie geht es dir? – Danke, ___! Ich habe heute frei.', options: ['sehr gut', 'nicht so gut', 'müde'], answer: 0,
          why: 'Ich habe frei – das ist schön. Darum: Danke, sehr gut!' },
        { text: 'Ich habe heute ___. Ich muss nicht arbeiten.', options: ['müde', 'frei', 'Durst'], answer: 1,
          why: 'frei haben = nicht arbeiten müssen. Ich habe Zeit.' },
        { text: 'Ich bin sehr ___. Ich arbeite heute lange.', options: ['frei', 'Hunger', 'müde'], answer: 2,
          why: 'Viel Arbeit → ich bin müde. „müde“ steht mit sein: Ich bin müde.' },
        { text: 'Wie geht es dir? – ___. Nicht gut und nicht schlecht.', options: ['Sehr gut', 'Es geht', 'Super'], answer: 1,
          why: 'Es geht = so lala: nicht gut und nicht schlecht.' },
        { text: 'Sara geht es ___. Sie ist krank.', options: ['nicht so gut', 'super', 'sehr gut'], answer: 0,
          why: 'Sara ist krank. Darum geht es ihr nicht so gut.' },
        { text: 'Ich möchte etwas essen. Ich habe ___.', options: ['Durst', 'Hunger', 'frei'], answer: 1,
          why: 'Ich habe Hunger = ich möchte essen.' },
        { text: 'Ich habe ___. Ich möchte ein Glas Wasser.', options: ['Hunger', 'Durst', 'frei'], answer: 1,
          why: 'Wasser trinkt man. Ich habe Durst = ich möchte trinken.' },
        { text: 'Ich habe Hunger. = Ich bin ___.', options: ['hungrig', 'durstig', 'müde'], answer: 0,
          why: 'Hunger (Nomen) → haben: Ich habe Hunger. hungrig (Adjektiv) → sein: Ich bin hungrig.' },
        { text: 'Ich habe jetzt einen Termin. Bis ___!', options: ['später', 'gut', 'frei'], answer: 0,
          why: 'Bis später! = Wir sehen uns heute noch einmal.' }
      ]
    },
    {
      id: 'mir-ihm-ihr', icon: '👨‍👩‍👧', title: 'Wie geht es …? – mir, ihm oder ihr?', type: 'gap',
      items: [
        { text: 'Wie geht es dir, Olena? – ___ geht es heute super!', options: ['Mir', 'Ihm', 'Ihr'], answer: 0,
          why: 'Die Frage ist an mich (ich) → mir: Mir geht es super.' },
        { text: 'Wie geht es deinem Vater? – ___ geht es gut.', options: ['Ihr', 'Ihm', 'Mir'], answer: 1,
          why: 'der Vater = er → ihm: Ihm geht es gut.' },
        { text: 'Wie geht es deiner Mutter? – ___ geht es leider nicht so gut.', options: ['Ihm', 'Mir', 'Ihr'], answer: 2,
          why: 'die Mutter = sie → ihr: Ihr geht es nicht so gut.' },
        { text: 'Wie geht es deinem Sohn? – ___ geht es sehr gut.', options: ['Ihm', 'Ihr', 'Mir'], answer: 0,
          why: 'der Sohn = er → ihm.' },
        { text: 'Wie geht es deiner Schwester? – ___ geht es gut. Sie hat heute frei.', options: ['Mir', 'Ihr', 'Ihm'], answer: 1,
          why: 'die Schwester = sie → ihr.' },
        { text: 'Wie geht es Ali heute? – ___ geht es super. Er hat heute frei.', options: ['Ihr', 'Mir', 'Ihm'], answer: 2,
          why: 'Ali ist ein Mann = er → ihm.' },
        { text: 'Wie geht es ___ Frau? – Ihr geht es gut, danke.', options: ['deinem', 'deiner', 'dein'], answer: 1,
          why: 'die Frau → deiner Frau (wie deiner Mutter, deiner Tochter).' },
        { text: 'Wie geht es ___ Mann? – Ihm geht es gut, danke.', options: ['deiner', 'deine', 'deinem'], answer: 2,
          why: 'der Mann → deinem Mann (wie deinem Vater, deinem Sohn).' }
      ]
    },
    {
      id: 'arbeiten-haben-sein', icon: '✏️', title: 'arbeiten, haben oder sein: Welche Form?', type: 'gap',
      items: [
        { text: 'Danke, gut! Ich ___ heute frei. (haben)', options: ['habe', 'hast', 'haben'], answer: 0,
          why: 'ich habe – mit -e am Ende.' },
        { text: '___ du heute im Café? (arbeiten)', options: ['Arbeitst', 'Arbeitest', 'Arbeiten'], answer: 1,
          why: 'arbeit- endet auf -t. Darum kommt ein -e- dazu: du arbeitest.' },
        { text: 'Nein, heute ___ meine Kollegin Sara. (arbeiten)', options: ['arbeitet', 'arbeit', 'arbeiten'], answer: 0,
          why: 'meine Kollegin = sie → sie arbeitet (mit -e-).' },
        { text: 'Ich ___ sehr müde. (sein)', options: ['bist', 'bin', 'ist'], answer: 1,
          why: 'sein: ich bin, du bist, er/sie ist.' },
        { text: '___ ihr morgen zusammen? (arbeiten)', options: ['Arbeitet', 'Arbeitest', 'Arbeiten'], answer: 0,
          why: 'ihr arbeitet – auch hier mit -e- vor dem -t.' },
        { text: 'Wir ___ am Freitag ein Kursfest. (haben)', options: ['habt', 'hat', 'haben'], answer: 2,
          why: 'wir haben (wie sie/Sie haben).' },
        { text: 'Das Fest ___ super. (sein)', options: ['sind', 'ist', 'seid'], answer: 1,
          why: 'das Fest = es → es ist.' },
        { text: 'Lina, ___ du morgen frei? (haben)', options: ['hast', 'habt', 'hat'], answer: 0,
          why: 'du hast (ohne b!).' },
        { text: 'Ihr ___ heute sehr müde. (sein)', options: ['sind', 'seit', 'seid'], answer: 2,
          why: 'ihr seid – mit d. „seit“ mit t ist ein anderes Wort: Ich lerne seit drei Monaten Deutsch.' }
      ]
    },
    {
      id: 'tageszeiten', icon: '🕒', title: 'vormittags, nachmittags, abends', type: 'choice',
      items: [
        { q: 'Der Deutschkurs ist von 8 bis 12 Uhr. Der Kurs ist …', options: ['nachmittags', 'vormittags', 'abends'], answer: 1,
          why: '8 bis 12 Uhr ist der Vormittag. Der Kurs ist vormittags.' },
        { q: 'Es ist 15 Uhr. Das ist …', options: ['am Vormittag', 'am Abend', 'am Nachmittag'], answer: 2,
          why: '14 bis 18 Uhr ist der Nachmittag. 15 Uhr ist am Nachmittag (= nachmittags).' },
        { q: 'Es ist 20 Uhr. Das ist …', options: ['am Abend', 'am Vormittag', 'am Nachmittag'], answer: 0,
          why: '20 Uhr ist am Abend. Man sagt auch: abends.' },
        { q: '„Wann haben Sie Zeit für einen Termin?“ – „Am besten nachmittags. Vormittags arbeite ich.“ Wann hat die Person Zeit?', options: ['vormittags', 'nachmittags', 'nie'], answer: 1,
          why: 'Vormittags arbeitet die Person. Nachmittags hat sie Zeit.' },
        { q: 'Heute ist der Kindergarten nachmittags geschlossen. Wann ist er heute offen?', options: ['nur nachmittags', 'nur vormittags', 'den ganzen Tag'], answer: 1,
          why: 'Nachmittags ist er zu. Also ist er nur vormittags offen.' },
        { q: 'Welcher Satz ist richtig geschrieben?', options: ['Ich arbeite Vormittags.', 'Ich arbeite am vormittag.', 'Ich arbeite vormittags.'], answer: 2,
          why: 'vormittags (mit -s) schreibt man klein. Aber: am Vormittag (Nomen) schreibt man groß.' }
      ]
    },
    {
      id: 'der-gruppen', icon: '🔗', title: 'der-Wörter: Welche Gruppe ist das?', type: 'match',
      items: [
        { pairs: [
          ['der Mittwoch', 'ein Tag'],
          ['der März', 'ein Monat'],
          ['der Herbst', 'eine Jahreszeit'],
          ['der Westen', 'eine Himmelsrichtung'],
          ['der Opel', 'eine Automarke'],
          ['der Vater', 'eine männliche Person'],
          ['der Löwe', 'ein männliches Tier'],
          ['der Regen', 'ein Niederschlag']
        ] }
      ]
    },
    {
      id: 'der-regel', icon: '🔍', title: 'Wortschatz-Detektiv: Welche der-Regel passt?', type: 'choice',
      items: [
        { q: 'der Student – welche Regel passt?', options: ['Endung -ent', 'Endung -ist', 'ein Tag'], answer: 0,
          why: 'Stud-ent: Wörter auf -ent haben oft der (wie der Präsident).' },
        { q: 'der Ingenieur – welche Regel passt?', options: ['Endung -or', 'Endung -eur', 'eine Automarke'], answer: 1,
          why: 'Ingeni-eur: Wörter auf -eur haben oft der.' },
        { q: 'der Motor – welche Regel passt?', options: ['eine Jahreszeit', 'Endung -et', 'Endung -or'], answer: 2,
          why: 'Mot-or → der. Aber: Die Regeln sind Tipps. Es gibt Ausnahmen, z. B. das Labor.' },
        { q: 'der Lehrling – welche Regel passt?', options: ['Endung -ling', 'Endung -ismus', 'ein Berg'], answer: 0,
          why: 'Lehr-ling: Wörter auf -ling haben der.' },
        { q: 'der Kapitalismus – welche Regel passt?', options: ['Endung -ist', 'ein Niederschlag', 'Endung -ismus'], answer: 2,
          why: 'Kapital-ismus: Wörter auf -ismus haben der.' },
        { q: 'der Tourist (neues Wort!) – welche Regel passt?', options: ['Endung -ant', 'Endung -ist', 'ein Mineral'], answer: 1,
          why: 'Tour-ist: -ist wie der Pianist und der Polizist.' },
        { q: 'der Komet (neues Wort!) – welche Regel passt?', options: ['Endung -et', 'Endung -eur', 'eine Himmelsrichtung'], answer: 0,
          why: 'Kom-et: -et wie der Planet.' },
        { q: 'der September – welche Regel passt?', options: ['eine Jahreszeit', 'ein Monat', 'ein Tag'], answer: 1,
          why: 'September ist ein Monat. Alle Monate haben der.' },
        { q: 'der Monsun (ein starker Wind in Asien) – welche Regel passt?', options: ['ein Mineral', 'eine Luftbewegung', 'ein Berg'], answer: 1,
          why: 'Wind = Luftbewegung. Auch der Wind und der Sturm haben der.' },
        { q: 'der Direktor (neues Wort!) – welche Regel passt?', options: ['Endung -ent', 'Endung -ling', 'Endung -or'], answer: 2,
          why: 'Direkt-or: -or wie der Motor.' }
      ]
    },
    {
      id: 'nicht-der', icon: '⚠️', title: 'Achtung, Falle! Welches Wort ist NICHT der?', type: 'choice',
      items: [
        { q: 'Welches Wort hat NICHT den Artikel der?', options: ['Montag', 'Juli', 'Woche', 'Sommer'], answer: 2,
          why: 'die Woche. Montag (Tag), Juli (Monat) und Sommer (Jahreszeit) haben der.' },
        { q: 'Welches Wort hat NICHT den Artikel der?', options: ['Auto', 'Student', 'Motor', 'Ingenieur'], answer: 0,
          why: 'das Auto! Nur Automarken haben der: der Mercedes, der Opel.' },
        { q: 'Welches Wort hat NICHT den Artikel der?', options: ['Regen', 'Schnee', 'Nebel', 'Sonne'], answer: 3,
          why: 'die Sonne. Regen, Schnee und Nebel sind in der Gruppe Niederschlag → der.' },
        { q: 'Welches Wort hat NICHT den Artikel der?', options: ['Kater', 'Katze', 'Löwe', 'Tiger'], answer: 1,
          why: 'die Katze. Der Kater ist das männliche Tier.' },
        { q: 'Welches Wort hat NICHT den Artikel der?', options: ['Besuch', 'Unterricht', 'Anruf', 'Pause'], answer: 3,
          why: 'die Pause. Besuch, Unterricht und Anruf kommen von Verben ohne -en → der.' },
        { q: 'Welches Wort hat NICHT den Artikel der?', options: ['Süden', 'Stadt', 'Norden', 'Osten'], answer: 1,
          why: 'die Stadt. Süden, Norden und Osten sind Himmelsrichtungen → der.' }
      ]
    },
    {
      id: 'der-die-das-saetze', icon: '🏷️', title: 'der, die oder das? Ergänze im Satz', type: 'gap',
      items: [
        { text: '___ Woche hat sieben Tage.', options: ['Der', 'Die', 'Das'], answer: 1,
          why: 'die Woche. Aber: der Montag – ein Tag hat der.' },
        { text: '___ Sommer ist warm.', options: ['Der', 'Die', 'Das'], answer: 0,
          why: 'Sommer ist eine Jahreszeit → der.' },
        { text: '___ Mercedes ist teuer.', options: ['Der', 'Die', 'Das'], answer: 0,
          why: 'Mercedes ist eine Automarke → der.' },
        { text: '___ Auto ist neu.', options: ['Der', 'Die', 'Das'], answer: 2,
          why: 'das Auto – eine Ausnahme! Die der-Regel gilt nur für Automarken (der Mercedes).' },
        { text: '___ Unterricht im Kurs ist gut.', options: ['Der', 'Die', 'Das'], answer: 0,
          why: 'unterrichten ohne -en → der Unterricht.' },
        { text: '___ Praktikant arbeitet im Büro.', options: ['Der', 'Die', 'Das'], answer: 0,
          why: 'Praktik-ant: Endung -ant → der.' },
        { text: '___ Katze trinkt Milch.', options: ['Der', 'Die', 'Das'], answer: 1,
          why: 'die Katze ist weiblich. Das männliche Tier heißt der Kater.' },
        { text: '___ Handy ist kaputt.', options: ['Der', 'Die', 'Das'], answer: 2,
          why: 'das Handy – keine der-Regel passt.' }
      ]
    },
    {
      id: 'verb-nomen', icon: '🔠', title: 'Verb oder Nomen? Klein oder groß?', type: 'gap',
      items: [
        { text: 'Ich ___ gern Bücher. (lesen)', options: ['Lese', 'lese', 'Lesen'], answer: 1,
          why: 'Was mache ich? → Verb. Verben schreibt man klein: ich lese.' },
        { text: 'Das ___ gefällt mir. (lesen)', options: ['Lesen', 'lesen', 'lese'], answer: 0,
          why: 'Was gefällt mir? → Nomen. Groß und mit das: das Lesen.' },
        { text: 'Ich koche das ___ für meine Familie. (essen)', options: ['essen', 'Essen', 'esse'], answer: 1,
          why: 'Was koche ich? → das Essen (Nomen, groß).' },
        { text: 'besuchen → der ___', options: ['Besuchen', 'besuch', 'Besuch'], answer: 2,
          why: '-en weg und groß schreiben: der Besuch.' },
        { text: 'einkaufen → der ___', options: ['Einkauf', 'Einkaufen', 'einkauf'], answer: 0,
          why: '-en weg und groß schreiben: der Einkauf.' },
        { text: 'schlafen → der ___', options: ['Schlafe', 'Schlaf', 'schlaf'], answer: 1,
          why: '-en weg und groß schreiben: der Schlaf.' },
        { text: 'Der ___ im Deutschkurs beginnt um 9 Uhr.', options: ['Einkauf', 'Schlaf', 'Unterricht'], answer: 2,
          why: 'Im Deutschkurs gibt es Unterricht (von unterrichten).' },
        { text: 'Am Sonntag kommt der ___ von meiner Familie.', options: ['Besuch', 'Schlaf', 'Unterricht'], answer: 0,
          why: 'Meine Familie besucht mich → der Besuch.' },
        { text: 'Der ___ im Supermarkt kostet 35 Euro.', options: ['Anruf', 'Einkauf', 'Besuch'], answer: 1,
          why: 'Im Supermarkt kaufe ich ein → der Einkauf.' },
        { text: 'Der ___ am Telefon ist wichtig.', options: ['Schlaf', 'Einkauf', 'Anruf'], answer: 2,
          why: 'Am Telefon ruft man an → der Anruf.' },
        { text: 'Ich bin müde. Ich habe nur vier Stunden geschlafen. Der ___ war zu kurz!', options: ['Schlaf', 'Einkauf', 'Unterricht'], answer: 0,
          why: 'schlafen → der Schlaf. Vier Stunden sind zu kurz.' }
      ]
    },
    {
      id: 'plural-gruppen', icon: '✌️', title: 'Plural: Die 5 Gruppen', type: 'choice',
      items: [
        { q: 'Im Plural ist der Artikel immer …', options: ['der', 'das', 'die'], answer: 2,
          why: 'Plural → immer die: die Brote, die Äpfel, die Eier.' },
        { q: 'das Brot → die …', options: ['Brots', 'Brote', 'Bröter'], answer: 1,
          why: 'Gruppe 2: + -e → die Brote.' },
        { q: 'der Stuhl → die …', options: ['Stuhle', 'Stühlen', 'Stühle'], answer: 2,
          why: 'Gruppe 2: Umlaut (u → ü) + -e → die Stühle.' },
        { q: 'die Banane → die …', options: ['Bananen', 'Bananes', 'Banane'], answer: 0,
          why: 'Gruppe 3: + -n → die Bananen.' },
        { q: 'die Person → die …', options: ['Persone', 'Personen', 'Persons'], answer: 1,
          why: 'Gruppe 3: + -en → die Personen.' },
        { q: 'das Ei → die …', options: ['Eie', 'Eis', 'Eier'], answer: 2,
          why: 'Gruppe 4: + -er → die Eier. (das Eis ist etwas anderes: Eiscreme!)' },
        { q: 'das Glas → die …', options: ['Glase', 'Gläser', 'Glasen'], answer: 1,
          why: 'Gruppe 4: Umlaut (a → ä) + -er → die Gläser.' },
        { q: 'die Minipizza → die …', options: ['Minipizzas', 'Minipizza', 'Minipizzer'], answer: 0,
          why: 'Gruppe 5: + -s → die Minipizzas (auch: die Minipizzen).' },
        { q: 'der Apfel → die …', options: ['Apfeln', 'Äpfels', 'Äpfel'], answer: 2,
          why: 'Gruppe 1: keine Endung, aber Umlaut (A → Ä) → die Äpfel.' },
        { q: 'das Würstchen → die …', options: ['Würstchens', 'Würstchen', 'Würstchenen'], answer: 1,
          why: 'Wörter auf -chen bleiben im Plural gleich: ein Würstchen → zwei Würstchen.' }
      ]
    },
    {
      id: 'plural-saetze', icon: '🍞', title: 'Sätze im Plural: sind, keine, meine', type: 'gap',
      items: [
        { text: 'Die Banane ist lecker. → Die Bananen ___ lecker.', options: ['ist', 'sind', 'seid'], answer: 1,
          why: 'die Bananen = Plural → sind.' },
        { text: 'Wir haben kein Glas. → Wir haben ___ Gläser.', options: ['kein', 'keine', 'keinen'], answer: 1,
          why: 'Im Plural immer keine: keine Gläser, keine Brote.' },
        { text: 'Ich möchte eine Minipizza. → Ich möchte ___ Minipizzas.', options: ['zwei', 'eine', 'ein'], answer: 0,
          why: 'Im Plural gibt es kein ein / eine. Man sagt eine Zahl: zwei Minipizzas.' },
        { text: 'Hier ___ ein Brot.', options: ['sind', 'ist', 'bist'], answer: 1,
          why: 'ein Brot = Singular → ist. Falsch: „Hier sind ist ein Brot.“' },
        { text: 'Hier sind ___ Brote.', options: ['ein', 'eine', 'zwei'], answer: 2,
          why: 'Plural ohne ein. Falsch: „Hier sind ein Brote.“ Richtig: „Hier sind Brote.“ oder „Hier sind zwei Brote.“' },
        { text: 'Wir haben einen Apfel. → Wir haben keine ___.', options: ['Apfel', 'Äpfel', 'Äpfeln'], answer: 1,
          why: 'keine + Plural: keine Äpfel.' },
        { text: 'Das sind ___ Tassen.', options: ['mein', 'meinen', 'meine'], answer: 2,
          why: 'Im Plural: meine / deine (mit -e): meine Tassen.' }
      ]
    },
    {
      id: 'lesen-kursfest', icon: '📖', title: 'Lesetext: Unser Kursfest am Freitag', type: 'choice',
      items: [
        { q: 'Was gibt es NICHT auf dem Fest?', options: ['Brezeln', 'Minipizzas', 'Bananen'], answer: 1,
          why: '„Sie haben keine Minipizzas und keine Tomaten.“' },
        { q: 'Was hat Ali dabei?', options: ['Äpfel und Bananen', 'Brezeln und Brötchen', 'Tomaten und Oliven'], answer: 0,
          why: '„Er hat drei Äpfel und vier Bananen dabei.“' },
        { q: 'Wie geht es Frau Martin heute?', options: ['nicht so gut', 'sehr gut', 'es geht'], answer: 1,
          why: '„Frau Martin geht es heute sehr gut.“' },
        { q: 'Das Kursfest ist am Samstag.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Falsch: „Heute ist Freitag. Am Nachmittag macht der Deutschkurs ein Fest.“' },
        { q: 'Im Kurs sind zehn Personen.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Richtig: „Es sind zehn Personen im Kurs.“' },
        { q: 'Ali arbeitet heute nicht.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Falsch: „Er arbeitet heute Morgen lange und ist sehr müde.“' },
        { q: 'Es gibt einen Apfelkuchen und einen Käsekuchen.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Richtig: „zwei Kuchen: einen Apfelkuchen und einen Käsekuchen“.' },
        { q: 'Sie haben viele Minipizzas und Tomaten.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Falsch: Sie haben keine Minipizzas und keine Tomaten.' },
        { q: 'Das Essen ist sehr lecker.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Richtig: „Das Essen ist sehr lecker und das Fest ist super!“' },
        { q: 'Wie viele Brezeln bringt Frau Martin mit?', options: ['acht', 'sechs', 'zehn'], answer: 1,
          why: '„Sie bringt sechs Brezeln, acht Brötchen und zwei Flaschen Apfelsaft mit.“' },
        { q: 'Wie viele Brötchen bringt Frau Martin mit?', options: ['acht', 'sechs', 'zwei'], answer: 0,
          why: 'Frau Martin bringt acht Brötchen mit.' },
        { q: 'Wie viele Bananen hat Ali dabei?', options: ['drei', 'vier', 'sechs'], answer: 1,
          why: 'Ali hat drei Äpfel und vier Bananen dabei.' },
        { q: 'Wie viele Gläser stehen auf dem Tisch?', options: ['zehn', 'sechs', 'acht'], answer: 2,
          why: '„Auf dem Tisch stehen schon zehn Tassen, zehn Teller und acht Gläser.“' }
      ]
    },
    {
      id: 'dialog-kursfest', icon: '🎉', title: 'Wir planen das Kursfest: Was fehlt?', type: 'gap',
      items: [
        { text: 'Wir sind zehn Personen. Wir haben schon zehn ___ und zehn Tassen.', options: ['Teller', 'Tellers', 'Tellern'], answer: 0,
          why: 'der Teller – die Teller: Der Plural ist gleich.' },
        { text: 'Wir haben acht Gläser, aber nur sechs Stühle. Wir sind zehn Personen. Wir brauchen noch ___ Stühle!', options: ['zwei', 'vier', 'sechs'], answer: 1,
          why: '10 Personen – 6 Stühle = 4. Wir brauchen noch vier Stühle.' },
        { text: 'Wir haben Kaffee und Tee. Aber wir haben keine Milch und ___ Zucker!', options: ['keine', 'keinen', 'kein'], answer: 1,
          why: 'der Zucker → haben + keinen: keinen Zucker. (die Milch → keine Milch)' },
        { text: 'Wie viele ___ Wasser brauchen wir? – Vier Flaschen, bitte!', options: ['Flasche', 'Flaschen', 'Tasse'], answer: 1,
          why: 'wie viele + Plural: wie viele Flaschen.' },
        { text: 'Wir haben zehn Brezeln, aber wir haben leider keine ___.', options: ['Minipizza', 'Minipizzas', 'Minipizzaen'], answer: 1,
          why: 'keine + Plural: keine Minipizzas.' },
        { text: 'Oliven ___ wir schon. Aber wir haben keine Eier.', options: ['haben', 'hat', 'habt'], answer: 0,
          why: 'wir haben. „Oliven“ steht auf Platz 1, das Verb bleibt auf Platz 2.' },
        { text: 'Herr Adam hat eine Musikbox. Er bringt ___ morgen mit.', options: ['ihn', 'sie', 'es'], answer: 1,
          why: 'die Musikbox → sie: Er bringt sie mit.' },
        { text: 'Wir brauchen noch Kuchen! – Kein Problem, ich ___ einen Apfelkuchen! (backen)', options: ['backe', 'backst', 'backt'], answer: 0,
          why: 'ich backe – mit -e am Ende.' }
      ]
    },
    {
      id: 'satzbau-wie-gehts', icon: '🧩', title: 'Satzbau: Fragen und Antworten', type: 'order',
      items: [
        { chunks: ['Wie', 'geht', 'es', 'deiner Frau?'],
          why: 'W-Frage: W-Wort auf Platz 1, Verb auf Platz 2.' },
        { chunks: ['Arbeitest', 'du', 'morgen auch?'],
          why: 'Ja/Nein-Frage: Das Verb steht auf Platz 1.' },
        { chunks: ['Am Nachmittag', 'habe', 'ich', 'frei.'],
          why: '„Am Nachmittag“ steht auf Platz 1. Das Verb bleibt auf Platz 2, dann kommt „ich“.' },
        { chunks: ['Heute', 'arbeite', 'ich', 'alleine', 'im Büro.'],
          why: 'Zeit auf Platz 1, Verb auf Platz 2: Heute arbeite ich …' },
        { chunks: ['Hast', 'du', 'Durst?'],
          why: 'Ja/Nein-Frage: Das Verb steht auf Platz 1.' },
        { chunks: ['Wie viele Gläser', 'brauchen', 'wir?'],
          why: '„Wie viele Gläser“ ist eine Frage-Gruppe auf Platz 1. Das Verb steht auf Platz 2.' }
      ]
    },
    {
      id: 'wie-geht-es-dir', icon: '📝', title: 'Wie geht es dir heute?', type: 'steckbrief',
      items: [
        {
          fields: [
            { key: 'wie', label: 'Wie geht es dir? (super · gut · nicht so gut)', placeholder: 'gut' },
            { key: 'arbeit', label: 'Arbeitest du heute? (Ich arbeite heute. / Ich habe heute frei.)', placeholder: 'Ich habe heute frei.' },
            { key: 'zeit', label: 'Wann hast du Zeit? (vormittags · nachmittags · abends)', placeholder: 'nachmittags' },
            { key: 'essen', label: 'Was bringst du zum Kursfest mit? Zahl + Plural', placeholder: 'zehn Brezeln' },
            { key: 'trinken', label: 'Und zum Trinken? Zahl + Plural', placeholder: 'zwei Flaschen Apfelsaft' }
          ],
          template: 'Hallo! Wie geht es dir heute?\nMir geht es {wie}, danke.\n{arbeit}\nIch habe {zeit} Zeit.\nZum Kursfest bringe ich {essen} und {trinken} mit.\nDas Fest wird toll! Bis bald!'
        }
      ]
    }
  ]
};
