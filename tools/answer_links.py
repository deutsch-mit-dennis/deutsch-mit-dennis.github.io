"""Links from section pages to the answer pages /antworten/<slug>/ (built by tools/make-answer-pages.py).

Used by make-share-pages.py, make-seo-pages.py and make-learn-pages.py. A link is only written when the
answer page exists, so the generators never produce broken links.
"""
import html
import os

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

ANSWERS = {  # slug -> short link text
    'dtz-pruefung-online-ueben': 'DTZ online üben – wie viele Punkte brauche ich?',
    'dtz-ergebnis-und-wiederholung': 'DTZ: Wann kommt das Ergebnis, was tun bei Nichtbestehen?',
    'dtz-schreiben-brief-muster': 'Den Brief im DTZ schreiben: Muster und Tipps',
    'leben-in-deutschland-test-kostenlos-ueben': 'Test „Leben in Deutschland“ kostenlos üben',
    'einbuergerung-deutschkenntnisse-test': 'Einbürgerung: Welche Deutschkenntnisse und welcher Test?',
    'telc-b1-modelltest-kostenlos': 'Kostenloser Modelltest telc Deutsch B1',
    'telc-b2-pruefung-ueben': 'telc Deutsch B2 kostenlos üben',
    'dtb-deutsch-test-fuer-den-beruf-ueben': 'Deutsch-Test für den Beruf (DTB B1/B2) üben',
    'unregelmaessige-verben-lernen': 'Unregelmäßige Verben lernen: haben oder sein?',
    'deutsch-diktat-online-ueben': 'Deutsch mit Diktaten üben',
    'deutsch-lernen-kostenlos-ohne-anmeldung': 'Kostenlos und ohne Anmeldung Deutsch lernen',
    'was-sind-sie-von-beruf': 'Was sind Sie von Beruf? So antwortest du',
    'dtb-b1-b2-ablauf': 'Wie läuft der DTB B1/B2 ab?',
    'uhrzeit-offiziell-inoffiziell': 'Uhrzeit offiziell und inoffiziell sagen',
    'indirekte-fragen-deutsch': 'Indirekte Fragen: Regel und Beispiele',
    'obwohl-trotzdem-deshalb-unterschied': 'obwohl, trotzdem, deshalb: Unterschied',
    'das-oder-dass-regel': 'das oder dass? Die Regel mit Probe',
    'dtz-oder-telc-b1-unterschied': 'DTZ oder telc B1: Was ist der Unterschied?',
    'wie-lange-dauert-der-dtz': 'Wie lange dauert der DTZ?',
    'dtz-muendliche-pruefung-ablauf': 'Mündliche DTZ-Prüfung: Ablauf und Tipps',
    'akkusativ-oder-dativ': 'Akkusativ oder Dativ? Der Unterschied',
    'hoerverstehen-b1-ueben': 'Hörverstehen B1 üben: so geht es',
    'bewerbung-auf-deutsch-schreiben': 'Bewerbung auf Deutsch schreiben',
    'lid-fragen-anzahl-und-bestehen': 'Leben in Deutschland: Wie viele Fragen richtig?',
    'einbuergerungstest-kosten': 'Was kostet der Einbürgerungstest?',
    'telc-b1-punkte-bestehen': 'telc B1: Wie viele Punkte zum Bestehen?',
    'dtz-punkte-b1-bestehen': 'DTZ: Wie viele Punkte für B1?',
    'telc-b1-kosten-und-wiederholung': 'telc B1: Kosten und Wiederholung',
    'wer-braucht-keinen-einbuergerungstest': 'Wer braucht keinen Einbürgerungstest?',
    'lid-test-mitbringen-und-ergebnis': 'LiD-Test: Was mitbringen, wann kommt das Ergebnis?',
    'dtz-anmeldung-und-termine': 'DTZ: Anmeldung und Termine',
    'dtz-brief-wie-viele-woerter': 'DTZ-Brief: Wie viele Wörter?',
    'typische-fehler-brief-b1': 'Typische Fehler im B1-Brief finden',
    'telc-b1-brief-schreiben': 'telc B1: E-Mail schreiben und Bewertung',
    'telc-b1-muendliche-pruefung-ablauf': 'telc B1: Ablauf der mündlichen Prüfung',
    'telc-b2-ergebnis-und-wiederholung': 'telc B2: Ergebnis und Wiederholung',
    'deutsche-vokabeln-lernen-karteikarten': 'Deutsche Vokabeln lernen: so klappt es',
    'wortstellung-deutscher-satz': 'Wo steht das Verb im deutschen Satz?',
}
# exam / section id -> matching answer pages
TOPIC = {
    'dtz': ['dtz-pruefung-online-ueben', 'dtz-punkte-b1-bestehen', 'wie-lange-dauert-der-dtz', 'dtz-muendliche-pruefung-ablauf', 'dtz-ergebnis-und-wiederholung',
            'dtz-schreiben-brief-muster', 'dtz-brief-wie-viele-woerter', 'typische-fehler-brief-b1', 'dtz-anmeldung-und-termine', 'dtz-oder-telc-b1-unterschied'],
    'lid': ['leben-in-deutschland-test-kostenlos-ueben', 'lid-fragen-anzahl-und-bestehen', 'einbuergerungstest-kosten', 'einbuergerung-deutschkenntnisse-test', 'wer-braucht-keinen-einbuergerungstest', 'lid-test-mitbringen-und-ergebnis'],
    'telc-b1': ['telc-b1-modelltest-kostenlos', 'telc-b1-punkte-bestehen', 'telc-b1-kosten-und-wiederholung', 'telc-b1-brief-schreiben', 'typische-fehler-brief-b1', 'telc-b1-muendliche-pruefung-ablauf', 'dtz-oder-telc-b1-unterschied', 'hoerverstehen-b1-ueben'],
    'telc-b2': ['telc-b2-pruefung-ueben', 'telc-b2-ergebnis-und-wiederholung'],
    'dtb-b1': ['dtb-deutsch-test-fuer-den-beruf-ueben', 'dtb-b1-b2-ablauf'],
    'dtb-b2': ['dtb-deutsch-test-fuer-den-beruf-ueben', 'dtb-b1-b2-ablauf'],
    'pruefung': ['dtz-pruefung-online-ueben', 'dtz-punkte-b1-bestehen', 'dtz-ergebnis-und-wiederholung', 'leben-in-deutschland-test-kostenlos-ueben',
                 'lid-fragen-anzahl-und-bestehen', 'einbuergerungstest-kosten', 'einbuergerung-deutschkenntnisse-test', 'telc-b1-punkte-bestehen',
                 'telc-b1-modelltest-kostenlos', 'telc-b2-pruefung-ueben', 'dtb-deutsch-test-fuer-den-beruf-ueben', 'dtb-b1-b2-ablauf', 'dtz-schreiben-brief-muster',
                 'wie-lange-dauert-der-dtz', 'dtz-muendliche-pruefung-ablauf', 'dtz-oder-telc-b1-unterschied', 'dtz-anmeldung-und-termine',
                 'wer-braucht-keinen-einbuergerungstest', 'telc-b1-muendliche-pruefung-ablauf', 'telc-b2-ergebnis-und-wiederholung'],
    'a1-perfekt': ['unregelmaessige-verben-lernen'],
    'b1-praeteritum': ['unregelmaessige-verben-lernen'],
    'bewerbung': ['bewerbung-auf-deutsch-schreiben'],
    'diktat': ['deutsch-diktat-online-ueben'],
    'berufe': ['was-sind-sie-von-beruf', 'bewerbung-auf-deutsch-schreiben'],
    'hoeren': ['hoerverstehen-b1-ueben'],
    'uhrzeit': ['uhrzeit-offiziell-inoffiziell'],
    'b1-indirekte-fragen': ['indirekte-fragen-deutsch'],
    'b1-obwohl-trotzdem': ['obwohl-trotzdem-deshalb-unterschied'],
    'rechtschreibung': ['das-oder-dass-regel'],
    'wortstellung': ['wortstellung-deutscher-satz'],
    'a1-fragen': ['wortstellung-deutscher-satz', 'indirekte-fragen-deutsch'],
    'a2-weil-denn': ['wortstellung-deutscher-satz'],
    'a2-dass-wenn': ['wortstellung-deutscher-satz'],
    'karteikarten': ['deutsche-vokabeln-lernen-karteikarten'],
    'kurs': ['deutsch-lernen-kostenlos-ohne-anmeldung', 'deutsche-vokabeln-lernen-karteikarten'],
    'a2-kasus': ['akkusativ-oder-dativ'],
    'a2-praepositionen-dativ-akkusativ': ['akkusativ-oder-dativ'],
}


