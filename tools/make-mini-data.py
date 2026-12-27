"""Builds mini-data.js: data for the sentence puzzle (#ueben/puzzle) and the song gaps of "3 Fragen für heute" (start page).

Sources (all own texts of the site):
  - lieder-data.js        song lines that are complete sentences + the gap tasks of every song
  - hoeren-data.js        sentences of the listening texts (DTZ / DTB)
  - kurstagebuch/daten/   example sentences of the course diary (A1)
Every sentence is cut into 3-4 blocks; a block never ends with an article, preposition or conjunction
("in | Essen" is never split). Sentences with abbreviations, numbers, quotes or duplicate blocks are skipped.

Many sentences allow a second correct word order. These are kept by hand in ALT below and written as an optional 4th element
of the puzzle entry; mini.js accepts them. After new sentences: read the new ones and add their other correct orders to ALT.
The script stops if an alternative cannot be built from the blocks and lists ALT entries whose sentence is gone.
SKIP: sentences that make no sense on their own.

Run after new songs / listening texts / course days:  py -X utf8 tools/make-mini-data.py
Then bump mini-data.js?v= in lazy.js (GROUPS.mini) and run  py -X utf8 tools/build-bundle.py
"""
import itertools
import json
import pathlib
import random
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
LEVELS = ["A1", "A2", "B1", "B2", "C1"]

STOP = set("""der die das den dem des ein eine einen einem einer eines kein keine keinen keinem keiner
mein meine meinen meinem meiner dein deine deinen deinem deiner sein seine seinen seinem seiner ihr ihre ihren ihrem ihrer
unser unsere unseren unserem euer eure Ihr Ihre Ihren Ihrem Herr Frau Herrn dieser diese dieses diesen diesem jeder jede jedes jeden jedem
in im ins an am ans auf aus bei beim mit nach von vom zu zum zur für um über unter vor hinter neben zwischen durch gegen ohne seit bis ab
und oder aber denn sondern dass weil wenn ob als wie sehr so zu nicht noch schon auch ganz
vielen viele zwei drei vier fünf sechs sieben acht neun zehn elf zwölf zwanzig dreißig vierzig fünfzig hundert tausend halb einige alle beiden guten schönen""".split())

PREFIX = {"auf", "aus", "an", "ab", "mit", "zu", "ein"}
# first names, titles and nouns that belong to the name or noun after them
NAMES = set("Geschäftsführer Thomas Projektleiterin Sandra Jens Kevin Claudia Birgit Rami Kemal Natalia Restaurant Doktor Praxis Thema Radio Familie".split())
# fixed groups the rules below do not recognise: never cut inside them
KEEP = [k.split() for k in ("um Viertel nach", "Agentur für Arbeit", "morgen früh", "bis morgen um zwölf", "doppelte Arbeit", "unserer Öffnungszeiten",
                            "Hausverwaltung Ruhrblick", "manche Firmen", "schon um Viertel nach vier")]
COLLOQ = re.compile(r"\b(wär|nehm|freu|hab|geh|komm|glaub|mach|seh|sag|find|denk|n|nen|ne|'s|'n)\b")
BAD = re.compile(r"\d|\b(Dr|Nr|bzw|usw|ca|z\. ?B|d\. ?h|Str)\.|[„“\"()\[\]/=:;…]|\s[–-]\s|^[–-]|\.\.\.")

