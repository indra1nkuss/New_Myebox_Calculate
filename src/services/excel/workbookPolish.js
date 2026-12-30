function polish(wb) {
  const r = wb.getWorksheet('RINGKASAN'),
    n = r.columnCount,
    navy = 'FF0F294A',
    slate = 'FF1E4079',
    borderLight = 'FFCBD5E1';

  r.views = [{ showGridLines: false }];

  // Corporate Title Banner
  r.mergeCells(1, 1, 1, n);
  const t = r.getCell('A1');
  t.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: navy } };
  t.font = { name: 'Calibri', bold: true, size: 16, color: { argb: 'FFFFFFFF' } };
  t.alignment = { horizontal: 'center', vertical: 'middle' };
  r.getRow(1).height = 40;

  let head = false;
  r.eachRow((row, i) => {
    if (i === 1) return;
    const a = row.getCell(1);

    // Table Headers (Summary & Evaluation)
    if (a.value === 'Waktu' || a.value === 'Evaluasi') {
      head = true;
      row.height = 30;
      row.eachCell(c => {
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: slate } };
        c.font = { name: 'Calibri', bold: true, size: 11, color: { argb: 'FFFFFFFF' } };
        c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
        c.border = {
          top: { style: 'thin', color: { argb: navy } },
          bottom: { style: 'medium', color: { argb: navy } },
          left: { style: 'thin', color: { argb: borderLight } },
          right: { style: 'thin', color: { argb: borderLight } }
        };
      });
      return;
    }

    // Metadata Key-Value Block (top section before tables)
    if (!head && a.value) {
      row.height = 22;
      a.font = { name: 'Calibri', bold: true, size: 11, color: { argb: navy } };
      a.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      const b = row.getCell(2);
      b.font = { name: 'Calibri', size: 11, color: { argb: 'FF0F172A' } };
      b.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
      [a, b].forEach(c => {
        c.border = {
          top: { style: 'thin', color: { argb: borderLight } },
          bottom: { style: 'thin', color: { argb: borderLight } },
          left: { style: 'thin', color: { argb: borderLight } },
          right: { style: 'thin', color: { argb: borderLight } }
        };
        c.alignment = { horizontal: 'left', vertical: 'middle' };
      });
      b.numFmt = '#,##0.##';
      return;
    }

    // Table Data Rows
    if (head) {
      row.height = 22;
      row.eachCell((c, colIdx) => {
        c.font = { name: 'Calibri', size: 10.5, color: { argb: 'FF1E293B' }, bold: colIdx === 1 };
        c.border = {
          top: { style: 'thin', color: { argb: borderLight } },
          bottom: { style: 'thin', color: { argb: borderLight } },
          left: { style: 'thin', color: { argb: borderLight } },
          right: { style: 'thin', color: { argb: borderLight } }
        };
        if (i % 2 === 0 && (!c.fill || !c.fill.fgColor)) {
          c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
        }
      });
    }
  });

  // Conditional Formatting for Status column
  r.addConditionalFormatting({
    ref: `D1:D${r.rowCount}`,
    rules: [
      ['SESUAI', 'FFD1FAE5', 'FF065F46'],
      ['PERIKSA', 'FFFEE2E2', 'FF991B1B']
    ].map(([text, bg, fg], k) => ({
      type: 'containsText',
      operator: 'containsText',
      text,
      priority: k + 1,
      style: {
        fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: bg } },
        font: { bold: true, color: { argb: fg } }
      }
    }))
  });

  r.pageSetup = {
    orientation: 'landscape',
    paperSize: 9,
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    margins: { left: 0.35, right: 0.35, top: 0.5, bottom: 0.5, header: 0.25, footer: 0.25 }
  };
  r.headerFooter = {
    oddHeader: '&L&"Calibri,Bold"&K0F294ALAPORAN TEKNIS MYeBOX&R&K64748B&D',
    oddFooter: '&LAnalisa Daya MYeBOX — Corporate Report&RHalaman &P / &N'
  };

  wb.eachSheet(w => {
    if (w.name === 'DATA' || w.name === 'KWH_PER_JAM') {
      const h = w.getRow(1);
      h.height = 30;
      h.eachCell(c => {
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: navy } };
        c.font = { name: 'Calibri', bold: true, size: 11, color: { argb: 'FFFFFFFF' } };
        c.alignment = { horizontal: 'center', wrapText: true, vertical: 'middle' };
      });
    }
  });
}