def exists(slug=''):
    return os.path.exists(os.path.join(R, 'antworten', *([slug] if slug else []), 'index.html'))


def answer_html(topic, lead='Kurz erklärt'):
    """<p>Kurz erklärt: <a>…</a> · <a>…</a></p> for a topic (empty string when no answer page exists)."""
    # exam ids with a suffix (dtz-2, telc-b1-3 …) use the topic of the exam
    key = next((k for k in TOPIC if topic == k or topic.startswith(k + '-')), topic)
    links = [f'<a href="/antworten/{s}/">{html.escape(ANSWERS[s])}</a>' for s in TOPIC.get(key, []) if exists(s)]
    if not links:
        return ''
    more = ' · <a href="/antworten/">Alle Antworten</a>' if exists() else ''
    return f'<p>{lead}: ' + ' · '.join(links) + more + '</p>\n'


# --- paid-package hint at the end of an answer page (one calm box, internal link only) ---
# slug -> package id in site-data.js (DM.packages). Pages without a sensible match get no box.
PACKAGE_FOR = {
    'dtz-schreiben-brief-muster': 'dtz-schreiben-20-briefe',
    'dtz-pruefung-online-ueben': 'dtz-komplettpaket',
    'dtz-ergebnis-und-wiederholung': 'dtz-komplettpaket',
    'leben-in-deutschland-test-kostenlos-ueben': 'lid-lernheft',
    'einbuergerung-deutschkenntnisse-test': 'lid-lernheft',
    'dtb-deutsch-test-fuer-den-beruf-ueben': 'b2-beruf-redemittel',
    'dtb-b1-b2-ablauf': 'b2-beruf-redemittel',
    'wie-lange-dauert-der-dtz': 'dtz-komplettpaket',
    'dtz-brief-wie-viele-woerter': 'dtz-schreiben-20-briefe',
    'dtz-anmeldung-und-termine': 'dtz-komplettpaket',
    'lid-test-mitbringen-und-ergebnis': 'lid-lernheft',
    'dtz-muendliche-pruefung-ablauf': 'dtz-sprechen-schreiben-8',
    'dtz-punkte-b1-bestehen': 'dtz-komplettpaket',
    'lid-fragen-anzahl-und-bestehen': 'lid-lernheft',
    'einbuergerungstest-kosten': 'lid-lernheft',
}
_PKG = None


