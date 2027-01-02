/* Teilen: Website oder aktuelle Seite per Link weitergeben.
   Handy: natives Teilen-Menü (WhatsApp, Telegram, …). Sonst: eigenes Fenster mit Knöpfen und „Link kopieren“. */
(function () {
  "use strict";
  const BASE = "https://deutsch-mit-dennis.de/";
  const TEXT =
    "Kostenlos Deutsch lernen von A0 bis B2 – mit Übungen, Hörtexten und Probeprüfungen. Schau mal:";
  const esc = (s) =>
    String(s).replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );

  /* Real (indexable) page for the current #route, so a shared link counts for that page and shows its own preview.
     The list of static pages comes from share-paths.js (written by tools/build-sitemap.js, loaded on demand):
     window.DMSharePaths = { app: "lid pruefung …" (copies of the app, they accept an extra #part),
                             page: { grammatik: "a1-perfekt …", "": "impressum …" } (readable pages, exact match only) }.
     Without the list (not loaded yet, offline) the link stays /#route as before. */
  let paths = null;
  function loadPaths() {
    if (paths || loadPaths.busy) return;
    loadPaths.busy = true;
    const me = document.querySelector('script[src*="extras.js"]');   // share.js is part of this bundle
    const v = ((me && me.src.match(/[?&]v=([^&]+)/)) || [])[1] || "";
    const sc = document.createElement("script");
    sc.src = "/share-paths.js?v=" + v + "-" + new Date().toISOString().slice(0, 10);
    sc.async = true;
    sc.onload = () => { paths = window.DMSharePaths || null; };
    sc.onerror = () => { loadPaths.busy = false; };
    document.head.appendChild(sc);
  }
  function hasPage(p) {
    if (!paths) return false;
    if ((" " + paths.app + " ").includes(" " + p + " ")) return "app";
    const i = p.lastIndexOf("/"), dir = i < 0 ? "" : p.slice(0, i), leaf = p.slice(i + 1);
    return (" " + ((paths.page || {})[dir] || "") + " ").includes(" " + leaf + " ") ? "page" : false;
  }
  // app routes use upper-case levels (#niveau/B2, #material/alle/B2), the static pages lower case (/niveau/b2/, /material/b2/)
  const staticForm = (r) => r.replace(/^material\/alle\/(\w\d)$/i, (_, l) => "material/" + l.toLowerCase()).replace(/^(niveau|ueben\/sprechen)\/(\w\d)$/i, (_, a, l) => a + "/" + l.toLowerCase());
  /* exact: the link must open the interactive exercise itself, so readable info pages (/grammatik/a1-perfekt/) are skipped */
  function pathFor(h, exact) {
    const t = h.replace(/\/+$/, ""), r = staticForm(t);
    if (exact ? hasPage(t) === "app" : hasPage(r)) return BASE + (exact ? t : r) + "/";
    /* grammar trainer and model tests: share the readable page (own title + preview image on WhatsApp …) with #ueben;
       that page forwards straight to the exercise (/grammatik/uhrzeit/#ueben -> #grammatik/uhrzeit,
       /simulation/dtb-b1-4/#ueben/schriftlich -> #simulation/dtb-b1-4/schriftlich; tools/make-learn-pages.py, make-seo-pages.py) */
    const fw = exact && t.match(/^((?:grammatik|simulation)\/[a-z0-9-]+)(\/.*)?$/);
    if (fw && hasPage(fw[1]) === "page") return BASE + fw[1] + "/#ueben" + (fw[2] || "");
    // longest app copy that is a prefix: /lieder/#a1 opens #lieder/a1 (see tools/make-share-pages.py); the rest keeps its case
    const seg = t.split("/");
    for (let n = seg.length - 1; n > 0; n--) {
      const pre = seg.slice(0, n).join("/");
      if (hasPage(pre) === "app") return BASE + pre + "/#" + seg.slice(n).join("/");
    }
    return BASE + "#" + h;
  }

  function currentUrl(whole, exact) {
    const h = location.hash.replace(/^#\/?/, "");
    return whole || !h ? BASE : pathFor(h, exact);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (_) {}
      t.remove();
      return ok;
    }
  }

  let opener = null; // the button that opened the panel gets the focus back
  function panel(url, title, text, qrUrl) {
    const from = document.activeElement;
    close();
    opener = from && from !== document.body ? from : null;
    const heading = !text || text === TEXT || isPackage() ? "Seite teilen" : "Übung teilen";
    text = text || TEXT;
    const u = encodeURIComponent(url),
      msg = encodeURIComponent(text + " " + url);
    const wrap = document.createElement("div");
    wrap.className = "dm-share-wrap";
    wrap.innerHTML = `<div class="dm-share" role="dialog" aria-modal="true" aria-labelledby="dm-share-h">
      <button type="button" class="dm-share-x" aria-label="Schließen">×</button>
      <h2 id="dm-share-h">${heading}</h2>
      <p class="dm-share-sub">${esc(title)}</p>
      <div class="dm-share-row">
        <input type="text" readonly value="${esc(url)}" aria-label="Link zur Seite">
        <button type="button" class="dm-btn dm-share-copy">Link kopieren</button>
      </div>
      <button type="button" class="dm-btn dm-btn-quiet dm-share-qrbtn">QR-Code zeigen</button>
      <div class="dm-share-grid">
        <a href="https://wa.me/?text=${msg}" target="_blank" rel="noopener" class="s-wa">WhatsApp</a>
        <a href="https://t.me/share/url?url=${u}&text=${encodeURIComponent(text)}" target="_blank" rel="noopener" class="s-tg">Telegram</a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener" class="s-fb">Facebook</a>
        <a href="mailto:?subject=${encodeURIComponent("Deutsch lernen mit Dennis")}&body=${msg}" class="s-mail">E-Mail</a>
      </div>
      <p class="dm-share-ok" role="status" aria-live="polite"></p>
    </div>`;
    document.body.appendChild(wrap);
    const box = wrap.querySelector(".dm-share"),
      inp = wrap.querySelector("input"),
      ok = wrap.querySelector(".dm-share-ok");
    wrap.addEventListener("click", (e) => {
      if (e.target === wrap) close();
    });
    wrap.querySelector(".dm-share-x").onclick = () => close(true);
    inp.onfocus = () => inp.select();
    wrap.querySelector(".dm-share-copy").onclick = async () => {
      ok.textContent = (await copy(url))
        ? "✓ Link kopiert – jetzt einfügen und senden."
        : "Bitte den Link markieren und kopieren.";
      if (!ok.textContent.startsWith("✓")) inp.select();
    };
    const qrBtn = wrap.querySelector(".dm-share-qrbtn");
    qrBtn.onclick = () => showQr(wrap, qrBtn, qrUrl || url, title, ok);
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => wrap.classList.add("is-in"));
    wrap.querySelector(".dm-share-copy").focus();
    track("panel");
  }
  /* ---------- QR code for the classroom: full screen, library loaded only on click (self-hosted, MIT) ---------- */
  let qrLib = null;
  let qr = null; // { el, btn, closing }
  function loadQr() {
    return (qrLib ||= new Promise((res, rej) => {
      const sc = document.createElement("script");
      sc.src = "/qrcode-generator.js?v=2.0.4";
      sc.onload = () => res(window.qrcode);
      sc.onerror = () => { sc.remove(); qrLib = null; rej(new Error("qr")); };
      document.head.appendChild(sc);
    }));
  }
  async function showQr(wrap, btn, url, title, status) {
    if (qr) return;
    let lib;
    try { lib = await loadQr(); } catch (_) {
      status.textContent = "Der QR-Code ist gerade nicht erreichbar. Prüfe deine Internetverbindung.";
      return;
    }
    if (qr || !wrap.isConnected) return;
    const code = lib(0, "M");
    code.addData(url);
    code.make();
    const el = document.createElement("div");
    el.className = "dm-qr";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "QR-Code: " + title);
    el.innerHTML = `<p class="dm-qr-title">${esc(title)}</p>${code.createSvgTag({ cellSize: 4, margin: 16, scalable: true })}
      <p class="dm-qr-url">${esc(url.replace(/^https:\/\//, "").replace(/\/$/, ""))}</p>
      <button type="button" class="dm-btn dm-qr-x">Schließen</button>`;
    wrap.appendChild(el);
    qr = { el, btn, closing: false };
    history.pushState(history.state, ""); // the back button closes the code, not the page
    const x = el.querySelector(".dm-qr-x");
    x.onclick = closeQr;
    x.focus();
    track("qr");
  }
  function closeQr() {
    if (!qr || qr.closing) return;
    qr.closing = true;
    history.back(); // popstate removes the view
  }
  function dropQr() {
    if (!qr) return;
    const { el, btn } = qr;
    qr = null;
    el.remove();
    if (btn.isConnected) btn.focus();
  }
  window.addEventListener("popstate", dropQr);
  window.addEventListener("hashchange", () => close());
  function onKey(e) {
    if (qr && e.key === "Tab") e.preventDefault(); // only one control in the QR view
    if (e.key !== "Escape") return;
    if (qr) closeQr(); else close(true);
  }
  function close(back) {
    const from = opener;
    opener = null;
    qr = null;
    document.querySelectorAll(".dm-share-wrap").forEach((w) => w.remove());
    document.removeEventListener("keydown", onKey);
    if (back === true && from && from.isConnected) from.focus(); // keyboard users go on where they were
  }
  function track(how) {
    try {
      window.gtag &&
        gtag("event", "share", {
          method: how,
          content_type: location.hash || "start",
        });
    } catch (_) {}
  }

  /* paid packages (#lernpakete…): never advertised as free */
  const isPackage = () => /^#\/?lernpakete(\/|$)/i.test(location.hash);

  async function share(opts = {}) {
    const url = currentUrl(opts.whole, opts.section),
      title = opts.section
        ? opts.section
        : opts.whole || !location.hash.replace(/^#\/?/, "")
          ? "Deutsch lernen mit Dennis"
          : document.title,
      one = /^#\/?lernpakete\/(?!pdf$|buecher$)[^/]/i.test(location.hash),
      text = !opts.whole && isPackage()
        ? (one ? (opts.section ? "„" + opts.section + "“ – " : "") + "Lernpaket (PDF) von Deutsch mit Dennis:" : "PDF-Dateien und gedruckte Bücher von Deutsch mit Dennis:")
        : opts.section ? "„" + opts.section + "“ – kostenlos Deutsch üben mit Dennis:" : TEXT;
    const coarse = window.matchMedia && matchMedia("(pointer:coarse)").matches;
    if (navigator.share && coarse) {
      try {
        await navigator.share({ title, text, url });
        track(opts.section ? "native-section" : "native");
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    // the QR code always opens the exercise itself (exact address), not its readable info page
    panel(url, title, text, opts.whole ? url : currentUrl(false, true));
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-share]");
    if (!b) return;
    e.preventDefault();
    const h1 = b.classList.contains("dm-secshare") && b.closest("h1");
    share({ whole: b.dataset.share === "site", section: h1 ? sectionTitle(h1) : "" });
  });

  /* Share button next to the title of every section/exercise (#route): on phones the header button is hidden (site.css),
     so this is the only way to pass on exactly this exercise. Icon + short label, sits at the end of the <h1>;
     the label comes from CSS (::after), so h1.textContent stays unchanged for other scripts. */
  const sectionTitle = (h1) => h1.textContent.replace(/\s+/g, " ").trim().replace(/^[^\p{L}\p{N}„"]+/u, "").slice(0, 90);
  const NOSHARE = /^(start)?$|(^|\/)(run|ergebnis)(\/|$)/;
  let secQueued = false;
  function sectionButton() {
    secQueued = false;
    const main = document.getElementById("main");
    if (!main) return;
    const h = location.hash.replace(/^#\/?/, "");
    const h1 = NOSHARE.test(h) ? null : [...main.querySelectorAll("h1")].find((e) => !e.matches("[data-no-share]") && (e.offsetParent !== null || e.getClientRects().length));
    main.querySelectorAll(".dm-secshare").forEach((b) => { if (b.parentElement !== h1) b.remove(); });
    if (!h1 || h1.querySelector(".dm-secshare") || !sectionTitle(h1)) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "dm-secshare"; b.setAttribute("data-share", "");
    b.title = isPackage() ? "Diese Seite teilen" : "Diese Übung teilen"; b.setAttribute("aria-label", b.title);
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
    h1.appendChild(b);
  }
  function queueSection() {
    if (secQueued) return;
    secQueued = true;
    requestAnimationFrame(sectionButton);
  }
  function watchMain() {
    const main = document.getElementById("main");
    if (!main) return;
    new MutationObserver(queueSection).observe(main, { childList: true, subtree: true });
    window.addEventListener("hashchange", queueSection);
    queueSection();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watchMain); else watchMain();

  /* Knopf oben in der Kopfzeile (neben der Glocke) – auf jeder Seite sichtbar */
  function headerButton() {
    const head = document.querySelector('header.dm-header'); if (!head || head.querySelector('.dm-hshare')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dm-hshare'; b.setAttribute('data-share', ''); b.setAttribute('aria-label', 'Diese Seite teilen'); b.title = 'Teilen';
    b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span>Teilen</span>';
    const bell = head.querySelector('.dm-bell');
    if (bell) bell.before(b); else head.querySelector('.logo')?.after(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', headerButton); else headerButton();
  // fetch the page list when the browser is idle (a share click must not wait for it: navigator.share needs the click)
  setTimeout(() => (window.requestIdleCallback || setTimeout)(loadPaths), 2500);
  ["pointerover", "touchstart"].forEach((t) => document.addEventListener(t, (e) => { if (e.target.closest && e.target.closest("[data-share]")) loadPaths(); }, { passive: true }));
  setTimeout(headerButton, 1500);

  window.DMShare = { share, close, url: currentUrl };
})();
