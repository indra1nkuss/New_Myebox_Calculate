function num(s, dec) {
  s = String(s ?? '').replace(/\s/g, '');
  if (dec && s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else s = s.replace(/,/g, '');
  return s === '' || isNaN(+s) ? null : +s;
}

const fx = x => (typeof x == 'number' ? +x.toFixed(2) : x ?? '-');
