function hourly() {
  const iw = H.indexOf('Waktu'),
    g = new Map();
  if (!eRow.length || iw < 0) return { list: [], jam: 0 };
  const t = D.map(r => ts(r[iw]));
  const d = t
    .slice(1)
    .map((x, i) => x - t[i])
    .filter(x => x > 0)
    .sort((a, b) => a - b);
  const step = (d[d.length >> 1] || 0) / 36e5;
  t.forEach((x, i) => {
    if (x == null) return;
    const k = new Date(x).toISOString().slice(0, 13).replace('T', ' ') + ':00',
      o = g.get(k) || [0, 0];
    o[0] += eRow[i];
    o[1]++;
    g.set(k, o);
  });
  return {
    list: [...g].map(([k, [v, n]]) => [k, v, Math.round(n * step * 60)]),
    jam: D.length * step
  };
}
