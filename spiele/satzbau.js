/* Lernspiel „Satz-Baumeister“ – Wortkarten in die richtige Reihenfolge bringen (A1–B1, Satzbau).
   Datenformat je Aufgabe: [Lösung(en), Verben, Regel, Ungewöhnlich?]
     Lösung(en) – ein Satz oder eine Liste gleichwertiger richtiger Sätze (alle aus genau denselben Karten).
                  Geschrieben wie mitten im Satz: erstes Wort klein (außer Nomen, Namen, „Sie“), Satzzeichen am Ende.
                  Kommas gehören zur Lösung, sind aber keine Karten. „_“ verbindet mehrere Wörter zu einer Karte.
     Verben     – Karten, die in der Lösung markiert werden (durch Leerzeichen getrennt).
     Regel      – eine Zeile, z. B. „weil → Verb ans Ende“.
     Ungewöhnlich – optional, Liste [Satz, Grund, üblicher Satz?]: grammatisch richtig, aber selten oder stark betont → gelbe Rückmeldung.
                  Von Hand geprüft, nie automatisch: falsche Sätze, Verstöße gegen die Regel der Aufgabe und Sätze mit anderem Sinn gehören nicht hinein.
                  „üblicher Satz“ muss eine der Lösungen sein (Standard: die erste Lösung).
   Punkte: Grün 2 (erster Versuch) oder 1 (zweiter Versuch). Gelb immer 1 Punkt weniger (1 oder 0) und kein Fehler.
   Kein Vorlesen. */
