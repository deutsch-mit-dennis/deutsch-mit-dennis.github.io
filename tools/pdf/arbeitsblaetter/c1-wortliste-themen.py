# Wortliste C1 nach Themen (200 Wörter in 8 Themen) + Karteikarten zum Ausschneiden
# Quelle für das PDF, c1-woerter-data.js und das Spiel „Wörter wischen“. Wörter NUR hier ändern, dann:
#   py -X utf8 tools/pdf/arbeitsblaetter/c1-wortliste-themen.py  ->  material/arbeitsblaetter/c1-wortliste-themen.pdf
#   py -X utf8 tools/b2-woerter-export.py c1   ->  c1-woerter-data.js  (DM.woerter.c1)
#   py -X utf8 tools/build-karten.py           ->  spiele/karten/c1.json
# Regeln: echtes C1 (kein Wort aus der A1-, DTZ-, B1- oder B2-Liste), Zahlen im Beispielsatz ausgeschrieben
# (keine Ziffern, sonst liest die Stimme sie falsch), kurze deutsche Erklärung ohne Übersetzung.

SLUG = "c1-wortliste-themen"
TITLE = "C1-Wortliste nach Themen"
LEVEL = "C1"

import os, sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from arbeitsblatt_lib import *
from arbeitsblatt_lib import LINE, MUTED
from reportlab.platypus import Table, TableStyle
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER

ART = {"der": "#2341B5", "die": "#C2362B", "das": "#1D7A45"}
N = lambda t: f'<b><font color="#2341B5">{t}</font></b>'  # Nomen in Verbindungen (der Web-Export nimmt <n>…</n>)
V = lambda t: f'<b><font color="#C2362B">{t}</font></b>'  # Verb in Verbindungen (der Web-Export nimmt <v>…</v>)