# sentence -> other correct word orders that can be built from its blocks (normal spelling, reviewed one by one, not generated)
ALT = {
    "Ich komme aus Syrien, ich wohne in Essen.": ["Ich wohne in Essen, ich komme aus Syrien."],
    "Ich lerne Deutsch am Morgen und nach dem Essen.": ["Ich lerne am Morgen und nach dem Essen Deutsch.", "Ich lerne am Morgen Deutsch und nach dem Essen."],
    "Herzlich willkommen hier im Kurs!": ["Hier im Kurs herzlich willkommen!", "Herzlich willkommen im Kurs hier!"],
    "Vierundzwanzig Stunden hat ein Tag.": ["Ein Tag hat vierundzwanzig Stunden."],
    "Das ist mein Vater, er kocht sehr gut.": ["Er kocht sehr gut, das ist mein Vater."],
    "Das ist meine Mutter, sie hat viel Mut.": ["Sie hat viel Mut, das ist meine Mutter."],
    "Es ist Sommer, die Sonne scheint so hell.": ["Die Sonne scheint so hell, es ist Sommer."],
    "Ich bringe einen Kuchen mit zu dir.": ["Einen Kuchen bringe ich mit zu dir."],
    "Ich bin pünktlich, ich bin da!": ["Ich bin da, ich bin pünktlich!"],
    "Ich bin im Treppenhaus nur meinem Nachbarn begegnet.": ["Ich bin nur im Treppenhaus meinem Nachbarn begegnet."],
    "Der Verkäufer lacht im gelben Licht.": ["Im gelben Licht lacht der Verkäufer."],
    "Wörter und Sätze, Frage für Frage.": ["Frage für Frage, Wörter und Sätze."],
    "Die ganze Stadt ist dabei.": ["Dabei ist die ganze Stadt."],
    "Vor drei Jahren stand ich am Bahnhof.": ["Ich stand vor drei Jahren am Bahnhof.", "Am Bahnhof stand ich vor drei Jahren."],
    "Ich habe dich vermisst, die ganze Zeit.": ["Ich habe dich die ganze Zeit vermisst."],
    "Seite für Seite, Licht für Licht.": ["Licht für Licht, Seite für Seite."],
    "Willkommen, willkommen bei uns im Team!": ["Willkommen bei uns im Team, willkommen!"],
    "Und wer erklärt dem Praktikanten den Scanner?": ["Und wer erklärt den Scanner dem Praktikanten?"],
    "Um zwei Uhr ist Feierabend.": ["Feierabend ist um zwei Uhr."],
    "Das Fahrrad des Kollegen steht neben meinem Rad.": ["Neben meinem Rad steht das Fahrrad des Kollegen."],
    "Zum ersten Mal seit Wochen wird im Meeting gelacht.": ["Im Meeting gelacht wird zum ersten Mal seit Wochen.", ],
    "Bis dahin wartet die Nacht mit mir.": ["Die Nacht wartet bis dahin mit mir.", "Die Nacht wartet mit mir bis dahin.", "Mit mir wartet die Nacht bis dahin.", "Mit mir wartet bis dahin die Nacht.", "Bis dahin wartet mit mir die Nacht."],
    "Vor mir nur Grau und Blau.": ["Nur Grau und Blau vor mir."],
    "Das eine Schild liegt, das andere ist stehen geblieben.": ["Das andere ist stehen geblieben, das eine Schild liegt."],
    "Indem ich weitergehe, wird der Weg zu meinem Weg.": ["Der Weg wird zu meinem Weg, indem ich weitergehe.", "Zu meinem Weg wird der Weg, indem ich weitergehe."],
    "Ach so, der Monteur muss auch ins Badezimmer.": ["Ach so, auch ins Badezimmer muss der Monteur."],
    "Die Abfahrt verzögert sich um etwa zehn Minuten.": ["Um etwa zehn Minuten verzögert sich die Abfahrt."],
    "Ich möchte meine Tochter für die Kita anmelden.": ["Ich möchte für die Kita meine Tochter anmelden."],
    "Ja, bitte die Geburtsurkunde und den Impfpass von Ihrer Tochter.": ["Ja, von Ihrer Tochter bitte die Geburtsurkunde und den Impfpass.", "Ja, bitte die Geburtsurkunde von Ihrer Tochter und den Impfpass."],
    "Ich arbeite selbst im Supermarkt, an der Kasse.": ["Ich arbeite selbst an der Kasse, im Supermarkt.", "Ich arbeite im Supermarkt selbst an der Kasse."],
    "Unter der Woche habe ich oft lange Schichten.": ["Lange Schichten habe ich oft unter der Woche."],
    "Wohnen Sie allein in der Wohnung?": ["Wohnen Sie in der Wohnung allein?"],
    "Sie kommt aber nächste Woche selbst, sie arbeitet heute.": ["Sie arbeitet heute, sie kommt aber nächste Woche selbst."],
    "Sie braucht dann aber einen eigenen Termin.": ["Aber einen eigenen Termin braucht sie dann.", "Dann braucht sie aber einen eigenen Termin."],
    "Mein Sohn hat mit neun Jahren sein erstes Handy bekommen.": ["Sein erstes Handy hat mit neun Jahren mein Sohn bekommen."],
    "Das klappt eigentlich ganz gut.": ["Das klappt ganz gut eigentlich."],
    "Ich finde, ein Smartphone braucht man frühestens mit zwölf.": [],
    "Ehrlich gesagt kann man das nicht verbieten.": ["Man kann das nicht verbieten, ehrlich gesagt."],
    "Haben Sie Ihren Lebenslauf schon auf Deutsch?": ["Sie haben Ihren Lebenslauf schon auf Deutsch?"],
    "Da schreiben Sie das Anschreiben zusammen mit einer Trainerin.": ["Da schreiben Sie das Anschreiben mit einer Trainerin zusammen."],
    "Für mich ist das Fahrrad keine Lösung.": ["Das Fahrrad ist für mich keine Lösung.", "Das Fahrrad ist keine Lösung für mich.", "Keine Lösung ist das Fahrrad für mich.", "Keine Lösung ist für mich das Fahrrad."],
    "Für längere Fahrten haben wir noch das Auto.": ["Wir haben für längere Fahrten noch das Auto.", "Wir haben noch das Auto für längere Fahrten."],
    "Morgen gelten wieder die normalen Öffnungszeiten.": ["Morgen gelten die normalen Öffnungszeiten wieder."],
    "Genau, den ganzen Nachmittag Sonne.": ["Genau, Sonne den ganzen Nachmittag."],
    "Wie hoch ist denn die Miete genau?": ["Wie hoch genau ist denn die Miete?"],
    "Ja, die Heizkosten sind in den Nebenkosten.": ["Ja, in den Nebenkosten sind die Heizkosten."],
    "Jetzt besuche ich einen Integrationskurs in Hagen.": ["Jetzt besuche ich in Hagen einen Integrationskurs."],
    "Für mich ist der Alltag die beste Schule.": ["Der Alltag ist für mich die beste Schule.", "Der Alltag ist die beste Schule für mich.", "Die beste Schule ist für mich der Alltag.", "Die beste Schule für mich ist der Alltag.", "Die beste Schule ist der Alltag für mich.", "Für mich ist die beste Schule der Alltag."],
    "Einmal pro Woche treffe ich außerdem eine Tandempartnerin im Café.": ["Im Café treffe ich einmal pro Woche außerdem eine Tandempartnerin.", "Einmal pro Woche treffe ich im Café außerdem eine Tandempartnerin."],
    "Es geht um das Medikament für Ihren Sohn.": ["Um das Medikament für Ihren Sohn geht es."],
    "Ihre Fahrkarte gilt auch im Ersatzbus.": ["Auch im Ersatzbus gilt Ihre Fahrkarte."],
    "Wir bitten um Ihr Verständnis.": ["Um Ihr Verständnis bitten wir."],
    "Leider hat unser Zulieferer Probleme mit dem Papier.": ["Leider hat unser Zulieferer mit dem Papier Probleme."],
    "Letztes Jahr hatten wir doch drei Studenten von der Zeitarbeitsfirma.": ["Drei Studenten von der Zeitarbeitsfirma hatten wir doch letztes Jahr.", "Letztes Jahr hatten wir doch von der Zeitarbeitsfirma drei Studenten.", "Drei Studenten hatten wir doch letztes Jahr von der Zeitarbeitsfirma.", "Von der Zeitarbeitsfirma hatten wir doch letztes Jahr drei Studenten."],
    "Ja, das hat gut geklappt.": ["Das hat gut geklappt, ja."],
    "Da ist ein deutlicher Kratzer.": ["Ein deutlicher Kratzer ist da."],
    "Haben Sie den Kratzer schon bei der Montage bemerkt?": ["Haben Sie schon bei der Montage den Kratzer bemerkt?"],
    "Oder möchten Sie lieber zwei Termine?": ["Oder möchten Sie zwei Termine lieber?"],
    "Die Tür stört uns nicht so sehr.": ["Uns stört die Tür nicht so sehr."],
    "Jana, hast du kurz Zeit?": ["Hast du kurz Zeit, Jana?"],
    "Ehrlich gesagt war ich am Anfang skeptisch.": ["Skeptisch war ich am Anfang, ehrlich gesagt."],
    "Wir arbeiten einfach konzentrierter, zum Beispiel mit kürzeren Meetings.": ["Wir arbeiten zum Beispiel einfach konzentrierter, mit kürzeren Meetings.", "Wir arbeiten zum Beispiel mit kürzeren Meetings einfach konzentrierter.", "Wir arbeiten einfach konzentrierter, mit kürzeren Meetings zum Beispiel."],
    "Sie müssen auf Ihrem Diensthandy einmalig die Authenticator-App einrichten.": ["Sie müssen einmalig auf Ihrem Diensthandy die Authenticator-App einrichten."],
    "Ginge es vielleicht am Donnerstag oder Freitag?": ["Ginge es am Donnerstag oder Freitag vielleicht?"],
    "Am liebsten nachmittags, vormittags arbeite ich.": ["Vormittags arbeite ich, am liebsten nachmittags."],
    "Herr Petrović, fangen Sie an?": ["Fangen Sie an, Herr Petrović?"],
    "Das Problem ist ganz klar das Frühstück.": ["Das Frühstück ist ganz klar das Problem.", "Ganz klar ist das Frühstück das Problem.", "Ganz klar ist das Problem das Frühstück.", "Das Problem ist das Frühstück, ganz klar.", "Das Frühstück ist das Problem, ganz klar.", "Ganz klar, das Problem ist das Frühstück.", "Ganz klar, das Frühstück ist das Problem."],
    "Ich habe das Angebot gerade fertig gemacht.": ["Ich habe gerade das Angebot fertig gemacht."],
    "Zwei Tage sind kein Problem.": ["Kein Problem sind zwei Tage."],
    "Schicken Sie mir das Angebot bitte schriftlich?": ["Schicken Sie mir bitte schriftlich das Angebot?"],
    "Das Wichtigste ist, dass die Person ins Team passt.": ["Dass die Person ins Team passt, ist das Wichtigste."],
    "Damit das klappt, arbeitet der Betrieb mit einem Bildungsträger zusammen.": ["Der Betrieb arbeitet mit einem Bildungsträger zusammen, damit das klappt.", "Mit einem Bildungsträger zusammen arbeitet der Betrieb, damit das klappt."],
    "Einer der Teilnehmer ist Rami Saleh.": ["Rami Saleh ist einer der Teilnehmer."],
    "Nächstes Jahr mache ich meine Gesellenprüfung.": ["Meine Gesellenprüfung mache ich nächstes Jahr."],
    "Der Termin ist um zehn, Ansprechpartner ist Herr Gerdes.": ["Ansprechpartner ist Herr Gerdes, der Termin ist um zehn."],
    "Jedes Team bekommt feste Präsenztage.": ["Feste Präsenztage bekommt jedes Team."],
    "Was passiert eigentlich mit unseren Unterlagen?": ["Was passiert mit unseren Unterlagen eigentlich?"],
    "Ich habe noch drei Schränke voller Akten.": ["Noch drei Schränke voller Akten habe ich."],
    "Eine Schulung dazu gibt es Mitte Januar.": ["Mitte Januar gibt es eine Schulung dazu.", "Mitte Januar gibt es dazu eine Schulung.", "Dazu gibt es Mitte Januar eine Schulung.", "Dazu gibt es eine Schulung Mitte Januar.", "Eine Schulung gibt es dazu Mitte Januar."],
    "Frau Roth, das ist deutlich zu viel.": ["Das ist deutlich zu viel, Frau Roth."],
    "Frau Popescu, Ihre Probezeit endet ja Ende des Monats.": ["Ihre Probezeit endet ja Ende des Monats, Frau Popescu."],
    "Jedes Ergebnis muss also von einem Menschen geprüft werden.": ["Von einem Menschen muss also jedes Ergebnis geprüft werden."],
    "Und drittens haben viele Beschäftigte Angst um ihren Arbeitsplatz.": ["Und drittens haben viele Beschäftigte um ihren Arbeitsplatz Angst."],
    "Die Taxiquittungen sind alle da, das passt so.": ["Das passt so, die Taxiquittungen sind alle da."],
    "Hauptthema heute ist die neue Tourenplanung.": ["Die neue Tourenplanung ist Hauptthema heute."],
    "Und wenn man an beiden Tagen Spätdienst hat?": ["Und wenn man Spätdienst an beiden Tagen hat?"],
    "Dann sprich bitte direkt mit Frau Kowalczyk.": ["Dann sprich direkt mit Frau Kowalczyk bitte.", "Dann sprich bitte mit Frau Kowalczyk direkt.", "Dann sprich direkt bitte mit Frau Kowalczyk.", "Dann sprich mit Frau Kowalczyk bitte direkt."],
    "Sie macht für solche Fälle einen Einzeltermin.": ["Für solche Fälle macht sie einen Einzeltermin.", "Einen Einzeltermin macht sie für solche Fälle.", "Sie macht einen Einzeltermin für solche Fälle."],
    "Radio Ruhrwelle, es ist zwölf Uhr.": ["Es ist zwölf Uhr, Radio Ruhrwelle."],
    "Die Temperaturen liegen bei vierzehn Grad.": ["Bei vierzehn Grad liegen die Temperaturen."],
    "Sie haben in Witten ein Repair-Café gegründet.": ["Sie haben ein Repair-Café in Witten gegründet."],
    "Ich war über dreißig Jahre Elektriker, bei den Stadtwerken.": ["Ich war über dreißig Jahre bei den Stadtwerken Elektriker.", "Ich war bei den Stadtwerken über dreißig Jahre Elektriker.", "Ich war Elektriker bei den Stadtwerken, über dreißig Jahre.", "Ich war Elektriker, über dreißig Jahre bei den Stadtwerken."],
    "Was kostet denn so eine Reparatur bei Ihnen?": ["Was kostet bei Ihnen denn so eine Reparatur?"],
    "Einfach am ersten Samstag vorbeikommen.": ["Am ersten Samstag einfach vorbeikommen."],
    "Herr Aydın, vielen Dank für den Besuch bei uns!": ["Vielen Dank für den Besuch bei uns, Herr Aydın!"],
    "Der Regionalexpress hält heute zusätzlich in Bochum-Langendreer.": ["In Bochum-Langendreer hält heute zusätzlich der Regionalexpress.", "In Bochum-Langendreer hält der Regionalexpress heute zusätzlich."],
    "Sie sind verbunden mit dem Bürgerbüro der Stadt Recklinghausen.": ["Sie sind mit dem Bürgerbüro der Stadt Recklinghausen verbunden."],
    "Den buchen Sie bitte online auf unserer Internetseite.": ["Den buchen Sie bitte auf unserer Internetseite online.", "Den buchen Sie online bitte auf unserer Internetseite.", "Den buchen Sie online auf unserer Internetseite bitte."],
    "Ich hätte noch mal zwei Jahre studieren müssen.": ["Ich hätte zwei Jahre noch mal studieren müssen."],
    "Das war tatsächlich in meinem Deutschkurs.": ["Das war in meinem Deutschkurs tatsächlich."],
    "Aber den braucht man für die Straßenbahn gar nicht.": ["Aber den braucht man gar nicht für die Straßenbahn."],
    "Sechs Monate, mit Theorie und Praxis.": ["Mit Theorie und Praxis, sechs Monate."],
    "Der Schichtdienst ist manchmal anstrengend, besonders die Frühschicht.": ["Der Schichtdienst, besonders die Frühschicht, ist manchmal anstrengend."],
    "Aber das ist nett gemeint, glaube ich.": ["Aber das ist, glaube ich, nett gemeint."],
    "Vermissen Sie die Schule manchmal?": ["Vermissen Sie manchmal die Schule?"],
    "Man lernt im Job sehr viel dazu.": ["Man lernt sehr viel im Job dazu.", "Man lernt sehr viel dazu im Job."],
    "Den Schlüssel bekommen Sie bei uns an der Kasse.": ["Den Schlüssel bekommen Sie an der Kasse bei uns.", "Bei uns bekommen Sie den Schlüssel an der Kasse.", "Bei uns bekommen Sie an der Kasse den Schlüssel.", "Bei uns an der Kasse bekommen Sie den Schlüssel.", "An der Kasse bekommen Sie bei uns den Schlüssel.", "An der Kasse bei uns bekommen Sie den Schlüssel."],
    "Yusuf trägt eine rote Jacke und eine blaue Mütze.": ["Eine rote Jacke und eine blaue Mütze trägt Yusuf.", "Eine rote Jacke trägt Yusuf und eine blaue Mütze."],
    "Könntest du am Donnerstag meine Frühschicht übernehmen?": ["Könntest du meine Frühschicht am Donnerstag übernehmen?"],
    "Ich würde dafür am Samstag deine Spätschicht machen.": ["Ich würde am Samstag dafür deine Spätschicht machen."],
    "Oder sonst erst am Freitag, das ginge auch.": ["Das ginge auch, oder sonst erst am Freitag."],
    "Dann ist die Küche ja schon zu.": ["Dann ist ja die Küche schon zu."],
    "Und die Schlüsselkarten liegen schon fertig hier, in dem Umschlag.": ["Und die Schlüsselkarten liegen in dem Umschlag schon fertig hier."],
    "Und die bezahlen dann beim Einchecken?": ["Und die bezahlen beim Einchecken dann?"],
    "Danke, dir eine ruhige Nacht!": ["Dir eine ruhige Nacht, danke!"],
    "Das kostet aber vierzig Euro extra, für die Entsorgung.": ["Das kostet aber vierzig Euro für die Entsorgung extra.", "Das kostet für die Entsorgung aber vierzig Euro extra."],
    "Okay, das ist in Ordnung.": ["Das ist in Ordnung, okay."],
    "Ich sitz jeden Abend fast eine Stunde an diesen Zetteln.": ["Ich sitz an diesen Zetteln jeden Abend fast eine Stunde."],
    "Gibt es dafür eine Schulung?": ["Gibt es eine Schulung dafür?"],
    "Die müssen abends an die Ladestation hier auf dem Hof.": ["Die müssen hier auf dem Hof abends an die Ladestation.", "Die müssen hier abends an die Ladestation auf dem Hof.", "Die müssen auf dem Hof hier abends an die Ladestation.", "Die müssen abends an die Ladestation auf dem Hof hier."],
    "Herr Nowak, ginge das nächste Woche?": ["Ginge das nächste Woche, Herr Nowak?"],
    "Die Unterlagen liegen auf meinem Schreibtisch, in der blauen Mappe.": ["Die Unterlagen liegen in der blauen Mappe auf meinem Schreibtisch.", "Auf meinem Schreibtisch liegen die Unterlagen in der blauen Mappe.", "Auf meinem Schreibtisch liegen in der blauen Mappe die Unterlagen.", "In der blauen Mappe liegen die Unterlagen auf meinem Schreibtisch.", "In der blauen Mappe liegen auf meinem Schreibtisch die Unterlagen.", "Auf meinem Schreibtisch, in der blauen Mappe, liegen die Unterlagen.", "In der blauen Mappe auf meinem Schreibtisch liegen die Unterlagen.", "Die Unterlagen in der blauen Mappe liegen auf meinem Schreibtisch.", "Die Unterlagen auf meinem Schreibtisch liegen in der blauen Mappe."],
    "Es geht um Ihre Bestellung für Freitag.": ["Um Ihre Bestellung für Freitag geht es."],
    "Das alkoholfreie Bier ist leider gerade nicht lieferbar.": ["Leider gerade nicht lieferbar ist das alkoholfreie Bier."],
    "Danke und schönen Tag noch!": ["Und schönen Tag noch, danke!"],
    "Die Stunde wird natürlich auf Ihrem Arbeitszeitkonto gutgeschrieben.": ["Auf Ihrem Arbeitszeitkonto wird natürlich die Stunde gutgeschrieben."],
    "Warnwesten bekommen Sie am Empfang an Tor eins.": ["Warnwesten bekommen Sie an Tor eins am Empfang."],
    "Drei Zimmer, so ungefähr siebzig Quadratmeter.": ["Drei Zimmer, siebzig Quadratmeter so ungefähr."],
    "Ginge es diese Woche Donnerstag?": ["Ginge es Donnerstag diese Woche?"],
    "Schluss ist aber wie bisher um sechs.": ["Um sechs ist aber wie bisher Schluss."],
    "Und wer macht die Stunde am Morgen?": ["Und wer macht am Morgen die Stunde?"],
    "Ja, das passt mir eigentlich ganz gut.": ["Das passt mir eigentlich ganz gut, ja."],
    "Buchstabieren Sie bitte Ihren Namen!": ["Buchstabieren Sie Ihren Namen bitte!"],
    "Ich habe in meiner Heimat keinen Beruf gelernt.": ["Ich habe keinen Beruf in meiner Heimat gelernt."],
    "Ich spreche ein bisschen Deutsch.": ["Ein bisschen Deutsch spreche ich."],
    "Ich habe einen Sohn und eine Tochter.": ["Einen Sohn und eine Tochter habe ich.", "Einen Sohn habe ich und eine Tochter."],
    "Ich habe zwei Söhne und zwei Töchter.": ["Zwei Söhne und zwei Töchter habe ich.", "Zwei Söhne habe ich und zwei Töchter."],
    "Was machen Sie gern in Ihrer Freizeit?": ["Was machen Sie in Ihrer Freizeit gern?"],
    "Ich bleibe mit meinen Kindern zu Hause.": ["Mit meinen Kindern bleibe ich zu Hause.", "Zu Hause bleibe ich mit meinen Kindern.", "Ich bleibe zu Hause mit meinen Kindern."],
    "Ich spiele mit meinen Kindern.": ["Mit meinen Kindern spiele ich."],
    "Ich arbeite als Verkäufer bei einer großen Firma.": ["Ich arbeite bei einer großen Firma als Verkäufer.", "Bei einer großen Firma arbeite ich als Verkäufer.", "Als Verkäufer arbeite ich bei einer großen Firma."],
    "Ich trinke Kaffee im Café.": ["Ich trinke im Café Kaffee."],
    "Gib mir bitte einen Stift!": ["Gib mir einen Stift bitte!"],
    "Gib mir bitte ein Heft!": ["Gib mir ein Heft bitte!"],
    "Gib mir bitte eine Maus!": ["Gib mir eine Maus bitte!"],
    "Gib mir bitte drei Stifte!": ["Gib mir drei Stifte bitte!"],
    "Ich wünsche Ihnen noch einen schönen Tag!": ["Ihnen wünsche ich noch einen schönen Tag!", "Noch einen schönen Tag wünsche ich Ihnen!"],
    "Ich esse dreimal am Tag.": ["Ich esse am Tag dreimal."],
    "Ich hätte gern zwei Kilo Kartoffeln.": ["Ich hätte zwei Kilo Kartoffeln gern."],
    "Ich kaufe Fleisch und Fisch auf dem Markt.": ["Ich kaufe auf dem Markt Fleisch und Fisch."],
    "Kann ich statt Pommes Reis haben?": ["Kann ich Reis haben statt Pommes?"],
    "Ich denke, das ist eine gute Idee.": ["Das ist eine gute Idee, denke ich."],
    "Ich habe eine andere Idee.": ["Eine andere Idee habe ich."],
    "Lädst du deine Freunde am Samstag ein?": ["Lädst du am Samstag deine Freunde ein?"],
    "Erzählen Sie bitte etwas über sich und Ihre Familie!": ["Erzählen Sie über sich und Ihre Familie bitte etwas!"],
    "Meine Eltern wohnen in der Heimat.": ["In der Heimat wohnen meine Eltern."],
    "Meine Geschwister wohnen in Deutschland.": ["In Deutschland wohnen meine Geschwister."],
    "Ich habe auch einen Onkel und zwei Cousinen in Deutschland.": ["Ich habe in Deutschland auch einen Onkel und zwei Cousinen.", "Ich habe auch einen Onkel in Deutschland und zwei Cousinen."],
    "Was essen die Menschen in Ihrer Heimat zum Frühstück?": ["Was essen die Menschen zum Frühstück in Ihrer Heimat?", "Was essen in Ihrer Heimat die Menschen zum Frühstück?", "Was essen zum Frühstück die Menschen in Ihrer Heimat?"],
    "Meine Familie reist diesen Sommer nach Italien.": ["Diesen Sommer reist meine Familie nach Italien.", "Nach Italien reist meine Familie diesen Sommer.", "Nach Italien reist diesen Sommer meine Familie."],
    # songs of 2026-12-22 (review of 2026-12-25)
    "Herr Kaya, darf ich Sie einladen?": ["Darf ich Sie einladen, Herr Kaya?"],
    "Ich brauche bitte einen Termin.": ["Ich brauche einen Termin bitte.", "Bitte, ich brauche einen Termin."],
    "Du fragst nach mir, das ist so nett!": ["Das ist so nett, du fragst nach mir!"],
    "Gestern war gestern, heute bist du hier.": ["Heute bist du hier, gestern war gestern."],
    "Heute ist hier niemand allein.": ["Heute ist niemand allein hier."],
    "Wo kann denn nur mein Rucksack sein?": ["Wo kann mein Rucksack denn nur sein?"],
    "Mein Rucksack ist zurück, hurra!": ["Hurra, mein Rucksack ist zurück!"],
    "Im Gespräch fragt die Chefin, warum ich hier bin.": ["Warum ich hier bin, fragt die Chefin im Gespräch."],
    "Es klingelt um acht, die Nummer kenne ich nicht.": ["Die Nummer kenne ich nicht, es klingelt um acht."],
    "Haben Sie Geld oder Schmuck in der Wohnung?": ["Haben Sie in der Wohnung Geld oder Schmuck?"],
    "Zum ersten Mal seit Wochen wird im Meeting gelacht.": ["Seit Wochen wird zum ersten Mal im Meeting gelacht."],
    "Gekommen ist der Brief nach Tagen.": ["Gekommen ist nach Tagen der Brief.", "Nach Tagen gekommen ist der Brief."],
    "Verdoppelt hatte sich der Preis.": ["Verdoppelt hatte der Preis sich."],
    "Wir haben doch erst im Frühjahr eine Erhöhung akzeptiert.": ["Wir haben im Frühjahr doch erst eine Erhöhung akzeptiert."],
    "Nachmittags ist schwierig, da sind wir auf einer anderen Baustelle.": ["Da sind wir auf einer anderen Baustelle, nachmittags ist schwierig."],
    "Leg auf und wähl dann selbst die Eins-eins-null!": ["Leg auf und wähl die Eins-eins-null dann selbst!"],
    "Die echte Polizei holt kein Geld bei dir ab.": ["Kein Geld holt die echte Polizei bei dir ab."],
    "Die Bank fragt am Telefon nie nach deiner PIN.": ["Nie fragt am Telefon die Bank nach deiner PIN.", "Nach deiner PIN fragt am Telefon die Bank nie."],
    "Möge er niemals leer sein.": ["Niemals möge er leer sein."],
    "Man nehme einen grauen Hof.": ["Einen grauen Hof nehme man."],
    "Muss ich dafür etwas bezahlen?": ["Muss ich etwas bezahlen dafür?"],
    "Projektleiterin Sandra Kaya sieht das Modell gemischt.": ["Das Modell sieht Projektleiterin Sandra Kaya gemischt.", "Gemischt sieht Projektleiterin Sandra Kaya das Modell."],
    "Ansonsten melde ich mich morgen früh noch mal bei Ihnen.": ["Ansonsten melde ich mich bei Ihnen morgen früh noch mal."],
    "Ich würde gern eine Fortbildung zum Thema Mahnwesen machen.": ["Ich würde zum Thema Mahnwesen gern eine Fortbildung machen."],
    "Bis Ende Januar läuft die Mappe parallel weiter.": ["Die Mappe läuft bis Ende Januar parallel weiter.", "Die Mappe läuft parallel weiter bis Ende Januar."],
    "Das heißt also doppelte Arbeit für zwei Monate.": ["Das heißt also für zwei Monate doppelte Arbeit.", "Das heißt für zwei Monate also doppelte Arbeit.", "Also, das heißt doppelte Arbeit für zwei Monate.", "Also, das heißt für zwei Monate doppelte Arbeit.", "Das heißt doppelte Arbeit für zwei Monate also."],
    "Ich rufe wegen Ihrer Fortbildung zum Thema Arbeitssicherheit an.": ["Ich rufe zum Thema Arbeitssicherheit wegen Ihrer Fortbildung an.", "Ich rufe an wegen Ihrer Fortbildung zum Thema Arbeitssicherheit."],
    "Das machen manche Firmen ja mit Absicht.": ["Das machen ja manche Firmen mit Absicht.", "Ja, das machen manche Firmen mit Absicht.", "Das machen manche Firmen mit Absicht, ja."],
    "Sie können das Auto heute bis achtzehn Uhr abholen.": ["Sie können heute bis achtzehn Uhr das Auto abholen."],
    "Bis wann brauchen Sie eine Antwort?": ["Eine Antwort brauchen Sie bis wann?"],
    "Na, dann habe ich ja im Januar einiges zu tun.": ["Na, dann habe ich ja einiges zu tun im Januar."],
    "Ja, das passiert am Anfang jedem.": ["Das passiert am Anfang jedem, ja."],
    "Ja, das wissen viele nicht.": ["Das wissen viele nicht, ja."],
    "Okay, ich sage es ihr.": ["Ich sage es ihr, okay?"],
    "Gut, dann fangen wir an.": ["Dann fangen wir an, gut?"],
    "Guten Morgen, liebe Kolleginnen und Kollegen.": ["Liebe Kolleginnen und Kollegen, guten Morgen."],
    "Hi Daniel, hier ist Melanie.": ["Hier ist Melanie, hi Daniel."],
    "Und hier bei mir im Studio sitzt jetzt Kemal Aydın.": ["Und hier im Studio sitzt bei mir jetzt Kemal Aydın.", "Und hier im Studio sitzt jetzt Kemal Aydın bei mir."],
    "Ich hatte ja nicht mal einen Führerschein.": ["Ja, ich hatte nicht mal einen Führerschein."],
    "Bring einfach was zu trinken mit, okay?": ["Okay, bring einfach was zu trinken mit."],
    "Könnten Ihre Leute vielleicht schon am Montag kommen?": ["Könnten schon am Montag Ihre Leute vielleicht kommen?"],
    "Aber bitte vorher mit mir absprechen.": ["Vorher aber bitte mit mir absprechen."],
    "Du musst also nicht in die Werkstatt kommen.": ["Also, du musst nicht in die Werkstatt kommen."],
    "Ich habe noch nicht gearbeitet.": ["Noch nicht gearbeitet habe ich."],
    "Ja, ich habe einen Bruder und eine Schwester.": ["Ich habe einen Bruder und eine Schwester, ja."],
    "Dann nehmen wir das so ins Protokoll.": ["Wir nehmen dann das so ins Protokoll."],
    "Hallo Herr Demir, Peters hier von der Hausverwaltung Ruhrblick.": ["Hallo Herr Demir, hier Peters von der Hausverwaltung Ruhrblick."],
    "Einen Teil der Kosten übernimmt die Agentur für Arbeit.": ["Die Agentur für Arbeit übernimmt einen Teil der Kosten."],
}

