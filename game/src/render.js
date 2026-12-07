// Semua gambar MISTERI WARUNG KOPI di canvas 1280x720.
import { W, H, SCENE_H, DIALOG_Y, DIALOG_H, INV_Y, INV_H, HOTSPOTS, ITEMS, INV_SLOTS, BTN_MULAI, BTN_LAGI, BTN_SUARA, WARNA } from './config.js';
import { langkah, formatWaktu, waktuMainMs } from './state.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function teksBungkus(ctx, teks, x, y, lebarMax, tinggiBaris) {
  const kata = teks.split(' ');
  let baris = '';
  let yy = y;
  for (const k of kata) {
    const uji = baris ? baris + ' ' + k : k;
    if (ctx.measureText(uji).width > lebarMax && baris) {
      ctx.fillText(baris, x, yy);
      baris = k;
      yy += tinggiBaris;
    } else baris = uji;
  }
  ctx.fillText(baris, x, yy);
  return yy;
}

function elips(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ---- Adegan ----
function gambarLangit(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, WARNA.langitAtas);
  g.addColorStop(0.55, WARNA.langitTengah);
  g.addColorStop(1, WARNA.langitBawah);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, SCENE_H);
  // Matahari senja
  ctx.fillStyle = '#ffd27d';
  elips(ctx, 1080, 120, 52, 52);
  ctx.fillStyle = 'rgba(255, 210, 125, 0.25)';
  elips(ctx, 1080, 120, 78, 78);
  // Siluet rumah & pohon
  ctx.fillStyle = '#3a2140';
  ctx.fillRect(0, 300, 220, 220);
  ctx.beginPath(); ctx.moveTo(0, 300); ctx.lineTo(110, 240); ctx.lineTo(220, 300); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2c1830';
  elips(ctx, 90, 250, 70, 60);
  ctx.fillRect(80, 250, 18, 270);
  ctx.fillStyle = '#3a2140';
  ctx.fillRect(1180, 330, 100, 190);
  ctx.beginPath(); ctx.moveTo(1180, 330); ctx.lineTo(1230, 285); ctx.lineTo(1280, 330); ctx.closePath(); ctx.fill();
  // Lampu gantung warna-warni
  const lampu = ['#ffd27d', '#ff8fa3', '#9be8ff', '#c9f29b'];
  ctx.strokeStyle = '#2b1a12';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 60); ctx.quadraticCurveTo(640, 130, 1280, 60); ctx.stroke();
  for (let i = 0; i < 13; i++) {
    const x = 50 + i * 100;
    const y = 60 + Math.sin((x / 1280) * Math.PI) * 52;
    const nyala = 0.75 + 0.25 * Math.sin(t / 300 + i * 1.7);
    ctx.fillStyle = lampu[i % 4];
    ctx.globalAlpha = nyala;
    elips(ctx, x, y + 14, 9, 11);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#2b1a12';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 6); ctx.stroke();
  }
}

