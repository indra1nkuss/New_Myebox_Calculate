function build() {
  const m = $('map');
  m.textContent = '';
  sel = V.map(([n, re], i) => {
    const l = el('label', n),
      s = el('select');
    s.add(new Option('-', -1));
    H.forEach((h, j) => s.add(new Option(h, j)));
    let j = H.indexOf(n);
    if (j < 0) j = H.findIndex(h => re.test(h.toLowerCase().replace(/[^a-z0-9]/g, '')));
    s.value = j;
    s.onchange = render;
    l.append(s);
    m.append(l);
    return s;
  });
  render();
}
