function enterWorkspace(modeText) {
  $('welcome').classList.add('is-hidden');
  $('workspace').classList.remove('is-hidden');
  $('mode-label').textContent = modeText;
  build();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

function loadSampleMode() {
  sample();
  demo = true;
  $('st').textContent = 'Saat ini menampilkan DATA CONTOH (bukan hasil ukur). Unggah CSV Anda.';
  enterWorkspace('Mode aktif: Data Contoh (48 interval simulasi)');
}

async function handleCsvFile(f) {
  if (!f) return;
  try {
    parse(await f.text());
    if (!D.length) throw 0;
    demo = false;
    $('st').textContent = `${f.name}: ${D.length} baris terbaca.`;
    $('welcome-err').textContent = '';
    enterWorkspace(`Mode aktif: File CSV — ${f.name} (${D.length} baris)`);
  } catch {
    const err = 'File tidak terbaca. Pastikan CSV berisi judul kolom di baris pertama.';
    $('st').textContent = err;
    $('welcome-err').textContent = err;
  }
}

// Initial Welcome Chooser interactions
$('btn-csv').onclick = () => $('f').click();
$('btn-demo').onclick = loadSampleMode;

// Drag & Drop support on Import CSV card
const csvCard = $('btn-csv');
['dragenter', 'dragover'].forEach(ev =>
  csvCard.addEventListener(ev, e => {
    e.preventDefault();
    csvCard.classList.add('drag-over');
  })
);
['dragleave', 'drop'].forEach(ev =>
  csvCard.addEventListener(ev, e => {
    e.preventDefault();
    csvCard.classList.remove('drag-over');
  })
);
csvCard.addEventListener('drop', e => handleCsvFile(e.dataTransfer.files[0]));

// Mode bar quick actions
$('switch-csv').onclick = () => $('f').click();
$('switch-demo').onclick = loadSampleMode;
$('back-welcome').onclick = () => {
  $('workspace').classList.add('is-hidden');
  $('welcome').classList.remove('is-hidden');
};

// Workspace controls
['r0', 'r1'].forEach(i => ($(i).oninput = zoom));
$('f').onchange = e => handleCsvFile(e.target.files[0]);
['vn', 'kva', 'in'].forEach(i => ($(i).oninput = render));

// Download button always enabled for browser & GitHub Pages
$('dl').hidden = false;
window.claude?.use('downloads').then(d => {
  if (d) dls = d;
});

$('dl').onclick = async () => {
  const btn = $('dl');
  const msg = $('msg');
  if (!window.ExcelJS) {
    msg.textContent = 'Library ExcelJS belum termuat. Periksa koneksi internet lalu muat ulang.';
    return;
  }
  btn.disabled = true;
  msg.textContent = 'Menyiapkan laporan Excel...';
  try {
    const wb = workbook();
    polish(wb);
    sheetCharts(wb);
    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    const objName = ($('obj').value || 'MYeBOX').trim().replace(/[^a-zA-Z0-9_-]+/g, '_');
    const filename = `Laporan_${objName}.xlsx`;
    if (dls) {
      await dls.save({ filename, data: blob });
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    msg.textContent = `File ${filename} berhasil diunduh.`;
  } catch (err) {
    console.error(err);
    msg.textContent = 'Unduhan dibatalkan atau gagal.';
  } finally {
    btn.disabled = false;
  }
};
