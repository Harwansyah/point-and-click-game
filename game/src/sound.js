// Suara MISTERI WARUNG KOPI — disintesis WebAudio, tanpa file suara.
let actx = null;

function ctxAudio() {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
  }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}

function nada(freq, mulai, dur, tipe, vol) {
  const ac = ctxAudio();
  if (!ac) return;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = tipe;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, ac.currentTime + mulai);
  g.gain.linearRampToValueAtTime(vol, ac.currentTime + mulai + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + mulai + dur);
  o.connect(g).connect(ac.destination);
  o.start(ac.currentTime + mulai);
  o.stop(ac.currentTime + mulai + dur + 0.05);
}

export const Suara = {
  klik() { nada(660, 0, 0.08, 'sine', 0.12); },
  dapat() { nada(523, 0, 0.12, 'triangle', 0.16); nada(784, 0.09, 0.16, 'triangle', 0.16); },
  buka() { nada(220, 0, 0.07, 'square', 0.08); nada(330, 0.08, 0.1, 'square', 0.08); nada(523, 0.16, 0.14, 'triangle', 0.14); },
  radio() { nada(880, 0, 0.1, 'sine', 0.1); nada(659, 0.12, 0.1, 'sine', 0.1); nada(880, 0.24, 0.18, 'sine', 0.1); },
  menang() {
    [523, 659, 784, 1047].forEach((f, i) => nada(f, i * 0.13, 0.22, 'triangle', 0.18));
    nada(1319, 0.55, 0.4, 'triangle', 0.16);
  },
};
