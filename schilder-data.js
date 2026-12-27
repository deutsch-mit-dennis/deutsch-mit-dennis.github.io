/* Sign round (#lesen/schilder): ten everyday signs, each with two self-drawn pictures (own SVG, no third-party material).
   sign: text on the sign, look: colour of the plate, mean: right meaning, no: meaning of the wrong picture,
   also: related word, tr: translation of `mean` in the order of langs. Used by schilder.js and tools/make-learn-pages.py. */
(function () {
  const DM = (window.DM = window.DM || {});
  const R = "#C2362B", G = "#1D7A45", B = "#2341B5", K = "#172036", W = "#fff";
  const svg = (s) => `<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
  const man = (x, y = 0) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="27" r="7" fill="${K}"/><path d="M0 36v22M0 58l-8 20M0 58l8 20M0 42l-10 11M0 42l12 8"/></g>`;
  const arrow = (x1, x2, y, c = B) => { const d = x2 > x1 ? -9 : 9; return `<path stroke="${c}" stroke-width="6" d="M${x1} ${y}H${x2}M${x2 + d} ${y - 9}L${x2} ${y}l${d} 9"/>`; };
  const ban = (x = 60, y = 45, r = 37) => `<circle cx="${x}" cy="${y}" r="${r}" stroke="${R}" stroke-width="7"/><path stroke="${R}" stroke-width="7" d="M${x - r * 0.7} ${y - r * 0.7}L${x + r * 0.7} ${y + r * 0.7}"/>`;
  const ok = (x = 100, y = 18) => `<circle cx="${x}" cy="${y}" r="13" fill="${G}" stroke="none"/><path stroke="${W}" stroke-width="4" d="M${x - 6} ${y}l4 5 8-9"/>`;
  const no = (x = 100, y = 18) => `<circle cx="${x}" cy="${y}" r="13" fill="${R}" stroke="none"/><path stroke="${W}" stroke-width="4" d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10"/>`;
  const house = `<path fill="#E8ECFB" d="M66 80V34l22-18 22 18v46z"/><path fill="${W}" d="M78 80V46h20v34z"/>`;
  const shop = (inner) => `<path fill="${W}" d="M20 34v46h80V34"/><path fill="#F4B740" d="M16 34l8-20h72l8 20z"/>${inner}`;
  const machine = (inner) => `<rect x="34" y="8" width="46" height="74" rx="5" fill="#E8ECFB"/><rect x="42" y="16" width="30" height="20" rx="2" fill="${W}"/><path d="M44 62h26"/>${inner}`;
  const cig = `<rect x="24" y="46" width="52" height="10" fill="${W}"/><path fill="#F4B740" d="M76 46h16v10H76z"/><path stroke="#6b7488" d="M28 38c-6-6 6-9 0-16M40 38c-6-6 6-9 0-16"/>`;
  const tap = `<path fill="#D6DBE6" d="M26 20h38c10 0 14 6 14 16H66c0-4-2-6-6-6H26z"/><path d="M44 20v-9M35 11h18"/><path stroke="#3B82C4" d="M72 42v8"/><path fill="${W}" d="M58 54h28l-4 28H62z"/><path fill="#BFE0F7" stroke="none" d="M61.5 66h21l-2 14H63.5z"/>`;
  const hand = `<path fill="#F2D3B3" d="M46 80c-6-8-14-18-18-25-2-5 4-8 8-4l8 8V24c0-7 9-7 9 0v18-24c0-7 9-7 9 0v24-20c0-7 9-7 9 0v22-13c0-7 9-7 9 0v29c0 9-4 14-7 20z"/>`;
  const notes = (x, y) => `<rect x="${x}" y="${y}" width="42" height="22" rx="2" fill="#CDE9D6"/><circle cx="${x + 21}" cy="${y + 11}" r="6"/><circle cx="${x + 10}" cy="${y + 33}" r="7" fill="#F4B740"/><circle cx="${x + 28}" cy="${y + 33}" r="7" fill="#F4B740"/>`;
  const card = (x, y) => `<rect x="${x}" y="${y}" width="42" height="28" rx="4" fill="#C9D3F7"/><path stroke-width="6" d="M${x + 2} ${y + 9}h38"/><path d="M${x + 7} ${y + 20}h12"/>`;
  const leaf = (dx) => `<path d="M100 8v74"/><path fill="#F0D9B5" d="M100 10L${100 + dx} 18v64L100 78z"/>`;

  DM.signs = {
    langs: ["en", "uk", "ru", "ar", "fa", "tr", "es", "it"],
    items: [
      { id: "eingang", sign: "Eingang", look: "info", mean: "Hier gehst du hinein.", no: "Hier gehst du hinaus.", also: "Gegenteil: Ausgang",
        tr: ["You go in here.", "Тут заходять.", "Здесь входят.", "من هنا تدخل.", "از اینجا وارد می‌شوی.", "Buradan içeri girersin.", "Por aquí se entra.", "Da qui si entra."],
        yes: svg(house + man(18) + arrow(36, 84, 62)), wrong: svg(house + man(18) + arrow(84, 36, 62)) },
      { id: "ziehen", sign: "Ziehen", look: "info", mean: "Zieh die Tür zu dir.", no: "Drück die Tür von dir weg.", also: "Gegenteil: Drücken",
        tr: ["Pull the door towards you.", "Потягни двері до себе.", "Потяни дверь к себе.", "اسحب الباب نحوك.", "در را به طرف خودت بکش.", "Kapıyı kendine doğru çek.", "Tira de la puerta hacia ti.", "Tira la porta verso di te."],
        yes: svg(leaf(-22) + man(22) + arrow(68, 40, 44)), wrong: svg(`<g transform="translate(-22 0)">${leaf(22)}</g>` + man(22) + arrow(40, 68, 44)) },
      { id: "geschlossen", sign: "Geschlossen", look: "note", mean: "Der Laden ist zu.", no: "Der Laden ist offen.", also: "Gegenteil: Geöffnet",
        tr: ["The shop is closed.", "Магазин зачинено.", "Магазин закрыт.", "المتجر مغلق.", "مغازه بسته است.", "Dükkân kapalı.", "La tienda está cerrada.", "Il negozio è chiuso."],
        yes: svg(shop(`<path d="M34 44h52M34 54h12M74 54h12M34 64h12M74 64h12M34 74h52"/><rect x="50" y="56" width="20" height="16" rx="2" fill="${R}"/><path d="M54 56v-5c0-7 12-7 12 0v5"/>`)), wrong: svg(shop(`<path fill="#FFF3C4" d="M48 80V44h24v36z"/><path fill="#F0D9B5" d="M48 44l-14 7v29h14z"/>`) + ok(100, 58)) },
      { id: "ausser-betrieb", sign: "Außer Betrieb", look: "note", mean: "Der Automat funktioniert nicht.", no: "Der Automat funktioniert.", also: "Auch: Defekt",
        tr: ["The machine is not working.", "Автомат не працює.", "Автомат не работает.", "الجهاز لا يعمل.", "دستگاه کار نمی‌کند.", "Otomat çalışmıyor.", "La máquina no funciona.", "Il distributore non funziona."],
        yes: svg(machine(`<path stroke="${R}" d="M54 16l5 7-6 4 5 9"/>`) + no()), wrong: svg(machine(`<path stroke="${G}" d="M48 26h18"/><path fill="#F4B740" d="M48 62h18v14H48z"/>`) + ok()) },
      { id: "nur-barzahlung", sign: "Nur Barzahlung", look: "note", mean: "Du bezahlst mit Scheinen und Münzen. Die Karte geht nicht.", no: "Du bezahlst nur mit der Karte.", also: "Auch: Keine Kartenzahlung",
        tr: ["You pay with notes and coins. Cards are not accepted.", "Платиш купюрами й монетами. Картка не підходить.", "Платишь купюрами и монетами. Карта не подходит.", "تدفع بالأوراق النقدية والعملات المعدنية. البطاقة غير مقبولة.", "با اسکناس و سکه پرداخت می‌کنی. کارت قبول نمی‌شود.", "Kâğıt ve madeni parayla ödersin. Kart geçmez.", "Pagas con billetes y monedas. No se acepta tarjeta.", "Paghi con banconote e monete. La carta non è accettata."],
        yes: svg(notes(10, 34) + ok(31, 16) + card(68, 36) + no(89, 16)), wrong: svg(notes(10, 34) + no(31, 16) + card(68, 36) + ok(89, 16)) },
      { id: "rauchen-verboten", sign: "Rauchen verboten", look: "ban", mean: "Hier darfst du nicht rauchen.", no: "Hier darfst du rauchen.", also: "Auch: Bitte nicht rauchen",
        tr: ["You must not smoke here.", "Тут не можна курити.", "Здесь нельзя курить.", "التدخين ممنوع هنا.", "اینجا اجازه نداری سیگار بکشی.", "Burada sigara içemezsin.", "Aquí no puedes fumar.", "Qui non puoi fumare."],
        yes: svg(cig + ban()), wrong: svg(cig + ok()) },
      { id: "kein-trinkwasser", sign: "Kein Trinkwasser", look: "ban", mean: "Trink dieses Wasser nicht.", no: "Dieses Wasser kannst du trinken.", also: "Gegenteil: Trinkwasser",
        tr: ["Do not drink this water.", "Не пий цю воду.", "Не пей эту воду.", "لا تشرب هذا الماء.", "این آب را ننوش.", "Bu suyu içme.", "No bebas esta agua.", "Non bere quest’acqua."],
        yes: svg(tap + ban()), wrong: svg(tap + ok()) },
      { id: "bitte-klingeln", sign: "Bitte klingeln", look: "info", mean: "Drück auf die Klingel.", no: "Ruf mit dem Handy an.", also: "Auch: Bitte läuten",
        tr: ["Press the doorbell.", "Натисни на дзвінок.", "Нажми на звонок.", "اضغط على الجرس.", "زنگ را فشار بده.", "Zile bas.", "Pulsa el timbre.", "Premi il campanello."],
        yes: svg(`<rect x="22" y="14" width="34" height="62" rx="6" fill="#E8ECFB"/><circle cx="39" cy="45" r="9" fill="#F4B740"/><path fill="#F2D3B3" d="M52 40h28c14 0 26 4 34 10v20H84c-10 0-14-6-14-12v-8H52c-7 0-7-10 0-10z"/><path stroke="${B}" d="M12 30c-5 9-5 21 0 30"/>`), wrong: svg(`<rect x="38" y="6" width="42" height="78" rx="7" fill="#E8ECFB"/><path d="M54 76h10"/><path fill="${G}" stroke="none" d="M50 28c0 18 8 27 24 28l2-9-8-4-4 3c-4-2-6-5-7-9l4-3-3-8z"/><path stroke="${B}" d="M90 26c6 6 6 14 0 20M99 19c10 10 10 24 0 34"/>`) },
      { id: "nicht-beruehren", sign: "Bitte nicht berühren", look: "ban", mean: "Fass das nicht an.", no: "Das darfst du anfassen.", also: "Auch: Nicht anfassen",
        tr: ["Do not touch this.", "Не торкайся цього.", "Не трогай это.", "لا تلمس هذا.", "به این دست نزن.", "Buna dokunma.", "No toques esto.", "Non toccare."],
        yes: svg(hand + ban()), wrong: svg(hand + ok()) },
      { id: "notausgang", sign: "Notausgang", look: "exit", mean: "Bei Gefahr, zum Beispiel bei Feuer, gehst du hier hinaus.", no: "Hier ist der Aufzug.", also: "Auch: Fluchtweg",
        tr: ["In danger, for example a fire, you get out here.", "У разі небезпеки, наприклад пожежі, виходь тут.", "При опасности, например при пожаре, выходи здесь.", "عند الخطر، مثل الحريق، تخرج من هنا.", "هنگام خطر، مثلاً آتش‌سوزی، از اینجا خارج می‌شوی.", "Tehlikede, örneğin yangında, buradan dışarı çıkarsın.", "En caso de peligro, por ejemplo un incendio, sales por aquí.", "In caso di pericolo, per esempio un incendio, esci da qui."],
        yes: svg(`<path fill="#F4B740" stroke="${R}" d="M16 80c-9-9-5-20 2-28 1 6 3 8 6 9 0-8 2-14 7-19 0 12 11 18 7 30-1 4-4 7-7 8z"/><circle cx="66" cy="22" r="7" fill="${K}"/><path d="M62 32l-8 22 12 9-2 17M54 54l-10 14M61 36l14 9M60 36l-13 4"/><path fill="#CDE9D6" d="M88 82V14h22v68z"/>${arrow(74, 100, 56, G)}`), wrong: svg(`<rect x="28" y="8" width="64" height="74" rx="3" fill="#E8ECFB"/><path d="M60 8v74"/><path fill="${B}" stroke="none" d="M44 34l9 14H35zM76 56l9-14H67z"/>`) },
    ],
  };
})();
