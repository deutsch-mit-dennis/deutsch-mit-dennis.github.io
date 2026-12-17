// Kurstagebuch – lesson 9 (protocol). Data contract: /kurstagebuch/SCHEMA.md
// Translation order (tr): uk, ar, fa, tr, ro, sq, mn, fr
// Repeated topics (family basics day 1, possessives day 2, seit day 1, modal verbs day 7, Heimat day 1, breakfast day 8)
// only as a short "Wiederholung" line with link; this file adds only what is new.
// No arrows in ar/fa strings (right-to-left text). All names in examples are invented.
window.KT_DAY = {
  "date": "2026-12-17",
  "nr": 9,
  "weekday": "Donnerstag",
  "level": "A1",
  "title": "Meine Familie – beim Arzt, zum Friseur, war und hatte",
  "intro": "Heute ging es um die Familie: Eltern, Großeltern, Onkel, Tante, Cousin und Cousine. Wir haben für die Prüfung über uns und unsere Familie gesprochen. Dazu: sein oder ihr, mit, vor und seit, wo und wohin (beim Arzt, zum Friseur, ins Kino), können und müssen und die Vergangenheit mit war und hatte.",
  "goals": [
    "Ich kann meine Familie vorstellen: Eltern, Geschwister, Großeltern, Onkel, Tante, Cousin und Cousine.",
    "Ich kann meinen Familienstand sagen: ledig, verheiratet, geschieden oder verwitwet.",
    "Ich weiß: Ein Mann hat sein Kind, eine Frau hat ihr Kind, wir haben unser Kind.",
    "Ich kann in der Prüfung (DTZ, Sprechen Teil 1) über mich und meine Familie sprechen.",
    "Ich kann mit, vor und seit + Dativ benutzen: mit den Kindern, vor zwei Jahren.",
    "Ich kann sagen, wo ich bin und wohin ich gehe: beim Bäcker, zu Ali, in die Schule, ins Kino.",
    "Ich kenne alle Formen von können und müssen.",
    "Ich kann über gestern und letzte Woche sprechen: Ich war krank. Ich hatte keine Zeit."
  ],
  "sections": [
    {
      "id": "familie",
      "icon": "👨‍👩‍👧‍👦",
      "title": "Meine Familie",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: das Kind, der Sohn, die Tochter, der Bruder, die Schwester, die Geschwister, der Enkel. Neu: Eltern, Großeltern, Onkel, Tante, Cousin und Cousine."
        },
        {
          "type": "words",
          "items": [
            { "de": "die Eltern (nur Plural)", "emoji": "👪",
              "tr": ["батьки", "الوالدان", "والدین، پدر و مادر", "anne baba, ebeveynler", "părinții", "prindërit", "эцэг эх", "les parents"] },
            { "de": "die Mutter – die Mütter", "emoji": "👩",
              "tr": ["мати, мама", "الأم", "مادر", "anne", "mama", "nëna", "ээж", "la mère"] },
            { "de": "der Vater – die Väter", "emoji": "👨",
              "tr": ["батько, тато", "الأب", "پدر", "baba", "tatăl", "babai", "аав", "le père"] },
            { "de": "die Großeltern (nur Plural)", "emoji": "👵👴",
              "tr": ["бабуся і дідусь", "الجدّ والجدّة", "پدربزرگ و مادربزرگ", "büyükanne ve büyükbaba", "bunicii", "gjyshërit", "өвөө эмээ", "les grands-parents"] },
            { "de": "die Großmutter – die Großmütter (= die Oma)", "emoji": "👵",
              "tr": ["бабуся", "الجدّة", "مادربزرگ", "büyükanne, nine", "bunica", "gjyshja", "эмээ", "la grand-mère (mamie)"] },
            { "de": "der Großvater – die Großväter (= der Opa)", "emoji": "👴",
              "tr": ["дідусь", "الجدّ", "پدربزرگ", "büyükbaba, dede", "bunicul", "gjyshi", "өвөө", "le grand-père (papi)"] },
            { "de": "der Onkel – die Onkel", "emoji": "🧔",
              "tr": ["дядько", "العمّ أو الخال", "عمو یا دایی", "amca veya dayı", "unchiul", "xhaxhai ose daja", "авга ах, нагац ах", "l’oncle"] },
            { "de": "die Tante – die Tanten", "emoji": "👩‍🦰",
              "tr": ["тітка", "العمّة أو الخالة", "عمه یا خاله", "hala veya teyze", "mătușa", "halla ose tezja", "авга эгч, нагац эгч", "la tante"] },
            { "de": "der Cousin – die Cousins", "emoji": "🧑",
              "tr": ["двоюрідний брат", "ابن العمّ أو ابن الخال", "پسرعمو، پسردایی، پسرخاله یا پسرعمه", "kuzen (erkek)", "vărul", "kushëriri", "үеэл ах, үеэл дүү (эрэгтэй)", "le cousin"] },
            { "de": "die Cousine – die Cousinen", "emoji": "👱‍♀️",
              "tr": ["двоюрідна сестра", "ابنة العمّ أو ابنة الخال", "دخترعمو، دختردایی، دخترخاله یا دخترعمه", "kuzen (kız)", "verișoara", "kushërira", "үеэл эгч, үеэл дүү (эмэгтэй)", "la cousine"] },
            { "de": "der Ehemann – die Ehemänner", "emoji": "🤵",
              "tr": ["чоловік (у шлюбі)", "الزوج", "شوهر", "koca, eş", "soțul", "burri, bashkëshorti", "нөхөр", "le mari"] },
            { "de": "die Ehefrau – die Ehefrauen", "emoji": "👰",
              "tr": ["дружина", "الزوجة", "همسر (زن)، خانم", "karı, eş", "soția", "gruaja, bashkëshortja", "эхнэр", "l’épouse, la femme"] },
            { "de": "die Ehepartner (= Mann und Frau)", "emoji": "💍",
              "tr": ["подружжя", "الزوجان", "زن و شوهر", "eşler, karı koca", "soții", "bashkëshortët", "эхнэр нөхөр хоёр", "les époux"] },
            { "de": "das Baby – die Babys", "emoji": "👶",
              "tr": ["немовля", "الرضيع", "نوزاد", "bebek", "bebelușul", "foshnja, bebja", "нялх хүүхэд", "le bébé"] },
            { "de": "die Enkelin – die Enkelinnen", "emoji": "👧",
              "tr": ["онука", "الحفيدة", "نوه (دختر)", "kız torun", "nepoata", "mbesa", "ач охин, зээ охин", "la petite-fille"] },
            { "de": "das Familientreffen – die Familientreffen", "emoji": "🎉",
              "tr": ["сімейна зустріч", "لقاء العائلة", "دورهمی خانوادگی", "aile buluşması", "reuniunea de familie", "takimi familjar", "гэр бүлийн уулзалт", "la réunion de famille"] }
          ]
        }
      ]
    },
    {
      "id": "familienstand",
      "icon": "💬",
      "title": "Der Familienstand",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: Ich bin verheiratet / ledig / geschieden. Neu: der Familienstand und verwitwet."
        },
        {
          "type": "words",
          "items": [
            { "de": "der Familienstand",
              "tr": ["сімейний стан", "الحالة الاجتماعية", "وضعیت تأهل", "medeni hâl", "starea civilă", "gjendja civile", "гэрлэлтийн байдал", "la situation familiale"] },
            { "de": "verwitwet (Der Mann oder die Frau ist gestorben.)",
              "tr": ["вдівець / вдова", "أرمل / أرملة", "همسرمرده، بیوه", "dul", "văduv / văduvă", "i ve / e ve", "бэлэвсэн", "veuf / veuve"] }
          ]
        }
      ]
    },
    {
      "id": "possessiv",
      "icon": "🏷️",
      "title": "sein oder ihr? mein, dein, unser",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-20/\">Tag 2</a>: mein, dein, Ihr, sein, ihr – bei die-Wörtern und im Plural mit -e. Neu: Wann sagt man sein, wann ihr? Und: unser / unsere."
        },
        {
          "type": "rule",
          "title": "Mann → sein, Frau → ihr",
          "text": "Die <b>Person</b> bestimmt das Wort: Mann, Kind (er / es) → <b>sein</b> / <b>seine</b>. Frau (sie) → <b>ihr</b> / <b>ihre</b>. Wir → <b>unser</b> / <b>unsere</b>.",
          "tr": [
            "Особа визначає слово: чоловік, дитина (er / es) → sein / seine. Жінка (sie) → ihr / ihre. Ми (wir) → unser / unsere.",
            "الشخص يحدّد الكلمة: رجل أو طفل (er / es): sein / seine. امرأة (sie): ihr / ihre. نحن (wir): unser / unsere.",
            "شخص کلمه را تعیین می‌کند: مرد یا بچه (er / es): sein / seine. زن (sie): ihr / ihre. ما (wir): unser / unsere.",
            "Kelimeyi kişi belirler: erkek, çocuk (er / es) → sein / seine. Kadın (sie) → ihr / ihre. Biz (wir) → unser / unsere.",
            "Persoana decide cuvântul: bărbat, copil (er / es) → sein / seine. Femeie (sie) → ihr / ihre. Noi (wir) → unser / unsere.",
            "Personi përcakton fjalën: burrë, fëmijë (er / es) → sein / seine. Grua (sie) → ihr / ihre. Ne (wir) → unser / unsere.",
            "Хэн болохоос үг хамаарна: эрэгтэй, хүүхэд (er / es) → sein / seine. Эмэгтэй (sie) → ihr / ihre. Бид (wir) → unser / unsere.",
            "La personne décide du mot : homme, enfant (er / es) → sein / seine (son, sa, ses). Femme (sie) → ihr / ihre (son, sa, ses). Nous (wir) → unser / unsere (notre, nos)."
          ],
          "table": {
            "head": ["Person", "der / das", "die / Plural"],
            "rows": [
              ["er / es (Mann, Kind)", "sein", "sein<b>e</b>"],
              ["sie (Frau)", "ihr", "ihr<b>e</b>"],
              ["wir", "<b>unser</b>", "<b>unsere</b>"]
            ]
          }
        },
        {
          "type": "examples",
          "title": "Sätze aus dem Kurs",
          "items": [
            "Mein Bruder hat zwei Kinder. Seine Kinder sind 6 und 7 Jahre alt.",
            "Meine Schwester hat ein Kind. Ihr Kind ist 6 Jahre alt."
          ]
        },
        {
          "type": "text",
          "title": "Dialog 1: Im Kursraum (mein / dein)",
          "text": "<b>Nina:</b> Hallo Ali! Hier liegt ein Heft. Ist das dein Heft?<br><b>Ali:</b> Nein, mein Heft ist grün. Aber schau mal, da liegt eine Brille! Ist das deine Brille?<br><b>Nina:</b> Oh ja, danke! Das ist meine Brille! Und wo ist dein Buch?<br><b>Ali:</b> Mein Buch ist hier, und meine Flasche ist auch da.<br><b>Nina:</b> Super! Und hier ist auch mein Kuli."
        },
        {
          "type": "text",
          "title": "Dialog 2: Timos Familie (sein / seine)",
          "text": "<b>Sara:</b> Lukas, ist das ein Foto von Timo?<br><b>Lukas:</b> Ja! Das ist Timo. Seine Familie ist sehr groß.<br><b>Sara:</b> Wie heißt seine Frau?<br><b>Lukas:</b> Seine Frau heißt Lina. Und das ist seine Tochter.<br><b>Sara:</b> Wie alt ist seine Tochter?<br><b>Lukas:</b> Sie ist zwei Jahre alt. Und seine Eltern wohnen auch hier in Berlin."
        },
        {
          "type": "text",
          "title": "Dialog 3: Wo ist Olena? (ihr / ihre)",
          "text": "<b>Timo:</b> Nina, arbeitet Olena heute?<br><b>Nina:</b> Ja! Ihre Arbeit beginnt um neun Uhr. Aber ihr Handy liegt hier auf dem Tisch!<br><b>Timo:</b> Oh nein! Und ihre Tasche ist auch noch hier!<br><b>Nina:</b> Stimmt! Ihre Brille ist auch in der Tasche.<br><b>Timo:</b> Wo ist ihr Büro? Ich bringe die Tasche zu Olena!"
        },
        {
          "type": "text",
          "title": "Dialog 4: Unser Kursfest (unser / unsere)",
          "text": "<b>Olena:</b> Hallo Ali! Am Freitag ist unser Kursfest!<br><b>Ali:</b> Ja, ich freue mich! Wann beginnt unser Fest?<br><b>Olena:</b> Um fünf Uhr. Unsere Lehrerin, Frau Martin, bringt Kuchen mit.<br><b>Ali:</b> Super! Und was machen unsere Freunde Timo und Nina?<br><b>Olena:</b> Sie bringen Getränke und Musik mit. Unser Kurs ist wirklich toll!"
        },
        {
          "type": "text",
          "title": "Dialog 5: Die neue Wohnung (dein / unser)",
          "text": "<b>Nina:</b> Hallo Sara! Danke für die Einladung! Ist das deine neue Wohnung?<br><b>Sara:</b> Ja, das ist unsere Wohnung! Mein Mann Lukas ist auch hier.<br><b>Nina:</b> Deine Wohnung ist sehr schön! Und wo sind deine Söhne?<br><b>Sara:</b> Unsere Söhne spielen im Zimmer. Und unser Hund schläft dort auf dem Stuhl!<br><b>Nina:</b> Haha, wie süß! Und die Pizza ist auch gleich fertig, oder?<br><b>Sara:</b> Ja, unser Essen steht schon auf dem Tisch!"
        },
        {
          "type": "text",
          "title": "Dialog 6: Das Picknick-Foto (alle zusammen)",
          "text": "<b>Timo:</b> Olena, schau mal! Das ist unser Deutschkurs beim Picknick!<br><b>Olena:</b> Oh, toll! Da ist Ali! Seine Familie ist auch da. Sein Sohn lacht!<br><b>Timo:</b> Ja, und dort sitzt Sara. Ihre Söhne und ihr Mann essen zusammen Obstsalat.<br><b>Olena:</b> Und wo ist mein Rucksack auf dem Foto?<br><b>Timo:</b> Dein Rucksack ist dort hinten, und unsere Musikbox steht auf dem Tisch!<br><b>Olena:</b> Stimmt! Unser Picknick war fantastisch!"
        }
      ]
    },
    {
      "id": "farben",
      "icon": "🎨",
      "title": "Farben",
      "blocks": [
        {
          "type": "text",
          "text": "schwarz kennen wir schon von <a href=\"/kurstagebuch/2026-11-26/\">Tag 3</a>. Neu: die anderen Farben."
        },
        {
          "type": "words",
          "items": [
            { "de": "rot", "emoji": "❤️", "tr": ["червоний", "أحمر", "قرمز", "kırmızı", "roșu", "i kuq", "улаан", "rouge"] },
            { "de": "blau", "emoji": "💙", "tr": ["синій", "أزرق", "آبی", "mavi", "albastru", "blu", "цэнхэр", "bleu"] },
            { "de": "grün", "emoji": "💚", "tr": ["зелений", "أخضر", "سبز", "yeşil", "verde", "i gjelbër", "ногоон", "vert"] },
            { "de": "gelb", "emoji": "💛", "tr": ["жовтий", "أصفر", "زرد", "sarı", "galben", "i verdhë", "шар", "jaune"] },
            { "de": "weiß", "emoji": "🤍", "tr": ["білий", "أبيض", "سفید", "beyaz", "alb", "i bardhë", "цагаан", "blanc"] },
            { "de": "braun", "emoji": "🤎", "tr": ["коричневий", "بنّي", "قهوه‌ای", "kahverengi", "maro", "kafe", "бор", "marron"] },
            { "de": "grau", "emoji": "🩶", "tr": ["сірий", "رمادي", "خاکستری", "gri", "gri", "gri", "саарал", "gris"] },
            { "de": "orange", "emoji": "🧡", "tr": ["помаранчевий", "برتقالي", "نارنجی", "turuncu", "portocaliu", "portokalli", "улбар шар", "orange"] },
            { "de": "rosa", "emoji": "🩷", "tr": ["рожевий", "وردي", "صورتی", "pembe", "roz", "rozë", "ягаан", "rose"] },
            { "de": "lila", "emoji": "💜", "tr": ["фіолетовий, бузковий", "بنفسجي", "بنفش", "mor", "mov", "lejla, vjollcë", "нил ягаан", "violet"] }
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Was ist deine Lieblingsfarbe? – Meine Lieblingsfarbe ist Blau.", "tag": "du",
              "tr": ["Який твій улюблений колір? – Мій улюблений колір – синій.", "ما لونك المفضّل؟ – لوني المفضّل هو الأزرق.", "رنگ مورد علاقه‌ات چیست؟ – رنگ مورد علاقه‌ام آبی است.", "En sevdiğin renk ne? – En sevdiğim renk mavi.", "Care este culoarea ta preferată? – Culoarea mea preferată este albastru.", "Cila është ngjyra jote e preferuar? – Ngjyra ime e preferuar është bluja.", "Чиний дуртай өнгө юу вэ? – Миний дуртай өнгө бол цэнхэр.", "Quelle est ta couleur préférée ? – Ma couleur préférée est le bleu."] }
          ]
        }
      ]
    },
    {
      "id": "ueber-sich",
      "icon": "🗣️",
      "title": "Über sich und die Familie sprechen (DTZ, Sprechen Teil 1)",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: Woher kommen Sie? Haben Sie Kinder? Haben Sie Geschwister? und aus / in + Land (aus der Türkei – in der Türkei). Neu: Sätze für die Prüfung DTZ, Sprechen Teil 1. Zuerst die Sätze für dich ergänzen, dann zu zweit sprechen – laut und deutlich!"
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Erzählen Sie bitte etwas über sich und Ihre Familie!", "tag": "Sie",
              "tr": ["Розкажіть, будь ласка, щось про себе і свою сім’ю!", "من فضلك، تحدّث قليلًا عن نفسك وعن عائلتك!", "لطفاً کمی دربارهٔ خودتان و خانواده‌تان تعریف کنید!", "Lütfen biraz kendinizden ve ailenizden bahsedin!", "Vă rog, povestiți ceva despre dumneavoastră și despre familia dumneavoastră!", "Ju lutem, tregoni diçka për veten dhe për familjen tuaj!", "Өөрийнхөө болон гэр бүлийнхээ тухай ярина уу!", "Parlez un peu de vous et de votre famille, s’il vous plaît !"] },
            { "de": "Ich bin verheiratet und habe drei Kinder: zwei Töchter und einen Sohn.",
              "tr": ["Я одружений / заміжня і маю трьох дітей: двох доньок і одного сина.", "أنا متزوّج / متزوّجة ولديّ ثلاثة أطفال: بنتان وولد واحد.", "من متأهل هستم و سه فرزند دارم: دو دختر و یک پسر.", "Evliyim ve üç çocuğum var: iki kızım ve bir oğlum.", "Sunt căsătorit / căsătorită și am trei copii: două fiice și un fiu.", "Jam i martuar / e martuar dhe kam tre fëmijë: dy vajza dhe një djalë.", "Би гэрлэсэн, гурван хүүхэдтэй: хоёр охин, нэг хүү.", "Je suis marié(e) et j’ai trois enfants : deux filles et un fils."] },
            { "de": "Wie alt sind Ihre Kinder? – Sie sind 6, 8 und 10 Jahre alt.", "tag": "Sie",
              "tr": ["Скільки років вашим дітям? – Їм 6, 8 і 10 років.", "كم عمر أطفالك؟ – أعمارهم 6 و8 و10 سنوات.", "بچه‌هایتان چند سال دارند؟ – آن‌ها 6، 8 و 10 ساله هستند.", "Çocuklarınız kaç yaşında? – 6, 8 ve 10 yaşındalar.", "Câți ani au copiii dumneavoastră? – Au 6, 8 și 10 ani.", "Sa vjeç janë fëmijët tuaj? – Janë 6, 8 dhe 10 vjeç.", "Таны хүүхдүүд хэдэн настай вэ? – Тэд 6, 8, 10 настай.", "Quel âge ont vos enfants ? – Ils ont 6, 8 et 10 ans."] },
            { "de": "Ich bin ledig und habe keine Kinder.",
              "tr": ["Я неодружений / незаміжня і не маю дітей.", "أنا أعزب / عزباء وليس لديّ أطفال.", "من مجرد هستم و بچه ندارم.", "Bekârım ve çocuğum yok.", "Sunt necăsătorit / necăsătorită și nu am copii.", "Jam beqar / beqare dhe nuk kam fëmijë.", "Би ганц бие, хүүхэдгүй.", "Je suis célibataire et je n’ai pas d’enfants."] },
            { "de": "Meine Familie ist klein: mein Mann, meine Tochter und ich.",
              "tr": ["Моя сім’я невелика: мій чоловік, моя донька і я.", "عائلتي صغيرة: زوجي وابنتي وأنا.", "خانوادهٔ من کوچک است: شوهرم، دخترم و من.", "Ailem küçük: eşim, kızım ve ben.", "Familia mea e mică: soțul meu, fiica mea și eu.", "Familja ime është e vogël: burri im, vajza ime dhe unë.", "Манай гэр бүл жижиг: нөхөр, охин, би гурав.", "Ma famille est petite : mon mari, ma fille et moi."] },
            { "de": "Meine Tochter geht in den Kindergarten, mein Sohn geht in die Schule.",
              "tr": ["Моя донька ходить у дитячий садок, мій син ходить до школи.", "ابنتي تذهب إلى الروضة، وابني يذهب إلى المدرسة.", "دخترم به مهدکودک می‌رود و پسرم به مدرسه می‌رود.", "Kızım anaokuluna gidiyor, oğlum okula gidiyor.", "Fiica mea merge la grădiniță, fiul meu merge la școală.", "Vajza ime shkon në kopsht, djali im shkon në shkollë.", "Миний охин цэцэрлэгт явдаг, хүү маань сургуульд явдаг.", "Ma fille va à la maternelle, mon fils va à l’école."] },
            { "de": "Meine Eltern wohnen in der Heimat. Meine Geschwister wohnen in Deutschland.",
              "tr": ["Мої батьки живуть на батьківщині. Мої брати і сестри живуть у Німеччині.", "والداي يعيشان في الوطن. وإخوتي وأخواتي يعيشون في ألمانيا.", "پدر و مادرم در وطن زندگی می‌کنند. خواهر و برادرهایم در آلمان زندگی می‌کنند.", "Annemle babam memlekette yaşıyor. Kardeşlerim Almanya’da yaşıyor.", "Părinții mei locuiesc în țara natală. Frații mei locuiesc în Germania.", "Prindërit e mi jetojnë në vendlindje. Vëllezërit dhe motrat e mia jetojnë në Gjermani.", "Миний аав ээж эх орондоо амьдардаг. Ах дүү нар маань Германд амьдардаг.", "Mes parents habitent dans mon pays d’origine. Mes frères et sœurs habitent en Allemagne."] },
            { "de": "Wo lebt deine Familie? – Meine Familie lebt im Irak.", "tag": "du",
              "tr": ["Де живе твоя сім’я? – Моя сім’я живе в Іраку.", "أين تعيش عائلتك؟ – عائلتي تعيش في العراق.", "خانواده‌ات کجا زندگی می‌کند؟ – خانواده‌ام در عراق زندگی می‌کند.", "Ailen nerede yaşıyor? – Ailem Irak’ta yaşıyor.", "Unde locuiește familia ta? – Familia mea locuiește în Irak.", "Ku jeton familja jote? – Familja ime jeton në Irak.", "Чиний гэр бүл хаана амьдардаг вэ? – Манай гэр бүл Иракт амьдардаг.", "Où vit ta famille ? – Ma famille vit en Irak."] },
            { "de": "Ich habe auch einen Onkel und zwei Cousinen in Deutschland.",
              "tr": ["У мене також є дядько і дві двоюрідні сестри в Німеччині.", "لديّ أيضًا عمّ وابنتا عمّ في ألمانيا.", "من یک عمو و دو دخترعمو هم در آلمان دارم.", "Almanya’da bir amcam ve iki kuzenim de var.", "Am și un unchi și două verișoare în Germania.", "Kam edhe një xhaxha dhe dy kushërira në Gjermani.", "Надад Германд бас нэг авга ах, хоёр үеэл эгч бий.", "J’ai aussi un oncle et deux cousines en Allemagne."] }
          ]
        },
        {
          "type": "table",
          "title": "Fragen für das Partner-Interview",
          "head": ["du", "Sie"],
          "rows": [
            ["Bist du verheiratet?", "Sind Sie verheiratet?"],
            ["Hast du Kinder? Wie alt sind sie?", "Haben Sie Kinder? Wie alt sind sie?"],
            ["Hast du Geschwister?", "Haben Sie Geschwister?"]
          ]
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Meine Familie wohnen in Syrien.", "right": "Meine Familie wohnt in Syrien.", "why": "die Familie = Singular → wohnt" },
            { "wrong": "Meine Eltern wohnt in der Türkei.", "right": "Meine Eltern wohnen in der Türkei.", "why": "die Eltern = Plural → wohnen" }
          ]
        }
      ]
    },
    {
      "id": "dialoge-familie",
      "icon": "💬",
      "title": "Zehn Dialoge: Familie",
      "blocks": [
        {
          "type": "text",
          "title": "Dialog 7: Geschwister",
          "text": "<b>Ali:</b> Hallo Nina! Hast du Geschwister?<br><b>Nina:</b> Ja, ich habe einen Bruder und eine Schwester. Und du?<br><b>Ali:</b> Ich habe zwei Brüder, aber keine Schwester.<br><b>Nina:</b> Wohnen deine Brüder auch in Deutschland?<br><b>Ali:</b> Nein, sie leben in Syrien."
        },
        {
          "type": "text",
          "title": "Dialog 8: Kinder und Alter (Sie)",
          "text": "<b>Frau Martin:</b> Guten Tag, Herr Adam! Sind Sie verheiratet?<br><b>Herr Adam:</b> Guten Tag, Frau Martin! Ja, ich bin verheiratet.<br><b>Frau Martin:</b> Haben Sie Kinder?<br><b>Herr Adam:</b> Ja, wir haben zwei Kinder: einen Sohn und eine Tochter.<br><b>Frau Martin:</b> Wie alt sind Ihre Kinder?<br><b>Herr Adam:</b> Mein Sohn ist sechs Jahre alt und meine Tochter ist zehn."
        },
        {
          "type": "text",
          "title": "Dialog 9: Ein neues Baby!",
          "text": "<b>Olena:</b> Hallo Sara! Schau mal, das ist ein Foto von meiner Schwester und ihrem Baby!<br><b>Sara:</b> Oh, wie süß! Ist das ein Junge oder ein Mädchen?<br><b>Olena:</b> Ein Mädchen. Es ist erst drei Monate alt.<br><b>Sara:</b> Und du, Olena? Hast du auch Kinder?<br><b>Olena:</b> Nein, ich bin ledig und habe keine Kinder. Aber jetzt bin ich Tante!"
        },
        {
          "type": "text",
          "title": "Dialog 10: Oma und Opa",
          "text": "<b>Timo:</b> Lukas, wer ist das auf dem Foto? Sind das deine Eltern?<br><b>Lukas:</b> Nein, das sind meine Großeltern: mein Opa und meine Oma.<br><b>Timo:</b> Wie alt ist deine Großmutter?<br><b>Lukas:</b> Meine Oma ist siebzig (70) Jahre alt. Mein Großvater ist zweiundsiebzig (72).<br><b>Timo:</b> Wohnen deine Großeltern hier in Berlin?<br><b>Lukas:</b> Ja, sie wohnen in Berlin. Ich besuche sie oft am Sonntag."
        },
        {
          "type": "text",
          "title": "Dialog 11: Eine große Familie",
          "text": "<b>Nina:</b> Olena, ist deine Familie groß?<br><b>Olena:</b> Ja, sehr groß! Meine Eltern leben in der Ukraine. Ich habe auch einen Onkel und zwei Tanten.<br><b>Nina:</b> Hast du auch Cousins und Cousinen?<br><b>Olena:</b> Ja, ich habe drei Cousins und eine Cousine! Am Wochenende essen wir oft alle zusammen.<br><b>Nina:</b> Das klingt super!"
        },
        {
          "type": "text",
          "title": "Dialog 12: Herkunft und Familienstand (Sie)",
          "text": "<b>Frau Otto:</b> Guten Morgen, Herr Simon! Woher kommen Sie?<br><b>Herr Simon:</b> Guten Morgen, Frau Otto! Ich komme aus Albanien. Und Sie?<br><b>Frau Otto:</b> Ich komme aus Rumänien. Leben Ihre Eltern auch in Deutschland?<br><b>Herr Simon:</b> Nein, meine Eltern leben in Albanien. Ich bin geschieden und habe ein Kind, einen Sohn. Er lebt bei mir in Köln.<br><b>Frau Otto:</b> Wie schön! Wie alt ist Ihr Sohn?<br><b>Herr Simon:</b> Er ist zwölf Jahre alt."
        },
        {
          "type": "text",
          "title": "Dialog 13: Die Enkelkinder (Sie)",
          "text": "<b>Frau Martin:</b> Guten Abend, Frau Otto! Das ist mein Mann.<br><b>Frau Otto:</b> Guten Abend! Freut mich sehr. Haben Sie Kinder?<br><b>Frau Martin:</b> Ja, wir haben zwei Töchter. Sie sind acht und elf Jahre alt. Und Sie, Frau Otto?<br><b>Frau Otto:</b> Ich bin verwitwet. Aber ich habe zwei Enkel und eine Enkelin! Sie besuchen mich oft.<br><b>Frau Martin:</b> Oh, das ist sehr schön!"
        },
        {
          "type": "text",
          "title": "Dialog 14: Das Familientreffen",
          "text": "<b>Sara:</b> Ali, was machst du am Sonntag?<br><b>Ali:</b> Am Sonntag haben wir ein großes Familientreffen bei meinen Eltern.<br><b>Sara:</b> Wer kommt alles?<br><b>Ali:</b> Meine Mutter, mein Vater, meine Oma und meine Tante mit meinem Cousin.<br><b>Sara:</b> Und was macht ihr zusammen?<br><b>Ali:</b> Wir essen zusammen, trinken Tee und sprechen viel. Das wird sehr schön!"
        },
        {
          "type": "text",
          "title": "Dialog 15: Kleine Familie, große Familie",
          "text": "<b>Lukas:</b> Timo, bist du verheiratet?<br><b>Timo:</b> Ja, ich bin verheiratet. Meine Frau heißt Lina.<br><b>Lukas:</b> Habt ihr Kinder?<br><b>Timo:</b> Ja, wir haben ein Kind, eine Tochter. Sie ist zwei Jahre alt und geht bald in den Kindergarten.<br><b>Lukas:</b> Und hast du Geschwister?<br><b>Timo:</b> Nein, ich habe keine Geschwister. Und du?<br><b>Lukas:</b> Ich habe drei Schwestern!"
        },
        {
          "type": "text",
          "title": "Dialog 16: Prüfungstraining DTZ, Sprechen Teil 1",
          "text": "<b>Frau Martin:</b> Guten Tag! Erzählen Sie bitte etwas über sich und Ihre Familie!<br><b>Ali:</b> Gern! Ich heiße Ali und komme aus Syrien. Jetzt wohne ich mit meiner Familie in Bonn.<br><b>Frau Martin:</b> Sind Sie verheiratet? Haben Sie Kinder?<br><b>Ali:</b> Ja, ich bin verheiratet. Wir haben drei Kinder: zwei Söhne und eine Tochter. Sie sind fünf, acht und zwölf Jahre alt.<br><b>Frau Martin:</b> Haben Sie auch Geschwister?<br><b>Ali:</b> Ja, ich habe zwei Brüder. Sie leben noch in Syrien. Meine Eltern wohnen aber hier in Deutschland.<br><b>Frau Martin:</b> Vielen Dank! Das war sehr gut."
        }
      ]
    },
    {
      "id": "heimat",
      "icon": "🏡",
      "title": "In der Heimat: Frühstück und Freizeit",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: in meiner Heimat, von <a href=\"/kurstagebuch/2026-11-20/\">Tag 2</a>: das Heimatland und von <a href=\"/kurstagebuch/2026-12-11/\">Tag 8</a>: das Frühstück. Neu: im Heimatland und Fragen für das Gespräch."
        },
        {
          "type": "rule",
          "title": "in der Heimat – im Heimatland",
          "text": "<b>die</b> Heimat → in <b>der</b> Heimat, in mein<b>er</b> Heimat.<br><b>das</b> Heimatland → <b>im</b> Heimatland, in mein<b>em</b> Heimatland.",
          "tr": [
            "die Heimat → in der Heimat, in meiner Heimat (на батьківщині, на моїй батьківщині). das Heimatland → im Heimatland, in meinem Heimatland (у рідній країні, у моїй рідній країні).",
            "الوطن (مؤنث): في الوطن، في وطني. البلد الأصلي (محايد): في البلد الأصلي، في بلدي.",
            "وطن (مؤنث): در وطن، در وطنم. کشورِ خود (خنثی): در کشورِ خود، در کشورم.",
            "die Heimat → in der Heimat, in meiner Heimat (memlekette, memleketimde). das Heimatland → im Heimatland, in meinem Heimatland (anavatanda, ülkemde).",
            "die Heimat → in der Heimat, in meiner Heimat (în patrie, în patria mea). das Heimatland → im Heimatland, in meinem Heimatland (în țara natală, în țara mea natală).",
            "die Heimat → in der Heimat, in meiner Heimat (në atdhe, në vendlindjen time). das Heimatland → im Heimatland, in meinem Heimatland (në vendin e origjinës, në vendin tim).",
            "die Heimat → in der Heimat, in meiner Heimat (эх орондоо, миний эх оронд). das Heimatland → im Heimatland, in meinem Heimatland (төрсөн нутагтаа, миний төрсөн оронд).",
            "die Heimat → in der Heimat, in meiner Heimat (au pays, dans mon pays). das Heimatland → im Heimatland, in meinem Heimatland (dans le pays d’origine, dans mon pays d’origine)."
          ]
        },
        {
          "type": "phrases",
          "items": [
            { "de": "Was essen die Menschen in Ihrer Heimat zum Frühstück?", "tag": "Sie",
              "tr": ["Що їдять люди на сніданок у вас на батьківщині?", "ماذا يأكل الناس على الفطور في وطنك؟", "مردم در وطن شما برای صبحانه چه می‌خورند؟", "Memleketinizde insanlar kahvaltıda ne yer?", "Ce mănâncă oamenii la micul dejun în țara dumneavoastră natală?", "Çfarë hanë njerëzit për mëngjes në vendlindjen tuaj?", "Танай эх оронд хүмүүс өглөөний цайндаа юу иддэг вэ?", "Qu’est-ce que les gens mangent au petit-déjeuner dans votre pays d’origine ?"] },
            { "de": "In meiner Heimat essen die Menschen zum Frühstück Eier, Brot und Käse.",
              "tr": ["На моїй батьківщині люди їдять на сніданок яйця, хліб і сир.", "في وطني يأكل الناس على الفطور البيض والخبز والجبن.", "در وطن من مردم برای صبحانه تخم‌مرغ، نان و پنیر می‌خورند.", "Memleketimde insanlar kahvaltıda yumurta, ekmek ve peynir yer.", "În țara mea natală oamenii mănâncă la micul dejun ouă, pâine și brânză.", "Në vendlindjen time njerëzit hanë për mëngjes vezë, bukë dhe djathë.", "Манай эх оронд хүмүүс өглөөний цайндаа өндөг, талх, бяслаг иддэг.", "Dans mon pays, les gens mangent des œufs, du pain et du fromage au petit-déjeuner."] },
            { "de": "In meinem Heimatland essen wir zum Frühstück Suppe und trinken Tee mit Milch.",
              "tr": ["У моїй рідній країні ми їмо на сніданок суп і п’ємо чай з молоком.", "في بلدي نأكل الشوربة على الفطور ونشرب الشاي بالحليب.", "در کشور من برای صبحانه سوپ می‌خوریم و چای با شیر می‌نوشیم.", "Ülkemde kahvaltıda çorba ve sütlü çay içeriz.", "În țara mea mâncăm supă la micul dejun și bem ceai cu lapte.", "Në vendin tim hamë supë për mëngjes dhe pimë çaj me qumësht.", "Манай оронд бид өглөөний цайндаа шөл идэж, сүүтэй цай уудаг.", "Dans mon pays, nous mangeons de la soupe au petit-déjeuner et nous buvons du thé au lait."] },
            { "de": "Wie verbringen Sie Ihre Freizeit mit Ihren Kindern? = Was machen Sie am Wochenende mit Ihren Kindern?", "tag": "Sie",
              "tr": ["Як ви проводите вільний час зі своїми дітьми? = Що ви робите з дітьми у вихідні?", "كيف تقضي وقت فراغك مع أطفالك؟ = ماذا تفعل مع أطفالك في عطلة نهاية الأسبوع؟", "اوقات فراغتان را با بچه‌هایتان چطور می‌گذرانید؟ = آخر هفته با بچه‌هایتان چه کار می‌کنید؟", "Boş zamanınızı çocuklarınızla nasıl geçiriyorsunuz? = Hafta sonu çocuklarınızla ne yapıyorsunuz?", "Cum vă petreceți timpul liber cu copiii dumneavoastră? = Ce faceți în weekend cu copiii?", "Si e kaloni kohën e lirë me fëmijët tuaj? = Çfarë bëni me fëmijët në fundjavë?", "Та хүүхдүүдтэйгээ чөлөөт цагаа хэрхэн өнгөрүүлдэг вэ? = Амралтын өдрүүдэд хүүхдүүдтэйгээ юу хийдэг вэ?", "Comment passez-vous votre temps libre avec vos enfants ? = Que faites-vous avec vos enfants le week-end ?"] },
            { "de": "Wir gehen auf den Spielplatz, malen und kochen zusammen.",
              "tr": ["Ми ходимо на дитячий майданчик, малюємо і разом готуємо.", "نذهب إلى ساحة اللعب، ونرسم ونطبخ معًا.", "ما به زمین بازی می‌رویم، نقاشی می‌کشیم و با هم آشپزی می‌کنیم.", "Oyun parkına gidiyoruz, resim yapıyoruz ve birlikte yemek pişiriyoruz.", "Mergem la locul de joacă, desenăm și gătim împreună.", "Shkojmë në këndin e lojërave, vizatojmë dhe gatuajmë bashkë.", "Бид тоглоомын талбай руу явж, зураг зурж, хамтдаа хоол хийдэг.", "Nous allons à l’aire de jeux, nous dessinons et nous cuisinons ensemble."] }
          ]
        }
      ]
    },
    {
      "id": "dativ",
      "icon": "🧩",
      "title": "mit, vor, seit + Dativ",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: seit + Dativ (Ich lerne seit 2 Monaten Deutsch). Neu: Auch nach mit und vor kommt der Dativ."
        },
        {
          "type": "rule",
          "title": "mit und vor + Dativ – im Plural + n",
          "text": "Wie bei <b>seit</b> kommt auch nach <b>mit</b> und <b>vor</b> der Dativ – im Plural mit <b>-n</b>: die Freunde → mit den Freunde<b>n</b>.<br><b>mit</b> = zusammen. <b>vor</b> = ein Zeitpunkt in der Vergangenheit.",
          "tr": [
            "Як і після seit, після mit і vor теж іде давальний відмінок (Dativ), у множині з -n: die Freunde → mit den Freunden. mit = разом з. vor = тому (момент у минулому).",
            "كما بعد seit، يأتي بعد mit وvor أيضًا حالة الجر (Dativ)، وفي الجمع مع ‎-n: die Freunde تصبح mit den Freunden. mit = مع. vor = قبل (لحظة في الماضي، مثل: قبل سنتين).",
            "مثل seit، بعد از mit و vor هم حالت Dativ می‌آید و در جمع ‎-n می‌گیرد: die Freunde می‌شود mit den Freunden. mit = با. vor = پیش (یک زمان در گذشته، مثلاً دو سال پیش).",
            "seit’ta olduğu gibi mit ve vor’dan sonra da Dativ gelir, çoğulda -n ile: die Freunde → mit den Freunden. mit = ile, birlikte. vor = önce (geçmişte bir an).",
            "La fel ca după seit, și după mit și vor vine dativul, la plural cu -n: die Freunde → mit den Freunden. mit = cu, împreună. vor = acum … (un moment în trecut).",
            "Si pas seit, edhe pas mit dhe vor vjen rasa dhanore (Dativ), në shumës me -n: die Freunde → mit den Freunden. mit = me, bashkë. vor = para … (një moment në të kaluarën).",
            "seit-ийн адил mit, vor-ын дараа ч Dativ орно, олон тоонд -n нэмнэ: die Freunde → mit den Freunden. mit = хамт, -тай. vor = … өмнө (өнгөрсөн нэг агшин).",
            "Comme après seit, après mit et vor vient aussi le datif, au pluriel avec -n : die Freunde → mit den Freunden. mit = avec. vor = il y a (un moment dans le passé)."
          ],
          "table": {
            "head": ["Singular", "Plural", "Dativ Plural"],
            "rows": [
              ["der Bruder", "die Brüder", "mit den Brüder<b>n</b>"],
              ["der Tag", "die Tage", "vor drei Tage<b>n</b>"],
              ["das Jahr", "die Jahre", "vor zwei Jahre<b>n</b>"]
            ]
          }
        },
        {
          "type": "examples",
          "title": "Sätze aus dem Kurs",
          "items": [
            "Ich bin vor zwei Jahren nach Deutschland gekommen.",
            "Am Wochenende spiele ich mit den Kindern."
          ]
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Ich bin seit zwei Jahren nach Deutschland gekommen.", "right": "Ich bin vor zwei Jahren nach Deutschland gekommen.", "why": "kommen = ein Zeitpunkt in der Vergangenheit → vor" },
            { "wrong": "Ich spiele mit den Kinder.", "right": "Ich spiele mit den Kindern.", "why": "Dativ Plural: + n" }
          ]
        }
      ]
    },
    {
      "id": "modalverben",
      "icon": "💪",
      "title": "können und müssen – alle Formen",
      "blocks": [
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-12-10/\">Tag 7</a>: Das Modalverb steht auf Platz 2, das zweite Verb im Infinitiv am Ende. Neu: alle Formen von können und müssen."
        },
        {
          "type": "table",
          "head": ["Person", "können", "müssen"],
          "rows": [
            ["ich", "kann", "muss"],
            ["du", "kann<b>st</b>", "muss<b>t</b>"],
            ["er / es / sie", "kann", "muss"],
            ["wir", "können", "müssen"],
            ["ihr", "könn<b>t</b>", "müss<b>t</b>"],
            ["sie / Sie", "können", "müssen"]
          ]
        },
        {
          "type": "rule",
          "title": "ich kann – er kann",
          "text": "Bei <b>ich</b> und <b>er / sie / es</b> ist die Form gleich, ohne Endung: ich <b>kann</b>, er <b>kann</b> – ich <b>muss</b>, sie <b>muss</b>.<br>Im Singular ändert sich der Vokal: können → k<b>a</b>nn, müssen → m<b>u</b>ss.",
          "tr": [
            "У ich і er / sie / es форма однакова, без закінчення: ich kann, er kann – ich muss, sie muss. В однині змінюється голосна: können → kann, müssen → muss.",
            "مع ich وer / sie / es الشكل نفسه وبدون نهاية: ich kann، er kann – ich muss، sie muss. في المفرد يتغيّر حرف العلّة: können تصبح kann، وmüssen تصبح muss.",
            "با ich و er / sie / es شکل یکسان است و پایانه ندارد: ich kann، er kann – ich muss، sie muss. در مفرد حرف صدادار عوض می‌شود: können می‌شود kann و müssen می‌شود muss.",
            "ich ve er / sie / es’te biçim aynıdır, eksizdir: ich kann, er kann – ich muss, sie muss. Tekilde ünlü değişir: können → kann, müssen → muss.",
            "La ich și er / sie / es forma e aceeași, fără terminație: ich kann, er kann – ich muss, sie muss. La singular se schimbă vocala: können → kann, müssen → muss.",
            "Te ich dhe er / sie / es forma është e njëjtë, pa mbaresë: ich kann, er kann – ich muss, sie muss. Në njëjës ndryshon zanorja: können → kann, müssen → muss.",
            "ich болон er / sie / es-д хэлбэр ижил, нөхцөлгүй: ich kann, er kann – ich muss, sie muss. Ганц тоонд эгшиг өөрчлөгдөнө: können → kann, müssen → muss.",
            "Avec ich et er / sie / es, la forme est la même, sans terminaison : ich kann, er kann – ich muss, sie muss. Au singulier, la voyelle change : können → kann, müssen → muss."
          ]
        },
        {
          "type": "examples",
          "title": "Sätze aus dem Kurs",
          "items": [
            "Ich muss den Elternabend organisieren.",
            "Kannst du meine Tochter vom Kindergarten abholen?"
          ]
        },
        {
          "type": "words",
          "title": "Neue Wörter",
          "items": [
            { "de": "der Elternabend – die Elternabende",
              "tr": ["батьківські збори", "اجتماع أولياء الأمور", "جلسهٔ اولیا و مربیان", "veli toplantısı", "ședința cu părinții", "mbledhja e prindërve", "эцэг эхийн хурал", "la réunion de parents"] },
            { "de": "organisieren – Wir organisieren ein Fest.",
              "tr": ["організовувати – Ми організовуємо свято.", "ينظّم – نحن ننظّم حفلة.", "سازماندهی کردن – ما یک جشن ترتیب می‌دهیم.", "düzenlemek – Bir parti düzenliyoruz.", "a organiza – Organizăm o petrecere.", "organizoj – Ne organizojmë një festë.", "зохион байгуулах – Бид баяр зохион байгуулна.", "organiser – Nous organisons une fête."] },
            { "de": "vorbereiten – Ich bereite das Essen vor.",
              "tr": ["готувати, підготувати – Я готую їжу.", "يُحضِّر – أنا أُحضِّر الطعام.", "آماده کردن – من غذا را آماده می‌کنم.", "hazırlamak – Yemeği hazırlıyorum.", "a pregăti – Pregătesc mâncarea.", "përgatis – Unë përgatis ushqimin.", "бэлтгэх – Би хоол бэлтгэж байна.", "préparer – Je prépare le repas."] }
          ]
        }
      ]
    },
    {
      "id": "beim-zum",
      "icon": "💇",
      "title": "beim Arzt, zum Friseur – bei Ali, zu Aldi",
      "blocks": [
        {
          "type": "rule",
          "title": "Beruf: beim / zum – Person, Firma: bei / zu",
          "text": "<b>Wo?</b> Beruf → <b>beim</b> (= bei dem): beim Arzt. Person oder Firma → <b>bei</b>: bei Ali, bei Aldi.<br><b>Wohin?</b> Beruf → <b>zum</b> (= zu dem): zum Friseur. Person oder Firma → <b>zu</b>: zu Ali, zu Lidl.",
          "tr": [
            "Wo? (де?) Професія → beim (= bei dem): beim Arzt (у лікаря). Людина або фірма → bei: bei Ali, bei Aldi. Wohin? (куди?) Професія → zum (= zu dem): zum Friseur (до перукаря). Людина або фірма → zu: zu Ali, zu Lidl.",
            "Wo? (أين؟) مع المهنة: beim (= bei dem): beim Arzt (عند الطبيب). مع اسم شخص أو شركة: bei: bei Ali، bei Aldi. Wohin? (إلى أين؟) مع المهنة: zum (= zu dem): zum Friseur (إلى الحلّاق). مع اسم شخص أو شركة: zu: zu Ali، zu Lidl.",
            "Wo? (کجا؟) با شغل: beim (= bei dem): beim Arzt (پیش دکتر). با اسم شخص یا شرکت: bei: bei Ali، bei Aldi. Wohin? (به کجا؟) با شغل: zum (= zu dem): zum Friseur (پیش آرایشگر). با اسم شخص یا شرکت: zu: zu Ali، zu Lidl.",
            "Wo? (nerede?) Meslek → beim (= bei dem): beim Arzt (doktorda). Kişi veya firma → bei: bei Ali, bei Aldi. Wohin? (nereye?) Meslek → zum (= zu dem): zum Friseur (kuaföre). Kişi veya firma → zu: zu Ali, zu Lidl.",
            "Wo? (unde?) Profesie → beim (= bei dem): beim Arzt (la doctor). Persoană sau firmă → bei: bei Ali, bei Aldi. Wohin? (încotro?) Profesie → zum (= zu dem): zum Friseur (la frizer). Persoană sau firmă → zu: zu Ali, zu Lidl.",
            "Wo? (ku?) Profesion → beim (= bei dem): beim Arzt (te mjeku). Person ose firmë → bei: bei Ali, bei Aldi. Wohin? (për ku?) Profesion → zum (= zu dem): zum Friseur (te berberi). Person ose firmë → zu: zu Ali, zu Lidl.",
            "Wo? (хаана?) Мэргэжил → beim (= bei dem): beim Arzt (эмчид). Хүн эсвэл компани → bei: bei Ali, bei Aldi. Wohin? (хаашаа?) Мэргэжил → zum (= zu dem): zum Friseur (үсчин рүү). Хүн эсвэл компани → zu: zu Ali, zu Lidl.",
            "Wo ? (où ?) Métier → beim (= bei dem) : beim Arzt (chez le médecin). Personne ou entreprise → bei : bei Ali, bei Aldi. Wohin ? (où ? direction) Métier → zum (= zu dem) : zum Friseur (chez le coiffeur). Personne ou entreprise → zu : zu Ali, zu Lidl."
          ],
          "table": {
            "head": ["", "Wo? 📍", "Wohin? 🚶"],
            "rows": [
              ["Beruf", "Ich bin <b>beim</b> Friseur.<br>Ich kaufe <b>beim</b> Bäcker ein.", "Ich gehe <b>zum</b> Arzt.<br>Ich fahre <b>zum</b> Bäcker."],
              ["Person, Firma", "Ich bin <b>bei</b> Ali.<br>Ich kaufe <b>bei</b> Aldi ein.", "Ich fahre <b>zu</b> Ali.<br>Ich gehe <b>zu</b> Aldi."]
            ]
          }
        },
        {
          "type": "warn",
          "items": [
            { "wrong": "Ich gehe zu Arzt.", "right": "Ich gehe zum Arzt.", "why": "Beruf → zum (= zu dem)" },
            { "wrong": "Ich bin beim Ali.", "right": "Ich bin bei Ali.", "why": "Name von einer Person → bei, ohne dem" }
          ]
        }
      ]
    },
    {
      "id": "gebaeude",
      "icon": "🏫",
      "title": "in der Schule – in die Schule (Wo? Wohin?)",
      "blocks": [
        {
          "type": "rule",
          "title": "Gebäude: Wo? + Dativ – Wohin? + Akkusativ",
          "text": "<b>Wo?</b> + Dativ: die → <b>in der</b>, der / das → <b>im</b> (= in dem).<br><b>Wohin?</b> + Akkusativ: die → <b>in die</b>, der → <b>in den</b>, das → <b>ins</b> (= in das).",
          "tr": [
            "Wo? (де?) + давальний відмінок: die → in der, der / das → im (= in dem). Wohin? (куди?) + знахідний відмінок: die → in die, der → in den, das → ins (= in das).",
            "Wo? (أين؟) + حالة الجر (Dativ): مع die نقول in der، ومع der / das نقول im (= in dem). Wohin? (إلى أين؟) + حالة المفعول به (Akkusativ): مع die نقول in die، ومع der نقول in den، ومع das نقول ins (= in das).",
            "Wo? (کجا؟) + حالت Dativ: با die می‌گوییم in der، با der / das می‌گوییم im (= in dem). Wohin? (به کجا؟) + حالت Akkusativ: با die می‌گوییم in die، با der می‌گوییم in den، با das می‌گوییم ins (= in das).",
            "Wo? (nerede?) + Dativ: die → in der, der / das → im (= in dem). Wohin? (nereye?) + Akkusativ: die → in die, der → in den, das → ins (= in das).",
            "Wo? (unde?) + dativ: die → in der, der / das → im (= in dem). Wohin? (încotro?) + acuzativ: die → in die, der → in den, das → ins (= in das).",
            "Wo? (ku?) + rasa dhanore: die → in der, der / das → im (= in dem). Wohin? (për ku?) + rasa kallëzore: die → in die, der → in den, das → ins (= in das).",
            "Wo? (хаана?) + Dativ: die → in der, der / das → im (= in dem). Wohin? (хаашаа?) + Akkusativ: die → in die, der → in den, das → ins (= in das).",
            "Wo ? (où ?) + datif : die → in der, der / das → im (= in dem). Wohin ? (où ? direction) + accusatif : die → in die, der → in den, das → ins (= in das)."
          ],
          "table": {
            "head": ["Gebäude", "Wo? 📍", "Wohin? 🚶"],
            "rows": [
              ["die Schule", "Ich bin <b>in der</b> Schule.", "Ich gehe <b>in die</b> Schule."],
              ["der Supermarkt", "Ich kaufe <b>im</b> Supermarkt ein.", "Ich gehe <b>in den</b> Supermarkt."],
              ["das Kino", "Ich bin <b>im</b> Kino.", "Ich fahre <b>ins</b> Kino."],
              ["das Museum, das Theater", "<b>im</b> Museum, <b>im</b> Theater", "<b>ins</b> Museum, <b>ins</b> Theater"]
            ]
          }
        },
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: Wo? zu Hause – Wohin? nach Hause."
        },
        {
          "type": "text",
          "title": "Dialog 17: Beim Bäcker, zum Arzt",
          "text": "<b>Nina:</b> Hallo Ali! Wo bist du gerade?<br><b>Ali:</b> Ich bin beim Bäcker und kaufe Brötchen. Und du? Wohin gehst du?<br><b>Nina:</b> Ich gehe zum Arzt. Ich habe um zehn Uhr einen Termin.<br><b>Ali:</b> Oh, gute Besserung! Und was machst du am Nachmittag?<br><b>Nina:</b> Am Nachmittag fahre ich zum Friseur.<br><b>Ali:</b> Alles klar! Bis morgen!"
        },
        {
          "type": "text",
          "title": "Dialog 18: Bei Aldi, zu Ali",
          "text": "<b>Timo:</b> Hallo Sara! Wo kaufst du heute ein?<br><b>Sara:</b> Ich kaufe bei Aldi ein. Komm doch mit!<br><b>Timo:</b> Tut mir leid, ich habe keine Zeit. Ich fahre jetzt zu Ali. Wir lernen zusammen Deutsch.<br><b>Sara:</b> Ach so! Ist Olena auch bei Ali?<br><b>Timo:</b> Nein, Olena geht heute zu Lidl und kauft Getränke.<br><b>Sara:</b> Okay, viel Spaß! Viele Grüße an Ali!"
        },
        {
          "type": "text",
          "title": "Dialog 19: Schule, Museum, Kino (Sie)",
          "text": "<b>Frau Martin:</b> Guten Morgen, Herr Adam! Wohin gehen Sie heute?<br><b>Herr Adam:</b> Ich gehe zuerst in die Schule. Mein Sohn hat dort ein Fest.<br><b>Frau Martin:</b> Oh, schön! Und wo sind Sie am Nachmittag?<br><b>Herr Adam:</b> Am Nachmittag bin ich mit meiner Frau im Museum. Und Sie?<br><b>Frau Martin:</b> Ich fahre heute Abend mit meiner Schwester ins Kino.<br><b>Herr Adam:</b> Viel Spaß im Kino!"
        },
        {
          "type": "text",
          "title": "Dialog 20: Supermarkt, Park, Theater",
          "text": "<b>Lukas:</b> Hallo Olena! Ich gehe jetzt in den Supermarkt. Brauchst du etwas?<br><b>Olena:</b> Ja, bitte kauf zwei Flaschen Wasser!<br><b>Lukas:</b> Gern! Wo bist du gerade?<br><b>Olena:</b> Ich bin im Park und gehe spazieren. Aber um 19 Uhr fahre ich ins Theater.<br><b>Lukas:</b> Oh, toll! Warst du gestern auch im Theater?<br><b>Olena:</b> Nein, gestern war ich nur im Supermarkt und dann zu Hause."
        },
        {
          "type": "text",
          "title": "Dialog 21: Am Samstag (alles gemischt)",
          "text": "<b>Sara:</b> Hallo Ali! Wo bist du? Bist du schon im Supermarkt?<br><b>Ali:</b> Nein, ich bin noch beim Friseur. Danach gehe ich schnell zu Aldi und kaufe Obst.<br><b>Sara:</b> Gut! Und wo ist Timo?<br><b>Ali:</b> Timo ist noch in der Schule. Aber er fährt gleich ins Kino. Kommst du mit ins Kino?<br><b>Sara:</b> Gern! Ich fahre zuerst zu Nina und dann gehen wir zusammen ins Kino!"
        },
        {
          "type": "text",
          "title": "Dialog 22: Pläne für Sonntag (Sie)",
          "text": "<b>Herr Simon:</b> Guten Tag, Frau Otto! Wohin fahren Sie heute?<br><b>Frau Otto:</b> Ich fahre zuerst zum Bäcker und dann in den Supermarkt.<br><b>Herr Simon:</b> Und am Sonntag? Bleiben Sie zu Hause?<br><b>Frau Otto:</b> Nein, am Vormittag gehe ich zu Nina und wir fahren zusammen ins Museum.<br><b>Herr Simon:</b> Das klingt schön! Ich gehe am Sonntag ins Theater.<br><b>Frau Otto:</b> Viel Spaß im Theater, Herr Simon!"
        }
      ]
    },
    {
      "id": "war-hatte",
      "icon": "🕰️",
      "title": "Gestern: war und hatte",
      "blocks": [
        {
          "type": "table",
          "head": ["Person", "sein: heute → gestern", "haben: heute → gestern"],
          "rows": [
            ["ich", "bin → <b>war</b>", "habe → <b>hatte</b>"],
            ["du", "bist → <b>warst</b>", "hast → <b>hattest</b>"],
            ["er / es / sie", "ist → <b>war</b>", "hat → <b>hatte</b>"],
            ["wir", "sind → <b>waren</b>", "haben → <b>hatten</b>"],
            ["ihr", "seid → <b>wart</b>", "habt → <b>hattet</b>"],
            ["sie / Sie", "sind → <b>waren</b>", "haben → <b>hatten</b>"]
          ]
        },
        {
          "type": "rule",
          "title": "war und hatte",
          "text": "Für gestern sagen wir bei sein und haben meistens <b>war</b> und <b>hatte</b>. ich und er / sie / es haben die gleiche Form: ich <b>war</b>, er <b>war</b> – ich <b>hatte</b>, sie <b>hatte</b>.",
          "tr": [
            "Для минулого (вчора) у sein і haben зазвичай кажемо war і hatte. ich і er / sie / es мають однакову форму: ich war, er war – ich hatte, sie hatte.",
            "للماضي (أمس) نستعمل مع sein وhaben غالبًا war وhatte. ‏ich وer / sie / es لهما نفس الشكل: ich war، er war – ich hatte، sie hatte.",
            "برای گذشته (دیروز) با sein و haben معمولاً war و hatte می‌گوییم. ich و er / sie / es شکل یکسان دارند: ich war، er war – ich hatte، sie hatte.",
            "Geçmiş için (dün) sein ve haben’de çoğunlukla war ve hatte deriz. ich ve er / sie / es aynı biçimdedir: ich war, er war – ich hatte, sie hatte.",
            "Pentru trecut (ieri), la sein și haben spunem de obicei war și hatte. ich și er / sie / es au aceeași formă: ich war, er war – ich hatte, sie hatte.",
            "Për të kaluarën (dje) te sein dhe haben themi zakonisht war dhe hatte. ich dhe er / sie / es kanë të njëjtën formë: ich war, er war – ich hatte, sie hatte.",
            "Өнгөрсөн цагт (өчигдөр) sein, haben-ий оронд ихэвчлэн war, hatte гэж хэлнэ. ich болон er / sie / es ижил хэлбэртэй: ich war, er war – ich hatte, sie hatte.",
            "Pour le passé (hier), avec sein et haben on dit surtout war et hatte. ich et er / sie / es ont la même forme : ich war, er war – ich hatte, sie hatte."
          ]
        },
        {
          "type": "words",
          "title": "Wann? letzte, letzten, letztes",
          "items": [
            { "de": "gestern",
              "tr": ["вчора", "أمس", "دیروز", "dün", "ieri", "dje", "өчигдөр", "hier"] },
            { "de": "letzte Woche (die Woche)",
              "tr": ["минулого тижня", "الأسبوع الماضي", "هفتهٔ گذشته", "geçen hafta", "săptămâna trecută", "javën e kaluar", "өнгөрсөн долоо хоногт", "la semaine dernière"] },
            { "de": "letzten Montag (der Montag)",
              "tr": ["минулого понеділка", "يوم الاثنين الماضي", "دوشنبهٔ گذشته", "geçen pazartesi", "lunea trecută", "të hënën e kaluar", "өнгөрсөн даваа гарагт", "lundi dernier"] },
            { "de": "letztes Jahr (das Jahr)",
              "tr": ["торік, минулого року", "السنة الماضية", "سال گذشته، پارسال", "geçen yıl", "anul trecut", "vitin e kaluar", "өнгөрсөн жил, ноднин", "l’année dernière"] },
            { "de": "letztes Wochenende (das Wochenende)",
              "tr": ["минулих вихідних", "عطلة نهاية الأسبوع الماضية", "آخر هفتهٔ گذشته", "geçen hafta sonu", "weekendul trecut", "fundjavën e kaluar", "өнгөрсөн амралтын өдрүүдэд", "le week-end dernier"] }
          ]
        },
        {
          "type": "text",
          "text": "Wiederholung von <a href=\"/kurstagebuch/2026-11-19/\">Tag 1</a>: Die Zeit kann auf Platz 1 stehen, das Verb bleibt auf Platz 2: Gestern hatte ich einen Termin."
        },
        {
          "type": "examples",
          "title": "Sätze aus dem Kurs",
          "items": [
            "Letzte Woche war ich beim Arzt. Ich hatte einen Termin.",
            "Gestern hatte ich Kopfschmerzen. Heute habe ich keine Kopfschmerzen."
          ]
        },
        {
          "type": "words",
          "title": "Wie war es?",
          "items": [
            { "de": "anstrengend (= viel Stress)",
              "tr": ["виснажливий, важкий", "مُتعِب، شاقّ", "طاقت‌فرسا، سخت", "yorucu", "obositor", "i lodhshëm", "ядаргаатай, хүнд", "fatigant"] },
            { "de": "langweilig",
              "tr": ["нудний", "مُمِلّ", "کسل‌کننده", "sıkıcı", "plictisitor", "i mërzitshëm", "уйтгартай", "ennuyeux"] },
            { "de": "interessant",
              "tr": ["цікавий", "مثير للاهتمام", "جالب", "ilginç", "interesant", "interesant", "сонирхолтой", "intéressant"] },
            { "de": "Spaß haben – Wir hatten viel Spaß.",
              "tr": ["веселитися – Нам було дуже весело.", "يستمتع – استمتعنا كثيرًا.", "خوش گذراندن – خیلی به ما خوش گذشت.", "eğlenmek – Çok eğlendik.", "a se distra – Ne-am distrat foarte bine.", "argëtohem – U argëtuam shumë.", "хөгжилтэй байх – Бид их хөгжилтэй байсан.", "s’amuser – On s’est bien amusés."] },
            { "de": "Glück haben – Wir hatten Glück.",
              "tr": ["мати щастя – Нам пощастило.", "يكون محظوظًا – كنّا محظوظين.", "شانس داشتن – شانس آوردیم.", "şanslı olmak – Şanslıydık.", "a avea noroc – Am avut noroc.", "kam fat – Patëm fat.", "азтай байх – Бид азтай байсан.", "avoir de la chance – Nous avons eu de la chance."] }
          ]
        },
        {
          "type": "text",
          "title": "Dialog 23: Gestern im Deutschkurs (ich / du)",
          "text": "<b>Nina:</b> Hallo Ali! Wo warst du gestern? Du warst nicht im Deutschkurs!<br><b>Ali:</b> Hallo Nina! Ja, ich war gestern nicht im Kurs. Ich hatte einen Termin beim Arzt.<br><b>Nina:</b> Oh! War der Termin lang?<br><b>Ali:</b> Nein, es geht. Und wie war der Unterricht gestern? Hattest du Spaß?<br><b>Nina:</b> Ja! Der Unterricht war sehr interessant. Wir hatten eine neue Lehrerin!"
        },
        {
          "type": "text",
          "title": "Dialog 24: Nach dem Elternabend (er / sie / es)",
          "text": "<b>Timo:</b> Hallo Sara! Wie war der Elternabend gestern im Kindergarten?<br><b>Sara:</b> Oh, er war schön, aber sehr anstrengend!<br><b>Timo:</b> Warum? War die Gruppe groß?<br><b>Sara:</b> Ja! Und die Eltern hatten viele Fragen. Aber es war ein schöner Abend. Und wie war dein Abend?<br><b>Timo:</b> Mein Abend war langweilig. Ich war müde und hatte keine Zeit für Sport."
        },
        {
          "type": "text",
          "title": "Dialog 25: Gestern im Café (wir)",
          "text": "<b>Olena:</b> Hallo Lukas! Wie geht’s?<br><b>Lukas:</b> Heute bin ich sehr müde. Aber gestern war es super! Nina und ich waren im Café „Sonne“.<br><b>Olena:</b> Echt? (= Wirklich?) Wart ihr lange dort?<br><b>Lukas:</b> Ja, wir waren zwei Stunden da. Wir hatten Glück: Das Wetter war fantastisch! Wir hatten Kaffee, Tee und Käsekuchen.<br><b>Olena:</b> Oh, lecker! War der Kuchen gut?<br><b>Lukas:</b> Ja, er war köstlich! (= sehr lecker)"
        },
        {
          "type": "text",
          "title": "Dialog 26: Am Sonntag bei den Eltern (ihr)",
          "text": "<b>Frau Martin:</b> Guten Morgen, Timo und Lina! Ihr seid heute wieder fit (= gesund). Wo wart ihr am Sonntag?<br><b>Timo:</b> Guten Morgen, Frau Martin! Wir waren bei meinen Eltern in Berlin.<br><b>Frau Martin:</b> Wie schön! Hattet ihr ein Familientreffen?<br><b>Lina:</b> Ja! Timos Onkel war auch da. Wir hatten viel Spaß zusammen!<br><b>Frau Martin:</b> Und wie war das Essen bei den Eltern?<br><b>Timo:</b> Das Essen war spitze! (= super) Aber heute Morgen waren wir ein bisschen müde."
        },
        {
          "type": "text",
          "title": "Dialog 27: Gestern im Büro (Sie)",
          "text": "<b>Herr Adam:</b> Guten Tag, Frau Otto! Wie geht es Ihnen heute?<br><b>Frau Otto:</b> Guten Tag, Herr Adam! Danke, heute geht es mir gut. Ich habe heute frei.<br><b>Herr Adam:</b> Und gestern? Waren Sie gestern lange im Büro?<br><b>Frau Otto:</b> Ja, gestern war der Tag sehr anstrengend! Ich hatte vier Termine und viel Stress.<br><b>Herr Adam:</b> Oh je! Hatten Sie gestern gar keine Pause?<br><b>Frau Otto:</b> Nur kurz: Ich hatte zehn Minuten Pause für einen Kaffee. Aber heute ist alles ruhig!"
        },
        {
          "type": "text",
          "title": "Dialog 28: Das Kursfest gestern (sie, Plural)",
          "text": "<b>Ali:</b> Hallo Olena! Wie war das Kursfest gestern? Ich war leider nicht da.<br><b>Olena:</b> Oh, schade, Ali! Das Fest war toll! (= super) Alle Leute aus dem Kurs waren da.<br><b>Ali:</b> Hattet ihr genug Essen und Getränke?<br><b>Olena:</b> Ja! Wir hatten Brötchen, Brezeln, Obstsalat und Kuchen. Die Brezeln waren sehr lecker!<br><b>Ali:</b> Und die Gäste? Hatten sie Spaß?<br><b>Olena:</b> Ja, sie waren alle sehr glücklich und hatten viel Spaß! Heute sind alle ein bisschen müde."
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
          "text": "<a href=\"/grammatik/a1-possessiv/\">mein, dein, sein, ihr, unser</a><br><a href=\"/grammatik/a1-modalverben/\">Modalverben: können und müssen</a><br><a href=\"/grammatik/a1-lokale-praepositionen/\">Wo? Wohin? – bei, zu, in</a><br><a href=\"/grammatik/a2-praeteritum-war-hatte/\">war und hatte</a><br>Alle Aufgaben von heute: siehe <a href=\"/kurstagebuch/2026-12-17/ueben/\">Übungen</a>."
        }
      ]
    }
  ],
  "note": "Alle Namen in den Beispielen sind erfunden."
};
