/* Echte Spielmechaniken für Lernspiele (spiele.js / DMGame). Alle Spiele nutzen dieselben Aufgaben wie DMKit.mc:
   items: [{ q, sub?, tag?, pic?, say?, a, opts:[…], tip?, correct? }]

   DMArcade.catcher(api, cfg) – Fangen: Antworten fallen in Bahnen, bewege den Korb und fang die richtige; falsche ausweichen.
   DMArcade.sorter(api, cfg)  – Sortieren: Die Aufgabe fällt als Karte herunter, steuere sie in den richtigen Korb.
   DMArcade.whack(api, cfg)   – Hau den Maulwurf: Antworten tauchen in Löchern auf, tippe schnell die richtige.
   DMArcade.ladder(api, cfg)  – Quiz-Leiter: Stufe für Stufe nach oben, Zeitlimit, Joker (50:50, +15 s, Frage tauschen).
   DMArcade.order(api, cfg)   – Zeitstrahl: Ereigniskarten in die richtige Reihenfolge tippen.
   cfg: { items, rounds, lives, seconds, ... } – siehe einzelne Funktionen.
   api.practice (nur Fehler üben): genau diese Aufgaben, ohne Leben, dann Schluss. api.calm (ohne Uhr): nichts fällt oder
   verschwindet, nach jeder Antwort „Weiter“. Uhr und Bewegung laufen nur über api.timer/after/loop (automatische Pause). */