(() => {
  const ID = "satzbau",
    ROUNDS = 10;
  const SAY = [];

  const CSS = `
.sp-satzbau-q{text-align:center;margin:2px 0 12px}
.sp-satzbau-tag{display:inline-block;max-width:100%;background:var(--dm-tinte-soft);color:var(--dm-tinte-dark);font-weight:800;font-size:14px;border-radius:99px;padding:3px 12px;margin:0 0 6px}
.sp-satzbau-h{font:700 clamp(18px,4.8vw,22px)/1.35 var(--dm-font);margin:0;color:var(--dm-ink)}
.sp-satzbau-built{min-height:72px;margin-bottom:12px}
.sp-satzbau-ph{flex:1 1 auto;color:#8a93a8;font-size:15px;line-height:1.35}
.sp-satzbau-end{font:800 26px/1 var(--dm-font);color:#55607a;align-self:flex-end;padding:0 2px 10px}
.sp-satzbau-pool{justify-content:center;min-height:46px}
.sp-satzbau .ch-chip{max-width:100%;min-width:44px;text-align:center;font-size:18px;line-height:1.25;overflow-wrap:anywhere;touch-action:manipulation;transition:transform .08s}
.sp-satzbau .ch-chip:active:not(:disabled){transform:scale(.96)}
.sp-satzbau .ch-chip:disabled{cursor:default;color:var(--dm-ink);opacity:1}
.sp-satzbau .ch-chip.sp-satzbau-good{border-color:#1f9d55;background:#e8f6ec}
.sp-satzbau .ch-chip.sp-satzbau-vc{border-color:#d9a400;background:#fff4cc}
.sp-satzbau-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.sp-satzbau-btns .dm-btn{flex:1 1 140px;min-height:48px;justify-content:center;font-size:17px}
.sp-satzbau-btns .dm-btn:disabled{opacity:.5;cursor:not-allowed}
.sp-satzbau-btns [hidden]{display:none}
.sp-satzbau-keys{text-align:center;color:#7a849c;font-size:13px}
.sp-satzbau .ch-feedback .sp-satzbau-sol{font-size:18px;font-weight:700;color:var(--dm-ink);line-height:1.5}
.sp-satzbau .ch-feedback .sp-satzbau-alt{font-size:15px}
mark.sp-satzbau-v{background:#ffe08a;color:inherit;border-radius:5px;padding:0 3px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.sp-satzbau-built.sp-satzbau-odd{border:2px dashed #8a6100;background:#fffaf0}
.ch-feedback.sp-satzbau-odd{background:#fff4d6;color:#5c4000;border:2px dashed #8a6100}
.sp-satzbau-oddh::before{content:"≈";content:"≈"/"";display:inline-block;width:24px;height:24px;margin-right:8px;border-radius:50%;background:#7a5600;color:#fff;font:800 18px/24px var(--dm-font);text-align:center}
@media (max-width:380px){.sp-satzbau .ch-chip{font-size:16.5px;padding:8px 11px}.sp-satzbau-built{padding:10px}}
@media (prefers-reduced-motion:reduce){.sp-satzbau .ch-chip{transition:none}}`;

  const V2 = "Aussagesatz: Das Verb steht auf Position 2.";
  const W = "W-Frage: Fragewort zuerst, dann sofort das Verb.";
  const JN = "Ja/Nein-Frage: Das Verb steht ganz vorne.";
  const INV = "Zeitangabe vorne → Verb auf Position 2, dann das Subjekt.";
  const MOD = "Modalverb auf Position 2, Infinitiv ans Ende.";
  const PERF = "Perfekt: haben/sein auf Position 2, Partizip ans Ende.";
  const TRENN = "Trennbares Verb: Verb auf Position 2, Vorsilbe ans Ende.";

  // reasons used several times in the "unusual" lists
  const U_MID =
    "Ein Nebensatz mit „weil“, „wenn“, „obwohl“ oder „damit“ kann in der Mitte stehen, aber das ist selten. Meistens steht er vorne oder hinten.";
  const U_VERB =
    "Hier steht der zweite Teil vom Verb betont am Satzanfang. Ohne Betonung steht er am Ende vom Hauptsatz.";
  const U_BITTE =
    "„Bitte“ ist hier nur angehängt (mit Komma). Meistens steht „bitte“ in der Mitte.";
  const U_ZIEL =
    "Das Ziel („zur Arbeit“) steht meistens am Ende.";
  const U_REL =
    "Der Relativsatz steht meistens direkt hinter seinem Nomen.";

  const ITEMS = {
    a1: [
      [
        [
          "ich wohne seit zwei Jahren in Köln.",
          "seit zwei Jahren wohne ich in Köln.",
          "in Köln wohne ich seit zwei Jahren.",
        ],
        "wohne",
        V2 + " Zeit oder Ort kann auch vorne stehen.",
        [
          [
            "ich wohne in Köln seit zwei Jahren.",
            "„seit zwei Jahren“ am Ende hört man manchmal beim Sprechen. Meistens steht es weiter vorne.",
          ],
        ],
      ],
      [["mein Name ist Leyla_Demir.", "Leyla_Demir ist mein Name."], "ist", V2],
      ["wie heißen Sie?", "heißen", W],
      ["woher kommst du?", "kommst", W],
      ["kommst du aus Syrien?", "kommst", JN],
      ["wo arbeitet dein Bruder?", "arbeitet", W],
      [
        [
          "ich trinke morgens einen Kaffee.",
          "morgens trinke ich einen Kaffee.",
          "einen Kaffee trinke ich morgens.",
        ],
        "trinke",
        V2 + " „morgens“ vorne → Verb, dann „ich“.",
        [
          [
            "ich trinke einen Kaffee morgens.",
            "„morgens“ am Ende hört man manchmal beim Sprechen. Meistens steht „morgens“ weiter vorne.",
          ],
        ],
      ],
      [
        [
          "Ali spielt am Wochenende Fußball.",
          "am Wochenende spielt Ali Fußball.",
          "Fußball spielt Ali am Wochenende.",
        ],
        "spielt",
        V2,
        [
          [
            "Fußball spielt am Wochenende Ali.",
            "So betonst du „Ali“ (keine andere Person). Ohne Betonung steht „Ali“ direkt neben dem Verb.",
            "Fußball spielt Ali am Wochenende.",
          ],
          [
            "Ali spielt Fußball am Wochenende.",
            "„am Wochenende“ am Ende hört man manchmal beim Sprechen. Meistens steht es weiter vorne.",
          ],
        ],
      ],
      ["was kostet das Brot?", "kostet", W],
      [
        "haben Sie heute Zeit?", "haben", JN,
        [
          [
            "haben Sie Zeit heute?",
            "„heute“ am Ende hört man manchmal beim Sprechen. Meistens steht „heute“ weiter vorne.",
          ],
        ],
      ],
      ["wann beginnt der Deutschkurs?", "beginnt", W],
      [
        [
          "der Supermarkt ist am Sonntag geschlossen.",
          "am Sonntag ist der Supermarkt geschlossen.",
        ],
        "ist",
        V2,
        [
          [
            "der Supermarkt ist geschlossen am Sonntag.",
            "„am Sonntag“ am Ende hört man manchmal beim Sprechen. Meistens steht „am Sonntag“ weiter vorne.",
          ],
          [
            "geschlossen ist am Sonntag der Supermarkt.",
            "So betonst du „der Supermarkt“ (kein anderes Geschäft). Ohne Betonung steht „der Supermarkt“ direkt neben dem Verb.",
          ],
          [
            "geschlossen ist der Supermarkt am Sonntag.",
            "So betonst du „geschlossen“. Ohne Betonung steht „geschlossen“ weiter hinten.",
          ],
        ],
      ],
      ["sprechen Sie Englisch?", "sprechen", JN],
      [["meine Tochter geht in die Schule.", "in die Schule geht meine Tochter."], "geht", V2],
      ["wie alt sind Ihre Kinder?", "sind", W],
      [
        [
          "wir kaufen Obst_und_Gemüse auf dem Markt.",
          "auf dem Markt kaufen wir Obst_und_Gemüse.",
          "wir kaufen auf dem Markt Obst_und_Gemüse.",
          "Obst_und_Gemüse kaufen wir auf dem Markt.",
        ],
        "kaufen",
        V2,
      ],
      ["wohnst du in der Nähe?", "wohnst", JN],
      [
        [
          "Frau_Nowak arbeitet im Krankenhaus.",
          "im Krankenhaus arbeitet Frau_Nowak.",
        ],
        "arbeitet",
        V2,
      ],
      ["wie viel Uhr ist es?", "ist", W + " „wie viel Uhr“ ist das Fragewort."],
      [
        [
          "heute ist das Wetter schön.",
          "das Wetter ist heute schön.",
        ],
        "ist",
        V2,
        [
          [
            "das Wetter ist schön heute.",
            "„heute“ am Ende hört man manchmal beim Sprechen. Meistens steht „heute“ weiter vorne.",
            "das Wetter ist heute schön.",
          ],
          [
            "schön ist das Wetter heute.",
            "So betonst du „schön“. Ohne Betonung steht „schön“ weiter hinten.",
          ],
          [
            "schön ist heute das Wetter.",
            "So betonst du „schön“. Ohne Betonung steht „schön“ weiter hinten.",
          ],
        ],
      ],
      ["wer ist die Frau auf dem Foto?", "ist", W],
      [
        [
          "nimmst du den Bus oder die Bahn?",
          "nimmst du die Bahn oder den Bus?",
        ],
        "nimmst",
        "Frage ohne Fragewort: Das Verb steht ganz vorne.",
      ],
      [
        ["mein Mann kocht jeden Abend.", "jeden Abend kocht mein Mann."],
        "kocht",
        V2,
      ],
      [["wo ist hier die Toilette?", "wo ist die Toilette hier?"], "ist", W],
      [["Tom_und_Anna haben zwei Kinder.", "zwei Kinder haben Tom_und_Anna."], "haben", V2],
      ["brauchst du eine Tüte?", "brauchst", JN],
      ["warum lernst du Deutsch?", "lernst", W],
      [
        [
          "ich habe am Montag einen Arzttermin.",
          "am Montag habe ich einen Arzttermin.",
          "einen Arzttermin habe ich am Montag.",
          "ich habe einen Arzttermin am Montag.",
        ],
        "habe",
        V2,
      ],
    ],
    a2: [
      [
        [
          "am Wochenende besuche ich meine Oma.",
          "ich besuche am Wochenende meine Oma.",
          "ich besuche meine Oma am Wochenende.",
          "meine Oma besuche ich am Wochenende.",
        ],
        "besuche",
        INV,
      ],
      [
        [
          "heute Abend kocht Jonas Spaghetti.",
          "Jonas kocht heute Abend Spaghetti.",
          "Spaghetti kocht Jonas heute Abend.",
        ],
        "kocht",
        INV,
        [
          [
            "Jonas kocht Spaghetti heute Abend.",
            "„heute Abend“ am Ende hört man manchmal beim Sprechen. Meistens steht „heute Abend“ weiter vorne.",
            "Jonas kocht heute Abend Spaghetti.",
          ],
          [
            "Spaghetti kocht heute Abend Jonas.",
            "So betonst du „Jonas“ (keine andere Person). Ohne Betonung steht „Jonas“ direkt neben dem Verb.",
            "Spaghetti kocht Jonas heute Abend.",
          ],
        ],
      ],
      [
        [
          "nach der Arbeit gehe ich ins Fitnessstudio.",
          "ich gehe nach der Arbeit ins Fitnessstudio.",
          "ins Fitnessstudio gehe ich nach der Arbeit.",
        ],
        "gehe",
        INV,
        [
          [
            "ich gehe ins Fitnessstudio nach der Arbeit.",
            "Das Ziel („ins Fitnessstudio“) steht meistens am Ende, die Zeit davor.",
            "ich gehe nach der Arbeit ins Fitnessstudio.",
          ],
        ],
      ],
      [
        [
          "jeden Morgen fährt Herr_Yilmaz mit dem Fahrrad zur Arbeit.",
          "Herr_Yilmaz fährt jeden Morgen mit dem Fahrrad zur Arbeit.",
          "mit dem Fahrrad fährt Herr_Yilmaz jeden Morgen zur Arbeit.",
          "Herr_Yilmaz fährt mit dem Fahrrad jeden Morgen zur Arbeit.",
          "zur Arbeit fährt Herr_Yilmaz jeden Morgen mit dem Fahrrad.",
        ],
        "fährt",
        INV,
        [
          [
            "Herr_Yilmaz fährt jeden Morgen zur Arbeit mit dem Fahrrad.",
            U_ZIEL,
            "Herr_Yilmaz fährt jeden Morgen mit dem Fahrrad zur Arbeit.",
          ],
          [
            "jeden Morgen fährt Herr_Yilmaz zur Arbeit mit dem Fahrrad.",
            U_ZIEL,
          ],
          [
            "Herr_Yilmaz fährt zur Arbeit jeden Morgen mit dem Fahrrad.",
            U_ZIEL,
            "Herr_Yilmaz fährt jeden Morgen mit dem Fahrrad zur Arbeit.",
          ],
          [
            "mit dem Fahrrad fährt jeden Morgen Herr_Yilmaz zur Arbeit.",
            "So betonst du „Herr Yilmaz“ (keine andere Person). Ohne Betonung steht „Herr Yilmaz“ direkt neben dem Verb.",
            "mit dem Fahrrad fährt Herr_Yilmaz jeden Morgen zur Arbeit.",
          ],
          [
            "zur Arbeit fährt jeden Morgen Herr_Yilmaz mit dem Fahrrad.",
            "So betonst du „Herr Yilmaz“ (keine andere Person). Ohne Betonung steht „Herr Yilmaz“ direkt neben dem Verb.",
            "zur Arbeit fährt Herr_Yilmaz jeden Morgen mit dem Fahrrad.",
          ],
        ],
      ],
      [
        [
          "im Sommer fliegen wir nach Spanien.",
          "wir fliegen im Sommer nach Spanien.",
          "nach Spanien fliegen wir im Sommer.",
        ],
        "fliegen",
        INV,
        [
          [
            "wir fliegen nach Spanien im Sommer.",
            "Das Ziel („nach Spanien“) steht meistens am Ende, die Zeit davor.",
            "wir fliegen im Sommer nach Spanien.",
          ],
        ],
      ],
      [
        [
          "ich muss heute lange arbeiten.",
          "heute muss ich lange arbeiten.",
        ],
        "muss arbeiten",
        MOD,
        [
          [
            "lange muss ich heute arbeiten.",
            "So betonst du „lange“. Ohne Betonung steht „lange“ weiter hinten.",
          ],
          [
            "arbeiten muss ich heute lange.",
            U_VERB,
          ],
        ],
      ],
      [
        "kannst du mir bitte helfen?",
        "kannst helfen",
        "Ja/Nein-Frage: Modalverb vorne, Infinitiv ans Ende.",
        [
          [
            "kannst du bitte mir helfen?",
            "So betonst du „mir“ (keiner anderen Person). Normal steht „mir“ direkt nach „du“.",
          ],
          [
            "kannst du mir helfen, bitte?",
            U_BITTE,
          ],
        ],
      ],
      [
        [
          "hier darf man nicht rauchen.",
          "man darf hier nicht rauchen.",
        ],
        "darf rauchen",
        MOD,
        [
          [
            "rauchen darf man hier nicht.",
            U_VERB,
          ],
        ],
      ],
      [
        [
          "wir wollen nächstes Jahr ein Auto kaufen.",
          "nächstes Jahr wollen wir ein Auto kaufen.",
          "ein Auto wollen wir nächstes Jahr kaufen.",
        ],
        "wollen kaufen",
        MOD,
      ],
      [
        [
          "Sie müssen das Formular bis Freitag abgeben.",
          "bis Freitag müssen Sie das Formular abgeben.",
          "Sie müssen bis Freitag das Formular abgeben.",
          "das Formular müssen Sie bis Freitag abgeben.",
        ],
        "müssen abgeben",
        MOD,
        [
          [
            "abgeben müssen Sie das Formular bis Freitag.",
            U_VERB,
          ],
        ],
      ],
      [
        "möchten Sie einen Termin vereinbaren?",
        "möchten vereinbaren",
        "Ja/Nein-Frage: Modalverb vorne, Infinitiv ans Ende.",
      ],
      [
        [
          "meine Kinder sollen um acht Uhr ins Bett gehen.",
          "um acht Uhr sollen meine Kinder ins Bett gehen.",
          "ins Bett sollen meine Kinder um acht Uhr gehen.",
        ],
        "sollen gehen",
        MOD,
      ],
      [
        "wo kann ich hier Fahrkarten kaufen?",
        "kann kaufen",
        "W-Frage mit Modalverb: Fragewort, Modalverb … Infinitiv am Ende.",
        [
          [
            "wo kann ich Fahrkarten hier kaufen?",
            "„Hier“ steht meistens vor der Sache („Fahrkarten“).",
          ],
        ],
      ],
      [
        [
          "ich habe gestern einen Kuchen gebacken.",
          "gestern habe ich einen Kuchen gebacken.",
          "einen Kuchen habe ich gestern gebacken.",
        ],
        "habe gebacken",
        PERF,
      ],
      [
        [
          "Elena ist letzte Woche nach Hamburg gefahren.",
          "letzte Woche ist Elena nach Hamburg gefahren.",
          "nach Hamburg ist Elena letzte Woche gefahren.",
        ],
        "ist gefahren",
        PERF + " fahren → mit „sein“.",
        [
          [
            "nach Hamburg ist letzte Woche Elena gefahren.",
            "So betonst du „Elena“ (keine andere Person). Ohne Betonung steht „Elena“ direkt neben dem Verb.",
            "nach Hamburg ist Elena letzte Woche gefahren.",
          ],
        ],
      ],
      [
        [
          "wir haben am Sonntag lange geschlafen.",
          "am Sonntag haben wir lange geschlafen.",
        ],
        "haben geschlafen",
        PERF,
        [
          [
            "lange haben wir am Sonntag geschlafen.",
            "So betonst du „lange“. Ohne Betonung steht „lange“ weiter hinten.",
          ],
        ],
      ],
      [
        "hast du schon gegessen?",
        "hast gegessen",
        "Ja/Nein-Frage im Perfekt: haben vorne, Partizip ans Ende.",
      ],
      [
        "wann bist du nach Deutschland gekommen?",
        "bist gekommen",
        "W-Frage im Perfekt: Fragewort, sein … Partizip am Ende.",
      ],
      [
        [
          "am Samstag haben wir unsere Freunde getroffen.",
          "wir haben am Samstag unsere Freunde getroffen.",
          "wir haben unsere Freunde am Samstag getroffen.",
          "unsere Freunde haben wir am Samstag getroffen.",
        ],
        "haben getroffen",
        PERF,
      ],
      [
        ["der Zug ist pünktlich angekommen."],
        "ist angekommen",
        PERF + " ankommen → mit „sein“.",
        [
          [
            "pünktlich ist der Zug angekommen.",
            "So betonst du „pünktlich“. Ohne Betonung steht „pünktlich“ weiter hinten.",
          ],
        ],
      ],
      [
        [
          "der Unterricht fängt um neun Uhr an.",
          "um neun Uhr fängt der Unterricht an.",
        ],
        "fängt an",
        TRENN,
      ],
      [
        [
          "ich rufe dich heute Abend an.",
          "heute Abend rufe ich dich an.",
        ],
        "rufe an",
        TRENN,
        [
          [
            "ich rufe heute Abend dich an.",
            "So betonst du „dich“ (keine andere Person). Normal steht „dich“ vor der Zeit („heute Abend“).",
          ],
          [
            "dich rufe ich heute Abend an.",
            "So betonst du „dich“. Ohne Betonung steht „dich“ weiter hinten.",
          ],
        ],
      ],
      [
        ["ich kaufe nach der Arbeit ein.", "nach der Arbeit kaufe ich ein."],
        "kaufe ein",
        TRENN,
      ],
      [
        [
          "Marta steht jeden Tag um sechs Uhr auf.",
          "jeden Tag steht Marta um sechs Uhr auf.",
          "um sechs Uhr steht Marta jeden Tag auf.",
          "jeden Tag um sechs Uhr steht Marta auf.",
        ],
        "steht auf",
        TRENN,
        [
          [
            "jeden Tag steht um sechs Uhr Marta auf.",
            "So betonst du „Marta“ (keine andere Person). Ohne Betonung steht „Marta“ direkt neben dem Verb.",
            "jeden Tag steht Marta um sechs Uhr auf.",
          ],
          [
            "um sechs Uhr steht jeden Tag Marta auf.",
            "So betonst du „Marta“ (keine andere Person). Ohne Betonung steht „Marta“ direkt neben dem Verb.",
            "um sechs Uhr steht Marta jeden Tag auf.",
          ],
          [
            "Marta steht um sechs Uhr jeden Tag auf.",
            "„Jeden Tag“ steht meistens vor der Uhrzeit („um sechs Uhr“).",
          ],
        ],
      ],
      [
        [
          "räumst du bitte dein Zimmer auf?",
          "räumst du dein Zimmer bitte auf?",
        ],
        "räumst auf",
        "Frage mit trennbarem Verb: Verb vorne, Vorsilbe ans Ende.",
        [
          [
            "räumst du dein Zimmer auf, bitte?",
            U_BITTE,
          ],
        ],
      ],
      [
        [
          "der Bus fährt in fünf Minuten ab.",
          "in fünf Minuten fährt der Bus ab.",
        ],
        "fährt ab",
        TRENN,
      ],
      [
        [
          "meine Schwester zieht morgen in eine neue Wohnung um.",
          "morgen zieht meine Schwester in eine neue Wohnung um.",
          "in eine neue Wohnung zieht meine Schwester morgen um.",
        ],
        "zieht um",
        TRENN,
        [
          [
            "in eine neue Wohnung zieht morgen meine Schwester um.",
            "So betonst du „meine Schwester“ (keine andere Person). Ohne Betonung steht „meine Schwester“ direkt neben dem Verb.",
            "in eine neue Wohnung zieht meine Schwester morgen um.",
          ],
        ],
      ],
      [
        ["machst du bitte das Fenster zu?", "machst du das Fenster bitte zu?"],
        "machst zu",
        "Frage mit trennbarem Verb: Verb vorne, Vorsilbe ans Ende.",
        [
          [
            "machst du das Fenster zu, bitte?",
            U_BITTE,
          ],
        ],
      ],
    ],
    b1: [
      [
        [
          "ich bleibe heute zu Hause, weil ich krank bin.",
          "heute bleibe ich zu Hause, weil ich krank bin.",
          "weil ich krank bin, bleibe ich heute zu Hause.",
          "ich bleibe zu Hause, weil ich heute krank bin.",
          "weil ich heute krank bin, bleibe ich zu Hause.",
          "zu Hause bleibe ich heute, weil ich krank bin.",
          "zu Hause bleibe ich, weil ich heute krank bin.",
        ],
        "bleibe bin",
        "weil → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "ich bleibe zu Hause heute, weil ich krank bin.",
            "„heute“ am Ende vom Hauptsatz hört man manchmal beim Sprechen. Meistens steht „heute“ weiter vorne.",
          ],
          [
            "weil ich krank bin, bleibe ich zu Hause heute.",
            "„heute“ am Ende vom Hauptsatz hört man manchmal beim Sprechen. Meistens steht „heute“ weiter vorne.",
            "weil ich krank bin, bleibe ich heute zu Hause.",
          ],
          [
            "ich bleibe, weil ich krank bin, heute zu Hause.",
            U_MID,
          ],
          [
            "ich bleibe heute, weil ich krank bin, zu Hause.",
            U_MID,
          ],
          [
            "heute bleibe ich, weil ich krank bin, zu Hause.",
            U_MID,
            "heute bleibe ich zu Hause, weil ich krank bin.",
          ],
          [
            "ich bleibe, weil ich heute krank bin, zu Hause.",
            U_MID,
            "ich bleibe zu Hause, weil ich heute krank bin.",
          ],
        ],
      ],
      [
        [
          "ich glaube, dass der Kurs am Montag beginnt.",
          "ich glaube, dass am Montag der Kurs beginnt.",
          "dass der Kurs am Montag beginnt, glaube ich.",
          "dass am Montag der Kurs beginnt, glaube ich.",
        ],
        "glaube beginnt",
        "dass → Verb ans Ende.",
      ],
      [
        [
          "wenn das Wetter schön ist, gehen wir in den Park.",
          "wir gehen in den Park, wenn das Wetter schön ist.",
          "in den Park gehen wir, wenn das Wetter schön ist.",
          "das Wetter ist schön, wenn wir in den Park gehen.",
          "wenn wir in den Park gehen, ist das Wetter schön.",
        ],
        "ist gehen",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "wir gehen, wenn das Wetter schön ist, in den Park.",
            U_MID,
            "wir gehen in den Park, wenn das Wetter schön ist.",
          ],
          [
            "schön ist das Wetter, wenn wir in den Park gehen.",
            "So betonst du „schön“. Ohne Betonung steht „schön“ weiter hinten.",
            "das Wetter ist schön, wenn wir in den Park gehen.",
          ],
        ],
      ],
      [
        [
          "Karim geht zur Arbeit, obwohl er müde ist.",
          "obwohl Karim müde ist, geht er zur Arbeit.",
          "obwohl er müde ist, geht Karim zur Arbeit.",
          "zur Arbeit geht Karim, obwohl er müde ist.",
        ],
        "geht ist",
        "obwohl → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "Karim geht, obwohl er müde ist, zur Arbeit.",
            U_MID,
          ],
        ],
      ],
      [
        [
          "ich lerne jeden Tag Deutsch, damit ich die Prüfung bestehe.",
          "jeden Tag lerne ich Deutsch, damit ich die Prüfung bestehe.",
          "damit ich die Prüfung bestehe, lerne ich jeden Tag Deutsch.",
          "Deutsch lerne ich jeden Tag, damit ich die Prüfung bestehe.",
        ],
        "lerne bestehe",
        "damit → Verb ans Ende.",
        [
          [
            "ich lerne, damit ich die Prüfung bestehe, jeden Tag Deutsch.",
            U_MID,
          ],
          [
            "ich lerne jeden Tag, damit ich die Prüfung bestehe, Deutsch.",
            U_MID,
          ],
          [
            "jeden Tag lerne ich, damit ich die Prüfung bestehe, Deutsch.",
            U_MID,
            "jeden Tag lerne ich Deutsch, damit ich die Prüfung bestehe.",
          ],
          [
            "Deutsch lerne ich, damit ich die Prüfung bestehe, jeden Tag.",
            U_MID,
            "Deutsch lerne ich jeden Tag, damit ich die Prüfung bestehe.",
          ],
          [
            "ich lerne Deutsch jeden Tag, damit ich die Prüfung bestehe.",
            "„jeden Tag“ am Ende vom Hauptsatz hört man manchmal beim Sprechen. Meistens steht es weiter vorne.",
          ],
          [
            "damit ich die Prüfung bestehe, lerne ich Deutsch jeden Tag.",
            "„jeden Tag“ am Ende vom Hauptsatz hört man manchmal beim Sprechen. Meistens steht es weiter vorne.",
            "damit ich die Prüfung bestehe, lerne ich jeden Tag Deutsch.",
          ],
        ],
      ],
      [
        "das ist die Frau, die neben uns wohnt.",
        "ist wohnt",
        "Relativsatz: Das Verb steht am Ende.",
        [
          [
            "die Frau, die neben uns wohnt, ist das.",
            "Der Satz beginnt fast immer mit „Das ist …“.",
          ],
        ],
      ],
      [
        [
          "der Mann, der dort steht, ist mein Nachbar.",
          "mein Nachbar ist der Mann, der dort steht.",
          "dort steht der Mann, der mein Nachbar ist.",
          "der Mann, der mein Nachbar ist, steht dort.",
        ],
        "steht ist",
        "Relativsatz: Verb ans Ende – danach geht der Hauptsatz weiter.",
        [
          [
            "der Mann ist mein Nachbar, der dort steht.",
            U_REL,
          ],
          [
            "der Mann steht dort, der mein Nachbar ist.",
            U_REL,
            "der Mann, der mein Nachbar ist, steht dort.",
          ],
        ],
      ],
      [
        "kannst du mir sagen, wann der Zug abfährt?",
        "kannst sagen abfährt",
        "Indirekte Frage: „wann“ leitet den Nebensatz ein → Verb ans Ende (abfährt zusammen).",
      ],
      [
        [
          "ich hoffe, dass du bald wieder gesund bist.",
          "dass du bald wieder gesund bist, hoffe ich.",
        ],
        "hoffe bist",
        "dass → Verb ans Ende.",
      ],
      [
        [
          "ich bin zu spät gekommen, weil der Bus Verspätung hatte.",
          "weil der Bus Verspätung hatte, bin ich zu spät gekommen.",
        ],
        "bin gekommen hatte",
        "weil → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "ich bin, weil der Bus Verspätung hatte, zu spät gekommen.",
            U_MID,
          ],
          [
            "zu spät gekommen bin ich, weil der Bus Verspätung hatte.",
            U_VERB,
          ],
          [
            "zu spät bin ich gekommen, weil der Bus Verspätung hatte.",
            "So betonst du „zu spät“. Ohne Betonung steht „zu spät“ weiter hinten.",
          ],
        ],
      ],
      [
        [
          "wenn du Zeit hast, kannst du mich besuchen.",
          "du kannst mich besuchen, wenn du Zeit hast.",
        ],
        "hast kannst besuchen",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "du kannst mich, wenn du Zeit hast, besuchen.",
            U_MID,
            "du kannst mich besuchen, wenn du Zeit hast.",
          ],
          [
            "besuchen kannst du mich, wenn du Zeit hast.",
            U_VERB,
            "du kannst mich besuchen, wenn du Zeit hast.",
          ],
          [
            "mich kannst du besuchen, wenn du Zeit hast.",
            "So betonst du „mich“. Ohne Betonung steht „mich“ weiter hinten.",
            "du kannst mich besuchen, wenn du Zeit hast.",
          ],
        ],
      ],
      [
        [
          "Sara macht einen Deutschkurs, weil sie in Deutschland arbeiten möchte.",
          "weil Sara in Deutschland arbeiten möchte, macht sie einen Deutschkurs.",
          "weil sie in Deutschland arbeiten möchte, macht Sara einen Deutschkurs.",
          "einen Deutschkurs macht Sara, weil sie in Deutschland arbeiten möchte.",
          "einen Deutschkurs macht Sara in Deutschland, weil sie arbeiten möchte.",
          "Sara möchte in Deutschland arbeiten, weil sie einen Deutschkurs macht.",
          "in Deutschland möchte Sara arbeiten, weil sie einen Deutschkurs macht.",
          "weil Sara einen Deutschkurs macht, möchte sie in Deutschland arbeiten.",
          "weil sie einen Deutschkurs macht, möchte Sara in Deutschland arbeiten.",
          "Sara macht in Deutschland einen Deutschkurs, weil sie arbeiten möchte.",
          "Sara macht einen Deutschkurs in Deutschland, weil sie arbeiten möchte.",
          "in Deutschland macht Sara einen Deutschkurs, weil sie arbeiten möchte.",
          "weil Sara arbeiten möchte, macht sie in Deutschland einen Deutschkurs.",
          "weil Sara arbeiten möchte, macht sie einen Deutschkurs in Deutschland.",
          "weil sie arbeiten möchte, macht Sara in Deutschland einen Deutschkurs.",
          "weil sie arbeiten möchte, macht Sara einen Deutschkurs in Deutschland.",
          "Sara möchte arbeiten, weil sie in Deutschland einen Deutschkurs macht.",
          "weil Sara in Deutschland einen Deutschkurs macht, möchte sie arbeiten.",
          "weil sie in Deutschland einen Deutschkurs macht, möchte Sara arbeiten.",
        ],
        "macht arbeiten möchte",
        "weil → konjugiertes Verb ganz ans Ende: „arbeiten möchte“.",
        [
          [
            "Sara macht, weil sie in Deutschland arbeiten möchte, einen Deutschkurs.",
            U_MID,
          ],
          [
            "Sara möchte, weil sie einen Deutschkurs macht, in Deutschland arbeiten.",
            U_MID,
            "Sara möchte in Deutschland arbeiten, weil sie einen Deutschkurs macht.",
          ],
          [
            "Sara macht, weil sie arbeiten möchte, in Deutschland einen Deutschkurs.",
            U_MID,
            "Sara macht in Deutschland einen Deutschkurs, weil sie arbeiten möchte.",
          ],
          [
            "Sara macht in Deutschland, weil sie arbeiten möchte, einen Deutschkurs.",
            U_MID,
            "Sara macht in Deutschland einen Deutschkurs, weil sie arbeiten möchte.",
          ],
          [
            "in Deutschland macht Sara, weil sie arbeiten möchte, einen Deutschkurs.",
            U_MID,
            "in Deutschland macht Sara einen Deutschkurs, weil sie arbeiten möchte.",
          ],
          [
            "in Deutschland arbeiten möchte Sara, weil sie einen Deutschkurs macht.",
            U_VERB,
            "Sara möchte in Deutschland arbeiten, weil sie einen Deutschkurs macht.",
          ],
          [
            "arbeiten möchte Sara in Deutschland, weil sie einen Deutschkurs macht.",
            U_VERB,
            "Sara möchte in Deutschland arbeiten, weil sie einen Deutschkurs macht.",
          ],
        ],
      ],
      [
        [
          "ich weiß nicht, ob der Laden heute geöffnet hat.",
          "ich weiß nicht, ob heute der Laden geöffnet hat.",
          "ich weiß heute nicht, ob der Laden geöffnet hat.",
          "heute weiß ich nicht, ob der Laden geöffnet hat.",
          "ob der Laden geöffnet hat, weiß ich heute nicht.",
          "ob der Laden heute geöffnet hat, weiß ich nicht.",
          "ob heute der Laden geöffnet hat, weiß ich nicht.",
        ],
        "weiß geöffnet hat",
        "ob → Verb ans Ende.",
      ],
      [
        [
          "das Buch, das du mir geschenkt hast, ist sehr spannend.",
          "du hast mir das Buch geschenkt, das sehr spannend ist.",
          "das Buch, das sehr spannend ist, hast du mir geschenkt.",
        ],
        "geschenkt hast ist",
        "Relativsatz: Verb ans Ende („geschenkt hast“), dann geht der Hauptsatz weiter.",
        [
          [
            "du hast mir das Buch, das sehr spannend ist, geschenkt.",
            "„Geschenkt“ steht hier ganz allein am Ende. Meistens steht es vor dem Relativsatz.",
            "du hast mir das Buch geschenkt, das sehr spannend ist.",
          ],
          [
            "mir hast du das Buch, das sehr spannend ist, geschenkt.",
            "„Geschenkt“ steht hier ganz allein am Ende. Meistens steht es vor dem Relativsatz.",
            "du hast mir das Buch geschenkt, das sehr spannend ist.",
          ],
          [
            "geschenkt hast du mir das Buch, das sehr spannend ist.",
            U_VERB,
            "du hast mir das Buch geschenkt, das sehr spannend ist.",
          ],
          [
            "sehr spannend ist das Buch, das du mir geschenkt hast.",
            "So betonst du „sehr spannend“. Ohne Betonung steht „sehr spannend“ weiter hinten.",
          ],
          [
            "mir hast du das Buch geschenkt, das sehr spannend ist.",
            "So betonst du „mir“. Ohne Betonung steht „mir“ weiter hinten.",
            "du hast mir das Buch geschenkt, das sehr spannend ist.",
          ],
          [
            "das Buch ist sehr spannend, das du mir geschenkt hast.",
            U_REL,
          ],
          [
            "das Buch hast du mir geschenkt, das sehr spannend ist.",
            U_REL,
            "das Buch, das sehr spannend ist, hast du mir geschenkt.",
          ],
        ],
      ],
      [
        [
          "obwohl es regnet, fahre ich mit dem Fahrrad.",
          "ich fahre mit dem Fahrrad, obwohl es regnet.",
          "mit dem Fahrrad fahre ich, obwohl es regnet.",
        ],
        "regnet fahre",
        "obwohl → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "ich fahre, obwohl es regnet, mit dem Fahrrad.",
            U_MID,
            "ich fahre mit dem Fahrrad, obwohl es regnet.",
          ],
        ],
      ],
      [
        [
          "wir sparen Geld, damit wir im Sommer in Urlaub fahren können.",
          "damit wir im Sommer in Urlaub fahren können, sparen wir Geld.",
          "Geld sparen wir, damit wir im Sommer in Urlaub fahren können.",
          "wir sparen im Sommer Geld, damit wir in Urlaub fahren können.",
          "im Sommer sparen wir Geld, damit wir in Urlaub fahren können.",
          "Geld sparen wir im Sommer, damit wir in Urlaub fahren können.",
          "damit wir in Urlaub fahren können, sparen wir im Sommer Geld.",
        ],
        "sparen fahren können",
        "damit → konjugiertes Verb ganz ans Ende: „fahren können“.",
        [
          [
            "wir sparen Geld im Sommer, damit wir in Urlaub fahren können.",
            "„im Sommer“ am Ende vom Hauptsatz hört man manchmal beim Sprechen. Meistens steht „im Sommer“ weiter vorne.",
            "wir sparen im Sommer Geld, damit wir in Urlaub fahren können.",
          ],
          [
            "damit wir in Urlaub fahren können, sparen wir Geld im Sommer.",
            "„im Sommer“ am Ende vom Hauptsatz hört man manchmal beim Sprechen. Meistens steht „im Sommer“ weiter vorne.",
            "damit wir in Urlaub fahren können, sparen wir im Sommer Geld.",
          ],
          [
            "wir sparen, damit wir im Sommer in Urlaub fahren können, Geld.",
            U_MID,
          ],
          [
            "wir sparen im Sommer, damit wir in Urlaub fahren können, Geld.",
            U_MID,
            "wir sparen im Sommer Geld, damit wir in Urlaub fahren können.",
          ],
          [
            "im Sommer sparen wir, damit wir in Urlaub fahren können, Geld.",
            U_MID,
            "im Sommer sparen wir Geld, damit wir in Urlaub fahren können.",
          ],
        ],
      ],
      [
        [
          "Herr_Becker sagt, dass die Heizung morgen repariert wird.",
          "Herr_Becker sagt, dass morgen die Heizung repariert wird.",
          "dass die Heizung morgen repariert wird, sagt Herr_Becker.",
          "dass morgen die Heizung repariert wird, sagt Herr_Becker.",
          "Herr_Becker sagt morgen, dass die Heizung repariert wird.",
          "morgen sagt Herr_Becker, dass die Heizung repariert wird.",
          "dass die Heizung repariert wird, sagt Herr_Becker morgen.",
        ],
        "sagt repariert wird",
        "dass → konjugiertes Verb ganz ans Ende: „repariert wird“.",
      ],
      [
        [
          "wenn ich nach Hause komme, mache ich zuerst einen Tee.",
          "ich mache zuerst einen Tee, wenn ich nach Hause komme.",
          "zuerst mache ich einen Tee, wenn ich nach Hause komme.",
          "einen Tee mache ich zuerst, wenn ich nach Hause komme.",
          "wenn ich zuerst nach Hause komme, mache ich einen Tee.",
          "ich mache einen Tee, wenn ich zuerst nach Hause komme.",
          "einen Tee mache ich, wenn ich zuerst nach Hause komme.",
        ],
        "komme mache",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "ich mache, wenn ich nach Hause komme, zuerst einen Tee.",
            U_MID,
            "ich mache zuerst einen Tee, wenn ich nach Hause komme.",
          ],
          [
            "ich mache zuerst, wenn ich nach Hause komme, einen Tee.",
            U_MID,
            "ich mache zuerst einen Tee, wenn ich nach Hause komme.",
          ],
          [
            "zuerst mache ich, wenn ich nach Hause komme, einen Tee.",
            U_MID,
            "zuerst mache ich einen Tee, wenn ich nach Hause komme.",
          ],
          [
            "ich mache, wenn ich zuerst nach Hause komme, einen Tee.",
            U_MID,
            "ich mache einen Tee, wenn ich zuerst nach Hause komme.",
          ],
        ],
      ],
      [
        [
          "ich suche eine Wohnung, die nicht so teuer ist.",
          "eine Wohnung, die nicht so teuer ist, suche ich.",
          "eine Wohnung, die so teuer ist, suche ich nicht.",
        ],
        "suche ist",
        "Relativsatz: Das Verb steht am Ende.",
        [
          [
            "eine Wohnung suche ich, die nicht so teuer ist.",
            U_REL,
          ],
        ],
      ],
      [
        [
          "ich bin froh, dass ich eine Arbeit gefunden habe.",
        ],
        "bin gefunden habe",
        "dass → konjugiertes Verb ganz ans Ende: „gefunden habe“.",
        [
          [
            "froh bin ich, dass ich eine Arbeit gefunden habe.",
            "So betonst du „froh“. Ohne Betonung steht „froh“ weiter hinten.",
          ],
        ],
      ],
      [
        [
          "mein Sohn kann heute nicht in die Kita gehen, weil er Fieber hat.",
          "weil mein Sohn Fieber hat, kann er heute nicht in die Kita gehen.",
          "weil er Fieber hat, kann mein Sohn heute nicht in die Kita gehen.",
          "heute kann mein Sohn nicht in die Kita gehen, weil er Fieber hat.",
          "in die Kita kann mein Sohn heute nicht gehen, weil er Fieber hat.",
          "mein Sohn kann nicht in die Kita gehen, weil er heute Fieber hat.",
          "in die Kita kann mein Sohn nicht gehen, weil er heute Fieber hat.",
          "weil mein Sohn heute Fieber hat, kann er nicht in die Kita gehen.",
          "weil er heute Fieber hat, kann mein Sohn nicht in die Kita gehen.",
        ],
        "kann gehen hat",
        "weil → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "mein Sohn kann, weil er Fieber hat, heute nicht in die Kita gehen.",
            U_MID,
          ],
          [
            "mein Sohn kann heute, weil er Fieber hat, nicht in die Kita gehen.",
            U_MID,
          ],
          [
            "heute kann mein Sohn, weil er Fieber hat, nicht in die Kita gehen.",
            U_MID,
            "heute kann mein Sohn nicht in die Kita gehen, weil er Fieber hat.",
          ],
          [
            "mein Sohn kann, weil er heute Fieber hat, nicht in die Kita gehen.",
            U_MID,
            "mein Sohn kann nicht in die Kita gehen, weil er heute Fieber hat.",
          ],
          [
            "in die Kita gehen kann mein Sohn heute nicht, weil er Fieber hat.",
            U_VERB,
          ],
          [
            "in die Kita gehen kann mein Sohn nicht, weil er heute Fieber hat.",
            U_VERB,
            "mein Sohn kann nicht in die Kita gehen, weil er heute Fieber hat.",
          ],
          [
            "weil er Fieber hat, kann heute mein Sohn nicht in die Kita gehen.",
            "So betonst du „mein Sohn“ (keine andere Person). Ohne Betonung steht „mein Sohn“ direkt neben dem Verb.",
            "weil er Fieber hat, kann mein Sohn heute nicht in die Kita gehen.",
          ],
        ],
      ],
      [
        [
          "Lukas hat die Prüfung nicht bestanden, obwohl er viel gelernt hat.",
          "obwohl Lukas viel gelernt hat, hat er die Prüfung nicht bestanden.",
          "obwohl er viel gelernt hat, hat Lukas die Prüfung nicht bestanden.",
          "die Prüfung hat Lukas nicht bestanden, obwohl er viel gelernt hat.",
          "Lukas hat viel gelernt, obwohl er die Prüfung nicht bestanden hat.",
          "viel hat Lukas nicht gelernt, obwohl er die Prüfung bestanden hat.",
          "obwohl Lukas die Prüfung nicht bestanden hat, hat er viel gelernt.",
          "obwohl er die Prüfung nicht bestanden hat, hat Lukas viel gelernt.",
          "Lukas hat nicht viel gelernt, obwohl er die Prüfung bestanden hat.",
          "obwohl Lukas die Prüfung bestanden hat, hat er nicht viel gelernt.",
          "obwohl er die Prüfung bestanden hat, hat Lukas nicht viel gelernt.",
          "Lukas hat die Prüfung bestanden, obwohl er nicht viel gelernt hat.",
          "die Prüfung hat Lukas bestanden, obwohl er nicht viel gelernt hat.",
          "obwohl Lukas nicht viel gelernt hat, hat er die Prüfung bestanden.",
          "obwohl er nicht viel gelernt hat, hat Lukas die Prüfung bestanden.",
        ],
        "hat bestanden gelernt",
        "obwohl → „gelernt hat“ ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "Lukas hat, obwohl er viel gelernt hat, die Prüfung nicht bestanden.",
            U_MID,
          ],
          [
            "Lukas hat die Prüfung, obwohl er viel gelernt hat, nicht bestanden.",
            U_MID,
          ],
          [
            "die Prüfung hat Lukas, obwohl er viel gelernt hat, nicht bestanden.",
            U_MID,
            "die Prüfung hat Lukas nicht bestanden, obwohl er viel gelernt hat.",
          ],
          [
            "Lukas hat, obwohl er nicht viel gelernt hat, die Prüfung bestanden.",
            U_MID,
            "Lukas hat die Prüfung bestanden, obwohl er nicht viel gelernt hat.",
          ],
          [
            "Lukas hat die Prüfung, obwohl er nicht viel gelernt hat, bestanden.",
            U_MID,
            "Lukas hat die Prüfung bestanden, obwohl er nicht viel gelernt hat.",
          ],
          [
            "die Prüfung hat Lukas, obwohl er nicht viel gelernt hat, bestanden.",
            U_MID,
            "die Prüfung hat Lukas bestanden, obwohl er nicht viel gelernt hat.",
          ],
          [
            "Lukas hat, obwohl er die Prüfung nicht bestanden hat, viel gelernt.",
            U_MID,
            "Lukas hat viel gelernt, obwohl er die Prüfung nicht bestanden hat.",
          ],
          [
            "Lukas hat, obwohl er die Prüfung bestanden hat, nicht viel gelernt.",
            U_MID,
            "Lukas hat nicht viel gelernt, obwohl er die Prüfung bestanden hat.",
          ],
          [
            "bestanden hat Lukas die Prüfung nicht, obwohl er viel gelernt hat.",
            U_VERB,
          ],
          [
            "bestanden hat Lukas die Prüfung, obwohl er nicht viel gelernt hat.",
            U_VERB,
            "Lukas hat die Prüfung bestanden, obwohl er nicht viel gelernt hat.",
          ],
          [
            "viel gelernt hat Lukas, obwohl er die Prüfung nicht bestanden hat.",
            U_VERB,
            "Lukas hat viel gelernt, obwohl er die Prüfung nicht bestanden hat.",
          ],
          [
            "gelernt hat Lukas viel, obwohl er die Prüfung nicht bestanden hat.",
            U_VERB,
            "Lukas hat viel gelernt, obwohl er die Prüfung nicht bestanden hat.",
          ],
          [
            "gelernt hat Lukas nicht viel, obwohl er die Prüfung bestanden hat.",
            U_VERB,
            "Lukas hat nicht viel gelernt, obwohl er die Prüfung bestanden hat.",
          ],
          [
            "viel hat Lukas gelernt, obwohl er die Prüfung nicht bestanden hat.",
            "So betonst du „viel“. Ohne Betonung steht „viel“ weiter hinten.",
            "Lukas hat viel gelernt, obwohl er die Prüfung nicht bestanden hat.",
          ],
          [
            "nicht bestanden hat Lukas die Prüfung, obwohl er viel gelernt hat.",
            U_VERB,
          ],
        ],
      ],
      [
        [
          "der Arzt, bei dem ich gestern war, ist sehr freundlich.",
          "ich war gestern bei dem Arzt, der sehr freundlich ist.",
          "gestern war ich bei dem Arzt, der sehr freundlich ist.",
          "bei dem Arzt, der sehr freundlich ist, war ich gestern.",
        ],
        "war ist",
        "Relativsatz mit Präposition: „bei dem“ … Verb ans Ende.",
        [
          [
            "bei dem Arzt war ich gestern, der sehr freundlich ist.",
            U_REL,
            "ich war gestern bei dem Arzt, der sehr freundlich ist.",
          ],
          [
            "sehr freundlich ist der Arzt, bei dem ich gestern war.",
            "So betonst du „sehr freundlich“. Ohne Betonung steht „sehr freundlich“ weiter hinten.",
          ],
          [
            "der Arzt ist sehr freundlich, bei dem ich gestern war.",
            U_REL,
          ],
        ],
      ],
      [
        [
          "ruf mich bitte an, wenn du am Bahnhof bist.",
          "wenn du am Bahnhof bist, ruf mich bitte an.",
          "bitte ruf mich an, wenn du am Bahnhof bist.",
        ],
        "ruf an bist",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "ruf bitte mich an, wenn du am Bahnhof bist.",
            "So betonst du „mich“ (keine andere Person). Normal steht „mich“ direkt nach „ruf“.",
          ],
          [
            "wenn du am Bahnhof bist, ruf bitte mich an.",
            "So betonst du „mich“ (keine andere Person). Normal steht „mich“ direkt nach „ruf“.",
            "wenn du am Bahnhof bist, ruf mich bitte an.",
          ],
          [
            "ruf mich an, wenn du am Bahnhof bist, bitte.",
            U_BITTE,
          ],
          [
            "ruf mich an, bitte, wenn du am Bahnhof bist.",
            U_BITTE,
          ],
          [
            "wenn du am Bahnhof bist, ruf mich an, bitte.",
            U_BITTE,
            "wenn du am Bahnhof bist, ruf mich bitte an.",
          ],
        ],
      ],
      [
        [
          "meine Kollegin hat erzählt, dass sie ein Baby bekommt.",
          "dass sie ein Baby bekommt, hat meine Kollegin erzählt.",
          "sie hat erzählt, dass meine Kollegin ein Baby bekommt.",
          "dass meine Kollegin ein Baby bekommt, hat sie erzählt.",
        ],
        "hat erzählt bekommt",
        "dass → Verb ans Ende.",
        [
          [
            "erzählt hat meine Kollegin, dass sie ein Baby bekommt.",
            U_VERB,
          ],
          [
            "erzählt hat sie, dass meine Kollegin ein Baby bekommt.",
            U_VERB,
            "sie hat erzählt, dass meine Kollegin ein Baby bekommt.",
          ],
        ],
      ],
      [
        [
          "ich mache das Fenster auf, damit frische Luft ins Zimmer kommt.",
          "damit frische Luft ins Zimmer kommt, mache ich das Fenster auf.",
          "das Fenster mache ich auf, damit frische Luft ins Zimmer kommt.",
          "das Fenster mache ich auf, damit ins Zimmer frische Luft kommt.",
          "ich mache das Fenster auf, damit ins Zimmer frische Luft kommt.",
          "damit ins Zimmer frische Luft kommt, mache ich das Fenster auf.",
        ],
        "mache auf kommt",
        "damit → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "ich mache, damit frische Luft ins Zimmer kommt, das Fenster auf.",
            U_MID,
          ],
          [
            "ich mache, damit ins Zimmer frische Luft kommt, das Fenster auf.",
            U_MID,
            "ich mache das Fenster auf, damit ins Zimmer frische Luft kommt.",
          ],
        ],
      ],
      [
        [
          "Frau_Schulz ist die Lehrerin, mit der ich oft spreche.",
          "die Lehrerin, mit der ich oft spreche, ist Frau_Schulz.",
          "Frau_Schulz, mit der ich oft spreche, ist die Lehrerin.",
          "die Lehrerin ist Frau_Schulz, mit der ich oft spreche.",
        ],
        "ist spreche",
        "Relativsatz mit Präposition: „mit der“ … Verb ans Ende.",
        [
          [
            "mit der Lehrerin spreche ich oft, die Frau_Schulz ist.",
            "„Die Lehrerin, die Frau Schulz ist“ sagt man selten. Meistens beginnt man mit dem Namen.",
            "Frau_Schulz ist die Lehrerin, mit der ich oft spreche.",
          ],
          [
            "ich spreche oft mit der Lehrerin, die Frau_Schulz ist.",
            "„Die Lehrerin, die Frau Schulz ist“ sagt man selten. Meistens beginnt man mit dem Namen.",
          ],
          [
            "oft spreche ich mit der Lehrerin, die Frau_Schulz ist.",
            "„Die Lehrerin, die Frau Schulz ist“ sagt man selten. Meistens beginnt man mit dem Namen.",
          ],
          [
            "mit der Lehrerin, die Frau_Schulz ist, spreche ich oft.",
            "„Die Lehrerin, die Frau Schulz ist“ sagt man selten. Meistens beginnt man mit dem Namen.",
          ],
        ],
      ],
      [
        [
          "wenn der Termin nicht passt, rufen Sie uns bitte an.",
          "rufen Sie uns bitte an, wenn der Termin nicht passt.",
          "bitte rufen Sie uns an, wenn der Termin nicht passt.",
        ],
        "passt rufen an",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
        [
          [
            "rufen Sie bitte uns an, wenn der Termin nicht passt.",
            "So betonst du „uns“ (keine andere Person). Normal steht „uns“ direkt nach „Sie“.",
            "rufen Sie uns bitte an, wenn der Termin nicht passt.",
          ],
          [
            "wenn der Termin nicht passt, rufen Sie bitte uns an.",
            "So betonst du „uns“ (keine andere Person). Normal steht „uns“ direkt nach „Sie“.",
          ],
          [
            "rufen Sie uns an, wenn der Termin nicht passt, bitte.",
            U_BITTE,
            "rufen Sie uns bitte an, wenn der Termin nicht passt.",
          ],
          [
            "rufen Sie uns an, bitte, wenn der Termin nicht passt.",
            U_BITTE,
            "rufen Sie uns bitte an, wenn der Termin nicht passt.",
          ],
          [
            "wenn der Termin nicht passt, rufen Sie uns an, bitte.",
            U_BITTE,
          ],
        ],
      ],
    ],
  };

  const noComma = (t) => t.replace(/,$/, "");
  const toks = (s) =>
    s
      .trim()
      .replace(/[.?!]$/, "")
      .trim()
      .split(/\s+/);
  const show = (t) => t.replace(/_/g, " ");
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const keyOf = (arr) => arr.map(noComma).join(" ");

  function parse([sols, verbs, rule, unusual = []]) {
    sols = [].concat(sols);
    const end = (sols[0].trim().match(/[.?!]$/) || ["."])[0];
    const list = sols.map(toks);
    return {
      sols: list,
      keys: list.map(keyOf),
      odd: unusual.map(([text, why, usual]) => {
        const sol = toks(text);
        return {
          sol,
          key: keyOf(sol),
          why,
          usual: usual ? toks(usual) : list[0],
        };
      }),
      cards: list[0].map(noComma),
      verbs: new Set(verbs.split(/\s+/)),
      rule,
      end,
    };
  }
  const DATA = Object.fromEntries(
    Object.entries(ITEMS).map(([k, v]) => [k, v.map(parse)]),
  );

  // whole sentence as plain text / as html with the verbs highlighted
  const plain = (it, sol) => cap(sol.map((t, i) => show(t)).join(" ")) + it.end;
  const html = (it, sol, esc) =>
    sol
      .map((t, i) => {
        const w = noComma(t),
          c = t.endsWith(",") ? "," : "";
        let s = esc(i ? show(w) : cap(show(w)));
        if (it.verbs.has(w)) s = `<mark class="sp-satzbau-v">${s}</mark>`;
        return s + c;
      })
      .join(" ") + esc(it.end);

  let onKey = null;

  DMGame.register({
    id: ID,
    title: "Satz-Baumeister",
    icon: "🧱",
    level: "A1–B1",
    cat: "basis",
    desc: "Bring die Wortkarten in die richtige Reihenfolge – Satzbau von A1 bis B1.",
    intro:
      "Tippe die Wortkarten in der richtigen Reihenfolge an. Noch einmal tippen = Karte zurück. Dann „Prüfen“. Beim ersten Versuch gibt es 2 Punkte, beim zweiten 1 Punkt. Gelb heißt: möglich, aber ungewöhnlich – 1 Punkt weniger. Das Satzzeichen am Ende zeigt dir: Aussage oder Frage?",
    optionsLabel: "Niveau",
    options: [
      { id: "a1", label: "A1: Aussagesätze, W-Fragen, Ja/Nein-Fragen" },
      {
        id: "a2",
        label: "A2: Zeit vorne, Modalverben, Perfekt, trennbare Verben",
      },
      {
        id: "b1",
        label:
          "B1: Nebensätze mit weil, dass, wenn, obwohl, damit, Relativsätze",
      },
    ],
    start(api, opt) {
      if (!document.getElementById("sp-satzbau-css"))
        document.head.insertAdjacentHTML(
          "beforeend",
          `<style id="sp-satzbau-css">${CSS}</style>`,
        );
      const e = api.esc,
        pool = DATA[opt] || DATA.a1;
      const deck = api.pick(pool, Math.min(ROUNDS, pool.length)),
        total = deck.length,
        max = total * 2,
        wrong = [];
      let i = 0,
        score = 0,
        it = null,
        placed = [],
        tries = 0,
        locked = true,
        lastBad = "", // the order that was just marked wrong: checking it again does not cost the second try
        good = 0;

      if (onKey) document.removeEventListener("keydown", onKey);
      onKey = (ev) => {
        if (!api.el.isConnected) {
          document.removeEventListener("keydown", onKey);
          onKey = null;
          return;
        }
        if (
          ev.defaultPrevented ||
          ev.altKey ||
          ev.ctrlKey ||
          ev.metaKey ||
          locked
        )
          return;
        const tag = document.activeElement?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        const nb = document.getElementById("sp-next");
        if (nb && !nb.hidden) return;
        if (ev.key === "Enter") {
          if (placed.length === it.cards.length) {
            ev.preventDefault();
            check();
          }
        } else if (ev.key === "Backspace") {
          if (placed.length) {
            ev.preventDefault();
            placed.pop();
            good = 0;
            render();
          }
        }
      };
      document.addEventListener("keydown", onKey);

      const $ = (s) => api.el.querySelector(s);

      function round() {
        if (!api.el.isConnected) return;
        if (i >= total) return api.finish({ score, max, wrong });
        api.clearFeedback();
        it = deck[i];
        placed = [];
        tries = 0;
        lastBad = "";
        good = 0;
        locked = false;
        const order = api.shuffle(it.cards.map((_, k) => k));
        // never start with a green or yellow sentence already in place
        const ready = () => {
          const key = keyOf(order.map((k) => it.cards[k]));
          return it.keys.includes(key) || it.odd.some((o) => o.key === key);
        };
        for (let n = 1; n < order.length && ready(); n++)
          order.push(order.shift());
        api.el.innerHTML = `<div class="sp-satzbau-q"><p class="sp-satzbau-tag">${it.end === "?" ? "❓ Frage" : "💬 Aussage"}</p><p class="sp-satzbau-h">Bau den Satz in der richtigen Reihenfolge.</p></div>
          <div class="ch-built sp-satzbau-built" aria-label="Dein Satz" aria-live="polite"></div>
          <div class="ch-pool sp-satzbau-pool" role="group" aria-label="Wortkarten">${order.map((k) => `<button type="button" class="ch-chip" data-c="${k}">${e(show(it.cards[k]))}</button>`).join("")}</div>
          <div class="sp-satzbau-btns"><button type="button" class="dm-btn ch-go" id="sp-satzbau-check" disabled>Prüfen</button><button type="button" class="dm-btn dm-btn-quiet" id="sp-satzbau-reset" disabled>Alle zurück</button></div>
          <p class="ch-keys sp-satzbau-keys">Tastatur: Enter = Prüfen · ⌫ = letzte Karte zurück</p>`;
        api.el.querySelectorAll(".sp-satzbau-pool .ch-chip").forEach(
          (b) =>
            (b.onclick = () => {
              if (locked) return;
              const k = +b.dataset.c;
              if (!placed.includes(k)) {
                placed.push(k);
                good = 0;
                render();
              }
            }),
        );
        $(".sp-satzbau-built").onclick = (ev) => {
          const b = ev.target.closest(".ch-chip");
          if (!b || locked) return;
          placed.splice(+b.dataset.p, 1);
          good = 0;
          render();
        };
        $("#sp-satzbau-check").onclick = check;
        $("#sp-satzbau-reset").onclick = () => {
          if (!locked) {
            placed = [];
            good = 0;
            render();
          }
        };
        api.hud({ step: `${i + 1} / ${total}`, progress: i / total, score });
        render();
      }

      function render(solution) {
        const built = $(".sp-satzbau-built");
        const seq = solution || placed.map((k) => it.cards[k]);
        built.classList.remove("is-right", "is-wrong");
        built.innerHTML =
          (seq.length
            ? seq
                .map((t, p) => {
                  const w = noComma(t),
                    txt = p ? show(w) : cap(show(w));
                  const cls = solution
                    ? it.verbs.has(w)
                      ? " sp-satzbau-vc"
                      : ""
                    : p < good
                      ? " sp-satzbau-good"
                      : "";
                  return `<button type="button" class="ch-chip is-placed${cls}" data-p="${p}"${locked ? " disabled" : ""} aria-label="${e(txt)}${locked ? "" : " – antippen zum Entfernen"}">${e(txt)}</button>`;
                })
                .join("")
            : '<span class="sp-satzbau-ph">Tippe unten die Wörter in der richtigen Reihenfolge an.</span>') +
          `<span class="sp-satzbau-end" aria-hidden="true">${e(it.end)}</span>`;
        api.el.querySelectorAll(".sp-satzbau-pool .ch-chip").forEach((b) => {
          b.hidden = placed.includes(+b.dataset.c) || !!solution;
          b.disabled = locked;
        });
        const full = placed.length === it.cards.length;
        $("#sp-satzbau-check").disabled =
          locked || !full || placed.map((k) => it.cards[k]).join(" ") === lastBad;
        $("#sp-satzbau-reset").disabled = locked || !placed.length;
      }

      function alsoHtml(skip) {
        const rest = it.sols.filter((_, k) => k !== skip).slice(0, 2);
        return rest.length
          ? `<span class="sp-satzbau-alt">Auch richtig: ${rest.map((s) => html(it, s, e)).join(" · ")}</span>`
          : "";
      }

      function done() {
        locked = true;
        i++;
        api.hud({ score, progress: i / total });
        $(".sp-satzbau-btns").hidden = true;
        $(".sp-satzbau-pool").hidden = true;
        const k = $(".sp-satzbau-keys");
        if (k) k.hidden = true;
        api.next(i >= total ? "Ergebnis ansehen" : "Weiter", round);
        const nb = document.getElementById("sp-next");
        if (nb && nb.getBoundingClientRect().bottom > innerHeight)
          nb.scrollIntoView({
            block: "end",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          });
      }

      function check() {
        if (locked || placed.length !== it.cards.length) return;
        const seq = placed.map((k) => it.cards[k]),
          key = seq.join(" ");
        if (key === lastBad) return;
        lastBad = key;
        const hit = it.keys.indexOf(key);
        const built = $(".sp-satzbau-built");
        if (hit >= 0) {
          const pts = tries ? 1 : 2;
          score += pts;
          if (tries)
            wrong.push({ correct: plain(it, it.sols[hit]), tip: it.rule });
          locked = true;
          render(it.sols[hit]);
          built.classList.add("is-right");
          api.feedback(
            true,
            `<b>${tries ? "Richtig – im zweiten Versuch! +1" : "Super, richtig! +2"}</b> <span class="sp-satzbau-sol">${html(it, it.sols[hit], e)}</span> <span>💡 ${e(it.rule)}</span> ${alsoHtml(hit)}`,
          );
          return done();
        }
        const odd = it.odd.find((o) => o.key === key);
        if (odd) {
          // possible but unusual: no mistake, one point less than green
          const pts = tries ? 0 : 1;
          score += pts;
          // only the red first try goes on the review list, never the yellow sentence itself
          if (tries) wrong.push({ correct: plain(it, odd.usual), tip: it.rule });
          locked = true;
          render(odd.sol);
          built.classList.add("sp-satzbau-odd");
          api.feedback(
            true,
            `<b class="sp-satzbau-oddh">Möglich, aber ungewöhnlich. ${pts ? "+1" : "Im zweiten Versuch: 0 Punkte"}</b> <span>Üblich ist:</span> <span class="sp-satzbau-sol">${html(it, odd.usual, e)}</span> <span>💡 ${e(odd.why)}</span> ${odd.sol.some((t) => t.endsWith(",")) ? `<span class="sp-satzbau-alt">Dein Satz mit Komma: ${html(it, odd.sol, e)}</span>` : ""}`,
          );
          const fb = api.el.parentElement?.querySelector(".ch-feedback");
          if (fb) fb.classList.replace("is-ok", "sp-satzbau-odd");
          return done();
        }
        tries++;
        if (tries < 2) {
          // how many cards from the start are already right (best match over all green and yellow orders)
          good = Math.max(
            ...[...it.sols, ...it.odd.map((o) => o.sol)].map((s) => {
              const c = s.map(noComma);
              let n = 0;
              while (n < seq.length && seq[n] === c[n]) n++;
              return n;
            }),
          );
          render();
          built.classList.add("is-wrong");
          api.feedback(
            false,
            `<b>Noch nicht ganz – versuch es noch einmal!</b> ${good ? `<span>${good === 1 ? "Die erste Karte stimmt" : "Die ersten " + good + " Karten stimmen"} schon (grün).</span>` : "<span>Schon die erste Karte stimmt nicht.</span>"} <span>💡 Tipp: ${e(it.rule)}</span>`,
          );
          return;
        }
        wrong.push({ correct: plain(it, it.sols[0]), tip: it.rule });
        locked = true;
        render(it.sols[0]);
        built.classList.add("is-wrong");
        api.feedback(
          false,
          `<b>Leider falsch. So ist es richtig:</b> <span class="sp-satzbau-sol">${html(it, it.sols[0], e)}</span> <span>💡 ${e(it.rule)}</span> ${alsoHtml(0)}`,
        );
        done();
      }

      round();
    },
  });
})();
