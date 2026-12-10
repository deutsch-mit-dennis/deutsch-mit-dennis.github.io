// Exercises for lesson 7 (2026-12-10). Format: see ../SCHEMA.md
// All names in the examples are invented.
window.KT_UEBEN = {
  date: '2026-12-10',
  title: 'Übungen: Trennbare Verben – auf, zu, an, aus',
  sets: [
    {
      id: 'dinge-auf-an', icon: '🚪', title: 'Was passt: auf / zu oder an / aus?', type: 'choice',
      items: [
        { q: 'das Fenster', options: ['auf / zu', 'an / aus'], answer: 0,
          why: 'Ein Fenster kann man öffnen und schließen → auf / zu.' },
        { q: 'das Licht', options: ['auf / zu', 'an / aus'], answer: 1,
          why: 'Licht braucht Strom → an / aus.' },
        { q: 'das Buch', options: ['an / aus', 'auf / zu'], answer: 1,
          why: 'Ein Buch kann man öffnen und schließen → auf / zu.' },
        { q: 'die Musik', options: ['an / aus', 'auf / zu'], answer: 0,
          why: 'Musik kommt aus dem Handy oder Radio (Strom) → an / aus.' },
        { q: 'die Tür', options: ['an / aus', 'auf / zu'], answer: 1,
          why: 'Eine Tür kann man öffnen und schließen → auf / zu.' },
        { q: 'der Computer', options: ['an / aus', 'auf / zu'], answer: 0,
          why: 'Ein Computer braucht Strom → an / aus.' },
        { q: 'die Flasche', options: ['auf / zu', 'an / aus'], answer: 0,
          why: 'Eine Flasche kann man öffnen und schließen → auf / zu.' },
        { q: 'der Fernseher', options: ['auf / zu', 'an / aus'], answer: 1,
          why: 'Ein Fernseher braucht Strom → an / aus.' }
      ]
    },
    {
      id: 'gleiche-bedeutung', icon: '👯', title: 'Was bedeutet das Gleiche?', type: 'match',
      items: [
        { pairs: [
          ['Ich mache die Tür auf.', 'Ich öffne die Tür.'],
          ['Ich mache die Tür zu.', 'Ich schließe die Tür.'],
          ['Ich mache das Licht an.', 'Ich schalte das Licht ein.'],
          ['Ich mache die Musik aus.', 'Ich schalte die Musik aus.'],
          ['Mein Handy ist aus.', 'Mein Handy ist ausgeschaltet.'],
          ['Das Geschäft ist zu.', 'Das Geschäft ist geschlossen.']
        ] }
      ]
    },
    {
      id: 'auf-zu-an-ein-aus', icon: '💡', title: 'Das Ende fehlt: auf, zu, an, ein oder aus?', type: 'gap',
      items: [
        { text: 'Im Zimmer sind es nur zwölf Grad. Bitte mach das Fenster ___!', options: ['auf', 'aus', 'zu'], answer: 2,
          why: 'Zwölf Grad ist kalt. Das Fenster soll geschlossen sein → zumachen.' },
        { text: 'Es ist dunkel. Ich mache das Licht ___.', options: ['an', 'ein', 'aus'], answer: 0,
          why: 'Ich brauche Licht → anmachen. „ein“ passt zu schalten: Ich schalte das Licht ein.' },
        { text: 'Der Unterricht beginnt! Bitte macht die Bücher ___!', options: ['an', 'auf', 'zu'], answer: 1,
          why: 'Im Unterricht lesen wir im Buch. Es muss offen sein → aufmachen. „macht“ ist für viele Personen (ihr).' },
        { text: 'Ich möchte schlafen. Ich schalte die Lampe ___.', options: ['ein', 'zu', 'aus'], answer: 2,
          why: 'Beim Schlafen brauche ich kein Licht → ausschalten.' },
        { text: 'Es ist zu warm im Zimmer. Ich mache die Tür ___.', options: ['auf', 'zu', 'an'], answer: 0,
          why: 'Ich möchte frische Luft → aufmachen.' },
        { text: 'Der Film beginnt. Timo schaltet den Fernseher ___.', options: ['aus', 'ein', 'auf'], answer: 1,
          why: 'Timo möchte den Film sehen → einschalten.' },
        { text: 'Im Deutschkurs brauchen wir kein Handy. Bitte schaltet das Handy ___!', options: ['aus', 'ein', 'zu'], answer: 0,
          why: 'Wir brauchen das Handy nicht → ausschalten. „schaltet“ ist für viele Personen (ihr).' },
        { text: 'Die Musik ist zu laut! Mach bitte die Musik ___!', options: ['an', 'aus', 'zu'], answer: 1,
          why: 'Zu laut = ein Problem. Ich möchte keine Musik hören → ausmachen.' }
      ]
    },
    {
      id: 'verb-passt', icon: '🔗', title: 'Welches Verb passt?', type: 'match',
      items: [
        { pairs: [
          ['das Formular', 'ausfüllen'],
          ['mit dem Telefon: den Arzt', 'anrufen'],
          ['mit dem Zug: in Bonn', 'umsteigen'],
          ['im Kurs: neue Leute', 'kennenlernen'],
          ['am Sonntag im Park', 'spazieren gehen'],
          ['das Zimmer', 'aufräumen'],
          ['den Fernseher', 'einschalten'],
          ['das Fenster', 'zumachen']
        ] }
      ]
    },
    {
      id: 'teil-am-ende', icon: '🧲', title: 'Welcher Teil fehlt am Ende?', type: 'gap',
      items: [
        { text: 'Der Deutschkurs fängt um 9 Uhr ___. (anfangen)', options: ['auf', 'an', 'ab'], answer: 1,
          why: 'an + fangen: Der Kurs fängt … an. „an“ steht am Ende.' },
        { text: 'Ich stehe am Montag früh ___. (aufstehen)', options: ['auf', 'aus', 'an'], answer: 0,
          why: 'auf + stehen: Ich stehe … auf.' },
        { text: 'Wir gehen ins Kino. Kommst du ___? (mitkommen)', options: ['an', 'ab', 'mit'], answer: 2,
          why: 'mit + kommen: Auch in der Frage steht „mit“ am Ende.' },
        { text: 'Ich fülle das Formular im Büro ___. (ausfüllen)', options: ['ein', 'aus', 'auf'], answer: 1,
          why: 'aus + füllen: Ich fülle … aus.' },
        { text: 'Wir fahren nach Köln. In Bonn steigen wir ___. (umsteigen)', options: ['um', 'aus', 'ein'], answer: 0,
          why: 'um + steigen: Wir steigen um = wir nehmen einen anderen Zug.' },
        { text: 'Ali holt seine Schwester vom Bahnhof ___. (abholen)', options: ['an', 'auf', 'ab'], answer: 2,
          why: 'ab + holen: Ali holt seine Schwester … ab.' },
        { text: 'Am Abend sieht Olena oft ___. (fernsehen)', options: ['fern', 'Fernseher', 'an'], answer: 0,
          why: 'fern + sehen: Olena sieht fern. Der Fernseher ist das Gerät (Nomen).' },
        { text: 'Ich möchte lesen. Ich mache die Lampe ___. (anmachen)', options: ['aus', 'auf', 'an'], answer: 2,
          why: 'an + machen: Ich mache die Lampe an.' },
        { text: 'Der Wind ist sehr kalt. Mach bitte die Tür ___! (zumachen)', options: ['auf', 'zu', 'ab'], answer: 1,
          why: 'zu + machen: Auch bei einer Bitte steht „zu“ am Ende.' },
        { text: 'Im Supermarkt kaufen wir Obst und Brot ___. (einkaufen)', options: ['ein', 'mit', 'an'], answer: 0,
          why: 'ein + kaufen: Wir kaufen … ein.' }
      ]
    },
    {
      id: 'beide-teile', icon: '✂️', title: 'Beide Teile: Was passt in die zwei Lücken?', type: 'choice',
      items: [
        { q: 'anrufen: Ich ___ heute den Arzt ___.', options: ['rufe … an', 'ruft … an', 'rufe … auf'], answer: 0,
          why: 'ich rufe … an. Das Verb steht auf Platz 2, „an“ steht am Ende.' },
        { q: 'aufmachen: ___ Sie bitte das Buch ___!', options: ['Mach … auf', 'Machen … zu', 'Machen … auf'], answer: 2,
          why: 'Bitte mit Sie: Machen Sie … auf! „Mach“ ist für du.' },
        { q: 'anfangen: Der Unterricht ___ um 8:30 Uhr ___.', options: ['fangt … an', 'fängt … an', 'fange … an'], answer: 1,
          why: 'a wird ä: er / es / sie fängt … an.' },
        { q: 'kennenlernen: Im Deutschkurs ___ wir viele neue Leute ___.', options: ['kennen … lernen', 'lernt … kennen', 'lernen … kennen'], answer: 2,
          why: 'kennen + lernen: wir lernen … kennen. „kennen“ steht am Ende.' },
        { q: 'ausschalten: ___ Sie bitte im Unterricht das Handy ___!', options: ['Schalten … aus', 'Schalte … aus', 'Schalten … ein'], answer: 0,
          why: 'Bitte mit Sie: Schalten Sie … aus! „Schalte“ ist für du.' },
        { q: 'spazieren gehen: Am Sonntag ___ Nina und Timo im Park ___.', options: ['geht … spazieren', 'gehen … spazieren', 'spazieren … gehen'], answer: 1,
          why: 'Nina und Timo = zwei Personen: sie gehen … spazieren. „spazieren“ steht am Ende.' },
        { q: 'aufräumen: Wann ___ du dein Zimmer ___?', options: ['räumst … auf', 'räumt … auf', 'räumst … aus'], answer: 0,
          why: 'du räumst … auf. Nach „Wann“ steht das Verb auf Platz 2.' },
        { q: 'abholen: Ich ___ dich um 16 Uhr ___.', options: ['holst … ab', 'hole … ab', 'hole … an'], answer: 1,
          why: 'ab + holen: ich hole … ab.' }
      ]
    },
    {
      id: 'anfangen-beginnen', icon: '⏰', title: 'anfangen, beginnen, verstehen: trennbar oder nicht?', type: 'gap',
      items: [
        { text: 'Das Kursfest ___ um 14 Uhr an.', options: ['beginnt', 'fangt', 'fängt'], answer: 2,
          why: 'Am Ende steht „an“ → anfangen: Das Fest fängt an. Bei beginnen steht kein „an“.' },
        { text: 'Der Film ___ um 20 Uhr.', options: ['beginnt', 'fängt', 'anfängt'], answer: 0,
          why: 'Am Ende steht kein „an“ → beginnen. Der Film beginnt = der Film fängt an.' },
        { text: 'Das Verb „aufstehen“ ist ___.', options: ['nicht trennbar', 'trennbar'], answer: 1,
          why: 'aufstehen kann man trennen: ich stehe auf.' },
        { text: 'Das Verb „verstehen“ ist ___.', options: ['nicht trennbar', 'trennbar'], answer: 0,
          why: 'Verben mit ver- trennt man nicht: ich verstehe.' },
        { text: 'Ich ___ ein bisschen Deutsch.', options: ['stehe', 'verstehe', 'aufstehe'], answer: 1,
          why: 'ich verstehe – das Wort bleibt zusammen.' },
        { text: 'Herr Adam ___ den Kaffee.', options: ['zahlt be', 'bezahle', 'bezahlt'], answer: 2,
          why: 'Verben mit be- trennt man nicht: er bezahlt.' }
      ]
    },
    {
      id: 'bitten-trennbar', icon: '🙏', title: 'Bitten mit trennbaren Verben: du und Sie', type: 'gap',
      items: [
        { text: 'Ali, ___ mich bitte an!', options: ['rufst', 'ruf', 'rufen'], answer: 1,
          why: 'Bitte mit du: du rufst an → Ruf … an! (ohne „du“, ohne -st)' },
        { text: 'Frau Otto, ___ Sie mich bitte an!', options: ['rufen', 'ruf', 'rufst'], answer: 0,
          why: 'Bitte mit Sie: Rufen Sie mich bitte an!' },
        { text: 'Lukas, ___ bitte die Küche auf!', options: ['räumen', 'räumst', 'räum'], answer: 2,
          why: 'Bitte mit du: du räumst auf → Räum … auf!' },
        { text: 'Herr Adam, stehen ___ bitte auf!', options: ['du', 'Sie', 'ihr'], answer: 1,
          why: 'Herr Adam → Sie. Das Wort „Sie“ steht nach dem Verb.' },
        { text: 'Olena, wir haben kein Brot. ___ bitte Brot ein!', options: ['Kauf', 'Kaufst', 'Kaufen'], answer: 0,
          why: 'Bitte mit du: du kaufst ein → Kauf … ein!' },
        { text: 'Frau Martin, ___ Sie bitte das Formular aus!', options: ['füll', 'füllt', 'füllen'], answer: 2,
          why: 'Bitte mit Sie: Füllen Sie … aus!' },
        { text: 'Nina, ich bin um elf Uhr am Bahnhof. Hol mich bitte ___!', options: ['ab', 'auf', 'um'], answer: 0,
          why: 'abholen: Hol mich bitte ab! „ab“ steht am Ende.' }
      ]
    },
    {
      id: 'steigen-ziehen', icon: '🚌', title: 'Bus, Zug und Kleidung: ein, aus, um, an', type: 'gap',
      items: [
        { text: 'Ich warte vor meinem Haus. Da kommt der Bus! Er hält und ich steige ___.', options: ['aus', 'ein', 'um'], answer: 1,
          why: 'Ich gehe in den Bus → einsteigen: Ich steige ein.' },
        { text: 'Ich steige am Bahnhof vom Bus in den Zug ___.', options: ['um', 'ein', 'aus'], answer: 0,
          why: 'Zuerst Bus, dann Zug → umsteigen: Ich steige um.' },
        { text: 'Olena ist im Bus. Dort ist schon ihr Haus! Sie muss jetzt ___.', options: ['einsteigen', 'umsteigen', 'aussteigen'], answer: 2,
          why: 'Olena ist da. Sie fährt nicht weiter → aussteigen.' },
        { text: 'Wir stehen am Bahnhof. Unser Zug ist da. Wir müssen ___.', options: ['einsteigen', 'aussteigen', 'aufstehen'], answer: 0,
          why: 'Wir sind noch nicht im Zug → einsteigen.' },
        { text: 'Fährt der Bus direkt zum Flughafen? – Nein, Sie müssen einmal ___.', options: ['anziehen', 'umsteigen', 'einkaufen'], answer: 1,
          why: 'Nicht direkt = man braucht noch einen Bus oder Zug → umsteigen.' },
        { text: 'Draußen ist es kalt. Ich gehe jetzt und ziehe die Jacke ___.', options: ['aus', 'auf', 'an'], answer: 2,
          why: 'Draußen brauche ich die Jacke → anziehen: Ich ziehe die Jacke an.' },
        { text: 'In der Wohnung trage ich keine Schuhe. Ich ziehe die Schuhe an der Tür ___.', options: ['aus', 'an', 'ein'], answer: 0,
          why: 'Ich trage dann keine Schuhe → ausziehen: Ich ziehe die Schuhe aus.' },
        { text: 'Ist dir zu warm? Du kannst die Jacke ___.', options: ['anziehen', 'ausziehen', 'ausschalten'], answer: 1,
          why: 'Zu warm → ausziehen. ausschalten sagt man für Licht, Handy und Computer.' },
        { text: 'Es ist Winter. Das Kind ___ warme Schuhe an.', options: ['macht', 'schaltet', 'zieht'], answer: 2,
          why: 'Kleidung und Schuhe → anziehen. anmachen sagt man für Licht oder Musik.' }
      ]
    },
    {
      id: 'zu-sehr', icon: '🔊', title: 'zu oder sehr?', type: 'choice',
      items: [
        { q: 'Sara sagt im Geschäft: „Die Jacke ist zu teuer.“ Was bedeutet das?', options: ['Die Jacke ist billig.', 'So viel möchte Sara nicht bezahlen.', 'Sara kauft zwei Jacken.'], answer: 1,
          why: 'zu teuer = mehr als gut. Der Preis ist ein Problem.' },
        { q: 'Ali möchte Tee trinken. Aber es geht noch nicht. Was sagt er?', options: ['Der Tee ist zu heiß.', 'Der Tee ist sehr gut.', 'Der Tee ist sehr lecker.'], answer: 0,
          why: 'Ali kann den Tee noch nicht trinken. Das ist ein Problem → zu heiß.' },
        { q: 'Olena hört gern diese Musik. Sie hat kein Problem. Was sagt sie?', options: ['Die Musik ist zu laut.', 'Mach bitte die Musik aus!', 'Die Musik ist sehr schön.'], answer: 2,
          why: 'Kein Problem → sehr: Die Musik ist sehr schön.' },
        { q: 'Richtig oder falsch? „sehr gut“ bedeutet: Es gibt ein Problem.', options: ['richtig', 'falsch'], answer: 1,
          why: 'sehr macht das Wort nur stärker. sehr gut = super, kein Problem.' },
        { q: 'Timo sagt: „Hier ist es zu laut!“ Was passt?', options: ['Dann mache ich die Musik aus.', 'Dann mache ich die Musik an.', 'Dann mache ich das Licht aus.'], answer: 0,
          why: 'Laut ist die Musik, nicht das Licht. Ohne Musik ist es nicht mehr zu laut.' },
        { q: '„Die Tür ist zu.“ Was bedeutet hier „zu“?', options: ['offen', 'mehr als gut', 'geschlossen'], answer: 2,
          why: 'Tür, Fenster, Geschäft: zu = geschlossen.' },
        { q: '„Das Wasser ist zu kalt.“ Was bedeutet hier „zu“?', options: ['geschlossen', 'mehr als gut', 'offen'], answer: 1,
          why: 'zu + Adjektiv (kalt, laut, teuer) = mehr als gut, also ein Problem.' }
      ]
    },
    {
      id: 'von-bis-ferien', icon: '📅', title: 'von … bis, vom … bis zum, Ferien und Urlaub', type: 'gap',
      items: [
        { text: '___ Montag bis Freitag arbeitet Frau Otto.', options: ['Vom', 'Von', 'Am'], answer: 1,
          why: 'Tage: von … bis → Von Montag bis Freitag.' },
        { text: 'Wir haben von 8:30 Uhr ___ 12:30 Uhr Unterricht.', options: ['bis', 'ab', 'am'], answer: 0,
          why: 'Uhrzeit: von … bis → von 8:30 Uhr bis 12:30 Uhr.' },
        { text: 'Am Samstag sehe ich von mittags bis ___ fern.', options: ['Abends', 'am Abend', 'abends'], answer: 2,
          why: 'von mittags bis abends – beide Wörter mit -s und klein.' },
        { text: '___ 1. Januar bis zum 20. Februar habe ich Urlaub.', options: ['Von', 'Vom', 'Im'], answer: 1,
          why: 'Datum: vom … bis zum. vom = von dem.' },
        { text: 'Vom 23. Dezember ___ 6. Januar haben wir Ferien.', options: ['bis zum', 'bis zur', 'bis im'], answer: 0,
          why: 'Datum: vom … bis zum. Man sagt: der 6. Januar → zum (= zu dem).' },
        { text: '___ dem 23. Dezember ist die Schule zu.', options: ['Vom', 'Um', 'Ab'], answer: 2,
          why: 'ab = Start: Ab dem 23. Dezember. In „vom“ ist „dem“ schon im Wort.' },
        { text: 'Die Kinder haben keine Schule. Sie haben zwei Wochen ___.', options: ['Ferien', 'Unterricht', 'Termin'], answer: 0,
          why: 'Schule → Ferien. In den Ferien ist kein Unterricht.' },
        { text: 'Herr Adam arbeitet in einer Firma. Im Juli nimmt er zwei Wochen ___.', options: ['Ferien', 'Urlaub', 'Unterricht'], answer: 1,
          why: 'Arbeit → Urlaub. Man sagt: Urlaub nehmen.' },
        { text: 'Die Ferien ___ morgen an.', options: ['fängt', 'beginnen', 'fangen'], answer: 2,
          why: '„Ferien“ ist Plural: Die Ferien fangen an. Bei beginnen steht kein „an“.' }
      ]
    },
    {
      id: 'mit-modalverb', icon: '🔧', title: 'Mit Modalverb: Wie heißt der neue Satz?', type: 'choice',
      items: [
        { q: 'Ich kaufe heute ein. (muss)', options: ['Ich muss heute einkaufen.', 'Ich muss heute kaufe ein.', 'Ich muss heute einkaufe.'], answer: 0,
          why: 'Mit Modalverb trennt man das Verb nicht. Es steht am Ende im Infinitiv: einkaufen.' },
        { q: 'Wir gehen am Wochenende spazieren. (möchten)', options: ['Wir möchten am Wochenende gehen spazieren.', 'Wir möchten am Wochenende spazieren gehen.', 'Wir möchten gehen am Wochenende spazieren.'], answer: 1,
          why: 'möchten steht auf Platz 2, „spazieren gehen“ steht zusammen am Ende.' },
        { q: 'Ali füllt das Formular aus. (muss)', options: ['Ali muss das Formular füllt aus.', 'Ali muss füllen das Formular aus.', 'Ali muss das Formular ausfüllen.'], answer: 2,
          why: 'muss steht auf Platz 2, ausfüllen (ein Wort) am Ende.' },
        { q: 'Ich stehe morgen früh auf. (muss)', options: ['Ich muss morgen früh stehe auf.', 'Ich muss morgen früh aufstehen.', 'Ich muss morgen früh aufstehe.'], answer: 1,
          why: 'Am Ende steht der Infinitiv: aufstehen.' },
        { q: 'Du schaltest das Licht aus. (kannst)', options: ['Du kannst das Licht ausschalten.', 'Du kannst das Licht ausschaltest.', 'Du kannst schalten das Licht aus.'], answer: 0,
          why: 'Nur „kannst“ hat die Endung für du. Am Ende steht der Infinitiv: ausschalten.' },
        { q: 'Wir lernen neue Leute kennen. (wollen)', options: ['Wir wollen lernen neue Leute kennen.', 'Wir wollen neue Leute lernen kennen.', 'Wir wollen neue Leute kennenlernen.'], answer: 2,
          why: 'kennenlernen bleibt ein Wort und steht am Ende.' },
        { q: 'Timo räumt sein Zimmer auf. (muss)', options: ['Timo muss sein Zimmer aufräumen.', 'Timo muss sein Zimmer räumt auf.', 'Timo muss sein Zimmer aufräumt.'], answer: 0,
          why: 'Nach „muss“ steht am Ende der Infinitiv: aufräumen.' },
        { q: 'Wir steigen in Bonn um. (müssen)', options: ['Wir müssen steigen in Bonn um.', 'Wir müssen in Bonn umsteigen.', 'Wir müssen in Bonn steigen um.'], answer: 1,
          why: 'müssen steht auf Platz 2, umsteigen (ein Wort) am Ende.' }
      ]
    },
    {
      id: 'fehler-check', icon: '🔍', title: 'Fehler-Check: Welcher Satz ist richtig?', type: 'choice',
      items: [
        { q: 'öffnen', options: ['Ich öffne das Fenster auf.', 'Ich öffne das Fenster.'], answer: 1,
          why: 'öffnen = aufmachen. Bei öffnen steht kein „auf“.' },
        { q: 'einschalten (das Licht)', options: ['Timo schaltet das Licht ein.', 'Timo einschaltet das Licht.'], answer: 0,
          why: 'einschalten ist trennbar: schaltet … ein.' },
        { q: 'zumachen', options: ['Wir machen die Tür zu.', 'Wir zumachen die Tür.'], answer: 0,
          why: 'zumachen ist trennbar: machen … zu.' },
        { q: 'schließen', options: ['Olena schließt das Buch zu.', 'Olena schließt das Buch.'], answer: 1,
          why: 'schließen = zumachen. Bei „das Buch schließen“ steht kein „zu“.' },
        { q: 'ausmachen', options: ['Ali macht die Musik aus.', 'Ali ausmacht die Musik.'], answer: 0,
          why: 'ausmachen ist trennbar: macht … aus.' },
        { q: 'anfangen (mit „muss“)', options: ['Ich muss um 9 Uhr fange an.', 'Ich muss um 9 Uhr anfangen.'], answer: 1,
          why: 'Mit Modalverb steht der Infinitiv am Ende: anfangen.' },
        { q: 'umsteigen', options: ['Wir umsteigen in Köln.', 'Wir steigen in Köln um.'], answer: 1,
          why: 'umsteigen ist trennbar: steigen … um.' },
        { q: 'fernsehen', options: ['Er sieht abends fern.', 'Er fernseht abends.'], answer: 0,
          why: 'fernsehen ist trennbar: er sieht … fern.' },
        { q: 'abholen (mit „möchte“)', options: ['Ich möchte hole dich ab.', 'Ich möchte dich abholen.'], answer: 1,
          why: 'Mit „möchte“ steht der Infinitiv am Ende: abholen.' },
        { q: 'einschalten (der Fernseher)', options: ['Sie schaltet den Fernseher ein.', 'Sie einschaltet den Fernseher.'], answer: 0,
          why: '„schaltet“ steht auf Platz 2, „ein“ steht am Ende.' },
        { q: 'mitkommen', options: ['Kommst du mit?', 'Mitkommst du?'], answer: 0,
          why: 'Ja/Nein-Frage: Verb auf Platz 1, „mit“ am Ende.' },
        { q: 'spazieren gehen', options: ['Ich spazierengehe abends.', 'Ich gehe abends spazieren.'], answer: 1,
          why: '„gehe“ steht auf Platz 2, „spazieren“ steht am Ende.' }
      ]
    },
    {
      id: 'satzbau-trennbar', icon: '🧩', title: 'Satzbau: mit und ohne Modalverb', type: 'order',
      items: [
        { chunks: ['Der Supermarkt', 'macht', 'um sieben Uhr', 'auf.'],
          why: 'Verb auf Platz 2, „auf“ am Ende.' },
        { chunks: ['Ich', 'stehe', 'jeden Tag um sechs Uhr', 'auf.'],
          why: 'Verb auf Platz 2, „auf“ am Ende. Die Zeit steht in der Mitte.' },
        { chunks: ['Heute Abend', 'sehen', 'wir', 'zusammen', 'fern.'],
          why: '„Heute Abend“ ist Platz 1, „sehen“ ist Platz 2. „fern“ steht am Ende.' },
        { chunks: ['Wann', 'holst', 'du', 'die Kinder', 'ab?'],
          why: 'W-Frage: W-Wort auf Platz 1, Verb auf Platz 2, „ab“ am Ende.' },
        { chunks: ['Machen', 'Sie', 'bitte die Flasche', 'auf!'],
          why: 'Bitte mit Sie: Verb auf Platz 1, dann „Sie“, „auf“ am Ende.' },
        { chunks: ['Ich', 'muss', 'in Köln', 'aussteigen.'],
          why: 'Mit Modalverb: muss auf Platz 2, Infinitiv am Ende.' },
        { chunks: ['Kannst', 'du', 'das Radio', 'anmachen?'],
          why: 'Frage mit Modalverb: „Kannst“ auf Platz 1, Infinitiv am Ende.' },
        { chunks: ['Im Kursraum', 'muss', 'das Licht', 'an sein.'],
          why: '„muss“ steht auf Platz 2, „an sein“ steht am Ende. Das Licht ist an = es ist eingeschaltet.' },
        { chunks: ['Am Samstag', 'will', 'ich', 'meine Wohnung', 'aufräumen.'],
          why: '„Am Samstag“ ist Platz 1, „will“ ist Platz 2, der Infinitiv steht am Ende.' }
      ]
    },
    {
      id: 'dialoge-verstehen', icon: '💬', title: 'Dialoge verstehen: Bahnhof, Park, Arztpraxis', type: 'choice',
      items: [
        { q: 'Timo sagt am Telefon: „Ich bin im Zug. Ich muss gleich in Bonn umsteigen!“ Was macht Timo in Bonn?', options: ['Er geht spazieren.', 'Er füllt ein Formular aus.', 'Er nimmt einen anderen Zug.'], answer: 2,
          why: 'umsteigen = aussteigen und in einen anderen Zug einsteigen.' },
        { q: 'Timo fragt Nina: „Holst du mich um elf Uhr am Bahnhof ab?“ Nina sagt: „Ja, gern!“ Wo ist Nina um elf Uhr?', options: ['am Bahnhof', 'im Supermarkt', 'zu Hause'], answer: 0,
          why: 'Nina holt Timo am Bahnhof ab. Sie kommt also zum Bahnhof.' },
        { q: 'Nina sagt: „Ich hole dich ab. Aber ich muss noch schnell ein Formular im Büro ausfüllen.“ Was macht Nina zuerst?', options: ['Sie holt Timo ab.', 'Sie füllt ein Formular aus.', 'Sie fährt mit Timo nach Hause.'], answer: 1,
          why: '„Ich muss noch schnell …“ = das mache ich vorher. Zuerst das Formular, dann der Bahnhof.' },
        { q: 'Sara fragt: „Ich muss im Supermarkt einkaufen. Kommst du mit?“ Olena sagt: „Nein, heute leider nicht.“ Richtig oder falsch? Olena kauft heute mit Sara ein.', options: ['richtig', 'falsch'], answer: 1,
          why: '„Nein, heute leider nicht“ = Olena kommt nicht mit.' },
        { q: 'Sara sagt zu Olena: „Meine neue Nachbarin kommt auch mit. Du kannst sie endlich kennenlernen!“ Kennt Olena die Nachbarin schon?', options: ['Ja, schon lange.', 'Ja, aus dem Deutschkurs.', 'Nein, noch nicht.'], answer: 2,
          why: 'kennenlernen = eine Person zum ersten Mal treffen. Olena kennt sie noch nicht.' },
        { q: 'Frau Otto sagt: „Die Praxis macht um acht Uhr auf. Können Sie morgen um neun Uhr kommen?“ Herr Adam sagt: „Ja, neun Uhr ist gut!“ Wann ist der Termin?', options: ['morgen um acht Uhr', 'morgen um neun Uhr', 'heute um neun Uhr'], answer: 1,
          why: 'Um acht Uhr macht die Praxis auf. Der Termin ist morgen um neun Uhr.' },
        { q: 'Frau Otto sagt: „Schalten Sie in der Praxis bitte das Handy aus!“ Richtig oder falsch? In der Praxis soll das Handy aus sein.', options: ['richtig', 'falsch'], answer: 0,
          why: 'Ich schalte das Handy aus. Dann ist das Handy aus.' }
      ]
    },
    {
      id: 'mein-wochenende', icon: '📝', title: 'Mein Wochenende', type: 'steckbrief',
      items: [
        {
          fields: [
            { key: 'frueh', label: 'Am Samstag aufstehen: um … (nur die Uhrzeit)', placeholder: 'neun Uhr' },
            { key: 'kaufen', label: 'Was kaufst du ein?', placeholder: 'Obst und Brot' },
            { key: 'raum', label: 'Was räumst du auf? (mein Zimmer · meine Wohnung · die Küche)', placeholder: 'mein Zimmer' },
            { key: 'person', label: 'Wen rufst du an? (nur der Vorname)', placeholder: 'Nina' },
            { key: 'ort', label: 'Wo gehst du am Sonntag spazieren? (im Park · in der Stadt · im Wald)', placeholder: 'im Park' },
            { key: 'ende', label: 'Am Sonntag fernsehen: bis … (nur die Uhrzeit)', placeholder: 'zehn Uhr' }
          ],
          template: 'Das ist mein Wochenende:\nAm Samstag stehe ich um {frueh} auf.\nDann kaufe ich {kaufen} ein.\nAm Nachmittag räume ich {raum} auf.\nAm Abend rufe ich {person} an.\nAm Sonntag gehe ich {ort} spazieren.\nDanach sehe ich bis {ende} fern.\nAm Montag muss ich wieder früh aufstehen.'
        }
      ]
    }
  ]
};
