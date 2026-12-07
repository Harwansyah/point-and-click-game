// Bootstrap MISTERI WARUNG KOPI: input mouse, loop gambar, mode ?shot=.
import { W, H, HOTSPOTS, BTN_MULAI, BTN_LAGI, BTN_SUARA } from './config.js';
import { newGameState, startGame, klikHotspot, klikKosong, klikSlot, hotspotDi, slotDi } from './state.js';
import { render } from './render.js';
import { Suara } from './sound.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = newGameState();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const shotMode = shot === 'start' || shot === 'play' || shot === 'end';
if (shotMode) document.body.classList.add('shot');
let hover = null;
// Waktu animasi tetap di mode shot agar screenshot deterministik.
const TETAP_T = 1600;

if (shotMode) stageShot(shot, state);

function suaraUntuk(aksi) {
  if (!state.suara) return;
  if (aksi === 'dapat') Suara.dapat();
  else if (aksi === 'buka') Suara.buka();
  else if (aksi === 'menang') Suara.menang();
  else if (aksi === 'dialog' || aksi === 'petunjuk' || aksi === 'pilih') Suara.klik();
}

function posisi(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (W / r.width),
    y: (e.clientY - r.top) * (H / r.height),
  };
}

function diDalam(p, b) {
  return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
}

function hoverDi(p) {
  if (state.layar === 'judul') {
    if (diDalam(p, BTN_MULAI)) return { type: 'button', id: 'mulai' };
    return null;
  }
  if (state.layar === 'selesai') {
    if (diDalam(p, BTN_LAGI)) return { type: 'button', id: 'lagi' };
    return null;
  }
  if (diDalam(p, BTN_SUARA)) return { type: 'button', id: 'suara' };
  const si = slotDi(p.x, p.y);
  if (si >= 0 && state.inventaris[si]) return { type: 'slot', index: si };
  const hid = hotspotDi(p.x, p.y);
  if (hid) return { type: 'hotspot', id: hid, x: p.x, y: p.y };
  return null;
}

canvas.addEventListener('mousemove', (e) => {
  const p = posisi(e);
  hover = hoverDi(p);
  canvas.style.cursor = hover ? 'pointer' : 'default';
});

canvas.addEventListener('click', (e) => {
  const p = posisi(e);
  if (state.layar === 'judul') {
    if (diDalam(p, BTN_MULAI)) {
      startGame(state);
      suaraUntuk('dialog');
    }
    return;
  }
  if (state.layar === 'selesai') {
    if (diDalam(p, BTN_LAGI)) {
      const s2 = newGameState();
      Object.assign(state, s2);
      startGame(state);
      suaraUntuk('dialog');
    }
    return;
  }
  if (diDalam(p, BTN_SUARA)) {
    state.suara = !state.suara;
    if (state.suara) Suara.klik();
    return;
  }
  const si = slotDi(p.x, p.y);
  if (si >= 0) {
    suaraUntuk(klikSlot(state, si).aksi);
    return;
  }
  const hid = hotspotDi(p.x, p.y);
  if (hid) {
    if (hid === 'radio') { const r = klikHotspot(state, hid); if (state.suara) Suara.radio(); else suaraUntuk(r.aksi); }
    else suaraUntuk(klikHotspot(state, hid).aksi);
    return;
  }
  suaraUntuk(klikKosong(state).aksi);
});

// Keyboard: Esc membatalkan pilihan benda.
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.dipilih) {
    state.dipilih = null;
    if (state.suara) Suara.klik();
  }
});

function loop(t) {
  const waktu = shotMode ? TETAP_T : t;
  render(ctx, state, hover, waktu);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
