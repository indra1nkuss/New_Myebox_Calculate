function workbook() {
  const M = model(),
    wb = new ExcelJS.Workbook(),
    r = wb.addWorksheet('RINGKASAN', {
      pageSetup: { orientation: 'landscape', paperSize: 9, fitToPage: true, fitToHeight: 0 }
    }),
    d = wb.addWorksheet('DATA');
  const N = D.length,
    last = N + 1,
    fm = (formula, result) => ({ formula, result }),
    hasE = eRow.length > 0;
  const extra = ['PF mutlak', 'kWh interval', 'kWh kumulatif', 'Jam'];
  d.addRow([...H, ...extra]).font = { bold: true };
  const base = H.length,
    cPF = CL(base),
    cE = CL(base + 1),
    cC = CL(base + 2),
    cJ = CL(base + 3),
    iw = H.indexOf('Waktu'),
    jp = +sel[11].value;
  let cum = 0;
  D.forEach((x, k) => {
    const n = k + 2,
      row = x.map((v, q) => (q === iw ? v : num(v, parse.dec) ?? v));
    const pf = jp < 0 ? null : num(x[jp], parse.dec);
    row[base] = pf == null ? null : fm(`ABS(${CL(jp)}${n})`, Math.abs(pf));
    if (hasE) {
      const ix = H.map((h, q) => (/^Active energy/i.test(h) ? q : -1)).filter(q => q >= 0);
      cum += eRow[k];
      row[base + 1] = fm(ix.map(q => `N(${CL(q)}${n})`).join('+'), eRow[k]);
      row[base + 2] = fm(`SUM(${cE}$2:${cE}${n})`, cum);
      const t = ts(x[iw]);
      row[base + 3] = t == null ? null : new Date(t).toISOString().slice(0, 13).replace('T', ' ') + ':00';
    }
    d.addRow(row);
  });
  d.columns.forEach(c => (c.width = 18));
  d.views = [{ state: 'frozen', ySplit: 1, xSplit: 1 }];
  const src = i => {
    if (i == 11) return jp < 0 ? null : cPF;
    const j = +sel[i].value;
    return j < 0 ? null : CL(j);
  };
  const cols = V.map((_, i) => src(i));
  if (hasE) cols.push(cE, cC);
  const paint = (row, bg, fc) =>
    row.eachCell(c => {
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } };
      c.font = { bold: true, color: { argb: fc } };
    });
  const box = row =>
    row.eachCell(c => {
      c.border = { top: { style: 'thin' }, bottom: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' } };
      c.numFmt = '0.00';
      c.alignment = { wrapText: true, vertical: 'middle' };
    });
  r.addRow(['LAPORAN RINGKASAN PENGUKURAN - MYeBOX' + (demo ? ' (DATA CONTOH)' : '')]).font = { bold: true, size: 14 };
  const I = {};
  [
    ['Lokasi', 'lok'],
    ['Objek', 'obj'],
    ['Teknisi', 'tek'],
    ['V nominal L-N', 'vn'],
    ['Kapasitas kVA', 'kva'],
    ['Arus nominal A', 'in']
  ].forEach(([n, i]) => {
    const v = $(i).value;
    I[i] = '$B$' + r.addRow([n, ['vn', 'kva', 'in'].includes(i) ? +v : v]).number;
  });
  r.addRow(['Jumlah data', N]);
  if (hasE) {
    const tot = r.addRow(['Total kWh', fm(`SUM(DATA!${cE}2:${cE}${last})`, energy.kWh)]).number;
    const h = M.h.jam;
    if (h) {
      const du = r.addRow(['Durasi (jam)', h]).number;
      r.addRow(['Rata-rata kWh/jam', fm(`B${tot}/B${du}`, energy.kWh / h)]);
    }
  }
  const ind = H.map((h, q) => (/^Inductive energy/i.test(h) ? CL(q) : null)).filter(Boolean);
  if (ind.length) r.addRow(['Total kVArh', fm(ind.map(c => `SUM(DATA!${c}2:${c}${last})`).join('+'), energy.kVArh)]);
  r.addRow([]);
  const hd = r.addRow(M.head);
  box(hd);
  paint(hd, 'FF1F4E78', 'FFFFFFFF');
  const P = pick();
  P.forEach((p, k) =>
    box(r.addRow(M.rows[k].map((v, i) => (cols[i] && v != null && v !== '-' ? fm(`DATA!${cols[i]}${p + 2}`, v) : fx(v)))))
  );
  const sr = [];
  ['MIN', 'AVERAGE', 'MAX'].forEach((f, k) => {
    const row = r.addRow(
      M.rows[6 + k].map((v, i) => (i && cols[i] && v !== '-' ? fm(`${f}(DATA!${cols[i]}2:${cols[i]}${last})`, v) : v))
    );
    box(row);
    paint(row, 'FFE2EFDA', 'FF000000');
    sr.push(row.number);
  });
  const ref = (i, st) => CL(i) + sr[st];
  r.addRow([]);
  const eh = r.addRow(['Evaluasi', 'Nilai', 'Batas', 'Status', 'Rumus', 'Sumber / standar']);
  box(eh);
  paint(eh, 'FF1F4E78', 'FFFFFFFF');
  const test = {
    'Tegangan terendah (%)': 'B>=-10',
    'Tegangan tertinggi (%)': 'B<=5',
    'Unbalance tegangan (%)': 'B<=2',
    'Unbalance arus (%)': 'B<=10',
    'Pembebanan puncak (%)': 'B<=80',
    'Arus puncak/nominal (%)': 'B<=100',
    'PF rata-rata': 'B>=0.9',
    'Frekuensi terendah (Hz)': 'B>=49.8',
    'Frekuensi tertinggi (Hz)': 'B<=50.2',
    'THD V maksimum (%)': 'B<=8'
  };
  M.ev.forEach(e => {
    const n = r.rowCount + 1,
      has = e.ok != null;
    box(
      r.addRow([
        e.n,
        has ? fm(e.xl(ref, I), e.v) : '-',
        e.lim,
        has ? fm(`IF(${test[e.n].replace('B', 'B' + n)},"SESUAI","PERIKSA")`, e.ok ? 'SESUAI' : 'PERIKSA') : '-',
        e.rumus,
        e.src[1] ? { text: e.src[0], hyperlink: e.src[1] } : e.src[0]
      ])
    );
  });
  r.columns.forEach((c, i) => (c.width = i == 0 ? 28 : i == 4 ? 30 : i == 5 ? 30 : 14));
  if (M.h.list.length) {
    const q = wb.addWorksheet('KWH_PER_JAM');
    q.addRow(['Jam mulai', 'kWh', 'Menit data']).font = { bold: true };
    M.h.list.forEach(([k, v, m], i) =>
      q.addRow([k, fm(`SUMIF(DATA!$${cJ}$2:$${cJ}$${last},A${i + 2},DATA!$${cE}$2:$${cE}$${last})`, v), m])
    );
    const n = M.h.list.length + 1;
    q.addRow(['TOTAL', fm(`SUM(B2:B${n})`, energy.kWh)]).font = { bold: true };
    q.columns.forEach(c => (c.width = 20));
  }
  return wb;
}
