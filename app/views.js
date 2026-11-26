// DanaRumah — views.js
// Render tiap halaman dari DATA (app/data.js) + state sesi (main.js).
// Semua angka ditampilkan berasal dari data yang sama: total kategori =
// total pengeluaran, saldo = pemasukan − pengeluaran.

function rp(n) {
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}

function pct(a, b) {
  return b > 0 ? Math.round((a / b) * 100) : 0;
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function monthLabel(key) {
  const m = DATA.months.find((x) => x.month === key);
  return m ? m.label : key;
}

function monthOptions(selected) {
  return DATA.months.map((m) => '<option value="' + m.month + '"' + (m.month === selected ? " selected" : "") + ">" + m.label + "</option>").join("");
}

function barHTML(used, budget) {
  const p = Math.min(100, pct(used, budget));
  const cls = used > budget ? "bar over" : p >= 90 ? "bar warn" : "bar";
  return '<div class="' + cls + '"><span style="width:' + p + '%"></span></div>';
}

// ---- Beranda (#/) ----
function viewDashboard(state) {
  const m = DATA.months.find((x) => x.month === state.month);
  const cats = DATA.monthlyCategories[state.month];
  const expense = m.expense;
  const income = m.income;
  const remain = income - expense;
  const donutItems = DATA.categories.map((c) => ({ value: cats[c.id], color: c.color, name: c.name }));
  const budgetRows = DATA.categories
    .map((c) => ({ c, used: cats[c.id] }))
    .sort((a, b) => pct(b.used, b.c.budget) - pct(a.used, a.c.budget))
    .slice(0, 5);
  const dueSoon = DATA.bills.filter((b) => !b.paid);
  const legend = donutItems
    .map((it) => '<li><span class="dot" style="background:' + it.color + '"></span>' + it.name + ' <b>' + rp(it.value) + '</b></li>')
    .join("");

  return '' +
  '<section class="pagehead">' +
    '<div><h1>Ringkasan ' + monthLabel(state.month) + '</h1>' +
    '<p class="sub">' + DATA.household.name + ' · ' + DATA.household.city + ' · ' + DATA.household.members + ' orang (' + DATA.household.note + ')</p></div>' +
    '<label class="monthpick">Pilih bulan <select id="monthSelect">' + monthOptions(state.month) + '</select></label>' +
  '</section>' +
  '<section class="cards">' +
    '<div class="stat"><span>Pemasukan</span><strong>' + rp(income) + '</strong><em>Gaji ' + rp(DATA.income.salary) + ' + usaha ' + rp(DATA.income.sideBusiness) + '</em></div>' +
    '<div class="stat"><span>Pengeluaran</span><strong>' + rp(expense) + '</strong><em>' + DATA.transactions.length + ' transaksi di bulan ini</em></div>' +
    '<div class="stat good"><span>Sisa uang</span><strong>' + rp(remain) + '</strong><em>' + pct(remain, income) + '% dari pemasukan</em></div>' +
    '<div class="stat"><span>Anggaran terpakai</span><strong>' + pct(expense, DATA.totalBudget) + '%</strong><em>' + rp(expense) + ' dari ' + rp(DATA.totalBudget) + '</em></div>' +
  '</section>' +
  '<section class="grid2">' +
    '<article class="card"><h2>Pengeluaran per kategori</h2>' +
      '<canvas id="donut" class="chart donut" width="520" height="220"></canvas>' +
      '<ul class="legend">' + legend + '</ul></article>' +
    '<article class="card"><h2>Arus kas Jan–Nov 2026</h2>' +
      '<canvas id="cashflow" class="chart line" width="520" height="220"></canvas>' +
      '<p class="note">Pemasukan tetap ' + rp(DATA.income.total) + '/bulan. Pengeluaran tertinggi Juni (' + rp(12310000) + '), terendah Februari (' + rp(10980000) + '). Rata-rata pengeluaran ' + rp(129232000 / 11) + ' / bulan.</p></article>' +
  '</section>' +
  '<section class="grid2">' +
    '<article class="card"><h2>Anggaran vs realisasi — ' + monthLabel(state.month) + '</h2>' +
      budgetRows.map((r) =>
        '<div class="brow"><div class="brow-top"><span>' + r.c.name + '</span><span>' + rp(r.used) + ' / ' + rp(r.c.budget) + ' · ' + pct(r.used, r.c.budget) + '%</span></div>' + barHTML(r.used, r.c.budget) + '</div>'
      ).join("") +
      '<p class="more"><a href="#/anggaran">Lihat semua 9 kategori &rarr;</a></p></article>' +
    '<article class="card"><h2>Tagihan jatuh tempo</h2>' +
      (dueSoon.length
        ? dueSoon.map((b) => '<div class="billrow"><span>' + b.name + '</span><span class="due">Jatuh tempo ' + b.due.slice(8, 10) + ' Nov</span><strong>' + rp(b.amount) + '</strong></div>').join("") +
          '<p class="note">Belum lunas: <b>' + rp(DATA.unpaidBills) + '</b> dari total tagihan ' + rp(DATA.totalBills) + '.</p>'
        : '<p class="note">Semua tagihan bulan ini sudah lunas (' + rp(DATA.totalBills) + ').</p>') +
      '<p class="more"><a href="#/tagihan">Kelola tagihan &rarr;</a></p>' +
      '<h2 class="sub-h">Tabungan keluarga</h2>' +
      '<p class="note">Terkumpul <b>' + rp(DATA.totalSaved) + '</b> dari target ' + rp(DATA.totalGoalTarget) + ' (' + pct(DATA.totalSaved, DATA.totalGoalTarget) + '%).</p>' +
      '<p class="more"><a href="#/tabungan">Lihat 3 tujuan tabungan &rarr;</a></p></article>' +
  '</section>' +
  '<section class="card links"><h2>Semua bagian DanaRumah</h2>' +
    '<div class="linkgrid">' +
      '<a href="#/transaksi">Transaksi<small>' + DATA.transactions.length + ' transaksi November, bisa difilter &amp; dicari</small></a>' +
      '<a href="#/anggaran">Anggaran<small>9 kategori, edit anggaran langsung</small></a>' +
      '<a href="#/tagihan">Tagihan<small>7 tagihan rutin, tandai lunas</small></a>' +
      '<a href="#/tabungan">Tabungan<small>3 tujuan, tambah dana kapan saja</small></a>' +
      '<a href="#/laporan">Laporan<small>Jan–Nov 2026 + unduh CSV</small></a>' +
    '</div></section>';
}

// ---- Transaksi (#/transaksi) ----
function viewTransactions(state) {
  const cats = DATA.categories;
  const q = state.txSearch.trim().toLowerCase();
  let rows = state.transactions.filter((t) => {
    if (state.txFilter !== "all" && t.category !== state.txFilter) return false;
    if (q && !(t.note.toLowerCase().includes(q) || t.date.includes(q))) return false;
    return true;
  });
  rows = rows.slice().sort((a, b) => {
    if (state.txSort === "amount-desc") return b.amount - a.amount;
    if (state.txSort === "amount-asc") return a.amount - b.amount;
    if (state.txSort === "date-asc") return a.date.localeCompare(b.date);
    return b.date.localeCompare(a.date);
  });
  const total = rows.reduce((s, t) => s + t.amount, 0);
  const catName = (id) => (cats.find((c) => c.id === id) || { name: id }).name;

  return '' +
  '<section class="pagehead"><div><h1>Transaksi November 2026</h1>' +
  '<p class="sub">' + rows.length + ' transaksi · total <b>' + rp(total) + '</b> dari ' + rp(DATA.totalActual) + ' pengeluaran bulan ini</p></div></section>' +
  '<section class="card"><form id="addTx" class="addform">' +
    '<h2>Tambah transaksi</h2>' +
    '<label>Tanggal <input type="date" id="txDate" value="2026-11-26" min="2026-11-01" max="2026-11-30" required></label>' +
    '<label>Kategori <select id="txCat">' + cats.map((c) => '<option value="' + c.id + '">' + c.name + '</option>').join("") + '</select></label>' +
    '<label>Keterangan <input type="text" id="txNote" placeholder="cth. Pasar tradisional — sayur" required></label>' +
    '<label>Jumlah (Rp) <input type="number" id="txAmount" min="1" step="1000" placeholder="150000" required></label>' +
    '<button type="submit" class="btn">+ Tambah</button>' +
    '<p class="formmsg" id="txMsg" role="status"></p>' +
  '</form></section>' +
  '<section class="card"><div class="filters">' +
    '<label>Kategori <select id="txFilter"><option value="all">Semua kategori</option>' +
      cats.map((c) => '<option value="' + c.id + '"' + (state.txFilter === c.id ? " selected" : "") + '>' + c.name + '</option>').join("") +
    '</select></label>' +
    '<label>Cari <input type="search" id="txSearch" placeholder="cth. pasar, bensin, SPP" value="' + esc(state.txSearch) + '"></label>' +
    '<label>Urutkan <select id="txSort">' +
      '<option value="date-desc"' + (state.txSort === "date-desc" ? " selected" : "") + '>Tanggal terbaru</option>' +
      '<option value="date-asc"' + (state.txSort === "date-asc" ? " selected" : "") + '>Tanggal terlama</option>' +
      '<option value="amount-desc"' + (state.txSort === "amount-desc" ? " selected" : "") + '>Jumlah terbesar</option>' +
      '<option value="amount-asc"' + (state.txSort === "amount-asc" ? " selected" : "") + '>Jumlah terkecil</option>' +
    '</select></label>' +
  '</div>' +
  '<div class="tablewrap"><table class="tx"><thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead><tbody>' +
    rows.map((t) => '<tr><td>' + t.date.slice(8, 10) + ' Nov 2026</td><td><span class="tag">' + catName(t.category) + '</span></td><td>' + esc(t.note) + '</td><td class="num">' + rp(t.amount) + '</td></tr>').join("") +
  '</tbody><tfoot><tr><td colspan="3">Total ' + rows.length + ' transaksi</td><td class="num">' + rp(total) + '</td></tr></tfoot></table></div></section>';
}

// ---- Anggaran (#/anggaran) ----
function viewBudget(state) {
  const cats = DATA.monthlyCategories[state.month];
  const rows = DATA.categories.map((c) => {
    const used = cats[c.id];
    const left = c.budget - used;
    return '' +
    '<article class="budgetrow">' +
      '<div class="binfo"><span class="dot" style="background:' + c.color + '"></span><div><h3>' + c.name + '</h3>' +
      '<p>Realisasi ' + rp(used) + ' · sisa ' + (left >= 0 ? rp(left) : "lebih " + rp(-left)) + '</p></div></div>' +
      '<div class="bnums"><label>Anggaran (Rp) <input type="text" inputmode="numeric" class="budgetInput" data-cat="' + c.id + '" value="' + c.budget.toLocaleString("id-ID") + '"></label>' +
      '<span class="bpct">' + pct(used, c.budget) + '%</span></div>' +
      barHTML(used, c.budget) +
    '</article>';
  }).join("");
  const usedTotal = DATA.categories.reduce((s, c) => s + cats[c.id], 0);

  return '' +
  '<section class="pagehead"><div><h1>Anggaran ' + monthLabel(state.month) + '</h1>' +
  '<p class="sub">Total anggaran <b>' + rp(DATA.totalBudget) + '</b> · terpakai <b>' + rp(usedTotal) + '</b> (' + pct(usedTotal, DATA.totalBudget) + '%) · sisa anggaran <b>' + rp(DATA.totalBudget - usedTotal) + '</b>. Ubah angka anggaran lalu tekan Enter — persentase langsung berubah.</p></div>' +
  '<label class="monthpick">Pilih bulan <select id="monthSelect">' + monthOptions(state.month) + '</select></label></section>' +
  '<section class="card budgetlist">' + rows + '</section>' +
  '<section class="card"><h2>Aturan anggaran keluarga</h2>' +
  '<p class="note">Anggaran disusun tiap awal bulan dari pemasukan ' + rp(DATA.income.total) + ' (gaji ' + rp(DATA.income.salary) + ' + usaha sampingan ' + rp(DATA.income.sideBusiness) + '). ' +
  'Tabungan ' + rp(2000000) + ' (16%) dipindah di tanggal 1, sebelum belanja apa pun. Bila satu kategori melewati 90%, bar berubah warna — kurangi dari Hiburan atau Belanja Harian dulu.</p></section>';
}

// ---- Tagihan (#/tagihan) ----
function viewBills(state) {
  const rows = DATA.bills.map((b) => {
    const status = b.paid
      ? '<span class="badge paid">Lunas' + (b.paidDate ? ' · ' + b.paidDate.slice(8, 10) + ' Nov' : '') + '</span>'
      : '<span class="badge due">Belum lunas</span>';
    const action = b.paid
      ? '<span class="paidnote">Sudah dibayar</span>'
      : '<button class="btn small" data-pay="' + b.id + '">Tandai lunas</button>';
    return '<tr><td>' + b.name + '</td><td class="num">' + rp(b.amount) + '</td><td>' + b.due.slice(8, 10) + ' Nov 2026</td><td>' + status + '</td><td>' + action + '</td></tr>';
  }).join("");

  return '' +
  '<section class="pagehead"><div><h1>Tagihan November 2026</h1>' +
  '<p class="sub">Total tagihan <b>' + rp(DATA.totalBills) + '</b> · sudah lunas <b>' + rp(DATA.paidBills) + '</b> · belum lunas <b>' + rp(DATA.unpaidBills) + '</b></p></div></section>' +
  '<section class="card"><div class="tablewrap"><table class="tx"><thead><tr><th>Tagihan</th><th class="num">Nominal</th><th>Jatuh tempo</th><th>Status</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
  '<p class="note">Nominal tagihan sama dengan transaksi yang sudah tercatat: listrik ' + rp(400000) + ', air ' + rp(212000) + ', internet ' + rp(299000) + ', BPJS ' + rp(200000) + ', cicilan motor ' + rp(1500000) + ', SPP ' + rp(1550000) + '. Iuran RT ' + rp(75000) + ' jatuh tempo 30 November — satu-satunya yang belum lunas.</p></section>';
}

// ---- Tabungan (#/tabungan) ----
function viewSavings(state) {
  const cards = DATA.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return '' +
    '<article class="card goal"><h2>' + g.name + '</h2>' +
    '<p class="sub">' + g.note + '</p>' +
    '<p class="goalnums"><strong>' + rp(g.saved) + '</strong> dari ' + rp(g.target) + ' · ' + p + '%</p>' +
    barHTML(g.saved, g.target) +
    '<form class="addfund" data-goal="' + g.id + '">' +
      '<label>Tambah dana (Rp) <input type="number" min="1000" step="1000" placeholder="100000" required></label>' +
      '<button type="submit" class="btn small">+ Tambah dana</button>' +
    '</form></article>';
  }).join("");

  return '' +
  '<section class="pagehead"><div><h1>Tabungan keluarga</h1>' +
  '<p class="sub">Terkumpul <b>' + rp(DATA.totalSaved) + '</b> dari target <b>' + rp(DATA.totalGoalTarget) + '</b> (' + pct(DATA.totalSaved, DATA.totalGoalTarget) + '%). Dana darurat ditargetkan 6x pengeluaran bulanan.</p></div></section>' +
  '<section class="grid3">' + cards + '</section>' +
  '<section class="card"><h2>Cara keluarga ini menabung</h2>' +
  '<p class="note">Setiap tanggal 1, ' + rp(2000000) + ' langsung dipindah ke rekening tabungan sebelum belanja — itu sebabnya kategori Tabungan selalu 100% di halaman anggaran. Sisa uang bulan ini ' + rp(DATA.remaining) + ' ikut masuk Dana Darurat di akhir bulan.</p></section>';
}

