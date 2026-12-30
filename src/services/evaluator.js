function evals(S) {
  const vn = +$('vn').value,
    kv = +$('kva').value,
    inn = +$('in').value,
    o = [];
  const all = (...i) => i.every(k => S[k]);
  const unb = a => {
    const m = (a[0] + a[1] + a[2]) / 3;
    return (Math.max(...a.map(x => Math.abs(x - m))) / m) * 100;
  };
  const add = (n, ok, val, t, lim, rumus, src, xl) => {
    ok = ok && isFinite(val);
    o.push({ n, v: ok ? +val.toFixed(2) : '-', ok: ok ? t(val) : null, lim, rumus, src, xl });
  };
  const v = all(1, 2, 3),
    c = all(4, 5, 6),
    j = (f, ix, st) => ix.map(i => f(i, st)).join(',');
  const U = ix => f => {
    const a = j(f, ix, 1),
      m = `AVERAGE(${a})`;
    return `MAX(${ix.map(i => `ABS(${f(i, 1)}-${m})`).join(',')})/${m}*100`;
  };
  const spln = ['SPLN 1:1995 (tegangan standar PLN)', ''];
  add(
    'Tegangan terendah (%)',
    v,
    v && (Math.min(S[1].lo, S[2].lo, S[3].lo) / vn - 1) * 100,
    x => x >= -10,
    '≥ -10%',
    '(V min ÷ V nominal − 1) × 100',
    spln,
    (f, I) => `(MIN(${j(f, [1, 2, 3], 0)})/${I.vn}-1)*100`
  );
  add(
    'Tegangan tertinggi (%)',
    v,
    v && (Math.max(S[1].hi, S[2].hi, S[3].hi) / vn - 1) * 100,
    x => x <= 5,
    '≤ +5%',
    '(V maks ÷ V nominal − 1) × 100',
    spln,
    (f, I) => `(MAX(${j(f, [1, 2, 3], 2)})/${I.vn}-1)*100`
  );
  add(
    'Unbalance tegangan (%)',
    v,
    v && unb([S[1].av, S[2].av, S[3].av]),
    x => x <= 2,
    '≤ 2% (motor ≤ 1%)',
    'Simpangan maks dari rata-rata 3 fasa ÷ rata-rata × 100',
    ['IEC 61000-2-2 (2%); motor: NEMA MG 1 (1%)', ''],
    U([1, 2, 3])
  );
  add(
    'Unbalance arus (%)',
    c,
    c && unb([S[4].av, S[5].av, S[6].av]),
    x => x <= 10,
    '≤ 10%',
    'Simpangan maks arus dari rata-rata ÷ rata-rata × 100',
    ['Acuan praktis, bukan standar resmi', ''],
    U([4, 5, 6])
  );
  add(
    'Pembebanan puncak (%)',
    S[10],
    S[10] && (S[10].hi / kv) * 100,
    x => x <= 80,
    '≤ 80%',
    'S maks (kVA) ÷ kapasitas trafo × 100',
    ['Acuan praktis, bukan standar resmi', ''],
    (f, I) => `${f(10, 2)}/${I.kva}*100`
  );
  add(
    'Arus puncak/nominal (%)',
    c,
    c && (Math.max(S[4].hi, S[5].hi, S[6].hi) / inn) * 100,
    x => x <= 100,
    '≤ 100%',
    'I fasa maks ÷ I nominal × 100',
    ['Nameplate peralatan', ''],
    (f, I) => `MAX(${j(f, [4, 5, 6], 2)})/${I.in}*100`
  );
  add('PF rata-rata', S[11], S[11] && S[11].av, x => x >= 0.9, '≥ 0,90', 'Rata-rata nilai mutlak PF', PM, f =>
    f(11, 1)
  );
  add('Frekuensi terendah (Hz)', S[12], S[12] && S[12].lo, x => x >= 49.8, '≥ 49,8', 'Nilai minimum frekuensi', PM, f =>
    f(12, 0)
  );
  add('Frekuensi tertinggi (Hz)', S[12], S[12] && S[12].hi, x => x <= 50.2, '≤ 50,2', 'Nilai maksimum frekuensi', PM, f =>
    f(12, 2)
  );
  add(
    'THD V maksimum (%)',
    S[13],
    S[13] && S[13].hi,
    x => x <= 8,
    '≤ 8% (sistem ≤1 kV)',
    'THD V tertinggi dari 3 fasa',
    ['IEEE 519-2022', 'https://standards.ieee.org/ieee/519/10677/'],
    f => f(13, 2)
  );
  return o;
}
