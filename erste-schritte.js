/* „Erste Schritte“ (#erste-schritte, #erste-schritte/<id>) and level pages (#niveau/<A0..B2>).
   Data: erste-schritte-data.js. Loaded on demand by lazy.js (group "erste"). */
(function () {
  const DM = window.DM,
    ES = DM.ersteSchritte,
    x = DM.esc;
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mem = DM.store;
  mem.done ||= {};
  const topic = (id) => ES.topics.find((t) => t.id === id);
  const LV_NAME = {
    A0: "Ich fange an",
    A1: "Erste Sätze",
    A2: "Alltag",
    B1: "Gespräche",
    B2: "Beruf",
  };

  /* ---------- helpers ---------- */
  const ART_CLS = { der: "es-der", die: "es-die", das: "es-das" };
  const label = (it) => (it.art ? `${it.art} ${it.w}` : it.w);
  const sayOf = (it) => it.say || label(it);
  const itemKey = (t, i) => `es-${t.id}-${i}`;
  const sentKey = (t, i) => `es-${t.id}-s${i}`;
  const play = (text, key, btn) => {
    if (btn) btn.classList.add("is-playing");
    const ok =
      DM.speak &&
      DM.speak(text, {
        key,
        onend: () => btn && btn.classList.remove("is-playing"),
      });
    if (ok === false && btn) btn.classList.remove("is-playing");
  };
  let lang = (() => {
    try {
      const v =
        localStorage.getItem("dmd.eslang") ||
        localStorage.getItem("dmd.vlang") ||
        localStorage.getItem("dmd.lang") ||
        (window.DM && DM.hi18n && DM.hi18n.get() !== "de" && DM.hi18n.get()) ||
        (navigator.language || "").slice(0, 2).toLowerCase();
      return ES.langs.some(([k]) => k === v) ? v : v === "de" ? "de" : "en";
    } catch {
      return "en";
    }
  })();
  const trOf = (it) => {
    if (!it.tr || lang === "de") return "";
    const i = ES.langs.findIndex(([k]) => k === lang);
    return (it.tr.split("|")[i] || "").trim();
  };
  const RTL = { ar: 1, fa: 1 };
  // ar/fa: German words, times and numbers inside a translation keep their order (DM.bidi in home-i18n.js)
  const xt = (s) => (DM.bidi ? DM.bidi.html(x(DM.bidi.iso(s, lang))) : x(s));
  // analogue clock: shared with the grammar trainer (DM.clockSvg in site.js)
  const clockSvg = (time, size = 96) => DM.clockSvg(time, size, "es-clock");
  /* the picture side of an item: photo, emoji, colour, clock or big text */
  function visual(t, it, big = false) {
    if (it.color)
      return `<span class="es-swatch${it.color === "#ffffff" ? " es-white" : ""}" style="background:${it.color}" aria-hidden="true"></span>`;
    if (it.time) return clockSvg(it.time, big ? 120 : 96);
    if (it.img && it.img.includes("/"))
      return `<img class="es-img" src="assets/${it.img}.webp" alt="" width="256" height="256" loading="lazy" data-w="${x(it.w)}">`;
    if (it.img)
      return `<span class="es-emoji" aria-hidden="true">${it.img}</span>`;
    return `<span class="es-tile${it.w.length > 3 ? " es-tile-long" : ""}" aria-hidden="true">${x(it.lc ? it.w + " " + it.lc : it.w)}</span>`;
  }
  /* picture not there yet (assets/a0 is filled step by step): show the word tile / topic icon instead of a broken image */
  document.addEventListener("error", (e) => {
    const im = e.target;
    if (!(im instanceof HTMLImageElement) || !/\/assets\/a0\//.test(im.src)) return;
    const s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    if (im.dataset.w) { s.className = "es-tile" + (im.dataset.w.length > 3 ? " es-tile-long" : ""); s.textContent = im.dataset.w; }
    else { s.className = "es-tcard-ic"; s.textContent = im.dataset.ic || "🖼️"; }
    im.replaceWith(s);
  }, true);
  const isVisual = (t) =>
    t.kind === "pic" || t.kind === "color" || t.kind === "clock";
  const doneCount = (list) => list.filter((t) => mem.done["es:" + t.id]).length;

  /* ---------- hub ---------- */
  function topicCard(t) {
    const it = t.items.find((i) => i.img && i.img.includes("/"));
    return `<li><a class="es-tcard${mem.done["es:" + t.id] ? " is-done" : ""}" href="#erste-schritte/${t.id}">${it ? `<img src="assets/${it.img}.webp" alt="" width="256" height="256" loading="lazy" data-ic="${x(t.icon)}">` :`<span class="es-tcard-ic" aria-hidden="true">${t.icon}</span>`}<span class="es-tcard-t"><small>${t.level}${mem.done["es:" + t.id] ? " · ✓ geschafft" : ` · ${t.items.length} Karten`}</small><b>${x(t.title)}</b></span></a></li>`;
  }
  const topicGrid = (list) =>
    `<ul class="es-tgrid">${list.map(topicCard).join("")}</ul>`;
  function hub() {
    const a0 = ES.topics.filter((t) => t.level === "A0"),
      a1 = ES.topics.filter((t) => t.level === "A1");
    DM.page(`${DM.crumbs([["Erste Schritte"]])}
      <div class="dm-head"><h1>Erste Schritte auf Deutsch</h1><p class="dm-lead">Bildkarten zum Hören und Nachsprechen, mit Übersetzung in deine Sprache und kleinen Übungen. Für ganz neue Lernende (A0) und für A1.</p></div>
      <section class="dm-section" aria-labelledby="es-a0"><div class="dm-section-head"><h2 id="es-a0">A0 · Ich fange an</h2><p>${doneCount(a0)} von ${a0.length} Themen geschafft</p></div>${topicGrid(a0)}</section>
      <section class="dm-section" aria-labelledby="es-a1"><div class="dm-section-head"><h2 id="es-a1">A1 · Wörter für den Alltag</h2><p>${doneCount(a1)} von ${a1.length} Themen geschafft</p></div>${topicGrid(a1)}</section>
      <p class="dm-center"><a class="dm-btn dm-btn-quiet" href="#niveau/A1">Alle Materialien für A1 →</a></p>`);
  }

  /* ---------- "Mein Zettel" (topic "ich"): own name, town and phone number as sentences to say aloud ----------
     Personal data: stored only in this browser (own key, not part of the progress backup) and read only by voices that
     work ON the device (localService) – network voices would send the name to a server. */
  const Z_KEY = "dmd.zettel";
  const Z_NAMES = { a: "A", b: "Be", c: "Ze", d: "De", e: "E", f: "Eff", g: "Ge", h: "Ha", i: "I", j: "Jott", k: "Ka", l: "Ell", m: "Emm", n: "Enn", o: "O", p: "Pe", q: "Ku", r: "Err", s: "Ess", t: "Te", u: "U", v: "Vau", w: "We", x: "Iks", y: "Ypsilon", z: "Zett", "ä": "Ä", "ö": "Ö", "ü": "Ü", "ß": "Eszett", "-": "Bindestrich" };
  const Z_DIG = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
  // en|uk|ru|ar|tr|fa|es|it (order of ES.langs)
  const Z_TR = {
    intro: "Write your details. Then say the sentences aloud – at the counter or on the phone.|Напиши свої дані. Потім скажи речення вголос – для установи або телефону.|Напиши свои данные. Потом скажи предложения вслух – для учреждения или телефона.|اكتب بياناتك. ثم قل الجمل بصوت عالٍ – للدائرة أو للهاتف.|Bilgilerini yaz. Sonra cümleleri sesli söyle – daire veya telefon için.|اطلاعاتت را بنویس. بعد جمله‌ها را بلند بگو – برای اداره یا تلفن.|Escribe tus datos. Luego di las frases en voz alta: en la oficina o por teléfono.|Scrivi i tuoi dati. Poi di’ le frasi ad alta voce: allo sportello o al telefono.",
    vor: "First name|Ім’я|Имя|الاسم الأول|Ad|نام|Nombre|Nome",
    nach: "Last name|Прізвище|Фамилия|اسم العائلة|Soyadı|نام خانوادگی|Apellido|Cognome",
    ort: "Town|Місто|Город|المدينة|Şehir|شهر|Ciudad|Città",
    tel: "Phone number|Номер телефону|Номер телефона|رقم الهاتف|Telefon numarası|شمارهٔ تلفن|Número de teléfono|Numero di telefono",
    priv: "Your details stay only on this device.|Твої дані залишаються лише на цьому пристрої.|Твои данные остаются только на этом устройстве.|تبقى بياناتك على هذا الجهاز فقط.|Bilgilerin sadece bu cihazda kalır.|اطلاعات تو فقط روی همین دستگاه می‌ماند.|Tus datos se quedan solo en este dispositivo.|I tuoi dati restano solo su questo dispositivo.",
  };
  const zTr = (k, tag = "small") => {
    const s = trOf({ tr: Z_TR[k] });
    return s ? `<${tag} class="es-ztr" lang="${lang}" dir="${RTL[lang] ? "rtl" : "ltr"}">${x(s)}</${tag}>` : "";
  };
  const zLoad = () => {
    try {
      const o = JSON.parse(localStorage.getItem(Z_KEY) || "{}");
      return o && typeof o === "object" ? o : {};
    } catch {
      return {};
    }
  };
  const zVoice = () => {
    try {
      return speechSynthesis.getVoices().find((v) => v.localService && /^de([-_]|$)/i.test(v.lang)) || null;
    } catch {
      return null;
    }
  };
  const zSpell = (s) =>
    [...s.normalize("NFC").toLowerCase()]
      .filter((c) => /[\p{L}-]/u.test(c))
      .map((c) => [c === "ß" ? "ß" : c === "-" ? "Bindestrich" : c.toUpperCase(), Z_NAMES[c] || Z_NAMES[c.normalize("NFD")[0]] || c]);
  function zettel() {
    const d = zLoad();
    const f = (k, l, ph, more) =>
      `<p><label for="es-z-${k}"><b>${l}</b>${zTr(k)}</label><input id="es-z-${k}" name="${k}" type="${k === "tel" ? "tel" : "text"}" maxlength="${k === "tel" ? 24 : 40}" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${ph}" value="${x(d[k] || "")}"${more || ""}></p>`;
    return `<section class="dm-section es-zettel" id="es-zettel" aria-labelledby="es-z-h"><h2 id="es-z-h">Mein Zettel: Das sage ich über mich</h2>
      <p>Schreib deine Daten auf. Dann sag die Sätze laut – für das Amt oder am Telefon.${zTr("intro", "span")}</p>
      <form id="es-z-form" class="dm-card" novalidate>${f("vor", "Vorname", "z. B. Anna")}${f("nach", "Nachname", "z. B. Nowak")}${f("ort", "Stadt", "z. B. Essen")}${f("tel", "Telefonnummer", "z. B. 0123 456789", ' inputmode="tel"')}
        <p id="es-z-msg" class="es-z-msg" role="status"></p>
        <p><button class="dm-btn">Meinen Zettel zeigen</button></p>
        <p class="dm-small">🔒 Deine Daten bleiben nur auf diesem Gerät.${zTr("priv", "span")}</p></form>
      <div id="es-z-out" aria-live="polite"></div></section>`;
  }
  function bindZettel() {
    const form = $("#es-z-form"),
      out = $("#es-z-out"),
      msg = $("#es-z-msg");
    if (!form) return;
    let run = 0;
    const hush = () => {
      run++;
      try {
        speechSynthesis.cancel();
      } catch {}
      $$(".is-playing", out).forEach((b) => b.classList.remove("is-playing"));
    };
    const say = (parts, btn, then) => {
      hush();
      const v = zVoice(),
        my = run;
      if (!v) return;
      if (DM.stopSpeaking) DM.stopSpeaking();
      btn.classList.add("is-playing");
      parts.forEach((p, i) => {
        const u = new SpeechSynthesisUtterance(p);
        u.voice = v;
        u.lang = "de-DE";
        u.rate = 0.8;
        if (i === parts.length - 1)
          u.onend = u.onerror = () => {
            if (my !== run) return;
            btn.classList.remove("is-playing");
            if (then) then();
          };
        speechSynthesis.speak(u);
      });
    };
    const show = (d) => {
      const L = [];
      const full = [d.vor, d.nach].filter(Boolean).join(" ");
      if (full) L.push([`Guten Tag, mein Name ist ${full}.`]);
      const sp = zSpell(d.nach || d.vor || "");
      if (sp.length) L.push([`Ich buchstabiere: ${sp.map((s) => s[0]).join(" – ")}.`, ["Ich buchstabiere:", ...sp.map((s) => s[1])]]);
      if (d.ort) L.push([`Ich wohne in ${d.ort}.`]);
      if (d.tel) {
        const dig = [...d.tel].filter((c) => /[+\d]/.test(c)).map((c) => (c === "+" ? "plus" : Z_DIG[+c]));
        L.push([`Meine Telefonnummer ist ${d.tel}.`, ["Meine Telefonnummer ist:", ...dig], dig.join(" – ")]);
      }
      const v = !!zVoice();
      const inner = ([s, , sub]) => `<span>${x(s)}${sub ? `<small>${x(sub)}</small>` : ""}</span>`;
      out.innerHTML = `<div class="es-sent es-z-card"><ol>${L.map((l, i) => `<li>${v ? `<button type="button" class="es-sbtn" data-z="${i}"><span aria-hidden="true">🔊</span>${inner(l)}</button>` : `<div class="es-sbtn es-z-plain">${inner(l)}</div>`}</li>`).join("")}</ol>
        ${v ? "" : '<p class="dm-small">Dein Browser hat keine deutsche Stimme auf dem Gerät. Lies die Sätze selbst laut vor.</p>'}
        <p class="dm-row">${v ? '<button type="button" class="dm-btn" id="es-z-all"><span aria-hidden="true">▶</span> Alles anhören</button>' : ""}<button type="button" class="dm-btn dm-btn-quiet" id="es-z-del">Meine Daten löschen</button></p></div>`;
      const btns = $$("[data-z]", out),
        parts = (i) => L[i][1] || [L[i][0]];
      btns.forEach((b, i) => (b.onclick = () => (b.classList.contains("is-playing") ? hush() : say(parts(i), b))));
      const all = $("#es-z-all");
      if (all)
        all.onclick = () => {
          const step = (i) => i < btns.length && document.body.contains(btns[i]) && say(parts(i), btns[i], () => step(i + 1));
          step(0);
        };
      $("#es-z-del").onclick = () => {
        hush();
        try {
          localStorage.removeItem(Z_KEY);
        } catch {}
        $$("input", form).forEach((i) => (i.value = ""));
        out.innerHTML = "";
        msg.textContent = "Deine Daten sind gelöscht.";
        $("#es-z-vor").focus({ preventScroll: true });
      };
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      const d = {};
      $$("input", form).forEach((i) => (d[i.name] = i.value.replace(/\s+/g, " ").trim()));
      const fail = (k, s) => {
        msg.textContent = s;
        out.innerHTML = "";
        $("#es-z-" + k).focus();
      };
      const foreign = ["vor", "nach", "ort"].find((k) => /[^\p{Script=Latin}\p{M}\s.,'’()\/-]/u.test(d[k]));
      if (!d.vor && !d.nach) return fail("vor", "Schreib zuerst deinen Namen.");
      if (foreign) return fail(foreign, "Schreib bitte mit lateinischen Buchstaben (A, B, C), so wie in deinem Pass.");
      if (d.tel && (/[^\d\s+/()-]/.test(d.tel) || !/\d/.test(d.tel))) return fail("tel", "Schreib bei der Telefonnummer bitte nur Zahlen.");
      msg.textContent = "";
      try {
        localStorage.setItem(Z_KEY, JSON.stringify(d));
      } catch {}
      show(d);
      out.scrollIntoView({ block: "nearest" });
    };
    const d = zLoad();
    if (d.vor || d.nach) {
      show(d);
      // the voice list often arrives a moment later
      try {
        if (!zVoice()) speechSynthesis.addEventListener("voiceschanged", () => document.body.contains(out) && out.innerHTML && show(zLoad()), { once: true });
      } catch {}
    }
    window.addEventListener("hashchange", hush, { once: true });
  }

  /* ---------- topic page ---------- */
  /* clock card: the time once, then two lines to tap – offiziell and im Alltag (full hours: one line) */
  function clockCard(t, it, i) {
    const tr = trOf(it),
      line = (cls, tag, text, say, key) =>
        `<button type="button" class="es-cbtn ${cls}" data-say="${x(say)}" data-key="${key}" aria-label="${x(tag)}: ${x(text)} – anhören"><small>${x(tag)}</small><b>${x(text)}</b><span class="es-cplay" aria-hidden="true">🔊</span></button>`;
    return `<li class="es-card es-card-clock"><div class="es-cclock"><span class="es-vis">${visual(t, it)}</span><span class="es-word">${x(it.w)}</span>${tr ? `<span class="es-tr" lang="${lang}" dir="${RTL[lang] ? "rtl" : "ltr"}">${xt(tr)}</span>` : ""}</div>
      ${it.sayOff ? line("es-c-off", "offiziell", it.off, it.sayOff, itemKey(t, i) + "o") + line("es-c-all", "im Alltag", it.sub, sayOf(it), itemKey(t, i)) : line("es-c-both", "offiziell und im Alltag", it.sub, sayOf(it), itemKey(t, i))}</li>`;
  }
  function card(t, it, i) {
    if (it.time) return clockCard(t, it, i);
    const tr = trOf(it);
    return `<li class="es-card ${ART_CLS[it.art] || ""}"><button type="button" class="es-card-btn" data-say="${x(sayOf(it))}" data-key="${itemKey(t, i)}" aria-label="${x(label(it))} anhören">
      <span class="es-vis">${visual(t, it)}</span>
      <span class="es-word">${it.art ? `<em>${it.art}</em> ` : ""}${x(it.w)}</span>
      ${it.sub ? `<span class="es-sub">${x(it.sub)}</span>` : ""}${it.pl ? `<span class="es-sub">${x(it.pl)}</span>` : it.art ? '<span class="es-sub">ohne Plural</span>' : ""}
      ${tr ? `<span class="es-tr" lang="${lang}" dir="${RTL[lang] ? "rtl" : "ltr"}">${xt(tr)}</span>` : ""}
      <span class="es-play" aria-hidden="true">🔊</span></button></li>`;
  }
  function topicPage(id, part) {
    const t = topic(id);
    if (!t) return hub();
    const i = ES.topics.indexOf(t),
      prev = ES.topics[i - 1],
      next = ES.topics[i + 1];
    const hasTr = t.items.some((it) => it.tr);
    const modes = [
      ["hoeren", "🎧 Hören"],
      ...(isVisual(t) ? [["lesen", "📖 Lesen"]] : []),
      ...(t.items.filter((it) => it.art).length >= 4
        ? [["artikel", "der · die · das"]]
        : []),
    ];
    DM.page(`${DM.crumbs([["Erste Schritte", "#erste-schritte"], [t.title]])}
      <div class="dm-head"><p class="dm-kicker">${t.level} · Erste Schritte</p><h1><span aria-hidden="true">${t.icon}</span> ${x(t.title)}</h1><p class="dm-lead">${x(t.intro)}</p></div>
      ${t.id === "berufe" ? '<p class="dm-card es-more"><a href="#berufe"><b>Mehr Berufe:</b> 30 Berufe mit Arbeitsort, Dialog und Quiz →</a></p>' : ""}
      <div class="es-bar">${hasTr ? `<label class="es-lang">Übersetzung <select id="es-lang"><option value="de">keine</option>${ES.langs.map(([k, n]) => `<option value="${k}"${k === lang ? " selected" : ""}>${n}</option>`).join("")}</select></label>` : ""}<button type="button" class="dm-btn dm-btn-quiet" id="es-all"><span aria-hidden="true">▶</span> Alle anhören</button><a class="dm-btn dm-btn-quiet" href="material/arbeitsblaetter/${t.id === "uhrzeit" ? "uhrzeit-offiziell-und-im-alltag" : "es-" + t.id}.pdf" download target="_blank" rel="noopener"><span aria-hidden="true">📄</span> Arbeitsblatt (PDF)</a></div>
      ${t.items.some((it) => it.art) ? '<p class="es-legend"><span class="es-der">der</span> <span class="es-die">die</span> <span class="es-das">das</span> – die Farbe zeigt den Artikel.</p>' : ""}
      <ul class="es-grid${t.kind === "phrase" ? " es-grid-phrase" : ""}${t.kind === "clock" ? " es-grid-clock" : ""}${t.kind === "tile" ? " es-grid-tile" : ""}">${t.items.map((it, k) => card(t, it, k)).join("")}</ul>
      <section class="dm-section es-sent" aria-labelledby="es-sent-h"><h2 id="es-sent-h">Sätze zum Nachsprechen</h2><ol>${t.sentences.map(([s, say], k) => `<li><button type="button" class="es-sbtn" data-say="${x(say || s)}" data-key="${sentKey(t, k)}"><span aria-hidden="true">🔊</span><span>${x(s)}</span></button></li>`).join("")}</ol>
        <aside class="dm-note"><p>${x(t.tip)}</p><span>– Dennis</span></aside></section>
      ${t.id === "ich" ? zettel() : ""}
      <section class="dm-section es-quiz" aria-labelledby="es-quiz-h"><h2 id="es-quiz-h">Üben</h2>
        <div class="dm-tabs dm-tabs-small es-modes" role="group" aria-label="Übung wählen">${modes.map(([m, n], k) => `<button type="button" data-mode="${m}" aria-pressed="${k === 0}"><b>${n}</b></button>`).join("")}</div>
        <div id="es-quiz" aria-live="polite"></div></section>
      <nav class="es-pn" aria-label="Weitere Themen">${prev ? `<a class="dm-btn dm-btn-quiet" href="#erste-schritte/${prev.id}">← ${x(prev.title)}</a>` : "<span></span>"}${next ? `<a class="dm-btn" href="#erste-schritte/${next.id}">${x(next.title)} →</a>` : `<a class="dm-btn" href="#niveau/A1">Weiter mit A1 →</a>`}</nav>`);
    const main = $("main");
    $$("[data-say]", main).forEach(
      (b) => (b.onclick = () => play(b.dataset.say, b.dataset.key, b)),
    );
    if (t.id === "ich") {
      bindZettel();
      if (part === "zettel") [80, 500].forEach((ms) => setTimeout(() => $("#es-zettel")?.scrollIntoView(), ms));
    }
    const sel = $("#es-lang");
    if (sel)
      sel.onchange = () => {
        lang = sel.value;
        try {
          localStorage.setItem("dmd.eslang", lang);
        } catch {}
        topicPage(id);
      };
    let stopAll = false;
    $("#es-all").onclick = function () {
      const btns = $$(".es-card-btn, .es-cbtn", main);
      let k = 0;
      stopAll = false;
      const step = () => {
        if (stopAll || k >= btns.length || !document.body.contains(btns[0]))
          return;
        const b = btns[k++];
        b.scrollIntoView({ block: "nearest" });
        b.classList.add("is-playing");
        const ok = DM.speak(b.dataset.say, {
          key: b.dataset.key,
          onend: () => {
            b.classList.remove("is-playing");
            setTimeout(step, 450);
          },
        });
        if (ok === false) {
          b.classList.remove("is-playing");
        }
      };
      step();
    };
    $$(".es-modes button", main).forEach(
      (b) =>
        (b.onclick = () => {
          $$(".es-modes button", main).forEach((o) =>
            o.setAttribute("aria-pressed", String(o === b)),
          );
          quiz(t, b.dataset.mode);
        }),
    );
    quiz(t, modes[0][0]);
  }

  /* ---------- quiz: 6 rounds ---------- */
  const shuffle = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  function quiz(t, mode) {
    const box = $("#es-quiz");
    if (!box) return;
    const pool = t.items
      .map((it, i) => ({ it, i }))
      .filter((o) => mode !== "artikel" || o.it.art);
    const rounds = shuffle(pool).slice(0, Math.min(6, pool.length));
    let r = 0,
      score = 0;
    // tiles show only the big sign (B, 13); emoji tiles (times of day) show their word instead
    const optText = (it) =>
      t.kind === "tile" && !/[\p{L}\p{N}]/u.test(it.w) ? it.sub : it.w;
    const optHtml = (o, k) =>
      `<button type="button" class="es-opt" data-k="${k}">${isVisual(t) ? visual(t, o.it) : `<span class="es-opt-w">${x(optText(o.it))}</span>`}<span class="es-sr">${x(label(o.it))}</span></button>`;
    function round() {
      if (r >= rounds.length) return finish();
      const cur = rounds[r];
      if (mode === "artikel") {
        box.innerHTML = `<p class="es-q">Aufgabe ${r + 1} von ${rounds.length}: Welcher Artikel?</p><div class="es-qvis">${visual(t, cur.it, true)}<b class="es-qword">___ ${x(cur.it.w)}</b></div><div class="es-opts es-opts-art">${["der", "die", "das"].map((a) => `<button type="button" class="es-opt es-${a}" data-a="${a}">${a}</button>`).join("")}</div><p class="es-fb" role="status"></p>`;
        $$(".es-opt", box).forEach(
          (b) =>
            (b.onclick = () =>
              answer(
                b,
                b.dataset.a === cur.it.art,
                `${cur.it.art} ${cur.it.w}`,
                cur,
              )),
        );
        return;
      }
      const others = shuffle(pool.filter((o) => o !== cur)).slice(0, 3),
        opts = shuffle([cur, ...others]);
      box.innerHTML = `<p class="es-q">Aufgabe ${r + 1} von ${rounds.length}: ${mode === "hoeren" ? "Hör zu. Was passt?" : "Lies das Wort. Welches Bild passt?"}</p>
        ${mode === "hoeren" ? `<p><button type="button" class="dm-btn es-hear"><span aria-hidden="true">🔊</span> Anhören</button></p>` : `<p class="es-qword es-qword-big">${x(label(cur.it))}</p>`}
        <div class="es-opts${isVisual(t) ? "" : " es-opts-text"}">${opts.map((o, k) => optHtml(o, k)).join("")}</div><p class="es-fb" role="status"></p>`;
      const hear = $(".es-hear", box);
      if (hear) {
        hear.onclick = () => play(sayOf(cur.it), itemKey(t, cur.i), hear);
        setTimeout(() => hear.click(), 250);
      }
      $$(".es-opt", box).forEach(
        (b) =>
          (b.onclick = () =>
            answer(b, opts[+b.dataset.k] === cur, label(cur.it), cur, opts)),
      );
    }
    // short reason for the article where a safe rule exists (word endings)
    const artWhy = (it) => {
      const w = it.w.toLowerCase();
      const m = w.match(/(ung|heit|keit|schaft|ion|tät)$/);
      if (it.art === "die" && m) return `Wörter auf -${m[1]} haben fast immer „die“.`;
      if (it.art === "das" && /(chen|lein)$/.test(w))
        return "Wörter auf -chen und -lein haben „das“.";
      if (it.art === "die" && /e$/.test(w))
        return "Viele Wörter auf -e haben „die“.";
      return "";
    };
    // wrong answer -> mistakes notebook (fehlerheft.js)
    function note(cur, opts) {
      if (!window.DMFehler || !cur) return;
      const it = cur.it,
        shown = (o) => (t.kind === "tile" ? optText(o) : label(o)),
        base = {
          src: "Erste Schritte: " + t.title,
          level: t.level,
          speak: sayOf(it),
          lkey: itemKey(t, cur.i),
        };
      if (mode === "artikel")
        return DMFehler.add({
          ...base,
          q: `Der, die oder das? ___ ${it.w}`,
          a: `${it.art} ${it.w}`,
          opts: ["der", "die", "das"].map((a) => `${a} ${it.w}`),
          hint: [artWhy(it), it.pl ? "Plural: " + it.pl : ""]
            .filter(Boolean)
            .join(" "),
        });
      const texts = (opts || []).map((o) => shown(o.it));
      if (mode === "lesen" && it.img)
        return DMFehler.add({
          ...base,
          q: it.img.includes("/") ? "Was ist das?" : `Was ist das? ${it.img}`,
          img: it.img.includes("/") ? `assets/${it.img}.webp` : "",
          a: shown(it),
          opts: texts,
        });
      DMFehler.add({
        ...base,
        q: "Hör zu. Was passt?",
        listen: sayOf(it),
        a: shown(it),
        opts: texts,
      });
    }
    function answer(btn, ok, right, cur, opts) {
      $$(".es-opt", box).forEach((b) => (b.disabled = true));
      btn.classList.add(ok ? "is-right" : "is-wrong");
      if (ok) score++;
      if (!ok) {
        const k = $$(".es-opt", box).find((b) =>
          b.dataset.a
            ? b.dataset.a === rounds[r].it.art
            : b.querySelector(".es-sr")?.textContent === right,
        );
        if (k) k.classList.add("is-right");
      }
      if (!ok) note(cur, opts);
      // feedback with a reason: the word with its coloured article, plural, a short rule, and the audio
      const it = cur.it,
        why = mode === "artikel" ? artWhy(it) : "";
      $(".es-fb", box).innerHTML =
        `${ok ? "✓ Richtig!" : "✗ Richtig ist:"} <b class="es-fbw${it.art ? " es-" + it.art : ""}">${it.art ? `<em>${it.art}</em> ${x(it.w)}` : x(right)}</b> <button type="button" class="es-fbsay" aria-label="Anhören: ${x(label(it))}">🔊</button>${mode === "artikel" && it.pl ? `<span class="es-why">Plural: ${x(it.pl)}</span>` : ""}${why ? `<span class="es-why">💡 ${x(why)}</span>` : ""} <button type="button" class="dm-btn es-next">${r + 1 < rounds.length ? "Weiter →" : "Ergebnis"}</button>`;
      const sb = $(".es-fbsay", box);
      sb.onclick = () => play(sayOf(it), itemKey(t, cur.i), sb);
      // hear the right word: always in the article quiz, otherwise after a mistake
      if (mode === "artikel" || !ok) sb.click();
      const nx = $(".es-next", box);
      nx.onclick = () => {
        r++;
        round();
      };
      nx.focus();
    }
    function finish() {
      const good = score >= rounds.length - 1;
      if (good) {
        mem.done["es:" + t.id] = Date.now();
        DM.save && DM.save();
        if (DM.celebrate)
          try {
            DM.celebrate();
          } catch {}
      }
      // topic passed = course step done: tick it off now and say so ("✓ gespeichert – Schritt 3 von 19"), with the way on
      let saved = "";
      if (good) {
        let k = null, nx = null;
        try {
          k = window.DMKurs && DMKurs.complete ? DMKurs.complete("erste-schritte/" + t.id, { quiet: true }) : null;
          nx = k && DMKurs.next ? DMKurs.next(k.lv) : null;
        } catch {}
        saved = k
          ? `<p class="es-saved" role="status">✓ gespeichert – Schritt ${k.no} von ${k.total} · Kurs ${x(k.lv)}</p>${nx && !nx.allDone ? `<a class="dm-btn es-saved-go" href="${x(nx.href)}">Weiter im Kurs ${x(k.lv)} ▶<small>${x(nx.title)}</small></a>` : ""}`
          : `<p class="es-saved" role="status">✓ gespeichert</p>`;
      }
      box.innerHTML = `<div class="es-result"><p class="es-score">${score} / ${rounds.length}</p><p>${good ? "Super! Thema geschafft. ✓" : score * 2 < rounds.length ? "Noch nicht. Hör dir die Karten noch einmal an und versuch es wieder." : "Gut gemacht! Hör dir die Karten noch einmal an und versuch es wieder."}</p>${saved}<p class="dm-row"><button type="button" class="dm-btn${saved.includes("es-saved-go") ? " dm-btn-quiet" : ""}" id="es-again">Neue Runde ↻</button></p></div>`;
      $("#es-again").onclick = () => quiz(t, mode);
    }
    round();
  }

  /* ---------- level page: everything for one level ---------- */
  const LEVEL_PATHS = {
    A0: ["start"],
    A1: ["start", "sprechen", "schreiben"],
    A2: ["dtz", "sprechen", "schreiben", "lid"],
    B1: ["telcb1", "dtz", "dtbb1", "bridge", "sprechen", "schreiben"],
    B2: ["telcb2", "dtbb2", "bridge", "repeat", "sprechen", "schreiben"],
  };
  const tile = (href, ico, title, sub, dl) =>
    `<li><a class="es-link" href="${x(href)}"${dl ? ' download target="_blank" rel="noopener"' : ""}><span class="es-link-ic" aria-hidden="true">${ico}</span><span><b>${x(title)}</b>${sub ? `<small>${x(sub)}</small>` : ""}</span></a></li>`;
  const block = (id, title, items, more) =>
    items.length
      ? `<section class="dm-section es-lv-sec" aria-labelledby="lv-${id}"><div class="dm-section-head"><h2 id="lv-${id}">${title}</h2>${more || ""}</div><ul class="es-links">${items.join("")}</ul></section>`
      : "";
  const hasLv = (s, lv) =>
    String(s || "")
      .split(/[–-]/)
      .map((t) => t.trim())
      .some(
        (a, i, arr) =>
          a === lv ||
          (arr.length === 2 &&
            ["A1", "A2", "B1", "B2", "C1"].indexOf(lv) >
              ["A1", "A2", "B1", "B2", "C1"].indexOf(arr[0]) &&
            ["A1", "A2", "B1", "B2", "C1"].indexOf(lv) <
              ["A1", "A2", "B1", "B2", "C1"].indexOf(arr[1])),
      );
  /* exam preparation per level: one group per exam (online training, preparation, mock exams, printable PDFs) */
  const SIM = "material/simulation/";
  const mock = (id, name, n) =>
    tile(`#simulation/${id}`, "⏱️", `${name} · Probeprüfung ${n}`, "Mit Zeit und Auswertung");
  const mockPdf = (id, name, n) =>
    tile(`${SIM}${id}-schriftlich.pdf`, "📄", `${name} · Probeprüfung ${n} zum Ausdrucken`, "PDF · mit Lösungen und Antwortbogen", true);
  const EXAM = {
    dtz: () => ({
      h: "DTZ – Deutsch-Test für Zuwanderer (A2–B1)",
      items: [
        tile("#pruefung/dtz", "🎯", "DTZ-Prüfungstraining", "Alle Prüfungsteile mit Übungen"),
        tile("#dtz-30-tage", "📅", "DTZ in 30 Tagen", "Lernplan Tag für Tag"),
        tile("/dtz-schreiben/", "✍️", "DTZ Schreiben", "Übungen, Muster, Timer"),
        tile("#bild", "🖼️", "Bild beschreiben", "Sprechen Teil 2 – Schritt für Schritt"),
        tile("#pruefungsinfo/dtz", "ℹ️", "DTZ-Infos", "Ablauf, Punkte, Anmeldung"),
        ...[["dtz", 1], ["dtz-2", 2], ["dtz-3", 3]].map(([id, n]) => mock(id, "DTZ", n)),
        ...[["dtz", 1], ["dtz-2", 2], ["dtz-3", 3]].map(([id, n]) => mockPdf(id, "DTZ", n)),
      ],
    }),
    lid: () => ({
      h: "Leben in Deutschland",
      items: [
        tile("#lid", "🇩🇪", "LiD-Trainer: alle 310 Fragen", "Block für Block, Fehler wiederholen"),
        tile("#simulation/lid", "⏱️", "LiD · Probetest", "33 Fragen · 60 Minuten"),
        tile(`${SIM}lid-test-1.pdf`, "📄", "LiD · Probetest 1 zum Ausdrucken", "PDF · mit Lösungen", true),
        tile(`${SIM}lid-test-2.pdf`, "📄", "LiD · Probetest 2 zum Ausdrucken", "PDF · mit Lösungen", true),
      ],
    }),
    telcb1: () => ({
      h: "telc Deutsch B1",
      items: [
        tile("#pruefung/telcb1", "🎯", "telc B1 – Prüfungstraining", "Lesen, Hören, Schreiben, Sprechen"),
        tile("#vorbereitung/telc-b1", "🧭", "Aufbau und Strategien", "Jeder Teil mit Fallen und Lernplan"),
        tile("#b1-30-tage/telc", "📅", "B1 in 30 Tagen", "Lernplan telc B1 Tag für Tag"),
        ...[["telc-b1", 1], ["telc-b1-2", 2]].map(([id, n]) => mock(id, "telc B1", n)),
        ...[["telc-b1", 1], ["telc-b1-2", 2]].map(([id, n]) => mockPdf(id, "telc B1", n)),
      ],
    }),
    dtbb1: () => ({
      h: "DTB B1 – Deutsch-Test für den Beruf",
      items: [
        tile("#pruefung/dtbb1", "🎯", "DTB B1 – Prüfungstraining", "Kunden-E-Mail, Notiz, Gespräche im Team"),
        tile("#vorbereitung/dtb-b1", "🧭", "Aufbau und Strategien", "Jeder Teil mit Fallen und Lernplan"),
        tile("#b1-30-tage/dtb", "📅", "B1 in 30 Tagen", "Lernplan DTB B1 Tag für Tag"),
        ...[["dtb-b1", 1], ["dtb-b1-2", 2], ["dtb-b1-3", 3], ["dtb-b1-4", 4]].map(([id, n]) => mock(id, "DTB B1", n)),
        ...[["dtb-b1", 1], ["dtb-b1-2", 2], ["dtb-b1-3", 3], ["dtb-b1-4", 4]].map(([id, n]) => mockPdf(id, "DTB B1", n)),
      ],
    }),
    telcb2: () => ({
      h: "telc Deutsch B2",
      items: [
        tile("#pruefung/telcb2", "🎯", "telc B2 – Prüfungstraining", "Lesen, Hören, E-Mail, Sprechen"),
        tile("#vorbereitung/telc-b2", "🧭", "Aufbau und Strategien", "Jeder Teil mit Fallen und Lernplan"),
        tile("#b2-30-tage/telc", "📅", "B2 in 30 Tagen", "Lernplan telc B2 Tag für Tag"),
        tile("#telc-b2-sprechen/1", "🎤", "Sprechen üben: Präsentation, Diskussion, Planen", "Neue Aufgaben auf Knopfdruck, mit Timer und Redemitteln"),
        tile("#sprachbausteine/telcb2", "🧩", "Sprachbausteine üben", "Lückentexte Teil 1 und 2 mit Erklärung"),
        ...[["telc-b2", 1], ["telc-b2-2", 2]].map(([id, n]) => mock(id, "telc B2", n)),
        ...[["telc-b2", 1], ["telc-b2-2", 2]].map(([id, n]) => mockPdf(id, "telc B2", n)),
      ],
    }),
    dtbb2: () => ({
      h: "DTB B2 – Deutsch-Test für den Beruf",
      items: [
        tile("#pruefung/dtbb2", "🎯", "DTB B2 – Prüfungstraining", "Beschwerde, Telefonnotiz, Besprechung"),
        tile("#vorbereitung/dtb-b2", "🧭", "Aufbau und Strategien", "Jeder Teil mit Fallen und Lernplan"),
        tile("#b2-30-tage/dtb", "📅", "B2 in 30 Tagen", "Lernplan DTB B2 Tag für Tag"),
        tile("#sprachbausteine/dtbb2", "🧩", "Sprachbausteine üben", "Mitarbeiterinfo und E-Mail mit Erklärung"),
        ...[["dtb-b2", 1], ["dtb-b2-2", 2], ["dtb-b2-3", 3], ["dtb-b2-4", 4], ["dtb-b2-5", 5]].map(([id, n]) => mock(id, "DTB B2", n)),
        ...[["dtb-b2", 1], ["dtb-b2-2", 2], ["dtb-b2-3", 3], ["dtb-b2-4", 4], ["dtb-b2-5", 5]].map(([id, n]) => mockPdf(id, "DTB B2", n)),
      ],
    }),
    start: () => ({
      h: "Dein Weg zur Prüfung",
      items: [
        tile("#einstufung", "🧭", "Einstufungstest", "5 Minuten · finde dein Niveau"),
        tile("#pruefungsinfo", "ℹ️", "Welche Prüfung brauche ich?", "DTZ, telc, DTB, Leben in Deutschland"),
        tile("#pruefung/dtz", "🎯", "Ziel nach A2: der DTZ", "So sieht die Prüfung im Integrationskurs aus"),
      ],
    }),
  };
  const LEVEL_EXAMS = {
    A0: ["start"],
    A1: ["start", "lid"],
    A2: ["dtz", "lid"],
    B1: ["dtz", "telcb1", "dtbb1", "lid"],
    B2: ["telcb2", "dtbb2"],
  };
  /* B2 (telc / DTB) and B1 (DTZ / telc / DTB) have several exam formats: a switch shows only one of them or all
     (choice remembered on this device, the key is shared with the 30-day plans b2-30.js / b1-30.js) */
  const fmtLi = (li, f) => (f ? li.replace("<li>", `<li data-fmt="${f}">`) : li);
  const FMTS = {
    B2: { key: "dmd.b2fmt", opts: [["telc", "telc Deutsch B2", "allgemein"], ["dtb", "DTB B2", "Deutsch-Test für den Beruf"]], all: "Beide / weiß noch nicht", diff: "Unterschied telc B2 und DTB B2?" },
    B1: { key: "dmd.b1fmt", opts: [["dtz", "DTZ", "Integrationskurs"], ["telc", "telc Deutsch B1", "allgemein"], ["dtb", "DTB B1", "Deutsch-Test für den Beruf"]], all: "Alle / weiß noch nicht", diff: "Welche Prüfung passt zu mir?" },
  };
  let fmtLv = "B2";
  const FMT_KEY = () => FMTS[fmtLv].key;
  const fmtGet = () => { try { return localStorage.getItem(FMT_KEY()) || "all"; } catch { return "all"; } };
  const fmtSwitch = () => {
    const cur = fmtGet(), F = FMTS[fmtLv];
    const b = (v, label, sub) => `<button type="button" class="es-fmt-b" data-fmt-set="${v}" aria-pressed="${cur === v}"><b>${label}</b><small>${sub}</small></button>`;
    return `<section class="es-fmt" aria-labelledby="es-fmt-h"><h2 id="es-fmt-h" class="es-fmt-h">Welche Prüfung machst du?</h2><div class="es-fmt-row${F.opts.length > 2 ? " es-fmt-row-4" : ""}" role="group" aria-labelledby="es-fmt-h">${F.opts.map((o) => b(...o)).join("")}${b("all", F.all, "alles zeigen")}</div><p class="es-fmt-status" role="status" aria-live="polite"></p><p class="es-fmt-note"><a href="#pruefungsinfo">${F.diff}</a></p></section>`;
  };
  const fmtLabel = (v) => {
    const F = FMTS[fmtLv], o = F.opts.find((q) => q[0] === v);
    return o ? "nur " + o[1] : F.opts.map((q) => q[1]).join(", ");
  };
  function fmtBind() {
    const wrap = document.querySelector(".es-fmtwrap");
    document.querySelectorAll("[data-fmt-set]").forEach((btn) => (btn.onclick = () => {
      const v = btn.dataset.fmtSet;
      try { localStorage.setItem(FMT_KEY(), v); } catch {}
      if (wrap) wrap.dataset.show = v;
      document.querySelectorAll("[data-fmt-set]").forEach((o) => o.setAttribute("aria-pressed", String(o === btn)));
      lvProgress();
      // visible feedback: the change happens further down the page, so confirm it and scroll there
      const st = document.querySelector(".es-fmt-status");
      if (st) st.innerHTML = `✓ Du siehst jetzt ${fmtLabel(v)}. <a href="#lv-exam" class="es-fmt-jump">Zur Prüfungsvorbereitung ↓</a>`;
      const target = document.getElementById("lv-exam");
      if (target) target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }));
    document.querySelector(".es-fmt")?.addEventListener("click", (e) => {
      const a = e.target.closest(".es-fmt-jump");
      if (!a) return;
      e.preventDefault();
      document.getElementById("lv-exam")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  function examSection(lv) {
    const FMT = { telcb2: "telc", dtbb2: "dtb", telcb1: "telc", dtbb1: "dtb", ...(lv === "B1" ? { dtz: "dtz" } : {}) };
    const groups = (LEVEL_EXAMS[lv] || []).map((k) => ({ ...EXAM[k](), fmt: FMT[k] || "" }));
    if (!groups.length) return "";
    return `<section class="dm-section es-lv-sec es-lv-exam" aria-labelledby="lv-exam"><div class="dm-section-head"><h2 id="lv-exam">Prüfungsvorbereitung</h2><a href="#pruefung">Alle Prüfungen</a></div>${groups
      .map((g) => `<div class="es-fmtgrp"${g.fmt ? ` data-fmt="${g.fmt}"` : ""}><h3 class="es-lv-h3">${x(g.h)}</h3><ul class="es-links">${g.items.join("")}</ul></div>`)
      .join("")}</section>`;
  }
  /* level page progress: which tiles were opened on this device (DM.store.seen = { "<href>": timestamp }, saved with DM.save,
     part of the learning-progress backup) plus results that already exist elsewhere (lessons, listening, reading, mock exams …).
     Nothing is sent anywhere. */
  const seenStore = () => (mem.seen ||= {});
  function doneElsewhere(href) {
    const m = /^#([^/]+)\/?([^/]*)/.exec(href || "");
    if (!m) return false;
    const [, r, id] = m, d = mem.done || {};
    const anyKey = (pre) => Object.keys(d).some((k) => k.startsWith(pre));
    try {
      if (r === "lektion") return !!d["lektion:" + id] || (typeof platformDone !== "undefined" && platformDone.has(id));
      if (r === "hoeren") return anyKey(`hoeren:${id}:`);
      if (r === "lesen") return ((DM.reading || []).find((s) => s.id === id)?.items || []).some((it) => d["lesen:" + it.id] !== undefined);
      if (r === "lernweg") return anyKey(`weg:${id}:`);
      if (r === "simulation") {
        const sim = mem.sim || {};
        return !!(sim.done && sim.done[id] && Object.keys(sim.done[id]).length) || !!(sim[id + "_hist"] || []).length;
      }
      if (r === "b2-30-tage") return !!Object.keys((mem.b2_30 && mem.b2_30[id] && mem.b2_30[id].done) || {}).length;
      if (r === "sprachbausteine") { const pre = { telcb2: "telc", dtbb2: "dtb" }[id] || (id ? id + "|" : ""); return Object.keys(mem.sb || {}).some((k) => k.startsWith(pre)); }
      if (r === "b2-woerter") return !!Object.keys((mem.b2w && mem.b2w.s) || {}).length;
      if (r === "b1-30-tage") return !!Object.keys((mem.b1_30 && mem.b1_30[id] && mem.b1_30[id].done) || {}).length;
      if (/^(a1|dtz|b1|c1)-woerter$/.test(r)) { const w = mem["w_" + r.split("-")[0]]; return !!Object.keys((w && w.s) || {}).length; }
      if (r === "dtz-30-tage") return !!Object.keys((mem.dtz30 && mem.dtz30.done) || {}).length;
    } catch {}
    return false;
  }
  const isSeen = (href) => !!seenStore()[href] || doneElsewhere(href);
  function lvProgress() {
    const wrap = $(".es-fmtwrap"), out = $("#es-prog");
    if (!wrap || !out) return;
    const show = wrap.dataset.show || "all";
    const hrefs = new Set();
    $$("a.es-link, a.es-tcard", wrap).forEach((a) => {
      const href = a.getAttribute("href"), on = isSeen(href);
      if (on && a.classList.contains("es-link") && !a.classList.contains("is-seen")) {
        a.classList.add("is-seen");
        a.insertAdjacentHTML("beforeend", '<span class="es-seen" aria-hidden="true">✓</span><span class="dm-sr"> – bereits geöffnet</span>');
      }
      const g = a.closest("[data-fmt]");
      if (show === "all" || !g || g.dataset.fmt === show) hrefs.add(href);
    });
    const total = hrefs.size, n = [...hrefs].filter(isSeen).length, pct = total ? Math.round((n / total) * 100) : 0;
    out.innerHTML = `<p class="es-prog-t">Du hast <b>${n} von ${total}</b> Materialien geöffnet</p><div class="es-prog-bar" role="progressbar" aria-label="Geöffnete Materialien" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}" aria-valuetext="${n} von ${total}"><span style="width:${pct}%"></span></div><p class="es-prog-note">Nur auf diesem Gerät gespeichert · <a href="#lernstand">Lernstand sichern</a></p>`;
  }
  function lvTrack() {
    const wrap = $(".es-fmtwrap");
    if (!wrap) return;
    const mark = (e) => {
      const a = e.target.closest && e.target.closest("a.es-link, a.es-tcard");
      if (!a || (e.type === "auxclick" && e.button !== 1)) return;
      seenStore()[a.getAttribute("href")] = Date.now();
      DM.save && DM.save();
      lvProgress();
    };
    wrap.addEventListener("click", mark);
    wrap.addEventListener("auxclick", mark);
  }
  /* C1: no course and no practice exam, only a short page with the material there is. All numbers are counted from the data.
     The chosen level of the learner (mem.level) stays as it is. */
  function c1Page() {
    const wait = Promise.all(["lieder", "wc1"].map((g) => window.DMLazy.group(g)));
    return wait.then(() => {
      const songs = (DM.songs || []).filter((s) => s.level === "C1").length;
      const books = ((DM.lesebuch || {}).books || []).filter((b) => b.level === "C1").length;
      const words = (((DM.woerter || {}).c1 || {}).themes || []).reduce((n, t) => n + t.words.length, 0);
      DM.page(`${DM.crumbs([["Niveau C1"]])}
      <div class="dm-head"><h1>C1: Lesen, Lieder, Wörter</h1><p class="dm-lead">Für C1 gibt es hier keinen Kurs und keine Probeprüfung, aber Material zum Weiterlernen.</p></div>
      <ul class="es-links">${tile("/lesen/", "📚", `${books} Lesebücher mit Übungen`, "Holunderhof 7 · Café Komma · Fundbüro Gleis 9 · Fehroog")}${tile("#lieder/C1", "🎵", `${songs} Lieder mit Text und Aufgaben`, "Mit Lösungen und PDF")}${tile("#c1-woerter", "🗂️", `${words} Wörter und Wendungen`, "Karteikarten · auch Redemittel aus dem Lesebuch")}${tile("#grammatik", "🧩", "Grammatik C1 und B2", "Regeln, Beispiele, Übungen")}${tile("#ueben/schreiben/B2/amtsdeutsch", "📄", "Amtsdeutsch und Klartext", "Behördensprache verstehen und selbst schreiben")}</ul>`);
    });
  }
  function levelPage(lv) {
    if (lv === "C1") return c1Page();
    if (!LV_NAME[lv]) lv = "A1";
    mem.level = lv;
    if (FMTS[lv]) fmtLv = lv;
    DM.save && DM.save();
    const L = lv === "A0" ? "A1" : lv;
    const LS =
      typeof lessons !== "undefined"
        ? lessons.filter((l) => l.level === L)
        : [];
    const es = ES.topics.filter(
      (t) => t.level === lv || (lv === "A1" && t.level === "A0"),
    );
    const mats = (DM.materials || []).filter((m) => hasLv(m.level, L));
    const paths = (LEVEL_PATHS[lv] || []).filter(
      (id) => DM.paths && DM.paths[id],
    );
    const hoer = Object.entries(DM.listeningExam || {}).filter(([, s]) =>
      hasLv(s.level, L),
    );
    const les = (DM.reading || []).filter((s) => hasLv(s.level, L));
    const S = [];
    if (lv === "A0") {
      S.push(
        `<section class="dm-section es-lv-sec" aria-labelledby="lv-es"><div class="dm-section-head"><h2 id="lv-es">1 · Erste Schritte: Bildkarten mit Ton</h2><p>${doneCount(es)} von ${es.length} geschafft</p></div><p>Starte hier. Jedes Thema hat Bilder, Ton und kleine Übungen. Die Übersetzung kannst du in deine Sprache stellen.</p>${topicGrid(es)}</section>`,
      );
      S.push(
        block(
          "next",
          "2 · Danach: die ersten Lektionen",
          LS.slice(0, 3).map((l) =>
            tile("#lektion/" + l.id, "📘", l.title, "Lektion · A1"),
          ),
        ),
      );
      S.push(
        block("ueben", "3 · Hören, sprechen, spielen", [
          tile("#kurs/A0", "🧭", "Mein Kurs A0", "Immer der nächste Schritt – Tag für Tag"),
          tile("#laute", "🔤", "Laute und Buchstaben", "ä, ö, ü, ei, ch … hören und nachsprechen"),
          tile("#a1-woerter", "🗂️", "Erste Wörter – Karteikarten zum Umdrehen", "Familie, Wohnen, Essen, Einkaufen … mit Ton"),
          tile(
            "#ueben/sprechen/A1/0",
            "💬",
            "Mich vorstellen",
            "Sprechen · A1",
          ),
          tile("#spiele/zahlen", "🔢", "Zahlen-Ohr", "Spiel · Zahlen hören"),
          tile(
            "#spiele/artikel",
            "👆",
            "Der, die, das – Wisch!",
            "Spiel · Artikel",
          ),
          tile("#spiele/memory", "🃏", "Wort-Memory", "Spiel"),
          tile("#lieder/A1", "🎵", "Lieder A1", "Mitsingen und lernen"),
          tile(
            "#hallo",
            "🎧",
            "Dennis in deiner Sprache",
            "Hilfe in deiner Sprache",
          ),
        ]),
      );
      const esPdf = (DM.materials || []).filter((m) => /\/es-[\w-]+\.pdf$/.test(m.file));
      if (esPdf.length)
        S.push(
          block(
            "pdf",
            "4 · Zum Ausdrucken: Erste-Schritte-Arbeitsblätter",
            esPdf.map((m) => tile(m.file, "📄", m.title.replace(/^(Erste Schritte|Bildwörter): /, ""), `${m.pages} ${m.pages === 1 ? "Seite" : "Seiten"}${m.loes ? " · mit Lösungen" : ""} · mit Bildern`, true)),
            `<a href="#material/alle/A1">Alle A1-PDFs</a>`,
          ),
        );
      S.push(examSection(lv));
    } else {
      if (es.length)
        S.push(
          `<section class="dm-section es-lv-sec" aria-labelledby="lv-es"><div class="dm-section-head"><h2 id="lv-es">Bildkarten mit Ton</h2><a href="#erste-schritte">Alle Themen</a></div>${topicGrid(lv === "A1" ? es.filter((t) => t.level === "A1") : es)}${lv === "A1" ? `<p class="dm-small">Noch ganz am Anfang? <a href="#niveau/A0">Zu den A0-Themen</a> (Alphabet, Zahlen, Farben …).</p>` : ""}</section>`,
        );
      S.push(
        block(
          "lek",
          "Lektionen",
          LS.map((l) =>
            tile("#lektion/" + l.id, "📘", l.title, `Lektion · ${l.level}`),
          ),
          `<a href="#lernen/${L}">Alle ${L}-Lektionen</a>`,
        ),
      );
      S.push(examSection(lv));
      S.push(
        block(
          "wort",
          "Wortschatz",
          [
            ...(["A1", "A2", "B1", "B2"].includes(lv) ? [tile("#spiele/karteikarten/" + lv.toLowerCase(), "🃏", `▶ Wörter wischen ${lv} – als Wischspiel üben`, "Karteikarten mit Wiederholung · gleicher Stand wie die Wörter-Seiten")] : []),
            ...(lv === "B2" ? [tile("#b2-woerter", "🗂️", "B2-Wörter nach Prüfungsthemen – Karteikarten", "8 Themen · Wort, Artikel, Plural, Beispielsatz"), tile("#niveau/C1", "🚀", "Weiter mit C1: Lesen, Lieder, Wörter", "Material zum Weiterlernen")] : []),
            ...(lv === "B1" ? [tile("#b1-woerter", "🗂️", "B1-Wörter nach Prüfungsthemen – Karteikarten", "telc B1 und DTB B1 · 8 Themen mit Beispielsatz")] : []),
            ...(lv === "A2" || lv === "B1" ? [fmtLi(tile("#dtz-woerter", "🗂️", "DTZ-Wörter nach Prüfungsthemen – Karteikarten", "Wohnen, Arbeit, Ämter, Gesundheit … · mit Beispielsatz"), lv === "B1" ? "dtz" : "")] : []),
            ...(lv === "A1" ? [tile("#a1-woerter", "🗂️", "A1-Wörter nach Alltagsthemen – Karteikarten", "8 Themen · Wort, Artikel, Plural, Beispielsatz"), tile("#berufe", "👩‍🔧", "Berufe A1 – 30 Berufe mit Ton, Dialog und Quiz", "der/die, Plural, Arbeitsort, Beispielsatz")] : []),
            ...LS.map((l) =>
            tile(
              "#wortschatz/" + l.id + "/0",
              "🗂️",
              l.title.replace(/[.!?]$/, ""),
              "20 Wortkarten mit Bild und Lernspielen",
            ),
          ),
          ],
        ),
      );
      S.push(
        block("ueben", "Sprechen und Schreiben", [
          tile(
            `#ueben/sprechen/${L}`,
            "💬",
            `Sprechen ${L}`,
            "Gespräche aus dem Alltag",
          ),
          tile(
            `#ueben/schreiben/${L}`,
            "✍️",
            `Schreiben ${L}`,
            "Mit Sofort-Korrektur und Mustertext",
          ),
        ]),
      );
      S.push(
        block("hl", "Hören und Lesen", [
          ...hoer.map(([id, s]) =>
            fmtLi(tile("#hoeren/" + id, "🎧", s.title, `Hören · ${s.level}`), /DTB/.test(s.title) ? "dtb" : /telc/i.test(s.title) ? "telc" : lv === "B1" && /DTZ/.test(s.title) ? "dtz" : ""),
          ),
          ...les.map((s) =>
            tile("#lesen/" + s.id, "📖", s.title, `Lesen · ${s.level}`),
          ),
          ...((DM.lesebuch || {}).books || []).filter((b) => hasLv(b.level, L)).map((b) =>
            tile("#lesen/buch/" + b.id, "📚", b.title, `Lesebuch · ${b.level} · mit Übungen und PDF`),
          ),
        ]),
      );
      const lessonPdfs = LS.map((l) =>
        tile(`material/${l.id}.pdf`, "📘", `Lektion: ${l.title}`, `${l.level} · Arbeitsblatt zur Lektion`, true),
      );
      const matTile = (m) =>
        tile(
          m.file,
          "📄",
          m.title,
          `${m.level} · ${m.pages} ${m.pages === 1 ? "Seite" : "Seiten"}${m.loes ? " · mit Lösungen" : ""}`,
          true,
        );
      const allPdfs = `<a href="#material/alle/${L}">Alle ${mats.length} PDFs</a>`;
      // B1: DTZ sheets (A2–B1) belong to the DTZ format
      const mf = (m) => m.fmt || (lv === "B1" && /\/(dtz-|bild-beschreiben)/.test(m.file) ? "dtz" : "");
      if (mats.some(mf)) {
        // levels with several exam formats (B1, B2): shared material first, then one group per exam format
        const groups = [
          ["Für alle Prüfungen: Grammatik, Wortschatz, Sprechen", mats.filter((m) => !mf(m)).map(matTile)],
          ["DTZ – Deutsch-Test für Zuwanderer", mats.filter((m) => mf(m) === "dtz").map(matTile), "dtz"],
          [`DTB ${L} – Deutsch-Test für den Beruf`, mats.filter((m) => mf(m) === "dtb").map(matTile), "dtb"],
          [`telc Deutsch ${L} – allgemein`, mats.filter((m) => mf(m) === "telc").map(matTile), "telc"],
          ["Arbeitsblätter zu den Lektionen", lessonPdfs],
        ].filter(([, items]) => items.length);
        S.push(
          `<section class="dm-section es-lv-sec es-lv-exam" aria-labelledby="lv-pdf"><div class="dm-section-head"><h2 id="lv-pdf">Arbeitsblätter zum Ausdrucken (PDF)</h2>${allPdfs}</div>${groups
            .map(([h, items, f]) => `<div class="es-fmtgrp"${f ? ` data-fmt="${f}"` : ""}><h3 class="es-lv-h3">${x(h)}</h3><ul class="es-links">${items.join("")}</ul></div>`)
            .join("")}</section>`,
        );
      } else {
        S.push(block("pdf", "Arbeitsblätter zum Ausdrucken (PDF)", [...lessonPdfs, ...mats.slice(0, 24).map(matTile)], allPdfs));
      }
      S.push(
        block("mehr", "Lieder und Spiele", [
          tile("#lieder/" + L, "🎵", `Lieder ${L}`, "Mit Text und Aufgaben"),
          tile("#spiele", "🎮", "Lernspiele", "Artikel, Verben, Alltag …"),
          // A1 starter Kahoots (first lesson: greetings, W-questions, verb endings)
          ...(L === "A1"
            ? [
                tile("https://create.kahoot.it/details/caed22fa-4a08-4c41-8d6a-6616a9f5e574", "🟣", "Kahoot: Hallo! Wer bist du?", "A1 · Wortschatz · 20 Fragen"),
                tile("https://create.kahoot.it/details/024875d1-ddc3-458c-9f95-91fed7863ff2", "🟣", "Kahoot: ich heiße, du heißt", "A1 · Grammatik · 20 Fragen"),
                tile("https://create.kahoot.it/details/8800c1bb-1925-499a-bd91-510dc1b6f131", "🟣", "Kahoot: Berufe & Traumberuf", "A1 · Wortschatz und Grammatik · 20 Fragen"),
                tile("#berufe", "👩‍🔧", "Vor dem Kahoot: Berufe A1 üben", "30 Berufe mit Bild, Ton und Quiz"),
              ]
            : []),
          tile("#kahoot", "🟣", "Kahoot-Quiz", "Allein oder im Kurs"),
        ]),
      );
    }
    if (paths.length)
      S.push(
        block(
          "wege",
          "Lernwege mit Plan",
          paths.map((id) => {
            const q = DM.paths[id];
            return fmtLi(tile("#lernweg/" + id, q.icon, q.title, q.level), /^telc/.test(id) ? "telc" : /^dtb/.test(id) ? "dtb" : lv === "B1" && /^dtz/.test(id) ? "dtz" : "");
          }),
        ),
      );
    // guided course first: one big button to the next course step, the material list below is the "everything" view
    let kn = null;
    try { kn = window.DMKurs && DMKurs.next ? DMKurs.next(lv) : null; } catch {}
    const kursCta = kn
      ? `<div class="es-lv-kurs"><a class="dm-btn es-lv-kurs-go" href="${x(kn.allDone ? kn.courseHref : kn.href)}"><span>${kn.done ? `Weiter im Kurs ${lv}` : `Kurs ${lv} starten`} <span aria-hidden="true">▶</span></span><small>${kn.allDone ? "Alle Schritte geschafft 🎉" : `Schritt ${kn.done + 1} von ${kn.total}: ${x(kn.title)}`}</small></a><a class="es-lv-kurs-plan" href="${x(kn.courseHref)}">Kursplan ${lv} ansehen</a><p class="dm-small">Oder such dir unten selbst etwas aus: alle Materialien für ${lv}.</p></div>`
      : "";
    DM.page(`${DM.levelBar ? DM.levelBar(lv, "niveau") : ""}${DM.crumbs([["Niveau " + lv]])}
      <div class="dm-head"><p class="dm-kicker">Deine Materialien</p><h1>Niveau ${lv} · ${x(lv === "B2" ? "Beruf und Prüfung" : LV_NAME[lv])}</h1><p class="dm-lead">${lv === "A0" ? "Du fängst ganz neu an? Am einfachsten ist der Kurs: immer ein Schritt nach dem anderen." : `Alles für ${L} an einem Ort: Lektionen, Wörter, Übungen, Hörtexte und Arbeitsblätter.`}</p>${kursCta}<div class="es-prog" id="es-prog"></div></div>
      ${FMTS[lv] ? fmtSwitch() : ""}<div class="es-fmtwrap" data-show="${FMTS[lv] ? fmtGet() : "all"}">${S.join("")}</div>`);
    lvFold(lv);
    if (FMTS[lv]) fmtBind();
    lvProgress();
    lvTrack();
  }
  /* Fewer choices on the first screen (2026-12-04): every material block folds into a <details>
     (content stays in the page), four big jump tiles on top open the matching block. */
  const JUMPS = [
    ["lv-lek", "📘", "Lektionen"],
    ["lv-wort", "🗂️", "Wortschatz"],
    ["lv-hl", "🎧", "Hören und Lesen"],
    ["lv-ueben", "💬", "Sprechen und Schreiben"],
  ];
  function lvFold(lv) {
    const wrap = $(".es-fmtwrap");
    if (!wrap) return;
    [...wrap.children].forEach((sec) => {
      if (sec.tagName !== "SECTION") return;
      const h = sec.querySelector("h2");
      if (!h) return;
      const d = document.createElement("details");
      d.className = "es-lv-fold";
      const sum = document.createElement("summary");
      sum.textContent = h.textContent;
      d.dataset.for = h.id || "";
      sec.replaceWith(d);
      d.append(sum, sec);
    });
    // A0 starts with the picture cards: keep that first block open
    if (lv === "A0") { const f = wrap.querySelector("details.es-lv-fold"); if (f) f.open = true; }
    const open = (id) => {
      const t = document.getElementById(id), d = t && t.closest("details.es-lv-fold");
      if (!d) return;
      d.open = true;
      d.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    };
    const tiles = JUMPS.filter(([id]) => document.getElementById(id));
    if (tiles.length) {
      const nav = document.createElement("nav");
      nav.className = "es-jumps";
      nav.setAttribute("aria-label", "Materialien");
      nav.innerHTML = tiles
        .map(([id, ic, t]) => `<button type="button" class="es-jump" data-jump="${id}"><span aria-hidden="true">${ic}</span><b>${t}</b></button>`)
        .join("") + `<p class="es-jumps-more">Alles andere (Bildkarten, Prüfung, PDFs, Lieder, Spiele) findest du weiter unten.</p>`;
      wrap.before(nav);
      nav.addEventListener("click", (e) => {
        const b = e.target.closest("[data-jump]");
        if (b) open(b.dataset.jump);
      });
    }
    // the exam-format switch scrolls to #lv-exam: open its block first (capture phase runs before the button handler)
    $(".es-fmt")?.addEventListener("click", (e) => { if (e.target.closest("[data-fmt-set], .es-fmt-jump")) { const d = document.getElementById("lv-exam")?.closest("details.es-lv-fold"); if (d) d.open = true; } }, true);
  }

  DM.routes["erste-schritte"] = (p) => (p[1] ? topicPage(p[1], p[2]) : hub());
  DM.routes.niveau = (p) => levelPage((p[1] || "").toUpperCase());
})();
