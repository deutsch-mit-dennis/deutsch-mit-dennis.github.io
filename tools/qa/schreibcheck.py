#!/usr/bin/env python3
"""Fixed sentences for the own rules of "Text prüfen" (schreibcheck.js, learnerChecks): correct German must stay without a
report, typical learner mistakes must be found. Nothing is sent to LanguageTool, only the local rules run.

  richtig   correct sentences + every model text of sim/dtz*.js, sim/telc-b1*.js and every good/alt sentence of
            schreibtraining.js -> no report
  falsch    learner mistakes -> at least one report with the given word in message or suggestion
  brief     greeting / du-Sie checks for letters (extraChecks)

Usage (site served on :8765):  python3 tools/qa/schreibcheck.py [base_url]
Exit code 1 when a sentence behaves differently."""
import os, re, sys
try:
    from playwright.sync_api import sync_playwright
except ModuleNotFoundError:
    sys.exit("Python-Playwright fehlt: python3 -m pip install playwright && python3 -m playwright install chromium")

BASE = next((a for a in sys.argv[1:] if a.startswith("http")), "http://localhost:8765/")
GOOD = """Er wohnt Tür an Tür mit mir.
Wir reden von Mann zu Mann.
Ich gehe von Arzt zu Arzt.
Sie läuft von Schule zu Schule.
Es wird von Tag zu Tag besser.
Die Bänke sind neu. Viele Leute warten auf ihnen.
Die Kinder sitzen auf ihnen und warten.
Die Katze liegt auf ihm und wartet.
Die Leute sitzen auf ihnen und warten.
Der Hund liegt auf ihm und wartet auf sein Essen.
Ich warte auf sie.
Hier wohnen ich, meine Frau und zwei Kinder.
Heute kommen er, seine Mutter und mein Bruder.
Morgen gehe ich zum Arzt.
Morgen, ich gehe zum Arzt.
Gestern habe ich gearbeitet.
Ich warte auf Sie.
Wir warten auf Ihnen bekannte Personen.
Kannst du ihr helfen?
Hast du ihr geschrieben?
Könnt ihr kommen?
Hast ihr Auto gesehen?
Wie geht es ihr heute?
Ich habe Fieber und mein Sohn ist auch krank.
Ich habe gearbeitet und mein Chef war zufrieden.
Ich kaufe Brot und mein Mann kocht Suppe.
Ich habe Zeit, aber mein Bruder muss arbeiten.
Ich brauche Hilfe, denn mein Computer ist kaputt.
Wenn ihr Zeit habt, besucht uns.
Ich hoffe, dass ihr Zeit habt.
Wenn ihr Urlaub habt, fahrt ans Meer.
Sowohl mein Mann als auch ich arbeiten hier.
Weder mein Mann noch ich haben ein Auto.
Ich komme mit Kind.
Sie ist in Ausbildung.
Wir suchen eine Wohnung mit Küche.
Mein Mann und ich suchen eine Wohnung.
Meine Mutter und mein Vater leben hier.
Du und ich sind Freunde.
Der Kurs und die Prüfung kosten viel.
Können du und Anna kommen?
Tobias und ich heiraten.
Ich arbeite viel, und ich suche eine Wohnung.
Ist Ihr Angebot noch aktuell?
Wann ist Ihr Büro geöffnet?
Ich habe ihr geschrieben.
Gestern hat ihr Mann angerufen.
Leider hat Ihr Techniker nicht angerufen.
Ihr Angebot ist gut und hat mir gefallen.
Was hat ihr gefallen?
Ihr kommt morgen.
Was macht ihr heute?
Heute helfen ihr die Kinder.
Ich habe vor zwei Jahren die B1-Prüfung bestanden.
Ich habe vor drei Wochen einen Tisch bestellt.
Vor zwei Tagen ist mein Paket angekommen.
Ich weiß das, weil ich vor zwei Jahren die Prüfung bestanden habe.
Ich habe vor zwei Jahren die Schule beendet und arbeite jetzt.
Ich fahre mit Zug und Bus.
Hilfe gibt es nur mit Termin.
Der Aufzug ist wieder in Betrieb.
Das müssen Sie mir nicht in Rechnung stellen.
Es kommen viele Leute.
Es sind drei Zimmer.
Ich suche eine Wohnung mit Balkon.
Ich arbeite in Teilzeit.
Deshalb möchte ich einen Termin.
Leider kann ich nicht kommen.
Dann gehe ich nach Hause.
Trotzdem bin ich gekommen.
Danach haben wir gegessen.
Außerdem brauche ich einen Schlüssel.
Wenn ich Zeit habe, komme ich.
Ich weiß nicht, ob ich kommen kann.
Ich glaube, dass du recht hast.
Ich weiß nicht, ob ich kann oder nicht.
Er kommt später, weil er hat arbeiten müssen.
Sag mir, wenn du bereit bist.
Ich bin gestern nach Köln gefahren.
Ich habe das Auto gefahren.
Ich habe meine Schwester nach Köln gefahren.
Ich habe ihn zum Bahnhof gefahren.
Ich habe mich umgezogen.
Ich habe lange gearbeitet und bin dann gegangen.
Wir sind im Mai umgezogen.
Ich danke Ihnen für die Hilfe.
Ich danke dir.
Helfen Sie mir bitte.
Antworten Sie bitte bis Freitag.
Danken Sie Ihrem Kollegen.
Wir helfen Ihnen gern.
Gern antworte ich Ihnen.
Ich interessiere mich für Musik.
Ich interessiere mich in meiner Freizeit für Sport.
Ich warte auf dich.
Ich warte auf ihr Geschenk.
Ich warte auf ihre Antwort.
Wir warten auf Ihre Antwort.
Ich bin 5 Jahre hier.
Seit 5 Jahren wohne ich hier.
Nach zwei Tagen war alles fertig.
In drei Monaten beginnt der Kurs.
Ich bin seit 1 Jahr hier.
Der Kurs dauert drei Monate.
Mein Sohn ist acht Jahre alt.""".split("\n")
BAD = [("Ich heißen Dennis.", "heiße"), ("Die Menschen steht.", "stehen"), ("Morgen gehen ich.", "gehe"), ("Was machen ihr heute?", "macht"), ("Ihr kommen morgen.", "kommt"),
       ("Ich lerne Deutsch vor zwei Jahren.", "seit"), ("Ich bin vor zwei Jahren in Deutschland.", "seit"), ("Ich fahre mit Bus.", "mit dem"), ("Ich bin in Schule.", "in der"),
       ("Deshalb ich möchte einen Termin.", "Deshalb möchte ich"), ("Leider ich kann nicht kommen.", "Leider kann ich"), ("Wenn ich habe Zeit, komme ich.", "Nebensatz"), ("Ich lerne, weil ich möchte arbeiten.", "Nebensatz"),
       ("Ich habe gestern nach Köln gefahren.", "bin"), ("Ich habe nach Hause gegangen.", "bin"), ("Er hat zu Hause geblieben.", "ist"), ("Ich danke Sie.", "Ihnen"), ("Ich helfe dich.", "dir"),
       ("Ich warte auf dir.", "dich"), ("Ich interessiere mich in Musik.", "für"), ("Ich wohne hier seit 5 Jahre.", "Jahren"), ("Vor drei Monate war ich krank.", "Monaten"), ("Nach zwei Tage war alles fertig.", "Tagen"),
       ("Ich warte auf Ihnen.", "Sie"), ("Wir warten auf ihnen.", "sie"), ("Kannst ihr kommen?", "Könnt"), ("Morgen ich gehe zum Arzt.", "Morgen gehe ich"), ("Gestern ich habe gearbeitet.", "Gestern habe ich"),
       ("Heute kommen ich, aber meine Frau bleibt zu Hause.", "komme"), ("Ich warte auf Ihnen seit zwei Stunden.", "Sie"), ("Heute warten wir auf ihnen.", "sie"),
       ("Meine Frau wartet auf Ihnen.", "Sie"), ("Ich warte auf ihm.", "ihn"), ("Ich gehe zu Arzt.", "zum"), ("Ich komme von Arzt.", "vom"),
       ("Ich stehe an der Haltestelle und warte auf dir.", "dich"), ("Ich sitze hier und warte auf dir.", "dich"), ("Ich sitze im Café und warte auf Ihnen.", "Sie"), ("Ich stehe vor dem Kino und warte auf ihm.", "ihn"), ("Ich liege im Bett und warte auf dir.", "dich"), ("Ich saß im Park und wartete auf ihm.", "ihn"), ("Wir sitzen im Wartezimmer und warten auf Ihnen.", "Sie"), ("Er steht am Bahnhof und wartet auf ihr.", "sie"), ("Ich warte auf dir und stehe vor der Tür.", "dich")]