def _packages():
    global _PKG
    if _PKG is None:
        import json
        import subprocess
        out = subprocess.run(['node', '-e', "global.window={};require('./site-data.js');console.log(JSON.stringify(window.DM.packages))"],
                             cwd=R, capture_output=True, text=True)
        _PKG = {k['id']: k for k in json.loads(out.stdout)}
    return _PKG


def _pdf_icon():
    """The blue PDF sheet of the shop – the same drawing as KIND.pdf in site.js (one source)."""
    import re
    m = re.search(r"pdf: \['PDF-Datei', 'per E-Mail', '(.+?)'\]", open(os.path.join(R, 'site.js'), encoding='utf-8').read())
    return f'<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true" focusable="false">{m.group(1)}</svg>' if m else ''


def package_box(slug):
    """HTML box for the answer page <slug>, or '' (no mapping / package missing / data incomplete). Facts only from site-data.js."""
    k = _packages().get(PACKAGE_FOR.get(slug, ''))
    if not k or not k.get('price') or not k.get('pages'):
        return ''
    import re
    first = re.split(r'(?<=[.!?])\s+', k['desc'].strip())[0]
    e = html.escape
    return (f'<aside class="pkgbox" aria-label="Passende PDF-Datei"><p class="pkgbox-k">{_pdf_icon()}PDF-Datei per E-Mail</p>'
            f'<h2>{e(k["title"])}</h2><p>{e(first)}</p>'
            f'<p class="small">{k["pages"]} Seiten · {e(k["price"])}</p>'
            f'<p><a class="pkgbox-a" href="/lernpakete/{e(k["id"])}/">Infos und kaufen</a></p></aside>')
