function polish(wb) {
  const r = wb.getWorksheet('RINGKASAN'),
    n = r.columnCount,
    navy = 'FF1F3A68';
  r.views = [{ showGridLines: false }];
  r.mergeCells(1, 1, 1, n);
  const t = r.getCell('A1');
  t.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: navy } };
  t.font = { bold: true, size: 18, color: { argb: 'FFFFFFFF' } };
  t.alignment = { horizontal: 'center', vertical: 'middle' };
  r.getRow(1).height = 36;
  let head = false;
  r.eachRow((row, i) => {
    if (i === 1) return;
    const a = row.getCell(1);
    if (a.value === 'Waktu' || a.value === 'Evaluasi') {
      head = true;
      row.height = 32;
      row.eachCell(c => (c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }));
      return;
    }
    if (!head && a.value) {
      a.font = { bold: true, color: { argb: navy } };
      [a, row.getCell(2)].forEach(c => {
        c.border = { bottom: { style: 'thin', color: { argb: 'FFB7C6DD' } } };
        c.alignment = { horizontal: 'left' };
      });
      row.getCell(2).numFmt = '#,##0.##';
    }
    if (head && i % 2 === 0)
      row.eachCell(c => {
        if (!c.fill || !c.fill.fgColor) c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF3F6FC' } };
      });
  });
  r.addConditionalFormatting({
    ref: `D1:D${r.rowCount}`,
    rules: [
      ['SESUAI', 'FFD1FADF'],
      ['PERIKSA', 'FFFEE2E2']
    ].map(([text, c], k) => ({
      type: 'containsText',
      operator: 'containsText',
      text,
      priority: k + 1,
      style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: c } }, font: { bold: true } }
    }))
  });
  r.pageSetup = {
    orientation: 'landscape',
    paperSize: 9,
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    margins: { left: 0.3, right: 0.3, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 }
  };
  r.headerFooter = { oddFooter: '&LAnalisa Daya MYeBOX&RHalaman &P / &N' };
  wb.eachSheet(w => {
    if (w.name === 'DATA' || w.name === 'KWH_PER_JAM') {
      const h = w.getRow(1);
      h.height = 30;
      h.eachCell(c => {
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: navy } };
        c.font = { bold: true, color: { argb: 'FFFFFFFF' } };
        c.alignment = { wrapText: true, vertical: 'middle' };
      });
    }
  });
}
