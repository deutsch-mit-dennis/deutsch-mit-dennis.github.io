// Exercises for lesson 9 (2026-12-17). Format: see ../SCHEMA.md
// All names in the examples are invented.
window.KT_UEBEN = {
  date: '2026-12-17',
  title: 'Übungen: Meine Familie – beim Arzt, zum Friseur, war und hatte',
  sets: [
    {
      id: 'familie-raetsel', icon: '🧩', title: 'Familien-Rätsel: Wer ist das?', type: 'match',
      items: [
        { pairs: [
          ['Vater und Mutter zusammen', 'die Eltern'],
          ['Oma und Opa zusammen', 'die Großeltern'],
          ['der Bruder von meiner Mutter', 'mein Onkel'],
          ['die Schwester von meinem Vater', 'meine Tante'],
          ['der Sohn von meinem Onkel', 'mein Cousin'],
          ['die Tochter von meiner Tante', 'meine Cousine'],
          ['mein Bruder und meine Schwester', 'meine Geschwister'],
          ['ein ganz kleines Kind', 'ein Baby']
        ] }
      ]
    },
    {
      id: 'familie-artikel', icon: '🏷️', title: 'Artikel-Check: der, das, die (Singular) oder die (Plural)?', type: 'choice',
      items: [
        { q: '___ Onkel', options: ['der', 'das', 'die (Singular)', 'die (Plural)'], answer: 0,
          why: 'der Onkel – ein Mann: der.' },
        { q: '___ Baby', options: ['der', 'das', 'die (Singular)', 'die (Plural)'], answer: 1,
          why: 'das Baby – wie das Kind.' },
        { q: '___ Ehefrau', options: ['der', 'das', 'die (Singular)', 'die (Plural)'], answer: 2,
          why: 'die Ehefrau – eine Frau: die.' },
        { q: '___ Eltern', options: ['der', 'das', 'die (Singular)', 'die (Plural)'], answer: 3,
          why: 'Eltern gibt es nur im Plural: die Eltern (Vater + Mutter).' },
        { q: '___ Tante', options: ['der', 'das', 'die (Singular)', 'die (Plural)'], answer: 2,
          why: 'die Tante – eine Frau: die.' },
        { q: '___ Geschwister', options: ['der', 'das', 'die (Singular)', 'die (Plural)'], answer: 3,
          why: 'Geschwister = Bruder + Schwester – immer Plural: die Geschwister.' },
        { q: '___ Großeltern', options: ['der', 'das', 'die (Singular)', 'die (Plural)'], answer: 3,
          why: 'Großeltern = Oma + Opa – nur Plural: die Großeltern.' }
      ]
    },
    {
      id: 'plural-familie', icon: '✌️', title: 'Familie im Plural: Mütter, Onkel, Cousinen', type: 'choice',
      items: [
        { q: 'die Mutter – zwei …', options: ['Muttern', 'Mütter', 'Mutters'], answer: 1,
          why: 'Plural: die Mütter (u wird ü).' },
        { q: 'der Ehemann – zwei …', options: ['Ehemanns', 'Ehemanne', 'Ehemänner'], answer: 2,
          why: 'der Mann – die Männer, also: die Ehemänner (a wird ä, + -er).' },
        { q: 'die Ehefrau – zwei …', options: ['Ehefrauen', 'Ehefräuen', 'Ehefraue'], answer: 0,
          why: 'die Frau – die Frauen, also: die Ehefrauen (+ -en).' },
        { q: 'das Baby – zwei …', options: ['Babyen', 'Babys', 'Babies'], answer: 1,
          why: 'Wörter aus dem Englischen: Plural mit -s → die Babys.' },
        { q: 'der Cousin – zwei …', options: ['Cousinen', 'Cousine', 'Cousins'], answer: 2,
          why: 'der Cousin – die Cousins (+ -s). Cousinen sind Frauen.' },
        { q: 'die Cousine – zwei …', options: ['Cousinen', 'Cousins', 'Cousines'], answer: 0,
          why: 'die Cousine – die Cousinen (+ -n).' },
        { q: 'der Onkel – zwei …', options: ['Onkeln', 'Onkel', 'Önkel'], answer: 1,
          why: 'Wörter auf -el bleiben oft gleich: der Onkel – die Onkel.' },
        { q: 'die Tante – zwei …', options: ['Tänte', 'Tantes', 'Tanten'], answer: 2,
          why: 'Wörter auf -e: + -n → die Tanten.' }
      ]
    },
    {
      id: 'ich-habe-einen', icon: '🤲', title: 'Ich habe …: einen, eine, ein oder keine? (Wiederholung von Tag 4)', type: 'gap',
      items: [
        { text: 'Ich habe ___ Onkel in Berlin.', options: ['einen', 'eine', 'ein'], answer: 0,
          why: 'der Onkel → Ich habe einen Onkel (Akkusativ: der → einen).' },
        { text: 'Ich habe ___ Tante in Köln.', options: ['ein', 'eine', 'einen'], answer: 1,
          why: 'die Tante → eine Tante (die bleibt eine).' },
        { text: 'Hast du Geschwister? – Nein, ich habe ___ Geschwister.', options: ['keine', 'kein', 'keinen'], answer: 0,
          why: 'Geschwister = Plural → keine Geschwister.' },
        { text: 'Nina hat ___ Baby. Es ist drei Monate alt.', options: ['eine', 'einen', 'ein'], answer: 2,
          why: 'das Baby → ein Baby (das bleibt ein).' },
        { text: 'Olena ist ledig und hat ___ Kinder.', options: ['keinen', 'keine', 'kein'], answer: 1,
          why: 'Kinder = Plural → keine Kinder.' },
        { text: 'Ali hat ___ Cousin und zwei Cousinen.', options: ['einen', 'ein', 'eine'], answer: 0,
          why: 'der Cousin → einen Cousin.' }
      ]
    },
    {
      id: 'familie-eltern-stand', icon: '💍', title: 'Familie, Eltern, Familienstand', type: 'gap',
      items: [
        { text: 'Meine Eltern ___ in der Heimat.', options: ['wohnt', 'wohnen', 'wohnst'], answer: 1,
          why: 'die Eltern = Plural (sie) → wohnen.' },
        { text: 'Meine Familie ___ in Deutschland.', options: ['wohnt', 'wohnen', 'wohnst'], answer: 0,
          why: 'die Familie = Singular (sie) → wohnt. Eine Familie, viele Personen – aber das Wort ist Singular!' },
        { text: 'Meine Familie ist klein. Meine Kinder ___ in die Schule.', options: ['geht', 'gehst', 'gehen'], answer: 2,
          why: 'die Kinder = Plural → gehen.' },
        { text: 'Meine Geschwister ___ auch in Deutschland.', options: ['leben', 'lebt', 'lebst'], answer: 0,
          why: 'die Geschwister = Plural → leben.' },
        { text: 'In meiner ___ essen die Menschen zum Frühstück Eier, Brot und Käse.', options: ['Heimatland', 'Heimat', 'Länder'], answer: 1,
          why: 'die Heimat → in meiner Heimat. Aber: das Heimatland → in meinem Heimatland.' },
        { text: 'Mein Cousin hat keine Frau. Er war nie verheiratet. Er ist ___.', options: ['geschieden', 'verwitwet', 'ledig'], answer: 2,
          why: 'nie verheiratet = ledig.' },
        { text: 'Herr Simon und seine Frau sind nicht mehr zusammen. Er ist ___.', options: ['geschieden', 'ledig', 'verwitwet'], answer: 0,
          why: 'Mann und Frau sind nicht mehr zusammen = geschieden.' },
        { text: 'Der Mann von Frau Otto lebt nicht mehr. Sie ist ___.', options: ['ledig', 'verwitwet', 'geschieden'], answer: 1,
          why: 'Der Ehemann oder die Ehefrau lebt nicht mehr = verwitwet.' },
        { text: 'Lukas und Sara sind verheiratet. Sie sind ___.', options: ['Geschwister', 'Cousins', 'Ehepartner'], answer: 2,
          why: 'verheiratet: Ehemann + Ehefrau = die Ehepartner.' },
        { text: 'Lukas ist der ___ von Sara.', options: ['Ehemann', 'Ehefrau', 'Bruder'], answer: 0,
          why: 'Lukas und Sara sind verheiratet. Lukas ist ein Mann → der Ehemann.' }
      ]
    },
    {
      id: 'sein-ihr-familie', icon: '👨‍👩‍👧', title: 'sein / seine oder ihr / ihre? (Wiederholung von Tag 2)', type: 'gap',
      items: [
        { text: 'Das ist Lukas. ___ Beruf ist Koch.', options: ['Sein', 'Seine', 'Ihr'], answer: 0,
          why: 'Lukas = er → sein. der Beruf → sein (ohne -e).' },
        { text: 'Das ist Timo. ___ Tochter ist zwei Jahre alt.', options: ['Ihre', 'Seine', 'Sein'], answer: 1,
          why: 'Timo = er → sein. die Tochter → seine (die → -e).' },
        { text: 'Das ist Sara. ___ Mann heißt Lukas.', options: ['Ihre', 'Sein', 'Ihr'], answer: 2,
          why: 'Sara = sie → ihr. der Mann → ihr (ohne -e).' },
        { text: 'Das ist Sara. ___ Söhne sind vier und acht Jahre alt.', options: ['Ihre', 'Ihr', 'Seine'], answer: 0,
          why: 'Sara = sie → ihr. die Söhne (Plural) → ihre (+ -e).' },
        { text: 'Ali kommt aus Syrien. ___ Lieblingsfarbe ist Blau.', options: ['Sein', 'Seine', 'Ihre'], answer: 1,
          why: 'Ali = er → sein. die Lieblingsfarbe → seine.' },
        { text: 'Olena wohnt in Bonn. ___ Eltern wohnen in der Ukraine.', options: ['Seine', 'Ihr', 'Ihre'], answer: 2,
          why: 'Olena = sie → ihr. die Eltern (Plural) → ihre.' },
        { text: 'Das ist Herr Adam. ___ Brille liegt auf dem Tisch.', options: ['Seine', 'Ihre', 'Sein'], answer: 0,
          why: 'Herr Adam = er → sein. die Brille → seine.' },
        { text: 'Das ist Frau Martin. ___ Handy ist neu.', options: ['Ihre', 'Ihr', 'Sein'], answer: 1,
          why: 'Frau Martin = sie → ihr. das Handy → ihr (ohne -e).' }
      ]
    },
    {
      id: 'unser-unsere', icon: '🏠', title: 'Neu: unser / unsere (wir) – und mein, dein', type: 'gap',
      items: [
        { text: 'Wir haben ein Kind. ___ Kind ist sechs Jahre alt.', options: ['Unsere', 'Unser', 'Mein'], answer: 1,
          why: 'wir → unser. das Kind → unser (ohne -e).' },
        { text: 'Wir haben zwei Kinder. ___ Kinder sind sechs und sieben Jahre alt.', options: ['Unsere', 'Unser', 'Seine'], answer: 0,
          why: 'wir → unser. Plural → unsere (+ -e).' },
        { text: 'Olena: Am Freitag ist ___ Kursfest! (wir)', options: ['unsere', 'unser', 'dein'], answer: 1,
          why: 'wir → unser. das Fest → unser Kursfest.' },
        { text: 'Olena: ___ Lehrerin bringt Kuchen mit. (wir)', options: ['Unser', 'Deine', 'Unsere'], answer: 2,
          why: 'wir → unser. die Lehrerin → unsere.' },
        { text: 'Sara: Ja, das ist ___ Wohnung. Mein Mann wohnt auch hier. (wir)', options: ['unsere', 'unser', 'dein'], answer: 0,
          why: 'wir → unser. die Wohnung → unsere.' },
        { text: 'Nina: Hier liegt ein Heft. Ist das ___ Heft, Ali?', options: ['deine', 'dein', 'unsere'], answer: 1,
          why: 'Ali = du → dein. das Heft → dein (ohne -e).' },
        { text: 'Timo: Olena, ___ Rucksack ist dort hinten!', options: ['Deine', 'Unsere', 'Dein'], answer: 2,
          why: 'Olena = du → dein. der Rucksack → dein (ohne -e).' }
      ]
    },
    {
      id: 'timos-familie', icon: '📖', title: 'Lesetext: Die Familie von Lukas – Was fehlt?', type: 'gap',
      items: [
        { text: 'Hallo! Ich heiße Lukas und komme ___ Deutschland.', options: ['in', 'aus', 'alt'], answer: 1,
          why: 'Woher? → aus: Ich komme aus Deutschland.' },
        { text: 'Ich bin ___.', options: ['verheiratet', 'Ehefrau', 'Kinder'], answer: 0,
          why: 'Ich bin … + Familienstand: Ich bin verheiratet.' },
        { text: 'Ich lebe mit meiner Familie ___ Berlin.', options: ['aus', 'alt', 'in'], answer: 2,
          why: 'Wo? → in: Ich lebe in Berlin.' },
        { text: 'Meine ___ heißt Sara.', options: ['Kinder', 'Ehefrau', 'Söhne'], answer: 1,
          why: 'Meine … heißt: eine Person (Singular) → meine Ehefrau.' },
        { text: 'Wir haben zwei ___.', options: ['Kinder', 'verheiratet', 'Ehefrau'], answer: 0,
          why: 'das Kind – die Kinder: Wir haben zwei Kinder.' },
        { text: 'Sie sind beide Jungen: zwei ___.', options: ['Ehefrau', 'alt', 'Söhne'], answer: 2,
          why: 'der Sohn – die Söhne.' },
        { text: 'Sie sind vier und acht Jahre ___.', options: ['alt', 'aus', 'in'], answer: 0,
          why: 'Das Alter: … Jahre alt.' }
      ]
    },
    {
      id: 'mit-vor-dativ', icon: '⏳', title: 'mit und vor + Dativ: Plural mit -n', type: 'gap',
      items: [
        { text: 'Am Wochenende spiele ich mit meinen ___.', options: ['Kinder', 'Kindern', 'Kinds'], answer: 1,
          why: 'mit + Dativ. Im Plural kommt -n dazu: die Kinder → mit Kindern.' },
        { text: 'Ich bin vor zwei ___ nach Deutschland gekommen.', options: ['Jahren', 'Jahre', 'Jahr'], answer: 0,
          why: 'vor + Dativ, Plural + -n: die Jahre → vor zwei Jahren.' },
        { text: 'Ich bin vor einem ___ nach Deutschland gekommen.', options: ['Monaten', 'Monate', 'Monat'], answer: 2,
          why: 'Singular: vor einem Monat – kein -n.' },
        { text: 'Ich spreche mit meinen ___ Deutsch.', options: ['Freunden', 'Freunde', 'Freund'], answer: 0,
          why: 'die Freunde → mit Freunden (+ -n).' },
        { text: 'Am Sonntag kochen wir mit unseren ___.', options: ['Elternen', 'Eltern', 'Elters'], answer: 1,
          why: 'Eltern hat schon ein -n am Ende. Dann kommt nichts dazu: mit den Eltern.' },
        { text: 'Vor drei ___ war ich beim Arzt.', options: ['Tage', 'Tag', 'Tagen'], answer: 2,
          why: 'die Tage → vor drei Tagen (+ -n). Wie bei seit: seit zwei Jahren, seit drei Tagen.' },
        { text: 'Lina spielt mit ihren ___.', options: ['Brüdern', 'Brüder', 'Bruders'], answer: 0,
          why: 'die Brüder → mit Brüdern (+ -n).' }
      ]
    },
    {
      id: 'wo-wohin-gebaeude', icon: '🏫', title: 'Wo? oder Wohin? – in der / im oder in die / ins / in den', type: 'gap',
      items: [
        { text: '___ gehst du? – Ins Kino.', options: ['Wo', 'Wohin', 'Woher'], answer: 1,
          why: 'gehen = Bewegung → Wohin?' },
        { text: '___ bist du? – Im Park.', options: ['Wo', 'Woher', 'Wohin'], answer: 0,
          why: 'sein = keine Bewegung → Wo?' },
        { text: '___ kommen Sie? – Aus Albanien.', options: ['Wohin', 'Wo', 'Woher'], answer: 2,
          why: 'aus … → Woher?' },
        { text: 'Herr Adam geht zuerst ___ Schule. Sein Sohn hat dort ein Fest.', options: ['in der', 'in die', 'ins'], answer: 1,
          why: 'Wohin? + die Schule → in die Schule.' },
        { text: 'Timo ist noch ___ Schule.', options: ['in der', 'in die', 'im'], answer: 0,
          why: 'Wo? + die Schule → in der Schule.' },
        { text: 'Am Nachmittag ist Herr Adam mit seiner Frau ___ Museum.', options: ['ins', 'in den', 'im'], answer: 2,
          why: 'Wo? + das Museum → im (= in dem) Museum.' },
        { text: 'Frau Martin fährt heute Abend ___ Kino.', options: ['ins', 'im', 'in die'], answer: 0,
          why: 'Wohin? + das Kino → ins (= in das) Kino.' },
        { text: 'Lukas geht jetzt ___ Supermarkt.', options: ['im', 'in den', 'ins'], answer: 1,
          why: 'Wohin? + der Supermarkt → in den Supermarkt.' },
        { text: 'Olena ist ___ Park und geht spazieren.', options: ['in den', 'ins', 'im'], answer: 2,
          why: 'Wo? + der Park → im (= in dem) Park.' }
      ]
    },
    {
      id: 'beim-zum-bei-zu', icon: '💈', title: 'beim / zum (Beruf) oder bei / zu (Name, Firma)?', type: 'gap',
      items: [
        { text: 'Ich bin ___ Arzt.', options: ['zum', 'beim', 'bei'], answer: 1,
          why: 'Wo? + Beruf → beim (= bei dem) Arzt.' },
        { text: 'Ich gehe ___ Arzt.', options: ['zum', 'beim', 'zu'], answer: 0,
          why: 'Wohin? + Beruf → zum (= zu dem) Arzt.' },
        { text: 'Nina fährt am Nachmittag ___ Friseur.', options: ['beim', 'zu', 'zum'], answer: 2,
          why: 'fahren = Wohin? + Beruf → zum Friseur.' },
        { text: 'Ali ist noch ___ Friseur.', options: ['beim', 'zum', 'bei'], answer: 0,
          why: 'sein = Wo? + Beruf → beim Friseur.' },
        { text: 'Ali kauft Brötchen ___ Bäcker.', options: ['zum', 'beim', 'zu'], answer: 1,
          why: 'Wo kaufst du? + Beruf → beim Bäcker.' },
        { text: 'Frau Otto fährt zuerst ___ Bäcker.', options: ['zum', 'bei', 'beim'], answer: 0,
          why: 'Wohin? + Beruf → zum Bäcker.' },
        { text: 'Sara kauft heute ___ Aldi ein.', options: ['zu', 'bei', 'nach'], answer: 1,
          why: 'Wo? + Firma → bei Aldi.' },
        { text: 'Timo fährt jetzt ___ Ali. Sie lernen zusammen Deutsch.', options: ['bei', 'zu', 'nach'], answer: 1,
          why: 'Wohin? + Name → zu Ali.' },
        { text: 'Ist Olena auch ___ Ali?', options: ['zu', 'nach', 'bei'], answer: 2,
          why: 'Wo? + Name → bei Ali.' },
        { text: 'Olena geht heute ___ Lidl und kauft Getränke.', options: ['zu', 'bei', 'nach'], answer: 0,
          why: 'Wohin? + Firma → zu Lidl.' },
        { text: 'Am Sonntag sind wir ___ Sara.', options: ['bei', 'zu', 'nach'], answer: 0,
          why: 'Wo? + Name → bei Sara.' },
        { text: 'Am Vormittag gehe ich ___ Lina.', options: ['bei', 'nach', 'zu'], answer: 2,
          why: 'Wohin? + Name → zu Lina.' }
      ]
    },
    {
      id: 'koennen-muessen', icon: '💪', title: 'können und müssen: alle Formen', type: 'gap',
      items: [
        { text: 'Ich ___ den Elternabend organisieren.', options: ['musst', 'muss', 'müssen'], answer: 1,
          why: 'ich muss – ohne Endung! (wie: er muss)' },
        { text: '___ du heute das Kind vom Kindergarten abholen?', options: ['Kannst', 'Kann', 'Könnt'], answer: 0,
          why: 'du kannst. Das zweite Verb (abholen) steht am Ende.' },
        { text: 'Ihr ___ morgen um acht Uhr hier sein.', options: ['müssen', 'musst', 'müsst'], answer: 2,
          why: 'ihr müsst (mit ü). du musst (ohne ü).' },
        { text: '___ ihr am Freitag Getränke mitbringen?', options: ['Können', 'Könnt', 'Kannst'], answer: 1,
          why: 'ihr könnt.' },
        { text: 'Timo ___ heute nicht kommen. Er ist krank.', options: ['kann', 'kannst', 'können'], answer: 0,
          why: 'er kann – ohne Endung (wie: ich kann).' },
        { text: 'Frau Otto, ___ Sie morgen zum Arzt gehen?', options: ['müsst', 'muss', 'müssen'], answer: 2,
          why: 'Sie müssen (wie: wir müssen, sie müssen).' }
      ]
    },
    {
      id: 'war-hatte', icon: '⏪', title: 'Gestern: war oder hatte?', type: 'gap',
      items: [
        { text: 'Heute bin ich nicht müde. Gestern ___ ich müde.', options: ['hatte', 'war', 'bin'], answer: 1,
          why: 'müde sein → gestern: ich war müde.' },
        { text: 'Heute habe ich keine Kopfschmerzen. Gestern ___ ich Kopfschmerzen.', options: ['hatte', 'war', 'habe'], answer: 0,
          why: 'Kopfschmerzen haben → gestern: ich hatte Kopfschmerzen.' },
        { text: 'Gestern ___ meine Frau krank. Heute ist sie gesund.', options: ['hatte', 'ist', 'war'], answer: 2,
          why: 'krank sein → gestern: sie war krank.' },
        { text: 'Letzte Woche ___ ich einen Termin beim Arzt.', options: ['war', 'hatte', 'habe'], answer: 1,
          why: 'einen Termin haben → letzte Woche: ich hatte einen Termin.' },
        { text: 'Ali, wo ___ du gestern?', options: ['warst', 'war', 'hattest'], answer: 0,
          why: 'Wo? → sein. du bist → du warst.' },
        { text: '___ du Spaß im Kurs?', options: ['Warst', 'Hattest', 'Hatte'], answer: 1,
          why: 'Spaß haben. du hast → du hattest.' },
        { text: 'Wir ___ eine neue Lehrerin.', options: ['waren', 'hattet', 'hatten'], answer: 2,
          why: 'eine Lehrerin haben. wir haben → wir hatten.' },
        { text: 'Wie ___ der Elternabend gestern?', options: ['war', 'hatte', 'waren'], answer: 0,
          why: 'Wie ist …? → Wie war …? der Elternabend = er → war.' },
        { text: 'Timo und Lina, wo ___ ihr am Sonntag?', options: ['waren', 'wart', 'hattet'], answer: 1,
          why: 'Wo? → sein. ihr seid → ihr wart.' },
        { text: '___ ihr ein Familientreffen?', options: ['Hattet', 'Wart', 'Hatten'], answer: 0,
          why: 'ein Treffen haben. ihr habt → ihr hattet.' },
        { text: 'Frau Otto, ___ Sie gestern lange im Büro?', options: ['hatten', 'wart', 'waren'], answer: 2,
          why: 'Wo? (im Büro) → sein. Sie sind → Sie waren.' },
        { text: 'Die Gäste ___ viel Spaß.', options: ['hatten', 'waren', 'hattet'], answer: 0,
          why: 'Spaß haben. sie (Plural) haben → sie hatten.' }
      ]
    },
    {
      id: 'satzbau-familie-gestern', icon: '🧱', title: 'Satzbau: Familie, Termine, gestern', type: 'order',
      items: [
        { chunks: ['Wie verbringen', 'Sie Ihre Freizeit', 'mit Ihren Kindern?'],
          why: 'W-Frage: Fragewort + Verb, dann Sie.' },
        { chunks: ['In meiner Heimat', 'essen', 'die Menschen', 'zum Frühstück Brot und Käse.'],
          why: 'Der Ort steht auf Platz 1, das Verb auf Platz 2, dann die Menschen.' },
        { chunks: ['Ich', 'gehe', 'heute', 'zum Friseur.'],
          why: 'Das Verb steht auf Platz 2. Wohin? → zum Friseur.' },
        { chunks: ['Ich', 'muss', 'den Elternabend', 'organisieren.'],
          why: 'muss auf Platz 2, organisieren (Infinitiv) am Ende.' },
        { chunks: ['Kannst', 'du', 'das Kind', 'abholen?'],
          why: 'Ja/Nein-Frage: kannst auf Platz 1, abholen am Ende.' },
        { chunks: ['Gestern', 'hatte', 'ich', 'viel Arbeit.'],
          why: 'Gestern auf Platz 1, das Verb (hatte) auf Platz 2, dann ich.' },
        { chunks: ['Letzte Woche', 'war', 'ich', 'krank.'],
          why: 'Letzte Woche auf Platz 1, das Verb (war) auf Platz 2, dann ich.' },
        { chunks: ['Am Sonntag', 'waren', 'wir', 'bei meinen Eltern.'],
          why: 'Am Sonntag auf Platz 1, waren auf Platz 2, dann wir.' }
      ]
    },
    {
      id: 'lesen-hoeren-familie', icon: '💬', title: 'Lesen und Hören: Die Familie von Lukas und die Dialoge', type: 'choice',
      items: [
        { q: 'Lukas: „Ich bin verheiratet und lebe mit meiner Familie in Berlin.“<br>Lukas ist ledig.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Lukas ist verheiratet, nicht ledig.' },
        { q: 'Lukas: „Meine Ehefrau heißt Sara.“<br>Die Frau von Lukas heißt Sara.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Ehefrau = Frau. Sie heißt Sara.' },
        { q: 'Lukas: „Wir haben zwei Kinder: zwei Söhne.“<br>Lukas und Sara haben zwei Töchter.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Sie haben zwei Söhne, keine Töchter.' },
        { q: 'Lukas: „Sie sind vier und acht Jahre alt.“<br>Die Kinder sind 4 und 8 Jahre alt.', options: ['richtig', 'falsch'], answer: 0,
          why: 'vier = 4, acht = 8.' },
        { q: 'Lukas: „Ich habe auch drei Schwestern. Sie wohnen in Bonn.“<br>Die Schwestern von Lukas wohnen in Berlin.', options: ['richtig', 'falsch'], answer: 1,
          why: 'Lukas wohnt in Berlin. Seine Schwestern wohnen in Bonn.' },
        { q: 'Olena: „Meine Schwester hat ein Baby. Ich bin ledig und habe keine Kinder. Aber ich bin jetzt Tante!“<br>Warum ist Olena Tante?', options: ['Olena hat ein Baby.', 'Ihre Schwester hat ein Baby.', 'Olena ist verheiratet.'], answer: 1,
          why: 'Das Kind von meiner Schwester → ich bin Tante.' },
        { q: 'Lukas: „Das sind meine Großeltern. Sie wohnen in Berlin. Ich besuche sie oft am Sonntag.“<br>Wann besucht Lukas seine Großeltern oft?', options: ['am Montag', 'am Abend', 'am Sonntag'], answer: 2,
          why: '„Ich besuche sie oft am Sonntag.“' },
        { q: 'Ali: „Ich bin beim Bäcker und kaufe Brötchen.“ Nina: „Ich gehe zum Arzt.“<br>Wo ist Ali gerade?', options: ['beim Bäcker', 'beim Arzt', 'beim Friseur'], answer: 0,
          why: 'Ali ist beim Bäcker. Nina geht zum Arzt.' },
        { q: 'Sara: „Ich kaufe bei Aldi ein.“ Timo: „Ich fahre jetzt zu Ali. Wir lernen zusammen Deutsch.“<br>Was macht Timo?', options: ['Er kauft bei Aldi ein.', 'Er kauft Getränke.', 'Er lernt mit Ali Deutsch.'], answer: 2,
          why: 'Timo fährt zu Ali. Sie lernen zusammen Deutsch.' },
        { q: 'Ali: „Ich war gestern nicht im Kurs. Ich hatte einen Termin beim Arzt.“<br>Warum war Ali nicht im Kurs?', options: ['Er hatte einen Termin beim Arzt.', 'Er war beim Friseur.', 'Er hatte keine Zeit für Sport.'], answer: 0,
          why: '„Ich hatte einen Termin beim Arzt.“' },
        { q: 'Frau Otto: „Gestern hatte ich vier Termine und viel Stress. Ich hatte nur zehn Minuten Pause.“<br>Wie war der Tag von Frau Otto gestern?', options: ['langweilig', 'anstrengend', 'ruhig'], answer: 1,
          why: 'Viele Termine, viel Stress, kaum Pause = anstrengend.' }
      ]
    },
    {
      id: 'meine-familie', icon: '📝', title: 'Meine Familie (DTZ Sprechen Teil 1)', type: 'steckbrief',
      items: [
        {
          fields: [
            { key: 'name', label: 'Ihr Vorname', placeholder: 'Ali' },
            { key: 'land', label: 'Woher kommen Sie? Ich komme aus … (mit der/dem, wenn nötig)', placeholder: 'Syrien' },
            { key: 'stand', label: 'Familienstand (ledig · verheiratet · geschieden · verwitwet)', placeholder: 'verheiratet' },
            { key: 'kinder', label: 'Kinder: Ich habe … (zwei Kinder, vier und acht Jahre alt · ein Kind, drei Jahre alt · keine Kinder)', placeholder: 'zwei Kinder, vier und acht Jahre alt' },
            { key: 'geschwister', label: 'Geschwister: Ich habe … (einen Bruder · eine Schwester · zwei Brüder · keine Geschwister)', placeholder: 'einen Bruder und eine Schwester' },
            { key: 'auch', label: 'Ich habe auch … (einen Onkel in Deutschland · zwei Cousinen · eine Oma)', placeholder: 'einen Onkel in Deutschland' },
            { key: 'wo', label: 'Wo lebt Ihre Familie? (in Syrien · in der Ukraine · im Iran · in Deutschland)', placeholder: 'in Deutschland' },
            { key: 'freizeit', label: 'Was machen Sie am Wochenende zusammen? Wir … (gehen spazieren · kochen zusammen · gehen auf den Spielplatz)', placeholder: 'gehen spazieren' }
          ],
          template: 'Ich heiße {name} und komme aus {land}.\nIch bin {stand}.\nIch habe {kinder}.\nIch habe {geschwister}.\nIch habe auch {auch}.\nMeine Familie lebt {wo}.\nAm Wochenende machen wir oft etwas zusammen: Wir {freizeit}.'
        }
      ]
    }
  ]
};
