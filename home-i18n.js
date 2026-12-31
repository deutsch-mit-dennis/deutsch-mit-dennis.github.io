/* Start page help in the learner's own language (short UI texts only, German stays the learning language).
   Texts: 9 languages – de (original), en, uk, ru, ar, fa, tr, es, it. This is THE language list of the site
   (help widget, Erste Schritte and ui-i18n.js use the same one). Please have native speakers check them before big campaigns.
   Used by site.js (home): elements with data-i18n="key" are replaced; the choice is stored in localStorage "dmd.lang".
   The rest of the site (navigation, buttons, instructions) gets small glosses under the German text: ui-i18n.js. */
(function () {
  "use strict";
  const DM = (window.DM = window.DM || {});
  const LANGS = [
    ["de", "Deutsch"],
    ["en", "English"],
    ["uk", "Українська"],
    ["ru", "Русский"],
    ["ar", "العربية"],
    ["fa", "فارسی"],
    ["tr", "Türkçe"],
    ["es", "Español"],
    ["it", "Italiano"],
  ];
  const RTL = ["ar", "fa"];
  const D = {
    de: {
      lvl_q: "Wie gut ist dein Deutsch?",
      lvl_hint: "Tippe auf dein Niveau. Dann startet dein Kurs – Schritt für Schritt.",
      lv_a0: "Ich fange an",
      lv_a1: "Erste Sätze",
      lv_a2: "Alltag",
      lv_b1: "Gespräche",
      lv_b2: "Beruf",
      lvl_unk: "Ich weiß es nicht",
      go_start: "Jetzt starten",
      go_lessons: "Lektionen öffnen",
      go_cont: "Weitermachen",
      free: "Kostenlos · A0 bis C1 · ohne Anmeldung",
      paths_h: "Wähle deinen Weg",
      games_h: "Spiele zum Üben",
      lang_h: "Hilfe in deiner Sprache",
      chal_l: "Tages-Challenge",
      hello_l: "Dennis in deiner Sprache",
      lp_h: "Deine Wege",
      d3_kicker: "Neu: Deutsch mit Dennis in 3D",
      d3_h: "Mein Lernschreibtisch",
      d3_intro: "Klick auf einen Gegenstand – er öffnet sich auf der ganzen Seite. Laptop und Heft klappen auf!",
      d3_hint: "Neu hier? Ich zeige dir alles in 1 Minute.",
      d3_tour: "Tour mit Dennis starten",
      d3_classic: "Normale Ansicht",
      d3_level: "Dein Niveau",
      ch_laptop: "Lektionen",
      ch_kopfhoerer: "Hören",
      ch_buecher: "Lesen",
      ch_mikrofon: "Sprechen",
      ch_heft: "Mein Heft",
      ch_gamepad: "Lernspiele",
      ch_pruefung: "Prüfung",
      ch_globus: "Leben in Deutschland",
      ch_shop: "Bücher & Lernpakete",
      ch_tasse: "Pause",
      ch_radio: "Lieder",
      d3_min: "Fenster verkleinern",
      d3_restore: "Fenster wieder öffnen",
      ch_zettel: "Tages-Challenge",
      next_step: "Dein nächster Schritt",
      kurs_start: "Kurs {lv} starten",
      kurs_cont: "Weiter im Kurs {lv}",
      all_mat: "Alle Materialien {lv}",
      course_of: "Kurs {lv}: Schritt {n} von {total}",
      test_l: "Einstufungstest – 5 Minuten",
      test_hint: "Du kennst dein Niveau nicht? Mach den kurzen Test.",
      more_h: "Mehr entdecken",
      music_go: "Lieder abspielen",
      music_sub: "Alle Lieder am Stück – startet sofort",
      music_lv: "Nur ein Niveau:",
      music_pdf: "Liedtexte + Aufgaben als PDF",
      music_note: "„Musik hören“ lädt den Player von Suno. Dabei geht deine IP-Adresse an Suno.",
      free2: "Kostenlos · ohne Anmeldung",
      tiles_h: "Was möchtest du machen?",
      tile_music: "Musik hören",
      tile_music_s: "Lieder zum Mitsingen",
      tile_learn: "Lernen",
      tile_learn_s: "Kurs Schritt für Schritt",
      tile_practice: "Üben",
      tile_practice_s: "Grammatik, Diktat, Schreiben",
      tile_play: "Spielen",
      tile_play_s: "Lino, Mikula und mehr",
      tile_exam: "Prüfung",
      tile_exam_s: "DTZ · telc · Beruf · Einbürgerung",
      tile_read: "Lesen",
      tile_read_s: "16 Bücher mit Geschichten",
      trust: "Dennis – Deutschlehrer, DTZ- und telc-Prüfer",
      trust_l: "Über mich",
      pkg_l: "Lernmaterial kaufen",
      pkg_pdf: "PDF-Dateien",
      pkg_book: "Gedruckte Bücher",
      change_lv: "Niveau ändern",
      errors_l: "Meine Fehler wiederholen",
      errors_n: "{n} Fehler wiederholen",
      words_1: "{n} Wort wiederholen",
      words_n: "{n} Wörter wiederholen",
      backup_l: "Lernstand sichern",
      back_h: "Schön, dass du wieder da bist!",
      back_s: "Zum Warmwerden: {n} kurze Aufgaben",
      daily_h: "3 Fragen für heute",
      daily_s: "1 Minute: Lied, Leben in Deutschland, Verben",
      daily_s1: "1 Minute: Lied, Artikel, Verben",
    },
    // en, uk, ru, ar, fa, tr, es, it: home-i18n-more.js (loaded on demand, see DM.hi18nMerge below)
  };
  const KEY = "dmd.lang";
  const CODES = LANGS.map((l) => l[0]);
  const known = (l) => CODES.indexOf(l) > -1;
  function read() {
    try {
      const v = localStorage.getItem(KEY);
      if (v && known(v)) return v;
    } catch (_) {}
    return null;
  }
  // browser language that the site could explain in (first match in navigator.languages; "de" first = none).
  // It is NOT switched on by itself any more: ui-i18n.js asks once with a small banner (Ja = same as the 🌐 menu).
  function detect() {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "de"]).map((x) => String(x || "").slice(0, 2).toLowerCase());
    const n = list.find((x) => known(x));
    return n && n !== "de" ? n : "";
  }
  // ?hl=ru from the static landing pages: remember it like a choice in the 🌐 menu
  try {
    const hl = new URLSearchParams(location.search).get("hl");
    if (hl && known(hl)) {
      localStorage.setItem(KEY, hl);
      if (hl !== "de") localStorage.setItem("dmd.eslang", hl);
      // drop the parameter, otherwise a reload would undo a later choice in the menu
      const u = new URL(location.href);
      u.searchParams.delete("hl");
      history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    }
  } catch (_) {}
  let cur = read() || "de";
  const t = (k, l) => (D[l || cur] && D[l || cur][k]) || D.de[k] || "";
  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      let txt = t(el.dataset.i18n);
      if (txt && el.dataset.n != null) txt = txt.replace("{n}", el.dataset.n);
      if (txt && el.textContent !== txt) el.textContent = txt;
      el.lang = cur;
    });
    root.querySelectorAll("[data-i18n-dir]").forEach((el) => {
      el.dir = RTL.indexOf(cur) > -1 ? "rtl" : "ltr";
    });
    root.querySelectorAll("[data-lang-set]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.langSet === cur));
    });
  }
  // the other languages arrive with home-i18n-more.js (lazy.js group "i18n"); until then t() falls back to German
  function merge() {
    const M = DM.hi18nMore || {};
    CODES.forEach((l) => {
      if (M[l] && !D[l]) D[l] = M[l];
    });
    if (cur !== "de" && D[cur]) apply(document);
  }
  function more() {
    if (cur === "de" || D[cur] || !window.DMLazy) return;
    window.DMLazy.group("i18n").then(merge, () => {});
  }
  function set(l) {
    if (!known(l)) return;
    cur = l;
    try {
      localStorage.setItem(KEY, l);
    } catch (_) {}
    apply(document);
    more();
    document.dispatchEvent(new CustomEvent("dm:lang")); // site.js: shop page puts the matching book edition first
  }

  /* Greeting of Dennis in seven languages (text for the #hallo page and for the voice recording). Please have native speakers check. */
  DM.hallo = [
    ["uk", "Українська", "Привіт, я Деніс, твій викладач німецької. На цьому сайті ти безкоштовно вивчаєш німецьку крок за кроком. Натисни свій рівень на головній сторінці, і я покажу тобі перший крок. Ти впораєшся. Успіхів!"],
    ["ru", "Русский", "Привет, я Деннис, твой учитель немецкого. На этом сайте ты бесплатно учишь немецкий шаг за шагом. Нажми на свой уровень на главной странице, и я покажу тебе первый шаг. У тебя всё получится. Удачи!"],
    ["ar", "العربية", "مرحباً، أنا دينيس، مدرّسك للغة الألمانية. في هذا الموقع تتعلّم الألمانية مجاناً خطوة بعد خطوة. اضغط على مستواك في الصفحة الرئيسية وسأريك الخطوة الأولى. أنت قادر على ذلك. بالتوفيق!"],
    ["fa", "فارسی", "سلام، من دنیس هستم، معلم زبان آلمانی تو. در این سایت رایگان و قدم به قدم آلمانی یاد می‌گیری. در صفحهٔ اصلی روی سطح خودت بزن تا قدم اول را نشانت بدهم. تو می‌توانی. موفق باشی!"],
    ["tr", "Türkçe", "Merhaba, ben Dennis, Almanca öğretmenin. Bu sitede Almancayı ücretsiz ve adım adım öğrenirsin. Ana sayfada seviyene dokun, sana ilk adımı göstereyim. Başarabilirsin. Bol şans!"],
    ["es", "Español", "Hola, soy Dennis, tu profesor de alemán. En esta página aprendes alemán gratis, paso a paso. Toca tu nivel en la página de inicio y te muestro el primer paso. Tú puedes. ¡Mucho éxito!"],
    ["it", "Italiano", "Ciao, sono Dennis, il tuo insegnante di tedesco. Su questo sito impari il tedesco gratis, passo dopo passo. Tocca il tuo livello nella pagina iniziale e ti mostro il primo passo. Ce la farai. Buona fortuna!"],
  ];
  /* Right-to-left help (ar, fa): German words, times and numbers inside an Arabic/Persian text are isolated as
     left-to-right runs, so "9:30 = halb zehn" or "0176 38 42 15" keep their order and stay where they belong.
     iso(text, lang) marks each run with the invisible Unicode isolates LRI … PDI (works in text, attributes and CSS
     content); html(escapedHtml) turns these marks into <bdi dir="ltr" lang="de"> (numbers only: no lang).
     Other languages: text is returned unchanged. */
  const LRI = "⁦",
    PDI = "⁩";
  // a run ends at a sentence end (". ", not after "z.B.") – the next German sentence becomes its own run, in right-to-left order
  const RUN = /[\p{Script=Latin}0-9](?:(?:[\p{Script=Latin}0-9 ,:;=+\-–—\/×·'’%&()]|\.(?!\s)|\u0002 (?=[\p{Script=Latin}0-9]))*[\p{Script=Latin}0-9])?/gu;
  // the full stop after a single letter ("z. B.") is marked first (same length) – no lookbehind: Safari before 16.4 could not read the file
  const ABBR = /(^|[^\p{L}])(\p{L})\.(?= [\p{Script=Latin}0-9])/gu;
  const OPEN = "„‚“\"",
    CLOSE = "“”‘’\"»«)";
  function iso(text, l) {
    if (typeof text !== "string" || RTL.indexOf(l) < 0 || text.indexOf(LRI) > -1) return text;
    let out = "",
      last = 0,
      m;
    const marked = text.replace(ABBR, "$1$2\u0002");
    RUN.lastIndex = 0;
    while ((m = RUN.exec(marked))) {
      let a = m.index,
        b = a + m[0].length;
      // sentence marks that belong to a quoted German sentence: «Wie bitte?» / „Guten Tag.“
      const tail = /^ ?[.?!…]+/.exec(text.slice(b));
      if (tail && CLOSE.indexOf(text.charAt(b + tail[0].length)) > -1 && text.charAt(b + tail[0].length)) b += tail[0].length;
      // German quotes around the run travel with it („eins Uhr“)
      if (a > 0 && OPEN.indexOf(text.charAt(a - 1)) > -1 && "“”‘\"".indexOf(text.charAt(b)) > -1 && text.charAt(b)) {
        a--;
        b++;
      }
      if (a < last) a = last;
      out += text.slice(last, a) + LRI + text.slice(a, b) + PDI;
      last = b;
      RUN.lastIndex = b;
    }
    return last ? out + text.slice(last) : text;
  }
  const html = (s) =>
    typeof s === "string" && s.indexOf(LRI) > -1
      ? s.replace(/⁦([^⁦⁩]*)⁩/g, (m, c) => '<bdi dir="ltr"' + (/\p{Script=Latin}/u.test(c) ? ' lang="de"' : "") + ">" + c + "</bdi>")
      : s;
  const plain = (s) => String(s == null ? "" : s).replace(/[⁦-⁩]/g, "");
  DM.bidi = { iso, html, plain, rtl: (l) => RTL.indexOf(l) > -1 };
  DM.hi18n = { langs: LANGS, t, apply, set, get: () => cur, chosen: read, detect };
  DM.hi18nMerge = merge;
  if (DM.hi18nMore) merge();
})();
