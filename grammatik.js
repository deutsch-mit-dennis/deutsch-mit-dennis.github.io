/* Grammar trainer = home area "Üben": #grammatik (overview by theme), #grammatik/<id> (rule page), #grammatik/<id>/ueben (round of 10 items).
   Data: grammatik-data.js (window.DMGrammatik). Both files are loaded lazily for the route "grammatik" (lazy.js).
   Progress: DM.store.grammatik = { [id]: { seen, best, rounds, mastered: { itemIndex: n } } }
     seen = 1 once the topic was opened, best = best round result in percent (topic is done at >= 80),
     rounds = finished rounds, mastered[i] = correct answers in a row for item i (0 after a mistake).
   Wrong answers go to the mistakes notebook (DMFehler.add). */
(() => {
  const DM = (window.DM = window.DM || {});
  const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
  /* Practice area "Üben": topics grouped by grammar theme, never by level.
     Level is only used to sort easy -> hard inside a theme. Ids that are missing
     in the data are skipped; topics without a theme land in the last group. */
  const THEMES = [
    { key: "verben", name: "Verben", ids: ["a1-praesens", "a1-haben-sein", "a1-trennbare-verben", "a1-modalverben", "a1-imperativ", "a2-trennbare-verben", "a2-reflexive-verben", "b1-konjunktiv2", "b1-passiv"] },
    { key: "zeiten", name: "Zeiten: gestern, heute, morgen", ids: ["uhrzeit", "zeitangaben", "a1-perfekt", "a2-praeteritum-war-hatte", "futur", "b1-praeteritum", "plusquamperfekt"] },
    { key: "artikel", name: "Artikel, Nomen und Fälle", ids: ["artikel-genus", "personalpronomen", "a1-plural", "a1-possessiv", "a2-kasus", "b1-genitiv", "a2-komposita"] },
    { key: "praep", name: "Präpositionen", ids: ["a1-lokale-praepositionen", "a2-praepositionen-dativ-akkusativ", "a2-wechselpraepositionen", "b1-verben-praepositionen"] },
    { key: "fragen", name: "Fragen und Nein sagen", ids: ["a1-fragen", "a1-negation", "b1-indirekte-fragen"] },
    { key: "saetze", name: "Sätze bauen und verbinden", ids: ["wortstellung", "a1-konnektoren", "a2-dass-wenn", "a2-weil-denn", "b1-als-wenn", "b1-relativsatz", "b1-um-zu-damit", "infinitiv-zu", "b1-obwohl-trotzdem", "b2-zweiteilige-konnektoren"] },
    { key: "adj", name: "Adjektive und Vergleiche", ids: ["a2-komparativ", "a2-adjektivendungen", "b2-partizipialattribute"] },
    { key: "schreiben", name: "Richtig schreiben", ids: ["rechtschreibung"] },
    { key: "profi", name: "Für Fortgeschrittene", ids: ["b2-indirekte-rede", "b2-nominalisierung", "b2-passiv-modalverb", "c1-subjektive-modalverben", "c1-bedingung-ohne-wenn", "c1-partizipialsaetze"] },
  ];
  const themeOf = (id) =>
    K.own ? { key: "beruf", name: K.name, ids: [] } :
    THEMES.find((th) => th.ids.includes(id)) || THEMES[THEMES.length - 1];
  const lvRank = (t) => {
    const i = LEVELS.indexOf(t.level);
    return i < 0 ? LEVELS.length : i;
  };
  /* topics of a theme, easy -> hard (level, then order in the data file) */
  const themeTopics = (th) => {
    const T = topics();
    return T.filter((t) => K.own || themeOf(t.id) === th).sort(
      (a, b) => lvRank(a) - lvRank(b) || T.indexOf(a) - T.indexOf(b),
    );
  };
  const ROUND = 10,
    PASS = 80;
  /* The same trainer runs two areas: grammar (#grammatik) and topics of the vocational course B2 (#beruf-b2, data: beruf-b2-data.js).
     K = active area: route, progress store, data and the labels that differ. Set in the route handlers at the end. */
  const AREA = {
    grammatik: { route: "grammatik", name: "Grammatik", src: "Grammatik: ", data: () => window.DMGrammatik || [], rule: "Die Regel", ex: "Beispiele", toRule: "Zur Regel", low: "Lies die Regel noch einmal. Dann übe weiter." },
    beruf: { route: "beruf-b2", name: "Deutsch im Beruf B2", src: "Beruf B2: ", data: () => window.DMBerufB2 || [], rule: "Darum geht es", ex: "Nützliche Sätze", toRule: "Zum Thema", low: "Lies die Wörter und Sätze noch einmal. Dann übe weiter.", own: true },
  };
  let K = AREA.grammatik;
  const topics = () => K.data();
  const esc = (s) =>
    DM.esc
      ? DM.esc(s)
      : String(s ?? "").replace(
          /[&<>"']/g,
          (c) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[c],
        );
  const mark = (s) => esc(s).replace(/\*([^*]+)\*/g, "<mark>$1</mark>");
  const plain = (s) => String(s).replace(/\*/g, "");
  const $ = (s, r = document) => r.querySelector(s);
  const shuffle = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* ---------- progress ---------- */
  let fallback = {};
  const all = () => {
    const s = DM.store || fallback;
    return (s[K.route] ||= {});
  };
  const prog = (id) => {
    const g = all();
    const p = (g[id] ||= { seen: 0, best: 0, rounds: 0, mastered: {} });
    p.mastered ||= {};
    return p;
  };
  const peek = (id) =>
    all()[id] || { seen: 0, best: 0, rounds: 0, mastered: {} };
  const save = () => {
    try {
      DM.save && DM.save();
    } catch {
      /* private mode */
    }
  };
  const isDone = (id) => (peek(id).best || 0) >= PASS;
  const sure = (t) =>
    t.items.filter((_, i) => (peek(t.id).mastered || {})[i] > 0).length;

  /* ---------- small view helpers ---------- */
  const say = (text, label = "", key = "") =>
    `<button type="button" class="dm-btn dm-btn-quiet dm-speak gr-say" data-gr-say="${esc(plain(text))}"${key ? ` data-gr-key="${esc(key)}"` : ""} aria-label="Vorlesen: ${esc(plain(text))}"><span aria-hidden="true">🔊</span>${label ? " " + esc(label) : ""}</button>`;
  const ring = (pct, done) => {
    const r = 17,
      c = 2 * Math.PI * r,
      off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return `<span class="gr-ring${done ? " is-done" : ""}" aria-hidden="true"><svg viewBox="0 0 44 44" width="44" height="44"><circle cx="22" cy="22" r="${r}" class="gr-ring-bg"/><circle cx="22" cy="22" r="${r}" class="gr-ring-fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 22 22)"/></svg><b>${done ? "✓" : pct ? pct : ""}</b></span>`;
  };
  const crumbs = (items) => (DM.crumbs ? DM.crumbs(items) : "");
  const page = (html, cls) => {
    if (DM.page) DM.page(html, cls);
    else {
      const m = $("main");
      if (m) m.innerHTML = `<div class="dm-page ${cls}">${html}</div>`;
    }
  };
  const lang = () => {
    try {
      return (DM.hi18n && DM.hi18n.get && DM.hi18n.get()) || "de";
    } catch {
      return "de";
    }
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-gr-say]");
    if (!b) return;
    if (DM.speak) DM.speak(b.dataset.grSay, { rate: 0.9, key: b.dataset.grKey });
  });

  /* ---------- overview ---------- */
  const openThemes = new Set();
  function overview() {
    const T = topics();
    const doneAll = T.filter((t) => isDone(t.id)).length;
    const card = (t) => {
      const p = peek(t.id),
        done = isDone(t.id),
        n = sure(t);
      const info = done
        ? `Geschafft · bestes Ergebnis: ${p.best} %`
        : p.rounds
          ? `Bestes Ergebnis: ${p.best} % · ${n} von ${t.items.length} Aufgaben sicher`
          : `${t.items.length} Aufgaben · noch nicht geübt`;
      return `<li><a class="dm-card gr-card${done ? " is-done" : ""}" href="#${K.route}/${t.id}">${ring(p.best || 0, done)}<span class="gr-card-text"><b>${t.icon ? `<span aria-hidden="true">${esc(t.icon)}</span> ` : ""}${esc(t.title)}</b><small>${esc(info)}</small><span class="dm-mini-progress" aria-hidden="true"><i style="width:${Math.round((n / t.items.length) * 100)}%"></i></span></span></a></li>`;
    };
    const section = (th) => {
      const list = themeTopics(th);
      if (!list.length) return "";
      const d = list.filter((t) => isDone(t.id)).length;
      return `<details class="gr-theme" data-th="${th.key}"${openThemes.has(th.key) ? " open" : ""}><summary><span class="gr-theme-txt"><span class="gr-theme-name">${esc(th.name)}</span><small>${d} von ${list.length} geschafft</small></span></summary><ul class="gr-grid">${list.map(card).join("")}</ul></details>`;
    };
    if (K.own) {
      page(
        `${crumbs([["Üben", "#ueben"], [K.name]])}
      <header class="dm-head"><h1>${esc(K.name)}</h1><p class="dm-lead">${T.length} Themen aus der Arbeitswelt, passend zum Berufssprachkurs B2. Wähle ein Thema, lies die Wörter und Sätze, dann übe.</p></header>
      <p class="dm-small gr-total">${doneAll} von ${T.length} Themen geschafft</p>
      <ul class="gr-grid">${T.map(card).join("")}</ul>
      <div class="dm-row gr-cta"><a class="dm-btn dm-btn-quiet" href="#pruefung/dtbb2">Für die Prüfung üben: DTB B2</a></div>`,
        "gr-page",
      );
      return;
    }
    page(
      `${crumbs([["Üben", "#ueben"], ["Grammatik"]])}
      <header class="dm-head"><h1>Grammatik üben</h1><p class="dm-lead">Wähle ein Thema. Lies die kurze Regel. Dann übe.</p></header>
      ${DM.themenSuche ? DM.themenSuche.html({ id: "gr-ts", label: "Was möchtest du üben?" }) : ""}
      <p class="dm-small gr-total">${doneAll} von ${T.length} Themen geschafft</p>
      <div class="gr-themes">${THEMES.map(section).join("")}</div>`,
      "gr-page",
    );
    // area search (themensuche.js): title, topic area and level are searched; the short rule only as a fallback (typed words, no synonyms)
    if (DM.themenSuche)
      DM.themenSuche.wire({
        id: "gr-ts",
        items: () => T.map((t) => ({ t: t.title, s: `${t.level} · ${themeOf(t.id).name}`, h: `#grammatik/${t.id}`, g: themeOf(t.id).name, k: `${t.id.replace(/-/g, " ")} ${t.level}`, x: String(t.kurz || "").replace(/\*/g, "").slice(0, 300) })),
      });
    document.querySelectorAll(".gr-theme").forEach((d) =>
      d.addEventListener("toggle", () => {
        if (d.open) openThemes.add(d.dataset.th);
        else openThemes.delete(d.dataset.th);
      }),
    );
  }

  /* ---------- topic page: rule, table, examples, typical mistakes ---------- */
  // printable worksheet per topic (material/arbeitsblaetter, built by tools/pdf/arbeitsblaetter/<slug>.py)
  const PDF = { uhrzeit: "material/arbeitsblaetter/uhrzeit-offiziell-und-im-alltag.pdf" };
  function topicPage(t, part) {
    const speak = K.own && DM.berufSprechen && DM.berufSprechen.data[t.id] ? DM.berufSprechen : null; // beruf-b2-sprechen.js
    const p = prog(t.id);
    if (!p.seen) {
      p.seen = 1;
      save();
    }
    const lg = lang(),
      tr = lg !== "de" && t.kurz_i18n && t.kurz_i18n[lg];
    const rtl = lg === "ar" || lg === "fa";
    const n = sure(t),
      done = isDone(t.id);
    const table = t.tabelle
      ? `<div class="gr-tablewrap" tabindex="0" role="group" aria-label="Tabelle mit Formen"><table class="gr-table" lang="de"><thead><tr>${t.tabelle.head.map((h) => `<th scope="col">${mark(h)}</th>`).join("")}</tr></thead><tbody>${t.tabelle.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${mark(c)}</td>` : `<th scope="row">${mark(c)}</th>`)).join("")}</tr>`).join("")}</tbody></table></div>`
      : "";
    const status = p.rounds
      ? `<p class="dm-small gr-status">${done ? "✓ Geschafft. " : ""}Bestes Ergebnis: ${p.best} % · ${n} von ${t.items.length} Aufgaben sicher</p>`
      : `<p class="dm-small gr-status">${t.items.length} Aufgaben · eine Runde hat ${ROUND} Aufgaben.</p>`;
    page(
      `${crumbs([["Üben", "#ueben"], [K.name, "#" + K.route], [t.title]])}
      <header class="dm-head gr-head"><span class="dm-tag">${esc(themeOf(t.id).name)}</span><h1>${esc(t.title)}</h1></header>
      <section class="dm-card gr-rule" aria-labelledby="gr-rule-h"><h2 id="gr-rule-h">${K.rule}</h2>
        <p class="gr-kurz" lang="de">${mark(t.kurz)}</p>
        ${tr ? `<p class="gr-tr" lang="${lg}" dir="${rtl ? "rtl" : "ltr"}">${DM.bidi ? DM.bidi.html(mark(DM.bidi.iso(tr, lg))) : mark(tr)}</p>` : ""}
        ${table}
        <div class="dm-row gr-cta"><a class="dm-btn" href="#${K.route}/${t.id}/ueben">Üben <span aria-hidden="true">▶</span></a>${PDF[t.id] ? `<a class="dm-btn dm-btn-quiet" href="${PDF[t.id]}" download target="_blank" rel="noopener"><span aria-hidden="true">📄</span> Arbeitsblatt (PDF)</a>` : ""}</div>${status}
      </section>
      <section class="dm-section gr-sec" aria-labelledby="gr-ex-h"><h2 id="gr-ex-h">${K.ex}</h2>
        <ul class="gr-examples">${t.beispiele.map((b) => `<li>${say(b)}<span lang="de">${mark(b)}</span></li>`).join("")}</ul></section>
      <section class="dm-section gr-sec" aria-labelledby="gr-err-h"><h2 id="gr-err-h">Typische Fehler</h2>
        <ul class="gr-errors">${t.fehler.map(([bad, good, why]) => `<li><p class="gr-bad" lang="de"><span aria-hidden="true">✗</span><span class="gr-sr">Falsch: </span> <s>${esc(bad)}</s></p><p class="gr-good" lang="de"><span aria-hidden="true">✓</span><span class="gr-sr">Richtig: </span> ${esc(good)}</p><p class="dm-small">${esc(why)}</p></li>`).join("")}</ul></section>
      ${speak ? speak.html(t.id) : ""}
      <div class="dm-row gr-cta gr-cta-end"><a class="dm-btn" href="#${K.route}/${t.id}/ueben">Üben <span aria-hidden="true">▶</span></a><a class="dm-btn dm-btn-quiet" href="#${K.route}">Alle Themen</a></div>
      ${sources(t)}${related(t, true)}`,
      "gr-page",
    );
    if (speak) speak.bind(t.id);
    if (speak && part === "sprechen") [80, 500].forEach((ms) => setTimeout(() => $("#gr-speak")?.scrollIntoView(), ms));
  }

  /* "Weiter mit diesem Thema": song, game, worksheet, word page (grammatik-links.js, generated by
     tools/make-grammatik-links.py) + the next topic of the same theme. Nothing at all if nothing fits. */
  const sources = (t) =>
    t.quellen && t.quellen.length
      ? `<p class="dm-small">Quellen: ${t.quellen.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(" · ")}${t.stand ? ` · Stand: ${esc(t.stand)}` : ""}</p>`
      : "";
  function related(t, withNext) {
    const L = K.own ? [] : ((window.DMGrammatikLinks || {})[t.id] || []).filter(([href]) => href !== PDF[t.id]);
    if (withNext) {
      const same = themeTopics(themeOf(t.id)),
        nx = same[same.indexOf(t) + 1];
      if (nx) L.push([`#${K.route}/${nx.id}`, "▶", "Nächstes Thema", nx.title]);
    }
    if (!L.length) return "";
    const item = ([href, icon, kind, title]) => {
      const pdf = /\.pdf$/i.test(href);
      return `<li><a class="gr-rel-a" href="${esc(href)}"${pdf ? ' target="_blank" rel="noopener"' : ""}><span class="gr-rel-ic" aria-hidden="true">${esc(icon)}</span><span class="gr-rel-t"><small>${esc(kind)}</small><b lang="de">${esc(title)}</b></span></a></li>`;
    };
    return `<nav class="dm-card gr-rel" aria-labelledby="gr-rel-h-${withNext ? "p" : "r"}"><h2 id="gr-rel-h-${withNext ? "p" : "r"}">Weiter mit diesem Thema</h2><ul>${L.slice(0, 5).map(item).join("")}</ul></nav>`;
  }

  /* ---------- answer checking ---------- */
  const norm = (s) =>
    String(s ?? "")
      .toLocaleLowerCase("de")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[.!?,;:…]+$/, "")
      .trim();
  const fold = (s) =>
    norm(s)
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss");
  /* returns { ok, exact, shown } – exact=false: accepted with ae/oe/ue/ss, show proper spelling */
  function checkGap(input, answers) {
    const v = norm(input);
    let hit = answers.find((a) => norm(a) === v);
    if (hit) return { ok: true, exact: true, shown: hit };
    hit = v && answers.find((a) => fold(a) === fold(v));
    if (hit) return { ok: true, exact: false, shown: hit };
    return { ok: false, exact: false, shown: answers[0] };
  }
  DM.grammatikCheck = checkGap; // used by tests

  const TASK = {
    mc: "Was passt? Tippe auf die richtige Antwort.",
    gap: "Was fehlt? Schreib das Wort.",
    order: "Bau den Satz. Tippe auf die Wörter.",
    fix: "Welcher Satz ist richtig?",
  };
  const blankHtml = (q, fill) =>
    esc(q)
      .replace(
        "___",
        fill != null
          ? `<mark class="gr-filled">${esc(fill)}</mark>`
          : '<span class="gr-blank" aria-label="Lücke">___</span>',
      )
      .replace(/___/g, '<span class="gr-blank" aria-label="Lücke">___</span>');
  const solution = (it) =>
    it.t === "mc"
      ? it.opts[it.a]
      : it.t === "gap"
        ? it.a[0]
        : it.t === "order"
          ? it.sol
          : it.good;
  /* full correct sentence for the audio button (only where it reads naturally) */
  function fullSentence(it) {
    if (it.t === "order") return it.sol;
    if (it.t === "fix") return it.good;
    const ans = solution(it),
      q = it.q.replace(/\s*\([^)]*\)\s*$/, "");
    if (
      /[→:„“]/.test(q) ||
      / – /.test(q) ||
      /…/.test(ans) ||
      (q.match(/___/g) || []).length !== 1
    )
      return null;
    return q.replace("___", ans);
  }
  const REG = { o: "offiziell", a: "im Alltag" };
  // fix/order items carry no register in their text: add it there
  const clockTag = (it) =>
    it.clock ? `🕘 ${it.clock}${it.q ? "" : ` (${REG[it.reg]})`} – ` : "";
  const promptText = (it) =>
    clockTag(it) +
    (it.t === "fix"
      ? "Welcher Satz ist richtig?"
      : it.t === "order"
        ? "Bau den Satz: " +
          [...it.words].sort((a, b) => a.localeCompare(b, "de")).join(" / ")
        : it.q);

  /* ---------- practice round ---------- */
  let round = null;
  function newRound(t) {
    const m = prog(t.id).mastered;
    const idx = shuffle(t.items.map((_, i) => i))
      .sort((a, b) => (m[a] || 0) - (m[b] || 0))
      .slice(0, ROUND)
      // easy -> hard: item.step (optional), then position in the data
      .sort((a, b) => (t.items[a].step || 0) - (t.items[b].step || 0) || a - b);
    return {
      id: t.id,
      list: idx,
      pos: 0,
      right: 0,
      wrong: [],
      answered: false,
      done: false,
      view: {},
    };
  }
  function practice(t) {
    if (!round || round.id !== t.id || round.done) round = newRound(t);
    page(
      `${crumbs([[K.name, "#" + K.route], [t.title, `#${K.route}/${t.id}`], ["Runde"]])}
      <div class="gr-play"><header class="gr-play-head"><span class="dm-tag">${esc(themeOf(t.id).name)}</span><h1>${esc(t.title)}</h1></header>
      <div id="gr-stage"></div></div>`,
      "gr-page",
    );
    round.answered = false;
    round.view = {};
    showItem(t);
  }

  /* next task: bring it under the sticky header when it is covered or does not fit below the current position */
  function showTask(stage) {
    const bar = stage.querySelector(".gr-bar"),
      item = stage.querySelector(".gr-item");
    const bottom = (sel) => {
      const e = document.querySelector(sel);
      return e && /sticky|fixed/.test(getComputedStyle(e).position) ? e.getBoundingClientRect().bottom : 0;
    };
    const top = Math.max(0, bottom("header.dm-header"), bottom(".dm-backbar")) + 8,
      y = bar.getBoundingClientRect().top;
    if (y < top || item.getBoundingClientRect().bottom > innerHeight)
      window.scrollTo({ top: Math.max(0, scrollY + y - top), behavior: "instant" });
  }

  function showItem(t) {
    const stage = $("#gr-stage");
    if (!stage) return;
    const R = round,
      i = R.list[R.pos],
      it = t.items[i],
      total = R.list.length;
    R.answered = false;
    let body = "";
    if (it.t === "mc") {
      const opts = R.view.opts || (R.view.opts = shuffle(it.opts));
      body = `${it.text ? `<blockquote class="gr-text" lang="de">${esc(it.text).replace(/\n/g, "<br>")}</blockquote>` : ""}<p class="gr-q" lang="de" id="gr-q">${blankHtml(it.q)}</p><div class="gr-opts" role="group" aria-labelledby="gr-task">${opts.map((o) => `<button type="button" class="gr-opt" lang="de" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
    } else if (it.t === "fix") {
      const opts = R.view.opts || (R.view.opts = shuffle([it.good, it.bad]));
      body = `<div class="gr-opts gr-opts-fix" role="group" aria-labelledby="gr-task">${opts.map((o) => `<button type="button" class="gr-opt" lang="de" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
    } else if (it.t === "gap") {
      body = `<p class="gr-q" lang="de" id="gr-q">${blankHtml(it.q)}</p><form class="gr-gapform" id="gr-form" novalidate><label class="gr-sr" for="gr-in">Deine Antwort</label><input id="gr-in" class="gr-in" type="text" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Deine Antwort"><button type="submit" class="dm-btn" id="gr-check">Prüfen</button></form><p class="dm-small gr-tip">Kein ä, ö, ü, ß auf der Tastatur? Schreib ae, oe, ue, ss.</p>`;
    } else {
      if (!R.view.pool) {
        let s = shuffle(it.words.map((w, k) => ({ w, k })));
        if (s.map((x) => x.w).join(" ") === it.sol && s.length > 1)
          s = [...s.slice(1), s[0]];
        R.view.pool = s;
        R.view.line = [];
      }
      body = `<p class="gr-sr" id="gr-line-l">Dein Satz:</p><div class="gr-line" id="gr-line" lang="de" role="group" aria-labelledby="gr-line-l"></div><p class="gr-sr" id="gr-pool-l">Wörter zur Auswahl:</p><div class="gr-pool" id="gr-pool" lang="de" role="group" aria-labelledby="gr-pool-l"></div><div class="dm-row gr-order-actions"><button type="button" class="dm-btn" id="gr-check" disabled>Prüfen</button><button type="button" class="dm-btn dm-btn-quiet" id="gr-clear">Neu anfangen</button></div>`;
    }
    stage.innerHTML = `<div class="gr-bar"><span id="gr-count">Aufgabe ${R.pos + 1} von ${total}</span><div class="dm-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${R.pos}" aria-label="Fortschritt in dieser Runde"><i style="width:${Math.round((R.pos / total) * 100)}%"></i></div></div>
      <div class="dm-card gr-item gr-t-${it.t}"><h2 class="gr-task" id="gr-task" tabindex="-1">${it.clock ? "Wie spät ist es?" : TASK[it.t]}</h2>${it.clock && DM.clockSvg ? `<div class="gr-clock">${DM.clockSvg(it.clock, 132, "gr-clock-svg")}<span class="gr-reg gr-reg-${it.reg}">${REG[it.reg]}</span></div>` : ""}${body}
      <div class="gr-fb" id="gr-fb" role="status" aria-live="polite"></div>
      <div class="dm-row gr-next-row"><button type="button" class="dm-btn" id="gr-next" hidden>${R.pos + 1 < total ? "Weiter" : "Ergebnis"} <span aria-hidden="true">▶</span></button></div></div>
      <p class="dm-small gr-leave"><a href="#${K.route}/${t.id}">${K.toRule}</a></p>`;

    const finish = (ok, opts = {}) => {
      if (R.answered) return;
      R.answered = true;
      stage.querySelector(".gr-item").classList.add("is-answered");
      const p = prog(t.id);
      p.mastered[i] = ok ? (p.mastered[i] || 0) + 1 : 0;
      save();
      if (ok) R.right++;
      else {
        R.wrong.push(i);
        try {
          window.DMFehler &&
            DMFehler.add({
              q: promptText(it),
              a: solution(it),
              src: K.src + t.title,
              level: t.level,
              hint: it.why, ...(it.text ? { ctx: it.text } : {}),
              ...(it.key ? { speak: it.say, lkey: it.key } : {}),
              opts:
                it.t === "mc"
                  ? [...it.opts]
                  : it.t === "fix"
                    ? [it.good, it.bad]
                    : undefined,
            });
        } catch {
          /* notebook is optional */
        }
      }
      const full = it.say || fullSentence(it),
        sol = solution(it);
      const fb = $("#gr-fb");
      fb.className = "gr-fb " + (ok ? "is-ok" : "is-bad");
      fb.innerHTML = `<p class="gr-fb-head">${ok ? '<span aria-hidden="true">✓</span> Richtig!' : '<span aria-hidden="true">✗</span> Leider falsch.'}</p>
        ${ok && opts.spell ? `<p>So schreibt man es richtig: <b lang="de">${esc(opts.spell)}</b></p>` : ""}
        ${!ok ? `<p>Richtig ist: <b lang="de">${esc(sol)}</b></p>` : ""}
        <p class="gr-why">${esc(it.why)}</p>${full ? `<p class="gr-fb-say">${say(full, "Anhören", it.key)}</p>` : ""}`;
      // clock items: after a mistake the right time is read out at once
      if (!ok && it.key) {
        const sb = fb.querySelector(".gr-say");
        if (sb) sb.click();
      }
      const q = $("#gr-q");
      if (q && (it.q.match(/___/g) || []).length === 1 && !/…/.test(sol))
        q.innerHTML = blankHtml(it.q, opts.spell || sol);
      const nx = $("#gr-next");
      nx.hidden = false;
      nx.focus({ preventScroll: true });
      try {
        nx.scrollIntoView({ block: "nearest", behavior: "smooth" });
      } catch {
        /* old browsers */
      }
    };

    if (it.t === "mc" || it.t === "fix") {
      const right = it.t === "mc" ? it.opts[it.a] : it.good;
      stage.querySelectorAll(".gr-opt").forEach(
        (b) =>
          (b.onclick = () => {
            if (R.answered) return;
            const ok = b.dataset.v === right;
            stage.querySelectorAll(".gr-opt").forEach((o) => {
              o.disabled = true;
              if (o.dataset.v === right) o.classList.add("is-ok");
            });
            if (!ok) b.classList.add("is-bad");
            b.setAttribute("aria-pressed", "true");
            finish(ok);
          }),
      );
    } else if (it.t === "gap") {
      const inp = $("#gr-in");
      $("#gr-form").onsubmit = (e) => {
        e.preventDefault();
        if (R.answered) return;
        if (!norm(inp.value)) {
          const fb = $("#gr-fb");
          fb.className = "gr-fb is-empty";
          fb.innerHTML = "<p>Bitte schreib zuerst ein Wort.</p>";
          inp.oninput = () => {
            inp.oninput = null;
            if (!R.answered) { fb.className = "gr-fb"; fb.innerHTML = ""; }
          };
          inp.focus();
          return;
        }
        inp.oninput = null;
        const r = checkGap(inp.value, it.a);
        inp.readOnly = true;
        inp.classList.add(r.ok ? "is-ok" : "is-bad");
        $("#gr-check").disabled = true;
        finish(r.ok, {
          spell:
            r.ok &&
            (!r.exact ||
              inp.value.trim().replace(/[.!?,;:…]+$/, "") !== r.shown)
              ? r.shown
              : "",
        });
      };
    } else {
      const line = $("#gr-line"),
        pool = $("#gr-pool"),
        V = R.view;
      const draw = (focusSel) => {
        line.innerHTML = V.line.length
          ? V.line
              .map(
                (x, n) =>
                  `<button type="button" class="gr-chip-w is-placed" data-n="${n}" aria-label="${esc(x.w)} – wieder wegnehmen">${esc(x.w)}</button>`,
              )
              .join("")
          : '<span class="gr-line-empty" aria-hidden="true">Tippe unten auf das erste Wort.</span>';
        pool.innerHTML = V.pool
          .map(
            (x) =>
              `<button type="button" class="gr-chip-w" data-k="${x.k}" ${V.line.includes(x) ? 'disabled aria-hidden="true"' : ""}>${esc(x.w)}</button>`,
          )
          .join("");
        $("#gr-check").disabled = V.line.length !== V.pool.length || R.answered;
        if (R.answered) return;
        line.querySelectorAll("button").forEach(
          (b) =>
            (b.onclick = () => {
              V.line.splice(+b.dataset.n, 1);
              draw("pool");
            }),
        );
        pool.querySelectorAll("button:not([disabled])").forEach(
          (b) =>
            (b.onclick = () => {
              V.line.push(V.pool.find((x) => x.k === +b.dataset.k));
              draw("pool");
            }),
        );
        if (focusSel) {
          const f =
            pool.querySelector("button:not([disabled])") || $("#gr-check");
          f && f.focus({ preventScroll: true });
        }
      };
      draw();
      $("#gr-clear").onclick = () => {
        if (R.answered) return;
        V.line = [];
        draw("pool");
      };
      $("#gr-check").onclick = () => {
        if (R.answered || V.line.length !== V.pool.length) return;
        const got = V.line.map((x) => x.w).join(" "),
          // chips keep their capitals ("um 6 Uhr stehe Ich auf."): compare without case, then show the proper spelling
          low = (s) => s.toLocaleLowerCase("de").replace(/[.,!?]/g, ""),
          // normal sentences (sol, norm) come first, so they are the ones shown; alt may hold chip spellings
          hit = [it.sol, ...(it.norm || []), ...(it.alt || [])].find((s) => low(s) === low(got)),
          ok = !!hit;
        line.classList.add(ok ? "is-ok" : "is-bad");
        line.querySelectorAll("button").forEach((b) => {
          b.disabled = true;
        });
        $("#gr-check").disabled = true;
        $("#gr-clear").disabled = true;
        finish(ok, { spell: ok && hit !== got ? hit : "" });
      };
    }
    $("#gr-next").onclick = () => {
      R.pos++;
      R.view = {};
      if (R.pos >= R.list.length) return result(t);
      showItem(t);
    };
    // focus: typed items go straight to the input, others to the task line (screen readers hear the new task)
    if (R.pos > 0 || R.fresh === false) {
      const f = it.t === "gap" ? $("#gr-in") : $("#gr-task");
      f && f.focus({ preventScroll: true });
      showTask(stage);
    }
    R.fresh = false;
  }

  function nextTopic(t) {
    const th = themeOf(t.id),
      same = themeTopics(th),
      k = same.indexOf(t);
    if (k + 1 < same.length) return { t: same[k + 1], label: "Nächstes Thema" };
    if (K.own) return null;
    for (let i = THEMES.indexOf(th) + 1; i < THEMES.length; i++) {
      const first = themeTopics(THEMES[i])[0];
      if (first) return { t: first, label: "Weiter: " + THEMES[i].name };
    }
    return null;
  }

  function result(t) {
    const R = round,
      total = R.list.length,
      pct = Math.round((R.right / total) * 100),
      p = prog(t.id);
    const wasDone = (p.best || 0) >= PASS;
    R.done = true;
    p.rounds = (p.rounds || 0) + 1;
    p.best = Math.max(p.best || 0, pct);
    save();
    const pass = pct >= PASS,
      nx = nextTopic(t);
    const msg = pass
      ? pct === 100
        ? "Perfekt! Alles richtig."
        : "Super! Das Thema ist geschafft."
      : pct >= 50
        ? "Gut! Du brauchst 8 von 10. Mach noch eine Runde."
        : K.low;
    const wrong = R.wrong.map((i) => t.items[i]);
    const again = `<button type="button" class="dm-btn${pass ? " dm-btn-quiet" : ""}" id="gr-again">Noch eine Runde</button>`;
    const next = nx
      ? `<a class="dm-btn${pass ? "" : " dm-btn-quiet"}" href="#${K.route}/${nx.t.id}">${esc(nx.label)} <span aria-hidden="true">▶</span></a>`
      : `<a class="dm-btn${pass ? "" : " dm-btn-quiet"}" href="#${K.route}">Alle Themen</a>`;
    $("#gr-stage").innerHTML =
      `<div class="dm-card gr-result${pass ? " is-pass" : ""}"><h2 id="gr-res-h" tabindex="-1">Dein Ergebnis</h2>
      <div class="gr-score">${ring(pct, pass)}<p><b>${R.right} von ${total}</b> richtig (${pct} %)</p></div>
      <p class="gr-msg">${esc(msg)}${pass && !wasDone ? ' <span aria-hidden="true">🎉</span>' : ""}</p>
      <div class="dm-row gr-result-actions">${pass ? next + again : again + next}</div>
      ${wrong.length ? `<div class="gr-review"><h3>Das war noch schwer</h3><ul>${wrong.map((it) => `<li><span lang="de">${esc(clockTag(it))}${it.t === "mc" || it.t === "gap" ? ((it.q.match(/___/g) || []).length === 1 && !/…/.test(solution(it)) ? blankHtml(it.q, solution(it)) : esc(it.q) + " → <b>" + esc(solution(it)) + "</b>") : esc(solution(it))}</span><small>${esc(it.why)}</small></li>`).join("")}</ul>${window.DMFehler ? '<p class="dm-small">Diese Aufgaben stehen jetzt in <a href="#fehler">Meine Fehler</a>. Dort kannst du sie wiederholen.</p>' : ""}</div>` : ""}
      <p class="dm-small gr-result-links">${K.own && DM.berufSprechen && DM.berufSprechen.data[t.id] ? `<a href="#${K.route}/${t.id}/sprechen">🎤 Eine Minute sprechen</a> · ` : ""}<a href="#${K.route}/${t.id}">${K.toRule}</a> · <a href="#${K.route}">Alle Themen</a></p></div>
      ${related(t, false)}`;
    $("#gr-again").onclick = () => {
      round = newRound(t);
      round.fresh = false;
      showItem(t);
    };
    $("#gr-res-h").focus({ preventScroll: true });
    try {
      $("#gr-stage").scrollIntoView({ block: "start", behavior: "smooth" });
    } catch {
      /* old browsers */
    }
    if (pass && DM.celebrate) {
      try {
        DM.celebrate($(".gr-result"));
      } catch {
        /* decoration only */
      }
    }
  }

  /* ---------- route ---------- */
  const open = (area) => (p) => {
    if (K !== area) round = null;
    K = area;
    if (!p[1]) return overview();
    const t = topics().find((x) => x.id === p[1]);
    if (!t) return overview();
    return p[2] === "ueben" ? practice(t) : topicPage(t, p[2]);
  };
  DM.routes ||= {};
  DM.routes.grammatik = open(AREA.grammatik);
  DM.routes["beruf-b2"] = open(AREA.beruf);
})();
