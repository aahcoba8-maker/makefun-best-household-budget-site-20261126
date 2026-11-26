// DanaRumah — charts.js
// Grafik digambar sendiri dengan Canvas 2D (tanpa library, tanpa network).
// Semua grafik membaca angka dari DATA (app/data.js).

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function fmtShort(n) {
  // Rp 3.487.000 -> "3,49 jt"
  if (n >= 1000000) return (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
  if (n >= 1000) return Math.round(n / 1000) + " rb";
  return String(n);
}

// Donat pengeluaran per kategori + legenda dengan angka Rp.
function drawDonut(canvas, items) {
  const { ctx, w, h } = setupCanvas(canvas);
  const total = items.reduce((s, it) => s + it.value, 0);
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = Math.min(w, h) * 0.36;
  const inner = r * 0.62;
  let angle = -Math.PI / 2;
  ctx.clearRect(0, 0, w, h);
  for (const it of items) {
    const sweep = (it.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = it.color;
    ctx.fill();
    angle += sweep;
  }
  // Lubang tengah + total.
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#fffdf7";
  ctx.fill();
  ctx.fillStyle = "#14532d";
  ctx.font = "700 15px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Total", cx, cy - 12);
  ctx.font = "700 14px system-ui, sans-serif";
  ctx.fillText("Rp " + fmtShort(total), cx, cy + 8);
}

// Garis arus kas Jan–Nov: pemasukan (hijau) vs pengeluaran (amber).
function drawCashflow(canvas, months) {
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 52, padR = 10, padT = 14, padB = 26;
  const iw = w - padL - padR, ih = h - padT - padB;
  const maxV = 13000000;
  const x = (i) => padL + (i / (months.length - 1)) * iw;
  const y = (v) => padT + ih - (v / maxV) * ih;
  ctx.clearRect(0, 0, w, h);
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = "#5b6b5e";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  // Garis grid + label sumbu Y (juta rupiah).
  for (let v = 0; v <= maxV; v += 2500000) {
    ctx.strokeStyle = "#e7e0cd";
    ctx.beginPath();
    ctx.moveTo(padL, y(v));
    ctx.lineTo(w - padR, y(v));
    ctx.stroke();
    ctx.fillText(v === 0 ? "0" : (v / 1000000) + " jt", padL - 6, y(v));
  }
  // Label bulan.
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  months.forEach((m, i) => {
    ctx.fillText(m.label.slice(0, 3), x(i), padT + ih + 7);
  });
  // Dua garis.
  const line = (key, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    months.forEach((m, i) => {
      if (i === 0) ctx.moveTo(x(i), y(m[key]));
      else ctx.lineTo(x(i), y(m[key]));
    });
    ctx.stroke();
    months.forEach((m, i) => {
      ctx.beginPath();
      ctx.arc(x(i), y(m[key]), 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });
  };
  line("income", "#166534");
  line("expense", "#d97706");
  // Legenda.
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#166534";
  ctx.fillRect(padL, 2, 12, 4);
  ctx.fillStyle = "#1c2b21";
  ctx.fillText("Pemasukan", padL + 16, 4);
  ctx.fillStyle = "#d97706";
  ctx.fillRect(padL + 96, 2, 12, 4);
  ctx.fillStyle = "#1c2b21";
  ctx.fillText("Pengeluaran", padL + 112, 4);
}

// Batang pemasukan vs pengeluaran per bulan (halaman laporan).
function drawMonthlyBars(canvas, months) {
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 52, padR = 8, padT = 12, padB = 26;
  const iw = w - padL - padR, ih = h - padT - padB;
  const maxV = 13000000;
  const y = (v) => padT + ih - (v / maxV) * ih;
  ctx.clearRect(0, 0, w, h);
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = "#5b6b5e";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let v = 0; v <= maxV; v += 2500000) {
    ctx.strokeStyle = "#e7e0cd";
    ctx.beginPath();
    ctx.moveTo(padL, y(v));
    ctx.lineTo(w - padR, y(v));
    ctx.stroke();
    ctx.fillText(v === 0 ? "0" : (v / 1000000) + " jt", padL - 6, y(v));
  }
  const slot = iw / months.length;
  const bw = Math.min(16, slot * 0.32);
  months.forEach((m, i) => {
    const cx = padL + slot * i + slot / 2;
    ctx.fillStyle = "#166534";
    ctx.fillRect(cx - bw - 2, y(m.income), bw, padT + ih - y(m.income));
    ctx.fillStyle = "#d97706";
    ctx.fillRect(cx + 2, y(m.expense), bw, padT + ih - y(m.expense));
    ctx.fillStyle = "#5b6b5e";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(m.label.slice(0, 3), cx, padT + ih + 7);
  });
  // Nilai di atas batang November (bulan berjalan).
  const nov = months[months.length - 1];
  const cx = padL + slot * (months.length - 1) + slot / 2;
  ctx.fillStyle = "#14532d";
  ctx.font = "700 11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText(fmtShort(nov.expense), cx + bw / 2 + 2, y(nov.expense) - 3);
  ctx.fillText(fmtShort(nov.income), cx - bw / 2 - 2, y(nov.income) - 3);
}
