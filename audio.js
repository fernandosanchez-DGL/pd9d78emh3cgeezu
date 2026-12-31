/* Sonido y música originales, sintetizados al momento (sin archivos) */
const SND = (() => {
  let ac, mas, mus, ruido, mudo = false, sig = 0, paso = 0, tema = null, reloj = null;
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  function abre() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); mas = ac.createGain(); mas.gain.value = mudo ? 0 : .85; const c = ac.createDynamicsCompressor(); mas.connect(c); c.connect(ac.destination);
    mus = ac.createGain(); mus.gain.value = .55; mus.connect(mas);
    const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; ruido = b;
    sig = ac.currentTime + .05; reloj = setInterval(avanza, 30);
  }
  function tono(t, f, dur, tipo, vol, f2, out) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g); g.connect(out || mas); o.start(t); o.stop(t + dur + .02);
  }
  function soplo(t, dur, vol, tipo, f, f2, out) {
    const s = ac.createBufferSource(), g = ac.createGain(), q = ac.createBiquadFilter(); s.buffer = ruido; s.loop = true; q.type = tipo; q.frequency.setValueAtTime(f, t); if (f2) q.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(q); q.connect(g); g.connect(out || mas); s.start(t, Math.random() * .8); s.stop(t + dur + .02);
  }
  const FX = {
    moneda: t => { tono(t, 988, .06, 'square', .07); tono(t + .06, 1319, .16, 'square', .07); },
    goma: t => tono(t, 720, .07, 'square', .1, 260), pelota: t => { tono(t, 260, .12, 'triangle', .35, 110); soplo(t, .05, .1, 'highpass', 2000); }, estrella: t => { tono(t, 900, .12, 'triangle', .16, 1500); tono(t, 1350, .1, 'sine', .08, 1900); }, luna: t => tono(t, 520, .16, 'sine', .22, 880),
    rafaga: t => { tono(t, 900, .05, 'square', .09, 300); soplo(t, .04, .12, 'highpass', 3000); }, chile: t => soplo(t, .12, .16, 'bandpass', 900, 300), rockola: t => { tono(t, 180, .22, 'sawtooth', .2, 90); tono(t, 270, .2, 'square', .08, 135); }, cohete: t => soplo(t, .3, .24, 'bandpass', 500, 2400),
    resorte: t => { tono(t, 180, .22, 'triangle', .3, 720); tono(t + .05, 360, .16, 'square', .06, 980); }, riel: t => soplo(t, .04, .1, 'bandpass', 2600), ola: t => soplo(t, 1.1, .32, 'lowpass', 400, 1800),
    salto: t => tono(t, 220, .13, 'square', .08, 480), golpe: t => tono(t, 200, .05, 'square', .06, 90), dolor: t => { tono(t, 420, .22, 'sawtooth', .2, 90); }, toma: t => [0, .06, .12].forEach((d, i) => tono(t + d, hz(76 + i * 4), .1, 'square', .1)),
    vida: t => [0, .07, .14, .21].forEach((d, i) => tono(t + d, hz([72, 76, 79, 84][i]), .13, 'triangle', .25)), pop: t => { soplo(t, .16, .28, 'lowpass', 1800, 200); tono(t, 300, .1, 'square', .1, 60); }, boom: t => { soplo(t, .55, .6, 'lowpass', 1200, 60); tono(t, 130, .4, 'sine', .5, 32); },
    logro: t => { [523, 659, 784, 1046].forEach((f, i) => tono(t + i * .09, f, i === 3 ? .4 : .12, 'square', .09)); },
    bajo: t => { tono(t, 95, .4, 'sine', .5, 34); tono(t, 190, .16, 'square', .08, 60); soplo(t, .12, .2, 'lowpass', 900, 200); },
    carga: t => { tono(t, 160, .36, 'sawtooth', .08, 1300); tono(t, 320, .36, 'sine', .1, 2200); },
    rayo: t => { tono(t, 900, 1, 'sawtooth', .09, 240); tono(t, 70, 1, 'square', .08, 110); soplo(t, 1, .16, 'bandpass', 2600, 700); },
    portal: t => { tono(t, 130, .5, 'sine', .16, 420); tono(t + .08, 523, .4, 'triangle', .07, 1046); },
    motor: t => { tono(t, 70, .4, 'sawtooth', .13, 190); soplo(t, .3, .1, 'bandpass', 500, 1500); },
    esp: t => { [0, .05, .1, .15].forEach((d, i) => tono(t + d, hz(64 + i * 7), .3, 'sawtooth', .1)); soplo(t, .5, .25, 'bandpass', 300, 3000); }, sel: t => tono(t, 660, .06, 'square', .1, 880), ok: t => { tono(t, 660, .08, 'square', .12); tono(t + .08, 990, .16, 'square', .12); },
    alerta: t => [0, .4, .8].forEach(d => tono(t + d, 330, .32, 'sawtooth', .16, 494)), sello: t => { tono(t, 90, .3, 'square', .4, 40); soplo(t, .2, .4, 'lowpass', 700, 100); }, disparo: t => tono(t, 380, .1, 'triangle', .14, 180), muerte: t => [0, .12, .24, .36].forEach((d, i) => tono(t + d, hz(67 - i * 5), .2, 'square', .14))
  };
  const ult = {};
  function fx(k) { if (!ac || mudo) return; const n = ac.currentTime; if (ult[k] && n - ult[k] < .035) return; ult[k] = n; FX[k] && FX[k](n); }

  /* Música: cada compás son 16 pasos. n = nota de la escala (0 a 14), '.' silencio */
  const DOR = [0, 2, 3, 5, 7, 9, 10], MEN = [0, 2, 3, 5, 7, 8, 11], MIX = [0, 2, 4, 5, 7, 9, 10];
  const T = {
    titulo: { bpm: 96, r: 57, e: DOR, ac: [0, 3, 4, 0], mel: ['7..5..4.7..8..9.', '9..8..5.8...7...', '8..6..4.8..9..8.', '7...4.5.4.......'], bajo: '0...4.2.0...4.2.', k: 'x.....x.x.....x.', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', tim: 'triangle' },
    n0: { bpm: 122, r: 52, e: DOR, ac: [0, 0, 5, 6, 0, 0, 3, 4], mel: ['7.7..9.8.7..4...', '4.5..7..5.4..2..', '9.9..8.7.9..8...', '8.6..8.6.9......', '11..9..7.9..8.7.', '7..4..5..7......', '10.9.7..5.7.9...', '8..8.9.8.6..4...'], bajo: '0.0.4.0.0.2.4.2.', k: 'x..x..x.x..x..x.', s: '....x.......x..x', h: 'x.xxx.xxx.xxx.xx', tim: 'square' },
    n1: { bpm: 126, r: 53, e: MIX, ac: [0, 0, 4, 4, 3, 3, 4, 0], mel: ['7..9..11.9.7.9..', '4..7..9..7..4...', '8..11.8..6..8...', '8.9.8.6.4.......', '10.9.10.12.10.9.', '7..9..10...9....', '8..9..8..6..5.4.', '7...4...7.......'], bajo: '0...4...0...4.2.', k: 'x...x...x...x...', s: '..x...x...x...xx', h: '..x...x...x...x.', tim: 'square' },
    n2: { bpm: 112, r: 50, e: MIX, ac: [0, 0, 6, 3], mel: ['4..4.5.7....4.2.', '4..4.5.7..9.....', '8..8.6.4....6.8.', '7..5.3.5....2...'], bajo: '0..0..0.4.0.6.4.', k: 'x...x...x...x.x.', s: '....x..x....x...', h: '..x...x...x...x.', tim: 'sawtooth' },
    n3: { bpm: 108, r: 55, e: MIX, ac: [0, 3, 4, 3], mel: ['4.7..9..7..4.5..', '5.7..10..9..7...', '8.8..6..8..9.11.', '10..9..7........'], bajo: '0..4..2.0..4..2.', k: 'x.....x.x.....x.', s: '...x..x....x..x.', h: 'x.x.x.x.x.x.x.x.', tim: 'triangle' },
    n4: { bpm: 118, r: 48, e: MEN, ac: [0, 0, 5, 6], mel: ['4...4.7...4.2...', '4...4.7..9..7...', '5..7..9...7.5...', '6..8..11..9.8...'], bajo: '0.0.0.4.0.0.2.4.', k: 'x..xx..xx..xx.x.', s: '....x.......x.xx', h: 'x.x.x.x.x.x.x.x.', tim: 'sawtooth' },
    n6: { bpm: 152, r: 52, e: MIX, ac: [0, 3, 4, 3], mel: ['0.2.4.4.5.4.2...', '3.5.7.7.8.7.5...', '4.6.8.8.9.8.6.4.', '5.4.3.5.4...2...'], bajo: '0.0.4.0.0.0.4.2.', k: 'x..x..x.x..x..x.', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', tim: 'sawtooth' },
    n7: { bpm: 104, r: 45, e: MEN, ac: [0, 0, 3, 4], mel: ['0...0.2.4...2...', '0...0.2.7...4...', '3...5...7.5.3...', '4...6.8.9.8.6.4.'], bajo: '0...0...0.4.0...', k: 'x...x...x...x.x.', s: '....x.......x...', h: 'x..xx..xx..xx.x.', tim: 'square' },
    n8: { bpm: 96, r: 50, e: MEN, ac: [0, 5, 3, 4], mel: ['7...4.....9...7.', '9...7.....5...4.', '7...5...3.....5.', '8...6...4.....6.'], bajo: '0.....0...4.....', k: 'x.......x.x.....', s: '....x.......x...', h: 'x...x.x...x.x...', tim: 'sine' },
    n9: { bpm: 140, r: 55, e: MIX, ac: [0, 0, 3, 4], mel: ['4.4.7.9.7.4.2.4.', '4.4.7.9.11..9.7.', '5.5.7.10..9.7.5.', '6.8.9.8.6.4.6.8.'], bajo: '0.4.0.4.0.4.0.4.', k: 'x..x..x.x..x..x.', s: '..x...x...x..xx.', h: 'xxx.xxx.xxx.xxx.', tim: 'square' },
    n5: { bpm: 134, r: 57, e: MIX, ac: [0, 4, 5, 3], mel: ['4..7..9.11..9.7.', '8..6..4.6...8...', '9..7..5.7..9.11.', '10..9..7.5..7...'], bajo: '0..0..4.0..0..4.', k: 'x...x...x...x...', s: '....x.......x..x', h: '..x...x...x...x.', tim: 'square' },
    jefe: { bpm: 152, r: 50, e: MEN, ac: [0, 0, 5, 4], mel: ['7.6.7.4.7.6.7.9.', '7.6.7.4.2.4.6...', '9.8.9.7.5.7.9...', '8.9.11..8.6.4.6.'], bajo: '0000000040002222', k: 'x.x...x.x.x...x.', s: '....x..x....x.xx', h: 'x.x.x.x.x.x.x.x.', tim: 'square' },
furia: { bpm: 176, r: 50, e: MEN, ac: [0, 5, 0, 6], mel: ['7.7.6.7.9.7.6.4.', '9.9.8.9.11..9.8.', '7.6.4.6.7.9.11..', '12..11..9..8.6..'], bajo: '0000400000004242', k: 'x.xxx.x.x.xxx.x.', s: '....x..x....x.xx', h: 'xxxxxxxxxxxxxxxx', tim: 'sawtooth' },
    fin: { bpm: 104, r: 60, e: MIX, ac: [0, 3, 4, 0], mel: ['4..7..9.7...4...', '5..7..10.9.7....', '8..6..8.10..8...', '7...9...7.......'], bajo: '0...4.2.0...4.2.', k: 'x.....x.x.....x.', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', tim: 'triangle' }
  };
  const nota = (m, g) => m.r + m.e[((g % 7) + 7) % 7] + 12 * Math.floor(g / 7);
  // las melodías llevan grados de una o dos cifras: se leen a mano
  const lee = {}; function pasos(s) { if (lee[s]) return lee[s]; const o = []; for (let i = 0; i < s.length; i++) { if (s[i] === '1' && /\d/.test(s[i + 1] || '')) { o.push(+(s[i] + s[i + 1])); o.push(null); i++; } else o.push(s[i] === '.' ? null : +s[i]); } while (o.length < 16) o.push(null); return lee[s] = o; }
  function avanza() {
    if (!tema || !ac) return; if (sig < ac.currentTime - .3) sig = ac.currentTime + .05;
    while (sig < ac.currentTime + .14) {
      const m = tema, d = 60 / m.bpm / 4, p = paso % 16, c = Math.floor(paso / 16), a = m.ac[c % m.ac.length], t = sig;
      const l = pasos(m.mel[c % m.mel.length])[p]; if (l != null && c % 16 < 12) { const f = hz(nota(m, l) + 12); tono(t, f, d * 2.6, m.tim, m.tim === 'triangle' ? .34 : .12, 0, mus); tono(t + d * 1.5, f, d * 2, 'sine', .07, 0, mus); }
      const b = m.bajo[p]; if (b !== '.') tono(t, hz(nota(m, a + +b) - 12), d * 1.7, 'triangle', .5, 0, mus);
      if (p % 4 === 2) [0, 2, 4].forEach(q => tono(t, hz(nota(m, a + q)), d * 1.2, 'square', .045, 0, mus));
      if (m.k[p] === 'x') tono(t, 150, .16, 'sine', .75, 40, mus); if (m.s[p] === 'x') { soplo(t, .13, .3, 'bandpass', 1800, 900, mus); tono(t, 210, .07, 'triangle', .2, 120, mus); }
      if (m.h[p] === 'x') soplo(t, p % 4 ? .03 : .07, .1, 'highpass', 7000, 0, mus);
      sig += d; paso++;
    }
  }
  return { abre, fx, musica(k) { const n = T[k] || null; if (n !== tema) { tema = n; paso = 0; if (ac) sig = ac.currentTime + .08; } }, mudo(v) { if (v !== undefined) { mudo = v; if (mas) mas.gain.value = v ? 0 : .85; } return mudo; }, pausa(v) { if (ac) v ? ac.suspend() : ac.resume(); } };
})();
