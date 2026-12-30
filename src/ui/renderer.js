function render() {
  const M = model();
  const ev = $('ev');
  ev.textContent = '';
  M.ev.forEach(e => {
    const d = el('div', e.n, 'k ' + (e.ok == null ? '' : e.ok ? 's' : 'w'));
    d.append(
      el('b', e.v),
      el('span', (e.ok == null ? 'Tidak ada data' : e.ok ? 'SESUAI' : 'PERIKSA') + ' · ' + e.lim),
      el('p', 'Rumus: ' + e.rumus)
    );
    const src = el(e.src[1] ? 'a' : 'small', 'Sumber: ' + e.src[0]);
    if (e.src[1]) {
      src.href = e.src[1];
      src.target = '_blank';
      src.rel = 'noopener';
      src.style.color = 'var(--ac)';
    }
    d.append(src);
    ev.append(d);
  });
  [...M.info, ...(energy.kVArh != null ? [['Total kVArh', energy.kVArh]] : [])].forEach(([n, v]) => {
    const d = el('div', n, 'k');
    d.append(el('b', v.toLocaleString('id-ID', { maximumFractionDigits: 2 })));
    ev.append(d);
  });
  const t = $('tb');
  t.textContent = '';
  [M.head, ...M.rows].forEach((r, i) => {
    const tr = el('tr');
    r.forEach(x => tr.append(el(i ? 'td' : 'th', fx(x))));
    t.append(tr);
  });
  draw(M.C);
}