function gambarWarung(ctx, t, s) {
  // Dinding warung
  ctx.fillStyle = WARNA.dinding;
  ctx.fillRect(60, 170, 1160, 350);
  ctx.fillStyle = WARNA.dindingGelap;
  ctx.fillRect(60, 170, 1160, 14);
  // Papan kayu vertikal
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 3;
  for (let x = 140; x < 1220; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 184); ctx.lineTo(x, 520); ctx.stroke();
  }
  // Atap awning garis-garis
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 === 0 ? WARNA.atap : WARNA.krem;
    ctx.beginPath();
    ctx.moveTo(60 + i * 76, 170);
    ctx.lineTo(60 + (i + 1) * 76, 170);
    ctx.lineTo(60 + (i + 1) * 76 - 18, 120);
    ctx.lineTo(60 + i * 76 - 18, 120);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = WARNA.atapGelap;
  ctx.fillRect(42, 112, 1196, 12);
  // Rak kanan + toples
  ctx.fillStyle = WARNA.kayuGelap;
  ctx.fillRect(990, 280, 190, 12);
  ctx.fillRect(990, 380, 190, 12);
  const toples = ['#e8b64c', '#7fb069', '#d95f4b', '#5b8dd9'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = toples[i];
    rr(ctx, 1000 + i * 46, 236, 34, 44, 6);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(1004 + i * 46, 240, 8, 36);
    ctx.fillStyle = WARNA.kayuGelap;
    ctx.fillRect(1000 + i * 46, 228, 34, 10);
  }
  // Radio tua di rak atas (hotspot)
  ctx.fillStyle = '#4a2f1d';
  rr(ctx, 1010, 160, 160, 90, 10);
  ctx.fill();
  ctx.fillStyle = '#c9a35c';
  rr(ctx, 1020, 170, 140, 70, 8);
  ctx.fill();
  ctx.fillStyle = '#2b1a12';
  elips(ctx, 1050, 205, 24, 24);
  ctx.fillStyle = '#f7ead0';
  elips(ctx, 1050, 205, 18, 18);
  ctx.fillStyle = '#2b1a12';
  elips(ctx, 1120, 205, 16, 16);
  ctx.fillStyle = '#e8b64c';
  ctx.fillRect(1096, 176, 48, 8);
  // Antena radio
  ctx.strokeStyle = '#2b1a12';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1150, 165); ctx.lineTo(1185, 120); ctx.stroke();
  // Gelombang suara saat radio didengar
  if (s.radioHeard) {
    ctx.strokeStyle = '#ffd27d';
    ctx.lineWidth = 3;
    const a = 6 + 3 * Math.sin(t / 200);
    ctx.beginPath(); ctx.arc(1185, 120, a + 8, -0.6, 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(1185, 120, a + 18, -0.6, 0.9); ctx.stroke();
  }
  // Kompor + teko (hotspot kiri)
  ctx.fillStyle = '#3a3a3a';
  rr(ctx, 130, 440, 150, 60, 8);
  ctx.fill();
  ctx.fillStyle = '#d95f4b';
  elips(ctx, 205, 445, 26, 10);
  ctx.fillStyle = '#c9c9c9';
  elips(ctx, 205, 430, 42, 26);
  ctx.fillStyle = '#8a8a8a';
  rr(ctx, 168, 400, 74, 34, 10);
  ctx.fill();
  ctx.fillStyle = '#5b5b5b';
  ctx.beginPath(); ctx.moveTo(240, 408); ctx.quadraticCurveTo(272, 415, 258, 440); ctx.lineTo(246, 436); ctx.quadraticCurveTo(254, 418, 240, 416); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a3a3a';
  ctx.fillRect(200, 386, 10, 16);
  elips(ctx, 205, 384, 12, 5);
  // Uap teko
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const yy = 372 - ((t / 22 + i * 26) % 78);
    const xx = 205 + Math.sin((t / 300) + i * 2) * 7;
    ctx.globalAlpha = 0.75 * (1 - (372 - yy) / 90);
    ctx.beginPath(); ctx.moveTo(xx, yy + 12); ctx.quadraticCurveTo(xx + 8, yy + 4, xx, yy - 6); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Api kompor
  ctx.fillStyle = '#ff9d2e';
  ctx.beginPath(); ctx.moveTo(185, 448); ctx.quadraticCurveTo(195, 428, 205, 448); ctx.quadraticCurveTo(215, 428, 225, 448); ctx.closePath(); ctx.fill();
  // Kursi + si Oren (hotspot)
  ctx.fillStyle = WARNA.kayuGelap;
  ctx.fillRect(390, 470, 120, 12);
  ctx.fillRect(400, 482, 10, 38);
  ctx.fillRect(490, 482, 10, 38);
  // Bantal
  ctx.fillStyle = s.hasKey ? '#e8b64c' : '#c94f43';
  rr(ctx, 385, 448, 130, 26, 10);
  ctx.fill();
  // Kucing oren
  const ekor = Math.sin(t / 350) * 8;
  ctx.strokeStyle = '#e8804a';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(380, 452); ctx.quadraticCurveTo(350, 440, 358, 415 + ekor); ctx.stroke();
  ctx.fillStyle = '#e8804a';
  elips(ctx, 440, 436, 46, 22);
  elips(ctx, 482, 428, 22, 20);
  ctx.beginPath(); ctx.moveTo(468, 412); ctx.lineTo(472, 396); ctx.lineTo(482, 410); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(488, 410); ctx.lineTo(496, 394); ctx.lineTo(500, 412); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2b1a12';
  elips(ctx, 488, 426, 2.5, 3);
  ctx.fillStyle = '#fff';
  elips(ctx, 489, 425, 1, 1.5);
  // Meja / counter
  ctx.fillStyle = WARNA.meja;
  ctx.fillRect(60, 470, 1160, 50);
  ctx.fillStyle = WARNA.mejaGelap;
  ctx.fillRect(60, 470, 1160, 8);
  ctx.fillStyle = WARNA.kayuGelap;
  ctx.fillRect(60, 520, 1160, 0);
  // Gelas kopi di meja
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  rr(ctx, 700, 428, 34, 42, 4);
  ctx.fill();
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(704, 440, 26, 26);
  // Laci di bawah meja (hotspot)
  ctx.fillStyle = s.drawerOpen ? '#a8875e' : WARNA.kayu;
  rr(ctx, 565, 476, 150, 40, 6);
  ctx.fill();
  ctx.strokeStyle = WARNA.kayuGelap;
  ctx.lineWidth = 3;
  rr(ctx, 565, 476, 150, 40, 6);
  ctx.stroke();
  if (s.drawerOpen) {
    ctx.fillStyle = '#3a2415';
    ctx.fillRect(575, 482, 130, 28);
    ctx.fillStyle = WARNA.krem;
    ctx.fillRect(600, 488, 80, 16);
  } else {
    ctx.fillStyle = '#d9a441';
    elips(ctx, 640, 496, 9, 9);
    ctx.fillStyle = '#2b1a12';
    elips(ctx, 640, 496, 3.5, 3.5);
  }
  // Mbak Sari (hotspot) — di balik meja
  const bob = Math.sin(t / 500) * 3;
  const mx = 910, my = 300 + bob;
  // Badan kebaya
  ctx.fillStyle = '#7a2e4d';
  ctx.beginPath(); ctx.moveTo(mx - 62, 470); ctx.quadraticCurveTo(mx - 58, 380, mx - 30, 360); ctx.lineTo(mx + 30, 360); ctx.quadraticCurveTo(mx + 58, 380, mx + 62, 470); ctx.closePath(); ctx.fill();
  // Selendang
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath(); ctx.moveTo(mx - 30, 362); ctx.lineTo(mx + 6, 470); ctx.lineTo(mx - 6, 470); ctx.lineTo(mx - 42, 368); ctx.closePath(); ctx.fill();
  // Lengan
  ctx.strokeStyle = '#7a2e4d';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mx - 42, 380); ctx.quadraticCurveTo(mx - 78, 420, mx - 66, 462); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mx + 42, 380); ctx.quadraticCurveTo(mx + 78, 420, mx + 66, 462); ctx.stroke();
  // Leher + kepala
  ctx.fillStyle = '#f0c297';
  ctx.fillRect(mx - 12, 330, 24, 34);
  elips(ctx, mx, my, 42, 46);
  // Rambut + sanggul
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath(); ctx.arc(mx, my - 8, 44, Math.PI, 0); ctx.fill();
  elips(ctx, mx, my - 48, 20, 16);
  ctx.fillStyle = '#e8b64c';
  elips(ctx, mx, my - 48, 7, 5);
  // Wajah
  ctx.fillStyle = '#2b1a12';
  elips(ctx, mx - 15, my - 2, 3.5, 4.5);
  elips(ctx, mx + 15, my - 2, 3.5, 4.5);
  ctx.strokeStyle = '#2b1a12';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(mx, my + 12, 12, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(255,120,120,0.45)';
  elips(ctx, mx - 26, my + 10, 8, 5);
  elips(ctx, mx + 26, my + 10, 8, 5);
  // Celemek
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.moveTo(mx - 34, 400); ctx.lineTo(mx + 34, 400); ctx.lineTo(mx + 26, 470); ctx.lineTo(mx - 26, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c94f43';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG KOPI', mx, 445);
}

