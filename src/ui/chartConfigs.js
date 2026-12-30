function cfgs(C) {
  const lab = D.map((_, i) => lb(C[0][i] ?? String(i + 1)));
  const set = (label, data, c, o) => ({
    label,
    data,
    borderColor: c,
    backgroundColor: c + '22',
    borderWidth: 2,
    pointRadius: 0,
    pointHoverRadius: 5,
    tension: 0.3,
    fill: false,
    ...o
  });
  const mk = (n, datasets, labels = lab, y1, type = 'line') => [
    n,
    {
      type,
      data: { labels, datasets },
      options: {
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { labels: { usePointStyle: true } } },
        scales: {
          x: { ticks: { maxTicksLimit: 8, maxRotation: 0 }, grid: { display: false } },
          ...(y1
            ? {
                y: { title: { display: true, text: 'kW' } },
                y1: { position: 'right', grid: { display: false }, title: { display: true, text: y1 } }
              }
            : {})
        }
      }
    }
  ];
  const g = (n, ix, o) => mk(n, ix.map((i, k) => set(V[i][0], C[i], COL[k], o)));
  const out = [
    g('Tegangan (V)', [1, 2, 3]),
    g('Arus (A)', [4, 5, 6]),
    g('Daya kW / kVAr / kVA', [8, 9, 10]),
    g('Faktor daya', [11], { fill: true }),
    g('THD (%)', [13, 14]),
    g('Frekuensi (Hz)', [12])
  ];
  if (eRow.length) {
    let c = 0;
    const cum = eRow.map(x => (c += x)),
      h = hourly().list;
    out.push(
      mk(
        'kWh per jam',
        [set('kWh', h.map(x => x[1]), '#7c3aed', { backgroundColor: '#8b5cf6', borderRadius: 6 })],
        h.map(x => x[0].slice(8, 10) + '/' + x[0].slice(5, 7) + ' ' + x[0].slice(11)),
        null,
        'bar'
      )
    );
    out.push(
      mk(
        'kW dan kWh kumulatif',
        [set('kW', C[8], '#2563eb', { fill: true, yAxisID: 'y' }), set('kWh kumulatif', cum, '#16a34a', { yAxisID: 'y1', borderWidth: 3 })],
        lab,
        'kWh'
      )
    );
  }
  return out;
}
