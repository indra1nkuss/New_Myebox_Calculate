const V = [
  ["Waktu", /waktu|time|date|tanggal/],
  ["V L1", /^(v|u|vl|voltage)l?1(?!\d)/],
  ["V L2", /^(v|u|vl|voltage)l?2(?!\d)/],
  ["V L3", /^(v|u|vl|voltage)l?3(?!\d)/],
  ["I L1", /^(i|a|il|current)l?1(?!\d)/],
  ["I L2", /^(i|a|il|current)l?2(?!\d)/],
  ["I L3", /^(i|a|il|current)l?3(?!\d)/],
  ["I N", /^(in|iln)(a|avg)?$/],
  ["kW", /^(p|kw)/],
  ["kVAr", /^(q|kvar)/],
  ["kVA", /^(s|kva(?!r))/],
  ["PF", /^(pf|fp|powerfactor)/],
  ["Frek (Hz)", /^(f|hz|freq|frek)/],
  ["THD V (%)", /thd.*[vu]/],
  ["THD I (%)", /thd.*[ia]/]
];

const REN = [
  [/^Date\/time/i, 'Waktu'],
  [/^Voltage L([123])/i, 'V L$1'],
  [/^Current L([123])/i, 'I L$1'],
  [/^Neutral current/i, 'I N'],
  [/^Active power +III/i, 'kW'],
  [/^Inductive power +III/i, 'kVAr'],
  [/^Apparent power +III/i, 'kVA'],
  [/^P\.?F\.? +III/i, 'PF'],
  [/^Frequency/i, 'Frek (Hz)']
];

const PM = [
  'Permen ESDM 20/2020 (Aturan Jaringan)',
  'https://peraturan.bpk.go.id/Download/168590/PM%20ESDM%20No%2020%20Tahun%202020.pdf'
];

const COL = ['#ef4444', '#f59e0b', '#2563eb'];
