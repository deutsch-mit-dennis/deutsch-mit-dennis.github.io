/* Sign round for beginners (#lesen/schilder): one sign, two pictures, tap the right one. Data: schilder-data.js.
   Both files are in the lazy.js group "lesen"; the route is called from site.js. Result: DM.store.done['lesen:schilder']. */
(function () {
  "use strict";
  const DM = window.DM, S = DM.signs, x = DM.esc;
  const $ = (s, r = document) => r.querySelector(s);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // same order as in erste-schritte.js: language chosen for translations, then page language, then the device
  const lang = () => {
    try {
      const v = localStorage.getItem("dmd.eslang") || localStorage.getItem("dmd.vlang") || localStorage.getItem("dmd.lang") || (DM.hi18n && DM.hi18n.get() !== "de" && DM.hi18n.get()) || (navigator.language || "").slice(0, 2).toLowerCase();
      return S.langs.includes(v) ? v : v === "de" ? "" : "en";
    } catch { return "en"; }
  };
  const tr = (it) => { const l = lang(); return l ? `<p class="sg-tr" lang="${l}" dir="${l === "ar" || l === "fa" ? "rtl" : "ltr"}">${x(it.tr[S.langs.indexOf(l)])}</p>` : ""; };
  const plate = (it) => `<div class="sg-plate sg-${it.look}" lang="de">${x(it.sign)}</div>`;

  function css() {
    if ($("#sg-css")) return;
    const st = document.createElement("style");
    st.id = "sg-css";
    st.textContent = `
.sg-card{max-width:560px;margin:0 auto;scroll-margin-top:84px}
.sg-n{margin:0;font-weight:700;color:var(--dm-muted,#5b6478)}
.sg-plate{box-sizing:border-box;width:max-content;max-width:100%;margin:12px auto 14px;padding:14px 22px;border-radius:12px;font-weight:800;font-size:clamp(24px,8vw,36px);line-height:1.2;text-align:center;overflow-wrap:break-word}
.sg-info{background:#2341B5;color:#fff}.sg-exit{background:#1D7A45;color:#fff}
.sg-ban{background:#fff;color:#172036;border:6px solid #C2362B}
.sg-note{background:#FFF8DC;color:#172036;border:2px solid #172036;border-radius:3px}
.sg-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.sg-opt{position:relative;padding:8px;border:3px solid var(--dm-line,#d6dbe6);border-radius:16px;background:#fff;cursor:pointer;min-width:0}
.sg-opt svg,.sg-list svg{display:block;width:100%;height:auto}
.sg-opt:hover:not(:disabled){border-color:var(--dm-tinte,#2341B5)}
.sg-opt:focus-visible{outline:3px solid var(--dm-tinte,#2341B5);outline-offset:2px}
.sg-opt:disabled{cursor:default;opacity:1}
.sg-opt.is-right{border-color:var(--dm-gruen,#1D7A45);background:#E5F4EB}.sg-opt.is-wrong{border-color:var(--dm-rot,#C2362B);background:#FBE9E7}
.sg-mark{position:absolute;left:6px;top:6px;width:28px;height:28px;border-radius:50%;color:#fff;font:700 17px/28px sans-serif;text-align:center}
.is-right .sg-mark{background:#1D7A45}.is-wrong .sg-mark{background:#C2362B}
.sg-fb{margin-top:12px}.sg-fb p{margin:4px 0}.sg-mean{font-size:19px;font-weight:700}
.sg-ok{color:#1D7A45}.sg-no{color:#C2362B}.sg-card .dm-actions{display:flex;flex-wrap:wrap;gap:10px}
.sg-list{list-style:none;padding:0;margin:14px 0;display:grid;gap:10px}
.sg-list li{display:grid;grid-template-columns:84px 1fr;gap:12px;align-items:center;border-top:1px solid var(--dm-line,#d6dbe6);padding-top:10px}
.sg-list p{margin:2px 0}`;
    document.head.appendChild(st);
  }

  function round(items) {
    css();
    const list = shuffle(items), full = items.length === S.items.length, wrong = [];
    let k = 0;
    DM.page(`${DM.crumbs([["Lesen", "#lesen"], ["Lesetraining", "#lesen/training"], ["Schilder"]])}
      <div class="dm-head"><h1>Schilder verstehen</h1><p class="dm-lead">Lies das Schild. Tippe auf das richtige Bild.</p></div>
      <section class="dm-card sg-card" id="sg"></section>`);
    const box = $("#sg");

    const step = () => {
      const it = list[k], opts = shuffle([true, false]);
      box.innerHTML = `<p class="sg-n" id="sg-n" tabindex="-1">Schild ${k + 1} von ${list.length}</p>${plate(it)}
        <div class="sg-opts" role="group" aria-label="Welches Bild passt?">${opts.map((o) => `<button type="button" class="sg-opt" data-ok="${o ? 1 : 0}" aria-label="Bild: ${x(o ? it.mean : it.no)}">${o ? it.yes : it.wrong}</button>`).join("")}</div>
        <div class="sg-fb" id="sg-fb" role="status" aria-live="polite"></div>
        <p class="dm-actions" id="sg-act" hidden>${DM.speak ? `<button type="button" class="dm-btn dm-btn-quiet" id="sg-say"><span aria-hidden="true">🔊</span> Anhören</button> ` : ""}<button type="button" class="dm-btn" id="sg-next">${k + 1 < list.length ? "Weiter" : "Ergebnis"}</button></p>`;
      box.querySelectorAll(".sg-opt").forEach((b) => {
        b.onclick = () => {
          const ok = b.dataset.ok === "1";
          box.querySelectorAll(".sg-opt").forEach((o) => {
            o.disabled = true;
            const r = o.dataset.ok === "1";
            if (r || o === b) { o.classList.add(r ? "is-right" : "is-wrong"); o.insertAdjacentHTML("beforeend", `<span class="sg-mark" aria-hidden="true">${r ? "✓" : "✗"}</span>`); }
          });
          if (!ok) {
            wrong.push(it);
            if (window.DMFehler) DMFehler.add({ q: `Was bedeutet das Schild „${it.sign}“?`, a: it.mean, opts: [it.mean, it.no], src: "Lesen: Schilder", level: "A1", hint: it.also });
          }
          $("#sg-fb").innerHTML = `<p class="${ok ? "sg-ok" : "sg-no"}"><b>${ok ? "✓ Richtig!" : "✗ Leider falsch."}</b></p><p class="sg-mean" lang="de">${x(it.mean)}</p>${tr(it)}<p class="dm-small" lang="de">${x(it.also)}</p>`;
          $("#sg-act").hidden = false;
          $("#sg-next").focus({ preventScroll: true });
          $("#sg-act").scrollIntoView({ block: "nearest" });
        };
      });
      if (DM.speak) $("#sg-say").onclick = () => DM.speak(`${it.sign}. ${it.mean}`);
      $("#sg-next").onclick = () => { k++; if (k < list.length) { step(); $("#sg-n").focus({ preventScroll: true }); box.scrollIntoView({ block: "nearest" }); } else end(); };
    };

    const end = () => {
      const good = list.length - wrong.length;
      if (full) { const d = (DM.store.done ||= {}); d["lesen:schilder"] = Math.max(d["lesen:schilder"] || 0, good); }
      DM.save();
      box.innerHTML = `<h2 id="sg-h" tabindex="-1">${good} von ${list.length} Schildern richtig${wrong.length ? "" : " 🎉"}</h2>
        ${wrong.length ? `<ul class="sg-list">${wrong.map((it) => `<li>${it.yes}<div><p><b lang="de">${x(it.sign)}</b></p><p lang="de">${x(it.mean)}</p>${tr(it)}</div></li>`).join("")}</ul>` : ""}
        <p class="dm-actions">${wrong.length ? `<button type="button" class="dm-btn" id="sg-again">Diese ${wrong.length === 1 ? "Aufgabe" : wrong.length + " Schilder"} noch einmal</button> ` : ""}<a class="dm-btn${wrong.length ? " dm-btn-quiet" : ""}" href="#lesen/a1">Weiter: Lesen A1</a>${wrong.length ? "" : ` <button type="button" class="dm-btn dm-btn-quiet" id="sg-all">Noch einmal</button>`}</p>`;
      if (wrong.length) $("#sg-again").onclick = () => round(wrong); else { $("#sg-all").onclick = () => round(S.items); if (DM.celebrate) DM.celebrate(box); }
      $("#sg-h").focus({ preventScroll: true });
      box.scrollIntoView({ block: "nearest" });
    };
    step();
  }
  S.route = () => round(S.items);
})();
