function parse(t) {
  const L = t.replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim());
  const h = Math.max(0, L.findIndex(l => /^"?date\/time/i.test(l)));
  const d = [';', '\t', ','].find(c => L[h].includes(c)) || ',';
  const R = L.slice(h).map(l =>
    (d === ',' ? l.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/) : l.split(d)).map(x =>
      x.replace(/^"|"$/g, '').trim()
    )
  );
  H = R.shift().map(x => {
    x = x.replace(/^.*_STD\./i, '');
    const m = REN.find(r => r[0].test(x));
    return m ? x.match(m[0])[0].replace(m[0], m[1]) : x;
  });
  D = R;
  parse.dec = d !== ',';
  for (const [re, name] of [
    [/^V THD/i, 'THD V (%)'],
    [/^A THD/i, 'THD I (%)']
  ]) {
    const ix = H.map((x, j) => (re.test(x) ? j : -1)).filter(j => j >= 0);
    if (ix.length) {
      H.push(name);
      D.forEach(r => {
        const a = ix.map(j => num(r[j], parse.dec)).filter(x => x != null);
        r.push(a.length ? String(Math.max(...a)) : '');
      });
    }
  }
  energy = {};
  eRow = [];
  const ei = H.map((x, j) => (/^Active energy/i.test(x) ? j : -1)).filter(j => j >= 0);
  if (ei.length) eRow = D.map(r => ei.reduce((q, j) => q + (num(r[j], parse.dec) || 0), 0));
  for (const [re, name] of [
    [/^Active energy/i, 'kWh'],
    [/^Inductive energy/i, 'kVArh']
  ]) {
    const ix = H.map((x, j) => (re.test(x) ? j : -1)).filter(j => j >= 0);
    if (ix.length)
      energy[name] = D.reduce(
        (s, r) => s + ix.reduce((q, j) => q + (num(r[j], parse.dec) || 0), 0),
        0
      );
  }
}
