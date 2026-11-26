// DanaRumah — main.js
// Routing hash (#/, #/transaksi, ...) + semua kontrol: pilih bulan,
// tambah transaksi, filter/cari/urutkan, edit anggaran, tandai tagihan
// lunas, tambah dana tabungan, unduh CSV. Semua state tinggal di memori
// (tidak ada server, tidak ada jaringan).

const state = {
  month: DATA.currentMonth,
  transactions: DATA.transactions.slice(),
  bills: DATA.bills.map((b) => ({ ...b })),
  goals: DATA.goals.map((g) => ({ ...g })),
  budgets: Object.fromEntries(DATA.categories.map((c) => [c.id, c.budget])),
  txFilter: "all",
  txSearch: "",
  txSort: "date-desc",
};

const ROUTES = {
  "": viewDashboard,
  "transaksi": viewTransactions,
  "anggaran": viewBudget,
  "tagihan": viewBills,
  "tabungan": viewSavings,
  "laporan": viewReport,
};

const TITLES = {
  "": "Beranda",
  "transaksi": "Transaksi",
  "anggaran": "Anggaran",
  "tagihan": "Tagihan",
  "tabungan": "Tabungan",
  "laporan": "Laporan",
};

function currentRoute() {
  const h = location.hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES[h] ? h : "";
}

function render() {
  const route = currentRoute();
  const app = document.getElementById("app");
  app.innerHTML = ROUTES[route](state);
  // Nav aktif.
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#/" + route);
  });
  document.title = "DanaRumah — " + TITLES[route] + " | Anggaran Rumah Tangga";
  // Gambar grafik sesudah DOM terpasang.
  if (route === "") {
    drawDonut(document.getElementById("donut"), DATA.categories.map((c) => ({
      value: DATA.monthlyCategories[state.month][c.id], color: c.color, name: c.name,
    })));
    drawCashflow(document.getElementById("cashflow"), DATA.months);
  }
  if (route === "laporan") {
    drawMonthlyBars(document.getElementById("bars"), DATA.months);
  }
  wireControls(route);
}

function wireControls(route) {
  // Pilih bulan (Beranda + Anggaran).
  const ms = document.getElementById("monthSelect");
  if (ms) ms.addEventListener("change", () => { state.month = ms.value; render(); });

  if (route === "transaksi") {
    // Tambah transaksi.
    document.getElementById("addTx").addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = Number(document.getElementById("txAmount").value);
      const msg = document.getElementById("txMsg");
      if (!amount || amount <= 0) {
        msg.textContent = "Jumlah harus lebih dari Rp 0.";
        msg.className = "formmsg err";
        return;
      }
      state.transactions.push({
        date: document.getElementById("txDate").value,
        category: document.getElementById("txCat").value,
        note: document.getElementById("txNote").value.trim(),
        amount,
      });
      // Perbarui realisasi kategori + total bulan berjalan.
      const cat = DATA.categories.find((c) => c.id === document.getElementById("txCat").value);
      if (cat) cat.actual += amount;
      DATA.totalActual += amount;
      DATA.remaining = DATA.income.total - DATA.totalActual;
      DATA.monthlyCategories["2026-11"][cat.id] += amount;
      DATA.months[10].expense += amount;
      msg.textContent = "Transaksi " + rp(amount) + " ditambahkan. Total pengeluaran kini " + rp(DATA.totalActual) + ".";
      msg.className = "formmsg ok";
      setTimeout(render, 600);
    });
    // Filter, cari, urutkan.
    document.getElementById("txFilter").addEventListener("change", (e) => { state.txFilter = e.target.value; render(); });
    document.getElementById("txSearch").addEventListener("input", (e) => { state.txSearch = e.target.value; render(); });
    document.getElementById("txSort").addEventListener("change", (e) => { state.txSort = e.target.value; render(); });
    // Jaga fokus kotak cari setelah render ulang.
    const s = document.getElementById("txSearch");
    if (state.txSearch) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
  }

  if (route === "anggaran") {
    // Edit anggaran: tekan Enter di angka anggaran.
    document.querySelectorAll(".budgetInput").forEach((input) => {
      input.addEventListener("change", () => {
        const v = Number(input.value.replace(/[^\d]/g, ""));
        if (!v || v < 0) { input.value = state.budgets[input.dataset.cat].toLocaleString("id-ID"); return; }
        state.budgets[input.dataset.cat] = v;
        const cat = DATA.categories.find((c) => c.id === input.dataset.cat);
        if (cat) cat.budget = v;
        DATA.totalBudget = DATA.categories.reduce((s, c) => s + c.budget, 0);
        render();
      });
    });
  }

  if (route === "tagihan") {
    // Tandai tagihan lunas.
    document.querySelectorAll("[data-pay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bill = state.bills.find((b) => b.id === btn.dataset.pay);
        if (!bill) return;
        bill.paid = true;
        bill.paidDate = "2026-11-26";
        const orig = DATA.bills.find((b) => b.id === bill.id);
        if (orig) { orig.paid = true; orig.paidDate = "2026-11-26"; }
        DATA.paidBills += bill.amount;
        DATA.unpaidBills = DATA.totalBills - DATA.paidBills;
        render();
      });
    });
  }

  if (route === "tabungan") {
    // Tambah dana ke tujuan tabungan.
    document.querySelectorAll(".addfund").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const amount = Number(form.querySelector("input").value);
        if (!amount || amount <= 0) return;
        const goal = state.goals.find((g) => g.id === form.dataset.goal);
        if (!goal) return;
        goal.saved += amount;
        const orig = DATA.goals.find((g) => g.id === goal.id);
        if (orig) orig.saved += amount;
        DATA.totalSaved += amount;
        render();
      });
    });
  }

  if (route === "laporan") {
    // Unduh CSV (Blob lokal, tanpa network).
    document.getElementById("csvMonths").addEventListener("click", () => {
      const lines = ["Bulan,Pemasukan,Pengeluaran,Sisa"];
      DATA.months.forEach((m) => lines.push(m.label + "," + m.income + "," + m.expense + "," + (m.income - m.expense)));
      downloadCsv(lines.join("\n"), "danarumah-laporan-bulanan-2026.csv");
    });
    document.getElementById("csvCats").addEventListener("click", () => {
      const lines = ["Kategori,Anggaran,Rata-rata Realisasi,Sisa Rata-rata"];
      DATA.categories.forEach((c) => {
        const avg = Math.round(DATA.months.reduce((s, m) => s + DATA.monthlyCategories[m.month][c.id], 0) / DATA.months.length);
        lines.push(c.name + "," + c.budget + "," + avg + "," + (c.budget - avg));
      });
      downloadCsv(lines.join("\n"), "danarumah-rata-rata-kategori-2026.csv");
    });
  }
}

function downloadCsv(text, filename) {
  const blob = new Blob(["\ufeff" + text], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

window.addEventListener("hashchange", render);
render();
