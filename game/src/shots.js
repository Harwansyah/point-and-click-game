// Adegan panggung untuk screenshot (?shot=start|play|end).
// Menata state game jadi tampilan tetap yang mudah dibaca juri:
// start = layar judul + cara main,
// play = ronde berjalan: radio sudah didengar, kunci + kopi di tas,
//        dialog mengarah ke laci, hotspot terlihat, strip tas berisi 2 benda,
// end = misteri terpecahkan.
import { startGame } from './state.js';
import { DIALOG } from './config.js';

export function stagePlay(state) {
  startGame(state, 1);
  state.radioHeard = true;
  state.hasKey = true;
  state.hasCoffee = true;
  state.inventaris = ['kunci', 'kopi'];
  state.dipilih = 'kunci';
  state.dialog = { p: 'Mbak Sari', t: 'Kuncinya sudah di tangan, kopinya sudah diseduh. Sekarang buka laci itu — pilih kunci di tasmu, lalu klik laci di bawah meja!' };
  state.klik = 7;
  state.mulaiMs = Date.now() - 95000;
  state.layar = 'main';
  return state;
}

export function stageEnd(state) {
  stagePlay(state);
  state.drawerOpen = true;
  state.hasLetter = true;
  state.inventaris = ['kunci', 'kopi', 'surat'];
  state.dipilih = null;
  state.won = true;
  state.dialog = DIALOG.menang;
  state.klik = 11;
  state.mulaiMs = Date.now() - 152000;
  state.selesaiMs = Date.now();
  state.layar = 'selesai';
  return state;
}

export function stageShot(shot, state) {
  if (shot === 'play') return stagePlay(state);
  if (shot === 'end') return stageEnd(state);
  return state; // 'start' atau lainnya: layar judul biasa
}
