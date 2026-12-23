/* Lernspiel „Satz-Baumeister“ – Wortkarten in die richtige Reihenfolge bringen (A1–B1, Satzbau).
   Datenformat je Aufgabe: [Lösung(en), Verben, Regel]
     Lösung(en) – ein Satz oder eine Liste gleichwertiger richtiger Sätze (alle aus genau denselben Karten).
                  Geschrieben wie mitten im Satz: erstes Wort klein (außer Nomen, Namen, „Sie“), Satzzeichen am Ende.
                  Kommas gehören zur Lösung, sind aber keine Karten. „_“ verbindet mehrere Wörter zu einer Karte.
     Verben     – Karten, die in der Lösung markiert werden (durch Leerzeichen getrennt).
     Regel      – eine Zeile, z. B. „weil → Verb ans Ende“.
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
@media (max-width:380px){.sp-satzbau .ch-chip{font-size:16.5px;padding:8px 11px}.sp-satzbau-built{padding:10px}}
@media (prefers-reduced-motion:reduce){.sp-satzbau .ch-chip{transition:none}}`;

  const V2 = "Aussagesatz: Das Verb steht auf Position 2.";
  const W = "W-Frage: Fragewort zuerst, dann sofort das Verb.";
  const JN = "Ja/Nein-Frage: Das Verb steht ganz vorne.";
  const INV = "Zeitangabe vorne → Verb auf Position 2, dann das Subjekt.";
  const MOD = "Modalverb auf Position 2, Infinitiv ans Ende.";
  const PERF = "Perfekt: haben/sein auf Position 2, Partizip ans Ende.";
  const TRENN = "Trennbares Verb: Verb auf Position 2, Vorsilbe ans Ende.";

  const ITEMS = {
    a1: [
      [
        [
          "ich wohne seit zwei Jahren in Köln.",
          "seit zwei Jahren wohne ich in Köln.",
          "in Köln wohne ich seit zwei Jahren.",
          "ich wohne in Köln seit zwei Jahren.",
        ],
        "wohne",
        V2 + " Zeit oder Ort kann auch vorne stehen.",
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
      ],
      [
        [
          "Ali spielt am Wochenende Fußball.",
          "am Wochenende spielt Ali Fußball.",
          "Fußball spielt Ali am Wochenende.",
          "Ali spielt Fußball am Wochenende.",
        ],
        "spielt",
        V2,
      ],
      ["was kostet das Brot?", "kostet", W],
      ["haben Sie heute Zeit?", "haben", JN],
      ["wann beginnt der Deutschkurs?", "beginnt", W],
      [
        [
          "der Supermarkt ist am Sonntag geschlossen.",
          "am Sonntag ist der Supermarkt geschlossen.",
          "geschlossen ist der Supermarkt am Sonntag.",
        ],
        "ist",
        V2,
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
          "schön ist das Wetter heute.",
          "schön ist heute das Wetter.",
        ],
        "ist",
        V2,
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
      ],
      [
        [
          "nach der Arbeit gehe ich ins Fitnessstudio.",
          "ich gehe nach der Arbeit ins Fitnessstudio.",
          "ins Fitnessstudio gehe ich nach der Arbeit.",
        ],
        "gehe",
        INV,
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
      ],
      [
        [
          "im Sommer fliegen wir nach Spanien.",
          "wir fliegen im Sommer nach Spanien.",
          "nach Spanien fliegen wir im Sommer.",
        ],
        "fliegen",
        INV,
      ],
      [
        [
          "ich muss heute lange arbeiten.",
          "heute muss ich lange arbeiten.",
          "lange muss ich heute arbeiten.",
          "arbeiten muss ich heute lange.",
        ],
        "muss arbeiten",
        MOD,
      ],
      [
        "kannst du mir bitte helfen?",
        "kannst helfen",
        "Ja/Nein-Frage: Modalverb vorne, Infinitiv ans Ende.",
      ],
      [
        [
          "hier darf man nicht rauchen.",
          "man darf hier nicht rauchen.",
          "rauchen darf man hier nicht.",
          "man darf nicht hier rauchen.",
        ],
        "darf rauchen",
        MOD,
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
      ],
      [
        [
          "wir haben am Sonntag lange geschlafen.",
          "am Sonntag haben wir lange geschlafen.",
          "lange haben wir am Sonntag geschlafen.",
        ],
        "haben geschlafen",
        PERF,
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
        ["der Zug ist pünktlich angekommen.", "pünktlich ist der Zug angekommen."],
        "ist angekommen",
        PERF + " ankommen → mit „sein“.",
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
          "dich rufe ich heute Abend an.",
        ],
        "rufe an",
        TRENN,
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
          "Marta steht um sechs Uhr jeden Tag auf.",
        ],
        "steht auf",
        TRENN,
      ],
      [
        [
          "räumst du bitte dein Zimmer auf?",
          "räumst du dein Zimmer bitte auf?",
        ],
        "räumst auf",
        "Frage mit trennbarem Verb: Verb vorne, Vorsilbe ans Ende.",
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
      ],
      [
        ["machst du bitte das Fenster zu?", "machst du das Fenster bitte zu?"],
        "machst zu",
        "Frage mit trennbarem Verb: Verb vorne, Vorsilbe ans Ende.",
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
          "schön ist das Wetter, wenn wir in den Park gehen.",
          "wenn wir in den Park gehen, ist das Wetter schön.",
        ],
        "ist gehen",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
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
      ],
      [
        [
          "ich lerne jeden Tag Deutsch, damit ich die Prüfung bestehe.",
          "jeden Tag lerne ich Deutsch, damit ich die Prüfung bestehe.",
          "damit ich die Prüfung bestehe, lerne ich jeden Tag Deutsch.",
          "Deutsch lerne ich jeden Tag, damit ich die Prüfung bestehe.",
          "ich lerne Deutsch jeden Tag, damit ich die Prüfung bestehe.",
          "damit ich die Prüfung bestehe, lerne ich Deutsch jeden Tag.",
        ],
        "lerne bestehe",
        "damit → Verb ans Ende.",
      ],
      [
        "das ist die Frau, die neben uns wohnt.",
        "ist wohnt",
        "Relativsatz: Das Verb steht am Ende.",
      ],
      [
        [
          "der Mann, der dort steht, ist mein Nachbar.",
          "mein Nachbar ist der Mann, der dort steht.",
          "der Mann ist mein Nachbar, der dort steht.",
          "der Mann steht dort, der mein Nachbar ist.",
          "dort steht der Mann, der mein Nachbar ist.",
          "der Mann, der mein Nachbar ist, steht dort.",
        ],
        "steht ist",
        "Relativsatz: Verb ans Ende – danach geht der Hauptsatz weiter.",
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
          "zu spät bin ich gekommen, weil der Bus Verspätung hatte.",
        ],
        "bin gekommen hatte",
        "weil → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
      ],
      [
        [
          "wenn du Zeit hast, kannst du mich besuchen.",
          "du kannst mich besuchen, wenn du Zeit hast.",
          "mich kannst du besuchen, wenn du Zeit hast.",
        ],
        "hast kannst besuchen",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
      ],
      [
        [
          "Sara macht einen Deutschkurs, weil sie in Deutschland arbeiten möchte.",
          "weil Sara in Deutschland arbeiten möchte, macht sie einen Deutschkurs.",
          "weil sie in Deutschland arbeiten möchte, macht Sara einen Deutschkurs.",
          "einen Deutschkurs macht Sara, weil sie in Deutschland arbeiten möchte.",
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
        ],
        "macht arbeiten möchte",
        "weil → konjugiertes Verb ganz ans Ende: „arbeiten möchte“.",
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
          "sehr spannend ist das Buch, das du mir geschenkt hast.",
          "das Buch ist sehr spannend, das du mir geschenkt hast.",
          "mir hast du das Buch geschenkt, das sehr spannend ist.",
          "du hast mir das Buch geschenkt, das sehr spannend ist.",
          "das Buch, das sehr spannend ist, hast du mir geschenkt.",
          "das Buch hast du mir geschenkt, das sehr spannend ist.",
        ],
        "geschenkt hast ist",
        "Relativsatz: Verb ans Ende („geschenkt hast“), dann geht der Hauptsatz weiter.",
      ],
      [
        [
          "obwohl es regnet, fahre ich mit dem Fahrrad.",
          "ich fahre mit dem Fahrrad, obwohl es regnet.",
          "mit dem Fahrrad fahre ich, obwohl es regnet.",
        ],
        "regnet fahre",
        "obwohl → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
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
      ],
      [
        [
          "Herr_Becker sagt, dass die Heizung morgen repariert wird.",
          "Herr_Becker sagt, dass morgen die Heizung repariert wird.",
          "dass die Heizung morgen repariert wird, sagt Herr_Becker.",
          "dass morgen die Heizung repariert wird, sagt Herr_Becker.",
          "Herr_Becker sagt morgen, dass die Heizung repariert wird.",
          "morgen sagt Herr_Becker, dass die Heizung repariert wird.",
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
      ],
      [
        [
          "ich suche eine Wohnung, die nicht so teuer ist.",
          "eine Wohnung suche ich, die nicht so teuer ist.",
          "eine Wohnung, die nicht so teuer ist, suche ich.",
          "eine Wohnung, die so teuer ist, suche ich nicht.",
        ],
        "suche ist",
        "Relativsatz: Das Verb steht am Ende.",
      ],
      [
        [
          "ich bin froh, dass ich eine Arbeit gefunden habe.",
          "froh bin ich, dass ich eine Arbeit gefunden habe.",
        ],
        "bin gefunden habe",
        "dass → konjugiertes Verb ganz ans Ende: „gefunden habe“.",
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
      ],
      [
        [
          "Lukas hat die Prüfung nicht bestanden, obwohl er viel gelernt hat.",
          "obwohl Lukas viel gelernt hat, hat er die Prüfung nicht bestanden.",
          "obwohl er viel gelernt hat, hat Lukas die Prüfung nicht bestanden.",
          "die Prüfung hat Lukas nicht bestanden, obwohl er viel gelernt hat.",
          "Lukas hat viel gelernt, obwohl er die Prüfung nicht bestanden hat.",
          "viel hat Lukas gelernt, obwohl er die Prüfung nicht bestanden hat.",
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
      ],
      [
        [
          "der Arzt, bei dem ich gestern war, ist sehr freundlich.",
          "sehr freundlich ist der Arzt, bei dem ich gestern war.",
          "der Arzt ist sehr freundlich, bei dem ich gestern war.",
          "ich war gestern bei dem Arzt, der sehr freundlich ist.",
          "gestern war ich bei dem Arzt, der sehr freundlich ist.",
          "bei dem Arzt, der sehr freundlich ist, war ich gestern.",
        ],
        "war ist",
        "Relativsatz mit Präposition: „bei dem“ … Verb ans Ende.",
      ],
      [
        [
          "ruf mich bitte an, wenn du am Bahnhof bist.",
          "wenn du am Bahnhof bist, ruf mich bitte an.",
          "bitte ruf mich an, wenn du am Bahnhof bist.",
          "wenn du am Bahnhof bist, bitte ruf mich an.",
        ],
        "ruf an bist",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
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
      ],
      [
        [
          "ich mache das Fenster auf, damit frische Luft ins Zimmer kommt.",
          "damit frische Luft ins Zimmer kommt, mache ich das Fenster auf.",
          "das Fenster mache ich auf, damit frische Luft ins Zimmer kommt.",
          "ich mache das Fenster auf, damit ins Zimmer frische Luft kommt.",
          "damit ins Zimmer frische Luft kommt, mache ich das Fenster auf.",
        ],
        "mache auf kommt",
        "damit → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
      ],
      [
        [
          "Frau_Schulz ist die Lehrerin, mit der ich oft spreche.",
          "die Lehrerin, mit der ich oft spreche, ist Frau_Schulz.",
          "Frau_Schulz, mit der ich oft spreche, ist die Lehrerin.",
          "die Lehrerin ist Frau_Schulz, mit der ich oft spreche.",
          "ich spreche oft mit der Lehrerin, die Frau_Schulz ist.",
          "oft spreche ich mit der Lehrerin, die Frau_Schulz ist.",
          "mit der Lehrerin, die Frau_Schulz ist, spreche ich oft.",
        ],
        "ist spreche",
        "Relativsatz mit Präposition: „mit der“ … Verb ans Ende.",
      ],
      [
        [
          "wenn der Termin nicht passt, rufen Sie uns bitte an.",
          "rufen Sie uns bitte an, wenn der Termin nicht passt.",
          "bitte rufen Sie uns an, wenn der Termin nicht passt.",
          "wenn der Termin nicht passt, bitte rufen Sie uns an.",
        ],
        "passt rufen an",
        "wenn → Verb ans Ende. Nebensatz vorne → danach sofort das Verb.",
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

  function parse([sols, verbs, rule]) {
    sols = [].concat(sols);
    const end = (sols[0].trim().match(/[.?!]$/) || ["."])[0];
    const list = sols.map(toks);
    return {
      sols: list,
      keys: list.map(keyOf),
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
      "Tippe die Wortkarten in der richtigen Reihenfolge an. Noch einmal tippen = Karte zurück. Dann „Prüfen“. Beim ersten Versuch gibt es 2 Punkte, beim zweiten 1 Punkt. Das Satzzeichen am Ende zeigt dir: Aussage oder Frage?",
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
        // never start with the solution already in place
        if (
          order.length > 1 &&
          it.keys.includes(keyOf(order.map((k) => it.cards[k])))
        )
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
            `<b>${tries ? "Richtig – im zweiten Versuch! +1" : "Super, richtig! +2"}</b><span class="sp-satzbau-sol">${html(it, it.sols[hit], e)}</span><span>💡 ${e(it.rule)}</span>${alsoHtml(hit)}`,
          );
          return done();
        }
        tries++;
        if (tries < 2) {
          // how many cards from the start are already right (best match over all accepted orders)
          good = Math.max(
            ...it.sols.map((s) => {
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
            `<b>Noch nicht ganz – versuch es noch einmal!</b>${good ? `<span>${good === 1 ? "Die erste Karte stimmt" : "Die ersten " + good + " Karten stimmen"} schon (grün).</span>` : "<span>Schon die erste Karte stimmt nicht.</span>"}<span>💡 Tipp: ${e(it.rule)}</span>`,
          );
          return;
        }
        wrong.push({ correct: plain(it, it.sols[0]), tip: it.rule });
        locked = true;
        render(it.sols[0]);
        built.classList.add("is-wrong");
        api.feedback(
          false,
          `<b>Leider falsch. So ist es richtig:</b><span class="sp-satzbau-sol">${html(it, it.sols[0], e)}</span><span>💡 ${e(it.rule)}</span>${alsoHtml(0)}`,
        );
        done();
      }

      round();
    },
  });
})();