// ---- Sorotan hotspot ----
function gambarSorotan(ctx, hover) {
  if (!hover || hover.type !== 'hotspot') return;
  const h = HOTSPOTS.find((x) => x.id === hover.id);
  if (!h) return;
  ctx.save();
  ctx.strokeStyle = '#ffd27d';
  ctx.lineWidth = 4;
  ctx.shadowColor = '#ffd27d';
  ctx.shadowBlur = 18;
  rr(ctx, h.x - 6, h.y - 6, h.w + 12, h.h + 12, 12);
  ctx.stroke();
  ctx.restore();
  // Label nama benda
  ctx.font = 'bold 20px Georgia, serif';
  const tw = ctx.measureText(h.label).width;
  const lx = Math.max(8, Math.min(W - tw - 28, hover.x - tw / 2 - 14));
  const ly = Math.max(8, hover.y - 46);
  ctx.fillStyle = 'rgba(43, 26, 18, 0.92)';
  rr(ctx, lx, ly, tw + 28, 34, 8);
  ctx.fill();
  ctx.fillStyle = '#ffd27d';
  ctx.textAlign = 'center';
  ctx.fillText(h.label, lx + (tw + 28) / 2, ly + 23);
  ctx.textAlign = 'left';
}

function gambarDialog(ctx, s) {
  ctx.fillStyle = WARNA.dialogBg;
  rr(ctx, 30, DIALOG_Y, W - 60, DIALOG_H, 14);
  ctx.fill();
  ctx.strokeStyle = WARNA.dialogBorder;
  ctx.lineWidth = 3;
  rr(ctx, 30, DIALOG_Y, W - 60, DIALOG_H, 14);
  ctx.stroke();
  // Nama pembicara
  ctx.fillStyle = '#7a2e4d';
  rr(ctx, 48, DIALOG_Y - 14, 190, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(s.dialog.p, 62, DIALOG_Y + 7);
  // Teks dialog
  ctx.fillStyle = WARNA.teks;
  ctx.font = '20px Georgia, serif';
  teksBungkus(ctx, s.dialog.t, 56, DIALOG_Y + 44, W - 140, 28);
  // Penanda langkah 1..5
  const n = langkah(s);
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = '#7a2e4d';
  ctx.fillText('Petunjuk: ' + n + '/5', W - 170, DIALOG_Y + 12);
}

function gambarItem(ctx, id, x, y, w, h) {
  const it = ITEMS[id];
  ctx.fillStyle = it.warna;
  if (id === 'kunci') {
    ctx.strokeStyle = '#8a6d1f';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x + 22, y + h / 2, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 32, y + h / 2); ctx.lineTo(x + 52, y + h / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 46, y + h / 2); ctx.lineTo(x + 46, y + h / 2 + 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 52, y + h / 2); ctx.lineTo(x + 52, y + h / 2 + 9); ctx.stroke();
  } else if (id === 'kopi') {
    ctx.fillStyle = '#f7ead0';
    rr(ctx, x + 14, y + 8, 36, 36, 4);
    ctx.fill();
    ctx.strokeStyle = '#8a6d4b';
    ctx.lineWidth = 2;
    rr(ctx, x + 14, y + 8, 36, 36, 4);
    ctx.stroke();
    ctx.fillStyle = '#4a2c14';
    ctx.fillRect(x + 18, y + 28, 28, 12);
    ctx.strokeStyle = '#f7ead0';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x + 54, y + 26, 8, -1.2, 1.2); ctx.stroke();
  } else if (id === 'surat') {
    ctx.fillStyle = '#f2e6c9';
    rr(ctx, x + 12, y + 8, 44, 36, 3);
    ctx.fill();
    ctx.strokeStyle = '#b09a6a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 20, y + 20); ctx.lineTo(x + 48, y + 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 20, y + 28); ctx.lineTo(x + 48, y + 28); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 20, y + 36); ctx.lineTo(x + 38, y + 36); ctx.stroke();
    ctx.fillStyle = '#c94f43';
    elips(ctx, x + 46, y + 14, 6, 6);
  }
}

