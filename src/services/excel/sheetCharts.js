function sheetCharts(wb) {
  const q = wb.addWorksheet('GRAFIK', {
    views: [{ showGridLines: false }],
    pageSetup: { paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0 }
  });
  q.getCell('A1').value = 'GRAFIK PENGUKURAN';
  q.getCell('A1').font = { bold: true, size: 16, color: { argb: 'FF1F3A68' } };
  const prevColor = Chart.defaults.color,
    prevBorder = Chart.defaults.borderColor;
  Chart.defaults.color = '#334155';
  Chart.defaults.borderColor = 'rgba(15, 23, 42, 0.12)';
  const white = {
    id: 'bg',
    beforeDraw: c => {
      const x = c.ctx;
      x.save();
      x.fillStyle = '#fff';
      x.fillRect(0, 0, c.width, c.height);
      x.restore();
    }
  };
  cfgs(V.map((_, i) => col(i))).forEach(([n, cfg], k) => {
    const cv = document.createElement('canvas');
    cv.width = 900;
    cv.height = 380;
    Object.assign(cfg.options, { responsive: false, animation: false, devicePixelRatio: 1.5 });
    cfg.options.plugins.title = { display: true, text: n, font: { size: 16 } };
    cfg.plugins = [white];
    const c = new Chart(cv, cfg);
    q.addImage(wb.addImage({ base64: c.toBase64Image(), extension: 'png' }), {
      tl: { col: 0, row: 2 + k * 21 },
      ext: { width: 900, height: 380 }
    });
    c.destroy();
  });
  Chart.defaults.color = prevColor;
  Chart.defaults.borderColor = prevBorder;
}
