[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Harwansyah/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Harwansyah/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# MISTERI WARUNG KOPI

Game point and click Bahasa Indonesia untuk bounty make.fun
**"Make the best point and click game"** (`best-point-and-click-game-20261206-2000`).
Main offline di browser desktop dari file statisnya sendiri — tanpa build,
tanpa jaringan, tanpa library.

## Gamenya

Sore hari di sebuah warung kopi pinggir jalan. Mbak Sari, pemilik warung,
kehilangan surat lama yang sangat berharga — dan warungnya menyimpan misteri.
Klik benda-benda di warung, kumpulkan petunjuk, buka laci yang terkunci, dan
kembalikan surat itu ke tangan yang berhak.

Adegan yang dilukis: warung kopi saat senja, Mbak Sari di balik meja,
teko kopi mengepul di atas kompor, radio tua di rak, dan si Oren si kucing
yang tidur di atas bantalnya.

## Cara main

Buka `game/index.html` di browser desktop (atau jalankan server statis di folder
`game/`, mis. `python3 -m http.server`, lalu buka http://localhost:8000).

- **Klik benda** — teko, radio, laci, kucing, dan Mbak Sari semuanya bisa diklik
- **Klik benda di tas** — pilih benda dari tas inventaris, lalu klik tempat
  untuk menggunakannya (mis. pilih kunci, lalu klik laci)
- **Arahkan mouse** — benda yang bisa diklik akan menyala dan menampilkan nama

## Alur misteri

1. Dengarkan **radio tua** — ada petunjuk tersembunyi di lagunya.
2. Periksa **si Oren** si kucing — kuncinya ada di bawah bantalnya.
3. Ambil **kopi tubruk** dari teko yang mengepul.
4. Buka **laci terkunci** dengan kunci dari tasmu.
5. Berikan **surat lama** itu ke **Mbak Sari** — misteri terpecahkan!

Klik Mbak Sari kapan saja untuk petunjuk langkah berikutnya. Skor dihitung
dari waktu dan jumlah klik — semakin sedikit klik, semakin rapi kerjamu.

## Suara

Semua suara disintesis dengan WebAudio (tanpa file suara): klik, ambil benda,
buka kunci, dan jingle kemenangan. Tombol suara di pojok kanan atas.

## Struktur

- `game/index.html` — halaman game (canvas 1280x720)
- `game/src/config.js` — hotspot, dialog, dan warna adegan
- `game/src/state.js` — logika game (state + aksi, bisa diuji tanpa browser)
- `game/src/render.js` — semua gambar adegan di canvas
- `game/src/sound.js` — suara WebAudio
- `game/src/shots.js` — adegan panggung untuk screenshot (`?shot=start|play|end`)
- `game/src/main.js` — bootstrap, input mouse, dan loop gambar
- `main.ts` — entrypoint: menyalin `game/` + `screenshots/` dan menulis
  `dossier.json` lewat `vendor/makefun-game.ts`
- `screenshots/` — 3 screenshot asli dari kode game di headless Chromium

## Lisensi

MIT — lihat `LICENSE`.
