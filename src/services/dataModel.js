function model() {
  const C = V.map((_, i) => col(i)),
    S = C.map((a, i) => (i ? stat(a) : null));
  const rows = pick().map(r => C.map(a => a[r] ?? '-'));
  [
    ['Minimum', 'lo'],
    ['Rata-rata', 'av'],
    ['Maksimum', 'hi']
  ].forEach(([n, k]) => rows.push(S.map((s, i) => (i ? (s ? s[k] : '-') : n))));
  const head = V.map(v => v[0]);
  if (eRow.length) {
    head.push('kWh per interval', 'kWh kumulatif');
    let c = 0;
    const cum = eRow.map(x => (c += x)),
      st = stat(eRow);
    pick().forEach((r, k) => rows[k].push(eRow[r], cum[r]));
    ['lo', 'av', 'hi'].forEach((k, i) => rows[6 + i].push(st[k], stat(cum)[k]));
  }
  const h = hourly(),
    info = [];
  if (eRow.length) {
    info.push(['Total kWh', energy.kWh]);
    if (h.jam) info.push(['Durasi (jam)', h.jam], ['Rata-rata kWh/jam', energy.kWh / h.jam]);
  }
  return { C, S, rows, head, h, info, ev: evals(S) };
}