# "3 Fragen für heute", song gap: wrong words by hand where the automatic ones would also fit: (part of the task, solution) -> two words.
# After new songs read the new gaps in mini-data.js once and add the ones where a wrong word is possible too.
WRONG = {
    ("ein Teil von mir sich fürchtet", "wenngleich"): ("Infolgedessen", "Gleichwohl"),
    ("hier mein Leben Wurzeln", "wohingegen"): ("Hingegen", "Dagegen"),
    ("die Kinder groß sind", "zumal"): ("Zudem", "Deshalb"),
    ("steigender Mieten", "Angesichts"): ("Obwohl", "Zumal"),
    ("die Zahlen ___ korrekt", "seien"): ("sei", "wäre"),
    ("es ein Recht auf Feierabend", "Gäbe"): ("Gebe", "Würde"),
    ("Mach die ___ zu", "Augen"): ("Herz", "Kopf"),
    ("die ___ ist schwer", "Tasche"): ("Sofa", "Dach"),
    ("Ich stehe vor der ___", "Tür"): ("Sofa", "Dach"),
    ("an der ___!", "Wand"): ("Sofa", "Dach"),
    ("Ich bringe einen ___", "Kuchen"): ("heiß", "Dezember"),
    ("der ___ ist da.", "Wind"): ("heiß", "trinke"),
    ("muss ich die ___ putzen", "Treppe"): ("blaue", "Licht"),
    ("Am Morgen war mein ___", "Kopf"): ("Tür", "Schwester"),
    ("Nachtschicht im ___", "Lager"): ("frei", "Pause"),
    ("machen wir ___, wir trinken", "Pause"): ("Regen", "Lager"),
    ("ein kleines ___", "Lächeln"): ("Regen", "Brille"),
    ("der erste ___.", "Schnee"): ("träume", "Stelle"),
    ("die grüne ___", "Mütze"): ("weich", "Kassenbon"),
    ("jemand mit ___ raus", "Kerzen"): ("Treppe", "Gitarre"),
    ("jemand holt ___", "Decken"): ("Treppe", "Gitarre"),
    ("packt die ___ aus", "Gitarre"): ("koche", "kalt"),
    ("Wo ist mein ___?", "Regenschirm"): ("Mütze", "blaue"),
    ("malst ein ___", "Bild"): ("Hand", "Schuhen"),
    ("um meine ___ geht", "Zukunft"): ("Hemd", "obwohl"),
    ("ich kaufe lieber ___", "regional"): ("mitmachen", "trenne"),
    ("die Kinder im ___", "Verein"): ("darum", "Tafel"),
    ("___ des Regens", "Trotz"): ("durch", "Spiegels"),
    ("als auch die ___", "Bahn"): ("noch", "Entweder"),
    ("die Straße war ___", "nass"): ("Flur", "gelaufen"),
    ("die Nacht war ___", "kalt"): ("Flur", "gelaufen"),
    ("der Himmel war ___ –", "grau"): ("Flur", "gelaufen"),
    ("Ich freue mich auf ___", "morgen"): ("Wort", "hell"),
    ("hat einen ___ gemacht", "Witz"): ("Neues", "Schönes"),
    ("die ___, die Kaffeemaschine", "Spinde"): ("Anfang", "leicht"),
    ("kein ___ ist wirklich leicht", "Anfang"): ("Spinde", "erklärt"),
    ("kommt noch ein ___", "Praktikant"): ("Spinde", "erklärt"),
    ("Haben Sie Geld oder ___", "Schmuck"): ("Kantine", "hören"),
    ("Der Bericht muss bis Freitag ___", "fertiggestellt"): ("gibt", "kommt"),
    ("die Zahlen müssen noch ___", "geprüft"): ("gibt", "kommt"),
    ("könnten fair ___ werden", "verteilt"): ("gibt", "kommt"),
    ("doch ___ wurde mein Geld", "abgebucht"): ("Warteschleife", "dankbar"),
    ("der Kauf wird ___", "storniert"): ("Warteschleife", "dankbar"),
    ("Versandkosten werden ___", "erstattet"): ("Warteschleife", "dankbar"),
    ("Die ___ der Arbeit", "Digitalisierung"): ("Grenzen", "erreichbar"),
    ("Zwischen Fortschritt und ___", "Überforderung"): ("erreichbar", "ständig"),
    ("die ständige ___", "Erreichbarkeit"): ("Grenzen", "schneller"),
    ("ob du die ___ in den Händen", "Kontrolle"): ("schneller", "ständig"),
    ("Meiner ___ nach", "Ansicht"): ("Kunden", "Kompromiss"),
    ("anderer ___", "Meinung"): ("Kunden", "Jahr"),
    ("die ___ blinkt", "Anzeige"): ("Seitdem", "Solange"),
    ("in der Tasche die ___", "Monatskarte"): ("Seitdem", "Solange"),
    ("___ mein Akku hält", "Solange"): ("Monatskarte", "Anzeige"),
    ("noch jemand ___.", "lacht"): ("deren", "hergezogen"),
    ("dreht sich wie ein ___", "Rad"): ("Uhr", "kalt"),
    ("sein ___ so kalt", "Ton"): ("Uhr", "still"),
    ("Kein ___ nach zehn", "Bildschirm"): ("Uhr", "kalt"),
    ("ich lasse die ___ zu", "Tränen"): ("drei", "Haken"),
    ("Mit ___ in meinen Schuhen", "Sand"): ("kalt", "fragt"),
    ("Hier lag mein ___", "Diplom"): ("stolpern", "abends"),
    ("morgens Station, abends ___", "Fachvokabular"): ("stolpern", "gestern"),
    ("Wir sprechen über ___", "Umwelt"): ("lang", "putze"),
    ("Der ___ ist lang", "Flur"): ("Umwelt", "Nachbarin"),
    ("Das ___ bleibt stehen", "Bild"): ("Löffel", "Abschied"),
    ("Das ___ ist gebucht", "Ticket"): ("Löffel", "Abschied"),
    ("Unsere ___ ist kein Problem", "Vielfalt"): ("Angesichts", "Schicksal"),
    ("Bleib auf dem ___", "Teppich"): ("Wand", "Karte"),
    ("jede Leistung ist ___", "erfassbar"): ("empfinde", "Bericht"),
    ("Was sich nicht messen lässt, ist ___", "unbezahlbar"): ("empfinde", "Bericht"),
    ("doch nicht alles ist ___", "erklärbar"): ("empfinde", "Bericht"),
    ("das nach ___ klingt", "Wahrheit"): ("verworfen", "berührt"),
    ("den ___ kaum berührt", "Kaffee"): ("verworfen", "Wahrheit"),
    ("dein Blick wird ___", "weich"): ("Wand", "geglaubt"),
    ("Dann – ___.", "Stille"): ("man", "leeren"),
    ("ich bringe dir Suppe und ___", "Schweigen"): ("Stuhl", "bewusst"),
    ("Du schämst dich deiner ___", "Tränen"): ("Stuhl", "Abwasch"),
    ("Wir gedenken ihrer beim ___", "Abwasch"): ("Stuhl", "Tränen"),
    ("den ___ hatte er schon dabei", "Stift"): ("scheut", "verdoppelt"),
    ("Schwester kann sehr gut ___", "singen"): ("Tür", "blau"),
    ("ich sehe ___,", "ihn"): ("er", "der"),
    ("Pizza esse ich ___", "gern"): ("rufe", "Mantel"),
    ("Die Nachbarin hat ___ und Kuchen", "geklingelt"): ("wohnen", "groß"),
    ("Am Wochenende habe ich ___", "frei"): ("nass", "müde"),
    ("Zehn Minuten ___", "Verspätung"): ("gebucht", "angekommen"),
    ("dass sie ___ suchen", "Pflegekräfte"): ("obwohl", "perfekt"),
    ("übe ich zum ersten Mal ___", "Kritik"): ("stellen", "bevor"),
    ("Mein Chef nimmt ___", "Stellung"): ("stellen", "bevor"),
    ("Ich habe ___ nach dem Meer", "Sehnsucht"): ("kalt", "fragt"),
    ("nächsten Tage trocknen die ___", "Wände"): ("knöcheltief", "niemand"),
    ("Erst putze ich die ___", "Fenster"): ("Moment", "lang"),
    ("der ___ am Bahnhof", "Abschied"): ("Handy", "gebucht"),
    ("Die Stadt steht nicht zum ___", "Verkauf"): ("Frage", "legen"),
    ("___ jemand schreiben", "sollte"): ("ausgeschaltet", "Feierabend"),
    ("ein Glas ___", "Wein"): ("man", "gelöscht"),
    ("neben ihrem leeren ___", "Stuhl"): ("Trauer", "bewusst"),
    ("wie ein ___.", "Freund"): ("scheut", "verdoppelt"),
}