function gambarInventaris(ctx, s, hover) {
  ctx.fillStyle = WARNA.invBg;
  ctx.fillRect(0, INV_Y, W, INV_H);
  ctx.fillStyle = '#ffd27d';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Tas:', 30, INV_Y + 38);
  INV_SLOTS.forEach((sl, i) => {
    const id = s.inventaris[i];
    const dipilih = s.dipilih && id === s.dipilih;
    ctx.fillStyle = dipilih ? '#ffe9a8' : WARNA.invSlot;
    rr(ctx, sl.x, sl.y, sl.w, sl.h, 8);
    ctx.fill();
    if (dipilih) {
      ctx.strokeStyle = '#ffd27d';
      ctx.lineWidth = 4;
      rr(ctx, sl.x - 2, sl.y - 2, sl.w + 4, sl.h + 4, 10);
      ctx.stroke();
    } else if (hover && hover.type === 'slot' && hover.index === i && id) {
      ctx.strokeStyle = '#ffd27d';
      ctx.lineWidth = 3;
      rr(ctx, sl.x - 2, sl.y - 2, sl.w + 4, sl.h + 4, 10);
      ctx.stroke();
    }
    if (id) {
      gambarItem(ctx, id, sl.x + 6, sl.y + 2, 60, sl.h - 4);
      ctx.fillStyle = WARNA.teks;
      ctx.font = 'bold 15px Georgia, serif';
      ctx.fillText(ITEMS[id].nama, sl.x + 66, sl.y + 32);
    } else {
      ctx.fillStyle = 'rgba(43,26,18,0.4)';
      ctx.font = '16px Georgia, serif';
      ctx.fillText('(kosong)', sl.x + 18, sl.y + 32);
    }
  });
  // Tombol suara
  ctx.fillStyle = 'rgba(43, 26, 18, 0.85)';
  rr(ctx, BTN_SUARA.x, BTN_SUARA.y, BTN_SUARA.w, BTN_SUARA.h, 8);
  ctx.fill();
  ctx.fillStyle = '#ffd27d';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(s.suara ? '♪ Suara: ON' : '♪ Suara: OFF', BTN_SUARA.x + BTN_SUARA.w / 2, BTN_SUARA.y + 22);
  ctx.textAlign = 'left';
}

