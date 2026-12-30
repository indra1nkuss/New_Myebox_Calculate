const col = i => {
  const j = +sel[i].value;
  return j < 0
    ? []
    : D.map(r => {
        if (!i) return r[j] ?? '';
        const x = num(r[j], parse.dec);
        return i == 11 && x != null ? Math.abs(x) : x;
      });
};

function stat(a) {
  let n = 0,
    s = 0,
    lo = Infinity,
    hi = -Infinity;
  for (const x of a) {
    if (x != null) {
      n++;
      s += x;
      lo = Math.min(lo, x);
      hi = Math.max(hi, x);
    }
  }
  return n ? { lo, hi, av: s / n } : null;
}

const pick = () => (D.length ? [0, 1, 2, 3, 4, 5].map(k => Math.round((k * (D.length - 1)) / 5)) : []);