SKIP = {
    "November bei uns ist, wird mit dem Novembergehalt ausgezahlt.",  # cut out of "Alles, was bis zum fünften November bei uns ist, …"
    # song lines of 2026-12-22: fragments, or sentences with a second correct word order
    "Niemand steht auf, niemand geht.",
    "Ich hatte Fieber, ich war im Bett.",
    "Um zehn Uhr ist das Licht wieder an.",
    "Um zwölf Uhr gehen wir zusammen heim.",
    "Um zwölf Uhr stehe ich vor der Tür.",
    "Ich trinke in Ruhe meinen Tee.",
    "Während der nächsten Tage trocknen die Wände.",
    "Auf der Treppe grüßt jetzt jeder jeden.",
    "Das Buch liegt jetzt bei meiner Nachbarin.",
    "Dann legst du auf, die Küche ist still.",
    "Blind unterschreiben werd ich nie mehr.",
    "Mein Rucksack fährt allein durch die Stadt!",
    "Leg einfach auf, leg einfach auf!",
    "Damit deine Lehrerin mich kennt.",
    "Um zu wissen, was du dort lernst.",
    "Und damit du spürst, dass ich bei dir bin.",
    "Vielleicht auch wegen des Regens.",
}


def plain(s):
    """Text without punctuation and case – the same comparison as in mini.js."""
    return re.sub(r"\s+", " ", re.sub(r"[.,!?;:]", "", s)).strip().lower()


