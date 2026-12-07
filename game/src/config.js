// Konstanta adegan & dialog MISTERI WARUNG KOPI.
// Semua koordinat dalam ruang canvas 1280x720.
export const W = 1280;
export const H = 720;

// Area layar
export const SCENE_H = 520;      // adegan: y 0..520
export const DIALOG_Y = 530;     // kotak dialog: y 530..640
export const DIALOG_H = 110;
export const INV_Y = 650;        // strip inventaris: y 650..710
export const INV_H = 60;

// Hotspot: { id, label, x, y, w, h } — persegi klik di adegan.
export const HOTSPOTS = [
  { id: 'teko',   label: 'Teko Kopi',     x: 120, y: 360, w: 170, h: 140 },
  { id: 'kucing', label: 'Si Oren',       x: 360, y: 430, w: 170, h: 90 },
  { id: 'laci',   label: 'Laci Terkunci', x: 560, y: 470, w: 160, h: 50 },
  { id: 'mbak',   label: 'Mbak Sari',     x: 830, y: 280, w: 160, h: 240 },
  { id: 'radio',  label: 'Radio Tua',     x: 1000, y: 150, w: 180, h: 130 },
];

// Benda inventaris: { id, nama, warna }
export const ITEMS = {
  kunci: { id: 'kunci', nama: 'Kunci Laci',  warna: '#d9a441' },
  kopi:  { id: 'kopi',  nama: 'Kopi Tubruk', warna: '#6b4226' },
  surat: { id: 'surat', nama: 'Surat Lama',  warna: '#f2e6c9' },
};

// Slot inventaris di strip bawah (3 slot).
export const INV_SLOTS = [
  { x: 150, y: INV_Y + 4, w: 150, h: INV_H - 8 },
  { x: 310, y: INV_Y + 4, w: 150, h: INV_H - 8 },
  { x: 470, y: INV_Y + 4, w: 150, h: INV_H - 8 },
];

// Tombol layar judul / akhir.
export const BTN_MULAI = { x: 490, y: 560, w: 300, h: 64 };
export const BTN_LAGI = { x: 490, y: 560, w: 300, h: 64 };
export const BTN_SUARA = { x: 1150, y: 14, w: 116, h: 34 };

// Dialog: { pembicara, teks }
export const DIALOG = {
  awal: { p: 'Mbak Sari', t: 'Selamat sore! Warungku lagi ada misteri… surat lama Bapak hilang entah ke mana. Bantu aku cari, ya? Klik benda-benda di warung ini.' },
  radio: { p: 'Radio Tua', t: '♫ …di bawah bantal si Oren, ada yang berkilau… ♫ Lagu lama ini seperti memberi petunjuk!' },
  radioLagi: { p: 'Radio Tua', t: '♫ …di bawah bantal si Oren, ada yang berkilau… ♫' },
  kucingTidur: { p: 'Si Oren', t: 'Miauw… (Si Oren tidur nyenyak di atas bantalnya. Coba dengarkan radio dulu — siapa tahu ada petunjuk.)' },
  kunciDapat: { p: 'Narasi', t: 'Si Oren menguap dan bergeser… di bawah bantalnya ada KUNCI LACI kecil yang berkarat! Masuk ke tasmu.' },
  kucingLagi: { p: 'Si Oren', t: 'Miauw. (Si Oren kembali tidur. Kuncinya sudah di tanganmu.)' },
  kopiDapat: { p: 'Narasi', t: 'Kau tuang kopi tubruk panas ke gelas. Harumnya mantap! KOPI TUBRUK masuk ke tasmu.' },
  kopiLagi: { p: 'Narasi', t: 'Tekonya masih mengepul. Kopimu sudah di tas.' },
  laciTerkunci: { p: 'Narasi', t: 'Laci ini terkunci rapat. Butuh kunci kecil untuk membukanya.' },
  laciButuhKunci: { p: 'Narasi', t: 'Kuncinya sudah ada di tasmu — klik KUNCI LACI di tas bawah, lalu klik laci ini.' },
  laciBuka: { p: 'Narasi', t: 'KLIK! Laci terbuka… di dalamnya ada SURAT LAMA berdebu, bertuliskan nama Bapak. Masuk ke tasmu.' },
  laciTerbuka: { p: 'Narasi', t: 'Lacinya sudah terbuka. Suratnya sudah kau ambil.' },
  suratButuhPilih: { p: 'Mbak Sari', t: 'Surat itu… itu surat Bapak! Klik SURAT LAMA di tasmu dulu, lalu klik aku.' },
  menang: { p: 'Mbak Sari', t: 'Ini… ini surat dari Bapak! Terima kasih, kamu memang hebat. Kopi hari ini gratis — untuk penemu misteri warung kopi!' },
  petunjukRadio: { p: 'Mbak Sari', t: 'Coba dengarkan radio tua di rak itu — lagu-lagu lama kadang menyimpan petunjuk.' },
  petunjukKucing: { p: 'Mbak Sari', t: 'Radio bilang kunci ada di bawah bantal si Oren. Kucing oren itu tidur di kursi dekat meja.' },
  petunjukKopi: { p: 'Mbak Sari', t: 'Kuncinya sudah dapat! Sekarang ambil kopi tubruk dari teko — pelanggan pertama sebentar lagi datang.' },
  petunjukLaci: { p: 'Mbak Sari', t: 'Pilih KUNCI LACI di tasmu, lalu klik laci di bawah meja.' },
  petunjukSurat: { p: 'Mbak Sari', t: 'Suratnya ketemu! Klik SURAT LAMA di tasmu, lalu klik aku.' },
  acak: { p: 'Narasi', t: 'Tidak ada yang terjadi. Coba klik benda lain — teko, radio, laci, atau si Oren.' },
  pilihKunci: { p: 'Narasi', t: 'Kunci Laci dipilih. Sekarang klik laci di bawah meja.' },
  pilihKopi: { p: 'Narasi', t: 'Kopi Tubruk dipilih. Mungkin ada yang haus?' },
  pilihSurat: { p: 'Narasi', t: 'Surat Lama dipilih. Berikan pada Mbak Sari.' },
  batalPilih: { p: 'Narasi', t: 'Benda dikembalikan ke tas.' },
};

// Warna adegan
export const WARNA = {
  langitAtas: '#2e1a4f',
  langitTengah: '#b34a5e',
  langitBawah: '#e8804a',
  dinding: '#7a4a2b',
  dindingGelap: '#5e3620',
  kayu: '#8a5a33',
  kayuGelap: '#6b4423',
  meja: '#a06a3b',
  mejaGelap: '#7d4f27',
  atap: '#c94f43',
  atapGelap: '#a83d33',
  krem: '#f7ead0',
  teks: '#2b1a12',
  dialogBg: 'rgba(255, 248, 230, 0.97)',
  dialogBorder: '#8a5a33',
  invBg: 'rgba(43, 26, 18, 0.92)',
  invSlot: '#f7ead0',
};
