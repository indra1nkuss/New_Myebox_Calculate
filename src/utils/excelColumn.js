const CL = n => {
  let t = '';
  for (n++; n > 0; n = Math.floor((n - 1) / 26)) {
    t = String.fromCharCode(65 + ((n - 1) % 26)) + t;
  }
  return t;
};
