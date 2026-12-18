// Kurstagebuch – lesson 10 (protocol). Data contract: /kurstagebuch/SCHEMA.md
// Translation order (tr): uk, ar, fa, tr, ro, sq, mn, fr
// New core: adjective endings (Nominativ, Akkusativ, Dativ). Repeated topics (Farben day 9, Akkusativ day 4,
// mit/vor + Dativ day 9, Komposita day 5, Lieblingsessen day 8, Modalverben + war/hatte + DTZ day 9)
// only as a short "Wiederholung" line with link; this file adds only what is new.
// No arrows in ar/fa strings (right-to-left text). All names in examples are invented.
window.KT_DAY = {
  "date": "2026-12-18",
  "nr": 10,
  "weekday": "Freitag",
  "level": "A1",
  "title": "Ein großer Tisch, eine schwarze Jacke – Adjektive und Farben",
  "intro": "Heute ging es um Adjektive: Der Tisch ist weiß – das ist ein weißer Tisch. Wir haben die Endungen im Nominativ, Akkusativ und Dativ gelernt. Dazu: Kleidung und Farben, meine Lieblingsfarbe, Sachen im Kursraum, reisen und die Aussprache von ä, ö und ü.",
  "goals": [
    "Ich weiß: Nach sein hat das Adjektiv keine Endung, vor dem Nomen hat es eine Endung.",
    "Ich kann Adjektive im Nominativ, Akkusativ und Dativ mit der richtigen Endung benutzen.",
    "Ich erkenne im Satz das Subjekt (Nominativ) und das Objekt (Akkusativ).",
    "Ich weiß, welche Verben den Akkusativ und welche den Dativ brauchen.",
    "Ich kann sagen, was eine Person trägt: Kleidung und Farben.",
    "Ich kann über meine Lieblingsfarbe, mein Lieblingsbuch und meinen Lieblingsfilm sprechen.",
    "Ich kann sagen, wohin ich reise.",
    "Ich kann ä, ö und ü gut aussprechen."
  ],
  "sections": [
    {
      "id": "kursraum",
      "icon": "🖊️",
      "title": "Sachen im Kursraum",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung: der Kuli (<a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>), der Laptop, die Lampe, die Brille, die Maus, das Buch, das Heft (<a href=\"/kurstagebuch/2026-11-27/\">Tag 4</a>) und die Tasse (<a href=\"/kurstagebuch/2026-12-03/\">Tag 5</a>). Neu: diese drei Wörter."
        },
        {
          "type": "words",
          "items": [
            { "de": "der Radiergummi – die Radiergummis", "emoji": "🧽",
              "tr": ["гумка (для стирання)", "الممحاة", "پاک‌کن", "silgi", "radiera", "goma", "баллуур", "la gomme"] },
            { "de": "der Zettel – die Zettel", "emoji": "📝",
              "tr": ["папірець, записка", "ورقة صغيرة", "تکه کاغذ، یادداشت", "kâğıt parçası, not kâğıdı", "bilețelul, foaia de hârtie", "copa e letrës, pusulla", "цаасны хуудас, тэмдэглэл", "le bout de papier, la note"] },
            { "de": "der Block – die Blöcke (= der Notizblock)", "emoji": "🗒️",
              "tr": ["блокнот", "دفتر ملاحظات", "دفترچهٔ یادداشت", "bloknot", "blocnotesul", "blloku i shënimeve", "тэмдэглэлийн дэвтэр", "le bloc-notes"] }
          ]
        }
      ]
    },
    {
      "id": "ohne-mit-endung",
      "icon": "🎨",
      "title": "Der Tisch ist weiß – ein weißer Tisch",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-26/\">Tag 3</a>: sein + Adjektiv ohne Endung (Der Tisch ist groß.) und von <a href=\"/kurstagebuch/2026-12-03/\">Tag 5</a>: einen schönen Tag, ein schönes Wochenende. Neu: Wann hat das Adjektiv eine Endung?"
        },
        {
          "type": "rule",
          "title": "Ohne Endung oder mit Endung?",
          "text": "Nach <b>sein</b> hat das Adjektiv <b>keine Endung</b>: Der Tisch ist weiß.<br><b>Vor dem Nomen</b> hat das Adjektiv <b>immer eine Endung</b>: ein weiß<b>er</b> Tisch.",
          "tr": [
            "Після sein прикметник не має закінчення: Der Tisch ist weiß (Стіл білий). Перед іменником прикметник завжди має закінчення: ein weißer Tisch (білий стіл).",
            "بعد الفعل sein لا تأخذ الصفة نهاية، مثل: الطاولة بيضاء. قبل الاسم تأخذ الصفة دائمًا نهاية، مثل: طاولة بيضاء.",
            "بعد از فعل sein صفت پسوند ندارد، مثل: میز سفید است. قبل از اسم صفت همیشه پسوند دارد، مثل: یک میز سفید.",
            "sein’dan sonra sıfat ek almaz: Der Tisch ist weiß (Masa beyaz). İsimden önce sıfat her zaman ek alır: ein weißer Tisch (beyaz bir masa).",
            "După sein, adjectivul nu are terminație: Der Tisch ist weiß (Masa este albă). Înaintea substantivului, adjectivul are mereu o terminație: ein weißer Tisch (o masă albă).",
            "Pas sein mbiemri nuk ka mbaresë: Der Tisch ist weiß (Tavolina është e bardhë). Para emrit mbiemri ka gjithmonë mbaresë: ein weißer Tisch (një tavolinë e bardhë).",
            "sein-ий дараа тэмдэг нэр нөхцөлгүй: Der Tisch ist weiß (Ширээ цагаан). Нэр үгийн өмнө тэмдэг нэр үргэлж нөхцөлтэй: ein weißer Tisch (цагаан ширээ).",
            "Après sein, l’adjectif n’a pas de terminaison : Der Tisch ist weiß (La table est blanche). Devant le nom, l’adjectif a toujours une terminaison : ein weißer Tisch (une table blanche)."
          ],
          "table": {
            "head": ["ohne Endung (nach sein)", "mit Endung (vor dem Nomen)"],
            "rows": [
              ["Der Tisch ist weiß.", "Ich sehe einen weiß<b>en</b> Tisch."],
              ["Das Buch ist schwarz.", "Ich kaufe ein schwarz<b>es</b> Buch."],
              ["Die Brille ist schwarz.", "Der Mann trägt eine schwarz<b>e</b> Brille."],
              ["Die Flaschen sind blau.", "Auf dem Tisch stehen blau<b>e</b> Flaschen."]
            ]
          }
        }
      ]
    },
    {
      "id": "endungen",
      "icon": "📋",
      "title": "Adjektiv-Endungen: Nominativ, Akkusativ, Dativ",
      "blocks": [
        {
          "type": "rule",
          "title": "Die Endungen nach der und nach ein",
          "text": "<b>Nominativ:</b> Nach der, das, die (Singular) steht <b>-e</b>. Nach <b>ein</b> zeigt die Endung den Artikel: ein groß<b>er</b> Tisch (der), ein groß<b>es</b> Buch (das).<br><b>Akkusativ:</b> Nur <b>der</b> ändert sich: <b>den</b> groß<b>en</b> Tisch / <b>einen</b> groß<b>en</b> Tisch. das und die bleiben gleich.<br><b>Dativ:</b> immer <b>-en</b>.<br><b>Plural</b> mit die: immer <b>-en</b>. Ohne Artikel: groß<b>e</b> Bücher.",
          "tr": [
            "Називний (Nominativ): після der, das, die (однина) – закінчення -e. Після ein закінчення показує артикль: ein großer Tisch (der), ein großes Buch (das). Знахідний (Akkusativ): змінюється лише der: den großen / einen großen Tisch; das і die не змінюються. Давальний (Dativ): завжди -en. Множина з die: завжди -en; без артикля: große Bücher.",
            "في حالة Nominativ تكون النهاية e بعد der و das و die في المفرد. بعد ein تُظهر النهاية أداة التعريف، انظر الجدول. في حالة Akkusativ تتغيّر der فقط، ولا تتغيّر das و die. في حالة Dativ تكون النهاية en دائمًا. في الجمع مع die تكون النهاية en دائمًا، وبدون أداة التعريف تكون النهاية e في Nominativ و Akkusativ.",
            "در حالت Nominativ بعد از der و das و die در مفرد پسوند e می‌آید. بعد از ein پسوند، حرف تعریف را نشان می‌دهد؛ جدول را ببینید. در حالت Akkusativ فقط der تغییر می‌کند و das و die تغییر نمی‌کنند. در حالت Dativ پسوند همیشه en است. در جمع با die پسوند همیشه en است و بدون حرف تعریف در Nominativ و Akkusativ پسوند e است.",
            "Nominativ: der, das, die’den (tekil) sonra -e. ein’dan sonra ek, artikeli gösterir: ein großer Tisch (der), ein großes Buch (das). Akkusativ: sadece der değişir: den großen / einen großen Tisch; das ve die aynı kalır. Dativ: her zaman -en. Çoğul die ile: her zaman -en; artikelsiz: große Bücher.",
            "Nominativ: după der, das, die (singular) terminația este -e. După ein, terminația arată articolul: ein großer Tisch (der), ein großes Buch (das). Acuzativ: se schimbă doar der: den großen / einen großen Tisch; das și die rămân la fel. Dativ: mereu -en. Plural cu die: mereu -en; fără articol: große Bücher.",
            "Nominativ: pas der, das, die (njëjës) mbaresa është -e. Pas ein mbaresa tregon nyjën: ein großer Tisch (der), ein großes Buch (das). Akkusativ: ndryshon vetëm der: den großen / einen großen Tisch; das dhe die mbeten njësoj. Dativ: gjithmonë -en. Shumësi me die: gjithmonë -en; pa nyje: große Bücher.",
            "Nominativ: ганц тоонд der, das, die-ийн дараа -e. ein-ий дараа нөхцөл нь артиклийг харуулна: ein großer Tisch (der), ein großes Buch (das). Akkusativ: зөвхөн der өөрчлөгдөнө: den großen / einen großen Tisch; das, die өөрчлөгдөхгүй. Dativ: үргэлж -en. Олон тоо die-тэй: үргэлж -en; артикльгүй: große Bücher.",
            "Nominatif : après der, das, die (singulier), terminaison -e. Après ein, la terminaison montre l’article : ein großer Tisch (der), ein großes Buch (das). Accusatif : seul der change : den großen / einen großen Tisch ; das et die restent pareils. Datif : toujours -en. Pluriel avec die : toujours -en ; sans article : große Bücher."
          ],
          "table": {
            "head": ["Fall", "der", "das", "die", "Plural"],
            "rows": [
              ["<b>Nominativ</b><br>Wer? Was?", "der groß<b>e</b> Tisch<br>ein groß<b>er</b> Tisch", "das groß<b>e</b> Buch<br>ein groß<b>es</b> Buch", "die groß<b>e</b> Flasche<br>eine groß<b>e</b> Flasche", "die groß<b>en</b> Bücher<br>groß<b>e</b> Bücher"],
              ["<b>Akkusativ</b><br>Wen? Was?", "<b>den</b> groß<b>en</b> Tisch<br><b>einen</b> groß<b>en</b> Tisch", "das groß<b>e</b> Buch<br>ein groß<b>es</b> Buch", "die groß<b>e</b> Flasche<br>eine groß<b>e</b> Flasche", "die groß<b>en</b> Bücher<br>groß<b>e</b> Bücher"],
              ["<b>Dativ</b><br>Wem?", "dem groß<b>en</b> Tisch<br>einem groß<b>en</b> Tisch", "dem groß<b>en</b> Buch<br>einem groß<b>en</b> Buch", "der groß<b>en</b> Flasche<br>einer groß<b>en</b> Flasche", "den groß<b>en</b> Bücher<b>n</b><br>groß<b>en</b> Bücher<b>n</b>"]
            ]
          }
        },
        {
          "type": "examples",
          "title": "Sätze aus dem Kurs",
          "items": [
            "Ein kleiner Junge spielt Fußball.",
            "Der schwarze Kuli liegt auf dem Tisch."
          ]
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "ein großes Tisch", "right": "ein großer Tisch", "why": "der Tisch → ein groß<b>er</b> Tisch (-er zeigt: der)" }
          ]
        },
        {
          "type": "words",
          "title": "Neue Wörter aus den Sätzen",
          "items": [
            { "de": "der Junge – die Jungen", "emoji": "👦",
              "tr": ["хлопчик", "الصبي، الولد", "پسربچه", "erkek çocuk", "băiatul", "djali", "хүү, хөвгүүн", "le garçon"] },
            { "de": "das Mädchen – die Mädchen", "emoji": "👧",
              "tr": ["дівчинка", "البنت", "دختربچه", "kız çocuk", "fata", "vajza", "охин", "la fille"] },
            { "de": "das Spielzeug – die Spielzeuge", "emoji": "🧸",
              "tr": ["іграшка", "اللعبة (للأطفال)", "اسباب‌بازی", "oyuncak", "jucăria", "lodra", "тоглоом", "le jouet"] },
            { "de": "das Bild – die Bilder", "emoji": "🖼️",
              "tr": ["картина, малюнок", "الصورة", "تصویر، عکس", "resim", "imaginea, tabloul", "fotografia, piktura", "зураг", "l’image, le tableau"] }
          ]
        }
      ]
    },
    {
      "id": "subjekt-objekt",
      "icon": "🧩",
      "title": "Subjekt und Objekt: Nominativ oder Akkusativ?",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-27/\">Tag 4</a>: Nominativ (Wer? Was?) und Akkusativ (Wen? Was?) und von <a href=\"/kurstagebuch/2026-12-11/\">Tag 8</a>: wer? fragt nach dem Subjekt. Neu: Subjekt und Objekt – jetzt mit Adjektiv."
        },
        {
          "type": "rule",
          "title": "Subjekt + Verb + Objekt",
          "text": "<b>Subjekt</b> (Nominativ) + <b>Verb</b> + <b>Objekt</b> (oft Akkusativ): Ich lerne Deutsch.<br>Frage nach dem Subjekt: <b>Wer?</b> (Nominativ). Frage nach dem Objekt: <b>Wen? Was?</b> (Akkusativ).<br>Bei Nomen mit der sieht man es am Artikel: der / ein → <b>den</b> / <b>einen</b>.",
          "tr": [
            "Підмет (Nominativ) + дієслово + додаток (часто Akkusativ): Ich lerne Deutsch. Питання до підмета: Wer? (Nominativ). Питання до додатка: Wen? Was? (Akkusativ). В іменниках з der це видно з артикля: der / ein стає den / einen.",
            "الفاعل (Nominativ) ثم الفعل ثم المفعول به (غالبًا Akkusativ)، مثل: أتعلّم الألمانية. نسأل عن الفاعل بكلمة Wer، ونسأل عن المفعول به بكلمة Wen أو Was. مع الأسماء التي أداتها der نرى ذلك في الأداة: في Akkusativ تصبح der و ein هكذا: den و einen.",
            "فاعل (Nominativ)، بعد فعل، بعد مفعول (اغلب Akkusativ)، مثل: آلمانی یاد می‌گیرم. برای فاعل می‌پرسیم Wer و برای مفعول می‌پرسیم Wen یا Was. در اسم‌هایی که حرف تعریفشان der است، این را از حرف تعریف می‌بینیم: در Akkusativ کلمهٔ der می‌شود den و ein می‌شود einen.",
            "Özne (Nominativ) + fiil + nesne (çoğu zaman Akkusativ): Ich lerne Deutsch. Özne için soru: Wer? (Nominativ). Nesne için soru: Wen? Was? (Akkusativ). der artikelli isimlerde bunu artikelden görürüz: der / ein, den / einen olur.",
            "Subiect (nominativ) + verb + complement direct (des acuzativ): Ich lerne Deutsch. Întrebarea pentru subiect: Wer? (nominativ). Întrebarea pentru complement: Wen? Was? (acuzativ). La substantivele cu der se vede la articol: der / ein devine den / einen.",
            "Kryefjala (Nominativ) + folja + kundrinori (shpesh Akkusativ): Ich lerne Deutsch. Pyetja për kryefjalën: Wer? (Nominativ). Pyetja për kundrinorin: Wen? Was? (Akkusativ). Te emrat me der kjo duket te nyja: der / ein bëhet den / einen.",
            "Өгүүлэгдэхүүн (Nominativ) + үйл үг + тусагдахуун (ихэвчлэн Akkusativ): Ich lerne Deutsch. Өгүүлэгдэхүүнийг Wer? гэж асууна (Nominativ). Тусагдахууныг Wen? Was? гэж асууна (Akkusativ). der артикльтай нэр үгэнд үүнийг артиклаас нь харна: der / ein нь den / einen болно.",
            "Sujet (nominatif) + verbe + complément d’objet (souvent accusatif) : Ich lerne Deutsch. Question pour le sujet : Wer ? (nominatif). Question pour le complément : Wen ? Was ? (accusatif). Avec les noms en der, on le voit à l’article : der / ein devient den / einen."
          ],
          "table": {
            "head": ["Nominativ = Subjekt", "Akkusativ = Objekt"],
            "rows": [
              ["Ein groß<b>er</b> Tisch kostet 200 €.", "Ich kaufe <b>einen</b> groß<b>en</b> Tisch."],
              ["Ein groß<b>es</b> Buch kostet 20 €.", "Ich kaufe ein groß<b>es</b> Buch."],
              ["Eine groß<b>e</b> Lampe kostet 20 €.", "Ich kaufe eine groß<b>e</b> Lampe."]
            ]
          }
        }
      ]
    },
    {
      "id": "verben-kasus",
      "icon": "🔀",
      "title": "Verben mit Akkusativ, Verben mit Dativ",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-27/\">Tag 4</a>: sehen, kaufen, haben … + Akkusativ und von <a href=\"/kurstagebuch/2026-12-17/\">Tag 9</a>: mit und vor + Dativ. Neu: tragen, es gibt, anrufen und bestellen + Akkusativ, helfen und nach + Dativ."
        },
        {
          "type": "rule",
          "title": "Akkusativ oder Dativ?",
          "text": "Nach diesen Verben kommt der <b>Akkusativ</b> (Wen? Was?). Nach <b>helfen</b> und nach <b>mit, nach, vor</b> kommt der <b>Dativ</b> (Wem?). Bei <b>geben</b> gibt es oft beides: Wem? (Dativ) + Was? (Akkusativ).",
          "tr": [
            "Після цих дієслів іде знахідний відмінок (Akkusativ – Кого? Що?). Після helfen і після mit, nach, vor – давальний (Dativ – Кому?). У geben часто обидва: Кому? (Dativ) + Що? (Akkusativ).",
            "بعد هذه الأفعال تأتي حالة Akkusativ (مَن؟ ماذا؟). بعد helfen وبعد mit و nach و vor تأتي حالة Dativ (لِمَن؟). مع geben غالبًا الاثنتان: لِمَن؟ (Dativ) وماذا؟ (Akkusativ).",
            "بعد از این فعل‌ها حالت Akkusativ می‌آید (چه کسی را؟ چه چیزی را؟). بعد از helfen و بعد از mit، nach و vor حالت Dativ می‌آید (به چه کسی؟). در geben اغلب هر دو هست: به چه کسی؟ (Dativ) و چه چیزی؟ (Akkusativ).",
            "Bu fiillerden sonra Akkusativ gelir (Kimi? Neyi?). helfen’den ve mit, nach, vor’dan sonra Dativ gelir (Kime?). geben’de çoğu zaman ikisi de var: Kime? (Dativ) + Neyi? (Akkusativ).",
            "După aceste verbe urmează acuzativul (Pe cine? Ce?). După helfen și după mit, nach, vor urmează dativul (Cui?). La geben sunt des amândouă: Cui? (dativ) + Ce? (acuzativ).",
            "Pas këtyre foljeve vjen Akkusativi (Kë? Çfarë?). Pas helfen dhe pas mit, nach, vor vjen Dativi (Kujt?). Te geben shpesh vijnë të dyja: Kujt? (Dativ) + Çfarë? (Akkusativ).",
            "Эдгээр үйл үгийн дараа Akkusativ орно (Хэнийг? Юуг?). helfen болон mit, nach, vor-ийн дараа Dativ орно (Хэнд?). geben-д ихэвчлэн хоёулаа орно: Хэнд? (Dativ) + Юуг? (Akkusativ).",
            "Après ces verbes vient l’accusatif (Qui ? Quoi ?). Après helfen et après mit, nach, vor vient le datif (À qui ?). Avec geben, souvent les deux : À qui ? (datif) + Quoi ? (accusatif)."
          ],
          "table": {
            "head": ["Akkusativ (Wen? Was?)", "Dativ (Wem?)"],
            "rows": [
              ["<b>tragen</b> (du trägst, er trägt): Die Frau trägt einen schwarz<b>en</b> Pullover.", "<b>helfen</b>: Wir helfen der neu<b>en</b> Nachbarin."],
              ["<b>es gibt</b>: Auf dem Bild gibt es einen alt<b>en</b> Mann.", "<b>mit</b>: Die Kinder spielen mit den schön<b>en</b> Spielzeuge<b>n</b>."],
              ["<b>anrufen</b>: Ich rufe eine gut<b>e</b> Freundin an.", "<b>nach</b>: Nach dem Kurs trinken wir einen Kaffee."],
              ["<b>bestellen</b>: Wir bestellen eine groß<b>e</b> Pizza.", "<b>vor</b>: Vor dem Unterricht esse ich ein Brötchen."],
              ["<b>sehen, kaufen, haben</b> (Tag 4)", "<b>geben</b>: Ich gebe dem Kind (Wem?) einen Ball (Was?)."]
            ]
          }
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Ich helfe das kleine Mädchen.", "right": "Ich helfe dem kleinen Mädchen.", "why": "helfen + Dativ: Wem helfe ich?" }
          ]
        }
      ]
    },
    {
      "id": "kleidung-farben",
      "icon": "🧥",
      "title": "Kleidung und Farben",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-12-17/\">Tag 9</a>: die Farben (rot, blau, grün …) und von <a href=\"/kurstagebuch/2026-12-10/\">Tag 7</a>: anziehen. Neu: Kleidung und die Farbe mit Endung."
        },
        {
          "type": "words",
          "items": [
            { "de": "die Kleidung (kein Plural)", "emoji": "👚",
              "tr": ["одяг", "الملابس", "لباس", "giysi, kıyafet", "îmbrăcămintea, hainele", "rrobat, veshjet", "хувцас", "les vêtements"] },
            { "de": "die Jacke – die Jacken", "emoji": "🧥",
              "tr": ["куртка", "السترة، الجاكيت", "کاپشن، ژاکت", "ceket, mont", "geaca", "xhaketa", "куртка, хүрэм", "la veste"] },
            { "de": "der Pullover – die Pullover", "emoji": "🧶",
              "tr": ["светр", "الكنزة", "پلیور", "kazak", "puloverul", "pulovra", "свитер", "le pull"] },
            { "de": "das Hemd – die Hemden", "emoji": "👔",
              "tr": ["сорочка", "القميص", "پیراهن (مردانه)", "gömlek", "cămașa", "këmisha", "цамц", "la chemise"] },
            { "de": "die Hose – die Hosen", "emoji": "👖",
              "tr": ["штани", "البنطلون", "شلوار", "pantolon", "pantalonii", "pantallonat", "өмд", "le pantalon"] },
            { "de": "die Jeans – die Jeans", "emoji": "👖",
              "tr": ["джинси", "الجينز", "شلوار جین", "kot pantolon", "blugii", "xhinset", "жинсэн өмд", "le jean"] }
          ]
        },
        {
          "type": "rule",
          "title": "eine Jacke in Schwarz = eine schwarze Jacke",
          "text": "<b>in + Farbe</b>: Die Farbe ist ein Nomen – groß und ohne Endung: eine Jacke in Schwarz.<br><b>Farbe vor dem Nomen</b>: klein und mit Endung: eine schwarz<b>e</b> Jacke.<br>Achtung: <b>rosa, lila, orange</b> haben keine Endung: eine rosa Tasche, ein lila Heft.",
          "tr": [
            "in + колір: колір – це іменник, пишемо з великої літери і без закінчення: eine Jacke in Schwarz. Колір перед іменником: з малої літери і з закінченням: eine schwarze Jacke. Увага: rosa, lila, orange не мають закінчення: eine rosa Tasche.",
            "in مع اللون: اللون هنا اسم، يُكتب بحرف كبير وبدون نهاية. اللون قبل الاسم: يُكتب بحرف صغير ومع نهاية: eine schwarze Jacke. انتبه: الألوان rosa و lila و orange لا تأخذ نهاية.",
            "in + رنگ: رنگ اینجا اسم است، با حرف بزرگ و بدون پسوند. رنگ قبل از اسم: با حرف کوچک و با پسوند: eine schwarze Jacke. توجه: rosa، lila و orange پسوند نمی‌گیرند.",
            "in + renk: Renk burada bir isimdir, büyük harfle ve eksiz yazılır: eine Jacke in Schwarz. İsimden önce renk: küçük harfle ve ekli: eine schwarze Jacke. Dikkat: rosa, lila, orange ek almaz: eine rosa Tasche.",
            "in + culoare: culoarea este substantiv, cu literă mare și fără terminație: eine Jacke in Schwarz. Culoarea înaintea substantivului: cu literă mică și cu terminație: eine schwarze Jacke. Atenție: rosa, lila, orange nu au terminație: eine rosa Tasche.",
            "in + ngjyrë: ngjyra është emër, me shkronjë të madhe dhe pa mbaresë: eine Jacke in Schwarz. Ngjyra para emrit: me shkronjë të vogël dhe me mbaresë: eine schwarze Jacke. Kujdes: rosa, lila, orange nuk marrin mbaresë: eine rosa Tasche.",
            "in + өнгө: өнгө нь нэр үг, том үсгээр, нөхцөлгүй: eine Jacke in Schwarz. Нэр үгийн өмнөх өнгө: жижиг үсгээр, нөхцөлтэй: eine schwarze Jacke. Анхаар: rosa, lila, orange нөхцөл авахгүй: eine rosa Tasche.",
            "in + couleur : la couleur est un nom, avec une majuscule et sans terminaison : eine Jacke in Schwarz. Couleur devant le nom : minuscule et avec terminaison : eine schwarze Jacke. Attention : rosa, lila, orange n’ont pas de terminaison : eine rosa Tasche."
          ],
          "table": {
            "head": ["in + Farbe", "Farbe + Endung"],
            "rows": [
              ["Ich suche eine Jacke in Schwarz.", "Ich suche eine schwarz<b>e</b> Jacke."],
              ["Ich möchte ein Hemd in Rot.", "Ich möchte ein rot<b>es</b> Hemd."],
              ["Ich kaufe einen Pullover in Blau.", "Ich kaufe einen blau<b>en</b> Pullover."],
              ["Ich möchte Blumen in Rot.", "Ich möchte rot<b>e</b> Blumen."]
            ]
          }
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Welche Farbe hat deine Jacke? – Sie ist grau.", "tag": "du",
              "tr": ["Якого кольору твоя куртка? – Вона сіра.", "ما لون سترتك؟ – إنها رمادية.", "کاپشنت چه رنگی است؟ – خاکستری است.", "Ceketin ne renk? – Gri.", "Ce culoare are geaca ta? – Este gri.", "Çfarë ngjyre ka xhaketa jote? – Është gri.", "Чиний куртка ямар өнгөтэй вэ? – Саарал.", "De quelle couleur est ta veste ? – Elle est grise."] },
            { "de": "Was trägst du heute? – Ich trage einen grauen Pullover und eine blaue Jeans.", "tag": "du",
              "tr": ["Що на тобі сьогодні? – На мені сірий светр і сині джинси.", "ماذا تلبس اليوم؟ – ألبس كنزة رمادية وجينزًا أزرق.", "امروز چه می‌پوشی؟ – یک پلیور خاکستری و یک شلوار جین آبی می‌پوشم.", "Bugün ne giyiyorsun? – Gri bir kazak ve mavi bir kot pantolon giyiyorum.", "Ce porți azi? – Port un pulover gri și niște blugi albaștri.", "Çfarë vesh sot? – Vesh një pulovër gri dhe xhinse blu.", "Чи өнөөдөр юу өмсөж байна вэ? – Би саарал свитер, цэнхэр жинсэн өмд өмсөж байна.", "Qu’est-ce que tu portes aujourd’hui ? – Je porte un pull gris et un jean bleu."] }
          ]
        },
        {
          "type": "examples",
          "title": "Sätze aus dem Kurs",
          "items": [
            "Der Mann trägt eine blaue Jeans mit einer schwarzen Jacke.",
            "Ich habe einen weißen Tisch und einen kleinen Stuhl."
          ]
        }
      ]
    },
    {
      "id": "dialoge-farben",
      "icon": "💬",
      "title": "Sechs Dialoge: Farben",
      "blocks": [
        {
          "type": "text",
          "title": "Dialog 1: Im Kursraum",
          "text": "<b>Nina:</b> Hallo Ali! Was ist deine Lieblingsfarbe?<br><b>Ali:</b> Meine Lieblingsfarbe ist Blau. Meine Tasche ist blau und mein Kuli ist auch blau! Und was ist deine Lieblingsfarbe?<br><b>Nina:</b> Ich mag Grün und Rot sehr gern. Mein Buch ist grün und meine Flasche ist rot.<br><b>Ali:</b> Und was ist mit Schwarz?<br><b>Nina:</b> Schwarz mag ich nicht so gern. Aber meine Brille ist schwarz!"
        },
        {
          "type": "text",
          "title": "Dialog 2: Im Café",
          "text": "<b>Timo:</b> Sara, wir haben viele Tassen! Die Tasse hier ist gelb und die Tasse dort ist weiß. Welche möchtest du?<br><b>Sara:</b> Ich nehme die Tasse in Gelb! Gelb ist meine Lieblingsfarbe! Und was trinkst du?<br><b>Timo:</b> Ich trinke Kaffee mit Milch. Dann ist der Kaffee braun.<br><b>Sara:</b> Oh, lecker! Und ich esse eine Banane. Die ist auch gelb!"
        },
        {
          "type": "text",
          "title": "Dialog 3: Im Geschäft (Sie)",
          "text": "<b>Frau Martin:</b> Guten Tag, Herr Adam! Was hätten Sie gern?<br><b>Herr Adam:</b> Guten Tag! Ich suche eine Jacke. Haben Sie eine Jacke in Grau oder Schwarz?<br><b>Frau Martin:</b> Ja, die Jacke hier ist grau. Und die Jacke dort ist schwarz.<br><b>Herr Adam:</b> Danke! Die Jacke in Grau ist super!<br><b>Frau Martin:</b> Möchten Sie auch einen Rucksack? Der Rucksack hier ist orange!<br><b>Herr Adam:</b> Nein, danke. Orange mag ich nicht. Ich nehme nur die Jacke in Grau!"
        },
        {
          "type": "text",
          "title": "Dialog 4: Blumen für das Fest",
          "text": "<b>Olena:</b> Lukas, wir brauchen Blumen für das Kursfest! Welche Farben nehmen wir?<br><b>Lukas:</b> Schau mal, die Blumen hier sind rosa und weiß. Sie sind sehr schön!<br><b>Olena:</b> Oh ja! Rosa ist meine Lieblingsfarbe! Und die Blumen dort sind lila.<br><b>Lukas:</b> Lila mag ich auch! Dann nehmen wir Blumen in Rosa, Lila und Weiß.<br><b>Olena:</b> Super! Und für Frau Martin nehmen wir eine Blume in Rot!"
        },
        {
          "type": "text",
          "title": "Dialog 5: Fahrrad und Auto",
          "text": "<b>Ali:</b> Hallo Timo! Ist das dein Fahrrad?<br><b>Timo:</b> Ja! Mein Fahrrad ist blau und weiß. Und welche Farbe hat dein Auto, Ali?<br><b>Ali:</b> Mein Auto ist braun und schon alt.<br><b>Timo:</b> Das macht nichts! Und welche Farbe hat das Auto von Olena?<br><b>Ali:</b> Das Auto von Olena ist gelb! Man sieht es sofort auf der Straße!"
        },
        {
          "type": "text",
          "title": "Dialog 6: Die Familie und ihre Farben",
          "text": "<b>Frau Otto:</b> Hallo Sara! Was sind die Lieblingsfarben von deinen Kindern?<br><b>Sara:</b> Meine Tochter mag Rosa und Lila. Ihre Tasche ist rosa und ihr Heft ist lila.<br><b>Frau Otto:</b> Wie süß! Und dein Sohn?<br><b>Sara:</b> Mein Sohn mag Orange und Grün. Sein Rucksack ist orange und sein Ball ist grün.<br><b>Frau Otto:</b> Und was ist deine Lieblingsfarbe, Sara?<br><b>Sara:</b> Meine Lieblingsfarbe ist Grau! Aber mein Mann mag nur Rot."
        }
      ]
    },
    {
      "id": "lieblings",
      "icon": "❤️",
      "title": "Lieblings-: meine Lieblingsfarbe, mein Lieblingsfilm",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-12-03/\">Tag 5</a>: Zwei Wörter = ein Wort, der Artikel kommt vom letzten Wort, von <a href=\"/kurstagebuch/2026-12-11/\">Tag 8</a>: das Lieblingsessen und von <a href=\"/kurstagebuch/2026-12-17/\">Tag 9</a>: Was ist deine Lieblingsfarbe? Neu: mehr Wörter mit Lieblings-."
        },
        {
          "type": "rule",
          "title": "Lieblings- + Nomen",
          "text": "Bei <b>Lieblings-</b> kommt der Artikel vom <b>letzten Wort</b>: der / das → <b>mein</b>, die → <b>meine</b>.",
          "tr": [
            "У словах з Lieblings- артикль дає останнє слово. der / das: mein, die: meine.",
            "في الكلمات مع Lieblings تأتي أداة التعريف من الكلمة الأخيرة. مع der و das نقول mein، ومع die نقول meine.",
            "در کلمه‌های با Lieblings حرف تعریف از کلمهٔ آخر می‌آید. با der و das می‌گوییم mein، با die می‌گوییم meine.",
            "Lieblings- ile kurulan kelimelerde artikel son kelimeden gelir. der / das: mein, die: meine.",
            "La cuvintele cu Lieblings-, articolul vine de la ultimul cuvânt. der / das: mein, die: meine.",
            "Te fjalët me Lieblings-, nyja vjen nga fjala e fundit. der / das: mein, die: meine.",
            "Lieblings- гэсэн үгэнд артиклийг сүүлийн үг тодорхойлно. der / das: mein, die: meine.",
            "Avec Lieblings-, l’article vient du dernier mot. der / das : mein, die : meine."
          ],
          "table": {
            "head": ["Nomen", "Lieblings-"],
            "rows": [
              ["<b>die</b> Farbe", "<b>meine</b> Lieblingsfarbe"],
              ["<b>der</b> Film", "<b>mein</b> Lieblingsfilm"],
              ["<b>das</b> Buch", "<b>mein</b> Lieblingsbuch"],
              ["<b>das</b> Hobby", "<b>mein</b> Lieblingshobby"],
              ["<b>die</b> Kleidung", "<b>meine</b> Lieblingskleidung"],
              ["<b>die</b> Stadt", "<b>meine</b> Lieblingsstadt"]
            ]
          }
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Was ist dein Lieblingsbuch? – Ich habe kein Lieblingsbuch, aber ich lese gern Romane.", "tag": "du",
              "tr": ["Яка твоя улюблена книжка? – У мене немає улюбленої книжки, але я люблю читати романи.", "ما كتابك المفضّل؟ – ليس عندي كتاب مفضّل، لكني أحب قراءة الروايات.", "کتاب مورد علاقه‌ات چیست؟ – کتاب مورد علاقه ندارم، اما رمان خواندن را دوست دارم.", "En sevdiğin kitap hangisi? – En sevdiğim bir kitap yok ama roman okumayı severim.", "Care este cartea ta preferată? – Nu am o carte preferată, dar îmi place să citesc romane.", "Cili është libri yt i preferuar? – Nuk kam libër të preferuar, por më pëlqen të lexoj romane.", "Чиний хамгийн дуртай ном юу вэ? – Надад тийм ном байхгүй, гэхдээ би роман унших дуртай.", "Quel est ton livre préféré ? – Je n’ai pas de livre préféré, mais j’aime lire des romans."] },
            { "de": "Mein Lieblingsfilm ist „Titanic“.",
              "tr": ["Мій улюблений фільм – «Титанік».", "فيلمي المفضّل هو تايتانيك.", "فیلم مورد علاقه‌ام تایتانیک است.", "En sevdiğim film “Titanic”.", "Filmul meu preferat este „Titanic”.", "Filmi im i preferuar është „Titaniku“.", "Миний хамгийн дуртай кино бол «Титаник».", "Mon film préféré, c’est « Titanic »."] },
            { "de": "Wir spielen gern Brettspiele.",
              "tr": ["Ми любимо грати в настільні ігри.", "نحب أن نلعب ألعاب الطاولة.", "ما دوست داریم بازی‌های رومیزی بازی کنیم.", "Kutu oyunları oynamayı severiz.", "Ne place să jucăm jocuri de societate.", "Na pëlqen të luajmë lojëra me tabelë.", "Бид ширээний тоглоом тоглох дуртай.", "Nous aimons jouer à des jeux de société."] },
            { "de": "Mein Lieblingshobby ist Schlafen.",
              "tr": ["Моє улюблене хобі – спати.", "هوايتي المفضّلة هي النوم.", "سرگرمی مورد علاقه‌ام خوابیدن است.", "En sevdiğim hobi uyumak.", "Hobby-ul meu preferat este somnul.", "Hobi im i preferuar është gjumi.", "Миний хамгийн дуртай хобби бол унтах.", "Mon loisir préféré, c’est dormir."] }
          ]
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Ich mag weiß.", "right": "Ich mag Weiß.", "why": "Die Farbe allein ist ein Nomen → groß." },
            { "wrong": "Ich mag schlafen.", "right": "Ich schlafe gern.", "why": "Für eine Aktivität: Verb + gern (<a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>)." },
            { "wrong": "Meine Lieblingsfilm ist …", "right": "Mein Lieblingsfilm ist …", "why": "der Film → mein Lieblingsfilm" }
          ]
        }
      ]
    },
    {
      "id": "reisen",
      "icon": "✈️",
      "title": "reisen und die Reise",
      "blocks": [
        {
          "type": "words",
          "items": [
            { "de": "reisen – ich reise, du reist, er reist", "emoji": "✈️",
              "tr": ["подорожувати", "يسافر", "سفر کردن", "seyahat etmek", "a călători", "udhëtoj", "аялах", "voyager"] },
            { "de": "die Reise – die Reisen", "emoji": "🧳",
              "tr": ["подорож", "الرحلة، السفر", "سفر", "yolculuk, seyahat", "călătoria", "udhëtimi", "аялал", "le voyage"] }
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Ich reise gern.",
              "tr": ["Я люблю подорожувати.", "أحب السفر.", "سفر کردن را دوست دارم.", "Seyahat etmeyi severim.", "Îmi place să călătoresc.", "Më pëlqen të udhëtoj.", "Би аялах дуртай.", "J’aime voyager."] },
            { "de": "Meine Familie reist diesen Sommer nach Italien.",
              "tr": ["Моя родина цього літа їде до Італії.", "عائلتي تسافر هذا الصيف إلى إيطاليا.", "خانواده‌ام این تابستان به ایتالیا سفر می‌کند.", "Ailem bu yaz İtalya’ya gidiyor.", "Familia mea călătorește vara aceasta în Italia.", "Familja ime udhëton këtë verë në Itali.", "Манай гэр бүл энэ зун Итали руу аялна.", "Ma famille part en Italie cet été."] },
            { "de": "Die Reise kostet 1000 € pro Person.",
              "tr": ["Подорож коштує 1000 € з особи.", "الرحلة تكلّف 1000 يورو للشخص الواحد.", "این سفر برای هر نفر 1000 یورو هزینه دارد.", "Yolculuk kişi başı 1000 €.", "Călătoria costă 1000 € de persoană.", "Udhëtimi kushton 1000 € për person.", "Аялал нэг хүнд 1000 евро.", "Le voyage coûte 1000 € par personne."] }
          ]
        },
        {
          "type": "text",
          "text": "Wohin? Land ohne Artikel → <b>nach</b>: nach Italien, nach Polen. Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: Woher? → aus + Land."
        }
      ]
    },
    {
      "id": "umlaute",
      "icon": "🗣️",
      "title": "Aussprache: a – ä, o – ö, u – ü",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: Ä, Ö, Ü im Alphabet und von <a href=\"/kurstagebuch/2026-12-04/\">Tag 6</a>: Plural oft mit Umlaut. Neu: Wir hören und sprechen den Unterschied."
        },
        {
          "type": "rule",
          "title": "So spricht man ä, ö, ü",
          "text": "<b>ä</b> klingt wie <b>e</b>: Väter.<br><b>ö</b>: Sagen Sie <b>e</b> und machen Sie den Mund rund wie bei <b>o</b>: schön.<br><b>ü</b>: Sagen Sie <b>i</b> und machen Sie den Mund rund wie bei <b>u</b>: Brüder.",
          "tr": [
            "ä звучить як e. ö: скажіть e, а губи зробіть круглими, як для o. ü: скажіть i, а губи зробіть круглими, як для u.",
            "ä تُنطق مثل e. في ö: قل e واجعل الشفتين مستديرتين كما في o. في ü: قل i واجعل الشفتين مستديرتين كما في u.",
            "ä مثل e تلفظ می‌شود. برای ö: بگویید e و لب‌ها را مثل o گرد کنید. برای ü: بگویید i و لب‌ها را مثل u گرد کنید.",
            "ä, e gibi okunur. ö: Türkçedeki ö gibi. ü: Türkçedeki ü gibi.",
            "ä se pronunță ca e. ö: spuneți e și rotunjiți buzele ca la o. ü: spuneți i și rotunjiți buzele ca la u.",
            "ä shqiptohet si e. ö: thoni e dhe rrumbullakosni buzët si te o. ü: si y në shqip.",
            "ä нь e шиг дуудагдана. ö: монгол ө үсэг шиг. ü: монгол ү үсэг шиг.",
            "ä se prononce comme « è ». ö : comme « eu » dans « deux ». ü : comme « u » dans « tu »."
          ],
          "table": {
            "head": ["ohne Umlaut", "mit Umlaut"],
            "rows": [
              ["a: der Vater, der Gast, backen, waschen", "ä: die V<b>ä</b>ter, die G<b>ä</b>ste, der B<b>ä</b>cker, die W<b>ä</b>sche (= Kleidung zum Waschen)"],
              ["o: die Tochter, der Sohn", "ö: die T<b>ö</b>chter, die S<b>ö</b>hne, das Br<b>ö</b>tchen"],
              ["u: der Bruder, die Mutter, gut", "ü: die Br<b>ü</b>der, die M<b>ü</b>tter, das Gem<b>ü</b>se"]
            ]
          }
        },
        {
          "type": "phrases",
          "title": "schon oder schön?",
          "items": [
            { "de": "schon – Ich bin schon da.",
              "tr": ["вже – Я вже тут.", "بالفعل: أنا هنا بالفعل.", "قبلاً، دیگر: من رسیده‌ام و اینجا هستم.", "zaten, çoktan – Ben zaten buradayım.", "deja – Sunt deja aici.", "tashmë – Unë jam tashmë këtu.", "аль хэдийн – Би аль хэдийн ирчихсэн.", "déjà – Je suis déjà là."] },
            { "de": "schön – Das Wetter ist schön.",
              "tr": ["гарний – Погода гарна.", "جميل: الطقس جميل.", "زیبا، خوب: هوا خوب است.", "güzel – Hava güzel.", "frumos – Vremea e frumoasă.", "i bukur – Moti është i bukur.", "сайхан – Цаг агаар сайхан байна.", "beau – Il fait beau."] }
          ]
        }
      ]
    },
    {
      "id": "wiederholung",
      "icon": "🔁",
      "title": "Wiederholung: Smalltalk und Prüfung",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-12-17/\">Tag 9</a>: können und müssen, war und hatte und Sprechen Teil 1 in der Prüfung (DTZ). Im Kurs: 10 Dialoge zum Vorlesen. Die <a href=\"/kurstagebuch/2026-12-18/ueben/\">Übungen</a> „können oder müssen?“, „war oder hatte?“ und „Smalltalk und Herkunft“ nehmen Sätze daraus. Neu: drei Sätze für den Smalltalk und die Nationalität."
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Entschuldigung, ist hier noch frei? – Ja, bitte setzen Sie sich!", "tag": "Sie",
              "tr": ["Вибачте, тут вільно? – Так, сідайте, будь ласка!", "عذرًا، هل هذا المكان فارغ؟ – نعم، تفضّل بالجلوس!", "ببخشید، اینجا خالی است؟ – بله، بفرمایید بنشینید!", "Affedersiniz, burası boş mu? – Evet, buyurun oturun!", "Scuzați, e liber aici? – Da, vă rog, luați loc!", "Më falni, a është i lirë ky vend? – Po, ju lutem uluni!", "Уучлаарай, энд сул уу? – Тийм, суугаарай!", "Excusez-moi, c’est libre ici ? – Oui, asseyez-vous, je vous en prie !"] },
            { "de": "Kennen Sie sich schon? – Nein, noch nicht. Freut mich!", "tag": "Sie",
              "tr": ["Ви вже знайомі? – Ні, ще ні. Приємно познайомитися!", "هل تعرفان بعضكما؟ – لا، ليس بعد. تشرّفنا!", "شما همدیگر را می‌شناسید؟ – نه، هنوز نه. خوشبختم!", "Tanışıyor musunuz? – Hayır, henüz değil. Memnun oldum!", "Vă cunoașteți deja? – Nu, încă nu. Încântat(ă)!", "A njiheni tashmë? – Jo, ende jo. Më vjen mirë!", "Та нар танилцсан уу? – Үгүй, хараахан үгүй. Танилцсандаа баяртай байна!", "Vous vous connaissez déjà ? – Non, pas encore. Enchanté(e) !"] },
            { "de": "Kommst du aus der Türkei? – Nein, ich bin Albaner. / Ich bin Albanerin.", "tag": "du",
              "tr": ["Ти з Туреччини? – Ні, я албанець. / Я албанка.", "هل أنت من تركيا؟ – لا، أنا ألباني. / أنا ألبانية.", "تو اهل ترکیه هستی؟ – نه، من آلبانیایی هستم.", "Türkiye’den misin? – Hayır, ben Arnavut’um.", "Ești din Turcia? – Nu, sunt albanez. / Sunt albaneză.", "Je nga Turqia? – Jo, jam shqiptar. / Jam shqiptare.", "Чи Туркээс ирсэн үү? – Үгүй, би албани хүн.", "Tu viens de Turquie ? – Non, je suis albanais. / Je suis albanaise."] }
          ]
        }
      ]
    },
    {
      "id": "lesetexte",
      "icon": "📖",
      "title": "Zwei Texte (im Kurs vorgelesen)",
      "blocks": [
        {
          "type": "text",
          "title": "Text 1: Olena und ihre Familie",
          "text": "Olena kommt aus der Ukraine und lebt jetzt mit ihrer Familie in Berlin. Sie ist verheiratet und hat zwei Kinder: einen Sohn und eine Tochter. Ihr Sohn ist fünf Jahre alt. Ihre Tochter ist neun Jahre alt.<br>Olena hat auch eine Schwester. Ihre Schwester und ihre Eltern wohnen noch in der Ukraine.<br>Heute hat Olena viel Arbeit. Sie muss am Morgen einkaufen und am Nachmittag ihre Kinder abholen. Aber am Abend kann sie endlich Deutsch lernen.<br>Olenas Lieblingsfarbe ist Grün. Ihr Lieblingsessen ist Tomatensuppe. Die Kinder mögen Tomatensuppe auch sehr gern."
        },
        {
          "type": "text",
          "title": "Text 2: Gestern und heute bei Lukas",
          "text": "Gestern war Donnerstag. Lukas hatte am Abend den Elternabend im Kindergarten. Vor dem Elternabend hatte er viel Arbeit. Er war um 18 Uhr in der Kita (= im Kindergarten).<br>Neben Lukas war ein neuer Vater aus Syrien. Er heißt Ali. Der Elternabend war sehr interessant. Es waren viele Eltern da und alle hatten viele Fragen. Auf dem Tisch waren Wasser, Kaffee und Kekse. Aber um 21 Uhr war Lukas total müde.<br>Heute ist Freitag. Heute geht es Lukas gut und er ist fit. Er muss heute nicht lange arbeiten. Am Nachmittag kann er seine Tochter Mila abholen und Obst kaufen. Am Abend möchte Lukas eine Pizza machen und früh schlafen."
        },
        {
          "type": "text",
          "text": "Fragen zu den Texten (Richtig oder falsch? Gestern oder heute?): siehe <a href=\"/kurstagebuch/2026-12-18/ueben/\">Übungen</a>."
        }
      ]
    },
    {
      "id": "online-ueben",
      "icon": "🔗",
      "title": "Online üben",
      "blocks": [
        {
          "type": "text",
          "text": "<a href=\"/grammatik/a2-adjektivendungen/\">Adjektivendungen üben</a><br><a href=\"/grammatik/a2-kasus/\">Nominativ, Akkusativ, Dativ</a><br><a href=\"/grammatik/a2-komposita/\">Zwei Wörter = ein Wort (Komposita)</a><br>Alle Aufgaben von heute: siehe <a href=\"/kurstagebuch/2026-12-18/ueben/\">Übungen</a>."
        }
      ]
    }
  ],
  "note": "Alle Namen in den Beispielen sind erfunden."
};
