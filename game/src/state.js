// Logika MISTERI WARUNG KOPI — murni, tanpa DOM/canvas, bisa diuji di Node.
// State: layar ('judul' | 'main' | 'selesai'), flag progres, inventaris, dialog,
// pilihan benda, jumlah klik, waktu mulai/selesai.
import { DIALOG, HOTSPOTS, INV_SLOTS } from './config.js';

export function newGameState() {
  return {
    layar: 'judul',
    radioHeard: false,
    hasKey: false,
    hasCoffee: false,
    drawerOpen: false,
    hasLetter: false,
    won: false,
    inventaris: [],       // array id benda, urutan didapat
    dipilih: null,        // id benda yang dipilih dari tas
    dialog: DIALOG.awal,
    klik: 0,
    mulaiMs: null,
    selesaiMs: null,
    suara: true,
  };
}

export function startGame(s) {
  s.layar = 'main';
  s.mulaiMs = Date.now();
  s.dialog = DIALOG.awal;
  return s;
}

function tambahBenda(s, id) {
  if (!s.inventaris.includes(id)) s.inventaris.push(id);
}

function aturDialog(s, d) { s.dialog = d; }

// Petunjuk dari Mbak Sari sesuai progres.
export function petunjuk(s) {
  if (!s.radioHeard) return DIALOG.petunjukRadio;
  if (!s.hasKey) return DIALOG.petunjukKucing;
  if (!s.hasCoffee) return DIALOG.petunjukKopi;
  if (!s.drawerOpen) return DIALOG.petunjukLaci;
  if (!s.hasLetter) return DIALOG.petunjukLaci;
  return DIALOG.petunjukSurat;
}

// Klik sebuah hotspot (id) saat layar 'main'.
// Mengembalikan { aksi } — aksi: 'dialog' | 'dapat' | 'buka' | 'menang' | 'petunjuk' | 'pilih' | 'batal'.
export function klikHotspot(s, id) {
  if (s.layar !== 'main' || s.won) return { aksi: 'abaikan' };
  s.klik++;
  switch (id) {
    case 'radio':
      if (!s.radioHeard) { s.radioHeard = true; aturDialog(s, DIALOG.radio); return { aksi: 'dapat' }; }
      aturDialog(s, DIALOG.radioLagi); return { aksi: 'dialog' };
    case 'kucing':
      if (s.hasKey) { aturDialog(s, DIALOG.kucingLagi); return { aksi: 'dialog' }; }
      if (!s.radioHeard) { aturDialog(s, DIALOG.kucingTidur); return { aksi: 'dialog' }; }
      s.hasKey = true; tambahBenda(s, 'kunci');
      aturDialog(s, DIALOG.kunciDapat); return { aksi: 'dapat' };
    case 'teko':
      if (s.hasCoffee) { aturDialog(s, DIALOG.kopiLagi); return { aksi: 'dialog' }; }
      s.hasCoffee = true; tambahBenda(s, 'kopi');
      aturDialog(s, DIALOG.kopiDapat); return { aksi: 'dapat' };
    case 'laci':
      if (s.drawerOpen) { aturDialog(s, DIALOG.laciTerbuka); return { aksi: 'dialog' }; }
      if (s.dipilih === 'kunci') {
        s.drawerOpen = true; s.hasLetter = true; s.dipilih = null;
        tambahBenda(s, 'surat');
        aturDialog(s, DIALOG.laciBuka); return { aksi: 'buka' };
      }
      if (s.hasKey) { aturDialog(s, DIALOG.laciButuhKunci); return { aksi: 'dialog' }; }
      aturDialog(s, DIALOG.laciTerkunci); return { aksi: 'dialog' };
    case 'mbak':
      if (s.hasLetter) {
        if (s.dipilih === 'surat') {
          s.won = true; s.dipilih = null; s.selesaiMs = Date.now();
          s.layar = 'selesai';
          aturDialog(s, DIALOG.menang); return { aksi: 'menang' };
        }
        aturDialog(s, DIALOG.suratButuhPilih); return { aksi: 'dialog' };
      }
      aturDialog(s, petunjuk(s)); return { aksi: 'petunjuk' };
    default:
      aturDialog(s, DIALOG.acak); return { aksi: 'dialog' };
  }
}

// Klik di area kosong adegan.
export function klikKosong(s) {
  if (s.layar !== 'main' || s.won) return { aksi: 'abaikan' };
  s.klik++;
  s.dipilih = null;
  aturDialog(s, DIALOG.acak);
  return { aksi: 'dialog' };
}

// Klik slot inventaris (indeks 0..2). Memilih / membatalkan pilihan benda.
export function klikSlot(s, idx) {
  if (s.layar !== 'main' || s.won) return { aksi: 'abaikan' };
  const id = s.inventaris[idx];
  if (!id) return { aksi: 'abaikan' };
  s.klik++;
  if (s.dipilih === id) {
    s.dipilih = null;
    aturDialog(s, DIALOG.batalPilih);
    return { aksi: 'batal' };
  }
  s.dipilih = id;
  if (id === 'kunci') aturDialog(s, DIALOG.pilihKunci);
  else if (id === 'kopi') aturDialog(s, DIALOG.pilihKopi);
  else if (id === 'surat') aturDialog(s, DIALOG.pilihSurat);
  return { aksi: 'pilih' };
}

// Cari hotspot di koordinat (x, y) — kembalikan id atau null.
export function hotspotDi(x, y) {
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h.id;
  }
  return null;
}

// Cari slot inventaris di koordinat (x, y) — kembalikan indeks atau -1.
export function slotDi(x, y) {
  for (let i = 0; i < INV_SLOTS.length; i++) {
    const sl = INV_SLOTS[i];
    if (x >= sl.x && x <= sl.x + sl.w && y >= sl.y && y <= sl.y + sl.h) return i;
  }
  return -1;
}

export function waktuMainMs(s) {
  if (s.mulaiMs == null) return 0;
  const akhir = s.selesaiMs ?? Date.now();
  return Math.max(0, akhir - s.mulaiMs);
}

export function formatWaktu(ms) {
  const dtk = Math.floor(ms / 1000);
  const m = Math.floor(dtk / 60);
  const d = dtk % 60;
  return m > 0 ? `${m}:${String(d).padStart(2, '0')}` : `${d} detik`;
}

// Progres 0..5 untuk penanda langkah di layar.
export function langkah(s) {
  let n = 0;
  if (s.radioHeard) n++;
  if (s.hasKey) n++;
  if (s.hasCoffee) n++;
  if (s.drawerOpen) n++;
  if (s.won) n++;
  return n;
}