# text -> grammar topic of the one link below the list (None = no link)
TOPICS = [("Deshalb ich möchte einen Termin.", "wortstellung"), ("Ich lerne, weil ich möchte arbeiten.", "a2-weil-denn"), ("Wenn ich habe Zeit, komme ich.", "a2-dass-wenn"),
          ("Ich frage, ob ich kann am Montag kommen.", "b1-indirekte-fragen"), ("Was machen ihr heute?", "a1-praesens"), ("Die Menschen steht.", "a1-praesens"), ("Er hat zu Hause geblieben.", "a1-perfekt"),
          ("Ich lerne Deutsch vor zwei Jahren.", "zeitangaben"), ("Ich wohne hier seit 5 Jahre.", "zeitangaben"), ("Ich komme mit meine Schwester.", "a2-praepositionen-dativ-akkusativ"),
          ("Ich warte auf dir.", "b1-verben-praepositionen"), ("Ich interessiere mich in Musik.", "b1-verben-praepositionen"), ("Ich danke Sie.", "a2-kasus"), ("Das ist ein Wohnung.", "artikel-genus"),
          ("Ich spreche russisch.", "rechtschreibung"), ("Ich fahre mit Bus.", None), ("Ich komme morgen.", None),
          ("Ich danke Sie. Leider ich kann nicht kommen.", "wortstellung"), ("Leider ich kann nicht kommen. Ich danke Sie. Ich helfe dich.", "a2-kasus"),
          ("Wenn ich Zeit habe, lerne ich, weil ich möchte arbeiten.", "a2-weil-denn")]