def buildable(parts, sentence):
    return any(plain(" ".join(p)) == plain(sentence) for p in itertools.permutations(parts))


def words_ok(s, lo=5, hi=10):
    w = s.split()
    return lo <= len(w) <= hi


def clean(s):
    return re.sub(r"\s+", " ", s).strip()


def chunk(sentence):
    """Split into 3 (5-6 words) or 4 (7+ words) blocks near even sizes; no block may end with a STOP word."""
    w = sentence.split()
    bare = [x.strip(".,!?") for x in w]  # KEEP also matches at the end of a sentence ("Agentur für Arbeit.")
    n = len(w)
    k = 3 if n <= 6 else 4
    stop = {s.lower() for s in STOP}

    def can_cut(i):  # cut between w[i-1] and w[i]
        a, b = w[i - 1], w[i]
        if any(bare[j:j + len(k)] == k for k in KEEP for j in range(max(0, i - len(k) + 1), i)):
            return False
        if a.endswith(","):
            return True
        # separated prefix before "und" ("Leg auf | und wähl", never "Leg | auf und wähl")
        if a.lower() in PREFIX and b == "und":
            return True
        if b in PREFIX and i + 1 < n and w[i + 1] == "und":
            return False
        # names and fixed groups stay together: "Thomas Rüdiger", "Restaurant Porto", "Ende Januar", "pro Woche", "sechzig Jahren", "Die ersten zwanzig"
        if a in NAMES and b[0].isupper():
            return False
        if a.lower() in {"pro", "ende"} or (b[0].isupper() and re.search(r"(zig|ßig|zehn|hundert|tausend)$", a)):
            return False
        if a.endswith("en") and i > 1 and w[i - 2].lower() in {"die", "den"} and re.search(r"^(zwei|drei|vier|fünf|zehn)$|(zig|zehn)$", b):
            return False
        if a.lower() in stop:
            return False
        # adjective + noun ("eigenen | Termin", "ersten | Mal") stays together
        if a[0].islower() and re.search(r"(e|en|er|es|em)$", a) and b[0].isupper() and i > 1 and w[i - 2].lower() in stop | {"zum", "zur", "beim"}:
            return False
        return True
    ok = [i for i in range(1, n) if can_cut(i)]
    commas = [i for i in range(1, n) if w[i - 1].endswith(",")]
    best = None
    # choose k-1 cut positions from ok with minimal deviation from an even split
    ideal = [n * j / k for j in range(1, k)]
    for cuts in itertools.combinations(ok, k - 1):
        if any(c not in cuts for c in commas):  # a comma always ends a block
            continue
        dev = sum(abs(c - t) for c, t in zip(cuts, ideal))
        if best is None or dev < best[0]:
            best = (dev, cuts)
    if not best:
        return None
    cuts = (0,) + best[1] + (n,)
    parts = [" ".join(w[cuts[j]:cuts[j + 1]]) for j in range(k)]
    if any(len(p.split()) > 4 or "," in p[:-1] for p in parts):
        return None
    if len(set(p.lower().strip(",.!?") for p in parts)) < k:
        return None
    return parts