(() => {
  if (!window.DMGame) return;
  const css = `
.ar-prompt{text-align:center;margin:0 0 10px;min-height:56px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.ar-prompt .ar-tag{align-self:center;background:var(--dm-tinte-soft,#e8ecff);color:var(--dm-tinte-dark,#1e2a78);font-weight:800;font-size:13px;border-radius:99px;padding:2px 10px}
.ar-prompt .ar-q{font:800 clamp(17px,4.6vw,22px)/1.35 var(--dm-font);color:var(--dm-ink);overflow-wrap:break-word;hyphens:auto;-webkit-hyphens:auto}
.ar-prompt .ar-q.is-long{font-size:clamp(15px,4vw,18px)}
.ar-prompt .ar-sub{font-size:14px;color:#5b6680;font-weight:700}
.ar-prompt .ar-pic{font-size:34px;line-height:1}
.ar-prompt .ar-gap{display:inline-block;min-width:2.6em;border-bottom:3px solid #c5cdf0}
.ar-say{align-self:center;min-height:44px;padding:6px 16px;border:2px solid var(--dm-tinte,#3446d4);border-radius:99px;background:#fff;color:var(--dm-tinte-dark,#1e2a78);font:800 15px var(--dm-font);cursor:pointer}
.ar-field{position:relative;height:clamp(330px,56vh,500px);border-radius:20px;overflow:hidden;background:linear-gradient(180deg,#eaf3ff 0%,#f6f9ff 55%,#fff7e6 100%);border:2px solid var(--dm-line,#dde2ee);touch-action:manipulation;user-select:none;-webkit-user-select:none}
.ar-lane{position:absolute;top:0;bottom:0;border-right:1px dashed rgba(52,70,212,.13)}
.ar-lane:last-of-type{border-right:0}
.ar-fall{position:absolute;top:0;left:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:8px 6px;border-radius:14px;background:#fff;border:2px solid #c9d2f2;box-shadow:0 6px 14px rgba(27,42,74,.12);font:800 15px/1.2 var(--dm-font);color:var(--dm-ink);will-change:transform;overflow-wrap:anywhere;hyphens:auto;-webkit-hyphens:auto}
.ar-fall.is-big{font-size:16px;padding:10px 8px}
.ar-fall.is-hit{background:#dff7e8;border-color:#2ba471}
.ar-fall.is-bad{background:#ffe2e2;border-color:#e5484d}
.ar-basket{position:absolute;bottom:8px;height:58px;border-radius:14px 14px 22px 22px;background:linear-gradient(180deg,#ffb54a,#f08c00);box-shadow:inset 0 -6px 0 rgba(0,0,0,.12),0 6px 12px rgba(240,140,0,.3);transition:left .14s ease-out;display:flex;align-items:center;justify-content:center;font-size:26px}
/* calm mode: the cards stand still */
.ar-still{height:auto;min-height:220px;padding:14px 6px 80px}.ar-still .ar-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.ar-still .ar-fall{position:static;min-height:72px;font-size:16px;cursor:pointer}.ar-still .ar-fall:focus-visible{outline:4px solid #ffb300;outline-offset:-2px}
.ar-bins{position:absolute;left:0;right:0;bottom:0;display:flex;gap:6px;padding:6px}
.ar-bin{flex:1;min-width:0;min-height:72px;border:0;border-radius:16px 16px 12px 12px;color:#fff;font:800 14px/1.2 var(--dm-font);padding:8px 6px;cursor:pointer;overflow-wrap:anywhere;hyphens:auto;-webkit-hyphens:auto;box-shadow:inset 0 -6px 0 rgba(0,0,0,.15)}
.ar-bin.is-on{outline:4px solid #ffd43b;outline-offset:-4px;transform:translateY(-3px)}
.ar-bin.is-ok{background:#2ba471!important}.ar-bin.is-no{background:#e5484d!important}
.ar-pop{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font:900 28px var(--dm-font);color:#2ba471;pointer-events:none;animation:arPop .8s ease-out forwards;white-space:nowrap}
.ar-pop.is-bad{color:#e5484d}
.ar-note{position:absolute;left:8px;right:8px;top:6px;z-index:4;padding:6px 10px;border-radius:12px;background:#fdecea;color:#8c1d18;font:600 15px/1.3 var(--dm-font);text-align:center;box-shadow:0 4px 14px rgba(23,32,54,.2);pointer-events:none}
@keyframes arPop{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}20%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}100%{opacity:0;transform:translate(-50%,-120%) scale(1)}}
.ar-shake{animation:arShake .35s}
@keyframes arShake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.ar-help{text-align:center;font-size:13px;color:#5b6680;margin:8px 0 0}
.ar-combo{position:absolute;right:10px;top:8px;background:#fff1d0;color:#c2410c;font:800 14px var(--dm-font);border-radius:99px;padding:3px 10px;z-index:3}
/* Maulwurf */
.ar-holes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:6px;padding:10px}
.ar-hole{position:relative;overflow:hidden;border-radius:18px;background:radial-gradient(ellipse at 50% 92%,#5b3a1e 0 34%,transparent 35%),linear-gradient(180deg,#d8f0c6,#b6e09a)}
.ar-mole{position:absolute;left:6%;right:6%;bottom:6%;min-height:62%;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px 4px;border:0;border-radius:16px 16px 10px 10px;background:#fff;box-shadow:0 4px 0 #c9b28f,0 8px 14px rgba(0,0,0,.15);font:800 14px/1.15 var(--dm-font);color:var(--dm-ink);cursor:pointer;transform:translateY(115%);transition:transform .16s ease-out;overflow-wrap:anywhere;hyphens:auto;-webkit-hyphens:auto}
.ar-mole.is-up{transform:translateY(0)}
.ar-mole.is-ok{background:#2ba471;color:#fff}.ar-mole.is-no{background:#e5484d;color:#fff}
@media (min-width:600px){.ar-mole{font-size:16px}.ar-fall{font-size:16px}}
/* Leiter */
.ar-ladder{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin:0 0 10px}
.ar-step{min-width:26px;height:26px;border-radius:8px;background:#eef1f8;color:#8a93a8;font:800 12px/26px var(--dm-font);text-align:center}
.ar-step.is-safe{box-shadow:inset 0 0 0 2px #f0b400}
.ar-step.is-done{background:#2ba471;color:#fff}.ar-step.is-cur{background:var(--dm-tinte,#3446d4);color:#fff;transform:scale(1.12)}
.ar-jokers{display:flex;gap:8px;justify-content:center;margin:12px 0 0;flex-wrap:wrap}
.ar-joker{min-height:44px;padding:6px 14px;border-radius:99px;border:2px solid #f0b400;background:#fff8e1;font:800 15px var(--dm-font);color:#7a5b00;cursor:pointer}
.ar-joker:disabled{opacity:.35;cursor:default;text-decoration:line-through}
.ar-clock{height:8px;border-radius:99px;background:#eef1f8;overflow:hidden;margin:0 0 12px}.ar-clock i{display:block;height:100%;background:var(--dm-tinte,#3446d4);transition:width 1s linear}
.ar-clock.is-low i{background:#e5484d}
.ar-qopts{display:grid;gap:8px}
.ar-qopts .ch-opt.is-gone{visibility:hidden}
/* Zeitstrahl */
.ar-line{position:relative;display:flex;flex-direction:column;gap:6px;min-height:60px;padding:8px 8px 8px 26px;margin:0 0 12px;border-radius:16px;background:#f4f6fb}
.ar-line:before{content:"";position:absolute;left:12px;top:10px;bottom:10px;width:3px;border-radius:3px;background:var(--dm-tinte,#3446d4)}
.ar-line .ar-placed{position:relative;background:#fff;border-radius:12px;padding:8px 10px;font-weight:700;font-size:15px;animation:arIn .3s ease-out}
.ar-line .ar-placed b{color:var(--dm-tinte,#3446d4);margin-right:6px}
.ar-line .ar-placed:before{content:"";position:absolute;left:-19px;top:50%;width:11px;height:11px;margin-top:-6px;border-radius:50%;background:#fff;border:3px solid var(--dm-tinte,#3446d4)}
.ar-line-empty{color:#8a93a8;font-size:14px;font-weight:700;padding:8px 0}
@keyframes arIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.ar-cards{display:grid;gap:8px}
.ar-card{min-height:54px;padding:10px 12px;border:2px solid var(--dm-line,#dde2ee);border-radius:14px;background:#fff;font:700 16px/1.3 var(--dm-font);color:var(--dm-ink);text-align:left;cursor:pointer}
.ar-card:active{transform:scale(.98)}
/* phones: the falling-card games keep the feedback visible at the lower edge of the screen */
.sp-play.ar-live .ch-feedback{position:sticky;bottom:8px;z-index:5;box-shadow:0 8px 24px rgba(23,32,54,.22)}
.ar-mole:focus-visible{outline:4px solid #ffb300;outline-offset:-4px}
@media (max-width:600px),(max-height:800px){.ar-ladder{display:none}.ar-clock{margin-bottom:8px}.ar-prompt{margin-bottom:8px}}
@media (prefers-reduced-motion:reduce){.ar-basket,.ar-mole{transition:none}.ar-pop,.ar-shake,.ar-line .ar-placed{animation:none}}
`;
  if (!document.getElementById("ar-css")) {
    const st = document.createElement("style");
    st.id = "ar-css";
    st.textContent = css;
    document.head.appendChild(st);
  }

  const COLORS = ["#3446d4", "#d6336c", "#2b8a3e", "#e8590c"];
  const prep = (items, n) =>
    items
      .filter((x) => x && Array.isArray(x.opts) && x.opts.includes(x.a))
      .map((x) => ({
        ...x,
        opts: [x.a, ...x.opts.filter((o) => o !== x.a).slice(0, n - 1)],
      }));

  function promptHTML(api, it, hidden) {
    const q = it.html
      ? it.q
      : api.esc(it.q).replace(/_{3,}/, '<span class="ar-gap">&nbsp;</span>');
    const len = String(it.q).length;
    return `${it.tag ? `<span class="ar-tag">${api.esc(it.tag)}</span>` : ""}${it.pic ? `<span class="ar-pic" aria-hidden="true">${it.pic}</span>` : ""}
      ${it.say ? `<button type="button" class="ar-say">🔊 ${hidden ? "Nochmal hören" : "Anhören"}</button>` : ""}
      <span class="ar-q${len > 70 ? " is-long" : ""}">${hidden ? "Hör gut zu …" : q}</span>${it.sub ? `<span class="ar-sub">${api.esc(it.sub)}</span>` : ""}`;
  }
  /* the tasks of this round: only the mistakes (practice) or the first n of a mixed deck */
  function deckOf(api, cfg, opts, n) {
    return api.practice ? api.shuffle(api.practice) : api.shuffle(prep(cfg.items, opts)).slice(0, n);
  }
  function bindSay(api, box, it, auto) {
    const b = box.querySelector(".ar-say");
    if (b) b.onclick = () => api.speak(it.say);
    if (auto && it.say)
      api.after(250, () => {
        if (box.isConnected) api.speak(it.say);
      });
  }
  function pop(field, txt, bad) {
    const p = document.createElement("div");
    p.className = "ar-pop" + (bad ? " is-bad" : "");
    p.textContent = txt;
    field.appendChild(p);
    setTimeout(() => p.remove(), 850);
  }
  function shake(el) {
    el.classList.remove("ar-shake");
    void el.offsetWidth;
    el.classList.add("ar-shake");
  }

  /* Field height = free space below the question, so baskets/holes are never below the screen edge */
  function fit(api, field) {
    const root = api.el.closest(".sp-play"), hud = root && root.querySelector(".sp-hud");
    if (!hud || !field.isConnected) return;
    if (innerWidth <= 900 || innerHeight <= 800) api.frame();
    const free = innerHeight - field.getBoundingClientRect().top - 10;
    field.style.height = Math.max(250, Math.min(500, free)) + "px";
  }
  function autoFit(api, S, field, after) {
    fit(api, field);
    const on = () => {
      if (!S.alive()) return removeEventListener("resize", on);
      fit(api, field);
      after?.();
    };
    addEventListener("resize", on);
  }

  /* Gemeinsame Spielrunde: Leben, Punkte, Fehlerliste, Ende */
  function session(api, cfg, total) {
    if (!api._ready && !cfg.noReady) console.warn('[spiele] timed game started without ready card');
    const max = api.practice ? Infinity : (cfg.lives ?? 3); // practice: every mistake is asked, no lives
    const S = {
      score: 0,
      right: 0,
      n: 0,
      lives: max,
      maxLives: max,
      streak: 0,
      wrong: [],
      over: false,
      total,
    };
    S.alive = () => !S.over && api.el.isConnected;
    S.hearts = () => (Number.isFinite(max) ? { lives: S.lives, maxLives: max } : {});
    S.minus = Number.isFinite(max) ? "−1 ❤️" : "✗";
    // go on after an answer: by itself in a timed game, with "Weiter" in calm mode
    S.then = (ms, fn) =>
      api.calm
        ? api.next(S.lives <= 0 || S.n >= S.total ? "Ergebnis ansehen" : "Weiter", fn)
        : api.after(ms, fn);
    S.hud = () =>
      api.hud({
        score: S.score,
        ...S.hearts(),
        ...(total
          ? {
              progress: Math.min(1, S.n / total),
              step: `${Math.min(S.n + 1, total)} / ${total}`,
            }
          : {}),
      });
    S.ok = (pts = 10) => {
      S.right++;
      S.streak++;
      S.score += pts * (S.streak >= 3 ? 2 : 1);
    };
    S.bad = (it) => {
      S.streak = 0;
      S.lives--;
      if (it)
        S.wrong.push({
          correct: it.correct || `${it.q} → ${it.a}`,
          tip: it.tip || "",
          task: it,
        });
      api.vibrate();
    };
    S.end = () => {
      if (S.over) return;
      S.over = true;
      cfg.onEnd?.();
      // headline: share of right answers (too few answers = no rating)
      const seen = S.right + S.wrong.length;
      api.finish({ score: S.score, max: 0, rate: seen >= 3 || (api.practice && seen) ? S.right / seen : null, wrong: S.wrong });
    };
    return S;
  }

  /* ---------- 1) Fangen ---------- */
  function catcher(api, cfg) {
    if (api.calm) return calmCatcher(api, cfg);
    const lanes = Math.min(3, cfg.lanes || 3);
    const deck = deckOf(api, cfg, lanes, cfg.rounds || 12),
      total = deck.length;
    const S = session(api, cfg, total);
    S.hud();
    api.el.innerHTML = `<div class="ar-prompt" aria-live="polite"></div>
      <div class="ar-field" role="application" aria-label="Spielfeld: Tippe auf eine Bahn, um den Korb zu bewegen">${Array.from({ length: lanes }, (_, i) => `<div class="ar-lane" style="left:${(i * 100) / lanes}%;width:${100 / lanes}%"></div>`).join("")}<div class="ar-basket" aria-hidden="true">🧺</div></div>
      <p class="ar-help">Tippe auf eine Bahn (oder ← →), um den Korb zu bewegen. Fang die richtige Antwort – weich den falschen aus!</p>`;
    const field = api.el.querySelector(".ar-field"),
      basket = field.querySelector(".ar-basket"),
      box = api.el.querySelector(".ar-prompt");
    let lane = 1,
      cards = [],
      it = null,
      move = null,
      speed = cfg.speed || 0.16; // Spielfeldhöhen pro Sekunde
    const setLane = (l) => {
      lane = Math.max(0, Math.min(lanes - 1, l));
      const w = field.clientWidth / lanes;
      basket.style.width = w - 16 + "px";
      basket.style.left = lane * w + 8 + "px";
    };
    api.el.closest(".sp-play")?.classList.add("ar-live");
    autoFit(api, S, field, () => setLane(lane));
    setLane(1);
    field.addEventListener("pointerdown", (e) => {
      const r = field.getBoundingClientRect();
      setLane(Math.floor((e.clientX - r.left) / (r.width / lanes)));
    });
    const key = (e) => {
      if (!S.alive()) return document.removeEventListener("keydown", key);
      if (e.key === "ArrowLeft") {
        setLane(lane - 1);
        e.preventDefault();
      }
      if (e.key === "ArrowRight") {
        setLane(lane + 1);
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", key);

    function round() {
      if (!S.alive()) return;
      if (S.n >= total || S.lives <= 0) return S.end();
      it = deck[S.n]; if (window.DM_TEST) window.DM_TEST.a = it.a;
      S.hud();
      box.innerHTML = promptHTML(api, it, cfg.autoSay && it.say);
      bindSay(api, box, it, cfg.autoSay);
      fit(api, field); // the question may need more or fewer lines now
      const order = api.shuffle([...Array(lanes).keys()]),
        opts = api.shuffle(it.opts);
      const w = field.clientWidth / lanes,
        delays = api.shuffle([0, 0.55, 1.1].slice(0, opts.length));
      cards = opts.map((o, k) => {
        const el = document.createElement("div");
        el.className = "ar-fall";
        el.textContent = o;
        el.style.width = w - 12 + "px";
        el.style.left = order[k] * w + 6 + "px";
        field.appendChild(el);
        return {
          el,
          o,
          lane: order[k],
          y: -el.offsetHeight - 10 - delays[k] * speed * field.clientHeight,
          done: false,
          h: el.offsetHeight,
        };
      });
      move?.stop();
      move = api.loop(tick);
    }
    function finishRound(ok, card) {
      move?.stop();
      if (ok) {
        S.ok();
        pop(field, S.streak >= 3 ? "+20 🔥" : "+10");
      } else {
        S.bad(it);
        pop(field, S.minus, true);
        shake(field);
      }
      S.n++;
      S.hud();
      const msg = ok
        ? `<b>Gefangen!</b>${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`
        : `<b>${card && card.o !== it.a ? "Falsch gefangen." : "Verpasst!"}</b><span>Richtig: <b>${api.esc(it.a)}</b></span>${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`;
      api.feedback(ok, msg);
      speed = Math.min(0.42, speed * 1.07);
      S.then(ok ? 900 : 2200, () => {
        if (!S.alive()) return;
        cards.forEach((c) => c.el.remove());
        api.clearFeedback();
        round();
      });
    }
    function tick(dt) {
      if (!S.alive()) return move.stop();
      const H = field.clientHeight,
        catchY = H - 66;
      for (const c of cards) {
        if (c.done) continue;
        c.y += speed * H * dt;
        c.el.style.transform = `translateY(${c.y}px)`;
        if (c.y + c.h >= catchY) {
          if (c.lane === lane) {
            c.done = true;
            if (c.o === it.a) {
              c.el.classList.add("is-hit");
              return finishRound(true, c);
            }
            c.el.classList.add("is-bad");
            return finishRound(false, c);
          }
          if (c.y > H) {
            c.done = true;
            if (c.o === it.a) return finishRound(false, null);
          }
        }
      }
      if (cards.every((c) => c.done)) return finishRound(false, null);
    }
    cfg.onEnd = () => move?.stop();
    round();
  }

  /* Fangen in Ruhe: the three answers stand still, tapping one moves the basket under it */
  function calmCatcher(api, cfg) {
    const deck = deckOf(api, cfg, 3, cfg.rounds || 12);
    const S = session(api, cfg, deck.length);
    api.el.innerHTML = `<div class="ar-prompt" aria-live="polite"></div>
      <div class="ar-field ar-still"><div class="ar-row" role="group" aria-label="Antworten"></div><div class="ar-basket" aria-hidden="true">🧺</div></div>
      <p class="ar-help">Tippe auf die richtige Antwort (Tastatur: 1–3). Du hast so viel Zeit, wie du brauchst.</p>`;
    const box = api.el.querySelector(".ar-prompt"),
      row = api.el.querySelector(".ar-row"),
      basket = api.el.querySelector(".ar-basket");
    const setLane = (k) => {
      basket.style.width = "calc(33.33% - 16px)";
      basket.style.left = `calc(${(k * 100) / 3}% + 8px)`;
    };
    setLane(1);
    const key = (e) => {
      if (!S.alive()) return document.removeEventListener("keydown", key);
      if (e.altKey || e.ctrlKey || e.metaKey || e.repeat || !/^[1-3]$/.test(e.key)) return;
      row.children[+e.key - 1]?.click();
    };
    document.addEventListener("keydown", key);
    function round() {
      if (!S.alive()) return;
      if (S.n >= deck.length || S.lives <= 0) return S.end();
      const it = deck[S.n]; if (window.DM_TEST) window.DM_TEST.a = it.a;
      api.clearFeedback();
      S.hud();
      box.innerHTML = promptHTML(api, it, cfg.autoSay && it.say);
      bindSay(api, box, it, cfg.autoSay);
      row.innerHTML = api.shuffle(it.opts).map((o) => `<button type="button" class="ar-fall" data-v="${api.esc(o)}">${api.esc(o)}</button>`).join("");
      const btns = [...row.children];
      btns.forEach((b, k) => (b.onclick = () => {
        if (b.disabled || !S.alive()) return;
        const ok = b.dataset.v === it.a;
        setLane(k);
        btns.forEach((x) => {
          x.disabled = true;
          if (x.dataset.v === it.a) x.classList.add("is-hit");
        });
        if (ok) S.ok();
        else {
          S.bad(it);
          b.classList.add("is-bad");
        }
        S.n++;
        S.hud();
        api.feedback(
          ok,
          `<b>${ok ? "Gefangen!" : "Falsch gefangen."}</b>${ok ? "" : `<span>Richtig: <b>${api.esc(it.a)}</b></span>`}${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`,
        );
        S.then(0, round);
      }));
    }
    round();
  }

  /* ---------- 2) Sortieren ---------- */
  function sorter(api, cfg) {
    const nb = cfg.bins ? cfg.bins.length : 3;
    const calm = !!api.calm; // the card stands still, one tap on a basket is the answer
    const deck = deckOf(api, cfg, nb, cfg.rounds || 15),
      total = deck.length;
    const S = session(api, cfg, total);
    S.hud();
    api.el.innerHTML = `<div class="ar-prompt">${cfg.title ? `<span class="ar-q">${api.esc(cfg.title)}</span>` : ""}${cfg.sub ? `<span class="ar-sub">${api.esc(cfg.sub)}</span>` : ""}</div>
      <div class="ar-field" role="application"><div class="ar-bins"></div></div>
      <p class="ar-help">${calm ? `Tippe auf den richtigen Korb (Tastatur: 1–${nb}). Du hast so viel Zeit, wie du brauchst.` : "Tippe auf einen Korb – die Karte fliegt dorthin. Zweimal tippen = schneller fallen lassen (mehr Punkte)."}</p>`;
    const field = api.el.querySelector(".ar-field"),
      binsEl = field.querySelector(".ar-bins");
    if (!calm) api.el.closest(".sp-play")?.classList.add("ar-live");
    // calm mode: the card rests in the middle of the free space above the baskets
    const rest = () => {
      if (card) card.style.transform = `translateY(${Math.max(4, (field.clientHeight - binsEl.offsetHeight - card.offsetHeight) / 2)}px)`;
    };
    autoFit(api, S, field, () => calm && rest());
    let it = null,
      card = null,
      y = 0,
      target = -1,
      move = null,
      speed = cfg.speed || 0.075,
      fast = false,
      bins = [];
    function round() {
      if (!S.alive()) return;
      if (S.n >= total || S.lives <= 0) return S.end();
      it = deck[S.n]; if (window.DM_TEST) window.DM_TEST.a = it.a;
      S.hud();
      target = -1;
      fast = false;
      bins = cfg.bins || api.shuffle(it.opts);
      binsEl.innerHTML = bins
        .map(
          (b, k) =>
            `<button type="button" class="ar-bin" data-k="${k}" style="background:${COLORS[k % 4]}">${api.esc(b)}</button>`,
        )
        .join("");
      binsEl
        .querySelectorAll(".ar-bin")
        .forEach((b) => (b.onclick = () => choose(+b.dataset.k)));
      card = document.createElement("div");
      card.className = "ar-fall is-big";
      card.innerHTML = `${it.pic ? `<span style="font-size:24px;margin-right:6px">${it.pic}</span>` : ""}${api.esc(it.q)}`;
      const W = field.clientWidth;
      card.style.width = Math.min(W - 24, 330) + "px";
      card.style.left = (W - Math.min(W - 24, 330)) / 2 + "px";
      field.appendChild(card);
      y = -card.offsetHeight;
      if (it.say) api.speak(it.say);
      if (calm) rest();
      else move = api.loop(tick);
    }
    function choose(k) {
      if (!card || !S.alive()) return;
      if (k === target) {
        fast = true;
        return;
      }
      target = k;
      binsEl
        .querySelectorAll(".ar-bin")
        .forEach((b, j) => b.classList.toggle("is-on", j === k));
      const W = field.clientWidth,
        bw = W / bins.length,
        cw = card.offsetWidth;
      card.style.transition = "left .18s ease-out";
      card.style.left =
        Math.max(4, Math.min(W - cw - 4, k * bw + bw / 2 - cw / 2)) + "px";
      if (calm) land();
    }
    const key = (e) => {
      if (!S.alive()) return document.removeEventListener("keydown", key);
      if (/^[1-4]$/.test(e.key) && +e.key <= bins.length) {
        choose(+e.key - 1);
        e.preventDefault();
      }
      if (e.key === "ArrowDown") fast = true;
    };
    document.addEventListener("keydown", key);
    function tick(dt) {
      if (!S.alive()) return move.stop();
      const H = field.clientHeight,
        floor = H - binsEl.offsetHeight - 4;
      y += (fast ? 1.2 : speed) * H * dt;
      card.style.transform = `translateY(${y}px)`;
      if (y + card.offsetHeight >= floor) land();
    }
    function land() {
      move?.stop();
      const ok = target >= 0 && bins[target] === it.a,
        kAns = bins.indexOf(it.a);
      const btns = binsEl.querySelectorAll(".ar-bin");
      if (btns[kAns]) btns[kAns].classList.add("is-ok");
      if (!ok && target >= 0) btns[target].classList.add("is-no");
      if (ok) {
        S.ok(fast ? 15 : 10);
        card.classList.add("is-hit");
        pop(field, fast ? "+15 ⚡" : "+10");
      } else {
        S.bad(it);
        card.classList.add("is-bad");
        pop(field, target < 0 ? "Zu spät!" : S.minus, true);
        shake(field);
      }
      S.n++;
      S.hud();
      api.feedback(
        ok,
        ok
          ? `<b>Richtig!</b>${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`
          : `<b>${target < 0 ? "Zu spät – kein Korb gewählt." : "Falscher Korb."}</b><span>Richtig: <b>${api.esc(it.a)}</b></span>${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`,
      );
      speed = Math.min(0.2, speed * 1.06);
      const c = card;
      card = null;
      S.then(ok ? 900 : 2300, () => {
        c.remove();
        if (!S.alive()) return;
        api.clearFeedback();
        round();
      });
    }
    cfg.onEnd = () => move?.stop();
    round();
  }

  /* ---------- 3) Hau den Maulwurf ---------- */
  function whack(api, cfg) {
    const calm = !!api.calm; // all answers stay up, one tap is the answer
    let deck = deckOf(api, cfg, 4, calm ? 15 : Infinity),
      idx = 0;
    const seconds = cfg.seconds || 60,
      total = calm || api.practice ? deck.length : 0; // 0 = as many as possible until the time is up
    const S = session(api, cfg, total);
    api.hud({ score: 0, ...S.hearts(), step: total ? "" : "Los!" });
    api.el.innerHTML = `<div class="ar-prompt" aria-live="polite"></div>
      <div class="ar-field"><div class="ar-holes">${Array.from({ length: 9 }, (_, i) => `<div class="ar-hole"><button type="button" class="ar-mole" data-h="${i}" tabindex="-1"></button></div>`).join("")}</div></div>
      <p class="ar-help">${calm ? "Tippe auf die richtige Antwort. Du hast so viel Zeit, wie du brauchst. Tastatur: 1–9 = Loch." : `Tippe schnell auf die richtige Antwort, wenn sie auftaucht!${api.practice ? "" : " Falsch tippen kostet ein Leben."} Tastatur: 1–9 = Loch.`}</p>`;
    const field = api.el.querySelector(".ar-field"),
      box = api.el.querySelector(".ar-prompt");
    if (!calm) api.el.closest(".sp-play")?.classList.add("ar-whack"); // runs on after a mistake: no scrolling to the feedback
    autoFit(api, S, field);
    const moles = [...field.querySelectorAll(".ar-mole")],
      up = new Map(); // hole -> {text, until}
    let it = null,
      spawnT = 0,
      stay = cfg.stay || 1.9,
      gap = 0.62,
      move = null,
      sinceRight = 0,
      lock = false, // between a hit (or the last life) and the next question no tap counts
      timer = null;
    timer = api.timer(
      seconds,
      (r) => {
        if (S.alive()) api.hud({ time: r, ...(total ? {} : { progress: (seconds - r) / seconds }) });
      },
      () => S.end(),
    );
    const step = () => (total ? S.hud() : api.hud({ score: S.score, ...S.hearts(), step: `Treffer: ${S.right}` }));
    function next() {
      if (total && idx >= total) return S.end();
      if (idx >= deck.length) {
        deck = deck.concat(api.shuffle(deck));
      }
      it = deck[idx++]; if (window.DM_TEST) window.DM_TEST.a = it.a;
      sinceRight = 0;
      lock = false;
      moles.forEach((m, h) => hide(h));
      box.innerHTML = promptHTML(api, it, false);
      bindSay(api, box, it, false);
      fit(api, field);
      step();
      if (calm) {
        const holes = api.shuffle([...moles.keys()]);
        it.opts.forEach((o, k) => show(holes[k], o));
      }
    }
    function show(h, text) {
      const m = moles[h];
      m.textContent = text;
      m.className = "ar-mole is-up";
      m.tabIndex = 0;
      up.set(h, { text, until: stay });
    }
    function hide(h) {
      const m = moles[h];
      m.classList.remove("is-up");
      m.tabIndex = -1;
      up.delete(h);
    }
    function spawn() {
      const free = [...Array(9).keys()].filter((h) => !up.has(h));
      if (!free.length) return;
      const correctUp = [...up.values()].some((v) => v.text === it.a);
      const wantRight = !correctUp && (sinceRight >= 2 || Math.random() < 0.38);
      const wrongs = it.opts.filter(
        (o) => o !== it.a && ![...up.values()].some((v) => v.text === o),
      );
      const text =
        wantRight || !wrongs.length
          ? correctUp
            ? null
            : it.a
          : wrongs[Math.floor(Math.random() * wrongs.length)];
      if (!text) return;
      sinceRight = text === it.a ? 0 : sinceRight + 1;
      show(free[Math.floor(Math.random() * free.length)], text);
    }
    // the game runs on after a mistake and the feedback box may be below the screen: right answer inside the field
    function note(text) {
      field.querySelector(".ar-note")?.remove();
      const n = document.createElement("div");
      n.className = "ar-note";
      n.setAttribute("aria-hidden", "true"); // the feedback box already tells screen readers
      n.textContent = "Richtig war: " + text;
      field.appendChild(n);
      setTimeout(() => n.remove(), 2200);
    }
    // calm mode: show right and wrong, keep the explanation until "Weiter"
    function calmHit(h) {
      const ok = up.get(h).text === it.a;
      lock = true;
      for (const [k, v] of up) if (v.text === it.a) moles[k].classList.add("is-ok");
      if (ok) S.ok();
      else {
        S.bad(it);
        moles[h].classList.add("is-no");
      }
      S.n++;
      S.hud();
      api.feedback(
        ok,
        `<b>${ok ? "Richtig!" : `„${api.esc(up.get(h).text)}“ passt nicht.`}</b>${ok ? "" : `<span>Richtig: <b>${api.esc(it.a)}</b></span>`}${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`,
      );
      S.then(0, () => {
        api.clearFeedback();
        S.lives <= 0 ? S.end() : next();
      });
    }
    function hit(h) {
      if (lock || !S.alive() || !up.has(h)) return;
      if (calm) return calmHit(h);
      S.n++;
      const m = moles[h],
        v = up.get(h);
      if (v.text === it.a) {
        lock = true;
        m.className = "ar-mole is-up is-ok";
        const quick = v.until > stay * 0.5;
        S.ok(quick ? 15 : 10);
        pop(field, quick ? "+15 ⚡" : "+10");
        api.clearFeedback();
        up.delete(h);
        api.after(260, () => {
          if (S.alive()) {
            hide(h);
            next();
          }
        });
        stay = Math.max(1.05, stay * 0.96);
        gap = Math.max(0.38, gap * 0.97);
      } else {
        m.className = "ar-mole is-up is-no";
        S.bad(it);
        pop(field, S.minus, true);
        note(it.a);
        shake(field);
        api.feedback(
          false,
          `<b>„${api.esc(v.text)}“ passt nicht.</b><span>Richtig: <b>${api.esc(it.a)}</b></span>${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`,
        );
        up.delete(h);
        if (S.lives <= 0 || (total && idx >= total)) {
          lock = true;
          api.after(S.lives <= 0 ? 600 : 2200, () => S.alive() && S.end()); // practice: time to read the last explanation
        } else {
          api.after(350, () => S.alive() && hide(h));
          next();
        }
      }
      if (S.alive()) step();
    }
    moles.forEach((m, h) => {
      m.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        hit(h);
      });
      m.addEventListener("keydown", (e) => {
        if ((e.key !== "Enter" && e.key !== " ") || e.repeat) return;
        e.preventDefault();
        e.stopPropagation();
        hit(h);
      });
    });
    // keys 1–9 = holes, row by row from the top left
    const key = (e) => {
      if (!S.alive()) return document.removeEventListener("keydown", key);
      if (e.altKey || e.ctrlKey || e.metaKey || e.repeat || !/^[1-9]$/.test(e.key)) return;
      e.preventDefault();
      hit(+e.key - 1);
    };
    document.addEventListener("keydown", key);
    function tick(dt) {
      if (!S.alive()) {
        timer?.stop();
        return move.stop();
      }
      spawnT -= dt;
      for (const [h, v] of up) {
        v.until -= dt;
        if (v.until <= 0) hide(h);
      }
      if (spawnT <= 0) {
        spawn();
        spawnT = gap;
      }
    }
    cfg.onEnd = () => {
      move?.stop();
      timer?.stop();
    };
    next();
    if (!calm) move = api.loop(tick);
  }

  /* ---------- 4) Quiz-Leiter ---------- */
  function ladder(api, cfg) {
    const steps = cfg.steps || 12,
      safe = cfg.safe || [4, 8],
      calm = !!api.calm,
      drill = api.practice ? api.practice.length : 0, // only the mistakes: no steps to climb, each one once
      endless = !!cfg.endless || !!drill,
      sec = cfg.seconds || 30;
    let pool = deckOf(api, cfg, 4, Infinity),
      p = 0;
    const S = session(
      api,
      { ...cfg, lives: endless ? cfg.lives || 3 : 1 },
      drill || (endless ? 0 : steps),
    );
    const jok = { half: true, time: true, swap: true };
    let it = null,
      timer = null,
      left = sec,
      busy = false,
      level = 0;
    const draw = () => {
      if (!S.alive()) return;
      it = pool[p++ % pool.length]; if (window.DM_TEST) window.DM_TEST.a = it.a;
      busy = false;
      left = sec;
      api.clearFeedback();
      const opts = api.shuffle(it.opts);
      api.el.innerHTML = `${endless ? "" : `<div class="ar-ladder" aria-label="Stufe ${level + 1} von ${steps}">${Array.from({ length: steps }, (_, i) => `<span class="ar-step${i < level ? " is-done" : ""}${i === level ? " is-cur" : ""}${safe.includes(i + 1) ? " is-safe" : ""}">${i + 1}</span>`).join("")}</div>`}
        ${calm ? "" : '<div class="ar-clock"><i style="width:100%"></i></div>'}
        <div class="ar-prompt">${promptHTML(api, it, false)}</div>
        <div class="ch-opts ar-qopts">${opts.map((o, k) => `<button type="button" class="ch-opt" data-k="${k}" data-v="${api.esc(o)}"><kbd>${k + 1}</kbd><span>${api.esc(o)}</span></button>`).join("")}</div>
        <div class="ar-jokers"><button type="button" class="ar-joker" data-j="half" ${jok.half ? "" : "disabled"}>50 : 50</button>${calm ? "" : `<button type="button" class="ar-joker" data-j="time" ${jok.time ? "" : "disabled"}>⏱ +15 s</button>`}${drill ? "" : `<button type="button" class="ar-joker" data-j="swap" ${jok.swap ? "" : "disabled"}>🔄 Andere Frage</button>`}</div>
        ${endless ? "" : `<p class="ar-help">Sichere Stufen: ${safe.join(" und ")}. Wenn du später einen Fehler machst, behältst du sie.</p>`}`;
      bindSay(api, api.el.querySelector(".ar-prompt"), it, false);
      const btns = [...api.el.querySelectorAll(".ch-opt")];
      btns.forEach((b) => (b.onclick = () => answer(b, btns)));
      api.el
        .querySelectorAll(".ar-joker")
        .forEach((b) => (b.onclick = () => joker(b.dataset.j, btns)));
      api.hud({
        score: S.score,
        ...(endless
          ? { ...S.hearts(), step: drill ? `${S.n + 1} / ${drill}` : `Frage ${S.n + 1}`, ...(drill ? { progress: S.n / drill } : {}) }
          : { step: `Stufe ${level + 1} / ${steps}`, progress: level / steps }),
      });
      timer?.stop();
      const clock = api.el.querySelector(".ar-clock");
      timer = api.timer(
        sec,
        (r) => {
          left = r;
          const i = clock?.querySelector("i");
          if (i) i.style.width = Math.max(0, (r / sec) * 100) + "%";
          clock?.classList.toggle("is-low", r <= 7);
          api.hud({ time: r });
        },
        () => {
          if (!busy) answer(null, btns);
        },
      );
    };
    function joker(j, btns) {
      if (!jok[j] || busy) return;
      jok[j] = false;
      if (j === "half") {
        const wrong = btns.filter((b) => b.dataset.v !== it.a);
        api
          .shuffle(wrong)
          .slice(0, Math.max(1, Math.min(2, wrong.length - 1))) // three options: one wrong answer stays
          .forEach((b) => {
            b.classList.add("is-gone");
            b.disabled = true;
          });
      }
      if (j === "time") {
        const t = left + 15;
        timer?.stop();
        const clock = api.el.querySelector(".ar-clock");
        timer = api.timer(
          t,
          (r) => {
            left = r;
            const i = clock?.querySelector("i");
            if (i) i.style.width = Math.min(100, (r / sec) * 100) + "%";
            clock?.classList.toggle("is-low", r <= 7);
            api.hud({ time: r });
          },
          () => {
            if (!busy) answer(null, btns);
          },
        );
      }
      if (j === "swap") {
        timer?.stop();
        return draw();
      }
      api.el.querySelector(`[data-j="${j}"]`).disabled = true;
    }
    const go = () => {
      const last = S.lives <= 0 || (drill && S.n >= drill);
      api.next(last ? "Ergebnis ansehen" : "Weiter", last ? () => S.end() : draw);
    };
    function answer(btn, btns) {
      if (busy || !S.alive()) return;
      busy = true;
      timer?.stop();
      const ok = btn && btn.dataset.v === it.a;
      btns.forEach((b) => {
        b.disabled = true;
        if (b.dataset.v === it.a) b.classList.add("is-right");
      });
      if (btn && !ok) btn.classList.add("is-wrong");
      api.el.querySelectorAll(".ar-joker").forEach((b) => (b.disabled = true));
      S.n++;
      if (ok) {
        level++;
        S.right++;
        S.score = endless
          ? S.score + 10 + (calm ? 0 : Math.max(0, left))
          : level * 10 + (safe.includes(level) ? 5 : 0);
        api.feedback(
          true,
          `<b>Richtig!${!endless && safe.includes(level) ? " 🛟 Sichere Stufe erreicht." : ""}</b>${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`,
        );
        if (!endless && level >= steps) {
          api.hud({ progress: 1, score: S.score });
          return api.next("Ganz oben! Ergebnis ansehen", () => S.end());
        }
        if (drill) return go();
        return api.next("Nächste Stufe", draw);
      }
      S.bad(it);
      api.feedback(
        false,
        `<b>${btn ? "Leider falsch." : "Die Zeit ist um!"}</b><span>Richtig: <b>${api.esc(it.a)}</b></span>${it.tip ? `<span>${api.esc(it.tip)}</span>` : ""}`,
      );
      if (endless) {
        api.hud({ ...S.hearts(), score: S.score });
        return go();
      }
      const keep = [...safe].reverse().find((s) => s <= level) || 0;
      S.score = keep * 10 + (keep ? 5 : 0);
      api.next(
        keep ? `Zurück auf Stufe ${keep} – Ergebnis` : "Ergebnis ansehen",
        () => S.end(),
      );
    }
    cfg.onEnd = () => timer?.stop();
    draw();
  }

  /* ---------- 5) Zeitstrahl ---------- */
  function order(api, cfg) {
    const events = cfg.events; // [[jahr, kurz, lang]] – oder cfg.sets: [{ title, steps: [...] }] für Arbeitsabläufe
    const proc = !!cfg.sets;
    let title = "";
    const drill = api.practice && api.shuffle(api.practice); // wrong rounds: { title, set }
    const sizes = drill ? drill.map((t) => t.set.length) : cfg.sizes || [3, 3, 4, 4, 5, 5, 6, 6];
    const S = session(api, cfg, sizes.length);
    S.hud();
    let r = 0,
      clock = null;
    cfg.onEnd = () => clock?.stop();
    function round() {
      if (!S.alive()) return;
      if (r >= sizes.length || S.lives <= 0) return S.end();
      // Ereignisse mit verschiedenen Jahren
      let set = [];
      if (drill) ({ title, set } = drill[r]);
      else if (proc) {
        // ein Ablauf pro Runde; k Schritte in der richtigen Reihenfolge auswählen
        const fit = cfg.sets.filter((x) => x.steps.length >= sizes[r]);
        const pick = api.shuffle(fit.length ? fit : cfg.sets)[0];
        title = pick.title;
        const idx = api.shuffle([...pick.steps.keys()]).slice(0, Math.min(sizes[r], pick.steps.length)).sort((a, b) => a - b);
        set = idx.map((i, n) => [n + 1, pick.steps[i], pick.steps[i]]);
      } else
        for (const e of api.shuffle(events)) {
          if (!set.some((x) => x[0] === e[0])) set.push(e);
          if (set.length === sizes[r]) break;
        }
      const task = drill ? drill[r] : { title, set };
      const sorted = [...set].sort((a, b) => a[0] - b[0]);
      let pos = 0,
        mistakes = 0;
      // time bonus: 20 points, one less per second (none in calm mode)
      let bonus = 0;
      clock = api.timer(20, (s) => (bonus = s));
      api.clearFeedback();
      S.hud();
      api.el.innerHTML = `<div class="ar-prompt">${proc ? `<span class="ar-tag">${api.esc(title)}</span><span class="ar-q">Was kommt zuerst?</span><span class="ar-sub">Tippe die Schritte in der richtigen Reihenfolge an. Runde ${r + 1}: ${set.length} Karten</span>` : `<span class="ar-q">Was war zuerst?</span><span class="ar-sub">Tippe die Ereignisse von alt nach neu an. Runde ${r + 1}: ${set.length} Karten</span>`}</div>
        <div class="ar-line" aria-live="polite"><span class="ar-line-empty">${proc ? "Hier entsteht dein Ablauf …" : "Hier entsteht dein Zeitstrahl …"}</span></div>
        <div class="ar-cards">${api
          .shuffle(set)
          .map(
            (e) =>
              `<button type="button" class="ar-card" data-y="${e[0]}">${api.esc(e[1])}</button>`,
          )
          .join("")}</div>`;
      const line = api.el.querySelector(".ar-line");
      api.el.querySelectorAll(".ar-card").forEach(
        (b) =>
          (b.onclick = () => {
            if (!S.alive() || pos >= sorted.length) return; // double tap on the last card
            const y = +b.dataset.y;
            if (y === sorted[pos][0]) {
              line.querySelector(".ar-line-empty")?.remove();
              const e = sorted[pos];
              line.insertAdjacentHTML(
                "beforeend",
                `<div class="ar-placed"><b>${proc ? e[0] + "." : e[0]}</b>${api.esc(e[1])}</div>`,
              );
              b.remove();
              pos++;
              if (pos === sorted.length) {
                clock.stop();
                S.score += sorted.length * 10 + bonus + (mistakes ? 0 : 10);
                if (!mistakes) S.right++;
                r++;
                S.n = r;
                S.hud();
                api.feedback(
                  true,
                  `<b>${mistakes ? "Geschafft!" : "Perfekt! +10 Bonus"}</b>${api.calm ? "" : `<span>Zeitbonus: +${bonus}</span>`}`,
                );
                api.next(
                  r < sizes.length ? "Nächste Runde" : "Ergebnis ansehen",
                  round,
                );
              }
            } else {
              mistakes++;
              S.bad(null);
              shake(b);
              api.hud(S.hearts());
              const e = set.find((x) => x[0] === y);
              S.wrong.push({ correct: proc ? `${title}: „${e[1]}“ ist Schritt ${e[0]} von ${set.length}` : `${e[0]}: ${e[2] || e[1]}`, tip: "", task });
              api.feedback(
                false,
                proc ? `<b>Noch nicht!</b><span>„${api.esc(e[1])}“ kommt später. Es gibt einen früheren Schritt.</span>` : `<b>Noch nicht!</b><span>„${api.esc(e[1])}“ war erst ${e[0]}. Es gibt ein früheres Ereignis.</span>`,
              );
              if (S.lives <= 0) {
                clock.stop();
                api.el
                  .querySelectorAll(".ar-card")
                  .forEach((c) => (c.disabled = true));
                api.next("Ergebnis ansehen", () => S.end());
              }
            }
          }),
      );
    }
    round();
  }

  /* Ready card: timed games never start by themselves – the learner taps "Los geht's" first (id sp-los). */
  const READY = {
    catcher: ['Fangen', 'Antworten fallen von oben. Tippe auf die Bahn mit der richtigen Antwort.', 'Die Antworten stehen still. Tippe auf die richtige.'],
    sorter: ['Sortieren', 'Eine Karte fällt herunter. Tippe auf den richtigen Korb, bevor sie unten ankommt.', 'Die Karte steht still. Tippe auf den richtigen Korb.'],
    whack: ['Schnell tippen', 'Antworten tauchen auf. Tippe schnell auf die richtige. Die Zeit läuft.', 'Alle Antworten bleiben stehen. Tippe auf die richtige.'],
    ladder: ['Quiz-Leiter', 'Beantworte die Fragen Stufe für Stufe. Für jede Frage hast du wenig Zeit.', 'Beantworte die Fragen Stufe für Stufe. Du hast so viel Zeit, wie du brauchst.'],
  };
  function gated(kind, fn) {
    return (api, cfg) => {
      const [title, text, calm] = READY[kind];
      if (!api.loop) throw new Error('old spiele.js in the cache');   // start() then asks to reload the page
      api.ready({ title, text, calm, time: kind === 'whack' || kind === 'ladder' ? cfg.seconds || (kind === 'whack' ? 60 : 30) : null }, () => fn(api, cfg));
    };
  }
  window.DMArcade = {
    catcher: gated('catcher', catcher),
    sorter: gated('sorter', sorter),
    whack: gated('whack', whack),
    ladder: gated('ladder', ladder),
    order: (api, cfg) => { if (!api.loop) throw new Error('old spiele.js in the cache'); api._ready = true; return order(api, cfg); },
  };
})();
