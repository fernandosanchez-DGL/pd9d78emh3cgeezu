/* Operación Pa'llá · El Último Metro: corres sobre los vagones mientras el tren avanza */
const ALZA = 38; // el mundo se dibuja más arriba para que se vea el vagón completo

/* ---------- fondos: la ciudad de noche pasa rápido ---------- */
FONDOS[9] = () => {
  const s = cielo(W, H, ['#0e1442', '#1c2264', '#36307e', '#643a8c', '#a84e88', '#a84e88']), f = s.lienzo(), q = f.getContext('2d'); for (let i = 0; i < 80; i++) rr(q, i * 89 % W, i * 37 % 120, i % 6 ? 1 : 2, i % 6 ? 1 : 2, i % 4 ? '#ffffff' : '#ffe27a');
  const casa = (g, x, w, h, c, luz, r, p = 5) => { const y = 270 - h; rr(g, x, y, w, h, c); rr(g, x, y, w, 1, '#8a7ad0'); for (let j = y + 5; j < 268; j += p + 3) for (let i = 4; i < w - p; i += p + 3) if (r() < luz) rr(g, x + i, j, p - 2, p - 2, r() < .7 ? '#ffd27a' : '#7ae0f0'); };
  return [[0, f],
    [.05, capa(640, H, g => { g.fillStyle = '#4a3a86'; for (const [x, w, h] of [[-60, 330, 60], [200, 260, 92], [430, 300, 54]]) { g.beginPath(); g.moveTo(x, 270); g.lineTo(x + w * .42, 206 - h); g.lineTo(x + w * .58, 206 - h); g.lineTo(x + w, 270); g.fill(); } })],
    [.12, capa(800, H, (g, r) => { for (let i = 0; i < 26; i++) casa(g, i * 31, 27, 70 + i * 37 % 62, ['#2c2a6c', '#332e78', '#28306e'][i % 3], .3, r, 4); rr(g, 300, 92, 10, 120, '#332e78'); rr(g, 304, 74, 2, 20, '#332e78'); rr(g, 303, 72, 4, 4, '#ff4f6a'); })],
    [.3, capa(1120, H, (g, r) => { const N = ['TACOS 24H', 'HOTEL', 'BAILE', 'CAFÉ', 'KARAOKE', 'PAN']; for (let i = 0; i < 16; i++) { const x = i * 70, h = 46 + i * 29 % 44; casa(g, x, 62, h, ['#241c56', '#2c1e5e', '#1f2258'][i % 3], .42, r, 6); if (i % 3 === 1) { const t = N[(i / 3 | 0) % 6], c = ['#ff4fb8', '#22e6ff', '#7CFF3A'][i % 3 + (i % 2)] || '#ffd24a', w = t.length * 6 + 8; rr(g, x + 31 - w / 2, 262 - h - 6, w, 13, '#120a30'); rr(g, x + 31 - w / 2, 262 - h - 6, w, 1, c); txt(g, t, x + 31, 262 - h - 3, c, { a: 'c', s: 0 }); } else if (i % 3 === 2) { rr(g, x + 20, 258 - h, 16, 12, '#3a2f70'); rr(g, x + 18, 256 - h, 20, 2, '#5a4a9a'); } } })],
    [1, capa(960, H, g => { for (let x = 90; x < 960; x += 320) { rr(g, x, 96, 7, 174, '#17103c'); rr(g, x, 96, 2, 174, '#5a4a9a'); rr(g, x - 44, 100, 60, 4, '#17103c'); rr(g, x - 44, 100, 60, 1, '#5a4a9a'); rr(g, x - 34, 104, 3, 9, '#17103c'); } for (let x = 0; x < 960; x += 4) { const y = 112 + Math.round((1 - ((x + 216) % 320 / 160 - 1) ** 2) * 8); rr(g, x, y, 4, 1, '#6a5ab0'); } })]];
};
const vagon = k => spr('vg' + k, 128, 92, p => { // tramo de vagón: 0 ventanas, 1 puertas
  p.R(0, 0, 128, 92, '#ff7a1f'); p.R(0, 0, 128, 2, '#ffffff'); p.R(0, 2, 128, 5, '#c8d0e4'); p.R(0, 7, 128, 2, '#7a84a8'); for (let x = 4; x < 128; x += 16) p.R(x, 3, 8, 1, '#8a94b4'); p.R(0, 9, 128, 6, '#ff9a4a'); p.R(0, 50, 128, 5, '#fff0dc'); p.R(0, 55, 128, 2, '#b8480c'); p.R(0, 66, 128, 4, '#8a3208'); p.R(0, 70, 128, 22, '#17103c');
  const vid = (x, w) => { p.B(x, 19, w, 25, '#ffe8a0'); p.R(x + 1, 20, w - 2, 4, '#fff8d8'); p.R(x + 1, 36, w - 2, 7, '#5a8ac0'); p.R(x + 1, 28, w - 2, 1, '#c8a860'); for (let i = x + 6; i < x + w - 3; i += 11) p.R(i, 29, 1, 4, '#c8a860'); p.L(x + 4, 41, x + 14, 21, .8, .8, '#fffbe8', 0); };
  if (k) { vid(4, 28); vid(96, 28); for (const x of [39, 65]) { p.B(x, 14, 24, 54, '#e8621a'); p.B(x + 4, 19, 16, 27, '#ffe8a0'); p.R(x + 5, 20, 14, 4, '#fff8d8'); p.R(x + 5, 38, 14, 7, '#5a8ac0'); } p.R(63, 14, 2, 54, '#1b0633'); } else { vid(6, 52); vid(70, 52); }
  for (const x of [20, 46, 84, 110]) { p.E(x, 78, 8, 8, '#4a4a68'); p.E(x, 78, 3, 3, '#c8d4e4'); }
});
function pintaMetro(cam) {
  const v = M.ex, T = PAL.tinta, y = GY + 80; rr(g, -20, y + 4, W + 40, 60, '#120a30'); rr(g, -20, y + 4, W + 40, 3, '#c8d0e4'); rr(g, -20, y + 7, W + 40, 2, '#5a5a80'); for (let x = -(v % 22) - 22; x < W + 22; x += 22) rr(g, x, y + 10, 12, 5, '#4a3a6a');
  M.L.suelo.forEach(([a, b], i) => {
    const x0 = a - cam, x1 = b - cam; if (x1 < -70 || x0 > W + 70) return; const n = M.L.suelo[i + 1]; if (n) { const w = n[0] - b; rr(g, x1, GY + 56, w, 9, T); rr(g, x1, GY + 58, w, 5, '#8a94b4'); for (let k = 5; k < w - 6; k += 9) rr(g, x1 + k, GY + 14, 5, 42, k % 2 ? '#2a2450' : '#3a3268'); }
    g.save(); g.beginPath(); g.rect(x0, GY, b - a, 92); g.clip(); for (let x = 0, k = 0; x < b - a; x += 128, k++) if (x0 + x < W && x0 + x > -128) { g.drawImage(vagon(k % 2), Math.round(x0 + x), GY); for (const r of [20, 46, 84, 110]) { const q = v / 8 + r; rr(g, x0 + x + r + Math.cos(q) * 5 - 1, GY + 78 + Math.sin(q) * 5 - 1, 2, 2, '#ffffff'); } if (k % 2 === 0) txt(g, i % 2 ? "PA'LLÁ" : 'METRO', x0 + x + 64, GY + 58, '#fff0dc', { a: 'c', s: 0 }); } g.restore();
    for (const [x, d] of [[x0, 1], [x1, -1]]) { rr(g, d > 0 ? x - 1 : x - 2, GY, 3, 70, T); rr(g, d > 0 ? x + 2 : x - 10, GY, 8, 3, PAL.lim); rr(g, d > 0 ? x + 2 : x - 6, GY + 18, 4, 9, i ? '#ffe27a' : '#ff4f6a'); }
  });
  if (!REDUCE && M.t % 26 < 5) { const x = (M.t * 97 >> 4) * 53 % W; for (let i = 0; i < 6; i++) rr(g, x - i * 7, y + 2 - i % 3 * 3, 3, 2, i % 2 ? PAL.lim : '#ffffff'); }
}
function pintaTunel() { // pared de túnel que entra y sale a la velocidad del tren
  const q = M.tun; if (!q) return; const a = Math.max(0, Math.round(q.a)), b = Math.min(W, Math.round(q.b)); if (b <= a) return; g.save(); g.beginPath(); g.rect(a, -60, b - a, H + 120); g.clip(); rr(g, a, -60, b - a, H + 120, '#221a48'); const v = M.ex + M.cam;
  for (let x = -(v % 80) - 80; x < W; x += 80) { rr(g, x, -60, 9, H + 120, '#17103a'); rr(g, x + 9, -60, 2, H + 120, '#3e3278'); } for (const y of [58, 64, 70]) rr(g, a, y, b - a, 2, y === 64 ? '#4a3a86' : '#3a2e6c'); for (let x = -(v % 160) - 160; x < W + 60; x += 160) { rr(g, x + 40, 92, 34, 7, '#120a30'); rr(g, x + 42, 93, 30, 4, '#fff2b0'); g.globalAlpha = .1; g.fillStyle = '#fff2b0'; g.beginPath(); g.moveTo(x + 42, 98); g.lineTo(x + 72, 98); g.lineTo(x + 104, 240); g.lineTo(x + 10, 240); g.fill(); g.globalAlpha = 1; }
  g.restore(); for (const x of [q.a, q.b]) if (x > -14 && x < W + 14) { rr(g, x - 7, -60, 14, H + 120, '#0e0828'); rr(g, x - 7, -60, 3, H + 120, '#6a5ab0'); }
}
SUELO[9] = capa(64, 60, g => { rr(g, 0, 0, 64, 60, '#ff7a1f'); }); // el vagón se dibuja aparte
PLAT[9] = (g, x, y, w) => { const h = GY - y; rr(g, x, y + 3, w, h - 2, PAL.tinta); rr(g, x + 1, y, w - 2, 3, '#ffffff'); rr(g, x + 1, y + 3, w - 2, h - 4, '#a8b4d0'); rr(g, x + 1, y + 3, w - 2, 3, '#d8e0f0'); for (let i = 7; i < w - 14; i += 6) rr(g, x + i, y + 11, 3, h - 18, '#5a6488'); rr(g, x + w - 11, y + 11, 5, 5, '#7CFF3A'); return '#5a6488'; };

