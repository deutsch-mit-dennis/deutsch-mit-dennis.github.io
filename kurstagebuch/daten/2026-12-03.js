// Kurstagebuch – lesson 5 (protocol). Data contract: /kurstagebuch/SCHEMA.md
// Translation order (tr): uk, ar, fa, tr, ro, sq, mn, fr
// All names in examples are invented.
window.KT_DAY = {
  "date": "2026-12-03",
  "nr": 5,
  "weekday": "Donnerstag",
  "level": "A1",
  "title": "Im Café – bestellen und bezahlen",
  "intro": "Heute waren wir im Café: Wir haben Getränke und Speisen gelernt, bestellt und bezahlt. Wir haben auch gelernt: möchten mit einen / keinen, Mengen wie eine Tasse Tee und die Verben schmecken und gefallen.",
  "goals": [
    "Ich kann Getränke, Speisen und Dinge auf dem Tisch mit Artikel nennen.",
    "Ich kann im Café bestellen: Ich möchte … / Ich nehme … / Bringen Sie mir bitte …",
    "Ich kann höflich Nein sagen: Nein, danke. Ich möchte keinen …",
    "Ich kann fragen, was etwas kostet, und bezahlen: Zusammen oder getrennt? Stimmt so!",
    "Ich kann sagen, wie etwas schmeckt und was mir gefällt.",
    "Ich kann einen schönen Tag wünschen und richtig antworten."
  ],
  "sections": [
    {
      "id": "getraenke",
      "icon": "☕",
      "title": "Getränke",
      "blocks": [
        {
          "type": "words",
          "items": [
            { "de": "der Kaffee – die Kaffees", "emoji": "☕",
              "tr": ["кава", "القهوة", "قهوه", "kahve", "cafeaua", "kafeja", "кофе", "le café"] },
            { "de": "der Tee – die Tees", "emoji": "🫖",
              "tr": ["чай", "الشاي", "چای", "çay", "ceaiul", "çaji", "цай", "le thé"] },
            { "de": "das Wasser – die Wasser", "emoji": "💧",
              "tr": ["вода", "الماء", "آب", "su", "apa", "uji", "ус", "l’eau"] },
            { "de": "die Limo – die Limos (= die Limonade)", "emoji": "🍋",
              "tr": ["лимонад", "الليموناضة (مشروب غازي حلو)", "لیموناد", "gazoz, limonata", "limonada", "limonata", "лимонад, ундаа", "la limonade"] },
            { "de": "die Cola – die Colas", "emoji": "🥤",
              "tr": ["кола", "الكولا", "نوشابهٔ کولا", "kola", "cola", "kola", "кола", "le coca"] },
            { "de": "der Apfelsaft – die Apfelsäfte", "emoji": "🧃",
              "tr": ["яблучний сік", "عصير التفاح", "آب‌سیب", "elma suyu", "sucul de mere", "lëngu i mollës", "алимны шүүс", "le jus de pomme"] },
            { "de": "die Milch (kein Plural)", "emoji": "🥛",
              "tr": ["молоко", "الحليب", "شیر", "süt", "laptele", "qumështi", "сүү", "le lait"] },
            { "de": "der Kakao – die Kakaos", "emoji": "🍫☕",
              "tr": ["какао", "الكاكاو", "کاکائو", "kakao", "cacaoa", "kakaoja", "какао", "le chocolat chaud"] }
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Wasser mit Kohlensäure (= Sprudel) oder ohne Kohlensäure (= still)?",
              "tr": [
                "Вода з газом чи без газу?",
                "ماء غازي أم ماء عادي بدون غاز؟",
                "آب گازدار یا بدون گاز؟",
                "Maden suyu mu (gazlı), sade su mu (gazsız)?",
                "Apă minerală (cu bule) sau plată (fără bule)?",
                "Ujë me gaz apo pa gaz?",
                "Хийтэй ус уу, хийгүй ус уу?",
                "De l’eau gazeuse ou plate ?"
              ] }
          ]
        }
      ]
    },
    {
      "id": "speisen",
      "icon": "🥨",
      "title": "Speisen",
      "blocks": [
        {
          "type": "words",
          "items": [
            { "de": "das Brötchen – die Brötchen", "emoji": "🥖",
              "tr": ["булочка", "الخبز الصغير", "نان کوچک (نان گرد)", "küçük ekmek", "chifla", "panini", "жижиг талх", "le petit pain"] },
            { "de": "das Käsebrötchen – die Käsebrötchen", "emoji": "🧀",
              "tr": ["булочка з сиром", "شطيرة بالجبن", "ساندویچ پنیر", "peynirli sandviç", "chifla cu cașcaval", "panini me djathë", "бяслагтай талх", "le petit pain au fromage"] },
            { "de": "das Salamibrötchen – die Salamibrötchen", "emoji": "🥪",
              "tr": ["булочка з салямі", "شطيرة بالسلامي", "ساندویچ کالباس", "salamlı sandviç", "chifla cu salam", "panini me sallam", "хиамтай талх", "le petit pain au salami"] },
            { "de": "die Brezel – die Brezeln", "emoji": "🥨",
              "tr": ["брецель (крендель)", "البريتزل (خبز معقود)", "پرتزل (نان گره‌ای)", "brezel (tuzlu çörek)", "covrigul", "brezel (gjevrek)", "мушгиа боов", "le bretzel"] },
            { "de": "die Tomatensuppe – die Tomatensuppen", "emoji": "🍅",
              "tr": ["томатний суп", "شوربة الطماطم", "سوپ گوجه‌فرنگی", "domates çorbası", "supa de roșii", "supa me domate", "улаан лоолийн шөл", "la soupe à la tomate"] },
            { "de": "die Minipizza – die Minipizzas", "emoji": "🍕",
              "tr": ["міні-піца", "بيتزا صغيرة", "مینی‌پیتزا", "mini pizza", "mini-pizza", "mini-pica", "жижиг пицца", "la mini-pizza"] },
            { "de": "der Apfelkuchen – die Apfelkuchen", "emoji": "🥧",
              "tr": ["яблучний пиріг", "كعكة التفاح", "کیک سیب", "elmalı kek", "prăjitura cu mere", "ëmbëlsira me mollë", "алимтай бялуу", "le gâteau aux pommes"] },
            { "de": "der Käsekuchen – die Käsekuchen", "emoji": "🍰",
              "tr": ["чизкейк (сирний пиріг)", "كعكة الجبن (تشيز كيك)", "چیزکیک (کیک پنیر)", "peynirli kek (cheesecake)", "prăjitura cu brânză", "ëmbëlsira me gjizë", "бяслагтай бялуу", "le gâteau au fromage blanc (cheesecake)"] },
            { "de": "das Müsli – die Müslis", "emoji": "🥣",
              "tr": ["мюслі", "الموسلي (رقائق الحبوب)", "موسلی", "müsli", "musli", "musli", "мюсли", "le muesli"] },
            { "de": "das Eis (kein Plural: zwei Eis)", "emoji": "🍨",
              "tr": ["морозиво", "الآيس كريم (البوظة)", "بستنی", "dondurma", "înghețata", "akullorja", "зайрмаг", "la glace"] },
            { "de": "der Apfel – die Äpfel", "emoji": "🍎",
              "tr": ["яблуко", "التفاحة", "سیب", "elma", "mărul", "molla", "алим", "la pomme"] },
            { "de": "die Banane – die Bananen", "emoji": "🍌",
              "tr": ["банан", "الموزة", "موز", "muz", "banana", "banania", "гадил", "la banane"] }
          ]
        }
      ]
    },
    {
      "id": "geschirr",
      "icon": "🍽️",
      "title": "Auf dem Tisch: Geschirr, Besteck und Karte",
      "blocks": [
        {
          "type": "words",
          "items": [
            { "de": "die Tasse – die Tassen",
              "tr": ["чашка", "الفنجان", "فنجان", "fincan", "ceașca", "filxhani", "аяга", "la tasse"] },
            { "de": "das Glas – die Gläser",
              "tr": ["склянка", "الكأس (كوب زجاجي)", "لیوان", "bardak", "paharul", "gota", "шилэн аяга", "le verre"] },
            { "de": "der Teller – die Teller",
              "tr": ["тарілка", "الصحن", "بشقاب", "tabak", "farfuria", "pjata", "таваг", "l’assiette"] },
            { "de": "das Besteck (kein Plural)",
              "tr": ["столові прибори", "أدوات المائدة", "قاشق و چنگال و چاقو", "çatal bıçak takımı", "tacâmurile", "takëmet e ngrënies", "хоолны хэрэгсэл (сэрээ, халбага, хутга)", "les couverts"] },
            { "de": "die Gabel – die Gabeln",
              "tr": ["виделка", "الشوكة", "چنگال", "çatal", "furculița", "piruni", "сэрээ", "la fourchette"] },
            { "de": "der Löffel – die Löffel",
              "tr": ["ложка", "الملعقة", "قاشق", "kaşık", "lingura", "luga", "халбага", "la cuillère"] },
            { "de": "das Messer – die Messer",
              "tr": ["ніж", "السكين", "چاقو", "bıçak", "cuțitul", "thika", "хутга", "le couteau"] },
            { "de": "die Serviette – die Servietten",
              "tr": ["серветка", "منديل المائدة", "دستمال سفره", "peçete", "șervețelul", "pecetja", "салфетка", "la serviette (de table)"] },
            { "de": "das Taschentuch – die Taschentücher",
              "tr": ["носова хустинка", "المنديل (للأنف)", "دستمال کاغذی", "mendil", "batista", "shamia", "нусны алчуур", "le mouchoir"] },
            { "de": "die Speisekarte – die Speisekarten (die Speise = das Essen)",
              "tr": ["меню страв", "قائمة الطعام", "منوی غذا", "yemek menüsü", "meniul (cu mâncăruri)", "menyja e ushqimeve", "хоолны цэс", "la carte (des plats)"] },
            { "de": "die Getränkekarte – die Getränkekarten",
              "tr": ["меню напоїв", "قائمة المشروبات", "منوی نوشیدنی‌ها", "içecek menüsü", "meniul de băuturi", "menyja e pijeve", "ундааны цэс", "la carte des boissons"] }
          ]
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Das Menü, bitte!", "right": "Besser: Die Speisekarte, bitte! / Die Karte, bitte!", "why": "das Menü = ein Essen mit mehreren Teilen (z. B. Suppe, Essen und Getränk zusammen)" }
          ]
        }
      ]
    },
    {
      "id": "mengen",
      "icon": "⚖️",
      "title": "Mengen: eine Tasse Tee, ein Stück Kuchen",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-27/\">Tag 4</a>: die Flasche und die Tafel (im Kursraum). Neu: die Tafel Schokolade."
        },
        {
          "type": "rule",
          "title": "Menge + Nomen ohne Artikel",
          "text": "Nach einer Menge steht das Nomen <b>ohne Artikel</b>. Den Artikel bestimmt die Menge: <b>die</b> Tasse → Ich möchte <b>eine</b> Tasse Tee. (= Ich möchte einen Tee.)<br>Plural: zwei Flasche<b>n</b> Wasser – aber: zwei <b>Stück</b> Kuchen.",
          "tr": [
            "Після слова кількості іменник стоїть без артикля: eine Tasse Tee (чашка чаю), ein Glas Wasser (склянка води). Артикль залежить від слова кількості: die Tasse → eine Tasse Tee. Множина: zwei Flaschen Wasser, але: zwei Stück Kuchen.",
            "بعد كلمة الكمية يأتي الاسم بدون أداة: eine Tasse Tee (فنجان شاي)، ein Glas Wasser (كأس ماء). الأداة تتبع كلمة الكمية: die Tasse ← eine Tasse Tee. الجمع: zwei Flaschen Wasser، لكن: zwei Stück Kuchen.",
            "بعد از کلمهٔ مقدار، اسم بدون حرف تعریف می‌آید: eine Tasse Tee (یک فنجان چای)، ein Glas Wasser (یک لیوان آب). حرف تعریف را کلمهٔ مقدار تعیین می‌کند: die Tasse ← eine Tasse Tee. جمع: zwei Flaschen Wasser، اما: zwei Stück Kuchen.",
            "Miktar kelimesinden sonra isim artikelsiz gelir: eine Tasse Tee (bir fincan çay), ein Glas Wasser (bir bardak su). Artikeli miktar kelimesi belirler: die Tasse → eine Tasse Tee. Çoğul: zwei Flaschen Wasser, ama: zwei Stück Kuchen.",
            "După cuvântul pentru cantitate, substantivul stă fără articol: eine Tasse Tee (o ceașcă de ceai), ein Glas Wasser (un pahar cu apă). Articolul vine de la cuvântul pentru cantitate: die Tasse → eine Tasse Tee. Plural: zwei Flaschen Wasser, dar: zwei Stück Kuchen.",
            "Pas fjalës së sasisë, emri vjen pa nyje: eine Tasse Tee (një filxhan çaj), ein Glas Wasser (një gotë ujë). Nyjen e përcakton fjala e sasisë: die Tasse → eine Tasse Tee. Shumës: zwei Flaschen Wasser, por: zwei Stück Kuchen.",
            "Хэмжээний үгийн дараа нэр үг артикльгүй орно: eine Tasse Tee (нэг аяга цай), ein Glas Wasser (нэг шилэн аяга ус). Артиклийг хэмжээний үг тодорхойлно: die Tasse → eine Tasse Tee. Олон тоо: zwei Flaschen Wasser, харин: zwei Stück Kuchen.",
            "Après un mot de quantité, le nom est sans article : eine Tasse Tee (une tasse de thé), ein Glas Wasser (un verre d’eau). L’article vient du mot de quantité : die Tasse → eine Tasse Tee. Pluriel : zwei Flaschen Wasser, mais : zwei Stück Kuchen."
          ],
          "table": {
            "head": ["Menge", "Beispiel", "Was passt?"],
            "rows": [
              ["die Tasse", "eine Tasse Tee", "Kaffee, Tee, Kakao"],
              ["das Glas", "ein Glas Wasser", "Wasser, Milch, Cola, Saft, Bier, Wein"],
              ["die Flasche", "eine Flasche Wasser", "Wasser, Milch, Saft, Bier, Wein"],
              ["das Stück", "ein Stück Kuchen", "Kuchen, Pizza, Schokolade"],
              ["die Tafel", "eine Tafel Schokolade", "Schokolade (die ganze Packung)"]
            ]
          }
        },
        {
          "type": "examples",
          "title": "Sätze aus dem Kurs",
          "items": [
            "Ich habe heute eine Tafel Schokolade gegessen.",
            "Ich habe heute ein Stück Schokolade gegessen."
          ]
        }
      ]
    },
    {
      "id": "bestellen",
      "icon": "🙋",
      "title": "Bestellen: Ich möchte … / Ich nehme …",
      "blocks": [
        {
          "type": "phrases",
          "items": [
            { "de": "Entschuldigung, wir möchten bestellen.",
              "tr": ["Вибачте, ми хотіли б замовити.", "عذرًا، نودّ أن نطلب.", "ببخشید، می‌خواهیم سفارش بدهیم.", "Afedersiniz, sipariş vermek istiyoruz.", "Scuzați, am dori să comandăm.", "Më falni, dëshirojmë të porosisim.", "Уучлаарай, бид захиалга өгмөөр байна.", "Excusez-moi, nous voudrions commander."] },
            { "de": "Ich möchte … = Ich nehme … = Bringen Sie mir bitte …",
              "tr": ["Я хотів би / хотіла б … = Я візьму … = Принесіть мені, будь ласка, …", "أودّ … = سآخذ … = أحضِر لي … من فضلك", "… می‌خواهم = … می‌گیرم = لطفاً … برایم بیاورید", "… istiyorum = … alayım = Bana lütfen … getirin", "Aș dori … = Iau … = Aduceți-mi, vă rog, …", "Do të doja … = Marr … = Më sillni, ju lutem, …", "Би … авмаар байна = Би … авъя = Надад … авчирч өгнө үү", "Je voudrais … = Je prends … = Apportez-moi …, s’il vous plaît"] },
            { "de": "Ich brauche einen Löffel.",
              "tr": ["Мені потрібна ложка.", "أحتاج إلى ملعقة.", "یک قاشق لازم دارم.", "Bir kaşığa ihtiyacım var.", "Am nevoie de o lingură.", "Më duhet një lugë.", "Надад халбага хэрэгтэй байна.", "J’ai besoin d’une cuillère."] },
            { "de": "Haben Sie Apfelkuchen? – Ja. / Nein, leider nicht.",
              "tr": ["У вас є яблучний пиріг? – Так. / Ні, на жаль, немає.", "هل عندكم كعكة التفاح؟ – نعم. / لا، للأسف لا.", "کیک سیب دارید؟ – بله. / نه، متأسفانه نداریم.", "Elmalı kekiniz var mı? – Evet. / Hayır, maalesef yok.", "Aveți prăjitură cu mere? – Da. / Nu, din păcate nu.", "A keni ëmbëlsirë me mollë? – Po. / Jo, fatkeqësisht nuk kemi.", "Танайд алимтай бялуу байна уу? – Тийм. / Үгүй, харамсалтай нь байхгүй.", "Vous avez du gâteau aux pommes ? – Oui. / Non, malheureusement pas."] },
            { "de": "Kann ich statt Pommes Reis haben?",
              "tr": ["Можна мені замість картоплі фрі рис?", "هل يمكنني أن آخذ الأرز بدلًا من البطاطا المقلية؟", "می‌توانم به‌جای سیب‌زمینی سرخ‌کرده برنج بگیرم؟", "Patates kızartması yerine pilav alabilir miyim?", "Pot să primesc orez în loc de cartofi prăjiți?", "A mund të marr oriz në vend të patateve të skuqura?", "Шарсан төмсний оронд будаа авч болох уу?", "Est-ce que je peux avoir du riz à la place des frites ?"] }
          ]
        },
        {
          "type": "examples",
          "title": "Satz aus dem Kurs",
          "items": [
            "Kann ich statt Fleisch Fisch haben?"
          ]
        },
        {
          "type": "rule",
          "title": "statt – die Stadt – der Staat",
          "text": "<b>statt</b> = nicht das, sondern etwas anderes.<br>Achtung, Aussprache: <b>statt</b> und <b>die Stadt</b> (Tag 1) klingen gleich – mit kurzem a. <b>der Staat</b> (das Land) hat ein langes a.",
          "tr": [
            "statt = замість. Увага, вимова: statt (замість) і die Stadt (місто) звучать однаково – з коротким a. der Staat (держава) – з довгим a.",
            "statt = بدلًا من. انتبه للنطق: statt (بدلًا من) و die Stadt (المدينة) تُلفظان بالطريقة نفسها – بحرف a قصير. أما der Staat (الدولة) ففيها a طويلة.",
            "statt = به‌جای. به تلفظ دقت کنید: statt (به‌جای) و die Stadt (شهر) یکسان تلفظ می‌شوند – با a کوتاه. der Staat (دولت، کشور) a کشیده دارد.",
            "statt = yerine. Dikkat, telaffuz: statt (yerine) ve die Stadt (şehir) aynı okunur – kısa a ile. der Staat (devlet) uzun a ile okunur.",
            "statt = în loc de. Atenție la pronunție: statt (în loc de) și die Stadt (orașul) sună la fel – cu a scurt. der Staat (statul) are a lung.",
            "statt = në vend të. Kujdes me shqiptimin: statt (në vend të) dhe die Stadt (qyteti) tingëllojnë njësoj – me a të shkurtër. der Staat (shteti) ka a të gjatë.",
            "statt = оронд нь. Дуудлагад анхаар: statt (оронд нь) ба die Stadt (хот) адилхан дуудагдана – богино a-тай. der Staat (улс, төр) урт a-тай.",
            "statt = au lieu de. Attention à la prononciation : statt (au lieu de) et die Stadt (la ville) se prononcent pareil – avec un a court. der Staat (l’État) a un a long."
          ]
        },
        {
          "type": "text",
          "title": "Dialog 1: Im Café bestellen",
          "text": "<b>Kellnerin:</b> Guten Tag! Was möchten Sie?<br><b>Herr Popescu:</b> Hallo! Ich möchte einen Kaffee, bitte.<br><b>Kellnerin:</b> Mit Milch und Zucker?<br><b>Herr Popescu:</b> Mit Milch, ohne Zucker.<br><b>Kellnerin:</b> Möchten Sie auch etwas essen?<br><b>Herr Popescu:</b> Ja, eine Brezel, bitte.<br><b>Kellnerin:</b> Gern. Einen Kaffee und eine Brezel."
        },
        {
          "type": "text",
          "title": "Dialog 2: Das haben wir leider nicht",
          "text": "<b>Mira:</b> Entschuldigung, die Speisekarte, bitte.<br><b>Kellner:</b> Hier, bitte schön.<br><b>Mira:</b> Haben Sie Käsekuchen?<br><b>Kellner:</b> Nein, leider nicht. Wir haben heute keinen Käsekuchen.<br><b>Mira:</b> Schade. Dann nehme ich ein Stück Apfelkuchen.<br><b>Kellner:</b> Und was möchten Sie trinken?<br><b>Mira:</b> Ein Glas Wasser, bitte."
        }
      ]
    },
    {
      "id": "moechten",
      "icon": "🗣️",
      "title": "möchten + Akkusativ: einen, keinen",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung: möchte mit ich, du, er / sie, Sie (<a href=\"/kurstagebuch/2026-11-26/\">Tag 3</a>) und der Akkusativ: der → einen, kein → keinen (<a href=\"/kurstagebuch/2026-11-27/\">Tag 4</a>). Neu: wir möchten, ihr möchtet und höflich Nein sagen."
        },
        {
          "type": "table",
          "title": "möchten – alle Formen",
          "head": ["Person", "möchten"],
          "rows": [
            ["ich", "möcht<b>e</b>"],
            ["du", "möcht<b>est</b>"],
            ["er / es / sie", "möcht<b>e</b>"],
            ["wir", "möcht<b>en</b>"],
            ["ihr", "möcht<b>et</b>"],
            ["sie / Sie", "möcht<b>en</b>"]
          ]
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Er möchtet einen Kaffee.", "right": "Er möchte einen Kaffee.", "why": "er / es / sie möchte – ohne -t, wie bei ich" }
          ]
        },
        {
          "type": "table",
          "title": "Nein, danke! – höflich Nein sagen",
          "head": ["Artikel", "Frage", "Antwort"],
          "rows": [
            ["der Kaffee", "Möchten Sie <b>einen</b> Kaffee?", "Nein, danke. Ich möchte <b>keinen</b> Kaffee."],
            ["die Cola", "Möchten Sie <b>eine</b> Cola?", "Nein, danke. Ich möchte <b>keine</b> Cola."],
            ["das Wasser", "Möchten Sie <b>ein</b> Wasser?", "Nein, danke. Ich möchte <b>kein</b> Wasser."]
          ]
        },
        {
          "type": "examples",
          "title": "Sätze aus dem Kurs: er und sie (Plural)",
          "items": [
            "Möchte Ihr Sohn eine Cola? – Nein, er möchte keine Cola.",
            "Möchten Ihre Kinder einen Saft? – Nein, sie möchten keinen Saft."
          ]
        }
      ]
    },
    {
      "id": "bezahlen",
      "icon": "💶",
      "title": "Bezahlen: Zahlen, bitte!",
      "blocks": [
        {
          "type": "words",
          "items": [
            { "de": "die Rechnung – die Rechnungen", "emoji": "🧾",
              "tr": ["рахунок", "الفاتورة (الحساب)", "صورت‌حساب", "hesap", "nota de plată", "llogaria", "тооцоо", "l’addition"] },
            { "de": "das Trinkgeld – die Trinkgelder", "emoji": "🪙",
              "tr": ["чайові", "البقشيش", "انعام", "bahşiş", "bacșișul", "bakshishi", "цайны мөнгө", "le pourboire"] },
            { "de": "bar (zahlen)", "emoji": "💵",
              "tr": ["(платити) готівкою", "(الدفع) نقدًا", "نقدی (پرداختن)", "nakit (ödemek)", "(a plăti) cash", "(të paguash) me para në dorë", "бэлнээр (төлөх)", "(payer) en espèces"] },
            { "de": "mit Karte (zahlen)", "emoji": "💳",
              "tr": ["(платити) карткою", "(الدفع) بالبطاقة", "با کارت (پرداختن)", "kartla (ödemek)", "(a plăti) cu cardul", "(të paguash) me kartë", "картаар (төлөх)", "(payer) par carte"] }
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Zahlen, bitte! / Die Rechnung, bitte! / Wir möchten zahlen.",
              "tr": ["Рахунок, будь ласка! / Ми хотіли б заплатити.", "الحساب من فضلك! / نودّ أن ندفع.", "صورت‌حساب، لطفاً! / می‌خواهیم حساب کنیم.", "Hesap, lütfen! / Ödemek istiyoruz.", "Nota, vă rog! / Am dori să plătim.", "Llogarinë, ju lutem! / Dëshirojmë të paguajmë.", "Тооцоогоо хиймээр байна! / Бид төлмөөр байна.", "L’addition, s’il vous plaît ! / Nous voudrions payer."] },
            { "de": "Zusammen oder getrennt?",
              "tr": ["Разом чи окремо?", "معًا أم كلٌّ على حدة؟", "با هم یا جداگانه؟", "Birlikte mi, ayrı ayrı mı?", "Împreună sau separat?", "Së bashku apo veç e veç?", "Хамтдаа юу, тусдаа юу?", "Ensemble ou séparément ?"] },
            { "de": "Zahlen Sie bar oder mit Karte?",
              "tr": ["Ви платите готівкою чи карткою?", "هل تدفع نقدًا أم بالبطاقة؟", "نقدی پرداخت می‌کنید یا با کارت؟", "Nakit mi, kartla mı ödüyorsunuz?", "Plătiți cash sau cu cardul?", "Paguani me para në dorë apo me kartë?", "Бэлнээр төлөх үү, картаар уу?", "Vous payez en espèces ou par carte ?"] },
            { "de": "Das macht 8,20 €.",
              "tr": ["З вас 8,20 євро.", "المبلغ 8,20 يورو.", "می‌شود 8,20 یورو.", "8,20 euro tutuyor.", "Face 8,20 euro.", "Bën 8,20 euro.", "Нийт 8,20 евро болно.", "Ça fait 8,20 euros."] },
            { "de": "Hier sind 9 €. Stimmt so! = Es ist OK. = Der Rest ist für Sie. (= das Trinkgeld)",
              "tr": ["Ось 9 євро. Решти не треба! = Усе гаразд. = Решта – для вас (це чайові).", "تفضّل 9 يورو. احتفظ بالباقي! = لا بأس. = الباقي لك (هذا هو البقشيش).", "بفرمایید 9 یورو. بقیه‌اش مال خودتان! = اشکالی ندارد. = بقیه برای شما (این انعام است).", "Buyurun 9 euro. Üstü kalsın! = Sorun değil. = Para üstü sizin olsun (bahşiş).", "Poftiți 9 euro. Păstrați restul! = E în regulă. = Restul este pentru dumneavoastră (bacșișul).", "Urdhëroni 9 euro. Mbajeni kusurin! = Në rregull. = Kusuri është për ju (bakshishi).", "Энэ 9 евро. Хариулт хэрэггүй! = Зүгээр. = Үлдэгдэл нь танд (цайны мөнгө).", "Voilà 9 euros. Gardez la monnaie ! = C’est bon. = Le reste est pour vous (le pourboire)."] },
            { "de": "Das ist nicht meins. = Das gehört mir nicht. (im Supermarkt an der Kasse)",
              "tr": ["Це не моє. = Це мені не належить. (у супермаркеті на касі)", "هذا ليس لي. = هذا لا يخصّني. (في السوبرماركت عند الصندوق)", "این مال من نیست. = این متعلق به من نیست. (در سوپرمارکت، سر صندوق)", "Bu benim değil. = Bu bana ait değil. (süpermarkette kasada)", "Asta nu e al meu. = Asta nu îmi aparține. (la supermarket, la casă)", "Kjo nuk është e imja. = Kjo nuk më përket mua. (në supermarket, te arka)", "Энэ минийх биш. = Энэ миний юм биш. (супермаркетын кассанд)", "Ce n’est pas à moi. = Ça ne m’appartient pas. (au supermarché, à la caisse)"] }
          ]
        },
        {
          "type": "rule",
          "title": "kostet oder kosten?",
          "text": "Ein Ding → <b>kostet</b>. Mehrere Dinge (Plural) → <b>kosten</b> – wie <b>ist</b> / <b>sind</b> (Tag 3). Auch beim Geld: 1 € → <b>ist</b>, 10 € → <b>sind</b>.",
          "tr": [
            "Одна річ → kostet (коштує). Кілька речей (множина) → kosten (коштують) – як ist / sind (день 3). Так само з грошима: 1 € → ist, 10 € → sind.",
            "شيء واحد ← kostet (يكلّف). عدة أشياء (الجمع) ← kosten – مثل ist / sind (اليوم 3). وكذلك مع المال: 1 € ← ist، و 10 € ← sind.",
            "یک چیز ← kostet (قیمتش … است). چند چیز (جمع) ← kosten – مثل ist / sind (روز ۳). با پول هم همین‌طور است: 1 € ← ist، 10 € ← sind.",
            "Tek bir şey → kostet (fiyatı …). Birden fazla şey (çoğul) → kosten – ist / sind gibi (3. gün). Parada da aynı: 1 € → ist, 10 € → sind.",
            "Un singur lucru → kostet (costă). Mai multe lucruri (plural) → kosten (costă) – ca ist / sind (ziua 3). La fel la bani: 1 € → ist, 10 € → sind.",
            "Një send → kostet (kushton). Disa sende (shumës) → kosten (kushtojnë) – si ist / sind (dita 3). Njësoj edhe me paratë: 1 € → ist, 10 € → sind.",
            "Нэг юм → kostet (… үнэтэй). Олон юм (олон тоо) → kosten – ist / sind шиг (3-р өдөр). Мөнгөн дээр ч адилхан: 1 € → ist, 10 € → sind.",
            "Une seule chose → kostet (coûte). Plusieurs choses (pluriel) → kosten (coûtent) – comme ist / sind (jour 3). Pareil pour l’argent : 1 € → ist, 10 € → sind."
          ],
          "table": {
            "head": ["ein Ding", "mehrere Dinge (Plural)"],
            "rows": [
              ["Was <b>kostet</b> eine Cola?", "Was <b>kosten</b> zwei Brötchen?"],
              ["Hier <b>ist</b> 1 €.", "Hier <b>sind</b> 10 €."]
            ]
          }
        },
        {
          "type": "text",
          "title": "Dialog 3: Zahlen, bitte!",
          "text": "<b>Olena:</b> Zahlen, bitte!<br><b>Kellner:</b> Zusammen oder getrennt?<br><b>Olena:</b> Getrennt, bitte.<br><b>Kellner:</b> Was zahlen Sie?<br><b>Olena:</b> Einen Tee und einen Apfelkuchen.<br><b>Kellner:</b> Das macht 5,80 €.<br><b>Olena:</b> Hier sind 6 €. Das stimmt so.<br><b>Kellner:</b> Vielen Dank! Und Sie?<br><b>Sofia:</b> Eine Cola und ein Eis.<br><b>Kellner:</b> Das macht 4,50 €.<br><b>Sofia:</b> Bitte schön.<br><b>Kellner:</b> Danke! Auf Wiedersehen!"
        }
      ]
    },
    {
      "id": "schmecken",
      "icon": "😋",
      "title": "schmecken und gefallen",
      "blocks": [
        {
          "type": "rule",
          "title": "schmecken oder gefallen?",
          "text": "<b>schmecken</b> sagt man nur für Essen und Trinken. <b>gefallen</b> sagt man für Sachen, Filme, Musik …<br>Für die Person: <b>mir</b> (ich), <b>dir</b> (du), <b>Ihnen</b> (Sie) – wie bei „Gib <b>mir</b> bitte …“.<br>Achtung: gefallen → es gef<b>ä</b>llt (a → ä). <b>lecker</b> = schmeckt gut.",
          "tr": [
            "schmecken (бути смачним) – тільки про їжу й напої. gefallen (подобатися) – про речі, фільми, музику … Для особи: mir (мені), dir (тобі), Ihnen (Вам) – як у „Gib mir bitte …“. Увага: gefallen → es gefällt (a → ä). lecker = смачний.",
            "schmecken (يكون طعمه …) نستعملها فقط للطعام والشراب. gefallen (يعجب) نستعملها للأشياء والأفلام والموسيقى … وللشخص نقول: mir (لي)، dir (لكَ)، Ihnen (لحضرتك) – كما في „Gib mir bitte …“. انتبه: gefallen ← es gefällt (a ← ä). lecker = لذيذ.",
            "schmecken (مزه دادن) فقط برای غذا و نوشیدنی است. gefallen (خوش آمدن، پسندیدن) برای چیزها، فیلم‌ها، موسیقی و … است. برای شخص: mir (به من)، dir (به تو)، Ihnen (به شما) – مثل „Gib mir bitte …“. دقت کنید: gefallen ← es gefällt (a ← ä). lecker = خوشمزه.",
            "schmecken (tadı … olmak) sadece yiyecek ve içecek için kullanılır. gefallen (hoşa gitmek) eşyalar, filmler, müzik … için kullanılır. Kişi için: mir (bana), dir (sana), Ihnen (size) – „Gib mir bitte …“ cümlesindeki gibi. Dikkat: gefallen → es gefällt (a → ä). lecker = lezzetli.",
            "schmecken (a avea gust) – doar pentru mâncare și băutură. gefallen (a plăcea) – pentru lucruri, filme, muzică … Pentru persoană: mir (mie), dir (ție), Ihnen (dumneavoastră) – ca în „Gib mir bitte …“. Atenție: gefallen → es gefällt (a → ä). lecker = delicios.",
            "schmecken (ka shije) – vetëm për ushqim dhe pije. gefallen (më pëlqen) – për sende, filma, muzikë … Për personin: mir (mua), dir (ty), Ihnen (juve) – si te „Gib mir bitte …“. Kujdes: gefallen → es gefällt (a → ä). lecker = i shijshëm.",
            "schmecken (амттай байх) – зөвхөн хоол, ундаанд хэрэглэнэ. gefallen (таалагдах) – эд зүйл, кино, хөгжим …-д хэрэглэнэ. Хүнийг заахдаа: mir (надад), dir (чамд), Ihnen (танд) – „Gib mir bitte …“ шиг. Анхаар: gefallen → es gefällt (a → ä). lecker = амттай.",
            "schmecken (avoir bon goût) – seulement pour la nourriture et les boissons. gefallen (plaire) – pour les choses, les films, la musique … Pour la personne : mir (à moi), dir (à toi), Ihnen (à vous) – comme dans « Gib mir bitte … ». Attention : gefallen → es gefällt (a → ä). lecker = délicieux."
          ],
          "table": {
            "head": ["", "ein Ding", "mehrere Dinge (Plural)"],
            "rows": [
              ["schmecken", "Der Kuchen <b>schmeckt</b> gut.", "Die Äpfel <b>schmecken</b> gut. = Die Äpfel sind lecker."],
              ["gefallen", "Der Film <b>gefällt</b> mir.", "Die Ohrringe <b>gefallen</b> mir."]
            ]
          }
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Schmeckt Ihnen die Suppe? – Ja, sie schmeckt mir. / Nein, sie schmeckt mir nicht.", "tag": "Sie",
              "tr": ["Вам смакує суп? – Так, смакує. / Ні, не смакує.", "هل يعجبك طعم الشوربة؟ – نعم، طعمها لذيذ. / لا، لا يعجبني طعمها.", "سوپ به دهانتان مزه می‌کند؟ – بله، خوشمزه است. / نه، خوشمزه نیست.", "Çorbanın tadı hoşunuza gidiyor mu? – Evet, tadı güzel. / Hayır, tadını beğenmiyorum.", "Vă place supa? – Da, îmi place. / Nu, nu-mi place.", "A ju shijon supa? – Po, më shijon. / Jo, nuk më shijon.", "Шөл танд амттай байна уу? – Тийм, амттай байна. / Үгүй, амтгүй байна.", "La soupe est bonne ? – Oui, elle est bonne. / Non, elle n’est pas bonne."] },
            { "de": "Gefällt dir meine Hose? – Ja, sie gefällt mir. / Nein, sie gefällt mir nicht.", "tag": "du",
              "tr": ["Тобі подобаються мої штани? – Так, подобаються. / Ні, не подобаються.", "هل يعجبك بنطالي؟ – نعم، يعجبني. / لا، لا يعجبني.", "از شلوارم خوشت می‌آید؟ – بله، خوشم می‌آید. / نه، خوشم نمی‌آید.", "Pantolonum hoşuna gidiyor mu? – Evet, hoşuma gidiyor. / Hayır, hoşuma gitmiyor.", "Îți plac pantalonii mei? – Da, îmi plac. / Nu, nu-mi plac.", "A të pëlqejnë pantallonat e mia? – Po, më pëlqejnë. / Jo, nuk më pëlqejnë.", "Миний өмд чамд таалагдаж байна уу? – Тийм, таалагдаж байна. / Үгүй, таалагдахгүй байна.", "Mon pantalon te plaît ? – Oui, il me plaît. / Non, il ne me plaît pas."] }
          ]
        },
        {
          "type": "rule",
          "title": "Zum Kennenlernen: das Adjektiv mit Endung",
          "text": "Nur zum Kennenlernen – das lernen wir später genau: Nach <b>ein / eine / einen</b> bekommt das Adjektiv eine Endung.",
          "tr": [
            "Лише для знайомства (детально вивчимо пізніше): після ein / eine / einen прикметник отримує закінчення: der → -en, die → -e, das → -es.",
            "للتعرّف فقط (سندرسها لاحقًا بالتفصيل): بعد ein / eine / einen تأخذ الصفة نهاية: مع der تكون ‎-en، ومع die ‎-e، ومع das ‎-es.",
            "فقط برای آشنایی (بعداً دقیق یاد می‌گیریم): بعد از ein / eine / einen صفت پسوند می‌گیرد: با der پسوند ‎-en، با die پسوند ‎-e، با das پسوند ‎-es.",
            "Sadece tanımak için (sonra ayrıntılı öğreneceğiz): ein / eine / einen’den sonra sıfat bir ek alır: der → -en, die → -e, das → -es.",
            "Doar pentru cunoaștere (o învățăm mai târziu în detaliu): după ein / eine / einen, adjectivul primește o terminație: der → -en, die → -e, das → -es.",
            "Vetëm për njohje (do ta mësojmë më vonë në detaje): pas ein / eine / einen mbiemri merr një mbaresë: der → -en, die → -e, das → -es.",
            "Зөвхөн танилцах зорилгоор (дараа нь нарийвчлан үзнэ): ein / eine / einen-ий дараа тэмдэг нэр нөхцөл авна: der → -en, die → -e, das → -es.",
            "Seulement pour découvrir (on l’apprendra plus tard en détail) : après ein / eine / einen, l’adjectif prend une terminaison : der → -en, die → -e, das → -es."
          ],
          "table": {
            "head": ["Artikel", "Ich möchte …"],
            "rows": [
              ["der Kuchen", "einen lecker<b>en</b> Kuchen"],
              ["die Suppe", "eine lecker<b>e</b> Suppe"],
              ["das Eis", "ein lecker<b>es</b> Eis"]
            ]
          }
        }
      ]
    },
    {
      "id": "komposita",
      "icon": "🧩",
      "title": "Zwei Wörter = ein Wort (Komposita)",
      "blocks": [
        {
          "type": "rule",
          "title": "Das zweite Wort bestimmt den Artikel",
          "text": "Zwei Wörter = ein neues Wort. Der Artikel kommt vom <b>zweiten (letzten)</b> Wort: der Käse + <b>das</b> Brötchen = <b>das</b> Käsebrötchen.<br>Manchmal kommt ein Buchstabe dazu: die Tomate + die Suppe = die Tomate<b>n</b>suppe.",
          "tr": [
            "Два слова = нове слово. Артикль дає друге (останнє) слово: der Käse + das Brötchen = das Käsebrötchen. Іноді додається буква: Tomate + Suppe = Tomatensuppe.",
            "كلمتان = كلمة جديدة. أداة التعريف تأتي من الكلمة الثانية (الأخيرة): der Käse + das Brötchen = das Käsebrötchen. وأحيانًا يُضاف حرف: Tomate + Suppe = Tomatensuppe.",
            "دو کلمه = یک کلمهٔ جدید. حرف تعریف از کلمهٔ دوم (آخر) می‌آید: der Käse + das Brötchen = das Käsebrötchen. گاهی یک حرف اضافه می‌شود: Tomate + Suppe = Tomatensuppe.",
            "İki kelime = yeni bir kelime. Artikel ikinci (son) kelimeden gelir: der Käse + das Brötchen = das Käsebrötchen. Bazen bir harf eklenir: Tomate + Suppe = Tomatensuppe.",
            "Două cuvinte = un cuvânt nou. Articolul vine de la al doilea (ultimul) cuvânt: der Käse + das Brötchen = das Käsebrötchen. Uneori se adaugă o literă: Tomate + Suppe = Tomatensuppe.",
            "Dy fjalë = një fjalë e re. Nyja vjen nga fjala e dytë (e fundit): der Käse + das Brötchen = das Käsebrötchen. Ndonjëherë shtohet një shkronjë: Tomate + Suppe = Tomatensuppe.",
            "Хоёр үг = шинэ үг. Артиклийг хоёр дахь (сүүлийн) үг тодорхойлно: der Käse + das Brötchen = das Käsebrötchen. Заримдаа нэг үсэг нэмэгдэнэ: Tomate + Suppe = Tomatensuppe.",
            "Deux mots = un nouveau mot. L’article vient du deuxième (dernier) mot : der Käse + das Brötchen = das Käsebrötchen. Parfois, on ajoute une lettre : Tomate + Suppe = Tomatensuppe."
          ],
          "table": {
            "head": ["Wort 1", "Wort 2", "neues Wort"],
            "rows": [
              ["die Milch", "<b>der</b> Kaffee", "<b>der</b> Milchkaffee"],
              ["das Eis", "<b>der</b> Kaffee", "<b>der</b> Eiskaffee"],
              ["der Kaffee", "<b>die</b> Tasse", "<b>die</b> Kaffeetasse"],
              ["das Wasser", "<b>die</b> Flasche", "<b>die</b> Wasserflasche"]
            ]
          }
        }
      ]
    },
    {
      "id": "wuensche",
      "icon": "🌟",
      "title": "Wünsche und Antworten",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-20/\">Tag 2</a>: Danke, dir auch! / Danke, Ihnen auch!"
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Ich wünsche Ihnen noch einen schönen Tag!", "tag": "Sie",
              "tr": ["Бажаю вам гарного дня!", "أتمنى لحضرتك يومًا جميلًا!", "روز خوبی داشته باشید!", "Size iyi günler dilerim!", "Vă doresc o zi frumoasă în continuare!", "Ju uroj një ditë të bukur!", "Танд сайхан өдөр хүсье!", "Je vous souhaite une bonne fin de journée !"] },
            { "de": "Ich wünsche dir ein schönes Wochenende!", "tag": "du",
              "tr": ["Бажаю тобі гарних вихідних!", "أتمنى لك عطلة نهاية أسبوع سعيدة!", "آخر هفتهٔ خوبی داشته باشی!", "Sana iyi hafta sonları dilerim!", "Îți doresc un weekend frumos!", "Të uroj një fundjavë të bukur!", "Чамд сайхан амралтын өдрүүд хүсье!", "Je te souhaite un bon week-end !"] },
            { "de": "Danke, gleichfalls! / Danke, ebenso!",
              "tr": ["Дякую, навзаєм!", "شكرًا، وأنت كذلك!", "ممنون، همچنین!", "Teşekkürler, size de!", "Mulțumesc, la fel!", "Faleminderit, gjithashtu!", "Баярлалаа, танд ч бас!", "Merci, pareillement !"] },
            { "de": "Schade!",
              "tr": ["Шкода!", "يا للأسف!", "حیف!", "Yazık!", "Păcat!", "Sa keq!", "Харамсалтай!", "Dommage !"] }
          ]
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Ich wünsche dir schönes Wochenende.", "right": "Ich wünsche dir ein schönes Wochenende.", "why": "das Wochenende → ein schönes Wochenende (mit ein)" },
            { "wrong": "Danke, dir auch so!", "right": "Danke, dir auch!", "why": "ohne so" }
          ]
        }
      ]
    },
    {
      "id": "material",
      "icon": "🔗",
      "title": "Material und Online üben",
      "blocks": [
        {
          "type": "text",
          "title": "Bildkarten, Online-Übungen und Kahoot",
          "text": "<a href=\"/material/arbeitsblaetter/karten-cafe-und-supermarkt.pdf\" target=\"_blank\" rel=\"noopener\">Bildkarten Café und Supermarkt (PDF)</a> – mit Dialogen und Spielideen.<br><a href=\"/lektion/einkaufen/\">Online üben mit Ton: Einkaufen</a><br>Wiederhole den Tag mit dem Quiz: <a href=\"https://create.kahoot.it/details/a1-im-cafe-im-supermarkt-kahoot-quiz-deutsch-mit-dennis/b99bc94d-2c75-4332-bdae-f56ce863752c\" target=\"_blank\" rel=\"noopener\">Kahoot öffnen</a>"
        }
      ]
    }
  ],
  "note": "Alle Namen in den Beispielen sind erfunden."
};