BODY = "ich schreibe Ihnen, weil die Heizung in meiner Wohnung seit Montag kaputt ist. Es ist sehr kalt und wir haben kleine Kinder. Bitte schicken Sie schnell einen Techniker. Wann kann er kommen?"
END = "\nMit freundlichen Grüßen\nAmira Haddad"
LETTERS = [("Betreff und Anrede", "Betreff: Kaputte Heizung\nSehr geehrter Herr Becker,\n" + BODY + END, []),
           ("Adresse, Datum, Betreff, Anrede", "Amira Haddad\nGartenstraße 5\n45127 Essen\n\nEssen, 3. Mai\n\nKaputte Heizung\n\nSehr geehrte Damen und Herren,\n" + BODY + END, []),
           ("ohne Anrede", "Kaputte Heizung\n" + BODY + END, ["Anrede fehlt"]),
           ("ohne Anrede, Liebe Grüße", BODY + "\nLiebe Grüße\nAmira", ["Anrede fehlt"]),
           ("formell in Zeile 2, aber du", "Betreff: Heizung\nSehr geehrter Herr Becker,\n" + BODY + " Kannst du mir helfen?" + END, ["du oder Sie?"])]
JS_MODELS = """async () => {
  const out = [], add = (src, t) => { if (typeof t === 'string' && t.trim().length > 60) out.push([src, t.replace(/<[^>]+>/g, '')]); };
  const walk = (src, o) => { if (!o || typeof o !== 'object') return; for (const [k, v] of Object.entries(o)) { if (k === 'muster') { if (typeof v === 'string') add(src, v); else walkAll(src, v); } else walk(src, v); } };
  const walkAll = (src, o) => { if (typeof o === 'string') add(src, o); else if (o && typeof o === 'object') Object.values(o).forEach(v => walkAll(src, v)); };
  for (const id of ['dtz', 'dtz-2', 'dtz-3', 'telc-b1', 'telc-b1-2']) {
    await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/sim/' + id + '.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
    walk(id, (window.SIM || {})[id]);
  }
  return out; }"""


