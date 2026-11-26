![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/aahcoba8-maker/makefun-best-household-budget-site-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/aahcoba8-maker/makefun-best-household-budget-site-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# DanaRumah — Anggaran Rumah Tangga

Situs anggaran rumah tangga untuk keluarga 4 orang di Jakarta, dibuat untuk bounty [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457) **best-household-budget-site-20261126-1457**. Pemasukan Rp 12.500.000/bulan (gaji + usaha sampingan), 28 transaksi November 2026, 9 kategori anggaran, 7 tagihan rutin, 3 tujuan tabungan, dan laporan Januari–November 2026 — semua angka berasal dari satu sumber data (`app/data.js`) sehingga selalu konsisten.

## Halaman

- **Beranda** — ringkasan bulan berjalan (pilih bulan mengubah angka), grafik donat pengeluaran per kategori, garis arus kas Jan–Nov, anggaran vs realisasi, tagihan jatuh tempo.
- **Transaksi** — 28 transaksi November 2026; filter per kategori, cari teks, urutkan tanggal/jumlah, tambah transaksi (validasi jumlah > 0, total langsung berubah).
- **Anggaran** — 9 kategori dengan progress bar realisasi vs anggaran; edit angka anggaran langsung di halaman.
- **Tagihan** — 7 tagihan rutin dengan nominal, jatuh tempo, dan status; tandai lunas mengubah total.
- **Tabungan** — 3 tujuan (Dana Darurat Rp 20.000.000, Pendidikan Anak Rp 15.000.000, Liburan Keluarga Rp 8.000.000); tambah dana mengubah progress.
- **Laporan** — grafik batang pemasukan vs pengeluaran Jan–Nov 2026, ringkasan per bulan, rata-rata per kategori, unduh CSV (Blob lokal), metodologi.

## Teknologi

Situs statis murni di `app/` — tanpa framework, tanpa library eksternal, tanpa font eksternal, tanpa request jaringan apa pun. Grafik digambar sendiri dengan Canvas 2D (`app/charts.js`). Struktur file satu tugas per file: `index.html` (kerangka), `style.css` (desain hijau tua + krem + amber), `data.js` (semua angka), `charts.js` (grafik), `views.js` (render 6 halaman), `main.js` (hash routing + kontrol).

## Menjalankan

```sh
node serve.ts   # lalu buka http://localhost:8080
```

## Penyerahan

`main.ts` (Node 22, stdlib-only) menyalin `app/` dan `screenshots/` ke direktori output lalu menulis `dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Lisensi

MIT — lihat `LICENSE`.
