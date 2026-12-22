/* DTZ points calculator on /antworten/dtz-punkte-b1-bestehen/. The limits sit in the data- attributes of the
   inputs (written by tools/make-answer-pages.py from pruefung-fakten.js). Nothing is stored or sent. */
(() => {
  const form = document.getElementById('punkterechner');
  if (!form) return;
  const out = document.getElementById('pr-out');
  const inputs = [...form.querySelectorAll('input')];
  const add = (tag, text, cls) => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (cls) el.className = cls;
    out.appendChild(el);
    return el;
  };
  const show = n => String(n).replace('.', ',');

  function update() {
    out.textContent = '';
    const parts = [];
    let missing = 0;
    for (const el of inputs) {
      const raw = el.value.trim().replace(',', '.');
      const n = Number(raw);
      // whole or half points only, inside the range of the part
      const bad = raw !== '' && !(/^\d+(\.[05]?)?$/.test(raw) && n <= +el.dataset.max);
      el.setAttribute('aria-invalid', bad);
      if (bad) add('p', `${el.dataset.label}: Bitte eine Zahl von 0 bis ${el.dataset.max} eingeben (halbe Punkte mit Komma).`);
      if (bad || raw === '') { missing++; continue; }
      const level = n >= +el.dataset.b1 ? 'B1' : n >= +el.dataset.a2 ? 'A2' : 'unter A2';
      parts.push({ name: el.name, label: el.dataset.label, n, level, a2: el.dataset.a2, b1: el.dataset.b1 });
    }
    if (missing) return;

    const p = Object.fromEntries(parts.map(x => [x.name, x]));
    const why = [];
    if (p.sp.level !== 'B1') why.push(`Im Sprechen brauchst du B1 (ab ${p.sp.b1} Punkten).`);
    if (p.hl.level !== 'B1' && p.sc.level !== 'B1') why.push(`Du brauchst B1 in Hören/Lesen (ab ${p.hl.b1}) oder im Schreiben (ab ${p.sc.b1}).`);
    for (const x of [p.hl, p.sc]) {
      if (x.level === 'unter A2') why.push(`${x.label}: Hier brauchst du mindestens A2 (ab ${x.a2} Punkten).`);
    }

    add('p', why.length ? 'Gesamtergebnis: B1 reicht noch nicht.' : 'Gesamtergebnis: Das reicht für B1.', 'big');
    const list = add('ul', '');
    for (const x of parts) {
      const li = document.createElement('li');
      li.textContent = `${x.label}: ${show(x.n)} Punkte = ${x.level}`;
      list.appendChild(li);
    }
    if (why.length) why.forEach(t => add('p', t));
    else add('p', 'Sprechen ist B1, ein schriftlicher Teil ist B1 und der andere mindestens A2.');
  }

  form.hidden = false;
  form.addEventListener('input', update);
  form.addEventListener('submit', e => e.preventDefault());
  update();
})();
