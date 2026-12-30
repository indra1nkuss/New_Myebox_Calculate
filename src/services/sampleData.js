function sample() {
  H = V.map(v => v[0]);
  D = [];
  for (let i = 0; i < 48; i++) {
    const b = Math.sin(i / 8) * 25 + 110;
    D.push(
      [
        `${String(i >> 1).padStart(2, '0')}:${i % 2 ? '30' : '00'}`,
        229 + (i % 3),
        230 - (i % 2),
        228 + (i % 4),
        b,
        b - 3,
        b + 4,
        8 + (i % 5),
        b * 0.62,
        b * 0.27,
        b * 0.69,
        0.9 + (i % 3) / 100,
        50,
        2 + (i % 4) / 10,
        8 + (i % 3)
      ].map(x => (typeof x == 'number' ? String(+x.toFixed(2)) : x))
    );
  }
  parse.dec = false;
  energy = {};
  eRow = [];
}
