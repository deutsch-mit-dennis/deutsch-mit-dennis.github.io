// Kurstagebuch – lesson 8 (protocol). Data contract: /kurstagebuch/SCHEMA.md
// Translation order (tr): uk, ar, fa, tr, ro, sq, mn, fr
// Word cards for verbs: "verb – example sentence" in German and in every translation.
// Repeated topics (Akkusativ, mögen, schmecken, Besteck, der-rules) only as a short "Wiederholung" line with link.
// All names in examples are invented.
window.KT_DAY = {
  "date": "2026-12-11",
  "nr": 8,
  "weekday": "Freitag",
  "level": "A1",
  "title": "Essen, Einkaufen, Einladung – Artikel und Fragen",
  "intro": "Heute ging es ums Essen: Was isst du gern? Wir kaufen auf dem Markt ein, laden Freunde ein, decken den Tisch und machen Komplimente. Dazu: Regeln für das und die, Fragen mit wer und wen und alle Formen von einladen, aufräumen und fernsehen.",
  "goals": [
    "Ich kann über Essen und Trinken sprechen und sagen, was ich gern esse.",
    "Ich kann sagen, was ich zum Frühstück, zu Mittag und zu Abend esse.",
    "Ich kann nehmen und essen richtig benutzen: du nimmst, du isst.",
    "Ich kann auf dem Markt einkaufen: Ich hätte gern zwei Kilo Kartoffeln.",
    "Ich kann eine Einladung annehmen und beim Essen Komplimente machen.",
    "Ich kann Ja/Nein-Fragen und W-Fragen bilden – auch mit wer und wen.",
    "Ich kann einen Vorschlag machen und meine Meinung sagen.",
    "Ich kenne Regeln für die Artikel das und die – und weiß: Es gibt Ausnahmen."
  ],
  "sections": [
    {
      "id": "essen",
      "icon": "🍽️",
      "title": "Essen und Trinken",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-12-03/\">Tag 5</a>: Getränke und Speisen im Café. Neu: Lebensmittel für zu Hause."
        },
        {
          "type": "words",
          "items": [
            { "de": "das Fleisch (kein Plural)", "emoji": "🥩",
              "tr": ["м’ясо", "اللحم", "گوشت", "et", "carnea", "mishi", "мах", "la viande"] },
            { "de": "die Wurst – die Würste", "emoji": "🌭",
              "tr": ["ковбаса", "النقانق، السجق", "سوسیس، کالباس", "sucuk, sosis", "cârnatul, salamul", "salsiçja", "хиам", "la saucisse"] },
            { "de": "das Schnitzel – die Schnitzel", "emoji": "🍖",
              "tr": ["шніцель (відбивна в паніровці)", "شريحة لحم مقلية (شنيتسل)", "شنیسل (گوشت سرخ‌شده با آرد سوخاری)", "şnitzel (pane edilmiş et)", "șnițelul", "shnicel (mish i skuqur me bukë të grirë)", "шницель (талх цацаж шарсан мах)", "l’escalope panée"] },
            { "de": "der Fisch – die Fische", "emoji": "🐟",
              "tr": ["риба", "السمك", "ماهی", "balık", "peștele", "peshku", "загас", "le poisson"] },
            { "de": "der Reis (kein Plural)", "emoji": "🍚",
              "tr": ["рис", "الأرز", "برنج", "pirinç, pilav", "orezul", "orizi", "будаа", "le riz"] },
            { "de": "das Gemüse (kein Plural)", "emoji": "🥦",
              "tr": ["овочі", "الخضار", "سبزیجات", "sebze", "legumele", "perimet", "ногоо", "les légumes"] },
            { "de": "die Kartoffel – die Kartoffeln", "emoji": "🥔",
              "tr": ["картопля", "البطاطا", "سیب‌زمینی", "patates", "cartoful", "patatja", "төмс", "la pomme de terre"] },
            { "de": "der Pilz – die Pilze", "emoji": "🍄",
              "tr": ["гриб", "الفطر", "قارچ", "mantar", "ciuperca", "kërpudha", "мөөг", "le champignon"] },
            { "de": "die Spaghetti (nur Plural)", "emoji": "🍝",
              "tr": ["спагеті", "السباغيتي", "اسپاگتی", "spagetti", "spaghetele", "spagetet", "спагетти", "les spaghettis"] },
            { "de": "der Salat – die Salate", "emoji": "🥗",
              "tr": ["салат", "السلطة", "سالاد", "salata", "salata", "sallata", "салат", "la salade"] },
            { "de": "der Obstsalat – die Obstsalate", "emoji": "🍓",
              "tr": ["фруктовий салат", "سلطة الفواكه", "سالاد میوه", "meyve salatası", "salata de fructe", "sallata me fruta", "жимсний салат", "la salade de fruits"] },
            { "de": "die Orange – die Orangen", "emoji": "🍊",
              "tr": ["апельсин", "البرتقالة", "پرتقال", "portakal", "portocala", "portokalli", "жүрж", "l’orange"] },
            { "de": "der Nachtisch – die Nachtische (= das Dessert)", "emoji": "🍮",
              "tr": ["десерт", "الحلوى (التحلية)", "دسر", "tatlı", "desertul", "ëmbëlsira", "амттан, десерт", "le dessert"] },
            { "de": "der Rotwein – die Rotweine", "emoji": "🍷",
              "tr": ["червоне вино", "النبيذ الأحمر", "شراب قرمز", "kırmızı şarap", "vinul roșu", "vera e kuqe", "улаан дарс", "le vin rouge"] },
            { "de": "das Mineralwasser – die Mineralwasser", "emoji": "🫧",
              "tr": ["мінеральна вода", "المياه المعدنية", "آب معدنی", "maden suyu", "apa minerală", "uji mineral", "рашаан ус", "l’eau minérale"] }
          ]
        }
      ]
    },
    {
      "id": "lieblingsessen",
      "icon": "😋",
      "title": "Was isst du gern? Mahlzeiten und Lieblingsessen",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: gern + Verb (Ich lese gern.) und mögen + Nomen (Ich mag Kuchen.). Neu: die Mahlzeiten, lieber und das Lieblingsessen."
        },
        {
          "type": "words",
          "title": "Die Mahlzeiten",
          "items": [
            { "de": "das Frühstück – zum Frühstück", "emoji": "🍳",
              "tr": ["сніданок – на сніданок", "الفطور – في الفطور", "صبحانه – برای صبحانه", "kahvaltı – kahvaltıda", "micul dejun – la micul dejun", "mëngjesi – për mëngjes", "өглөөний цай – өглөөний цайнд", "le petit-déjeuner – au petit-déjeuner"] },
            { "de": "das Mittagessen – zu Mittag (= zum Mittagessen)", "emoji": "🍲",
              "tr": ["обід – на обід", "الغداء – على الغداء", "ناهار – برای ناهار", "öğle yemeği – öğle yemeğinde", "prânzul – la prânz", "dreka – për drekë", "өдрийн хоол – өдрийн хоолонд", "le déjeuner – au déjeuner"] },
            { "de": "das Abendessen – zu Abend (= zum Abendessen)", "emoji": "🌙",
              "tr": ["вечеря – на вечерю", "العشاء – على العشاء", "شام – برای شام", "akşam yemeği – akşam yemeğinde", "cina – la cină", "darka – për darkë", "оройн хоол – оройн хоолонд", "le dîner – au dîner"] }
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Was isst du gern zum Frühstück? – Zum Frühstück esse ich gern Eier, Brötchen und Käse.", "tag": "du",
              "tr": ["Що ти любиш їсти на сніданок? – На сніданок я люблю їсти яйця, булочки і сир.", "ماذا تحب أن تأكل في الفطور؟ – في الفطور أحب أن آكل البيض والخبز الصغير (البروتشن) والجبن.", "برای صبحانه چه چیزی دوست داری بخوری؟ – برای صبحانه دوست دارم تخم‌مرغ، نان و پنیر بخورم.", "Kahvaltıda ne yemeyi seversin? – Kahvaltıda yumurta, küçük ekmek ve peynir yemeyi severim.", "Ce îți place să mănânci la micul dejun? – La micul dejun îmi place să mănânc ouă, chifle și brânză.", "Çfarë të pëlqen të hash për mëngjes? – Për mëngjes më pëlqen të ha vezë, simite dhe djathë.", "Чи өглөөний цайндаа юу идэх дуртай вэ? – Би өглөөний цайндаа өндөг, боов, бяслаг идэх дуртай.", "Qu’est-ce que tu aimes manger au petit-déjeuner ? – Au petit-déjeuner, j’aime manger des œufs, des petits pains et du fromage."] },
            { "de": "Was ist dein Lieblingsessen? = Was isst du am liebsten?", "tag": "du",
              "tr": ["Яка твоя улюблена страва? = Що ти найбільше любиш їсти?", "ما أكلتك المفضلة؟ = ماذا تحب أن تأكل أكثر من أي شيء؟", "غذای مورد علاقه‌ات چیست؟ = بیشتر از همه چه چیزی دوست داری بخوری؟", "En sevdiğin yemek ne? = En çok ne yemeyi seversin?", "Care este mâncarea ta preferată? = Ce îți place cel mai mult să mănânci?", "Cili është ushqimi yt i preferuar? = Çfarë të pëlqen më shumë të hash?", "Чиний хамгийн дуртай хоол юу вэ? = Чи юу идэх хамгийн их дуртай вэ?", "Quel est ton plat préféré ? = Qu’est-ce que tu préfères manger ?"] },
            { "de": "Mein Lieblingsessen ist Fleisch mit Kartoffeln.",
              "tr": ["Моя улюблена страва – м’ясо з картоплею.", "أكلتي المفضلة هي اللحم مع البطاطا.", "غذای مورد علاقه‌ام گوشت با سیب‌زمینی است.", "En sevdiğim yemek patatesli et.", "Mâncarea mea preferată este carne cu cartofi.", "Ushqimi im i preferuar është mish me patate.", "Миний хамгийн дуртай хоол бол төмстэй мах.", "Mon plat préféré, c’est la viande avec des pommes de terre."] },
            { "de": "Ich esse dreimal am Tag.",
              "tr": ["Я їм тричі на день.", "آكل ثلاث مرات في اليوم.", "من روزی سه بار غذا می‌خورم.", "Günde üç kez yemek yerim.", "Mănânc de trei ori pe zi.", "Ha tri herë në ditë.", "Би өдөрт гурван удаа хооллодог.", "Je mange trois fois par jour."] }
          ]
        },
        {
          "type": "rule",
          "title": "gern – lieber – am liebsten",
          "text": "<b>gern</b> = Ich mag das.<br><b>lieber</b> = Ich mag das <b>mehr</b> (ein Vergleich).<br><b>am liebsten</b> = Ich mag das <b>am meisten</b>.<br><b>Lieblings-</b> + Nomen = Das mag ich am meisten: das Lieblingsessen, das Lieblingsgetränk.",
          "tr": [
            "gern = мені це подобається. lieber = мені це подобається більше (порівняння). am liebsten = мені це подобається найбільше. Lieblings- + іменник = те, що я люблю найбільше: das Lieblingsessen (улюблена страва), das Lieblingsgetränk (улюблений напій).",
            "gern = أحب ذلك. lieber = أحب ذلك أكثر (مقارنة). am liebsten = أحب ذلك أكثر من كل شيء. Lieblings- مع اسم = الشيء المفضل عندي: das Lieblingsessen (الأكلة المفضلة)، das Lieblingsgetränk (المشروب المفضل).",
            "gern = این را دوست دارم. lieber = این را بیشتر دوست دارم (مقایسه). am liebsten = این را از همه بیشتر دوست دارم. Lieblings- همراه با اسم = چیزی که از همه بیشتر دوست دارم: das Lieblingsessen (غذای مورد علاقه)، das Lieblingsgetränk (نوشیدنی مورد علاقه).",
            "gern = bunu severim. lieber = bunu daha çok severim (karşılaştırma). am liebsten = bunu en çok severim. Lieblings- + isim = en sevdiğim şey: das Lieblingsessen (en sevdiğim yemek), das Lieblingsgetränk (en sevdiğim içecek).",
            "gern = îmi place. lieber = îmi place mai mult (o comparație). am liebsten = îmi place cel mai mult. Lieblings- + substantiv = ce îmi place cel mai mult: das Lieblingsessen (mâncarea preferată), das Lieblingsgetränk (băutura preferată).",
            "gern = më pëlqen. lieber = më pëlqen më shumë (krahasim). am liebsten = më pëlqen më së shumti. Lieblings- + emër = ajo që më pëlqen më shumë: das Lieblingsessen (ushqimi i preferuar), das Lieblingsgetränk (pija e preferuar).",
            "gern = би үүнд дуртай. lieber = би үүнд илүү дуртай (харьцуулалт). am liebsten = би үүнд хамгийн их дуртай. Lieblings- + нэр үг = миний хамгийн дуртай зүйл: das Lieblingsessen (хамгийн дуртай хоол), das Lieblingsgetränk (хамгийн дуртай ундаа).",
            "gern = j’aime ça. lieber = j’aime ça plus (une comparaison). am liebsten = j’aime ça le plus. Lieblings- + nom = ce que j’aime le plus : das Lieblingsessen (le plat préféré), das Lieblingsgetränk (la boisson préférée)."
          ],
          "table": {
            "head": ["Wie gern?", "Beispiel"],
            "rows": [
              ["gern", "Ich esse <b>gern</b> Reis."],
              ["lieber", "Ich esse <b>lieber</b> Kartoffeln."],
              ["am liebsten", "<b>Am liebsten</b> esse ich Fisch."]
            ]
          }
        },
        {
          "type": "words",
          "title": "Sehr gern oder nicht gern?",
          "items": [
            { "de": "sehr gern",
              "tr": ["дуже охоче, дуже люблю", "بكل سرور، أحب ذلك كثيرًا", "خیلی دوست دارم", "seve seve, çok severim", "foarte mult, cu mare plăcere", "shumë me qejf", "маш их дуртай", "très volontiers, j’adore"] },
            { "de": "nicht gern",
              "tr": ["неохоче, не люблю", "لا أحب", "دوست ندارم", "pek sevmem, isteksizce", "nu prea îmi place", "jo me qejf", "дургүй", "je n’aime pas"] },
            { "de": "nichts – Abends esse ich nichts.",
              "tr": ["нічого – Увечері я нічого не їм.", "لا شيء – في المساء لا آكل شيئًا.", "هیچ چیز – شب‌ها هیچ چیز نمی‌خورم.", "hiçbir şey – Akşamları hiçbir şey yemem.", "nimic – Seara nu mănânc nimic.", "asgjë – Në mbrëmje nuk ha asgjë.", "юу ч (үгүй) – Би орой юу ч иддэггүй.", "rien – Le soir, je ne mange rien."] }
          ]
        }
      ]
    },
    {
      "id": "grammatik",
      "icon": "🧩",
      "title": "Grammatik: Akkusativ, nehmen und essen, Satzbau",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-27/\">Tag 4</a> und <a href=\"/kurstagebuch/2026-12-03/\">Tag 5</a>: der Akkusativ – nur <b>der</b> wird <b>den</b> (einen, keinen). <b>das</b> und <b>die</b> bleiben gleich. Neu: Das gilt auch für kochen, finden, holen und den Tisch decken."
        },
        {
          "type": "table",
          "title": "Akkusativ beim Essen",
          "head": ["Nominativ", "Akkusativ"],
          "rows": [
            ["der Tisch", "Ich decke <b>den</b> Tisch.<br>(einen / keinen Tisch)"],
            ["das Brot", "Ich finde das Brot super.<br>(ein / kein Brot)"],
            ["die Suppe", "Wir kochen die Suppe.<br>(eine / keine Suppe)"],
            ["die Getränke (Plural)", "Ich hole die Getränke.<br>(– / keine Getränke)"]
          ]
        },
        {
          "type": "rule",
          "title": "nehmen und essen: e → i bei du und er / sie",
          "text": "Wie bei helfen (Tag 3): Bei <b>du</b> und <b>er / es / sie</b> wird <b>e → i</b>.<br>Achtung: <b>nehmen</b> → du <b>nimmst</b>, er <b>nimmt</b> (mit <b>mm</b>, ohne h).<br><b>essen</b> → du <b>isst</b>, er <b>isst</b> (gleiche Form).<br>mögen kennen wir schon: ich mag, du magst, er mag (Tag 1).",
          "tr": [
            "Як у дієслові helfen (день 3): у формах du та er / es / sie e змінюється на i. Увага: nehmen (брати) – du nimmst, er nimmt (з mm, без h). essen (їсти) – du isst, er isst (однакова форма). mögen (любити) ми вже знаємо: ich mag, du magst, er mag (день 1).",
            "مثل helfen (اليوم 3): مع du و er / es / sie يتغير e إلى i. انتبه: nehmen (يأخذ) يصبح du nimmst و er nimmt (بحرفي mm وبدون h). essen (يأكل) يصبح du isst و er isst (نفس الشكل). الفعل mögen (يحب) نعرفه من قبل: ich mag و du magst و er mag (اليوم 1).",
            "مثل helfen (روز 3): در du و er / es / sie حرف e به i تبدیل می‌شود. توجه: nehmen (برداشتن، گرفتن) می‌شود du nimmst و er nimmt (با mm و بدون h). essen (خوردن) می‌شود du isst و er isst (شکل یکسان). فعل mögen (دوست داشتن) را از قبل می‌شناسیم: ich mag، du magst، er mag (روز 1).",
            "helfen fiilinde olduğu gibi (3. gün): du ve er / es / sie ile e, i olur. Dikkat: nehmen (almak) – du nimmst, er nimmt (mm ile, h olmadan). essen (yemek) – du isst, er isst (aynı biçim). mögen (sevmek) fiilini zaten biliyoruz: ich mag, du magst, er mag (1. gün).",
            "Ca la helfen (ziua 3): la du și er / es / sie, e devine i. Atenție: nehmen (a lua) – du nimmst, er nimmt (cu mm, fără h). essen (a mânca) – du isst, er isst (aceeași formă). Verbul mögen (a plăcea) îl știm deja: ich mag, du magst, er mag (ziua 1).",
            "Si te helfen (dita 3): te du dhe er / es / sie, e bëhet i. Kujdes: nehmen (marr) – du nimmst, er nimmt (me mm, pa h). essen (ha) – du isst, er isst (e njëjta formë). Foljen mögen (më pëlqen) e njohim tashmë: ich mag, du magst, er mag (dita 1).",
            "helfen үйл үгтэй адил (3 дахь өдөр): du болон er / es / sie-д e нь i болно. Анхаар: nehmen (авах) – du nimmst, er nimmt (mm-тэй, h-гүй). essen (идэх) – du isst, er isst (ижил хэлбэр). mögen (дуртай байх) үйл үгийг бид мэднэ: ich mag, du magst, er mag (1 дэх өдөр).",
            "Comme pour helfen (jour 3) : avec du et er / es / sie, le e devient i. Attention : nehmen (prendre) donne du nimmst, er nimmt (avec mm, sans h). essen (manger) donne du isst, er isst (même forme). Le verbe mögen (aimer) est déjà connu : ich mag, du magst, er mag (jour 1)."
          ],
          "table": {
            "head": ["Person", "nehmen", "essen"],
            "rows": [
              ["ich", "nehme", "esse"],
              ["du", "n<b>imm</b>st", "<b>i</b>sst"],
              ["er / es / sie", "n<b>imm</b>t", "<b>i</b>sst"],
              ["wir", "nehmen", "essen"],
              ["ihr", "nehmt", "esst"],
              ["sie / Sie", "nehmen", "essen"]
            ]
          }
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Du esst gern Fisch.", "right": "Du isst gern Fisch.", "why": "du → isst (e → i)" },
            { "wrong": "Er nehmt den Salat.", "right": "Er nimmt den Salat.", "why": "er → nimmt (mit mm)" }
          ]
        },
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: Das Verb steht auf Platz 2. Neu: Auch das Essen (Akkusativ) kann auf Platz 1 stehen."
        },
        {
          "type": "rule",
          "title": "Satzbau: Das Essen auf Platz 1",
          "text": "Man kann das Essen auf <b>Platz 1</b> stellen. Das Verb bleibt auf <b>Platz 2</b>. Das Subjekt (ich, Ali …) steht dann <b>nach</b> dem Verb.",
          "tr": [
            "Їжу можна поставити на 1-ше місце. Дієслово залишається на 2-му місці. Підмет (ich, Ali …) тоді стоїть після дієслова.",
            "يمكن وضع الطعام في المكان الأول. يبقى الفعل في المكان الثاني. ويأتي الفاعل (ich و Ali …) بعد الفعل.",
            "می‌توان غذا را در جایگاه اول گذاشت. فعل در جایگاه دوم می‌ماند. فاعل (ich، Ali …) آن‌وقت بعد از فعل می‌آید.",
            "Yiyeceği 1. sıraya koyabiliriz. Fiil 2. sırada kalır. Özne (ich, Ali …) o zaman fiilden sonra gelir.",
            "Mâncarea poate sta pe locul 1. Verbul rămâne pe locul 2. Subiectul (ich, Ali …) stă atunci după verb.",
            "Ushqimin mund ta vendosim në vendin e 1-rë. Folja mbetet në vendin e 2-të. Kryefjala (ich, Ali …) qëndron atëherë pas foljes.",
            "Хоолыг 1-р байранд тавьж болно. Үйл үг 2-р байрандаа үлдэнэ. Үйлдэгч (ich, Ali …) тэгэхэд үйл үгийн дараа орно.",
            "On peut mettre l’aliment en position 1. Le verbe reste en position 2. Le sujet (ich, Ali …) se place alors après le verbe."
          ],
          "table": {
            "head": ["Platz 1", "Platz 2", "…"],
            "rows": [
              ["Ich", "<b>mag</b>", "Äpfel sehr gern."],
              ["Äpfel", "<b>mag</b>", "ich sehr gern."],
              ["Fleisch", "<b>isst</b>", "Ali nicht gern."]
            ]
          }
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Äpfel ich mag sehr gern.", "right": "Äpfel mag ich sehr gern.", "why": "Das Verb steht immer auf Platz 2." }
          ]
        }
      ]
    },
    {
      "id": "einkaufen",
      "icon": "🛒",
      "title": "Einkaufen: Kilo, Gramm und „Ich hätte gern …“",
      "blocks": [
        {
          "type": "words",
          "items": [
            { "de": "der Kunde – die Kundin",
              "tr": ["покупець, клієнт – покупниця, клієнтка", "الزبون – الزبونة", "مشتری (مرد) – مشتری (زن)", "müşteri (erkek) – müşteri (kadın)", "clientul – clienta", "klienti – klientja", "үйлчлүүлэгч (эрэгтэй) – үйлчлүүлэгч (эмэгтэй)", "le client – la cliente"] },
            { "de": "das Kilo – zwei Kilo (= das Kilogramm, kg)",
              "tr": ["кілограм – два кілограми", "الكيلو – كيلوان", "کیلو – دو کیلو", "kilo – iki kilo", "kilogramul – două kilograme", "kilogrami – dy kilogramë", "килограмм – хоёр килограмм", "le kilo – deux kilos"] },
            { "de": "das Gramm – 100 Gramm (g)",
              "tr": ["грам – 100 грамів", "الغرام – 100 غرام", "گرم – 100 گرم", "gram – 100 gram", "gramul – 100 de grame", "grami – 100 gramë", "грамм – 100 грамм", "le gramme – 100 grammes"] }
          ]
        },
        {
          "type": "text",
          "text": "Wiederholung: der Verkäufer / die Verkäuferin (<a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>) und: Nach einer Menge steht das Nomen ohne Artikel – eine Tasse Tee (<a href=\"/kurstagebuch/2026-12-03/\">Tag 5</a>). Genauso: drei Kilo Orangen, 250 Gramm Butter. Kilo und Gramm bekommen im Plural <b>kein -s</b>: zwei Kilo (nicht: zwei Kilos)."
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Was hätten Sie gern? (= Was möchten Sie?)", "tag": "Sie",
              "tr": ["Що б ви хотіли? (= Що ви бажаєте?)", "ماذا تودّ أن تشتري؟ (= ماذا تريد؟)", "چه میل دارید؟ (= چه می‌خواهید؟)", "Ne arzu edersiniz? (= Ne istersiniz?)", "Ce ați dori? (= Ce doriți?)", "Çfarë do të dëshironit? (= Çfarë dëshironi?)", "Танд юу хэрэгтэй вэ? (= Та юу авах вэ?)", "Qu’est-ce que vous désirez ? (= Que voulez-vous ?)"] },
            { "de": "Ich hätte gern zwei Kilo Kartoffeln.",
              "tr": ["Я хотів би (хотіла б) два кілограми картоплі.", "أودّ كيلوين من البطاطا.", "دو کیلو سیب‌زمینی می‌خواستم.", "İki kilo patates rica ediyorum.", "Aș dori două kilograme de cartofi.", "Do të doja dy kilogramë patate.", "Би хоёр килограмм төмс авмаар байна.", "Je voudrais deux kilos de pommes de terre."] },
            { "de": "Noch etwas?",
              "tr": ["Щось іще?", "شيء آخر؟", "چیز دیگری؟", "Başka bir şey?", "Altceva?", "Diçka tjetër?", "Өөр юм авах уу?", "Autre chose ?"] },
            { "de": "Ist das alles? (= War’s das?) – Ja, das ist alles. (= Ja, das war’s.)",
              "tr": ["Це все? – Так, це все.", "هل هذا كل شيء؟ – نعم، هذا كل شيء.", "همین بود؟ – بله، همین بود.", "Hepsi bu mu? – Evet, hepsi bu.", "Asta e tot? – Da, asta e tot.", "A është kjo e gjitha? – Po, kjo është e gjitha.", "Энэ бүгд үү? – Тийм, энэ бүгд.", "C’est tout ? – Oui, c’est tout."] }
          ]
        },
        {
          "type": "rule",
          "title": "Ich hätte gern … = höflich",
          "text": "<b>Ich hätte gern …</b> ist sehr höflich. Es bedeutet: <b>Ich möchte …</b> (nicht: ich will). Man sagt es im Geschäft, auf dem Markt und im Café. Wir lernen es als <b>festen Satz</b> – die Grammatik dazu kommt später.",
          "tr": [
            "Ich hätte gern … – це дуже ввічливо. Значення: Ich möchte … (я хотів би), а не ich will (я хочу). Так кажуть у магазині, на ринку і в кафе. Ми вивчаємо це як сталий вислів – граматика буде пізніше.",
            "Ich hätte gern … عبارة مهذبة جدًا. معناها: Ich möchte … (أودّ)، وليس ich will (أريد). نقولها في المحل وفي السوق وفي المقهى. نتعلمها كجملة ثابتة، والقاعدة تأتي لاحقًا.",
            "Ich hätte gern … خیلی مؤدبانه است. معنی‌اش Ich möchte … (مایلم) است، نه ich will (می‌خواهم). آن را در مغازه، بازار و کافه می‌گوییم. آن را به‌عنوان یک جملهٔ ثابت یاد می‌گیریم؛ دستورش بعداً می‌آید.",
            "Ich hätte gern … çok kibar bir ifadedir. Anlamı: Ich möchte … (… isterdim), ich will (istiyorum) değil. Dükkânda, pazarda ve kafede söylenir. Bunu kalıp bir cümle olarak öğreniyoruz, dilbilgisi daha sonra gelecek.",
            "Ich hätte gern … este foarte politicos. Înseamnă: Ich möchte … (aș dori), nu ich will (vreau). Se spune în magazin, la piață și la cafenea. O învățăm ca expresie fixă – gramatica vine mai târziu.",
            "Ich hätte gern … është shumë e sjellshme. Do të thotë: Ich möchte … (do të doja), jo ich will (dua). E themi në dyqan, në treg dhe në kafe. E mësojmë si shprehje të gatshme – gramatika vjen më vonë.",
            "Ich hätte gern … бол маш эелдэг хэллэг. Утга нь: Ich möchte … (авмаар байна), ich will (авна) биш. Дэлгүүр, зах, кафед хэлдэг. Үүнийг тогтсон хэллэг болгож сурна – дүрмийг нь дараа үзнэ.",
            "Ich hätte gern … est très poli. Cela veut dire : Ich möchte … (je voudrais), pas ich will (je veux). On le dit au magasin, au marché et au café. Nous l’apprenons comme une expression toute faite – la grammaire viendra plus tard."
          ]
        }
      ]
    },
    {
      "id": "markt",
      "icon": "🧺",
      "title": "Wo kaufen Sie ein? Supermarkt oder Markt",
      "blocks": [
        {
          "type": "phrases",
          "items": [
            { "de": "Wo kaufen Sie ein? – Ich kaufe lieber im Supermarkt ein.", "tag": "Sie",
              "tr": ["Де ви робите покупки? – Мені більше подобається купувати в супермаркеті.", "أين تتسوّق؟ – أفضّل أن أتسوّق في السوبرماركت.", "کجا خرید می‌کنید؟ – ترجیح می‌دهم از سوپرمارکت خرید کنم.", "Nereden alışveriş yapıyorsunuz? – Süpermarketten alışveriş yapmayı tercih ederim.", "Unde faceți cumpărături? – Prefer să fac cumpărături la supermarket.", "Ku bëni pazar? – Preferoj të bëj pazar në supermarket.", "Та хаанаас худалдан авалт хийдэг вэ? – Би супермаркетаас авах илүү дуртай.", "Où faites-vous vos courses ? – Je préfère faire mes courses au supermarché."] },
            { "de": "Ich kaufe Fleisch und Fisch auf dem Markt.",
              "tr": ["М’ясо і рибу я купую на ринку.", "أشتري اللحم والسمك من السوق.", "گوشت و ماهی را از بازار می‌خرم.", "Eti ve balığı pazardan alırım.", "Cumpăr carne și pește de la piață.", "Mishin dhe peshkun i blej në treg.", "Би мах, загасаа захаас авдаг.", "J’achète la viande et le poisson au marché."] },
            { "de": "Warum? – Die Qualität ist besser.",
              "tr": ["Чому? – Якість краща.", "لماذا؟ – الجودة أفضل.", "چرا؟ – کیفیت بهتر است.", "Neden? – Kalite daha iyi.", "De ce? – Calitatea este mai bună.", "Pse? – Cilësia është më e mirë.", "Яагаад? – Чанар нь илүү сайн.", "Pourquoi ? – La qualité est meilleure."] }
          ]
        },
        {
          "type": "words",
          "title": "Supermarkt oder Markt?",
          "items": [
            { "de": "der Supermarkt – die Supermärkte",
              "tr": ["супермаркет", "السوبرماركت", "سوپرمارکت", "süpermarket", "supermarketul", "supermarketi", "супермаркет", "le supermarché"] },
            { "de": "der Markt – die Märkte",
              "tr": ["ринок, базар", "السوق", "بازار", "pazar", "piața", "tregu", "зах", "le marché"] },
            { "de": "praktisch (= bequem)",
              "tr": ["практичний, зручний", "عملي (= مريح)", "کاربردی (= راحت)", "pratik (= rahat, kullanışlı)", "practic (= comod)", "praktik (= i përshtatshëm)", "тохиромжтой (= эвтэйхэн)", "pratique (= commode)"] },
            { "de": "günstig (= nicht teuer)",
              "tr": ["недорогий, вигідний", "رخيص (= غير غالٍ)", "ارزان (= گران نیست)", "uygun fiyatlı (= pahalı değil)", "ieftin, avantajos (= nu e scump)", "i lirë (= jo i shtrenjtë)", "хямд (= үнэтэй биш)", "bon marché (= pas cher)"] },
            { "de": "die Auswahl – eine große Auswahl",
              "tr": ["вибір – великий вибір", "الاختيار – تشكيلة كبيرة", "انتخاب، تنوع – تنوع زیاد", "seçenek – geniş seçenek", "selecția, oferta – o selecție mare", "zgjedhja – një zgjedhje e madhe", "сонголт – их сонголт", "le choix – un grand choix"] },
            { "de": "regional (= aus der Region)",
              "tr": ["регіональний (= з нашого регіону)", "محلي (= من المنطقة)", "محلی (= از همین منطقه)", "yöresel (= bölgeden)", "regional (= din zonă)", "rajonal (= nga zona)", "орон нутгийн (= энэ бүс нутгийн)", "régional (= de la région)"] },
            { "de": "das Lebensmittel – die Lebensmittel",
              "tr": ["продукт харчування – продукти", "المادة الغذائية – المواد الغذائية", "مادهٔ غذایی – مواد غذایی", "yiyecek – yiyecekler, gıdalar", "alimentul – alimentele", "ushqimi – ushqimet", "хүнсний бүтээгдэхүүн – хүнс", "l’aliment – les aliments"] },
            { "de": "frisch – Die Lebensmittel sind frisch.",
              "tr": ["свіжий – Продукти свіжі.", "طازج – المواد الغذائية طازجة.", "تازه – مواد غذایی تازه هستند.", "taze – Yiyecekler taze.", "proaspăt – Alimentele sunt proaspete.", "i freskët – Ushqimet janë të freskëta.", "шинэ – Хүнс шинэхэн байна.", "frais – Les aliments sont frais."] }
          ]
        }
      ]
    },
    {
      "id": "einladung",
      "icon": "✉️",
      "title": "Einladung, Gäste und den Tisch decken",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-12-03/\">Tag 5</a>: das Messer, die Gabel, der Löffel, das Besteck, die Serviette, der Teller, das Glas."
        },
        {
          "type": "words",
          "items": [
            { "de": "die Einladung – die Einladungen", "emoji": "✉️",
              "tr": ["запрошення", "الدعوة", "دعوت", "davet", "invitația", "ftesa", "урилга", "l’invitation"] },
            { "de": "der Gast – die Gäste", "emoji": "👥",
              "tr": ["гість – гості", "الضيف – الضيوف", "مهمان – مهمان‌ها", "misafir – misafirler", "oaspetele – oaspeții", "mysafiri – mysafirët", "зочин – зочид", "l’invité – les invités"] },
            { "de": "die Blume – die Blumen", "emoji": "💐",
              "tr": ["квітка – квіти", "الزهرة – الزهور", "گل – گل‌ها", "çiçek – çiçekler", "floarea – florile", "lulja – lulet", "цэцэг – цэцгүүд", "la fleur – les fleurs"] },
            { "de": "den Tisch decken – Wer deckt heute den Tisch?", "emoji": "🍴",
              "tr": ["накривати на стіл – Хто сьогодні накриває на стіл?", "يُجهّز المائدة – مَن يُجهّز المائدة اليوم؟", "میز را چیدن – امروز چه کسی میز را می‌چیند؟", "sofrayı kurmak – Bugün sofrayı kim kuruyor?", "a pune masa – Cine pune masa azi?", "shtroj tryezën – Kush e shtron tryezën sot?", "ширээ засах – Өнөөдөр хэн ширээ засах вэ?", "mettre la table – Qui met la table aujourd’hui ?"] },
            { "de": "links / rechts – Die Gabel liegt links.", "emoji": "⬅️",
              "tr": ["ліворуч / праворуч – Виделка лежить ліворуч.", "على اليسار / على اليمين – الشوكة على اليسار.", "چپ / راست – چنگال سمت چپ است.", "solda / sağda – Çatal solda duruyor.", "în stânga / în dreapta – Furculița este în stânga.", "majtas / djathtas – Piruni është majtas.", "зүүн / баруун – Сэрээ зүүн талд байна.", "à gauche / à droite – La fourchette est à gauche."] },
            { "de": "holen – Ich hole schnell die Gläser.", "emoji": "🏃",
              "tr": ["приносити, сходити по щось – Я швидко принесу склянки.", "يُحضِر – سأُحضر الكؤوس بسرعة.", "آوردن – زود لیوان‌ها را می‌آورم.", "getirmek – Bardakları hemen getiriyorum.", "a aduce – Aduc repede paharele.", "sjell – Po i sjell shpejt gotat.", "авчрах – Би шилэн аягануудыг хурдан авчирна.", "aller chercher – Je vais vite chercher les verres."] },
            { "de": "mitbringen – Bringst du einen Obstsalat mit?", "emoji": "🎁",
              "tr": ["приносити з собою – Принесеш фруктовий салат?", "يُحضِر معه – هل تُحضر معك سلطة فواكه؟", "با خود آوردن – سالاد میوه با خودت می‌آوری؟", "yanında getirmek – Meyve salatası getirir misin?", "a aduce (cu sine) – Aduci o salată de fructe?", "sjell me vete – A sjell ti një sallatë me fruta?", "авч ирэх – Чи жимсний салат авчрах уу?", "apporter – Tu apportes une salade de fruits ?"] }
          ]
        }
      ]
    },
    {
      "id": "komplimente",
      "icon": "👍",
      "title": "Beim Essen: Komplimente und Dank",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung: Guten Appetit! (<a href=\"/kurstagebuch/2026-11-20/\">Tag 2</a>), Danke, gleichfalls!, lecker und Schmeckt dir die Suppe? (<a href=\"/kurstagebuch/2026-12-03/\">Tag 5</a>). Neu: mehr Komplimente."
        },
        {
          "type": "words",
          "items": [
            { "de": "fantastisch = spitze = super",
              "tr": ["фантастично = чудово = супер", "رائع = ممتاز = سوبر", "فوق‌العاده = عالی = سوپر", "harika = mükemmel = süper", "fantastic = grozav = super", "fantastik = shkëlqyeshëm = super", "гайхалтай = шилдэг = супер", "fantastique = génial = super"] }
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Schön, dass Sie da sind!", "tag": "Sie",
              "tr": ["Як добре, що ви прийшли!", "يسعدني أنكم هنا!", "چه خوب که آمدید!", "Gelmenize çok sevindim!", "Ce bine că ați venit!", "Sa mirë që erdhët!", "Таныг ирсэнд баяртай байна!", "Quel plaisir de vous voir !"] },
            { "de": "Vielen Dank für die Einladung!",
              "tr": ["Дуже дякую за запрошення!", "شكرًا جزيلًا على الدعوة!", "خیلی ممنون بابت دعوت!", "Davetiniz için çok teşekkürler!", "Mulțumesc mult pentru invitație!", "Faleminderit shumë për ftesën!", "Урьсанд маш их баярлалаа!", "Merci beaucoup pour l’invitation !"] },
            { "de": "Die Blumen sind für Sie. – Oh, danke! Wie nett!", "tag": "Sie",
              "tr": ["Ці квіти для вас. – О, дякую! Як мило!", "هذه الزهور لك. – شكرًا! ما ألطفك!", "این گل‌ها برای شماست. – اوه، ممنون! چه لطفی!", "Bu çiçekler sizin için. – Aa, teşekkürler! Ne kadar naziksiniz!", "Florile sunt pentru dumneavoastră. – Oh, mulțumesc! Ce drăguț!", "Lulet janë për ju. – Oh, faleminderit! Sa bukur nga ana juaj!", "Энэ цэцэг танд зориулсан. – Өө, баярлалаа! Ямар эелдэг юм бэ!", "Les fleurs sont pour vous. – Oh, merci ! C’est gentil !"] },
            { "de": "Prost!",
              "tr": ["Будьмо!", "في صحتكم!", "به سلامتی!", "Şerefe!", "Noroc!", "Gëzuar!", "Эрүүл мэндийн төлөө!", "Santé !"] },
            { "de": "Wie findest du das Essen? = Schmeckt dir das Essen?", "tag": "du",
              "tr": ["Як тобі їжа? = Тобі смакує?", "ما رأيك في الطعام؟ = هل يعجبك طعم الطعام؟", "نظرت دربارهٔ غذا چیست؟ = از غذا خوشت می‌آید؟", "Yemeği nasıl buldun? = Yemek hoşuna gidiyor mu?", "Cum ți se pare mâncarea? = Îți place mâncarea?", "Si të duket ushqimi? = A të shijon ushqimi?", "Хоол ямар байна? = Хоол амттай байна уу?", "Comment tu trouves le repas ? = Ça te plaît ?"] },
            { "de": "Das ist sehr lecker! Du kochst echt gut.", "tag": "du",
              "tr": ["Це дуже смачно! Ти справді добре готуєш.", "هذا لذيذ جدًا! أنت تطبخ جيدًا حقًا.", "این خیلی خوشمزه است! تو واقعاً خوب آشپزی می‌کنی.", "Bu çok lezzetli! Gerçekten çok güzel yemek yapıyorsun.", "E foarte gustos! Chiar gătești bine.", "Është shumë e shijshme! Ti gatuan vërtet mirë.", "Энэ их амттай байна! Чи үнэхээр сайн хоол хийдэг юм.", "C’est très bon ! Tu cuisines vraiment bien."] },
            { "de": "Danke! Das freut mich.",
              "tr": ["Дякую! Мені приємно.", "شكرًا! هذا يسعدني.", "ممنون! خوشحالم.", "Teşekkürler! Buna sevindim.", "Mulțumesc! Mă bucur.", "Faleminderit! Më vjen mirë.", "Баярлалаа! Би баяртай байна.", "Merci ! Ça me fait plaisir."] }
          ]
        }
      ]
    },
    {
      "id": "vorschlaege",
      "icon": "💡",
      "title": "Vorschläge machen und die Meinung sagen",
      "blocks": [
        {
          "type": "words",
          "items": [
            { "de": "der Vorschlag – die Vorschläge (= die Idee)",
              "tr": ["пропозиція – пропозиції (= ідея)", "الاقتراح – الاقتراحات (= الفكرة)", "پیشنهاد – پیشنهادها (= ایده)", "öneri – öneriler (= fikir)", "propunerea – propunerile (= ideea)", "propozimi – propozimet (= ideja)", "санал – саналууд (= санаа)", "la proposition – les propositions (= l’idée)"] },
            { "de": "vorschlagen (du schlägst vor, er schlägt vor)",
              "tr": ["пропонувати", "يقترح", "پیشنهاد کردن", "önermek", "a propune", "propozoj", "санал болгох", "proposer"] }
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Wir möchten eine Party machen. Was schlägst du vor?", "tag": "du",
              "tr": ["Ми хочемо влаштувати вечірку. Що ти пропонуєш?", "نريد أن نقيم حفلة. ماذا تقترح؟", "ما می‌خواهیم یک مهمانی بگیریم. تو چه پیشنهادی داری؟", "Bir parti yapmak istiyoruz. Ne önerirsin?", "Vrem să facem o petrecere. Ce propui?", "Duam të bëjmë një festë. Çfarë propozon?", "Бид үдэшлэг хиймээр байна. Чи юу санал болгох вэ?", "Nous voulons faire une fête. Qu’est-ce que tu proposes ?"] },
            { "de": "Ich schlage vor: Wir feiern am Samstag.",
              "tr": ["Я пропоную: святкуймо в суботу.", "أقترح: نحتفل يوم السبت.", "پیشنهاد می‌کنم: شنبه جشن بگیریم.", "Önerim şu: Cumartesi kutlayalım.", "Propun: sărbătorim sâmbătă.", "Propozoj: festojmë të shtunën.", "Би санал болгож байна: бид бямба гарагт тэмдэглэе.", "Je propose : on fait la fête samedi."] },
            { "de": "Passt dir das? (= Ist das gut für dich?) – Ja, das passt.", "tag": "du",
              "tr": ["Тобі це підходить? (= Тобі так зручно?) – Так, підходить.", "هل هذا يناسبك؟ (= هل هذا جيد لك؟) – نعم، يناسبني.", "این برایت مناسب است؟ (= برایت خوب است؟) – بله، مناسب است.", "Bu sana uyar mı? (= Senin için iyi mi?) – Evet, uyar.", "Îți convine? (= E bine pentru tine?) – Da, îmi convine.", "A të përshtatet? (= A është mirë për ty?) – Po, më përshtatet.", "Энэ чамд тохирох уу? (= Чамд зүгээр үү?) – Тийм, тохирно.", "Ça te va ? (= C’est bien pour toi ?) – Oui, ça me va."] },
            { "de": "Wie findest du meine Idee? = Was meinst du dazu?", "tag": "du",
              "tr": ["Як тобі моя ідея? = Що ти про це думаєш?", "ما رأيك في فكرتي؟ = ماذا تقول في ذلك؟", "نظرت دربارهٔ ایده‌ام چیست؟ = تو در این باره چه فکر می‌کنی؟", "Fikrimi nasıl buluyorsun? = Bu konuda ne düşünüyorsun?", "Cum ți se pare ideea mea? = Ce părere ai?", "Si të duket ideja ime? = Çfarë mendon për këtë?", "Миний санаа чамд ямар санагдаж байна? = Чи үүнд юу гэж бодож байна?", "Comment tu trouves mon idée ? = Qu’est-ce que tu en penses ?"] },
            { "de": "Ich finde das gut. / Ich finde das nicht so gut.",
              "tr": ["Мені це подобається. / Мені це не дуже подобається.", "أجد ذلك جيدًا. / لا أجد ذلك جيدًا جدًا.", "به نظرم خوب است. / به نظرم خیلی خوب نیست.", "Bence bu iyi. / Bence bu pek iyi değil.", "Mi se pare bine. / Nu mi se pare prea bine.", "Më duket mirë. / Nuk më duket aq mirë.", "Миний бодлоор сайн байна. / Миний бодлоор тийм ч сайн биш.", "Je trouve ça bien. / Je ne trouve pas ça très bien."] },
            { "de": "Ich denke, das ist eine gute Idee.",
              "tr": ["Я думаю, це добра ідея.", "أعتقد أن هذه فكرة جيدة.", "فکر می‌کنم این ایدهٔ خوبی است.", "Bence bu iyi bir fikir.", "Cred că este o idee bună.", "Mendoj se është një ide e mirë.", "Энэ сайн санаа гэж би бодож байна.", "Je pense que c’est une bonne idée."] },
            { "de": "Ich habe eine andere Idee.",
              "tr": ["У мене є інша ідея.", "لديّ فكرة أخرى.", "من یک ایدهٔ دیگر دارم.", "Başka bir fikrim var.", "Am o altă idee.", "Kam një ide tjetër.", "Надад өөр санаа байна.", "J’ai une autre idée."] },
            { "de": "Mir gefällt dein Vorschlag, aber am Sonntag wäre es besser.", "tag": "du",
              "tr": ["Мені подобається твоя пропозиція, але в неділю було б краще.", "يعجبني اقتراحك، لكن يوم الأحد سيكون أفضل.", "پیشنهادت را دوست دارم، اما یکشنبه بهتر می‌شد.", "Önerini beğendim ama pazar günü daha iyi olur.", "Îmi place propunerea ta, dar duminică ar fi mai bine.", "Më pëlqen propozimi yt, por të dielën do të ishte më mirë.", "Чиний санал надад таалагдаж байна, гэхдээ ням гарагт бол илүү дээр.", "J’aime ta proposition, mais dimanche, ce serait mieux."] }
          ]
        },
        {
          "type": "text",
          "text": "<b>Tipp:</b> <i>am Sonntag wäre es besser</i> lernen wir jetzt als festen Satz – wie <i>Ich hätte gern …</i>. Die Grammatik dazu kommt später."
        }
      ]
    },
    {
      "id": "trennbar",
      "icon": "✂️",
      "title": "einladen, aufräumen, fernsehen: alle Formen",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-12-10/\">Tag 7</a>: trennbare Verben – das Präfix steht am Ende, a → ä und e → ie bei du und er / sie. Neu: alle Personen auf einen Blick."
        },
        {
          "type": "table",
          "title": "Alle Formen",
          "head": ["", "einladen", "aufräumen", "fernsehen"],
          "rows": [
            ["ich", "lade ein", "räume auf", "sehe fern"],
            ["du", "l<b>ä</b>dst ein", "räumst auf", "s<b>ie</b>hst fern"],
            ["er / es / sie", "l<b>ä</b>dt ein", "räumt auf", "s<b>ie</b>ht fern"],
            ["wir", "laden ein", "räumen auf", "sehen fern"],
            ["ihr", "ladet ein", "räumt auf", "seht fern"],
            ["sie / Sie", "laden ein", "räumen auf", "sehen fern"]
          ]
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Ihr lädt Freunde ein.", "right": "Ihr ladet Freunde ein.", "why": "a → ä nur bei du und er / es / sie." }
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Ihr räumt das Zimmer auf.",
              "tr": ["Ви прибираєте кімнату.", "أنتم ترتّبون الغرفة.", "شما اتاق را مرتب می‌کنید.", "Siz odayı topluyorsunuz.", "Voi faceți ordine în cameră.", "Ju e rregulloni dhomën.", "Та нар өрөөгөө цэгцэлж байна.", "Vous rangez la chambre."] },
            { "de": "Lädst du deine Freunde am Samstag ein?", "tag": "du",
              "tr": ["Ти запрошуєш своїх друзів у суботу?", "هل تدعو أصدقاءك يوم السبت؟", "آیا شنبه دوستانت را دعوت می‌کنی؟", "Cumartesi arkadaşlarını davet ediyor musun?", "Îți inviți prietenii sâmbătă?", "A i fton miqtë e tu të shtunën?", "Чи бямба гарагт найзуудаа урих уу?", "Tu invites tes amis samedi ?"] }
          ]
        }
      ]
    },
    {
      "id": "fragen",
      "icon": "❓",
      "title": "Fragen: Ja/Nein-Frage, W-Frage, wer und wen",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: Ja/Nein-Frage – das Verb steht auf Platz 1. W-Frage – das Verb steht auf Platz 2. Neu: offene und geschlossene Fragen, mehr Fragewörter und wer oder wen."
        },
        {
          "type": "words",
          "title": "Mehr Fragewörter",
          "items": [
            { "de": "wann? – Wann fängt der Kurs an?",
              "tr": ["коли? – Коли починається курс?", "متى؟ – متى تبدأ الدورة؟", "کی؟ – کلاس کی شروع می‌شود؟", "ne zaman? – Kurs ne zaman başlıyor?", "când? – Când începe cursul?", "kur? – Kur fillon kursi?", "хэзээ? – Сургалт хэзээ эхлэх вэ?", "quand ? – Quand est-ce que le cours commence ?"] },
            { "de": "warum? – Warum kaufst du auf dem Markt ein?",
              "tr": ["чому? – Чому ти купуєш на ринку?", "لماذا؟ – لماذا تتسوّق من السوق؟", "چرا؟ – چرا از بازار خرید می‌کنی؟", "neden? – Neden pazardan alışveriş yapıyorsun?", "de ce? – De ce faci cumpărături la piață?", "pse? – Pse bën pazar në treg?", "яагаад? – Чи яагаад захаас худалдан авдаг вэ?", "pourquoi ? – Pourquoi tu fais tes courses au marché ?"] },
            { "de": "wie lange? – Wie lange dauert der Kurs?",
              "tr": ["як довго? – Як довго триває курс?", "كم من الوقت؟ – كم من الوقت تستغرق الدورة؟", "چه مدت؟ – کلاس چه مدت طول می‌کشد؟", "ne kadar süre? – Kurs ne kadar sürüyor?", "cât timp? – Cât durează cursul?", "sa kohë? – Sa zgjat kursi?", "хэр удаан? – Сургалт хэр удаан үргэлжлэх вэ?", "combien de temps ? – Combien de temps dure le cours ?"] },
            { "de": "wie viel? – Wie viel kostet der Käse? (= Was kostet der Käse?)",
              "tr": ["скільки? – Скільки коштує сир?", "كم؟ – كم سعر الجبن؟", "چقدر؟ – پنیر چند است؟", "ne kadar? – Peynir ne kadar?", "cât? – Cât costă brânza?", "sa? – Sa kushton djathi?", "хэд? – Бяслаг хэд вэ?", "combien ? – Combien coûte le fromage ?"] }
          ]
        },
        {
          "type": "rule",
          "title": "wer oder wen?",
          "text": "<b>wer?</b> fragt nach dem Subjekt (Nominativ). Das Fragewort ist dann auch das Subjekt: <b>Wer kommt mit?</b> – Das Verb steht direkt auf Platz 2.<br><b>wen?</b> fragt nach dem Akkusativ (wie den / einen): <b>Wen rufst du an?</b> – Ich rufe meinen Bruder an.",
          "tr": [
            "wer? (хто?) питає про підмет (називний відмінок). Тоді питальне слово – це і підмет: Wer kommt mit? (Хто піде з нами?) – дієслово стоїть одразу на 2-му місці. wen? (кого? / кому?) питає про знахідний відмінок (як den / einen): Wen rufst du an? (Кому ти телефонуєш?) – Ich rufe meinen Bruder an.",
            "wer? (مَن؟) يسأل عن الفاعل (حالة الرفع). عندها تكون أداة الاستفهام هي الفاعل أيضًا: Wer kommt mit? (مَن يأتي معنا؟) – ويأتي الفعل مباشرة في المكان الثاني. wen? (مَن؟ للمفعول به) يسأل عن حالة النصب (مثل den / einen): Wen rufst du an? (بمن تتصل؟) – Ich rufe meinen Bruder an.",
            "wer? (چه کسی؟) دربارهٔ فاعل می‌پرسد (حالت فاعلی). پس کلمهٔ پرسشی خودش فاعل است: Wer kommt mit? (چه کسی همراه می‌آید؟) – فعل مستقیم در جایگاه دوم می‌آید. wen? (چه کسی را؟) دربارهٔ مفعول می‌پرسد (حالت مفعولی، مثل den / einen): Wen rufst du an? (به چه کسی زنگ می‌زنی؟) – Ich rufe meinen Bruder an.",
            "wer? (kim?) özneyi sorar (yalın hâl). O zaman soru kelimesi aynı zamanda öznedir: Wer kommt mit? (Kim bizimle geliyor?) – Fiil doğrudan 2. sıradadır. wen? (kimi?) belirtme hâlini sorar (den / einen gibi): Wen rufst du an? (Kimi arıyorsun?) – Ich rufe meinen Bruder an.",
            "wer? (cine?) întreabă de subiect (nominativ). Atunci cuvântul interogativ este și subiectul: Wer kommt mit? (Cine vine cu noi?) – verbul stă direct pe locul 2. wen? (pe cine?) întreabă de acuzativ (ca den / einen): Wen rufst du an? (Pe cine suni?) – Ich rufe meinen Bruder an.",
            "wer? (kush?) pyet për kryefjalën (rasa emërore). Atëherë fjala pyetëse është edhe kryefjala: Wer kommt mit? (Kush vjen me ne?) – folja qëndron direkt në vendin e 2-të. wen? (kë?) pyet për kallëzoren (si den / einen): Wen rufst du an? (Kë po telefonon?) – Ich rufe meinen Bruder an.",
            "wer? (хэн?) үйлдэгчийг асууна (нэрлэхийн тийн ялгал). Тэгэхэд асуух үг өөрөө үйлдэгч болно: Wer kommt mit? (Хэн хамт явах вэ?) – үйл үг шууд 2-р байранд орно. wen? (хэнийг?) заахын тийн ялгалыг асууна (den / einen шиг): Wen rufst du an? (Чи хэн рүү залгах вэ?) – Ich rufe meinen Bruder an.",
            "wer? (qui ?) demande le sujet (nominatif). Le mot interrogatif est alors aussi le sujet : Wer kommt mit? (Qui vient avec nous ?) – le verbe est directement en position 2. wen? (qui ? – complément d’objet) demande l’accusatif (comme den / einen) : Wen rufst du an? (Qui est-ce que tu appelles ?) – Ich rufe meinen Bruder an."
          ]
        },
        {
          "type": "rule",
          "title": "Was ist das? – Wer ist das?",
          "text": "Die Frage steht <b>immer im Singular</b>: Was <b>ist</b> das? Wer <b>ist</b> das?<br>Die Antwort kann Plural sein: Das <b>sind</b> …",
          "tr": [
            "Питання завжди в однині: Was ist das? (Що це?) Wer ist das? (Хто це?) Відповідь може бути в множині: Das sind … (Це …).",
            "السؤال دائمًا بصيغة المفرد: Was ist das? (ما هذا؟) و Wer ist das? (من هذا؟). أما الجواب فيمكن أن يكون بصيغة الجمع: Das sind … (هؤلاء / هذه …).",
            "سؤال همیشه مفرد است: Was ist das? (این چیست؟) Wer ist das? (این کیست؟) جواب می‌تواند جمع باشد: Das sind … (این‌ها … هستند).",
            "Soru her zaman tekildir: Was ist das? (Bu ne?) Wer ist das? (Bu kim?) Cevap çoğul olabilir: Das sind … (Bunlar …).",
            "Întrebarea este mereu la singular: Was ist das? (Ce este asta?) Wer ist das? (Cine este?) Răspunsul poate fi la plural: Das sind … (Aceștia / Acestea sunt …).",
            "Pyetja është gjithmonë në njëjës: Was ist das? (Çfarë është kjo?) Wer ist das? (Kush është?) Përgjigjja mund të jetë në shumës: Das sind … (Këta / Këto janë …).",
            "Асуулт үргэлж ганц тоонд байна: Was ist das? (Энэ юу вэ?) Wer ist das? (Энэ хэн бэ?) Хариулт олон тоонд байж болно: Das sind … (Эдгээр бол …).",
            "La question est toujours au singulier : Was ist das? (Qu’est-ce que c’est ?) Wer ist das? (Qui est-ce ?) La réponse peut être au pluriel : Das sind … (Ce sont …)."
          ],
          "table": {
            "head": ["Frage", "Antwort"],
            "rows": [
              ["Wer <b>ist</b> das?", "Das <b>sind</b> meine Kinder."],
              ["Was <b>ist</b> das?", "Das <b>sind</b> Bücher."]
            ]
          }
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Wer sind das?", "right": "Wer ist das?", "why": "Die Frage steht im Singular – auch bei mehreren Personen." }
          ]
        },
        {
          "type": "rule",
          "title": "Offene und geschlossene Fragen",
          "text": "<b>Ja/Nein-Frage</b> = geschlossene Frage: Die Antwort ist <b>Ja</b> oder <b>Nein</b>.<br><b>W-Frage</b> = offene Frage: Die Antwort ist eine <b>Information</b> (ein Ort, eine Zeit, eine Person …).<br>Aus einem Satz kann man beide Fragen machen.",
          "tr": [
            "Питання «так / ні» = закрите питання: відповідь – «так» або «ні». W-питання = відкрите питання: відповідь – це інформація (місце, час, людина …). З одного речення можна зробити обидва питання.",
            "سؤال نعم / لا = سؤال مغلق: الجواب نعم أو لا. سؤال W = سؤال مفتوح: الجواب معلومة (مكان، وقت، شخص …). من جملة واحدة يمكن أن نصنع السؤالين.",
            "سؤال بله / خیر = سؤال بسته: جواب بله یا خیر است. سؤال W = سؤال باز: جواب یک اطلاع است (مثلاً مکان، زمان، شخص …). از یک جمله می‌توان هر دو سؤال را ساخت.",
            "Evet / hayır sorusu = kapalı soru: Cevap evet ya da hayırdır. W-sorusu = açık soru: Cevap bir bilgidir (bir yer, bir zaman, bir kişi …). Bir cümleden iki soruyu da yapabiliriz.",
            "Întrebarea da / nu = întrebare închisă: răspunsul este da sau nu. Întrebarea W = întrebare deschisă: răspunsul este o informație (un loc, un moment, o persoană …). Dintr-o propoziție putem face ambele întrebări.",
            "Pyetja po / jo = pyetje e mbyllur: përgjigjja është po ose jo. Pyetja W = pyetje e hapur: përgjigjja është një informacion (një vend, një kohë, një person …). Nga një fjali mund të bëjmë të dyja pyetjet.",
            "Тийм / үгүй асуулт = хаалттай асуулт: хариулт нь тийм эсвэл үгүй. W-асуулт = нээлттэй асуулт: хариулт нь мэдээлэл (газар, цаг, хүн …). Нэг өгүүлбэрээс хоёр төрлийн асуултыг хоёуланг нь гаргаж болно.",
            "Question oui / non = question fermée : la réponse est oui ou non. Question en W = question ouverte : la réponse est une information (un lieu, un moment, une personne …). À partir d’une phrase, on peut faire les deux questions."
          ],
          "table": {
            "head": ["Satz", "Ja/Nein-Frage", "W-Frage"],
            "rows": [
              ["Du wohnst<br>in Bonn.", "<b>Wohnst</b> du<br>in Bonn?", "<b>Wo</b> wohnst du?"],
              ["Ali steht<br>am Sonntag<br>früh auf.", "<b>Steht</b> Ali<br>am Sonntag<br>früh auf?", "<b>Wann</b> steht Ali<br>am Sonntag auf?"],
              ["Nina lädt<br>Freunde ein.", "<b>Lädt</b> Nina<br>Freunde ein?", "<b>Wen</b> lädt<br>Nina ein?"]
            ]
          }
        }
      ]
    },
    {
      "id": "artikel",
      "icon": "🎨",
      "title": "Artikel-Regeln: das und die",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-12-04/\">Tag 6</a>: Tipps für <b>der</b> (Endungen, Gruppen, Verb ohne -en) und Verben als Nomen (das Lesen). Neu: Tipps für <b>das</b> und <b>die</b>. Die Tipps gelten <b>meistens</b> – es gibt Ausnahmen (aber: …)."
        },
        {
          "type": "rule",
          "title": "das: Diese Endungen",
          "text": "Nomen mit diesen Endungen haben <b>meistens</b> den Artikel <b>das</b>. Die Ausnahmen stehen in Klammern.",
          "tr": [
            "Іменники з цими закінченнями здебільшого мають артикль das. Винятки – у дужках.",
            "الأسماء التي تنتهي بهذه النهايات تأخذ غالبًا أداة التعريف das. الاستثناءات بين قوسين.",
            "اسم‌هایی که این پایانه‌ها را دارند، بیشتر وقت‌ها حرف تعریف das می‌گیرند. استثناها داخل پرانتز هستند.",
            "Bu eklerle biten isimler çoğunlukla das artikelini alır. İstisnalar parantez içindedir.",
            "Substantivele cu aceste terminații au de obicei articolul das. Excepțiile sunt în paranteză.",
            "Emrat me këto mbaresa kanë zakonisht nyjën das. Përjashtimet janë në kllapa.",
            "Ийм төгсгөлтэй нэр үг ихэвчлэн das (саармаг хүйс) артикльтай байдаг. Үл хамаарах үгс хаалтанд байна.",
            "Les noms avec ces terminaisons ont la plupart du temps l’article das. Les exceptions sont entre parenthèses."
          ],
          "table": {
            "head": ["Endung", "Beispiel", "Endung", "Beispiel"],
            "rows": [
              ["-chen", "das Mäd<b>chen</b>", "-ma", "das Kli<b>ma</b><br>(aber: die Firma)"],
              ["-lein", "das Büch<b>lein</b>", "-tum", "das Wachs<b>tum</b><br>(aber: der Reichtum)"],
              ["-um", "das Muse<b>um</b>", "-ment", "das Instru<b>ment</b><br>(aber: der Moment)"],
              ["-ol", "das Symb<b>ol</b><br>(aber: der Alkohol)", "-o", "das Aut<b>o</b>, das Bür<b>o</b><br>(aber: der Euro)"]
            ]
          }
        },
        {
          "type": "rule",
          "title": "das: Diese Gruppen",
          "text": "Diese Gruppen von Nomen haben <b>meistens</b> den Artikel <b>das</b>.",
          "tr": [
            "Ці групи іменників здебільшого мають артикль das.",
            "هذه المجموعات من الأسماء تأخذ غالبًا أداة التعريف das.",
            "این گروه‌های اسم بیشتر وقت‌ها حرف تعریف das می‌گیرند.",
            "Bu isim grupları çoğunlukla das artikelini alır.",
            "Aceste grupe de substantive au de obicei articolul das.",
            "Këto grupe emrash kanë zakonisht nyjën das.",
            "Эдгээр бүлгийн нэр үг ихэвчлэн das (саармаг хүйс) артикльтай байдаг.",
            "Ces groupes de noms ont la plupart du temps l’article das."
          ],
          "table": {
            "head": ["Gruppe", "Beispiel"],
            "rows": [
              ["Buchstaben", "das A, das B"],
              ["Farben als Nomen", "das Rot, das Blau"],
              ["Hotels, Cafés, Kinos", "das Hilton, das Ritz"],
              ["Metalle", "das Gold, das Silber<br>(aber: die Bronze)"],
              ["Bruchzahlen", "das Viertel, das Drittel<br>(aber: die Hälfte)"],
              ["Adjektive als Nomen", "das Gute, das Schöne"],
              ["Länder und Städte<br>mit Adjektiv", "das schöne Deutschland,<br>das alte Rom"]
            ]
          }
        },
        {
          "type": "rule",
          "title": "die: Diese Endungen",
          "text": "Nomen mit diesen Endungen haben <b>meistens</b> den Artikel <b>die</b>. Die Ausnahmen stehen in Klammern.",
          "tr": [
            "Іменники з цими закінченнями здебільшого мають артикль die. Винятки – у дужках.",
            "الأسماء التي تنتهي بهذه النهايات تأخذ غالبًا أداة التعريف die. الاستثناءات بين قوسين.",
            "اسم‌هایی که این پایانه‌ها را دارند، بیشتر وقت‌ها حرف تعریف die می‌گیرند. استثناها داخل پرانتز هستند.",
            "Bu eklerle biten isimler çoğunlukla die artikelini alır. İstisnalar parantez içindedir.",
            "Substantivele cu aceste terminații au de obicei articolul die. Excepțiile sunt în paranteză.",
            "Emrat me këto mbaresa kanë zakonisht nyjën die. Përjashtimet janë në kllapa.",
            "Ийм төгсгөлтэй нэр үг ихэвчлэн die (эм хүйс) артикльтай байдаг. Үл хамаарах үгс хаалтанд байна.",
            "Les noms avec ces terminaisons ont la plupart du temps l’article die. Les exceptions sont entre parenthèses."
          ],
          "table": {
            "head": ["Endung", "Beispiel", "Endung", "Beispiel"],
            "rows": [
              ["-ei", "die Bäcker<b>ei</b><br>(aber: das Ei)", "-schaft", "die Freund<b>schaft</b>"],
              ["-heit", "die Sicher<b>heit</b>", "-tät", "die Universi<b>tät</b>"],
              ["-keit", "die Sauber<b>keit</b>", "-ung", "die Rechn<b>ung</b>"],
              ["-in", "die Chef<b>in</b>", "-ur", "die Nat<b>ur</b>"],
              ["-ion", "die Informat<b>ion</b>", "-ie", "die Energ<b>ie</b>"],
              ["-thek", "die Biblio<b>thek</b>", "", ""]
            ]
          }
        },
        {
          "type": "rule",
          "title": "die: Diese Gruppen",
          "text": "Diese Gruppen von Nomen haben <b>meistens</b> den Artikel <b>die</b>.",
          "tr": [
            "Ці групи іменників здебільшого мають артикль die.",
            "هذه المجموعات من الأسماء تأخذ غالبًا أداة التعريف die.",
            "این گروه‌های اسم بیشتر وقت‌ها حرف تعریف die می‌گیرند.",
            "Bu isim grupları çoğunlukla die artikelini alır.",
            "Aceste grupe de substantive au de obicei articolul die.",
            "Këto grupe emrash kanë zakonisht nyjën die.",
            "Эдгээр бүлгийн нэр үг ихэвчлэн die (эм хүйс) артикльтай байдаг.",
            "Ces groupes de noms ont la plupart du temps l’article die."
          ],
          "table": {
            "head": ["Gruppe", "Beispiel"],
            "rows": [
              ["Bäume", "die Eiche, die Birke<br>(aber: der Ahorn)"],
              ["Zahlen als Nomen", "die Eins, die Hundert"],
              ["weibliche Personen<br>und Berufe", "die Mutter, die Ärztin"],
              ["weibliche Tiere", "die Kuh, die Katze"],
              ["Schiffe", "die Titanic"],
              ["einige Länder", "die Türkei, die Ukraine,<br>die Mongolei, die Schweiz"]
            ]
          }
        }
      ]
    },
    {
      "id": "dialoge",
      "icon": "💬",
      "title": "Zehn Dialoge zum Vorlesen",
      "blocks": [
        {
          "type": "text",
          "title": "Dialog 1: Was isst du gern?",
          "text": "<b>Nina:</b> Hallo Ali! Was isst du gern?<br><b>Ali:</b> Ich esse sehr gern Fisch und Reis. Und du?<br><b>Nina:</b> Fisch mag ich nicht. Ich esse lieber Spaghetti und Salat.<br><b>Ali:</b> Und was trinkst du gern?<br><b>Nina:</b> Apfelsaft trinke ich sehr gern!"
        },
        {
          "type": "text",
          "title": "Dialog 2: Auf dem Markt",
          "text": "<b>Verkäuferin:</b> Guten Tag! Was hätten Sie gern?<br><b>Herr Adam:</b> Guten Tag! Ich hätte gern zwei Kilo Kartoffeln, bitte.<br><b>Verkäuferin:</b> Gern. Noch etwas?<br><b>Herr Adam:</b> Ja, ich brauche noch 500 Gramm Tomaten.<br><b>Verkäuferin:</b> Ist das alles?<br><b>Herr Adam:</b> Ja, danke. Was kostet das?<br><b>Verkäuferin:</b> Das macht vier Euro fünfzig."
        },
        {
          "type": "text",
          "title": "Dialog 3: Im Geschäft – Wurst und Käse",
          "text": "<b>Verkäufer:</b> Guten Morgen, Frau Martin! Was hätten Sie gern?<br><b>Frau Martin:</b> Ich hätte gern 200 Gramm Wurst und 300 Gramm Käse.<br><b>Verkäufer:</b> Tut mir leid, die Wurst haben wir heute nicht.<br><b>Frau Martin:</b> Kein Problem! Dann nehme ich nur den Käse und ein Brot.<br><b>Verkäufer:</b> Alles klar. Noch etwas?<br><b>Frau Martin:</b> Nein, das war’s. Danke!"
        },
        {
          "type": "text",
          "title": "Dialog 4: Die Einladung",
          "text": "<b>Sara:</b> Hallo Timo! Kommst du am Samstag zum Abendessen?<br><b>Timo:</b> Oh, gern! Um wie viel Uhr?<br><b>Sara:</b> Um 19 Uhr. Ich koche Gemüsereis mit Pilzen.<br><b>Timo:</b> Das klingt lecker! Soll ich etwas mitbringen?<br><b>Sara:</b> Ja, bring bitte einen Obstsalat oder eine Flasche Mineralwasser mit!<br><b>Timo:</b> Ich mache den Obstsalat. Bis Samstag!"
        },
        {
          "type": "text",
          "title": "Dialog 5: Den Tisch decken",
          "text": "<b>Olena:</b> Lukas, die Gäste kommen gleich! Ich mache noch schnell den Salat. Deckst du den Tisch?<br><b>Lukas:</b> Ja, klar! Wo sind die Teller und die Gläser?<br><b>Olena:</b> Die Teller sind hier, und die Gläser stehen dort.<br><b>Lukas:</b> Gut. Und wo sind die Messer, die Gabeln und die Löffel?<br><b>Olena:</b> Alles liegt dort links. Die Servietten sind auch da!"
        },
        {
          "type": "text",
          "title": "Dialog 6: Besuch kommt (Sie)",
          "text": "<b>Frau Otto:</b> Guten Abend, Herr Simon! Schön, dass Sie da sind!<br><b>Herr Simon:</b> Guten Abend, Frau Otto! Vielen Dank für die Einladung! Die Blumen sind für Sie.<br><b>Frau Otto:</b> Oh, danke! Die Blumen sind sehr schön!<br><b>Herr Simon:</b> Und hier ist noch eine Flasche Rotwein.<br><b>Frau Otto:</b> Wie nett! Kommen Sie herein, das Essen ist fertig!"
        },
        {
          "type": "text",
          "title": "Dialog 7: Komplimente beim Essen",
          "text": "<b>Ali:</b> Guten Appetit, Sara!<br><b>Sara:</b> Danke, gleichfalls!<br><b>Ali:</b> Hmm, die Tomatensuppe schmeckt fantastisch! Du kochst echt gut, Sara.<br><b>Sara:</b> Danke, Ali! Wie findest du den Fisch?<br><b>Ali:</b> Der Fisch ist spitze! Und das Gemüse finde ich auch sehr lecker!<br><b>Sara:</b> Das freut mich. Und jetzt hole ich den Nachtisch: Eis!"
        },
        {
          "type": "text",
          "title": "Dialog 8: Das Frühstück",
          "text": "<b>Timo:</b> Olena, was isst du morgens zum Frühstück?<br><b>Olena:</b> Ich esse zum Frühstück nichts. Ich trinke nur einen Kaffee. Und du?<br><b>Timo:</b> Ich habe morgens immer großen Hunger! Ich nehme zwei Brötchen mit Käse und ein Ei.<br><b>Olena:</b> Und was trinkst du?<br><b>Timo:</b> Ich trinke Tee mit Milch und ein Glas Apfelsaft."
        },
        {
          "type": "text",
          "title": "Dialog 9: Zusammen kochen",
          "text": "<b>Nina:</b> Lukas, was kochen wir heute Abend?<br><b>Lukas:</b> Wir kochen Reis mit Gemüse und Fisch!<br><b>Nina:</b> Super! Ich koche den Reis und mache das Gemüse.<br><b>Lukas:</b> Und ich hole den Fisch und die Pilze.<br><b>Nina:</b> Perfekt! Haben wir noch Orangen für den Nachtisch?<br><b>Lukas:</b> Ja, die Orangen sind auf dem Tisch!"
        },
        {
          "type": "text",
          "title": "Dialog 10: Gemüse oder Fleisch?",
          "text": "<b>Lina:</b> Hallo Ali! Es gibt heute Schnitzel mit Kartoffeln. Magst du das?<br><b>Ali:</b> Kartoffeln esse ich sehr gern! Aber Schnitzel mag ich nicht.<br><b>Lina:</b> Warum? Isst du kein Fleisch?<br><b>Ali:</b> Fleisch esse ich nicht gern. Fisch und Gemüse esse ich sehr gern.<br><b>Lina:</b> Und Cola? Trinkst du gern Cola?<br><b>Ali:</b> Nein, Cola mag ich nicht. Mineralwasser trinke ich sehr gern!"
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
          "text": "<a href=\"/grammatik/a1-fragen/\">W-Fragen und Ja/Nein-Fragen üben</a><br><a href=\"/grammatik/artikel-genus/\">der, die, das – Regeln für den Artikel</a><br>Alle Aufgaben von heute: siehe <a href=\"/kurstagebuch/2026-12-11/ueben/\">Übungen</a>."
        }
      ]
    }
  ],
  "note": "Alle Namen in den Beispielen sind erfunden."
};