# Eintrag: (Wortart, Wort, Formen, Beispielsatz, Erklärung)
# N = Nomen (Artikel + Plural), V = Verb (Präsens 3. Pers. · Perfekt), A = Adjektiv (Gegenteil / Steigerung),
# K = Konnektor (Satzstellung). Feste Verbindungen: (Verbindung, Beispielsatz, Erklärung)
THEMEN = [
    ("Arbeit und Führung", [
        ("N", "die Führungskraft", "die Führungskräfte", "Als Führungskraft muss sie auch unbequeme Entscheidungen vertreten.", "Person, die in einem Unternehmen andere Mitarbeitende leitet."),
        ("N", "die Zielvereinbarung", "die Zielvereinbarungen", "In der Zielvereinbarung ist festgehalten, welche Projekte bis zum Jahresende abgeschlossen sein sollen.", "Schriftliche Absprache zwischen Führungskraft und Mitarbeitenden über Ziele für einen bestimmten Zeitraum."),
        ("N", "die Umstrukturierung", "die Umstrukturierungen", "Im Zuge der Umstrukturierung wurden zwei Abteilungen zusammengelegt.", "Grundlegende Veränderung des Aufbaus einer Organisation."),
        ("N", "der Werdegang", "die Werdegänge", "Ihr beruflicher Werdegang verlief alles andere als geradlinig.", "Verlauf von Ausbildung und Berufsleben einer Person."),
        ("N", "die Befugnis", "die Befugnisse", "Für Ausgaben in dieser Höhe fehlt mir die Befugnis.", "Recht, etwas Bestimmtes zu tun oder zu entscheiden."),
        ("N", "die Fusion", "die Fusionen", "Nach der Fusion der beiden Konzerne fielen zahlreiche Stellen weg.", "Zusammenschluss von zwei oder mehr Unternehmen zu einem."),
        ("N", "die Fluktuation", "meist ohne Plural", "Die hohe Fluktuation im Team deutet auf Probleme in der Führung hin.", "Häufiger Wechsel des Personals, weil viele kommen und gehen."),
        ("N", "die Eigenverantwortung", "ohne Plural", "Die Teams arbeiten weitgehend in Eigenverantwortung.", "Verantwortung für das eigene Handeln, ohne Kontrolle von außen."),
        ("N", "der Zielkonflikt", "die Zielkonflikte", "Zwischen Kostensenkung und Qualität besteht ein klassischer Zielkonflikt.", "Lage, in der man zwei Ziele nicht gleichzeitig ganz erreichen kann."),
        ("N", "die Wertschätzung", "meist ohne Plural", "Viele Beschäftigte vermissen die Wertschätzung ihrer Vorgesetzten.", "Anerkennung und Respekt für eine Person und ihre Arbeit."),
        ("N", "die Kernkompetenz", "die Kernkompetenzen", "Die Beratung von Privatkunden gehört zu unseren Kernkompetenzen.", "Fähigkeit, die eine Person oder Firma besonders gut beherrscht."),
        ("N", "die Belegschaft", "die Belegschaften", "Die Belegschaft wurde erst nach der Entscheidung informiert.", "Alle Beschäftigten eines Betriebs zusammen."),
        ("V", "delegieren", "delegiert · hat delegiert", "Wer alles selbst erledigen will, statt Aufgaben zu delegieren, ist schnell überlastet.", "Aufgaben oder Verantwortung an andere Personen übertragen."),
        ("V", "priorisieren", "priorisiert · hat priorisiert", "Bei knappen Mitteln müssen wir die Projekte klar priorisieren.", "Festlegen, was wichtiger ist und deshalb zuerst erledigt wird."),
        ("V", "sich behaupten (gegen + Akk.)", "behauptet sich · hat sich behauptet", "Das kleine Unternehmen konnte sich gegen die großen Konkurrenten behaupten.", "Sich gegen Widerstand oder Konkurrenz erfolgreich halten."),
        ("V", "veranlassen", "veranlasst · hat veranlasst", "Die Geschäftsführung hat eine interne Prüfung veranlasst.", "Dafür sorgen, dass etwas geschieht; etwas anordnen."),
        ("V", "honorieren", "honoriert · hat honoriert", "Der zusätzliche Einsatz des Teams wurde mit einer Prämie honoriert.", "Eine Leistung anerkennen und belohnen."),
        ("A", "zielführend", "Gegenteil: nicht zielführend", "Ständige Kontrollen sind in diesem Fall nicht zielführend.", "Geeignet, um ein Ziel zu erreichen."),
        ("A", "unabdingbar", "ohne Steigerung", "Verhandlungssicheres Englisch ist für diese Position unabdingbar.", "Unbedingt notwendig; man kann nicht darauf verzichten."),
        ("A", "ausgelastet", "Gegenteil: nicht ausgelastet", "Unsere Werkstatt ist bis Ende März voll ausgelastet.", "So beschäftigt, dass keine Zeit für weitere Arbeit bleibt."),
    ], [
        (f"{N('Rechenschaft')} {V('ablegen')} (über + Akk.)", "Der Vorstand muss gegenüber den Aktionären über die Verluste Rechenschaft ablegen.", "Erklären und begründen, was man getan hat und warum."),
        (f"{N('Bilanz')} {V('ziehen')}", "Nach einem Jahr zog die Projektleiterin eine positive Bilanz.", "Die Ergebnisse einer Sache zusammenfassend bewerten."),
        (f"die {N('Weichen')} {V('stellen')} (für + Akk.)", "Mit der Fusion wurden die Weichen für die Zukunft gestellt.", "Grundlegende Entscheidungen für die weitere Entwicklung treffen."),
        (f"{N('Rückendeckung')} {V('geben')} (+ Dat.)", "Die Chefin gab ihrem Team in dem Konflikt volle Rückendeckung.", "Jemanden unterstützen und offen für ihn eintreten."),
        (f"jemanden in die {N('Pflicht')} {V('nehmen')}", "Die Geschäftsführung will die Abteilungsleitungen stärker in die Pflicht nehmen.", "Jemanden dazu bringen, seine Verantwortung zu erfüllen."),
    ]),
    ("Wissenschaft und Forschung", [
        ("N", "die Hypothese", "die Hypothesen", "Die Hypothese ließ sich durch die Messungen nicht bestätigen.", "Annahme, die noch wissenschaftlich überprüft werden muss."),
        ("N", "die Stichprobe", "die Stichproben", "Die Stichprobe umfasste rund zweitausend Personen.", "Ausgewählter Teil einer Gruppe, den man stellvertretend für alle untersucht."),
        ("N", "die Versuchsanordnung", "die Versuchsanordnungen", "Erst eine veränderte Versuchsanordnung lieferte verlässliche Daten.", "Aufbau und Ablauf eines wissenschaftlichen Experiments."),
        ("N", "der Befund", "die Befunde", "Die Befunde der Studie widersprechen früheren Annahmen.", "Ergebnis einer Untersuchung."),
        ("N", "die Fachzeitschrift", "die Fachzeitschriften", "Ihr Aufsatz erscheint im Frühjahr in einer renommierten Fachzeitschrift.", "Zeitschrift mit Artikeln für Fachleute eines bestimmten Gebiets."),
        ("N", "die Korrelation", "die Korrelationen", "Eine Korrelation zwischen zwei Werten beweist noch keinen ursächlichen Zusammenhang.", "Statistischer Zusammenhang zwischen zwei Größen."),
        ("N", "die Kausalität", "die Kausalitäten", "Ob hier wirklich Kausalität vorliegt, ist umstritten.", "Zusammenhang von Ursache und Wirkung."),
        ("N", "der Forschungsstand", "meist ohne Plural", "Nach dem aktuellen Forschungsstand ist das Risiko gering.", "Das, was zu einem Thema zu einem bestimmten Zeitpunkt wissenschaftlich bekannt ist."),
        ("N", "die Methodik", "meist ohne Plural", "Kritiker bemängeln die Methodik der Untersuchung.", "Gesamtheit der Methoden, mit denen man wissenschaftlich vorgeht."),
        ("N", "die Prämisse", "die Prämissen", "Die gesamte Argumentation beruht auf einer fragwürdigen Prämisse.", "Voraussetzung, von der eine Überlegung ausgeht."),
        ("N", "das Phänomen", "die Phänomene", "Das Phänomen ist seit Langem bekannt, aber kaum erforscht.", "Erscheinung oder Vorgang, den man beobachten kann."),
        ("N", "die Validität", "ohne Plural", "Die Validität des Tests wurde in mehreren Studien überprüft.", "Grad, in dem ein Test wirklich das misst, was er messen soll."),
        ("V", "belegen", "belegt · hat belegt", "Die Zahlen belegen, dass der Umsatz deutlich gestiegen ist.", "Mit Beweisen oder Daten zeigen, dass etwas stimmt."),
        ("V", "widerlegen", "widerlegt · hat widerlegt", "Die neuen Daten widerlegen die bisherige Theorie.", "Beweisen, dass eine Behauptung falsch ist."),
        ("V", "erheben", "erhebt · hat erhoben", "Die Daten wurden zwischen Januar und März erhoben.", "(In der Forschung) Daten sammeln und festhalten."),
        ("V", "ableiten (aus + Dat.)", "leitet ab · hat abgeleitet", "Aus den Ergebnissen lassen sich klare Empfehlungen ableiten.", "Aus etwas einen Schluss ziehen oder etwas entwickeln."),
        ("V", "verifizieren", "verifiziert · hat verifiziert", "Die Ergebnisse müssen von einem zweiten Labor verifiziert werden.", "Überprüfen und bestätigen, dass etwas richtig ist."),
        ("A", "empirisch", "ohne Steigerung", "Für diese Behauptung gibt es bislang keine empirischen Belege.", "Auf Beobachtung, Messung oder Erfahrung beruhend."),
        ("A", "signifikant", "Gegenteil: nicht signifikant", "Zwischen den beiden Gruppen zeigte sich kein signifikanter Unterschied.", "Deutlich und statistisch bedeutsam, also nicht zufällig."),
        ("A", "fundiert", "Gegenteil: unfundiert", "Ihre Kritik ist sachlich fundiert.", "Gut begründet, auf sicherem Wissen beruhend."),
    ], [
        (f"eine {N('These')} {V('aufstellen')}", "Die Autorin stellt die These auf, dass Langeweile kreativ macht.", "Eine Behauptung formulieren, die man begründen will."),
        (f"zu dem {N('Schluss')} {V('kommen')}", "Die Forschenden kommen zu dem Schluss, dass weitere Studien nötig sind.", "Nach Überlegung oder Untersuchung ein Ergebnis feststellen."),
        (f"{N('Aufschluss')} {V('geben')} (über + Akk.)", "Die Funde geben Aufschluss über das Leben in der Steinzeit.", "Etwas erklären, das bisher unklar war."),
        (f"den {N('Nachweis')} {V('erbringen')}", "Bisher konnte niemand den Nachweis erbringen, dass das Mittel wirkt.", "Beweisen, dass etwas so ist."),
        (f"{N('Grundlagenforschung')} {V('betreiben')}", "Das Institut betreibt vor allem Grundlagenforschung.", "Forschung machen, die allgemeines Wissen sucht und nicht sofort eine Anwendung."),
    ]),
    ("Gesellschaft und Politik", [
        ("N", "die Teilhabe", "ohne Plural", "Barrierefreiheit ist eine Voraussetzung für gesellschaftliche Teilhabe.", "Möglichkeit, aktiv am Leben der Gesellschaft teilzunehmen."),
        ("N", "die Chancengleichheit", "ohne Plural", "Kostenlose Kitas sollen die Chancengleichheit verbessern.", "Gleiche Möglichkeiten für alle, unabhängig von Herkunft oder Geld."),
        ("N", "die Spaltung", "die Spaltungen", "Fachleute warnen vor einer zunehmenden Spaltung der Gesellschaft.", "Teilung einer Gruppe in Lager, die sich gegenüberstehen."),
        ("N", "die Altersarmut", "ohne Plural", "Wer lange in Teilzeit arbeitet, ist später eher von Altersarmut bedroht.", "Armut im Rentenalter, weil die Rente nicht zum Leben reicht."),
        ("N", "der Zusammenhalt", "ohne Plural", "Vereine stärken den Zusammenhalt in der Nachbarschaft.", "Gefühl, dass Menschen zueinanderstehen und sich unterstützen."),
        ("N", "die Zuwanderung", "meist ohne Plural", "Die Stadt ist durch Zuwanderung in den letzten Jahren stark gewachsen.", "Das Zuziehen von Menschen aus anderen Ländern oder Regionen."),
        ("N", "der Wandel", "ohne Plural", "Der demografische Wandel verändert den Arbeitsmarkt grundlegend.", "Allmähliche, aber tiefe Veränderung."),
        ("N", "die Lobby", "die Lobbys", "Pflegekräfte haben im Vergleich zur Industrie kaum eine Lobby.", "Gruppe, die Einfluss auf politische Entscheidungen nehmen will."),
        ("N", "das Bürgerbegehren", "die Bürgerbegehren", "Nach dem Bürgerbegehren durften die Einwohner selbst über das Einkaufszentrum abstimmen.", "Antrag von Bürgerinnen und Bürgern, selbst über eine Frage ihrer Gemeinde abzustimmen."),
        ("N", "die Legitimität", "ohne Plural", "Kritiker bezweifeln die Legitimität der Entscheidung.", "Anerkennung, dass etwas rechtmäßig und berechtigt ist."),
        ("N", "der Konsens", "meist ohne Plural", "Über das Ziel gab es im Parlament einen breiten Konsens, über den Weg nicht.", "Übereinstimmung der Meinungen in einer Gruppe."),
        ("N", "die Ausgrenzung", "die Ausgrenzungen", "Langzeitarbeitslosigkeit führt oft zu sozialer Ausgrenzung.", "Das Ausschließen von Menschen aus einer Gemeinschaft."),
        ("V", "sich auseinandersetzen (mit + Dat.)", "setzt sich auseinander · hat sich auseinandergesetzt", "In ihrem Buch setzt sie sich kritisch mit dem Begriff Heimat auseinander.", "Sich intensiv und kritisch mit einem Thema beschäftigen."),
        ("V", "polarisieren", "polarisiert · hat polarisiert", "Kaum ein Thema polarisiert so stark wie das Tempolimit auf Autobahnen.", "Meinungen in zwei gegensätzliche Lager teilen."),
        ("V", "benachteiligen", "benachteiligt · hat benachteiligt", "Die Regelung benachteiligt Menschen, die kein Smartphone haben.", "Jemanden schlechter behandeln als andere."),
        ("V", "verankern", "verankert · hat verankert", "Das Recht auf Bildung ist in vielen Verfassungen verankert.", "Etwas fest in einem Text, System oder Bewusstsein festlegen."),
        ("V", "sich solidarisieren (mit + Dat.)", "solidarisiert sich · hat sich solidarisiert", "Viele Studierende solidarisierten sich mit den streikenden Pflegekräften.", "Sich auf die Seite von jemandem stellen und ihn unterstützen."),
        ("A", "umstritten", "Gegenteil: unumstritten", "Die Reform ist in der Fachwelt nach wie vor umstritten.", "So, dass es dazu sehr unterschiedliche Meinungen gibt."),
        ("A", "mündig", "Gegenteil: unmündig", "Eine Demokratie braucht mündige Bürgerinnen und Bürger.", "Fähig, selbstständig zu urteilen und zu entscheiden."),
        ("A", "tiefgreifend", "Gegenteil: oberflächlich", "Die Digitalisierung hat tiefgreifende Folgen für die Arbeitswelt.", "Sehr stark und grundlegend wirkend."),
    ], [
        (f"{N('Partei')} {V('ergreifen')} (für + Akk.)", "In dem Streit ergriff sie offen Partei für die Mieter.", "Sich klar auf eine Seite stellen."),
        (f"einen {N('Missstand')} {V('anprangern')}", "Die Organisation prangert seit Jahren Missstände in der Fleischindustrie an.", "Öffentlich und scharf kritisieren, dass etwas schlecht ist."),
        (f"{N('Gehör')} {V('finden')} (bei + Dat.)", "Mit ihren Anliegen fanden die Eltern bei der Stadt endlich Gehör.", "Beachtet werden; man hört einem zu."),
        (f"{N('Stimmung')} {V('machen')} (gegen + Akk.)", "Einige Accounts machen gezielt Stimmung gegen das Projekt.", "Andere gezielt gegen jemanden oder etwas beeinflussen."),
        (f"an {N('Bedeutung')} {V('gewinnen')}", "Das Ehrenamt gewinnt in ländlichen Regionen an Bedeutung.", "Wichtiger werden."),
    ]),
    ("Umwelt und Nachhaltigkeit", [
        ("N", "die Emission", "die Emissionen", "Das Werk muss seine Emissionen in den nächsten Jahren deutlich senken.", "Ausstoß von Schadstoffen oder Gasen in die Luft."),
        ("N", "die Artenvielfalt", "ohne Plural", "Monokulturen bedrohen die Artenvielfalt.", "Vielfalt der Tier- und Pflanzenarten in einem Gebiet."),
        ("N", "der Raubbau", "ohne Plural", "Der Raubbau an den Wäldern zerstört ganze Lebensräume.", "Rücksichtslose Nutzung der Natur, ohne an die Zukunft zu denken."),
        ("N", "das Ökosystem", "die Ökosysteme", "Schon kleine Temperaturänderungen können ein Ökosystem aus dem Gleichgewicht bringen.", "Lebensraum mit allen Pflanzen und Tieren, die voneinander abhängen."),
        ("N", "die Erderwärmung", "ohne Plural", "Die Erderwärmung lässt die Gletscher in den Alpen schmelzen.", "Anstieg der Durchschnittstemperatur auf der Erde."),
        ("N", "die Klimabilanz", "die Klimabilanzen", "Die Firma will die Klimabilanz ihrer Produkte offenlegen.", "Rechnung, wie viele Treibhausgase etwas insgesamt verursacht."),
        ("N", "die Kreislaufwirtschaft", "ohne Plural", "In der Kreislaufwirtschaft werden Rohstoffe möglichst lange genutzt.", "Wirtschaftsform, in der man Produkte repariert, wiederverwendet und recycelt."),
        ("N", "die Versiegelung", "die Versiegelungen", "Die Versiegelung von Flächen erhöht die Gefahr von Überschwemmungen.", "Bedecken des Bodens mit Asphalt oder Beton, sodass kein Wasser versickern kann."),
        ("N", "die Dürre", "die Dürren", "Die lange Dürre hat einen großen Teil der Ernte vernichtet.", "Lange Zeit ohne Regen, in der der Boden austrocknet."),
        ("N", "der Verzicht", "meist ohne Plural", "Klimaschutz bedeutet nicht nur Verzicht, sondern auch neue Chancen.", "Das bewusste Aufgeben von etwas, das man haben könnte."),
        ("N", "die Energiewende", "ohne Plural", "Für die Energiewende braucht es deutlich mehr Stromleitungen.", "Umstellung von Kohle, Öl, Gas und Atomkraft auf erneuerbare Energien."),
        ("N", "die Ausbeutung", "ohne Plural", "Die Organisation kämpft gegen die Ausbeutung von Arbeitskräften in der Textilindustrie.", "Rücksichtsloses Ausnutzen von Menschen oder Natur."),
        ("V", "eindämmen", "dämmt ein · hat eingedämmt", "Strengere Regeln sollen den Plastikmüll im Meer eindämmen.", "Etwas Schädliches begrenzen, damit es sich nicht weiter ausbreitet."),
        ("V", "kompensieren", "kompensiert · hat kompensiert", "Manche Fluggesellschaften bieten an, die Emissionen eines Flugs zu kompensieren.", "Einen Nachteil oder Schaden durch etwas anderes ausgleichen."),
        ("V", "ausschöpfen", "schöpft aus · hat ausgeschöpft", "Das Potenzial der Windkraft ist längst nicht ausgeschöpft.", "Etwas vollständig nutzen."),
        ("V", "beeinträchtigen", "beeinträchtigt · hat beeinträchtigt", "Der Lärm der Autobahn beeinträchtigt die Lebensqualität der Anwohner.", "Etwas negativ beeinflussen oder schwächen."),
        ("V", "umrüsten (auf + Akk.)", "rüstet um · hat umgerüstet", "Die Stadt rüstet ihre Busse auf Elektroantrieb um.", "Technisch so umbauen, dass etwas anders funktioniert."),
        ("A", "klimaneutral", "ohne Steigerung", "Das Unternehmen will in zehn Jahren klimaneutral produzieren.", "So, dass insgesamt keine zusätzlichen Treibhausgase entstehen."),
        ("A", "verheerend", "Gegenteil: harmlos", "Die Überschwemmungen hatten verheerende Folgen für die Region.", "Sehr schlimm, mit großen Schäden."),
        ("A", "irreversibel", "Gegenteil: reversibel", "Manche Schäden an der Natur sind irreversibel.", "Nicht mehr rückgängig zu machen."),
    ], [
        (f"{N('Ressourcen')} {V('schonen')}", "Wer Geräte repariert, statt sie zu ersetzen, schont Ressourcen.", "Rohstoffe sparsam und vorsichtig nutzen."),
        (f"{N('Alarm')} {V('schlagen')}", "Forschende schlagen wegen des Insektensterbens Alarm.", "Öffentlich und dringend vor einer Gefahr warnen."),
        (f"auf dem {N('Spiel')} {V('stehen')}", "Für die Küstenregionen steht viel auf dem Spiel.", "In Gefahr sein, verloren zu gehen."),
        (f"in {N('Mitleidenschaft')} {V('ziehen')}", "Das Hochwasser hat auch die Felder in Mitleidenschaft gezogen.", "Ebenfalls schädigen oder negativ betreffen."),
        (f"{N('Anreize')} {V('schaffen')}", "Die Regierung will Anreize schaffen, damit mehr Menschen Bahn fahren.", "Vorteile bieten, damit Menschen etwas freiwillig tun."),
    ]),
    ("Medien und Öffentlichkeit", [
        ("N", "die Berichterstattung", "ohne Plural", "Die Berichterstattung über den Prozess war erstaunlich sachlich.", "Das Berichten der Medien über ein Ereignis."),
        ("N", "die Desinformation", "die Desinformationen", "Gezielte Desinformation soll das Vertrauen in Wahlen untergraben.", "Absichtlich verbreitete falsche Informationen."),
        ("N", "die Filterblase", "die Filterblasen", "In der eigenen Filterblase begegnet man kaum anderen Meinungen.", "Lage im Internet, in der man vor allem Inhalte sieht, die zur eigenen Meinung passen."),
        ("N", "die Glaubwürdigkeit", "ohne Plural", "Durch den gefälschten Artikel hat die Zeitung viel Glaubwürdigkeit verloren.", "Eigenschaft, dass man jemandem oder etwas glauben kann."),
        ("N", "die Einschaltquote", "die Einschaltquoten", "Trotz hoher Einschaltquoten wurde die Serie abgesetzt.", "Anteil der Zuschauer, die eine Sendung sehen."),
        ("N", "der Leitartikel", "die Leitartikel", "Im Leitartikel kritisiert die Chefredakteurin die Regierung scharf.", "Wichtigster Meinungsartikel einer Zeitung."),
        ("N", "die Pressefreiheit", "ohne Plural", "Die Pressefreiheit ist im Grundgesetz garantiert.", "Recht der Medien, ohne Kontrolle durch den Staat zu berichten."),
        ("N", "die Zensur", "meist ohne Plural", "In autoritären Staaten unterliegen Zeitungen einer strengen Zensur.", "Staatliche Kontrolle und Verbot von Inhalten in Medien."),
        ("N", "der Algorithmus", "die Algorithmen", "Der Algorithmus entscheidet, welche Beiträge oben im Feed erscheinen.", "Feste Rechenregel, nach der ein Programm arbeitet."),
        ("N", "die Deutungshoheit", "ohne Plural", "Im Streit um die Reform kämpfen beide Seiten um die Deutungshoheit.", "Macht, zu bestimmen, wie ein Thema in der Öffentlichkeit verstanden wird."),
        ("N", "die Polemik", "die Polemiken", "Statt Argumenten lieferte der Kommentar vor allem Polemik.", "Scharfe, oft unsachliche Kritik."),
        ("N", "die Enthüllung", "die Enthüllungen", "Nach den Enthüllungen der Journalisten trat der Minister zurück.", "Veröffentlichung von etwas, das geheim gehalten wurde."),
        ("V", "recherchieren", "recherchiert · hat recherchiert", "Das Team hat monatelang zu den Geldflüssen recherchiert.", "Gründlich nach Informationen suchen und sie prüfen."),
        ("V", "manipulieren", "manipuliert · hat manipuliert", "Mit KI lassen sich Fotos und Videos täuschend echt manipulieren.", "Etwas heimlich verändern oder Menschen gezielt beeinflussen."),
        ("V", "suggerieren", "suggeriert · hat suggeriert", "Die Überschrift suggeriert einen Skandal, den es gar nicht gibt.", "Indirekt einen bestimmten Eindruck erwecken."),
        ("V", "aufgreifen", "greift auf · hat aufgegriffen", "Mehrere Zeitungen griffen das Thema am nächsten Tag auf.", "Ein Thema übernehmen und weiter behandeln."),
        ("V", "relativieren", "relativiert · hat relativiert", "Der Sprecher versuchte, die umstrittene Aussage zu relativieren.", "Etwas als weniger wichtig oder weniger schlimm darstellen."),
        ("A", "tendenziös", "Gegenteil: ausgewogen", "Zuschauer warfen dem Sender eine tendenziöse Berichterstattung vor.", "Einseitig, eine bestimmte Meinung bevorzugend."),
        ("A", "reißerisch", "Gegenteil: sachlich", "Reißerische Überschriften sollen vor allem Klicks bringen.", "Übertrieben und auf Sensation aus."),
        ("A", "unverblümt", "Gegenteil: beschönigend", "Im Interview kritisierte er die Pläne unverblümt.", "Offen und direkt, ohne etwas zu beschönigen."),
    ], [
        (f"{N('Schlagzeilen')} {V('machen')}", "Der Skandal machte wochenlang Schlagzeilen.", "So wichtig sein, dass die Medien groß darüber berichten."),
        (f"an die {N('Öffentlichkeit')} {V('gelangen')}", "Das interne Papier gelangte über eine Mitarbeiterin an die Öffentlichkeit.", "Öffentlich bekannt werden."),
        (f"ins {N('Kreuzfeuer')} {V('geraten')}", "Nach dem Interview geriet die Moderatorin ins Kreuzfeuer der Kritik.", "Von vielen Seiten heftig kritisiert werden."),
        (f"eine {N('Gegendarstellung')} {V('verlangen')}", "Der Politiker verlangte von der Zeitung eine Gegendarstellung.", "Fordern, dass ein Medium die eigene Sicht zu einem Bericht veröffentlicht."),
        (f"{N('Quellen')} {V('offenlegen')}", "Die Autorin hat alle Quellen offengelegt.", "Zeigen, woher die Informationen stammen."),
    ]),
    ("Recht und Verwaltung", [
        ("N", "die Verordnung", "die Verordnungen", "Eine neue Verordnung regelt den Einsatz von Drohnen.", "Rechtsvorschrift, die eine Regierung oder Behörde erlässt."),
        ("N", "die Rechtsgrundlage", "die Rechtsgrundlagen", "Für die Speicherung der Daten fehlt eine Rechtsgrundlage.", "Gesetz oder Vorschrift, auf die sich eine Entscheidung oder Handlung stützt."),
        ("N", "der Ermessensspielraum", "die Ermessensspielräume", "Die Behörde hat in diesem Fall kaum Ermessensspielraum.", "Freiheit einer Behörde, innerhalb des Gesetzes selbst zu entscheiden."),
        ("N", "das Gutachten", "die Gutachten", "Ein unabhängiges Gutachten soll die Ursache des Schadens klären.", "Schriftliche Beurteilung durch eine fachkundige Person."),
        ("N", "die Klage", "die Klagen", "Die Klage der Anwohner wurde vom Gericht abgewiesen.", "Antrag an ein Gericht, über einen Streit zu entscheiden."),
        ("N", "der Vergleich", "die Vergleiche", "Die Parteien einigten sich vor Gericht auf einen Vergleich.", "(Vor Gericht) Einigung, bei der beide Seiten etwas nachgeben."),
        ("N", "die Haftung", "meist ohne Plural", "Der Vermieter lehnt jede Haftung für den Wasserschaden ab.", "Pflicht, für einen Schaden aufzukommen."),
        ("N", "der Rechtsanspruch", "die Rechtsansprüche", "Eltern haben einen Rechtsanspruch auf einen Kitaplatz für ihr Kind ab dem ersten Geburtstag.", "Recht, das man notfalls vor Gericht durchsetzen kann."),
        ("N", "die Auflage", "die Auflagen", "Die Genehmigung wurde nur unter strengen Auflagen erteilt.", "Bedingung, die eine Behörde mit einer Erlaubnis verbindet."),
        ("N", "die Verjährung", "die Verjährungen", "Nach Eintritt der Verjährung lässt sich die Forderung nicht mehr durchsetzen.", "Ablauf einer Frist, nach dem man einen Anspruch nicht mehr durchsetzen kann."),
        ("N", "die Instanz", "die Instanzen", "Das Urteil wurde in zweiter Instanz bestätigt.", "Stufe in einem Gerichtsverfahren."),
        ("N", "die Rechtsprechung", "ohne Plural", "Die Rechtsprechung hat sich in dieser Frage mehrfach geändert.", "Gesamtheit der Urteile der Gerichte."),
        ("V", "erlassen", "erlässt · hat erlassen", "Die Stadt hat eine neue Satzung erlassen.", "Ein Gesetz, eine Verordnung oder eine Regel offiziell in Kraft setzen."),
        ("V", "anfechten", "ficht an · hat angefochten", "Der Unternehmer will das Urteil anfechten.", "Eine Entscheidung rechtlich nicht akzeptieren und überprüfen lassen."),
        ("V", "bewilligen", "bewilligt · hat bewilligt", "Die Krankenkasse hat die Reha nach langem Warten bewilligt.", "Einen Antrag genehmigen, besonders bei Geld oder Leistungen."),
        ("V", "haften (für + Akk.)", "haftet · hat gehaftet", "Wer haftet für den Schaden am Mietwagen?", "Für einen Schaden verantwortlich sein und dafür bezahlen müssen."),
        ("V", "vorladen", "lädt vor · hat vorgeladen", "Der Zeuge wurde für Dienstag vor Gericht vorgeladen.", "Jemanden offiziell auffordern, zu einem Gericht oder einer Behörde zu kommen."),
        ("A", "rechtskräftig", "ohne Steigerung", "Das Urteil ist inzwischen rechtskräftig.", "Endgültig wirksam, weil man nicht mehr dagegen vorgehen kann."),
        ("A", "unzulässig", "Gegenteil: zulässig", "Das Gericht erklärte die Klage für unzulässig.", "Nach den Regeln nicht erlaubt."),
        ("A", "rechtswidrig", "Gegenteil: rechtmäßig", "Das Gericht stufte die Überwachung als rechtswidrig ein.", "Gegen das Recht oder ein Gesetz verstoßend."),
    ], [
        (f"{N('Einspruch')} {V('erheben')} (gegen + Akk.)", "Gegen einen Bußgeldbescheid kann man innerhalb von zwei Wochen Einspruch erheben.", "Offiziell erklären, dass man mit einer Entscheidung nicht einverstanden ist."),
        (f"ein {N('Urteil')} {V('fällen')}", "Das Gericht wird sein Urteil voraussichtlich im März fällen.", "Als Gericht eine Entscheidung treffen."),
        (f"gegen eine {N('Vorschrift')} {V('verstoßen')}", "Die Firma hat gegen mehrere Vorschriften zum Datenschutz verstoßen.", "Eine Regel oder ein Gesetz nicht einhalten."),
        (f"{N('Rechtsmittel')} {V('einlegen')}", "Die Verteidigung kündigte an, Rechtsmittel einzulegen.", "Ein Urteil von einem höheren Gericht überprüfen lassen."),
        (f"einen {N('Anspruch')} {V('geltend machen')}", "Wer seinen Anspruch nicht rechtzeitig geltend macht, geht leer aus.", "Ein Recht offiziell einfordern."),
    ]),
    ("Nomen-Verb-Verbindungen", [], [
        (f"in {N('Betracht')} {V('ziehen')}", "Für die Stelle ziehen wir auch Bewerber ohne Studium in Betracht.", "Etwas als Möglichkeit berücksichtigen."),
        (f"in {N('Erwägung')} {V('ziehen')}", "Die Firma zieht in Erwägung, ihren Sitz nach Leipzig zu verlegen.", "Über eine Möglichkeit ernsthaft nachdenken."),
        (f"zur {N('Sprache')} {V('bringen')}", "In der Sitzung brachte sie das Problem mit den Überstunden zur Sprache.", "Ein Thema ansprechen, damit darüber geredet wird."),
        (f"zum {N('Ausdruck')} {V('bringen')}", "Mit dem Brief brachten die Eltern ihre Sorge zum Ausdruck.", "Etwas deutlich zeigen oder sagen."),
        (f"{N('Anwendung')} {V('finden')}", "Das neue Verfahren findet bereits in vielen Kliniken Anwendung.", "Angewendet werden."),
        (f"zur {N('Debatte')} {V('stehen')}", "Eine Schließung des Standorts steht derzeit nicht zur Debatte.", "Diskutiert werden; als Möglichkeit offen sein."),
        (f"in {N('Anspruch')} {V('nehmen')}", "Immer mehr Väter nehmen Elternzeit in Anspruch.", "Ein Angebot oder ein Recht nutzen; auch: Zeit oder Kraft brauchen."),
        (f"{N('Bezug')} {V('nehmen')} (auf + Akk.)", "Ich nehme Bezug auf Ihr Schreiben vom letzten Freitag.", "Sich auf etwas beziehen."),
        (f"{N('Stellung')} {V('nehmen')} (zu + Dat.)", "Die Ministerin wollte zu den Vorwürfen nicht Stellung nehmen.", "Die eigene Meinung zu etwas offiziell sagen."),
        (f"zur {N('Kenntnis')} {V('nehmen')}", "Wir haben Ihre Beschwerde zur Kenntnis genommen.", "Etwas erfahren und registrieren, oft ohne darauf zu reagieren."),
        (f"in {N('Gang')} {V('setzen')}", "Der Bericht hat eine breite Diskussion in Gang gesetzt.", "Etwas beginnen lassen."),
        (f"zum {N('Abschluss')} {V('bringen')}", "Wir wollen die Verhandlungen bis Ende des Monats zum Abschluss bringen.", "Etwas beenden."),
        (f"{N('Anklang')} {V('finden')} (bei + Dat.)", "Die Idee fand bei den Kunden großen Anklang.", "Positiv aufgenommen werden."),
        (f"unter {N('Beweis')} {V('stellen')}", "Im Praktikum konnte sie ihr Organisationstalent unter Beweis stellen.", "Zeigen, dass man etwas kann."),
        (f"in {N('Frage')} {V('kommen')}", "Für die Stelle kommen nur zwei Bewerberinnen in Frage.", "Möglich oder geeignet sein. Auch so geschrieben: infrage kommen."),
        (f"{N('Vorkehrungen')} {V('treffen')}", "Die Stadt hat Vorkehrungen gegen Hochwasser getroffen.", "Im Voraus etwas tun, um eine Gefahr oder einen Schaden zu verhindern."),
        (f"zur {N('Geltung')} {V('kommen')}", "Vor der weißen Wand kommt das Bild besser zur Geltung.", "Gut wirken; gut sichtbar werden."),
        (f"{N('Gebrauch')} {V('machen')} (von + Dat.)", "Nur wenige Beschäftigte machen von dem Angebot Gebrauch.", "Etwas nutzen."),
        (f"außer {N('Acht')} {V('lassen')}", "Bei der Planung hat man die Kosten für die Wartung außer Acht gelassen.", "Nicht beachten."),
        (f"in {N('Kauf')} {V('nehmen')}", "Für die bessere Stelle nimmt er einen längeren Arbeitsweg in Kauf.", "Einen Nachteil akzeptieren, um etwas anderes zu erreichen."),
        (f"zum {N('Erliegen')} {V('kommen')}", "Wegen des Streiks kam der Bahnverkehr fast völlig zum Erliegen.", "Aufhören; stillstehen."),
        (f"{N('Folge')} {V('leisten')} (+ Dat.)", "Die Demonstranten leisteten der Aufforderung der Polizei Folge.", "Einer Anweisung gehorchen."),
        (f"{N('Abhilfe')} {V('schaffen')}", "Ein zusätzlicher Bus soll in den Stoßzeiten Abhilfe schaffen.", "Ein Problem beseitigen."),
        (f"{N('Rechnung')} {V('tragen')} (+ Dat.)", "Das neue Gesetz trägt der veränderten Lebenswirklichkeit von Familien Rechnung.", "Etwas angemessen berücksichtigen."),
        (f"in {N('Aussicht')} {V('stellen')}", "Der Chef hat mir eine Beförderung in Aussicht gestellt.", "Etwas für die Zukunft versprechen oder ankündigen."),
    ]),
    ("Gehobene Konnektoren", [
        ("K", "infolgedessen", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Die Lieferung kam zu spät, infolgedessen stand die Produktion still.", "Als Folge davon."),
        ("K", "andernfalls", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Bitte zahlen Sie bis Freitag, andernfalls müssen wir Mahngebühren berechnen.", "Wenn nicht; sonst."),
        ("K", "demnach", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Der Zeuge war zur Tatzeit im Ausland, demnach kann er nicht der Täter sein.", "Nach dem, was bekannt ist; also."),
        ("K", "nichtsdestotrotz", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Das Projekt war teuer. Nichtsdestotrotz hat es sich gelohnt.", "Trotzdem. Umgangssprachlich; in formellen Texten besser: dennoch, gleichwohl, nichtsdestoweniger."),
        ("K", "gleichwohl", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Die Kritik ist berechtigt, gleichwohl sollte man die Erfolge nicht vergessen.", "Trotzdem, dennoch (gehoben)."),
        ("K", "hingegen", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Mein Bruder liebt Großstädte, ich hingegen lebe lieber auf dem Land.", "Im Gegensatz dazu."),
        ("K", "wohingegen", "Nebensatz: Verb am Ende", "Im Norden regnete es tagelang, wohingegen der Süden unter Trockenheit litt.", "Während (als Gegensatz); im Gegensatz dazu, dass …"),
        ("K", "zumal", "Nebensatz: Verb am Ende", "Ich nehme das Angebot nicht an, zumal das Gehalt kaum höher ist.", "Besonders weil; vor allem da."),
        ("K", "sofern", "Nebensatz: Verb am Ende", "Sofern nichts dazwischenkommt, beginnen die Bauarbeiten im Mai.", "Unter der Bedingung, dass; wenn."),
        ("K", "wenngleich", "Nebensatz: Verb am Ende", "Der Vortrag war informativ, wenngleich er etwas zu lang war.", "Obwohl (gehoben)."),
        ("K", "insofern … als", "insofern im Hauptsatz, als leitet den Nebensatz ein (Verb am Ende)", "Die Lösung ist insofern gut, als sie kaum Kosten verursacht.", "In dem Punkt, dass; in dem Maß, wie."),
        ("K", "es sei denn", "danach ein Hauptsatz (oder ein Satz mit „dass“)", "Wir fahren morgen los, es sei denn, es schneit.", "Außer wenn."),
        ("K", "geschweige denn", "nach einem verneinten Satz", "Ich habe kaum Zeit zum Essen, geschweige denn für ein Hobby.", "Und noch viel weniger."),
        ("K", "vorausgesetzt, dass", "Nebensatz: Verb am Ende; ohne „dass“: Verb an Position 2", "Wir schaffen es, vorausgesetzt, dass alle mithelfen.", "Unter der Bedingung, dass."),
        ("K", "ungeachtet dessen", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Die Risiken sind bekannt. Ungeachtet dessen hält die Regierung an dem Plan fest.", "Ohne darauf Rücksicht zu nehmen; trotzdem."),
        ("K", "überdies", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Die Wohnung ist hell und überdies erstaunlich günstig.", "Außerdem, zusätzlich (gehoben)."),
        ("K", "mithin", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Alle Bedingungen sind erfüllt, mithin ist der Vertrag gültig.", "Folglich, also (sehr gehoben, meist schriftlich)."),
        ("K", "inwiefern", "Nebensatz: Verb am Ende", "Es ist noch unklar, inwiefern die Reform den Menschen tatsächlich hilft.", "In welcher Hinsicht; in welchem Maß."),
        ("K", "soweit", "Nebensatz: Verb am Ende", "Soweit ich weiß, ist die Stelle noch nicht besetzt.", "Nach dem, was; in dem Maß, wie."),
        ("K", "umso mehr, als", "Nebensatz mit „als“: Verb am Ende", "Der Erfolg freut uns umso mehr, als niemand damit gerechnet hatte.", "Besonders, weil."),
        ("K", "kaum dass", "Nebensatz: Verb am Ende", "Kaum dass sie zu Hause war, klingelte das Telefon.", "Sofort nachdem; gerade erst, als."),
        ("K", "abgesehen davon", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Das Hotel war laut. Abgesehen davon war der Urlaub wunderbar.", "Wenn man das nicht mitrechnet; außerdem."),
        ("K", "im Gegenzug", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Ich helfe dir beim Umzug, im Gegenzug kochst du für uns.", "Als Ausgleich dafür."),
        ("K", "je nachdem, ob", "Nebensatz: Verb am Ende; auch „je nachdem, wie / wann …“", "Je nachdem, ob es regnet, findet das Fest drinnen oder draußen statt.", "Abhängig davon, ob."),
        ("K", "derweil", "Hauptsatz: Position 1 (dann Verb) oder Mittelfeld", "Die Eltern packten die Koffer, die Kinder spielten derweil im Garten.", "Inzwischen; währenddessen."),
    ], []),
]

# Redemittel aus dem Lesebuch C1 „Was niemand abholt“ (lesebuch/fb-c1.json) – nur online (Thema 9 auf /c1-woerter/), nicht im PDF:
# (Redemittel, Absicht = Vorderseite der Karte, Beispiel, Erklärung, Kapitel)
REDEMITTEL = [
    ("Man darf vor allem nicht so tun, als wäre …", "vor zu einfachen Antworten warnen", "Man darf vor allem nicht so tun, als wäre das Problem mit einer E-Mail gelöst.", "Das sagt man, wenn andere ein schwieriges Thema zu leicht nehmen. Direkt nach „als“ steht das Verb im Konjunktiv II.", 1),
    ("… schaffe ich es beim besten Willen nicht.", "bestimmt, aber höflich absagen", "Bis Freitag schaffe ich es beim besten Willen nicht, aber am Montag haben Sie den Bericht.", "Das sagt man, wenn etwas wirklich nicht möglich ist, auch wenn man es gern tun würde.", 1),
    ("Davon bin ich ausgegangen.", "etwas Erwartetes bestätigen", "„Die Getränke bringen wir natürlich mit.“ – „Davon bin ich ausgegangen.“", "Das sagt man, wenn man etwas schon vorher angenommen hat. Je nach Ton klingt es sachlich oder etwas kühl.", 1),
    ("Mit Verlaub, …", "sehr förmlich widersprechen", "Mit Verlaub, Frau Seidel, diese Rechnung geht nicht auf.", "Damit leitet man einen Widerspruch ein. Es klingt höflich und etwas altmodisch, manchmal auch ironisch.", 2),
    ("Das allein beweist wenig.", "einen voreiligen Schluss bremsen", "Er war gestern nicht im Büro, aber das allein beweist wenig. Vielleicht hatte er einen Termin.", "Das sagt man, wenn ein einzelner Hinweis noch nicht reicht, um sicher zu sein.", 2),
    ("Zu meiner Verteidigung: …", "sich augenzwinkernd rechtfertigen", "Ja, der Kuchen ist verbrannt. Zu meiner Verteidigung: Das Telefon hat dreimal geklingelt.", "Damit erklärt man einen kleinen Fehler. Oft klingt es humorvoll und nicht ganz ernst.", 3),
    ("Unter einer Bedingung: …", "zustimmen, aber etwas verlangen", "Du kannst mein Fahrrad haben. Unter einer Bedingung: Du bringst es heute Abend zurück.", "Das sagt man, wenn man Ja sagt, dafür aber etwas Bestimmtes verlangt.", 3),
    ("Damit es kein Missverständnis gibt: …", "etwas vorab klarstellen", "Damit es kein Missverständnis gibt: Ich finde Ihre Idee gut, nur der Zeitplan macht mir Sorgen.", "Das sagt man vor einer heiklen Aussage, damit niemand sie falsch versteht.", 4),
    ("Das können wir Ihnen nicht abnehmen.", "auf Eigenverantwortung hinweisen", "Wir beraten Sie gern, aber entscheiden müssen Sie selbst. Das können wir Ihnen nicht abnehmen.", "Das sagt man, wenn jemand etwas selbst tun oder entscheiden muss. „Jemandem etwas abnehmen“ heißt hier: es für ihn erledigen.", 4),
    ("Das wäre mir recht.", "einen Vorschlag höflich annehmen", "„Sollen wir das Gespräch auf den Nachmittag verschieben?“ – „Ja, das wäre mir recht.“", "Das sagt man, wenn man mit einem Vorschlag einverstanden ist. Es klingt höflich und zurückhaltend.", 4),
    ("Dürfen wir wissen, …?", "höflich nach Persönlichem fragen", "Dürfen wir wissen, warum Sie sich für diesen Beruf entschieden haben?", "Damit fragt man vorsichtig nach etwas Persönlichem. Im Nebensatz steht das Verb am Ende.", 5),
    ("Alle Achtung!", "Anerkennung ausdrücken", "Sie haben die Prüfung neben der Arbeit geschafft? Alle Achtung!", "Das sagt man, wenn eine Leistung einen wirklich beeindruckt.", 5),
    ("nichts von … halten, aber viel von …", "Vorlieben gegenüberstellen", "Unsere Chefin hält nichts von langen Sitzungen, aber viel von klaren Absprachen.", "Damit sagt man, was jemand nicht gut findet und was er dagegen schätzt. Nach „von“ steht der Dativ.", 5),
    ("Ich danke für den Hinweis.", "förmlich auf eine Korrektur reagieren", "Ich danke für den Hinweis. Wir korrigieren die Adresse noch heute.", "Das sagt oder schreibt man, wenn jemand auf etwas aufmerksam macht, zum Beispiel auf einen Fehler. Es klingt förmlich, manchmal auch etwas kühl.", 6),
    ("Ich hätte es sofort … müssen.", "ein Versäumnis eingestehen", "Der Termin war falsch eingetragen. Ich hätte es sofort melden müssen.", "Das sagt man, wenn man etwas zu spät oder gar nicht getan hat und es bedauert. In die Lücke kommt ein Infinitiv.", 6),
    ("Mir ging es nie um …", "das eigene Motiv klarstellen", "Mir ging es nie um Geld. Ich wollte, dass meine Arbeit ernst genommen wird.", "Das sagt man, wenn andere einen falschen Grund vermuten. Nach „um“ steht der Akkusativ.", 6),
    ("Möchten Sie uns sagen, …?", "ohne Druck zum Erzählen einladen", "Möchten Sie uns sagen, was Ihnen an der neuen Stelle wichtig ist?", "Damit lädt man jemanden zum Sprechen ein. Die Person darf auch Nein sagen. Im Nebensatz steht das Verb am Ende.", 7),
    ("…, als gehörte sich das so", "scheinbar Selbstverständliches beschreiben", "Der neue Kollege räumte nach der Feier die ganze Küche auf, als gehörte sich das so.", "Das sagt man, wenn jemand etwas ganz selbstverständlich tut, obwohl es andere vielleicht überrascht. „Es gehört sich“ heißt: Es ist gutes Benehmen.", 7),
    ("Fairerweise muss man sagen, dass …", "der Gegenseite etwas zugestehen", "Fairerweise muss man sagen, dass die Firma schnell auf unsere Beschwerde reagiert hat.", "Das sagt man, wenn man etwas kritisch sieht, aber auch einen guten Punkt nennen will.", 8),
    ("Können wir uns darauf einigen, dass …?", "einen Kompromiss vorschlagen", "Können wir uns darauf einigen, dass wir uns mit dem Küchendienst jede Woche abwechseln?", "Damit sucht man in einer Diskussion einen Punkt, den alle akzeptieren können.", 8),
    ("mit bestem Gewissen", "ehrliche Überzeugung ausdrücken", "Diese Werkstatt kann ich Ihnen mit bestem Gewissen empfehlen.", "Das sagt man, wenn man sicher ist, richtig und ehrlich zu handeln. Noch häufiger hört man „mit gutem Gewissen“.", 8),
    ("Du hast vollkommen recht.", "ohne Einschränkung zustimmen", "Du hast vollkommen recht. Wir hätten zuerst die Nachbarn fragen sollen.", "Das sagt man, wenn man genau derselben Meinung ist oder einen Einwand ganz annimmt.", 9),
    ("Offenbar wollte damals jemand …", "vorsichtig vermuten, was früher geschah", "Offenbar wollte damals jemand die Wand streichen und hat nach der Hälfte aufgehört.", "Damit beschreibt man, was wahrscheinlich passiert ist. „Offenbar“ zeigt: Man sieht Spuren davon, war aber nicht dabei.", 9),
    ("Bevor ich …, muss ich Ihnen etwas sagen.", "eine wichtige Nachricht ankündigen", "Bevor ich mit der Tagesordnung beginne, muss ich Ihnen etwas sagen: Herr Lindner verlässt unser Team.", "Damit bereitet man andere auf eine wichtige oder unangenehme Nachricht vor.", 10),
    ("schwarz auf weiß", "auf einen eindeutigen Beleg verweisen", "Hier steht es schwarz auf weiß: Die Lieferung ist am Dienstag angekommen.", "Das sagt man, wenn etwas geschrieben oder gedruckt ist und man es deshalb klar beweisen kann.", 10),
]

# 24 schwierige Wörter für die gedruckten Karteikarten: (Thema-Index, Wort genau wie in der Liste)
KARTEN = [
    (0, "die Fluktuation"), (0, "priorisieren"), (0, "unabdingbar"),
    (1, "die Stichprobe"), (1, "widerlegen"), (1, "fundiert"),
    (2, "die Teilhabe"), (2, "benachteiligen"), (2, "mündig"),
    (3, "der Raubbau"), (3, "eindämmen"), (3, "verheerend"),
    (4, "die Deutungshoheit"), (4, "suggerieren"), (4, "tendenziös"),
    (5, "der Ermessensspielraum"), (5, "anfechten"), (5, "rechtskräftig"),
    (7, "infolgedessen"), (7, "gleichwohl"), (7, "zumal"),
    (7, "sofern"), (7, "geschweige denn"), (7, "mithin"),
]

KURZ = ["Arbeit und Führung", "Wissenschaft", "Gesellschaft", "Umwelt", "Medien", "Recht und Verwaltung",
        "Nomen-Verb-Verbindungen", "Konnektoren"]

st["wl"] = ParagraphStyle("wl", parent=st["cell"], fontSize=9.5, leading=11.5)
st["wls"] = ParagraphStyle("wls", parent=st["cell"], fontSize=9, leading=11, textColor=MUTED)
st["wle"] = ParagraphStyle("wle", parent=st["cell"], fontSize=8.5, leading=10.5, textColor=MUTED)
st["kf"] = ParagraphStyle("kf", fontName="Atk-B", fontSize=12.5, leading=15, alignment=TA_CENTER)
st["kh"] = ParagraphStyle("kh", fontName="Atk", fontSize=8, leading=10, textColor=MUTED, alignment=TA_CENTER)
st["kb"] = ParagraphStyle("kb", fontName="Atk", fontSize=8, leading=9.6, alignment=TA_CENTER)
st["kbs"] = ParagraphStyle("kbs", fontName="Atk", fontSize=7.5, leading=9, textColor=MUTED, alignment=TA_CENTER)

TS = [
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LINEBELOW", (0, 0), (-1, -1), 0.4, LINE),
    ("TOPPADDING", (0, 0), (-1, -1), 1.8), ("BOTTOMPADDING", (0, 0), (-1, -1), 1.8),
    ("LEFTPADDING", (0, 0), (-1, -1), 3), ("RIGHTPADDING", (0, 0), (-1, -1), 3),
    ("BACKGROUND", (0, 0), (-1, 0), SOFT),
]


def wort(kind, w):
    """Wort fett, Artikel farbig (der blau · die rot · das grün)."""
    if kind == "N":
        parts = []
        for chunk in w.split(" / "):
            art, rest = chunk.split(" ", 1)
            sp = '&nbsp;' if len(rest) < 18 else ' '  # sehr lange Wörter dürfen nach dem Artikel umbrechen
            parts.append(f'<font color="{ART[art]}">{art}</font>{sp}{rest}')
        return "<b>" + " / ".join(parts) + "</b>"
    return f"<b>{w}</b>"


def beispiel(ex, erkl):
    """Beispielsatz, darunter die kurze deutsche Erklärung (grau)."""
    return [R(ex, "wl"), R(erkl, "wle")]


def wortliste(eintraege, formen_kopf):
    rows = [[R("", "wl"), R("<b>Wort</b>", "wl"), R(f"<b>{formen_kopf}</b>", "wl"),
             R("<b>Beispielsatz · Bedeutung</b>", "wl")]]
    for kind, w, f, ex, erkl in eintraege:
        rows.append([R(sym("☐"), "wl"), R(wort(kind, w), "wl"), R(f, "wls"), beispiel(ex, erkl)])
    t = Table(rows, colWidths=[6 * mm, 42 * mm, 38 * mm, 88 * mm], repeatRows=1)
    t.setStyle(TableStyle(TS))
    return t


def verbindungen(nvv, mit_haken):
    if mit_haken:
        rows = [[R("", "wl"), R("<b>Verbindung</b>", "wl"), R("<b>Beispielsatz · Bedeutung</b>", "wl")]]
        rows += [[R(sym("☐"), "wl"), R(v, "wl"), beispiel(ex, erkl)] for v, ex, erkl in nvv]
        t = Table(rows, colWidths=[6 * mm, 62 * mm, 106 * mm], repeatRows=1)
        # etwas enger, damit alle 25 Verbindungen auf eine Seite passen
        t.setStyle(TableStyle(TS + [("TOPPADDING", (0, 0), (-1, -1), 1.2), ("BOTTOMPADDING", (0, 0), (-1, -1), 1.2)]))
        return t
    t = Table([[R(v, "wl"), beispiel(ex, erkl)] for v, ex, erkl in nvv], colWidths=[62 * mm, 92 * mm])
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LINEBELOW", (0, 0), (-1, -2), 0.4, LINE),
        ("TOPPADDING", (0, 0), (-1, -1), 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ]))
    return t


def themenblock(nr, name, eintraege, nvv):
    if not eintraege:  # Thema nur aus festen Verbindungen
        return [R(f"{nr} · {name}", "h2"),
                R(f"{len(nvv)} feste Verbindungen · Nomen blau, Verb rot · Hake ab, was du sicher kannst.", "small"),
                verbindungen(nvv, True)]
    if eintraege[0][0] == "K":
        return [R(f"{nr} · {name}", "h2"),
                R(f"{len(eintraege)} Konnektoren mit Satzstellung · Hake ab, was du sicher kannst.", "small"),
                wortliste(eintraege, "Satzstellung")]
    head = [R(f"{nr} · {name}", "h2"),
            R(f"{len(eintraege)} Wörter + {len(nvv)} feste Verbindungen · Hake ab, was du sicher kannst.", "small")]
    nvbox = box([R("Feste Nomen-Verb-Verbindungen", "h3"), verbindungen(nvv, False)], NOTE, GELB)
    return head + [wortliste(eintraege, "Plural / Formen"), Spacer(1, 6), KeepTogether(nvbox)]


s = [
    R("C1 · Wortschatz · Wortliste zum Lernen", "kick"),
    R(TITLE, "h1"),
    R("200 Wörter und Wendungen für telc Deutsch C1, Goethe-Zertifikat C1 und das Studium: sechs Themen "
      "mit Artikel, Plural, Verbformen, Beispielsatz und kurzer Erklärung auf Deutsch, dazu Nomen-Verb-Verbindungen "
      "und gehobene Konnektoren. "
      "Am Ende: 24 Karteikarten zum Ausschneiden.", "lead"),
    box(R(
        f"<b>So lernst du:</b> Nomen immer <b>mit Artikel und Plural</b> "
        f'(<font color="{ART["der"]}"><b>der</b></font> blau · <font color="{ART["die"]}"><b>die</b></font> rot · '
        f'<font color="{ART["das"]}"><b>das</b></font> grün). Bei Verben auf <b>Präposition und Perfekt</b> achten, '
        f"bei Konnektoren auf die <b>Satzstellung</b>. Decke die Beispielsätze ab, bilde eigene Sätze und hake "
        f"{sym('☐')} ab, was sitzt.",
        "cell"),
        NOTE, GELB),
]
for i, (name, eintraege, nvv) in enumerate(THEMEN, 1):
    if i > 1:
        s.append(PageBreak())
    s += themenblock(i, name, eintraege, nvv)

# ---------- Karteikarten ----------
lookup = {(ti, e[1]): e for ti, (_, es, _) in enumerate(THEMEN) for e in es}


def front(ti, w):
    kind, word, forms, ex, erkl = lookup[(ti, w)]
    if kind == "N":
        lemma, frage = word.split(" ", 1)[1], "Artikel? Plural? Bedeutung?"
    elif kind == "V":
        lemma, frage = word.split(" (")[0], "Bedeutung? Perfekt?"
    elif kind == "K":
        lemma, frage = word, "Bedeutung? Satzstellung?"
    else:
        # nach dem Gegenteil nur fragen, wenn die Rückseite eins nennt
        lemma = word.split(" (")[0]
        frage = "Bedeutung? Gegenteil?" if forms.startswith("Gegenteil") else "Bedeutung?"
    return [R(KURZ[ti], "kh"), Spacer(1, 3), R(lemma, "kf"), Spacer(1, 3), R(frage, "kh")]


def back(ti, w):
    kind, word, forms, ex, erkl = lookup[(ti, w)]
    return [R(wort(kind, word) + f" · {forms}", "kb"), R(erkl, "kbs"), Spacer(1, 1.5), R(f"<i>{ex}</i>", "kb")]


CW, CH = 58 * mm, 28 * mm


def kartenseite(cells_fn, mirror):
    data = []
    for r in range(8):
        row = [cells_fn(*KARTEN[r * 3 + c]) for c in range(3)]
        data.append(row[::-1] if mirror else row)
    t = Table(data, colWidths=[CW] * 3, rowHeights=[CH] * 8)
    t.setStyle(TableStyle([
        ("GRID", (0, 0), (-1, -1), 0.6, MUTED, None, (3, 3)),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4), ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
    ]))
    return t


def kartenkopf(titel, hinweis):
    """Gleich hoher Kopf auf Vorder- und Rückseite, damit die Karten beim Duplexdruck deckungsgleich liegen."""
    t = Table([[[R(titel, "h3"), R(hinweis, "small")]]], colWidths=[174 * mm], rowHeights=[17 * mm])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    return t


def karten_passen():
    """Jede Kartenseite muss in 58 × 28 mm passen (sonst würde der Text über den Schnittrand laufen)."""
    zu_gross = []
    for ti, w in KARTEN:
        for fn in (front, back):
            h = sum(f.wrap(CW - 8, CH)[1] for f in fn(ti, w)) + 4
            if h > CH:
                zu_gross.append(f"{w} ({fn.__name__}: {h / mm:.1f} mm)")
    if zu_gross:
        raise SystemExit("Karte zu voll: " + ", ".join(zu_gross))


s += [
    PageBreak(),
    kartenkopf(f"Karteikarten zum Ausschneiden · Vorderseite {sym('✂')}",
               "Doppelseitig drucken (an der langen Kante spiegeln) – dann liegt die Rückseite genau hinter der Vorderseite. "
               "Oder einseitig drucken und die Karten zusammenkleben."),
    kartenseite(front, False),
    PageBreak(),
    kartenkopf(f"Karteikarten zum Ausschneiden · Rückseite {sym('✂')}",
               "Die Spalten sind gespiegelt, damit sie beim doppelseitigen Druck passen."),
    kartenseite(back, True),
]

if __name__ == "__main__":
    karten_passen()
    build(SLUG, TITLE, LEVEL, s)