/* ---------- nivel ---------- */
function agregaMetro(N) {
  const m = {
    id: 9, n: 'EL ÚLTIMO METRO', sub: 'VA LLENO, ASÍ QUE VAMOS ARRIBA', d: ['ES EL ÚLTIMO METRO DE LA NOCHE.', 'LA CRUDA LO QUIERE PARAR.', '¡HAY QUE LLEGAR AL PRIMER VAGÓN!'], sale: 'PRÓXIMA ESTACIÓN: PARADISE', lar: 4400, metro: 1, tol: [], tunel: [[1560, 2380], [3230, 3700]],
    suelo: [[0, 620], [658, 1240], [1280, 1860], [1902, 2480], [2524, 3120], [3164, 3740], [3784, 4400]],
    pl: [[300, 190, 80], [860, 188, 90], [966, 140, 80], [1440, 190, 80], [2060, 188, 90], [2166, 140, 80], [2680, 190, 80], [2920, 188, 90], [3330, 190, 80], [3426, 142, 80]],
    ob: [[340, 190, 'rafaga'], [540, 226, 'jaula', 'taco'], [905, 188, 'taco'], [1006, 140, 'chile'], [1180, 226, 'jaula', 'pizza'], [1480, 190, 'rockola'], [1790, 226, 'jaula', 'dona'], [2105, 188, 'taco'], [2206, 140, 'cohete'], [2420, 226, 'jaula', 'hamb'], [2720, 190, 'esp'], [2965, 188, 'taco'], [3070, 226, 'jaula', 'refres'], [3370, 190, 'rafaga'], [3466, 142, 'esp'], [3680, 226, 'taco'], ...[639, 1260, 1881, 2502, 3142, 3762].map(x => [x, 150, 'estrella'])],
    en: 'reloj 420;mochila 520;nube 600;torni 760;aviso 840;bocina 960;impresora 990 140;mochila 1130;cubeta 1200 90;reloj 1360;aviso 1420;mochila 1560;dron 1640 110;torni 1740;bocina 1820;nube 1960;mochila 2020;impresora 2196 140;cubeta 2320 90;torni 2400;aviso 2460;mochila 2600;reloj 2660;reloj 2700;dron 2780 110;archivero 2900;torni 3040;mochila 3240;nube 3300;bocina 3400;impresora 3456 142;cubeta 3560 90;mochila 3640;aviso 3700',
    zo: [[1330, [['mochila', 'reloj', 'nube'], ['mochila', 'mochila', 'bocina', 'aviso']]], [2580, [['mochila', 'aviso', 'cubeta', 'reloj'], ['archivero', 'mochila', 'nube']]], [3220, [['mochila', 'mochila', 'dron'], ['bocina', 'mochila', 'cubeta', 'aviso', 'aviso']]]], jefe: 'cruda'
  };
  N[N.length - 2].sale = 'EL PORTAL DA AL METRO...'; N.splice(N.length - 1, 0, m);
}
HOJAS[9] = [[1006, 66], [2190, GY], [3560, GY]];

