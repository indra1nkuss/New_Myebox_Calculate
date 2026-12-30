function zoom() {
  let a = +$('r0').value,
    b = +$('r1').value;
  if (a > b) [a, b] = [b, a];
  const n = D.length - 1,
    i = Math.round((a * n) / 100),
    j = Math.max(i + 1, Math.round((b * n) / 100));
  charts.forEach(c => {
    if (c.config.type === 'bar') return;
    c.options.scales.x.min = i;
    c.options.scales.x.max = Math.min(j, n);
    c.update('none');
  });
  $('rl').textContent = `Rentang: data ${i + 1} sampai ${Math.min(j, n) + 1} dari ${D.length} (grafik kWh per jam tetap penuh).`;
}

function draw(C) {
  charts.forEach(c => c.destroy());
  charts = [];
  const box = $('charts');
  box.textContent = '';
  if (!window.Chart) {
    box.textContent = 'Grafik tidak dapat dimuat.';
    return;
  }
  Chart.defaults.color = '#cbd5e1';
  Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.16)';
  cfgs(C).forEach(([n, cfg]) => {
    const s = el('div', null, 'c'),
      w = el('div', null, 'ch'),
      cv = el('canvas');
    w.append(cv);
    s.append(el('h2', n), w);
    box.append(s);
    charts.push(new Chart(cv, cfg));
  });
  zoom();
}