def sentences_of(text):
    for s in re.split(r"(?<=[.!?])\s+(?=[A-ZÄÖÜ])", text):
        yield clean(s)


def js_value(path, marker):
    src = (ROOT / path).read_text(encoding="utf-8")
    start = src.index(marker) + len(marker)
    return src, start


def songs():
    src = (ROOT / "lieder-data.js").read_text(encoding="utf-8")
    start = src.index("[", src.index(".songs"))
    data, _ = json.JSONDecoder().raw_decode(src[start:])
    return data


def main():
    random.seed(7)
    puzzle, gaps, seen, used = [], [], set(), set()

    def add(sent, level, src):
        sent = clean(sent)
        if not sent or sent in seen or sent in SKIP or not re.match(r"^[A-ZÄÖÜ]", sent) or sent[-1] not in ".!?":
            return
        if re.search(r"[.!?]\s", sent) or re.search(r"\b[A-Z]\b", sent):  # two sentences in one line / "B eins"
            return
        if BAD.search(sent) or COLLOQ.search(sent) or "'" in sent or "’" in sent or not words_ok(sent) or sent.count(",") > 1:
            return
        parts = chunk(sent)
        if not parts:
            return
        seen.add(sent)
        alts = ALT.get(sent, [])
        for a in alts:
            if not buildable(parts, a) or plain(a) == plain(sent):
                raise SystemExit(f"ALT cannot be built from {parts}: {a}")
        puzzle.append([level, src, parts] + ([alts] if alts else []))

    def wrong_words(item, sol, all_words):
        """Two words for the gap that clearly do not fit: from the same song, another kind of word first (noun <-> no noun)."""
        rest = [w for w in dict.fromkeys(all_words) if plain(w) != plain(sol) and not re.search(r"\b" + re.escape(w) + r"\b", item)]
        for (part, s), hand in WRONG.items():
            if s == sol and part in item:
                used.add((part, s))
                return list(hand)
        noun = sol[0].isupper()
        rest.sort(key=lambda w: (w[0].isupper() == noun, w[-2:] == sol[-2:]))
        return rest[:2]

    for sg in songs():
        lv = sg.get("level", "A1")
        for line in sg.get("lyrics", "").split("\n"):
            line = line.strip()
            if line.startswith("["):
                continue
            add(line, lv, "Lied: " + sg["title"])
        g = sg.get("gap")
        if g and sg.get("suno"):
            for item, sol in zip(g.get("items", []), g.get("solutions", [])):
                if item.count("___") == 1 and sol and len(sol.split()) <= 2:
                    wrong = wrong_words(item, sol, [s for s in g["solutions"] if s and len(s.split()) <= 2])
                    if len(wrong) == 2:
                        shown = sol[0].upper() + sol[1:] if item.startswith("___") else sol  # the gap opens the line: capital letter
                        gaps.append([lv, sg["id"], sg["title"], item, shown, wrong])

    src = (ROOT / "hoeren-data.js").read_text(encoding="utf-8")
    # each set: "level": "...", then its segments' "text"
    for block in re.split(r'\n"(?=[\w-]+": \{\n"title")', src):
        m = re.search(r'"level":\s*"([^"]+)"', block)
        lv = (m.group(1)[:2] if m else "B1")
        lv = lv if lv in LEVELS else "B1"
        for t in re.findall(r'"text":\s*"((?:[^"\\]|\\.)*)"', block):
            for s in sentences_of(json.loads('"' + t + '"')):
                add(s, lv, "Hörtext")

    for f in sorted((ROOT / "kurstagebuch" / "daten").glob("2*.js")):
        for t in re.findall(r'"de":\s*"((?:[^"\\]|\\.)*)"', f.read_text(encoding="utf-8")):
            for s in sentences_of(json.loads('"' + t + '"')):
                add(s, "A1", "Kurstagebuch")

    for s in [s for s in ALT if s not in seen]:
        print("ALT without a sentence (text changed or removed?):", s)

    for k in WRONG:
        if k not in used:
            print("WRONG without a gap (text changed or removed?):", k)

    by = {lv: sum(1 for p in puzzle if p[0] == lv) for lv in LEVELS}
    out = ROOT / "mini-data.js"
    out.write_text(
        "/* Generated by tools/make-mini-data.py – do not edit by hand.\n"
        "   puzzle: [level, source, blocks in the right order, other correct sentences?]  ·  gaps: [level, songId, song title, task with ___, solution, two wrong words] */\n"
        "window.DM = window.DM || {};\n"
        "DM.mini = " + json.dumps({"puzzle": puzzle, "gaps": gaps}, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"mini-data.js: {len(puzzle)} puzzle sentences {by}, {sum(1 for p in puzzle if len(p) > 3)} with other word orders, {len(gaps)} song gaps, {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