/* ---------- enemigos ---------- */
Object.assign(ENE2, { mochila: { hp: 4, w: 32, h: 38, p: 250, c: ['#3a8ae0', '#ffd24a', '#ffffff'] }, torni: { hp: 9, w: 36, h: 44, p: 300, c: ['#c8d4e4', '#ff7a1f', '#ffd24a'], g: 24 }, cubeta: { hp: 5, w: 32, h: 34, p: 250, c: ['#8fa0b8', '#4ab8ff', '#ffffff'], v: 1 } });
Object.assign(BICHO, {
  mochila: [46, 48, (p, f) => { const y = f % 2, a = [0, 4, 0, -4][f % 4]; p.L(16, 36, 14 + a, 45, 2.6, 2.4, '#1a3a7a'); p.L(29, 36, 31 - a, 45, 2.6, 2.4, '#1a3a7a'); p.R(10 + a, 44, 8, 3, '#ffffff'); p.R(27 - a, 44, 8, 3, '#ffffff'); p.B(6, 6 + y, 33, 32, '#3a8ae0'); p.R(8, 8 + y, 29, 2, '#a8d8ff'); p.B(12, 25 + y, 21, 11, '#2a6ac0'); p.R(13, 28 + y, 19, 1, '#ffd24a'); p.R(21, 28 + y, 3, 4, '#ffd24a'); p.B(17, 2 + y, 11, 5, '#ffd24a'); ojoM(p, 15, 16 + y, 4); ojoM(p, 27, 16 + y, 4); cejas(p, 15, 11 + y, 12); p.L(39, 12 + y, 43, 24 + y, 1.6, 1.6, '#ffd24a'); }],
  torni: [52, 54, (p, f) => { const a = f % 4 * .52; p.B(10, 14, 28, 39, '#c8d4e4'); p.R(12, 16, 24, 2, '#ffffff'); p.R(11, 44, 26, 4, '#ff7a1f'); p.B(6, 6, 36, 10, '#ff7a1f'); p.R(8, 8, 32, 2, '#ffc89a'); p.R(20, 10, 8, 3, '#ff2b4a'); ojoM(p, 18, 25, 4.2); ojoM(p, 30, 25, 4.2); cejas(p, 18, 20, 12); boca(p, 17, 34, 4, 5); for (let i = 0; i < 3; i++) { const q = a + i * 2.094; p.L(9, 32, 9 + Math.cos(q) * 9, 32 + Math.sin(q) * 13, 1.8, 1.8, '#8a94b4'); } p.E(9, 32, 3, 3, '#ffd24a'); }],
  cubeta: [48, 48, (p, f) => { const w = [18, 10, 4, 10][f % 4]; p.L(24 - w, 3, 24 + w, 3, 1, 1, '#ffffff', 0); p.R(23, 3, 3, 8, '#5a6a80'); p.P([[8, 14], [40, 14], [35, 42], [13, 42]], '#8fa0b8'); p.P([[8, 14], [15, 14], [18, 42], [13, 42]], '#c8d4e4', 0); p.E(24, 14, 16, 4, '#4ab8ff'); p.E(20, 13, 5, 1.4, '#c8f0ff', 0); ojoM(p, 19, 25, 4); ojoM(p, 30, 25, 4); cejas(p, 19, 20, 11); boca(p, 18, 33, 4, 4); }]
});
function actMetE(e) {
  const p = cerca(e.x), dx = p.x - e.x, dif = apuro() * DF().mo, ver = enPant(e) && (!V.p || e.x < M.cam + V.x + V.w + 8 && e.x > M.cam + V.x - 8); e.t0++; e.fl--; e.e = (e.e || 0) + 1;
  if (e.t === 'cubeta') { const X = lim(p.x + Math.sin(e.e / 44) * 40, M.cam + 40, M.cam + W - 40); e.dir = -1; e.x += lim((X - e.x) * .03, -1.6, 1.6) * dif; e.y += (106 + Math.sin(e.e / 26) * 8 - e.y) * .04; e.f = e.e / 2 | 0; const c = e.e % 116; if (ver && c > 92 && c % 6 === 0) { if (c === 96) SND.fx('disparo'); tiro(e.x + rnd(-9, 9), e.y, rnd(-.5, .5), 1, 'agua', { g: .08, r: 4 }); } }
  else {
    let v = 0; if (e.t === 'mochila') { e.k = (e.k || 0) - 1; if (e.k <= -70 && Math.abs(dx) < 170 && ver && e.suelo) { e.k = 70; e.dir = sgn(dx); letra(e.x, e.y - 48, '!', PAL.lim); } if (e.k > 44) v = 0; else if (e.k > 0) v = 3.7; else { if (e.e % 14 === 0) e.dir = sgn(dx); v = 1.1; } e.f = e.e / (v > 2 ? 3 : 7) | 0; e.vx = (e.vx || 0) + (e.dir * v * dif - (e.vx || 0)) * .25; const nx = e.x + e.vx; if (e.suelo && !haySuelo(nx + e.dir * 12)) { if (e.k <= 0 && Math.abs(dx) > 70) { e.vy = -6.4; e.br = 44; } else e.vx = 0; } if (e.br-- > 0 && !e.suelo) e.vx = e.dir * 2.7; e.x += e.vx; if (M.zona) e.x = lim(e.x, M.cam - 60, M.cam + W + 60); }
    else { e.dir = sgn(dx); const c = e.e % 132; e.f = c > 84 && c < 118 ? e.e / 3 | 0 : 0; if (ver && c > 90 && c < 118 && c % 9 === 0) { if (c === 90 + 9) SND.fx('toma'); const T = 50; tiro(e.x + e.dir * 14, e.y - 30, lim((dx + rnd(-26, 26)) / T, -4.6, 4.6), -3.5, 'boleto', { g: .15, r: 4 }); } }
    e.vy = Math.min(7, e.vy + .3); const y1 = e.y + e.vy, f = piso(e.x, e.y, y1, e.vy); e.suelo = f !== null; if (e.suelo) { e.y = f; e.vy = 0; } else e.y = y1; if (e.y > H + 60) e.muerto = 1;
  }
  for (const q of M.js) if (!q.fuera && Math.abs(q.x - e.x) < e.w / 2 + 5 && q.y > e.y - e.h + 5 && q.y - alto(q) < e.y - 3) lastima(q, 1, sgn(q.x - e.x)); if (e.x < M.cam - 160 || e.t === 'torni' && e.x < M.cam - 20) e.muerto = 1;
}
function pasoMetro(L) {
  M.ex += 4.2; const den = L.tunel.some(([a, b]) => M.cam > a && M.cam < b); if (den && !M.tun) M.tun = { a: W + 20, b: 1e5 }; if (M.tun) { const q = M.tun; if (q.a > -40) q.a -= 11; if (!den && q.b > W + 20) q.b = W + 20; if (q.b < W + 21) q.b -= 11; if (q.b < -20) M.tun = null; } if (M.t % 56 < 1) SND.fx('riel'); if (M.t % 56 === 8) SND.fx('riel');
  if (!M.jefe && !M.avisa && !M.fin && M.cam > 700) { M.sen = (M.sen || 0) + 1; if (M.sen > 560 - 140 * J.dif) { M.sen = 0; SND.fx('alerta'); M.be.push({ k: 'senal', x: M.cam + W + 34, y: GY - 28, vx: -4.4, vy: 0, r: 4, t: 200, g: 0 }); } }
}
function balaMetro(b, x, y) { const T = PAL.tinta;
  if (b.k === 'boleto') { g.save(); g.translate(x, y); g.rotate(M.t / 6 + b.vx); rr(g, -7, -4, 14, 8, T); rr(g, -6, -3, 12, 6, '#ffd24a'); rr(g, -6, -1, 12, 1, '#a8621a'); g.restore(); return true; }
  if (b.k === 'senal') { rr(g, x - 2, -60, 5, y + 50, T); rr(g, x - 1, -60, 2, y + 50, '#c8d4e4'); rr(g, x - 21, y - 14, 42, 19, T); rr(g, x - 20, y - 13, 40, 17, '#ffd24a'); for (let i = 0; i < 4; i++) rr(g, x - 18 + i * 10, y - 1, 6, 4, T); txt(g, 'BAJO', x, y - 11, T, { a: 'c', s: 0 }); if (M.t & 4) txt(g, 'AGÁCHATE', lim(x - 10, V.x + 40, V.x + V.w - 40), y - 34, PAL.lim, { a: 'c' }); return true; }
  return false; }
