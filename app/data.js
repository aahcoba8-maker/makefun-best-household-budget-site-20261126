// DanaRumah — data.js
// Satu-satunya sumber angka situs. Semua halaman, grafik, dan tabel membaca
// dari objek DATA di bawah ini, sehingga total di mana pun selalu sama.
// Satuan: rupiah. Keluarga: 4 orang (2 dewasa + 2 anak), Jakarta.
// Periode: Januari–November 2026. Bulan berjalan: November 2026.

const DATA = {
  household: {
    name: "Keluarga Pratama",
    city: "Jakarta",
    members: 4,
    note: "2 dewasa + 2 anak",
  },

  // Pemasukan bulanan (tetap tiap bulan Jan–Nov 2026).
  income: {
    salary: 10000000,
    sideBusiness: 2500000,
    total: 12500000,
    sources: [
      { label: "Gaji pokok", amount: 10000000 },
      { label: "Usaha sampingan", amount: 2500000 },
    ],
  },

  // 9 kategori anggaran. budget = rencana bulanan; actual = realisasi Nov 2026
  // (jumlah transaksi Nov 2026 per kategori — lihat TRANSACTIONS).
  categories: [
    { id: "belanja",    name: "Belanja Harian",   color: "#166534", budget: 3600000, actual: 3487000 },
    { id: "transport",  name: "Transportasi",     color: "#d97706", budget: 1200000, actual: 1130000 },
    { id: "listrik",    name: "Listrik & Air",    color: "#0e7490", budget: 650000,  actual: 612000 },
    { id: "internet",   name: "Internet & HP",    color: "#7c3aed", budget: 450000,  actual: 448000 },
    { id: "pendidikan", name: "Pendidikan Anak",  color: "#be185d", budget: 1800000, actual: 1750000 },
    { id: "kesehatan",  name: "Kesehatan",        color: "#b91c1c", budget: 500000,  actual: 385000 },
    { id: "hiburan",    name: "Hiburan",          color: "#65a30d", budget: 600000,  actual: 520000 },
    { id: "cicilan",    name: "Cicilan",          color: "#475569", budget: 1500000, actual: 1500000 },
    { id: "tabungan",   name: "Tabungan",         color: "#14532d", budget: 2000000, actual: 2000000 },
  ],

  // Transaksi November 2026 — 28 baris. Jumlah per kategori sama persis
  // dengan categories[].actual di atas; total = Rp 11.832.000.
  transactions: [
    { date: "2026-11-01", category: "tabungan",   note: "Transfer ke tabungan",        amount: 2000000 },
    { date: "2026-11-02", category: "belanja",    note: "Pasar tradisional — sayur & buah", amount: 185000 },
    { date: "2026-11-03", category: "transport",  note: "Bensin motor",                amount: 150000 },
    { date: "2026-11-04", category: "pendidikan", note: "SPP anak pertama",            amount: 900000 },
    { date: "2026-11-04", category: "pendidikan", note: "SPP anak kedua",              amount: 650000 },
    { date: "2026-11-05", category: "belanja",    note: "Supermarket — belanja mingguan", amount: 642000 },
    { date: "2026-11-06", category: "listrik",    note: "Token listrik PLN",            amount: 400000 },
    { date: "2026-11-07", category: "internet",   note: "Internet rumah",               amount: 299000 },
    { date: "2026-11-08", category: "listrik",    note: "Air PDAM",                     amount: 212000 },
    { date: "2026-11-08", category: "hiburan",    note: "Langganan streaming",          amount: 120000 },
    { date: "2026-11-09", category: "belanja",    note: "Pasar tradisional — lauk & bumbu", amount: 210000 },
    { date: "2026-11-10", category: "transport",  note: "Bensin motor",                amount: 150000 },
    { date: "2026-11-10", category: "cicilan",    note: "Cicilan motor",                amount: 1500000 },
    { date: "2026-11-11", category: "internet",   note: "Pulsa & paket data",           amount: 149000 },
    { date: "2026-11-12", category: "belanja",    note: "Supermarket — belanja mingguan", amount: 588000 },
    { date: "2026-11-13", category: "kesehatan",  note: "Apotek — obat & vitamin",      amount: 185000 },
    { date: "2026-11-14", category: "transport",  note: "Ojek online — antar anak",     amount: 85000 },
    { date: "2026-11-15", category: "pendidikan", note: "Buku & alat tulis",            amount: 200000 },
    { date: "2026-11-16", category: "belanja",    note: "Pasar tradisional — sayur & buah", amount: 172000 },
    { date: "2026-11-16", category: "hiburan",    note: "Makan di luar bersama keluarga", amount: 285000 },
    { date: "2026-11-17", category: "transport",  note: "Bensin motor",                amount: 150000 },
    { date: "2026-11-19", category: "belanja",    note: "Supermarket — belanja mingguan", amount: 655000 },
    { date: "2026-11-20", category: "kesehatan",  note: "BPJS Kesehatan — iuran",       amount: 200000 },
    { date: "2026-11-22", category: "hiburan",    note: "Bioskop akhir pekan",          amount: 115000 },
    { date: "2026-11-23", category: "belanja",    note: "Pasar tradisional — beras 25 kg", amount: 960000 },
    { date: "2026-11-24", category: "transport",  note: "Servis motor + ganti oli",     amount: 550000 },
    { date: "2026-11-25", category: "belanja",    note: "Warung — jajan anak",          amount: 75000 },
    { date: "2026-11-26", category: "transport",  note: "Ojek online",                  amount: 45000 },
  ],

  // Tagihan rutin November 2026. Nominal selaras dengan transaksi di atas.
  // Total tagihan Rp 4.236.000; lunas Rp 4.161.000; belum lunas Rp 75.000.
  bills: [
    { id: "spp",      name: "SPP anak (2 anak)",   amount: 1550000, due: "2026-11-05", paid: true,  paidDate: "2026-11-04" },
    { id: "internet", name: "Internet rumah",      amount: 299000,  due: "2026-11-10", paid: true,  paidDate: "2026-11-07" },
    { id: "cicilan",  name: "Cicilan motor",       amount: 1500000, due: "2026-11-10", paid: true,  paidDate: "2026-11-10" },
    { id: "air",      name: "Air PDAM",            amount: 212000,  due: "2026-11-15", paid: true,  paidDate: "2026-11-08" },
    { id: "listrik",  name: "Listrik PLN",         amount: 400000,  due: "2026-11-20", paid: true,  paidDate: "2026-11-06" },
    { id: "bpjs",     name: "BPJS Kesehatan",      amount: 200000,  due: "2026-11-25", paid: true,  paidDate: "2026-11-20" },
    { id: "rt",       name: "Iuran RT",            amount: 75000,   due: "2026-11-30", paid: false, paidDate: null },
  ],

  // Tujuan tabungan. Total terkumpul Rp 22.350.000 dari target Rp 43.000.000.
  goals: [
    { id: "darurat",   name: "Dana Darurat",     target: 20000000, saved: 12400000, note: "Target 6x pengeluaran bulanan" },
    { id: "pendidikan", name: "Pendidikan Anak", target: 15000000, saved: 6750000,  note: "Biaya masuk sekolah lanjutan" },
    { id: "liburan",   name: "Liburan Keluarga", target: 8000000,  saved: 3200000,  note: "Liburan akhir tahun ke Yogyakarta" },
  ],

  // Ringkasan bulanan Jan–Nov 2026. Pemasukan tetap Rp 12.500.000.
  // Pengeluaran = jumlah 9 kategori bulan itu (lihat monthlyCategories).
  months: [
    { month: "2026-01", label: "Januari 2026",   income: 12500000, expense: 11240000 },
    { month: "2026-02", label: "Februari 2026",  income: 12500000, expense: 10980000 },
    { month: "2026-03", label: "Maret 2026",     income: 12500000, expense: 12050000 },
    { month: "2026-04", label: "April 2026",     income: 12500000, expense: 11620000 },
    { month: "2026-05", label: "Mei 2026",       income: 12500000, expense: 11890000 },
    { month: "2026-06", label: "Juni 2026",      income: 12500000, expense: 12310000 },
    { month: "2026-07", label: "Juli 2026",      income: 12500000, expense: 11450000 },
    { month: "2026-08", label: "Agustus 2026",   income: 12500000, expense: 11780000 },
    { month: "2026-09", label: "September 2026", income: 12500000, expense: 12120000 },
    { month: "2026-10", label: "Oktober 2026",   income: 12500000, expense: 11960000 },
    { month: "2026-11", label: "November 2026",  income: 12500000, expense: 11832000 },
  ],

  // Realisasi per kategori tiap bulan (rupiah). Jumlah tiap baris sama dengan
  // months[].expense bulan yang sama. Kunci: id kategori.
  monthlyCategories: {
    "2026-01": { belanja: 3267000, transport: 1040000, listrik: 587000, internet: 448000, pendidikan: 1630000, kesehatan: 340000, hiburan: 428000, cicilan: 1500000, tabungan: 2000000 },
    "2026-02": { belanja: 3187000, transport: 1020000, listrik: 572000, internet: 440000, pendidikan: 1600000, kesehatan: 300000, hiburan: 400000, cicilan: 1500000, tabungan: 1961000 },
    "2026-03": { belanja: 3637000, transport: 1170000, listrik: 630000, internet: 448000, pendidikan: 1810000, kesehatan: 355000, hiburan: 500000, cicilan: 1500000, tabungan: 2000000 },
    "2026-04": { belanja: 3387000, transport: 1080000, listrik: 600000, internet: 448000, pendidikan: 1720000, kesehatan: 365000, hiburan: 520000, cicilan: 1500000, tabungan: 2000000 },
    "2026-05": { belanja: 3567000, transport: 1150000, listrik: 620000, internet: 448000, pendidikan: 1790000, kesehatan: 325000, hiburan: 490000, cicilan: 1500000, tabungan: 2000000 },
    "2026-06": { belanja: 3687000, transport: 1190000, listrik: 637000, internet: 460000, pendidikan: 1900000, kesehatan: 400000, hiburan: 536000, cicilan: 1500000, tabungan: 2000000 },
    "2026-07": { belanja: 3307000, transport: 1060000, listrik: 592000, internet: 448000, pendidikan: 1670000, kesehatan: 375000, hiburan: 498000, cicilan: 1500000, tabungan: 2000000 },
    "2026-08": { belanja: 3447000, transport: 1120000, listrik: 610000, internet: 448000, pendidikan: 1750000, kesehatan: 385000, hiburan: 520000, cicilan: 1500000, tabungan: 2000000 },
    "2026-09": { belanja: 3667000, transport: 1180000, listrik: 627000, internet: 456000, pendidikan: 1800000, kesehatan: 370000, hiburan: 520000, cicilan: 1500000, tabungan: 2000000 },
    "2026-10": { belanja: 3577000, transport: 1160000, listrik: 620000, internet: 448000, pendidikan: 1750000, kesehatan: 385000, hiburan: 520000, cicilan: 1500000, tabungan: 2000000 },
    "2026-11": { belanja: 3487000, transport: 1130000, listrik: 612000, internet: 448000, pendidikan: 1750000, kesehatan: 385000, hiburan: 520000, cicilan: 1500000, tabungan: 2000000 },
  },

  currentMonth: "2026-11",
};

// ---- Turunan angka (dihitung dari DATA, bukan ditulis manual) ----
DATA.totalBudget = DATA.categories.reduce((s, c) => s + c.budget, 0); // 12.300.000
DATA.totalActual = DATA.categories.reduce((s, c) => s + c.actual, 0); // 11.832.000
DATA.remaining = DATA.income.total - DATA.totalActual;                 // 668.000
DATA.totalBills = DATA.bills.reduce((s, b) => s + b.amount, 0);       // 4.236.000
DATA.paidBills = DATA.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
DATA.unpaidBills = DATA.totalBills - DATA.paidBills;                  // 75.000
DATA.totalSaved = DATA.goals.reduce((s, g) => s + g.saved, 0);        // 22.350.000
DATA.totalGoalTarget = DATA.goals.reduce((s, g) => s + g.target, 0);  // 43.000.000
