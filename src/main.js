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

$('dl').hidden = true;
window.claude?.use('downloads').then(d => {
  dls = d;
  if (d) $('dl').hidden = false;
  else $('msg').textContent = 'Unduhan tidak tersedia di tampilan ini.';
});

$('dl').onclick = async () => {
  try {
    await dls.save({
      filename: 'Laporan_MYeBOX.xlsx',
      data: new Blob([
        await (() => {
          const wb = workbook();
          polish(wb);
          sheetCharts(wb);
          return wb;
        })().xlsx.writeBuffer()
      ])
    });
    $('msg').textContent = 'File disimpan.';
  } catch {
    $('msg').textContent = 'Unduhan dibatalkan atau gagal.';
  }
};
