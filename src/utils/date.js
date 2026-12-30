function ts(w) {
  const m = /(\d+)\/(\d+)\/(\d+),? (\d+):(\d+)(?::\d+)? ?(AM|PM)?/i.exec(w || '');
  if (!m) return null;
  let h = +m[4];
  if (m[6]) h = (h % 12) + (/pm/i.test(m[6]) ? 12 : 0);
  return Date.UTC(m[3] < 100 ? 2000 + +m[3] : +m[3], m[1] - 1, +m[2], h, +m[5]);
}

const lb = w => {
  const t = ts(w);
  if (t == null) return w;
  const x = new Date(t).toISOString();
  return x.slice(8, 10) + '/' + x.slice(5, 7) + ' ' + x.slice(11, 16);
};