let _osc = null; function pintaOscuro(cam) { // La Cruda apaga la fiesta: solo se ve alrededor de cada quien
  if (!(M.osc > .03)) return; if (!_osc) { _osc = document.createElement('canvas'); _osc.width = W; _osc.height = H + 80; } const q = _osc.getContext('2d'), T = 40; q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, W, H + 80); q.fillStyle = '#080420'; q.fillRect(0, 0, W, H + 80); q.globalCompositeOperation = 'destination-out'; const luz = (x, y, r) => { for (const [k, a] of [[1, .45], [.8, .6], [.62, 1]]) { q.globalAlpha = a; q.beginPath(); q.arc(x, y + T, r * k, 0, 7); q.fill(); } }; M.js.forEach(p => !p.fuera && luz(p.x - cam, p.y - 20, 88)); if (M.zs && M.zs.al > 0) luz(M.zs.x - cam, GY - 22, 46 * M.zs.al); for (let i = 0; i < 5; i++) luz(i * 128 + 30 - cam % 128, GY + 32, 24); if (M.jefe) luz(M.jefe.x - cam, M.jefe.y, 46); for (const b of M.be) luz(b.x - cam, b.y, 17); q.globalAlpha = 1; g.globalAlpha = Math.min(.84, M.osc * .9); g.drawImage(_osc, 0, -T); g.globalAlpha = 1;
}
