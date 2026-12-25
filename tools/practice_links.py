"""„Weiter üben“ links under the exam pages /pruefungsinfo/<id>/ and /vorbereitung/<id>/ (2026-12-21).

Fixed table: exam id -> practice pages (model tests, 30-day plan, word cards, writing, matching PDF package).
Like answer_links.py: a link is only written when the target page exists, a page never links to itself.
Teacher packages get one small extra line (they had a single inbound link before).
"""
import html
import os

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

PRACTICE = {
    'dtz': [('/simulation/dtz-2/', 'DTZ-Modelltest 2'),
            ('/dtz-30-tage/', 'DTZ in 30 Tagen: Lernplan'), ('/dtz-woerter/', 'DTZ-Wörter nach Themen'),
            ('/dtz-schreiben/', 'Brief schreiben: Musterbriefe'),
            ('/bild/', 'Bild beschreiben: Beispiele und Redemittel'), ('/spiele/planen/', 'Sprechen Teil 3: gemeinsam planen'),
            ('/lernpakete/dtz-komplettpaket/', 'DTZ-Komplettpaket (PDF)')],
    'lid': [('/simulation/lid/', 'Testsimulation: 33 Fragen mit Uhr'), ('/lid/fragen/', 'Alle Fragen mit Antworten'),
            ('/lernpakete/lid-lernheft/', 'Lernheft „Leben in Deutschland“ (PDF)')],
    'telc-b1': [('/simulation/telc-b1/', 'Modelltest telc B1'), ('/simulation/telc-b1-2/', 'Modelltest telc B1 (2)'),
                ('/b1-30-tage/', 'B1 in 30 Tagen: Lernplan'), ('/b1-woerter/', 'B1-Wörter nach Prüfungsthemen'),
                ('/hoeren/', 'Hörverstehen üben')],
    'telc-b2': [('/simulation/telc-b2/', 'Modelltest telc B2'), ('/simulation/telc-b2-2/', 'Modelltest telc B2 (2)'),
                ('/b2-30-tage/', 'B2 in 30 Tagen: Lernplan'), ('/b2-woerter/', 'B2-Wörter nach Prüfungsthemen'),
                ('/sprachbausteine/', 'Sprachbausteine üben'), ('/telc-b2-sprechen/', 'Sprechen telc B2')],
    'dtb-b1': [('/simulation/dtb-b1-2/', 'DTB-B1-Modelltest 2'), ('/simulation/dtb-b1-3/', 'DTB-B1-Modelltest 3'),
               ('/b1-30-tage/', 'B1 in 30 Tagen: Lernplan'), ('/b1-woerter/', 'B1-Wörter nach Prüfungsthemen'),
               ('/hoeren/beruf/', 'Hören im Beruf')],
    'dtb-b2': [('/simulation/dtb-b2-2/', 'DTB-B2-Modelltest 2'), ('/b2-30-tage/', 'B2 in 30 Tagen: Lernplan'),
               ('/b2-woerter/', 'B2-Wörter nach Prüfungsthemen'), ('/sprachbausteine/', 'Sprachbausteine üben'),
               ('/lernpakete/b2-beruf-redemittel/', 'Redemittel B2 Beruf (PDF)'), ('/lernpakete/b2-wiederholer/', 'B2-Wiederholer-Paket (PDF)')],
}
PRACTICE['dtb-digital'] = PRACTICE['dtb-b2']
TEACHERS = {
    'dtz': [('/lernpakete/lehrer-sprechen-dtz/', 'Sprechen DTZ'), ('/lernpakete/lehrer-briefe-dtz/', 'Briefe DTZ'),
            ('/lernpakete/lehrer-hoeren-lesen-dtz/', 'Hören und Lesen DTZ'), ('/lernpakete/bild-beschreiben-20-bilder/', '20 Bilder beschreiben')],
    'dtb-b2': [('/lernpakete/lehrer-briefe-dtb-b2/', 'E-Mails im Beruf DTB B2')],
    'hub': [('/lernpakete/lehrerpaket-16-stunden/', '16 Unterrichtsstunden A1–A2'), ('/lernpakete/lehrer-sprechen-dtz/', 'Sprechen DTZ'),
            ('/lernpakete/lehrer-briefe-dtz/', 'Briefe DTZ'), ('/lernpakete/lehrer-hoeren-lesen-dtz/', 'Hören und Lesen DTZ'),
            ('/lernpakete/lehrer-briefe-dtb-b2/', 'E-Mails im Beruf DTB B2')],
}


def _ok(href, here):
    return href != here and os.path.exists(os.path.join(R, href.strip('/'), 'index.html'))


def _links(items, here):
    return ' · '.join(f'<a href="{h}">{html.escape(t)}</a>' for h, t in items if _ok(h, here))


def practice_html(exam, here=''):
    """<p> "Weiter üben" + optional teacher line for one exam id (empty string if nothing exists)."""
    out = ''
    links = _links(PRACTICE.get(exam, []), here)
    if links:
        out += f'<p><b>Weiter üben:</b> {links}</p>\n'
    t = _links(TEACHERS.get(exam, []), here)
    if t:
        out += f'<p class="small">Für Lehrkräfte: {t}</p>\n'
    return out