def training():
    src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "schreibtraining.js"), encoding="utf-8").read()
    out = []
    for good, alt in re.findall(r"good: '((?:[^'\\]|\\.)*)'(?:, alt: \[(.*?)\])?", src):
        out += [good] + re.findall(r"'((?:[^'\\]|\\.)*)'", alt)
    return [["schreibtraining", t] for t in out]


def main():
    bad, n = [], 0
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.route("**/api.languagetool.org/**", lambda r: r.abort())
        pg.goto(BASE + "#ueben/schreiben/B1")
        pg.wait_for_function("!!(window.DMSchreibcheck && DMSchreibcheck.learner)")
        run = lambda t: pg.evaluate("t => DMSchreibcheck.learner(t).then(l => l.map(o => ({ w: t.slice(o.offset, o.offset + o.length), m: o.message, r: (o.replacements[0] || {}).value || '' })))", t)
        for s in GOOD:
            for o in run(s):
                bad.append(f"richtig, aber gemeldet: {s} -> {o['w']}: {o['m']}")
        models = pg.evaluate(JS_MODELS) + training()
        if len(models) < 40:
            bad.append(f"nur {len(models)} Mustertexte gefunden")
        for src, t in models:
            for o in run(t):
                bad.append(f"Mustertext {src}: {o['w']}: {o['m']}")
        for s, want in BAD:
            hit = run(s)
            if not any(want in o["m"] or want in o["r"] for o in hit):
                bad.append(f"nicht gefunden: {s} (erwartet: {want}) {hit}")
        if len(run("Ich wohne hier seit 5 Jahre.")) != 1:
            bad.append("seit 5 Jahre: nicht genau eine Meldung")
        ids = set(pg.evaluate("() => fetch('/grammatik-data.js').then(r => r.text()).then(t => [...t.matchAll(/^\\s*id: \"([\\w-]+)\"/gm)].map(m => m[1]))"))
        for t, want in TOPICS:
            got = (pg.evaluate("t => DMSchreibcheck.topic(t)", t) or {}).get("id")
            if got != want or (want and want not in ids):
                bad.append(f"Regel-Link: {t} -> {got} statt {want}")
        for name, t, want in LETTERS:
            got = [h for h, _ in pg.evaluate("t => { const s = document.createElement('section'), a = document.createElement('textarea'); s.textContent = 'Brief schreiben'; s.append(a); document.querySelector('main').append(s); const r = DMSchreibcheck.letter(t, a).out; s.remove(); return r; }", t)]
            got = [g for g in got if g in ("Anrede fehlt", "Komma nach der Anrede", "du oder Sie?")]
            if got != want:
                bad.append(f"Brief „{name}“: {got} statt {want}")
        n = len(GOOD) + len(models) + len(BAD) + len(TOPICS) + len(LETTERS)
        b.close()
    print("\n".join(bad))
    print(f"schreibcheck: {n} Texte geprüft ({len(GOOD)} richtige Sätze, {len(models)} Mustertexte, {len(BAD)} Fehlersätze, {len(TOPICS)} Regel-Links, {len(LETTERS)} Briefe), {len(bad)} Problem(e)")
    sys.exit(1 if bad else 0)


main()
