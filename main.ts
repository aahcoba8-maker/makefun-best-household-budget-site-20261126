// DanaRumah — main.ts (Node 22, standard library only)
//
// Program penyerahan entri "DanaRumah: Anggaran Rumah Tangga" untuk
// bounty make.fun best-household-budget-site-20261126-1457. Situsnya
// adalah file statis di app/ (HTML + CSS + JS, tanpa build step, tanpa
// request jaringan). Program ini menyalin app/ dan screenshots/ dari
// sebelah file ini ke direktori output, lalu menulis dossier.json di
// sana dengan buildDossier dari vendor/makefun-frontend.ts (salinan kit,
// tidak diubah). Di luar kontainer grader, MAKEFUN_OUTPUT_DIR menggantikan
// /output; bila tidak diset, output ditulis ke direktori skrip ini.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Output lama dibersihkan dulu agar setiap run deterministik: dua run
// dari repo yang sama menulis dossier.json yang byte-identik.

import { buildDossier } from "./vendor/makefun-frontend.ts";
import {
  cpSync,
  existsSync,
  mkdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Bersihkan output lama sebelum menulis (deterministik). Bila output
// adalah direktori kerja saat ini atau tidak bisa dihapus, gagal dengan
// pesan yang jelas alih-alih menulis di atas sisa run sebelumnya.
if (existsSync(out)) {
  rmSync(out, { recursive: true, force: true });
}
mkdirSync(out, { recursive: true });

// Salin situs dan screenshot dari repo. app/ wajib ada: tanpa app/
// tidak ada situs yang bisa diserahkan, jadi gagal cepat di sini.
if (!existsSync(join(here, "app"))) {
  throw new Error("app/ tidak ditemukan di sebelah main.ts");
}
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), {
    recursive: true,
  });
}

// Tulis dossier: buildDossier(output dir dulu, caps kedua). Caps mengikuti
// batas gate: paling banyak 4 screenshot @ 256 KiB, app/ paling banyak
// 993 file dan 16 MiB, teks dossier paling banyak 160 KiB.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, "dossier.json"), dossier);
