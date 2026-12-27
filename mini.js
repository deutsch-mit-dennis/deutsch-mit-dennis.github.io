/* Small daily exercises (lazy.js group "mini", data: mini-data.js from tools/make-mini-data.py):
   - DM.routes.satzpuzzle  (#satzpuzzle, #satzpuzzle/<A1|A2|B1|B2>): a sentence from a song, a listening text or the
     course diary, cut into 3–4 blocks – tap them in the right order. 5 sentences per round.
   - DM.daily3(box): "3 Fragen für heute" on the start page – one song gap, one Leben-in-Deutschland question, one
     verb form (A0/A1 chosen: article and present tense, needs the group wa1 instead of lidk). The same 3 questions for everybody on one day (seeded by the date). Needs the groups verben + lidk too.
   Progress: DM.store.daily = { d: 'YYYY-MM-DD', n: answered, ok: right, hide: 'YYYY-MM-DD' }, DM.store.puzzle = { ok: n }.
   The CSS is injected from here (no change to the core CSS bundles). */
(function () {
  "use strict";
  const DM = (window.DM = window.DM || {});
  DM.routes = DM.routes || {};
  const x = (s) => (DM.esc ? DM.esc(s) : String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const store = () => DM.store || {};
  const save = () => { try { DM.save && DM.save(); } catch (e) { /* private mode */ } };
  const LV = ["A1", "A2", "B1", "B2"];
  const myLevel = () => { const l = store().level; return l === "A0" ? "A1" : LV.includes(l) ? l : "A1"; };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const strip = (v) => String(v || "").replace(/[.,!?;:„“”"‚‘»«]/g, "").replace(/\s+/g, " ").trim();
  const cmp = (v, want) => { const a = strip(v), b = strip(want); if (!a || !b) return "bad"; if (a === b) return "good"; const k = (t) => t.toLocaleLowerCase("de").replace(/ß/g, "ss"); return k(a) === k(b) ? "near" : "bad"; };

  /* puzzle: does the built sentence match the text or one of its other correct word orders? (punctuation and case ignored) */
  const sameText = (a, b) => cmp(a, b) !== "bad";
  DM.puzzleCheck = (built, sentence, alts) => (sameText(built, sentence) ? "text" : (alts || []).some((a) => sameText(built, a)) ? "alt" : "");

  function css() {
    if ($("#mini-css")) return;
    const st = document.createElement("style");
    st.id = "mini-css";
    st.textContent = `
.szp-card{max-width:680px;margin:0 auto}
.szp-src{display:inline-block;max-width:100%;background:var(--dm-tinte-soft,#e8ecfb);color:var(--dm-tinte-dark,#1b2f86);font-weight:700;font-size:14px;border-radius:99px;padding:3px 12px;margin:0 0 8px;overflow-wrap:anywhere}
.szp-built,.szp-pool{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start;min-height:56px;padding:8px;border-radius:14px}
.szp-built{border:2px dashed var(--dm-line,#d6dbe6);margin:8px 0 12px;background:#fff}
.szp-built.is-good{border:2px solid var(--dm-gruen,#1D7A45);background:#E5F4EB}
.szp-built.is-bad{border:2px solid #d9a400;background:#fff8e1}
.szp-ph{color:#6b7488;font-size:15px;align-self:center;padding:0 4px}
.szp-chip{min-height:48px;max-width:100%;padding:8px 14px;border:2px solid var(--dm-tinte,#2341B5);border-radius:12px;background:#fff;color:var(--dm-ink,#172036);font:600 17px/1.3 inherit;font-family:inherit;cursor:pointer;text-align:left;overflow-wrap:anywhere}
.szp-built .szp-chip{background:var(--dm-tinte-soft,#e8ecfb)}
.szp-chip:disabled{cursor:default;opacity:1}
.szp-res{min-height:1.5em;font-weight:700;margin:8px 0}
.szp-res.good{color:var(--dm-gruen,#1D7A45)}.szp-res.near{color:#8a5a00}.szp-res.bad{color:var(--dm-rot,#C2362B)}
.szp-sol{font-size:18px;margin:4px 0 10px}
.szp-lv{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.szp-lv a{display:inline-flex;align-items:center;justify-content:center;min-width:56px;min-height:44px;padding:0 12px;border:1px solid var(--dm-line,#d6dbe6);border-radius:999px;font-weight:700;text-decoration:none;color:inherit;background:#fff}
.szp-lv a[aria-current]{background:var(--dm-tinte,#2341B5);border-color:var(--dm-tinte,#2341B5);color:#fff}
.dd-q{font-size:18px;line-height:1.5;margin:6px 0 10px;overflow-wrap:anywhere}
.dd-kind{font-size:14px;font-weight:700;color:var(--dm-tinte,#2341B5);margin:0}
.dd-opts{display:grid;gap:8px;margin:0 0 8px}
.dd-opt{min-height:48px;padding:8px 14px;border:2px solid var(--dm-line,#d6dbe6);border-radius:12px;background:#fff;color:inherit;font:inherit;text-align:left;cursor:pointer;overflow-wrap:anywhere}
.dd-opt.is-right{border-color:var(--dm-gruen,#1D7A45);background:#E5F4EB}.dd-opt.is-wrong{border-color:var(--dm-rot,#C2362B);background:#FBE9E7}

.dd-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0 0}
.dd-body .lid-src{margin-top:10px}`;
    document.head.appendChild(st);
  }

  /* ---------- Satz-Puzzle ---------- */
  const pool = (lv) => {
    const all = (DM.mini && DM.mini.puzzle) || [];
    const want = lv === "B2" ? ["B2", "C1"] : [lv];
    return all.filter((p) => want.includes(p[0]));
  };
  function puzzle(lvArg) {
    css();
    const lv = LV.includes(String(lvArg || "").toUpperCase()) ? String(lvArg).toUpperCase() : myLevel();
    const round = shuffle(pool(lv)).slice(0, 5);
    let k = 0, good = 0;
    const crumbs = DM.crumbs([["Üben", "#ueben"], ["Satz-Puzzle"]]);
    const head = `<div class="dm-head"><h1>Satz-Puzzle</h1><p class="dm-lead">Sätze aus Liedern, Hörtexten und dem Kurstagebuch: Bring die Teile in die richtige Reihenfolge.</p></div>
      <nav class="szp-lv" aria-label="Niveau">${LV.map((l) => `<a href="#satzpuzzle/${l}"${l === lv ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>`;
    const step = () => {
      if (k >= round.length) {
        const st = store(); st.puzzle = st.puzzle || {}; st.puzzle.ok = (st.puzzle.ok || 0) + good; save();
        DM.page(`${crumbs}${head}<section class="dm-card szp-card"><h2>Fertig!</h2><p class="lh-big">${good} von ${round.length} Sätzen richtig</p>
          <div class="dd-row"><a class="dm-btn" href="#satzpuzzle/${lv}" id="szp-again">Noch 5 Sätze</a><a class="dm-btn dm-btn-quiet" href="#ueben">Zurück zu Üben</a></div></section>`, "lh-page");
        $("#szp-again").onclick = (e) => { e.preventDefault(); puzzle(lv); };
        if (good === round.length && DM.celebrate) DM.celebrate($(".szp-card"));
        return;
      }
      const [, src, parts, alts] = round[k];
      const sentence = parts.join(" ");
      let order = parts.map((_, i) => i);
      do order = shuffle(order); while (order.every((v, i) => v === i));
      const picked = [];
      DM.page(`${crumbs}${head}<section class="dm-card szp-card" aria-labelledby="szp-h"><p class="dm-path-meta">Satz ${k + 1} von ${round.length}</p>
        <p class="szp-src">${x(src.replace(/^Lied: /, "🎵 Lied: „") + (src.startsWith("Lied: ") ? "“" : ""))}</p>
        <p class="dm-small" id="szp-h">Tippe die Teile in der richtigen Reihenfolge an.</p>
        <div class="szp-built" id="szp-built" lang="de" aria-live="polite"><span class="szp-ph">Dein Satz …</span></div>
        <div class="szp-pool" id="szp-pool" lang="de">${order.map((i) => `<button type="button" class="szp-chip" data-i="${i}">${x(parts[i])}</button>`).join("")}</div>
        <p class="szp-res" id="szp-res" role="status"></p><div id="szp-after"></div></section>`, "lh-page");
      const built = $("#szp-built"), poolEl = $("#szp-pool");
      const check = () => {
        const hit = DM.puzzleCheck(picked.map((i) => parts[i]).join(" "), sentence, alts), ok = !!hit;
        document.querySelectorAll(".szp-chip").forEach((b) => { b.disabled = true; });
        built.classList.add(ok ? "is-good" : "is-bad");
        if (ok) good++;
        else if (window.DMFehler) DMFehler.add({ q: "Bilde den Satz: " + order.map((i) => parts[i]).join(" / "), a: sentence, src: "Satz-Puzzle " + lv, level: lv });
        const res = $("#szp-res");
        res.className = "szp-res " + (ok ? "good" : "near");
        res.textContent = hit === "alt" ? "✓ Auch richtig! Im Text steht:" : ok ? "✓ Richtig!" : "Nicht ganz. So steht der Satz im Text:";
        $("#szp-after").innerHTML = `${hit === "text" ? "" : `<p class="szp-sol" lang="de">${x(sentence)}</p>`}<div class="dd-row"><button type="button" class="dm-btn dm-btn-quiet" id="szp-say"><span aria-hidden="true">🔊</span> Anhören</button>${ok ? "" : '<button type="button" class="dm-btn dm-btn-quiet" id="szp-retry">Nochmal</button>'}<button type="button" class="dm-btn" id="szp-next">${k < round.length - 1 ? "Weiter" : "Ergebnis zeigen"}</button></div>`;
        $("#szp-say").onclick = () => DM.speak && DM.speak(sentence);
        if ($("#szp-retry")) $("#szp-retry").onclick = step;
        $("#szp-next").onclick = () => { k++; step(); const h = $("main h1"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
        $("#szp-next").focus({ preventScroll: true });
        $("#szp-next").scrollIntoView({ block: "nearest" });
      };
      const draw = () => {
        built.innerHTML = picked.length ? picked.map((i) => `<button type="button" class="szp-chip" data-b="${i}" aria-label="${x(parts[i])} – zurücklegen">${x(parts[i])}</button>`).join("") : '<span class="szp-ph">Dein Satz …</span>';
        poolEl.querySelectorAll(".szp-chip").forEach((b) => { b.hidden = picked.includes(Number(b.dataset.i)); });
        if (picked.length === parts.length) check();
      };
      poolEl.onclick = (e) => { const b = e.target.closest(".szp-chip"); if (!b || b.disabled) return; picked.push(Number(b.dataset.i)); draw(); };
      built.onclick = (e) => { const b = e.target.closest(".szp-chip"); if (!b || b.disabled) return; picked.splice(picked.indexOf(Number(b.dataset.b)), 1); draw(); };
    };
    step();
  }
  DM.routes.satzpuzzle = (p) => puzzle(p && p[1]);

  /* ---------- 3 Fragen für heute ---------- */
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const seed = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; };
  const pick = (arr, s) => (arr.length ? arr[s % arr.length] : null);
  const bare = (s) => String(s || "").replace(/ \(.*?\)/g, "");
  /* A0/A1 chosen by the learner: article of an A1 noun (DM.woerter.a1) and present tense (er/sie) instead of
     Leben in Deutschland and Perfekt */
  const first = () => store().level === "A0" || store().level === "A1";
  function firstQuestions(d) {
    const out = [], nouns = [], arts = {};
    ((DM.woerter && DM.woerter.a1 && DM.woerter.a1.themes) || []).forEach((t) => t.words.forEach((w) => {
      const m = w.k === "N" && !/nur Plural/i.test(w.f || "") && /^(der|die|das) ([^\s,/()]+)$/.exec(w.w);
      if (!m) return;
      (arts[m[2]] = arts[m[2]] || new Set()).add(m[1]);
      nouns.push({ art: m[1], w: m[2], ex: w.b || "" });
    }));
    const n = pick(nouns.filter((o) => arts[o.w].size === 1), seed("art" + d));
    if (n) out.push({ kind: "article", n, sol: n.art, opts: ["der", "die", "das"] });
    // stem as in "wohnen" -> wohne; separable, reflexive and modal verbs are left out
    const RARE = /^(dürfen|können|müssen|sollen|wollen|mögen|heißen|werden|sein|haben|wissen)$/;
    const vs = (DM.verben || []).filter((v) => v.level === "A1" && /^[a-zäöüß]+en$/.test(v.inf) && !RARE.test(v.inf) && /^[a-zäöüß]+t$/.test(bare(v.pr)));
    const v = pick(vs, seed("verb" + d));
    if (v) {
      const sol = bare(v.pr), opts = [...new Set([sol, v.inf, v.inf.replace(/n$/, "")])];
      out.push({ kind: "praes", v, sol, opts: opts.sort((a, b) => seed(d + a) - seed(d + b)) });
    }
    return out;
  }
  function questions() {
    const d = today(), lv = myLevel(), s = seed(d + lv), out = [];
    const gaps = ((DM.mini && DM.mini.gaps) || []).filter((g) => (lv === "B2" ? ["B2", "C1"] : [lv]).includes(g[0]));
    const g = pick(gaps.length ? gaps : (DM.mini && DM.mini.gaps) || [], s);
    if (g) out.push({ kind: "song", g });
    if (first()) return out.concat(firstQuestions(d));
    const lid = (window.LID_KATALOG || []).filter((q) => !(q.img && q.img.length) && q.q.length < 140);
    const q = pick(lid, seed("lid" + d));
    if (q) out.push({ kind: "lid", q });
    const RARE = /^(dürfen|können|müssen|sollen|wollen|mögen|heißen|werden)$/;
    const vs = (DM.verben || []).filter((v) => !v.inf.includes("(") && !RARE.test(v.inf) && LV.indexOf(v.level) <= LV.indexOf(lv) && !v.perf.includes("("));
    const v = pick(vs, seed("verb" + d));
    if (v) {
      const sol = bare(v.perf), opts = new Set([sol]);
      const both = /^(schwimmen|frieren|springen|fliegen|fahren|laufen|brechen|reißen|ziehen|treiben|schlagen|abfahren|umziehen|einziehen|anfangen|beginnen|treffen|steigen|sinken)$/.test(v.inf);
      if (!both) opts.add(sol.replace(/^(hat|ist)/, (a) => (a === "hat" ? "ist" : "hat")));
      if (!/\s/.test(v.pr.replace(/ \(.*?\)/g, "")) && /en$/.test(v.inf) && !/^(be|ver|er|ent|zer|emp|ge|miss)/.test(v.inf)) opts.add(sol.split(" ")[0] + " ge" + v.inf.replace(/en$/, "") + "t");
      if (opts.size < 3) { const o = pick(vs.filter((w) => w !== v && bare(w.perf).split(" ")[0] === sol.split(" ")[0]), seed("v2" + d)); if (o) opts.add(sol.split(" ")[0] + " " + bare(o.perf).split(" ").slice(1).join(" ")); }
      out.push({ kind: "verb", v, sol, opts: [...opts].sort() });
    }
    return out;
  }
  function daily3(box, onState) {
    css();
    const st = store(), d = today();
    if (!st.daily || st.daily.d !== d) st.daily = { d, n: 0, ok: 0, hide: (st.daily && st.daily.hide) || "" };
    const qs = questions();
    const T = st.daily;
    const done = () => {
      box.innerHTML = `<p class="szp-res good">Geschafft: ${T.ok} von ${qs.length} richtig.</p><p class="dm-small">Morgen gibt es 3 neue Fragen.</p>`;
      onState && onState();
    };
    const show = () => {
      if (T.n >= qs.length) return done();
      const it = qs[T.n], top = `<p class="dm-path-meta">Frage ${T.n + 1} von ${qs.length}</p>`;
      let answered = false;
      const finish = (ok, html, rec) => {
        if (answered) return;
        answered = true;
        if (!ok && rec && window.DMFehler) DMFehler.add(Object.assign({ src: "3 Fragen für heute" }, rec));
        T.n++; if (ok) T.ok++; save(); onState && onState();
        box.querySelector(".dd-fb").innerHTML = html;
        const nx = document.createElement("div");
        nx.className = "dd-row";
        nx.innerHTML = `<button type="button" class="dm-btn" data-dd-next>${T.n < qs.length ? "Nächste Frage" : "Fertig"}</button>`;
        box.querySelector(".dd-fb").after(nx);
        nx.querySelector("button").onclick = show;
        nx.querySelector("button").focus({ preventScroll: true });
      };
      if (it.kind === "song") {
        // the learner has not heard the song here: choose from 3 words instead of guessing the missing one
        const [, id, title, item, sol, wrong] = it.g;
        const opts = [sol, ...(wrong || [])].sort((a, b) => seed(d + a) - seed(d + b));
        box.innerHTML = `${top}<p class="dd-kind">🎵 Lied-Lücke · „${x(title)}“</p>
          <p class="dd-q" lang="de">${x(item)}</p>
          <div class="dd-opts" lang="de">${opts.map((o) => `<button type="button" class="dd-opt" data-o="${x(o)}">${x(o)}</button>`).join("")}</div><div class="dd-fb" role="status"></div>`;
        box.querySelectorAll(".dd-opt").forEach((b) => (b.onclick = () => {
          if (answered) return;
          const ok = b.dataset.o === sol;
          box.querySelectorAll(".dd-opt").forEach((o) => { o.disabled = true; if (o.dataset.o === sol) o.classList.add("is-right"); else if (o === b) o.classList.add("is-wrong"); });
          finish(ok, `<p class="szp-res ${ok ? "good" : "bad"}">${ok ? "✓ Richtig!" : `Richtig ist: „${x(sol)}“`}</p><p class="dm-small"><a href="#lieder/${x(id)}">Zum Lied →</a></p>`, { q: "Lied-Lücke („" + title + "“): " + item, a: sol, opts });
        }));
      } else if (it.kind === "lid") {
        const q = it.q;
        box.innerHTML = `${top}<p class="dd-kind">🇩🇪 Leben in Deutschland</p><p class="dd-q" lang="de">${x(q.q)}</p>
          <div class="dd-opts" lang="de">${q.a.map((a, i) => `<button type="button" class="dd-opt" data-i="${i}">${x(a)}</button>`).join("")}</div><div class="dd-fb" role="status"></div>${window.LID_QUELLE_HTML || ""}`;
        box.querySelectorAll(".dd-opt").forEach((b) => (b.onclick = () => {
          if (answered) return;
          const i = Number(b.dataset.i), ok = i === q.s;
          box.querySelectorAll(".dd-opt").forEach((o, j) => { o.disabled = true; if (j === q.s) o.classList.add("is-right"); else if (j === i) o.classList.add("is-wrong"); });
          finish(ok, `<p class="szp-res ${ok ? "good" : "bad"}">${ok ? "✓ Richtig!" : "Leider falsch. Die richtige Antwort ist grün."}</p><p class="dm-small"><a href="#lid">Alle Fragen üben →</a></p>`, { q: q.q, a: q.a[q.s], opts: q.a, level: "LiD" });
        }));
      } else {
        const v = it.v, art = it.kind === "article", praes = it.kind === "praes";
        const ask = art ? `… ${x(it.n.w)}` : `${praes ? "Präsens" : "Perfekt"} von <b>${x(v.inf)}</b>: er/sie …`;
        const right = art ? `${it.sol} ${it.n.w}` : it.sol;
        const rec = art ? { q: "Der, die oder das? ___ " + it.n.w, a: right, opts: it.opts.map((o) => o + " " + it.n.w), level: "A1" }
          : { q: (praes ? "Präsens von " : "Perfekt von ") + v.inf + ": er/sie …", a: it.sol, opts: it.opts, ...(praes ? { level: "A1" } : {}) };
        box.innerHTML = `${top}<p class="dd-kind">${art ? "🏷️ der, die oder das?" : "🔤 Verbform"}</p><p class="dd-q" lang="de">${ask}</p>
          <div class="dd-opts" lang="de">${it.opts.map((o) => `<button type="button" class="dd-opt" data-o="${x(o)}">${x(o)}</button>`).join("")}</div><div class="dd-fb" role="status"></div>`;
        box.querySelectorAll(".dd-opt").forEach((b) => (b.onclick = () => {
          if (answered) return;
          const ok = b.dataset.o === it.sol;
          box.querySelectorAll(".dd-opt").forEach((o) => { o.disabled = true; if (o.dataset.o === it.sol) o.classList.add("is-right"); else if (o === b) o.classList.add("is-wrong"); });
          finish(ok, `<p class="szp-res ${ok ? "good" : "bad"}">${ok ? "✓ Richtig!" : `Richtig ist: „${x(right)}“`}</p><p class="dm-small" lang="de">${x(art ? it.n.ex : v.ex)}</p><p class="dm-small">${art ? '<a href="#a1-woerter">Alle A1-Wörter →</a>' : '<a href="#verben">Alle Verben →</a>'}</p>`, rec);
        }));
      }
    };
    show();
  }
  DM.daily3 = daily3;
  DM.daily3Count = () => questions().length;
  DM.daily3Questions = questions; // for tools/qa/features.py
})();