// ---- Laporan (#/laporan) ----
function viewReport(state) {
  const avgExpense = Math.round(DATA.months.reduce((s, m) => s + m.expense, 0) / DATA.months.length);
  const avgRemain = DATA.income.total - avgExpense;
  const monthRows = DATA.months.map((m) =>
    '<tr><td>' + m.label + '</td><td class="num">' + rp(m.income) + '</td><td class="num">' + rp(m.expense) + '</td><td class="num">' + rp(m.income - m.expense) + '</td></tr>'
  ).join("");
  const catRows = DATA.categories.map((c) => {
    const avg = Math.round(DATA.months.reduce((s, m) => s + DATA.monthlyCategories[m.month][c.id], 0) / DATA.months.length);
    return '<tr><td>' + c.name + '</td><td class="num">' + rp(c.budget) + '</td><td class="num">' + rp(avg) + '</td><td class="num">' + rp(c.budget - avg) + '</td></tr>';
  }).join("");

  return '' +
  '<section class="pagehead"><div><h1>Laporan Januari–November 2026</h1>' +
  '<p class="sub">11 bulan tercatat. Rata-rata pengeluaran <b>' + rp(avgExpense) + '</b>/bulan · rata-rata sisa <b>' + rp(avgRemain) + '</b>/bulan · total sisa 11 bulan <b>' + rp(DATA.months.reduce((s, m) => s + (m.income - m.expense), 0)) + '</b>.</p></div>' +
  '<button class="btn" id="csvMonths">Unduh CSV laporan bulanan</button></section>' +
  '<section class="card"><h2>Pemasukan vs pengeluaran per bulan</h2>' +
  '<canvas id="bars" class="chart bars" width="900" height="260"></canvas>' +
  '<p class="note">Hijau = pemasukan (' + rp(DATA.income.total) + ' tetap tiap bulan), amber = pengeluaran. Pengeluaran tertinggi Juni ' + rp(12310000) + ' (pendidikan anak naik), terendah Februari ' + rp(10980000) + '.</p></section>' +
  '<section class="card"><h2>Ringkasan per bulan</h2>' +
  '<div class="tablewrap"><table class="tx"><thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Sisa</th></tr></thead><tbody>' + monthRows +
  '</tbody><tfoot><tr><td>Rata-rata</td><td class="num">' + rp(DATA.income.total) + '</td><td class="num">' + rp(avgExpense) + '</td><td class="num">' + rp(avgRemain) + '</td></tr></tfoot></table></div></section>' +
  '<section class="card"><h2>Rata-rata per kategori (Jan–Nov)</h2>' +
  '<div class="tablewrap"><table class="tx"><thead><tr><th>Kategori</th><th class="num">Anggaran</th><th class="num">Rata-rata realisasi</th><th class="num">Sisa rata-rata</th></tr></thead><tbody>' + catRows + '</tbody></table></div>' +
  '<p class="note"><button class="btn" id="csvCats">Unduh CSV rata-rata kategori</button></p></section>' +
  '<section class="card"><h2>Metodologi &amp; sumber angka</h2>' +
  '<p class="note">Semua angka di situs ini berasal dari satu sumber, app/data.js: pemasukan ' + rp(DATA.income.total) + '/bulan (gaji ' + rp(DATA.income.salary) + ' + usaha sampingan ' + rp(DATA.income.sideBusiness) + '), ' +
  '28 transaksi November 2026 yang dijumlahkan per kategori, 7 tagihan rutin, dan 3 tujuan tabungan. Total kategori sama dengan total pengeluaran (' + rp(DATA.totalActual) + '), ' +
  'dan saldo sama dengan pemasukan dikurangi pengeluaran (' + rp(DATA.remaining) + '). Grafik digambar dari data yang sama, tanpa data lain. CSV diunduh langsung dari data di browser — tidak ada server, tidak ada jaringan.</p></section>';
}
