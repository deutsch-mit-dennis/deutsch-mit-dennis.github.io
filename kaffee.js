/* Support cup ☕ – small PayPal link in the bottom-left corner on every page of the app.
   Calm by design ("nicht stören"):
   - 44×44 px, slightly transparent; on phones it only shows at the end of the page (2026-12-21) and slides away while scrolling down.
   - Hides itself while it would sit on top of a button/link/field/media or another floating element
     (help, rating, bookworm …) and while a test/simulation, a game, a dialog, the menu or fullscreen is open.
   - Counts ACTIVE learning time only (tab visible + interaction or playing media within the last 2 min),
     summed across routes, tabs and page loads in localStorage, reset every day.
   - After 30 active minutes: the cup steams and wobbles once (~3.5 s) and a small bubble appears
     (× closes, hides itself after 12 s). At most once a day, never during a running test – deferred until it ends.
     prefers-reduced-motion: no motion, only the bubble.
   - TEST HOOK: add ?kaffeetest=1 to the address (e.g. /?kaffeetest=1#kurs) to trigger the animation right away
     (does not touch the daily counter).
   All CSS is injected from here, so the feature is this one file plus one <script> tag in index.html. */
(() => {
  'use strict';
  const URL_PP = 'https://www.paypal.com/paypalme/DennisPrudnikau';
  const KEY = 'dmd.kaffee', GOAL = 30 * 60, IDLE = 120e3, TICK = 15e3;
  const LABEL = 'Seite freiwillig unterstützen (PayPal)';
  const L1 = '30 Minuten geschafft! 💪', L2 = 'Hat dir die Seite geholfen? ☕ Hier kannst du Danke sagen.';
  // small gloss in the learner's chosen UI language (German stays visible, like ui-i18n.js)
  const GLOSS = {
    en: '30 minutes done! Did the site help you? Here you can say thank you.',
    uk: '30 хвилин позаду! Сайт тобі допоміг? Тут можна подякувати.',
    ru: '30 минут позади! Сайт тебе помог? Здесь можно сказать спасибо.',
    ar: 'أنهيت 30 دقيقة! هل ساعدك الموقع؟ هنا يمكنك أن تقول شكرًا.',
    fa: '۳۰ دقیقه تمام شد! سایت به تو کمک کرد؟ اینجا می‌توانی تشکر کنی.',
    tr: '30 dakika tamam! Site sana yardımcı oldu mu? Burada teşekkür edebilirsin.',
    es: '¡30 minutos completados! ¿Te ha ayudado la página? Aquí puedes dar las gracias.',
    it: '30 minuti completati! Il sito ti è stato utile? Qui puoi dire grazie.'
  };
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = () => innerWidth <= 600 || innerHeight <= 500;
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  const css = `
@media (max-width:600px){body::after{content:"";display:block;height:60px}body:has(footer.dm-footer)::after{background:var(--dm-ink,#172036)}}
.kf-cup{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom));z-index:1000;
  width:44px;height:44px;display:grid;place-items:center;border-radius:50%;text-decoration:none;font-size:26px;line-height:1;
  background:#fff;border:1px solid var(--dm-line,#DADFEA);box-shadow:0 3px 10px rgba(23,32,54,.14);
  opacity:1;transition:opacity .25s,transform .25s;-webkit-tap-highlight-color:transparent}
.kf-cup:hover,.kf-cup:focus-visible{opacity:1}
.kf-cup:focus-visible{outline:3px solid var(--dm-marker,#FFE45C);outline-offset:2px}
.kf-cup.kf-away{opacity:0;transform:translateY(70px);pointer-events:none}
.kf-cup.kf-off{opacity:0;pointer-events:none;visibility:hidden}
.kf-cup .kf-i{display:block}
.kf-cup .kf-s{position:absolute;left:50%;top:4px;width:4px;height:10px;border-radius:4px;background:rgba(86,96,120,.55);opacity:0;pointer-events:none}
.kf-cup.kf-go .kf-i{animation:kfWob 3.4s ease-in-out}
.kf-cup.kf-go .kf-s{animation:kfSteam 1.7s ease-out 2}
.kf-cup.kf-go .kf-s:nth-child(2){margin-left:-8px;animation-delay:.3s}
.kf-cup.kf-go .kf-s:nth-child(3){margin-left:5px;animation-delay:.6s}
@keyframes kfWob{0%,100%{transform:rotate(0)}10%{transform:rotate(-12deg)}20%{transform:rotate(10deg)}30%{transform:rotate(-8deg)}40%{transform:rotate(6deg)}50%{transform:rotate(-3deg)}60%{transform:rotate(0) scale(1.12)}75%{transform:scale(1)}}
@keyframes kfSteam{0%{opacity:0;transform:translate(-50%,6px) scaleY(.6)}30%{opacity:.9}100%{opacity:0;transform:translate(-50%,-26px) scaleY(1.3)}}
.kf-bub{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:calc(max(10px,env(safe-area-inset-bottom)) + 56px);z-index:1001;
  width:min(290px,calc(100vw - 20px));background:#fff;color:var(--dm-ink,#172036);border:1px solid var(--dm-line,#DADFEA);
  border-radius:16px;box-shadow:0 12px 30px rgba(23,32,54,.22);font:15px/1.4 var(--dm-font,system-ui,sans-serif);
  animation:kfIn .3s ease-out both}
.kf-bub::after{content:"";position:absolute;left:16px;bottom:-7px;width:12px;height:12px;background:#fff;border:solid var(--dm-line,#DADFEA);border-width:0 1px 1px 0;transform:rotate(45deg)}
.kf-bub a{display:block;padding:12px 44px 12px 14px;color:inherit;text-decoration:none;border-radius:16px}
.kf-bub a:hover u,.kf-bub a:focus-visible u{text-decoration-thickness:2px}
.kf-bub a:focus-visible{outline:3px solid var(--dm-marker,#FFE45C);outline-offset:-3px}
.kf-bub b{display:block;font-size:16px;margin-bottom:2px}
.kf-bub u{color:var(--dm-tinte,#2341B5);text-underline-offset:3px;font-weight:700}
.kf-bub small{display:block;margin-top:4px;color:var(--dm-muted,#566078);font-size:13px}
.kf-bub button{position:absolute;top:2px;right:2px;width:44px;height:44px;border:0;background:none;border-radius:50%;font:22px/1 sans-serif;color:var(--dm-muted,#566078);cursor:pointer}
.kf-bub button:hover{color:var(--dm-ink,#172036)}
.kf-bub button:focus-visible{outline:3px solid var(--dm-marker,#FFE45C)}
@keyframes kfIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.kf-cup,.kf-bub{transition:none;animation:none!important}.kf-cup .kf-i,.kf-cup .kf-s{animation:none!important}}
.kf-cup.kf-away:focus-visible{opacity:1;transform:none;pointer-events:auto}
@media print{.kf-cup,.kf-bub{display:none!important}}`;

  /* ---------- state (localStorage, shared by tabs and page loads) ---------- */
  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.d === today()) return s; } catch { /* private mode */ } return { d: today(), s: 0, shown: 0 }; };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } };

  /* ---------- "do not disturb" moments ---------- */
  const busy = () => /^#(simulation\/[^/]+\/run)/.test(location.hash) ||
    !!document.fullscreenElement || !!document.webkitFullscreenElement ||
    !!document.querySelector('.sim-bar, .sim-clock, .lid-clock, .sp-play, .ch-play, .bd-play, .bf-page, #dm-tour, dialog[open], [aria-modal="true"], header.dm-header.menu-open, #help-panel:not([hidden])');

  let cup, bub, hideT, lastAct = Date.now(), lastTick = Date.now(), pending = false;
  const INTERACTIVE = 'a,button,input,select,textarea,label,summary,audio,video,iframe,canvas,[role=button],[role=link],[role=slider],[contenteditable],[tabindex]:not([tabindex="-1"])';

  // true if a control or another floating element lies under the cup
  function covered() {
    // layout box (offset*) ignores the slide-away transform, so a tucked cup is tested where it would sit
    const r = { left: cup.offsetLeft, top: cup.offsetTop, width: cup.offsetWidth, height: cup.offsetHeight }; if (!r.width) return false;
    const pts = [[.5, .5], [.04, .04], [.5, .04], [.96, .04], [.04, .5], [.96, .5], [.04, .96], [.5, .96], [.96, .96]];
    for (const [fx, fy] of pts) {
      const stack = document.elementsFromPoint(r.left + r.width * fx, r.top + r.height * fy);
      const e = stack.find(n => n !== cup && !cup.contains(n) && !(bub && bub.contains(n)));
      if (!e || e === document.documentElement || e === document.body) continue;
      const c = e.closest(INTERACTIVE);
      if (c) {
        // a big link card (tile, course card, <summary> row) may lose a corner – most of it stays tappable;
        // buttons, fields, media and small links are never covered
        const b = c.getBoundingClientRect();
        // chips (jump links, also when wrapped to two lines) count as buttons
        if (!c.matches('a,summary,label,[tabindex]') || c.matches('.kt-chip') || b.width < 88 || b.height < 56 || b.width * b.height < 6 * 44 * 44) return true;
      }
      for (let n = e; n && n !== document.body; n = n.parentElement) {
        const p = getComputedStyle(n).position; if (p === 'fixed' || p === 'sticky') return true;
      }
    }
    return false;
  }

  function update() {
    if (!cup) return;
    const off = busy();
    cup.classList.toggle('kf-off', off);
    if (off) { closeBubble(); return; }
    if (bub) { cup.classList.remove('kf-away'); return; }       // bubble open: keep the cup in place
    // phones (2026-12-21): the cup shows only at the end of the page (free space there), never over the content while reading
    const atEnd = !phone() || innerHeight + scrollY >= document.documentElement.scrollHeight - 140;
    cup.classList.toggle('kf-away', !atEnd || covered());
    if (pending) { const t = pending === 'test'; pending = false; setTimeout(() => celebrate(t), 5000); }
  }
  let upT, thT; const later = (ms = 150) => { clearTimeout(upT); upT = setTimeout(update, ms); };
  const soon = () => { if (!thT) thT = setTimeout(() => { thT = 0; update(); }, 400); };   // throttle for DOM changes (games update constantly)

  /* ---------- the 30-minute moment ---------- */
  function closeBubble() { if (bub) { bub.remove(); bub = null; clearTimeout(hideT); } }
  function celebrate(test) {
    if (!cup || busy()) { pending = test ? 'test' : true; return; }
    pending = false;
    if (!test) { const s = load(); if (s.shown) return; s.shown = 1; save(s); }
    cup.classList.remove('kf-away', 'kf-go');
    if (!still.matches) { void cup.offsetWidth; cup.classList.add('kf-go'); setTimeout(() => cup && cup.classList.remove('kf-go'), 3600); }
    closeBubble();
    const lang = window.DM && DM.hi18n && DM.hi18n.get ? DM.hi18n.get() : 'de';
    const g = GLOSS[lang];
    bub = document.createElement('div');
    bub.className = 'kf-bub'; bub.setAttribute('role', 'status'); bub.setAttribute('data-no-i18n', '');
    bub.innerHTML = `<a href="${URL_PP}" target="_blank" rel="noopener noreferrer"><b>${L1}</b><u>${L2}</u>${g ? `<small lang="${lang}"${lang === 'ar' || lang === 'fa' ? ' dir="rtl"' : ''}>${DM.bidi ? DM.bidi.html(DM.bidi.iso(g, lang)) : g}</small>` : ''}</a><button type="button" aria-label="Schließen" title="Schließen">×</button>`;
    bub.querySelector('button').onclick = () => { closeBubble(); cup.focus({ preventScroll: true }); };
    bub.querySelector('a').addEventListener('click', () => setTimeout(closeBubble, 300));
    const arm = () => { clearTimeout(hideT); hideT = setTimeout(() => { if (bub && !bub.matches(':hover,:focus-within')) closeBubble(); else arm(); }, 12e3); };
    document.body.appendChild(bub); arm();
  }

  /* ---------- active-time counter ---------- */
  const act = () => { lastAct = Date.now(); };
  ['pointerdown', 'keydown', 'touchstart', 'wheel', 'input'].forEach(t => addEventListener(t, act, { passive: true, capture: true }));
  let mm = 0; addEventListener('mousemove', () => { const n = Date.now(); if (n - mm > 5e3) { mm = n; act(); } }, { passive: true });
  const media = () => [...document.querySelectorAll('audio,video')].some(m => !m.paused && !m.ended);
  function tick() {
    const now = Date.now(), dt = Math.min(now - lastTick, TICK * 2); lastTick = now;
    if (document.visibilityState !== 'visible' || (now - lastAct > IDLE && !media())) return;
    const s = load(); s.s = Math.round(s.s + dt / 1000); save(s);
    if (s.s >= GOAL && !s.shown) celebrate();
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') lastTick = Date.now(); else tick(); });

  /* ---------- start ---------- */
  function init() {
    if (document.querySelector('.kf-cup')) return;
    const st = document.createElement('style'); st.id = 'kf-css'; st.textContent = css; document.head.appendChild(st);
    cup = document.createElement('a');
    cup.className = 'kf-cup kf-off'; cup.href = URL_PP; cup.target = '_blank'; cup.rel = 'noopener noreferrer';
    cup.setAttribute('aria-label', LABEL); cup.title = LABEL; cup.setAttribute('data-no-i18n', '');
    cup.innerHTML = '<span class="kf-s"></span><span class="kf-s"></span><span class="kf-s"></span><span class="kf-i" aria-hidden="true">☕</span>';
    cup.addEventListener('click', closeBubble);
    addEventListener('keydown', e => { if (e.key === 'Escape' && bub) closeBubble(); });
    document.body.appendChild(cup);
    setTimeout(update, 1200);                                   // fade in after the page has settled
    // phones: slide away while scrolling down, come back when scrolling up; re-check overlap when scrolling stops
    let y = scrollY;
    addEventListener('scroll', () => {
      const n = scrollY;
      if (Math.abs(n - y) > 6 && phone() && !bub) { if (n > y && n > 200) cup.classList.add('kf-away'); else later(0); }
      y = n; later();
    }, { passive: true });
    addEventListener('resize', () => later(), { passive: true });
    addEventListener('hashchange', () => { closeBubble(); later(700); });
    new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'open'] });
    document.addEventListener('fullscreenchange', () => later(0));
    setInterval(() => { tick(); update(); }, TICK);
    if (/[?&]kaffeetest=1\b/.test(location.search)) setTimeout(() => celebrate(true), 1500);   // TEST HOOK
    else { const s = load(); if (s.s >= GOAL && !s.shown) pending = true; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* Visitor counter for the static pages (answers, word lists, grammar, course diary …). They load only this file and were
   missing in Cloudflare Web Analytics; the app counts itself (analytics.js, DM.analytics). No cookies, same public site
   token as in site-data.js, only on the live domain (privacy text, section Cloudflare). */
(() => {
  'use strict';
  if (window.DM && window.DM.analytics) return;
  if (!/(^|\.)deutsch-mit-dennis\.de$/.test(location.hostname)) return;
  if (document.querySelector('meta[http-equiv="refresh"]')) return;   // moved page: only the target counts
  if (document.querySelector('script[data-cf-beacon]')) return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: '5baa2db512e542b7b389b4a14fd188aa' }));
  document.head.appendChild(s);
})();
