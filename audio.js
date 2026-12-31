/* Sonido y música originales. Las canciones y los efectos vienen en musica/; si no cargan, se sintetizan al momento */
const SND = (() => {
  let ac, mas, mus, ruido, mudo = false, sig = 0, paso = 0, tema = null, reloj = null;
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  function abre() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); mas = ac.createGain(); mas.gain.value = mudo ? 0 : .85; const c = ac.createDynamicsCompressor(); mas.connect(c); c.connect(ac.destination);
    mus = ac.createGain(); mus.gain.value = .55; mus.connect(mas);
    const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; ruido = b;
    sig = ac.currentTime + .05; reloj = setInterval(avanza, 30); cargaEfectos(); if (pide) { const k = pide; pide = null; musica(k); }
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
  /* efectos grabados: una sola tira; cada nombre tiene una o más tomas [inicio, duración] */
  const TOMAS = {"salto_dana":[[0.2,0.212]],"salto_pug":[[0.472,0.15],[0.682,0.15]],"salto_gomini":[[0.892,0.34],[1.292,0.34]],"salto_copi":[[1.692,0.24]],"salto":[[1.992,0.15]],"goma":[[2.202,0.1],[2.362,0.1],[2.522,0.1]],"pelota":[[2.682,0.16],[2.902,0.16]],"estrella":[[3.122,0.264],[3.446,0.264]],"luna":[[3.77,0.2],[4.03,0.2]],"rafaga":[[4.29,0.09],[4.44,0.09],[4.59,0.09]],"chile":[[4.74,0.16],[4.96,0.16]],"rockola":[[5.18,0.34],[5.58,0.34],[5.98,0.34]],"cohete":[[6.38,0.45]],"lanza":[[6.89,0.42],[7.37,0.42]],"bota":[[7.85,0.16]],"vacio":[[8.07,0.34]],"broco":[[8.47,0.66],[9.19,0.6]],"golpe":[[9.85,0.09],[10.0,0.09],[10.15,0.09]],"pop":[[10.3,0.14],[10.5,0.14],[10.7,0.14]],"risa_pop":[[10.9,0.17],[11.13,0.2],[11.39,0.4],[11.85,0.34],[12.25,0.26],[12.57,0.24]],"boom":[[12.87,0.65],[13.58,0.65]],"bajo":[[14.29,0.42]],"sello":[[14.77,0.3],[15.13,0.3]],"disparo":[[15.49,0.13],[15.68,0.13]],"dolor_dana":[[15.87,0.24],[16.17,0.2]],"dolor_pug":[[16.43,0.13],[16.62,0.25]],"dolor_gomini":[[16.93,0.26],[17.25,0.22]],"dolor_copi":[[17.53,0.24],[17.83,0.26]],"dolor":[[18.15,0.26]],"toma":[[18.47,0.47]],"vida":[[19.0,0.725]],"moneda":[[19.785,0.36]],"sel":[[20.205,0.09]],"ok":[[20.355,0.456]],"alerta":[[20.871,0.86]],"esp":[[21.791,1.03]],"logro":[[22.8809,0.88]],"muerte":[[23.8209,1.56]],"carga":[[25.4409,0.4]],"rayo":[[25.9009,1.0]],"portal":[[26.9609,0.6]],"motor":[[27.6209,0.55]],"resorte":[[28.2309,0.42]],"riel":[[28.7109,0.07]],"ola":[[28.8409,1.4]]};
  const V = '?v=38', PAR = { lanza: 'salto', broco: 'bajo', bota: 'pelota', vacio: 'sel' }, baja = f => fetch('musica/' + f + '.mp3' + V).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }), abreB = b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no));
  let banco = null, corre = 0, crudo = location.protocol === 'file:' ? null : baja('efectos').catch(() => null), vivos = 0; const ult = {}, toma1 = {};
  function cargaEfectos() { if (crudo) crudo.then(b => b && abreB(b)).then(b => { if (!b) return; const d = b.getChannelData(0), n = b.sampleRate * .19; let i = 0; while (i < n && Math.abs(d[i]) < .4) i++; if (i >= n) return; corre = i / b.sampleRate - .1; banco = b; }).catch(() => { }); }
  function suelta(k, n, vol) { // una toma distinta de la anterior, con el tono apenas movido
    const L = TOMAS[k]; let i = Math.random() * L.length | 0; if (L.length > 1 && i === toma1[k]) i = (i + 1) % L.length; toma1[k] = i;
    const s = ac.createBufferSource(), q = ac.createGain(); s.buffer = banco; s.playbackRate.value = .97 + Math.random() * .06; q.gain.value = vol; s.connect(q); q.connect(mas); vivos++; s.onended = () => { vivos--; }; s.start(n, L[i][0] + corre, L[i][1]);
  }
  function fx(k) {
    if (!ac || mudo) return; const n = ac.currentTime, a = n - (ult[k] === undefined ? -9 : ult[k]); if (a < .035) return; ult[k] = n;
    if (!banco) { const f = FX[k] || FX[PAR[k]] || FX[k.split('_')[0]]; if (f) f(n); return; }
    if (vivos > 22) return; let c = TOMAS[k] ? k : TOMAS[k.split('_')[0]] ? k.split('_')[0] : null; if (!c) return;
    if (c === 'pop' && n - (ult.risa || -9) > 1.4 && Math.random() < .3) { ult.risa = n; c = 'risa_pop'; }
    suelta(c, n, a < .14 ? .6 : .95);
  }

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

  /* Canciones grabadas: cada archivo trae un cuarto de segundo de más en cada punta para que la vuelta no se note */
  const DURA = {"n0":64.0,"n1":69.56522,"n2":85.71429,"n3":96.0,"n4":81.35594,"n5":71.64179,"n6":63.15789,"n7":88.88889,"n8":96.0,"n9":60.0,"titulo":96.0,"jefe":60.0,"furia":61.2766,"fin":85.71429}, PRE = .25, FANF = 5.5; T.victoria = T.fin;
  let pide = null, suena = null, cola = null, turno = 0, ant = null; const listas = {}; let orden = [];
  function trae(k) { if (location.protocol === 'file:') return Promise.reject(0); orden = orden.filter(q => q !== k).concat(k); while (orden.length > 3) delete listas[orden.shift()]; return listas[k] = listas[k] || baja(k).then(abreB).catch(e => { delete listas[k]; throw e; }); }
  const alista = k => { if (ac) trae(k).catch(() => { }); };
  function calla() { turno++; tema = null; cola = null; if (!suena) return; const n = ac.currentTime, { s, q, k, t0 } = suena; ant = DURA[k] ? { k, pos: (n - t0) % DURA[k] } : null; q.gain.setValueAtTime(q.gain.value, n); q.gain.linearRampToValueAtTime(0, n + .12); s.stop(n + .15); suena = null; }
  const sintetiza = k => { tema = T[k] || null; paso = 0; sig = ac.currentTime + .08; };
  function arranca(k, pos) {
    const yo = ++turno, espera = setTimeout(() => { if (yo === turno) { turno++; sintetiza(k); } }, 7000); // sin señal: suena la versión sencilla
    trae(k).then(b => {
      clearTimeout(espera); if (yo !== turno) return; const s = ac.createBufferSource(), q = ac.createGain(), n = ac.currentTime + .02; s.buffer = b; q.gain.value = k === 'victoria' ? 1.15 : .85; s.connect(q); q.connect(mus);
      if (DURA[k]) { s.loop = true; s.loopStart = PRE; s.loopEnd = PRE + DURA[k]; } s.start(n, PRE + pos); suena = { s, q, k, t0: n - pos };
      if (k === 'victoria') setTimeout(() => { if (suena && suena.s === s) { suena = null; const c = cola; cola = null; if (c) arranca(c, 0); } }, FANF * 1000);
      if (k === 'jefe') alista('furia'); if (k === 'furia' || k === 'jefe') alista('victoria');
    }).catch(() => { clearTimeout(espera); if (yo === turno) sintetiza(k); });
  }
  function musica(k, sigue) {
    if (!T[k]) k = null; if (k === pide) return; const de = pide; pide = k; if (!ac) return;
    if (k && suena && suena.k === 'victoria') { cola = k; alista(k); return; } // la fanfarria termina antes de que entre lo que sigue
    const v = ant; calla(); if (!k) { if (de && de[0] === 'n') alista('jefe'); return; } arranca(k, sigue && v && v.k === k ? v.pos : 0);
  }
  return { abre, fx, musica, mudo(v) { if (v !== undefined) { mudo = v; if (mas) mas.gain.value = v ? 0 : .85; } return mudo; }, pausa(v) { if (ac) v ? ac.suspend() : ac.resume(); }, estado: () => ({ pide, k: suena && suena.k, pos: suena && ac.currentTime - suena.t0, tema: tema && Object.keys(T).find(q => T[q] === tema), cola, banco: !!banco, corre, vivos }) };
})();