// ---- Layar judul & akhir ----
function gambarJudul(ctx, s, t, hover) {
  gambarLangit(ctx, t);
  gambarWarung(ctx, t, s);
  ctx.fillStyle = 'rgba(20, 8, 30, 0.55)';
  ctx.fillRect(0, 0, W, H);
  // Panel judul
  ctx.fillStyle = 'rgba(255, 248, 230, 0.97)';
  rr(ctx, 240, 90, 800, 470, 18);
  ctx.fill();
  ctx.strokeStyle = WARNA.dialogBorder;
  ctx.lineWidth = 4;
  rr(ctx, 240, 90, 800, 470, 18);
  ctx.stroke();
  ctx.fillStyle = '#7a2e4d';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MISTERI', 640, 180);
  ctx.fillText('WARUNG KOPI', 640, 250);
  ctx.fillStyle = WARNA.teks;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('Sebuah game point and click — cari surat lama Bapak', 640, 292);
  ctx.fillText('yang hilang di warung Mbak Sari.', 640, 322);
  // Cara main
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillStyle = '#7a2e4d';
  ctx.textAlign = 'left';
  ctx.fillText('Cara main:', 300, 370);
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = WARNA.teks;
  const baris = [
    '• Klik benda di warung: teko, radio, laci, si Oren, Mbak Sari.',
    '• Benda yang didapat masuk ke tas di bawah — klik untuk memilihnya,',
    '  lalu klik tempat untuk menggunakannya.',
    '• Klik Mbak Sari kapan saja untuk petunjuk langkah berikutnya.',
  ];
  let yy = 400;
  for (const b of baris) { ctx.fillText(b, 300, yy); yy += 28; }
  // Tombol mulai
  const hov = hover && hover.type === 'button' && hover.id === 'mulai';
  ctx.fillStyle = hov ? '#e8b64c' : '#c94f43';
  rr(ctx, BTN_MULAI.x, BTN_MULAI.y, BTN_MULAI.w, BTN_MULAI.h, 12);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('▶  MULAI', 640, BTN_MULAI.y + 42);
  ctx.textAlign = 'left';
}

function gambarAkhir(ctx, s, hover) {
  ctx.fillStyle = 'rgba(20, 8, 30, 0.6)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255, 248, 230, 0.97)';
  rr(ctx, 290, 110, 700, 430, 18);
  ctx.fill();
  ctx.strokeStyle = WARNA.dialogBorder;
  ctx.lineWidth = 4;
  rr(ctx, 290, 110, 700, 430, 18);
  ctx.stroke();
  ctx.fillStyle = '#7a2e4d';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MISTERI', 640, 200);
  ctx.fillText('TERPECAHKAN!', 640, 260);
  ctx.fillStyle = WARNA.teks;
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('Surat lama Bapak kembali ke tangan Mbak Sari.', 640, 310);
  ctx.fillText('Kopi hari ini gratis untukmu, penemu misteri!', 640, 340);
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillStyle = '#7a2e4d';
  ctx.fillText('Waktu: ' + formatWaktu(waktuMainMs(s)) + '   •   Klik: ' + s.klik, 640, 400);
  ctx.font = '20px Georgia, serif';
  ctx.fillStyle = WARNA.teks;
  ctx.fillText('Benda dikumpulkan: Kunci Laci, Kopi Tubruk, Surat Lama', 640, 440);
  const hov = hover && hover.type === 'button' && hover.id === 'lagi';
  ctx.fillStyle = hov ? '#e8b64c' : '#c94f43';
  rr(ctx, BTN_LAGI.x, BTN_LAGI.y, BTN_LAGI.w, BTN_LAGI.h, 12);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.fillText('↻  MAIN LAGI', 640, BTN_LAGI.y + 41);
  ctx.textAlign = 'left';
}

export function render(ctx, s, hover, t) {
  ctx.clearRect(0, 0, W, H);
  if (s.layar === 'judul') { gambarJudul(ctx, s, t, hover); return; }
  gambarLangit(ctx, t);
  gambarWarung(ctx, t, s);
  gambarSorotan(ctx, hover);
  gambarDialog(ctx, s);
  gambarInventaris(ctx, s, hover);
  if (s.layar === 'selesai') gambarAkhir(ctx, s, hover);
}
