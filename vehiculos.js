/* Operación Pa'llá · niveles con vehículo: Robot de Gomita y Cielo Rosa (jet) */
const PLOMO = '#46587a', AMBAR = '#ffb02a';

/* ---------- fondos ---------- */
FONDOS[4] = () => { // hangar de pruebas, de noche
  const s = cielo(W, H, ['#0a1a3a', '#12305a', '#1f5a7a', '#4a8a8a', '#f0a050', '#f0a050']); for (let i = 0; i < 70; i++) s.R(i * 97 % W, i * 41 % 110, 1, 1, i % 4 ? '#7ab0d8' : '#ffffff'); s.E(92, 58, 20, 20, '#e8f4ff', 0); s.E(86, 53, 5, 4, '#b8d4ea', 0); s.E(98, 64, 3, 3, '#b8d4ea', 0);
  return [[0, s.lienzo()],
    [.14, capa(640, H, g => { // bodegas y grúas lejanas
      for (let i = 0; i < 8; i++) { const x = i * 80, h = 50 + i * 37 % 44; rr(g, x, 206 - h, 74, 70 + h, '#163a5c'); g.fillStyle = '#163a5c'; g.beginPath(); g.moveTo(x, 206 - h); g.lineTo(x + 20, 192 - h); g.lineTo(x + 37, 206 - h); g.lineTo(x + 57, 192 - h); g.lineTo(x + 74, 206 - h); g.fill(); for (let k = 0; k < 4; k++) if ((i + k) % 3) rr(g, x + 8 + k * 16, 218 - h, 9, 6, '#ffd27a'); }
      for (const x of [120, 430]) { rr(g, x, 40, 7, 190, '#1f4a70'); rr(g, x - 60, 52, 150, 6, '#1f4a70'); g.strokeStyle = '#1f4a70'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 60, 52); g.lineTo(x + 3, 34); g.lineTo(x + 90, 52); g.stroke(); rr(g, x - 48, 58, 1, 50, '#7ab0d8'); rr(g, x - 54, 106, 13, 8, '#ffb02a'); rr(g, x + 1, 30, 5, 5, '#ff4f6a'); } rr(g, 0, 214, 640, 56, '#12304e');
    })],
    [.4, capa(960, H, g => { // hangar con robots a medio armar
      for (let i = 0; i < 4; i++) { const x = i * 240, c = ['#ff4fb8', '#3a9af0', '#4fd86a', '#ff8a2a'][i]; rr(g, x + 6, 74, 228, 166, '#1a2c50'); rr(g, x + 6, 74, 228, 6, '#5a7aa8'); for (let k = 0; k < 9; k++) rr(g, x + 14 + k * 25, 80, 2, 160, '#24406a'); rr(g, x + 46, 98, 146, 142, '#0e1a36'); g.globalAlpha = .2; g.fillStyle = '#ffe0a0'; g.beginPath(); g.moveTo(x + 108, 98); g.lineTo(x + 130, 98); g.lineTo(x + 176, 240); g.lineTo(x + 62, 240); g.fill(); g.globalAlpha = 1;
        const C = mezH(c); rr(g, x + 92, 142, 54, 46, C); rr(g, x + 96, 146, 46, 12, c); if (i !== 1) { rr(g, x + 104, 118, 30, 24, C); rr(g, x + 108, 122, 22, 12, '#9ad8f0'); } else rr(g, x + 112, 132, 14, 10, '#5a7aa8'); rr(g, x + 98, 188, 14, 46, C); if (i !== 2) rr(g, x + 126, 188, 14, 46, C); rr(g, x + 74, 146, 16, 40, C); if (i !== 3) rr(g, x + 148, 146, 16, 40, C); rr(g, x + 58, 130, 4, 110, '#5a7aa8'); rr(g, x + 176, 130, 4, 110, '#5a7aa8'); rr(g, x + 50, 168, 138, 4, '#5a7aa8'); if (i === 1) for (let k = 0; k < 5; k++) rr(g, x + 112 + k * 4, 118 + k * 5 % 11, 2, 2, '#ffe27a');
        for (let k = 0; k < 12; k++) rr(g, x + 46 + k * 12, 90, 12, 7, k % 2 ? '#1b0633' : AMBAR); }
    })],
    [.7, capa(1200, H, g => { // racks, tambos y letreros
      for (let i = 0; i < 4; i++) { const x = i * 300; rr(g, x + 10, 150, 110, 4, '#7a9ac8'); rr(g, x + 10, 190, 110, 4, '#7a9ac8'); for (const q of [10, 62, 116]) rr(g, x + q, 118, 4, 120, '#4a6a98'); for (let k = 0; k < 5; k++) { gomita(g, x + 17 + k * 20, 134, 15, ['#ff4f8a', '#ff8a1f', '#5ad83a', '#22b8e0', '#f0d02a'][(k + i) % 5]); rr(g, x + 17 + k * 20, 174, 16, 16, k % 2 ? '#8a6a4a' : '#a8845a'); rr(g, x + 17 + k * 20, 181, 16, 2, '#5a3a2a'); }
        for (const [q, c] of [[160, '#c8462a'], [186, '#3a7ab0']]) { rr(g, x + q, 200, 22, 38, c); rr(g, x + q, 200, 5, 38, '#ffffff33'); rr(g, x + q, 210, 22, 2, '#1b0633'); rr(g, x + q, 226, 22, 2, '#1b0633'); }
        rr(g, x + 240, 0, 10, 238, '#34507e'); rr(g, x + 242, 0, 2, 238, '#7a9ac8'); letrero(g, x + [20, 14, 26, 20][i], 96, ['PRUEBA NO. 7', 'SOBRAN TORNILLOS', 'NO PATEAR', 'CASI NO EXPLOTA'][i], [AMBAR, '#ff4f8a', '#7CFF3A', '#22E6FF'][i]); rr(g, x + 40, 0, 1, 92, '#7a9ac8'); rr(g, x + 84, 0, 1, 92, '#7a9ac8'); }
    })]];
};
FONDOS[5] = () => { // cielo rosa sobre un mar de nubes
  const s = cielo(W, H, ['#5a3ac0', '#c04ad8', '#ff5ab8', '#ff7aa8', '#ffa88a', '#ffc890']); for (let i = 0; i < 36; i++) s.R(i * 89 % W, i * 31 % 60, 1, 1, '#ffe0ff');
  const nube = (g, x, y, r, c, l) => { for (const [a, b, q] of [[0, 0, 1], [.95, .22, .78], [-.95, .25, .74], [.42, -.42, .72], [-.45, -.32, .66], [1.7, .42, .5], [-1.7, .45, .46]]) { g.fillStyle = c; g.beginPath(); g.arc(x + a * r, y + b * r, q * r, 0, 7); g.fill(); } for (const [a, b, q] of [[0, -.12, .8], [.42, -.52, .56], [-.45, -.42, .5], [.95, .1, .56], [-.95, .14, .52]]) { g.fillStyle = l; g.beginPath(); g.arc(x + a * r - r * .06, y + b * r - r * .05, q * r, 0, 7); g.fill(); } };
  const f0 = s.lienzo(), q0 = f0.getContext('2d'); for (let y = -50; y < 50; y++) { if (y > 8 && (y - 8) % 10 < 2) continue; const w = Math.round(Math.sqrt(2500 - y * y)); rr(q0, 330 - w, 150 + y, w * 2, 1, y < -14 ? '#fff0a0' : y < 14 ? '#ffe070' : '#ffc860'); }
  return [[0, f0],
    [.08, capa(640, H, g => { for (const [x, y, r] of [[80, 92, 20], [250, 60, 15], [430, 104, 24], [560, 50, 13]]) nube(g, x, y, r, '#f08ad0', '#ffb0dc'); for (let i = 0; i < 12; i++) nube(g, i * 58, 236, 34, '#d860b8', '#f088c8'); rr(g, 0, 250, 640, 20, '#d860b8'); })],
    [.25, capa(960, H, g => { // puntas de edificios que asoman
      for (const [x, w, y, c] of [[70, 44, 164, '#7a3aa8'], [122, 30, 186, '#6a2f98'], [360, 38, 150, '#7a3aa8'], [406, 50, 180, '#6a2f98'], [700, 34, 170, '#7a3aa8'], [742, 46, 156, '#6a2f98']]) { rr(g, x, y, w, 110, c); rr(g, x, y, w, 2, '#ffb0dc'); rr(g, x + w / 2, y - 18, 2, 18, c); rr(g, x + w / 2 - 1, y - 20, 4, 3, '#ff4f6a'); for (let j = y + 8; j < 230; j += 11) for (let i = 5; i < w - 6; i += 9) if ((i * 3 + j) % 4) rr(g, x + i, j, 5, 5, '#ffd88a'); }
      for (let i = 0; i < 11; i++) nube(g, i * 92 + 20, 250, 38, '#f07ac0', '#ffa8d4'); rr(g, 0, 258, 960, 12, '#f07ac0');
    })],
    [.6, capa(1200, H, g => { for (const [x, y, r] of [[140, 70, 24], [470, 124, 18], [760, 54, 21], [1040, 110, 26]]) nube(g, x, y, r, '#ff8cc8', '#ffb8dc'); for (let i = 0; i < 11; i++) nube(g, i * 112 + 10, 272, 40, '#ff8cc4', '#ffbede'); })]];
};
SUELO[4] = capa(64, 60, g => { rr(g, 0, 0, 64, 60, '#22365c'); rr(g, 0, 0, 64, 3, '#d8ecff'); rr(g, 0, 3, 64, 9, '#6a86b0'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#1b0633' : AMBAR; g.beginPath(); g.moveTo(i * 8 + 4, 12); g.lineTo(i * 8 + 12, 12); g.lineTo(i * 8 + 8, 19); g.lineTo(i * 8, 19); g.fill(); } rr(g, 0, 12, 4, 7, '#1b0633'); for (const x of [4, 28, 36, 60]) rr(g, x, 6, 2, 2, '#2a3e64'); rr(g, 31, 3, 1, 9, '#34507e'); rr(g, 63, 3, 1, 57, '#16264a'); rr(g, 0, 38, 64, 1, '#16264a'); for (let i = 0; i < 14; i++) rr(g, i * 23 % 62, 23 + i * 13 % 32, 3, 1, '#2f4874'); });
SUELO[5] = capa(64, 60, g => { rr(g, 0, 0, 64, 60, '#ffb0d8'); });
PLAT[4] = (g, x, y, w) => { rr(g, x + 1, y, w - 2, 2, '#e8f4ff'); rr(g, x + 1, y + 2, w - 2, 6, '#5a7aa8'); for (let i = 4; i < w - 6; i += 12) rr(g, x + i, y + 3, 6, 4, AMBAR); return '#34507e'; };
PLAT[5] = PLAT[4];

/* ---------- niveles ---------- */
function agregaNiveles(N) { // el dibujo y las hojas van por id; el orden es el de la lista
  N.forEach((L, i) => { L.id = i; });
  const robot = {
    id: 4, n: 'ROBOT DE GOMITA', sub: 'PRUEBA DE MANEJO', d: ['LA FÁBRICA ARMABA ALGO EN SECRETO:', 'UN ROBOT HECHO DE GOMITA.', 'TÚ LO MANEJAS. NADIE TIENE LICENCIA.'], lar: 4700, suelo: [[0, 4700]], robot: 860,
    pl: [[250, 176, 90], [560, 176, 80], [650, 128, 80]], tol: [],
    ob: [[290, 176, 'taco'], [690, 128, 'esp'], [330, 226, 'caja'], [1130, 226, 'jaula', 'hamb'], [1420, 226, 'caja'], [1690, 226, 'jaula', 'pizza'], [1720, 226, 'pirot'], [2360, 226, 'jaula', 'dona'], [2420, 226, 'taco'], [2800, 226, 'caja'], [2990, 226, 'jaula', 'refres'], [3030, 226, 'pirot'], [3620, 226, 'taco'], [3800, 226, 'jaula', 'hamb'], [3860, 226, 'esp'], [2220, 92, 'estrella'], [2250, 84, 'estrella'], [2280, 92, 'estrella']],
    en: 'reloj 420;checador 600;nube 640;reloj 720;reloj 1080;reloj 1130;aviso 1180;reloj 1230;checador 1400;bocina 1470;reloj 1500;nube 1560;aviso 1620;aviso 1660;semaforo 1800;checador 2140;reloj 2180;reloj 2210;nube 2260;bocina 2330;impresora 2440;checador 2480;reloj 2760;reloj 2790;reloj 2820;aviso 2860;nube 2900;archivero 3080;nube 3160;checador 3380;checador 3420;bocina 3480;aviso 3700;aviso 3740;reloj 3780;nube 3820;semaforo 3960;checador 4040;reloj 4080',
    zo: [[1330, [['reloj', 'reloj', 'reloj', 'reloj'], ['checador', 'aviso', 'aviso', 'nube']]], [2560, [['checador', 'checador', 'reloj', 'reloj'], ['archivero', 'nube', 'nube']]], [3500, [['aviso', 'reloj', 'aviso', 'reloj', 'aviso'], ['archivero', 'archivero']]]],
    pared: [1290, 1900, 2090, 2700, 3280, 3920], jefe: 'turno'
  };
  const cieloR = {
    id: 5, n: 'CIELO ROSA', sub: 'PROHIBIDO MIRAR ABAJO', d: ['EL PORTAL SE ABRIÓ ALLÁ ARRIBA.', 'POR SUERTE, EL ROBOT TRAÍA JETS.', 'VUELA Y NO CHOQUES CON LOS ANUNCIOS.'], lar: 5700, vuela: 1.7, suelo: [], pl: [], tol: [],
    ob: [[560, 90, 'rafaga'], [1010, 190, 'taco'], [1330, 70, 'jaula', 'pizza'], [1900, 200, 'jaula', 'dona'], [2110, 80, 'cohete'], [2560, 206, 'jaula', 'refres'], [2900, 100, 'taco'], [3340, 88, 'jaula', 'hamb'], [3560, 190, 'esp'], [3900, 150, 'chile'], [4300, 196, 'jaula', 'pizza'], [4480, 80, 'taco'], ...[0, 1, 2, 3, 4].map(i => [760 + i * 30, 150 - Math.round(Math.sin(i / 4 * 3.14) * 40), 'estrella']), ...[0, 1, 2, 3, 4].map(i => [3080 + i * 30, 130 + Math.round(Math.sin(i / 4 * 3.14) * 40), 'estrella'])],
    en: 'nube 1000 180;correo 1700 110;nube 2080 130;dron 2560 90;memo 3100 200;memo 3130 60;dron 3380 150;correo 3880 80;nube 4320 110;correo 4780 170;memo 520 90;memo 560 120;memo 600 150;nube 720 90;nube 860 150;correo 960 110;memo 1080 190;memo 1110 170;memo 1140 150;dron 1260 120;nube 1420 80;correo 1520 160;correo 1640 90;memo 1760 80;memo 1790 100;memo 1820 120;memo 1850 140;dron 2020 90;dron 2060 180;nube 2200 120;correo 2380 100;nube 2460 170;memo 2640 200;memo 2670 180;memo 2700 160;memo 2730 140;dron 2860 130;correo 3000 90;correo 3040 180;nube 3240 110;nube 3300 170;memo 3440 80;memo 3460 200;memo 3500 100;memo 3520 180;dron 3700 100;correo 3820 150;nube 3980 90;dron 4120 160;memo 4200 100;memo 4230 120;memo 4260 140;correo 4400 90;correo 4440 190;dron 4600 110;nube 4700 160;memo 4860 90;memo 4880 130;memo 4900 170;correo 5000 130',
    zo: [[1880, [['memo', 'memo', 'correo', 'nube'], ['dron', 'memo', 'memo', 'dron']]], [3860, [['correo', 'correo', 'nube', 'memo'], ['dron', 'dron', 'correo', 'memo', 'memo']]]],
    muro: [[1200, 'b', 92, 'LUNES|TODO EL MES'], [1580, 't', 100, 'JUNTA|A LAS 7 AM'], [2300, 'b', 118, 'ESTO PUDO SER|UN CORREO'], [2780, 't', 92, 'FALTAN|5 DÍAS'], [3160, 'b', 78, 'SONRÍA|ES OBLIGATORIO'], [3640, 't', 112, 'URGENTE|DESDE AYER'], [4080, 'b', 104, 'FILA ÚNICA|SOLO HAY OTRA'], [4560, 't', 84, 'NO HAY|SISTEMA']], jefe: 'tormenta'
  };
  N[2].sale = 'AL FONDO SE ABRE UN HANGAR...'; robot.sale = 'EL PORTAL SE ABRE EN EL CIELO...';
  N.splice(3, 0, robot, cieloR);
}

/* ---------- enemigos del cielo ---------- */
Object.assign(ENE2, { memo: { hp: 1, w: 30, h: 16, p: 120, c: ['#ffffff', '#c8d8f0', '#ff4f8a'], v: 1 }, correo: { hp: 3, w: 32, h: 24, p: 200, c: ['#fff4dc', '#ff4f8a', '#ffd24a'], v: 1 }, dron: { hp: 7, w: 38, h: 28, p: 350, c: ['#46587a', '#ff2b4a', '#ffd24a'], v: 1, g: 24 } });
Object.assign(BICHO, {
  memo: [42, 26, (p, f) => { const y = [0, 1, 0, -1][f % 4]; p.P([[1, 13 + y], [38, 3 + y], [32, 14 + y]], '#ffffff'); p.P([[1, 13 + y], [32, 14 + y], [36, 22 + y], [20, 18 + y]], '#b8c8ea'); p.P([[14, 14 + y], [32, 14 + y], [22, 22 + y]], '#8a9ad0'); for (let i = 0; i < 3; i++) p.R(18 + i * 5, 10 + y - i, 3, 1, '#ff4f8a'); p.R(11, 11 + y, 2, 2, '#d81e33'); p.R(9, 9 + y, 5, 1, PAL.tinta); }],
  correo: [52, 40, (p, f) => { const a = [-9, -3, 5, -3][f % 4]; p.P([[24, 16], [42, 6 + a], [50, 12 + a], [34, 22]], '#ffffff'); p.P([[24, 16], [32, 4 + a], [40, 4 + a], [32, 20]], '#d8e6ff'); p.B(6, 13, 32, 22, '#ffe9b8'); p.L(7, 14, 21, 25, 1, 1, '#c89a5a', 0); p.L(37, 14, 23, 25, 1, 1, '#c89a5a', 0); p.E(31, 30, 4, 4, '#ff2b4a'); ojoM(p, 14, 21, 3.6); ojoM(p, 24, 21, 3.6); cejas(p, 14, 17, 10); boca(p, 12, 28, 4, 4); }],
  dron: [56, 42, (p, f) => { const w = f % 2 ? 14 : 8; for (const x of [12, 44]) { p.L(x - w, 6, x + w, 6, 1, 1, '#d8f0ff', 0); p.R(x - 1, 6, 3, 8, '#8fa0b8'); } p.L(12, 14, 44, 14, 2, 2, '#8fa0b8'); p.E(28, 21, 17, 12, PLOMO); p.E(23, 14, 6, 2, '#a8c0e8', 0); p.E(23, 22, 8.4, 8.4, '#ffffff'); p.E(21, 22, 4.6, 4.6, '#ff2b4a'); p.R(19, 20, 2, 2, '#ffffff'); p.L(13, 13, 30, 16, 1.4, 1.4, PAL.tinta, 0); p.L(28, 33, 24, 39, 1.6, 1.6, '#8fa0b8'); p.R(38, 20, 4, 2, f % 2 ? '#ff2b4a' : '#ffd24a'); }]
});
function actVol(e) {
  const p = cerca(e.x), dif = (1 + .36 * M.n / (NIV.length - 1)) * DF().mo, av = M.av || 0, ver = enPant(e) && e.x < M.cam + W - 6 && (!V.p || e.x < M.cam + V.x + V.w + 8 && e.x > M.cam + V.x - 8); e.t0++; e.fl--; e.e = (e.e || 0) + 1; e.dir = -1; if (e.y0 === undefined) e.y0 = e.y;
  const po = M.bl.some(b => b.k === 'portal' && Math.hypot(b.x - e.x, b.y - e.y + 14) < 190);
  if (po) { e.x += av; e.y0 = e.y; } else if (corre() && e.t !== 'dron' && !(e.t === 'correo' && e.k > 0 && e.k < 26) && (e.x += av * .45, 0)) { } else if (e.t === 'memo') { e.x -= 2.3 * dif; e.y = e.y0 + Math.sin(e.e / 17) * 24; e.f = e.e / 6 | 0; }
  else if (e.t === 'nube') { e.x -= .7 * dif; e.y = e.y0 + Math.sin(e.e / 28) * 16; e.f = e.e / 6 | 0; if (ver && e.e % 58 === 40) { SND.fx('disparo'); for (const s of [-1.5, -.2, 1.1]) tiro(e.x, e.y - 4, s - .8, .4, 'pepe', { g: .05, r: 4 }); } }
  else if (e.t === 'correo') { // se acomoda, tiembla y embiste
    if (e.e < 80 || !ver && e.e < 200) { e.x -= .9; e.y += lim((p.y - 8 - e.y) * .03, -1.2, 1.2); e.k = 0; } else if ((e.k = (e.k || 0) + 1) < 26) { e.x += av + Math.sin(e.k * 2) * 1.6; if (e.k === 1) SND.fx('alerta'); } else e.x -= 5.2 * dif; e.f = e.e / (e.k > 25 ? 2 : 5) | 0;
  } else { const X = M.cam + W - (V.p ? 190 : 80); if (e.e > 620) e.x -= 2.4; else e.x += (X + Math.sin(e.e / 50) * 26 - e.x) * .04 + av; e.y += lim((p.y - 6 - e.y) * .02, -.9, .9) + Math.sin(e.e / 20) * .4; e.f = e.e / 2 | 0; if (ver && e.e % 78 === 50) { SND.fx('disparo'); const A = Math.atan2(p.y - 18 - e.y + 12, p.x - e.x); for (const q of J.dif === 0 ? [0] : [-.22, 0, .22]) tiro(e.x - 12, e.y - 12, Math.cos(A + q) * 2.7, Math.sin(A + q) * 2.7, 'gajo', { r: 4 }); } }
  e.y = lim(e.y, 48, 250); for (const q of M.js) if (!q.fuera && Math.abs(q.x - e.x) < e.w / 2 + 7 && q.y > e.y - e.h + 4 && q.y - 34 < e.y - 2) { lastima(q, 1, -1); }
  if (e.x < M.cam - 50) e.muerto = 1;
}

/* ---------- volar ---------- */
function ojoAzul(p) { p.act--; p.vx = 0; p.cr = false; p.aim = 'f'; const x0 = p.x + p.dir * 14, y = p.y - 32; if (p.act === 64) { SND.fx('rayo'); M.flash = 4; } M.sac = p.act > 64 ? 1 : 3; if (p.act <= 64 && p.act % 5 === 0) objetivos().forEach(e => { const [a, b, w, h] = caja(e); if (enPant(e) && (p.dir > 0 ? a + w > x0 : a < x0) && b < y + 13 && b + h > y - 13) { hiere(e, 1.7); chispa(lim(p.x + p.dir * W, a, a + w), lim(y, b, b + h), ['#ffffff', '#5fe2ff', '#c77aff'], 5, 3.5); } }); M.be = M.be.filter(b => !(Math.abs(b.y - y) < 14 && (b.x - x0) * p.dir > 0)); }
function actVuela(p, c) {
  p.inv--; p.cd--; p.dol--; p.cdg--; p.lan--; p.das--; p.cdd--; ayudas(p); const dx = (c.de ? 1 : 0) - (c.iz ? 1 : 0), dy = (c.ab ? 1 : 0) - (c.ar ? 1 : 0), n = dx && dy ? .75 : 1, v = (p.H.vel * .55 + 1.35) * (p.tur > 0 ? 1.25 : 1) * n; p.cr = p.suelo = false; p.dir = p.auto > 0 ? p.dir : 1; p.aim = 'f'; p.buf = 0;
  if (p.auto > 0) actAuto(p, c); else if (p.act > 0) ojoAzul(p);
  else { if (c.n.sa && !(p.cdd > 0)) { p.das = 13; p.cdd = 42; p.dvx = dx || (dy ? 0 : 1); p.dvy = dy; p.inv = Math.max(p.inv, 15); SND.fx('salto'); } const k = p.das > 0; p.vx += ((k ? p.dvx * 5.6 : dx * v) - p.vx) * (k ? .6 : .2); p.vy += ((k ? p.dvy * 4.8 : dy * v) - p.vy) * (k ? .6 : .2); if (k && M.t % 2) M.fx.push({ x: p.x - 8, y: p.y - 20, vx: -1, vy: 0, t: 14, T: 14, bola: 7, c: PAL.cian, g: 0 }); }
  if (p.auto > 0) p.vy += (dy * 2.4 - p.vy) * .2; if (p.act > 0) p.vy *= .6;
  if (c.fu && p.cd <= 0 && !p.act && !p.auto) { const a = M.bl.length; dispara(p); for (let i = a; i < M.bl.length; i++) if (M.bl[i].g) M.bl[i].g = .05; p.rec = 4; } p.rec--; if (c.n.gr) { const n = M.bl.length; lanzaBroco(p); if (M.bl.length > n) { const b = M.bl[n]; b.vx += 2; b.vy = -1; b.g = .05; b.t = 44; } } if (c.n.es) especial(p);
  p.x = lim(p.x + p.vx + (M.av || 0), M.cam + 18, M.cam + W - 22); p.y = lim(p.y + p.vy, V.p ? 44 : 66, 252); p.segx = p.x;
  if (M.t % 3 === 0 && !p.auto) M.fx.push({ x: p.x - 13, y: p.y - 6, vx: -1.2 + (M.av || 0), vy: 1.2, t: 12, T: 12, bola: 3, c: '#ffffff', g: 0 });
  for (const [x, y, w, h] of M.cho) if (p.x + 6 > x && p.x - 6 < x + w && p.y - 4 > y && p.y - 32 < y + h) lastima(p, 1, -.6);
  recoge(p);
}
const cajaMuro = ([x, k, h]) => k === 'b' ? [[x - 50, 270 - h, 100, 44], [x - 4, 314 - h, 8, 90]] : [[x - 50, h - 44, 100, 44]];
function pintaJet(p, x, y) { // mochila, detrás del personaje
  const f = REDUCE ? 8 : 7 + (M.t * 5 % 7) + (p.das > 0 ? 9 : 0) + (p.vx > .4 ? 3 : 0), T = PAL.tinta; g.save(); g.translate(x - 13, y - 34); for (const q of [-5, 3]) { for (const [w, l, c] of [[7, f + 3, '#ff5a2a'], [5, f, '#ffd24a'], [2, f * .6, '#ffffff']]) { g.fillStyle = c; g.beginPath(); g.moveTo(q + 4 - w / 2, 20); g.lineTo(q + 4 + w / 2, 20); g.lineTo(q + 2 - f * .3, 20 + l); g.fill(); } rr(g, q, 0, 8, 21, T); rr(g, q + 1, 1, 6, 18, '#c8d8f0'); rr(g, q + 1, 1, 2, 18, '#ffffff'); rr(g, q + 1, 5, 6, 3, '#ff2bd6'); rr(g, q + 1, 18, 6, 2, '#5a6a8a'); } g.restore();
}
function pintaMuro([x, k, h, t], cam) { const X = x - cam, T = PAL.tinta; if (X < -90 || X > W + 90) return; const y = k === 'b' ? 270 - h : h - 44, [a, b] = t.split('|');
  if (k === 'b') { for (const q of [-22, 18]) { rr(g, X + q - 1, y + 40, 8, 280, T); rr(g, X + q, y + 40, 6, 280, '#5a3a8a'); rr(g, X + q, y + 40, 2, 280, '#a07ad8'); } } else { for (const [r, c] of [[1, T], [0, '#ff7a3a']]) { g.fillStyle = c; g.beginPath(); g.ellipse(X, y - 28, 44 + r, 17 + r, 0, 0, 7); g.fill(); } rr(g, X - 34, y - 38, 50, 3, '#ffd0a0'); rr(g, X - 42, y - 28, 84, 4, '#fff4dc'); g.fillStyle = '#ff7a3a'; g.beginPath(); g.moveTo(X + 36, y - 28); g.lineTo(X + 56, y - 42); g.lineTo(X + 56, y - 14); g.fill(); for (const q of [-30, 28]) rr(g, X + q, y - 14, 2, 16, '#fff4dc'); }
  rr(g, X - 51, y - 1, 102, 46, T); rr(g, X - 50, y, 100, 44, '#fff4dc'); rr(g, X - 47, y + 3, 94, 38, '#c81e5a'); txt(g, a, X, y + 9, '#ffffff', { a: 'c' }); txt(g, b, X, y + 25, '#ffe27a', { a: 'c' }); for (let i = 0; i < 9; i++) rr(g, X - 48 + i * 12, y + 1, 2, 2, (i + (M.t >> 3)) % 2 ? '#ffb02a' : '#ffffff'); }

/* ---------- robot ---------- */
const ROBMAX = 16, COLR = { dana: '#ff4fb8', pug: '#3a9af0', gomini: '#46cc62', copi: '#ff8a2a' };
const robPza = (id, k) => spr('rob' + id + k, { t: 76, a: 46, u: 30, z: 30, m: 22 }[k], { t: 58, a: 26, u: 26, z: 18, m: 26 }[k], p => {
  const c = COLR[id], o = mezH(c), brillo = (x, y, w) => { p.R(x, y, w, 2, '#ffffff'); p.R(x, y + 2, 2, 3, '#ffffff'); }, azucar = l => l.forEach(([x, y]) => p.R(x, y, 1, 1, '#ffffff'));
  if (k === 't') { p.B(24, 46, 28, 11, '#5a6a8a'); p.P([[10, 8], [16, 3], [60, 3], [66, 8], [68, 40], [60, 49], [16, 49], [8, 40]], c); p.E(8, 15, 7, 8, o); p.E(68, 15, 7, 8, o); brillo(15, 8, 14); p.B(24, 26, 28, 16, '#2a1650'); for (let i = 0; i < 4; i++) p.R(27 + i * 6, 29, 4, 10, ['#7CFF3A', '#F6FF3D', '#ff8a1f', '#ff2bd6'][i]); azucar([[20, 20], [58, 14], [61, 32], [14, 34], [40, 12], [50, 20], [30, 16], [18, 44], [57, 44]]); }
  if (k === 'a') { p.E(9, 13, 8, 8, o); p.L(9, 13, 26, 13, 7, 7, c); p.B(24, 3, 17, 20, '#5a6a8a'); p.R(26, 5, 13, 2, '#c8d8f0'); p.E(41, 13, 4, 7, '#1b0633'); p.E(41, 13, 2, 4, '#F6FF3D', 0); brillo(8, 7, 8); }
  if (k === 'u') { p.B(5, 4, 21, 19, c); for (const y of [8, 13, 18]) p.R(17, y, 9, 1, o); p.L(6, 18, 14, 21, 3, 3, o); brillo(7, 6, 7); }
  if (k === 'z') { p.P([[4, 5], [18, 3], [27, 9], [28, 16], [2, 16]], c); p.R(3, 14, 25, 2, '#5a6a8a'); brillo(7, 6, 7); }
  if (k === 'm') { p.L(11, 4, 11, 21, 6, 7, o); p.R(7, 11, 9, 3, '#5a6a8a'); }
});
function subeRob(p) { p.rob = ROBMAX; p.rt = 0; p.vx = p.vy = 0; p.mon = 0; p.cr = false; p.act = 0; p.auto = 0; p.inv = Math.max(p.inv, 60); p.y = GY; p.suelo = true; SND.fx('motor'); SND.fx('ok'); M.flash = 5; onda(p.x, GY - 46, 90, COLR[p.id], 22); if (!M.yaTip) { M.yaTip = 1; M.tip = 330; } }
function golpeRob(p, d, dx) { if (p.inv > 0 || p.esc > 0 || M.fin) return; p.rob -= d; p.inv = J.dif === 0 ? 45 : 28; p.dol = 10; p.vx = dx * 1.6; J.racha = 0; if (M.jefe && M.jefe.act) M.golpeJefe = 1; M.sac = 5; SND.fx('dolor'); chispa(p.x, p.y - 46, [COLR[p.id], '#ffffff', AMBAR], 12, 3.4);
  if (p.rob <= 0) { p.rob = 0; p.rt = 300; p.inv = 130; p.vy = -7; p.suelo = false; p.y = GY - 40; explota(p.x, p.y, 44, [COLR[p.id], '#ffffff', AMBAR]); for (let i = 0; i < 10; i++) M.fx.push({ x: p.x, y: p.y - 10, vx: rnd(-3, 3), vy: rnd(-6, -2), t: 60, c: COLR[p.id], s: 6, g: .2 }); letra(p.x, p.y - 70, '¡AHÍ VIENE OTRO ROBOT!', PAL.lim); } }
function actRob(p, c) {
  p.inv--; p.cd--; p.dol--; p.cdg--; p.pu--; p.apl--; ayudas(p); const dx = (c.de ? 1 : 0) - (c.iz ? 1 : 0), col = COLR[p.id]; p.cr = p.suelo && c.ab;
  p.vx += ((p.cr ? 0 : dx * 1.95 * (p.tur > 0 ? 1.35 : 1)) - p.vx) * .2; if (dx) p.dir = dx; p.aim = c.ar ? (dx ? 'fu' : 'u') : c.ab && !p.suelo ? (dx ? 'fd' : 'd') : 'f'; p.fr += Math.abs(p.vx) * .1;
  { const f = p.fr / Math.PI | 0; if (p.suelo && f !== p.fp) { p.fp = f; if (Math.abs(p.vx) > .8) { SND.fx('bajo'); M.sac = Math.max(M.sac, 1.4); polvo(p.x + p.dir * 12, GY, 2); } } }
  if (c.n.sa && p.suelo) { p.vy = -7.6; p.suelo = false; SND.fx('salto'); polvo(p.x, GY, 6); }
  let x = p.x + p.vx; for (const w of M.par) { if (p.x < w.x && x + 32 > w.x - 14) { x = Math.min(x, w.x - 46); p.vx = 0; } else if (p.x > w.x && x - 32 < w.x + 14) { x = Math.max(x, w.x + 46); p.vx = 0; } } p.x = lim(x, M.cam + 30, M.cam + W - 32);
  p.vy = Math.min(8, p.vy + .34); p.y += p.vy; if (p.y >= GY) { if (p.vy > 4) { p.apl = 9; M.sac = 8; SND.fx('sello'); for (const s of [-1, 1]) chispa(p.x + s * 26, GY, ['#ffffff', col], 9, 4); onda(p.x, GY, 80, '#ffffff', 14); M.en.forEach(e => { if (!e.muerto && !ENE[e.t].v && Math.abs(e.x - p.x) < 74 && e.y > GY - 30) { hiere(e, 7); e.vy = -4; } }); } p.y = GY; p.vy = 0; p.suelo = true; } p.segx = p.x;
  const caj = [p.dir > 0 ? p.x : p.x - 76, p.y - 96, 76, 96], den = ([a, b, w, h]) => a < caj[0] + caj[2] && a + w > caj[0] && b < caj[1] + caj[3] && b + h > caj[1];
  if (c.fu && p.cd <= 0) {
    const cer = objetivos().filter(e => !e.muerto && !e.inm && den(caja(e))), mu = M.par.filter(w => den([w.x - 14, GY - 120, 28, 120]));
    if (p.aim === 'f' && (cer.length || mu.length)) { p.pu = 14; p.cd = 17; SND.fx('sello'); M.sac = Math.max(M.sac, 4); const X = p.x + p.dir * 58; chispa(X, p.y - 44, ['#ffffff', col, PAL.lim], 14, 4); onda(X, p.y - 44, 34, '#ffffff', 10); cer.forEach(e => { hiere(e, 9); if (!e.jefe && e.hp > 0) { e.vx = p.dir * 4; e.x += p.dir * 14; } }); mu.forEach(w => golpeMuro(w, 5)); M.be = M.be.filter(b => !den([b.x, b.y, 1, 1])); }
    else canonRob(p);
  } p.rec--;
  if (c.n.gr) { const n = M.bl.length; lanzaBroco(p); if (M.bl.length > n) { const b = M.bl[n]; b.y -= 44; b.x += p.dir * 18; } }
  if (c.n.es && p.esp > 0) { p.esp--; SND.fx('esp'); M.flash = 5; p.inv = Math.max(p.inv, 80); presenta(p); M.be = []; for (let i = 0; i < 16; i++) M.bl.push({ k: 'gomon', x: p.x + rnd(-20, 20), y: p.y - 90, vx: (i - 7.5) * .8, vy: -4 - i % 3, d: 4, r: 7, t: 120 + i * 3, guia: 1, p, col: pick(['#ff4fb8', '#3a9af0', '#7CFF3A', '#ff8a2a', '#F6FF3D']) }); }
  for (const e of M.en) if (!e.muerto && !ENE[e.t].v && Math.abs(e.x - p.x) < 28 + e.w / 4 && e.y > p.y - 40 && M.t - (e.pis || -99) > 16) { e.pis = M.t; hiere(e, 4); e.vx = sgn(e.x - p.x) * 3; chispa(e.x, e.y - 10, '#ffffff', 4); }
  for (const o of M.ob) if (dura(o) && Math.abs(o.x - p.x) < 38 && o.y > p.y - 60) { o.hp = 0; abre(o, p); } recoge(p);
}
/* el cañón del robot dispara a la manera de cada piloto; si trae un arma, la usa más fuerte */
function canonRob(p) {
  const a = ANG[p.aim], C = Math.cos(a) * p.dir, S = Math.sin(a), X = p.x + p.dir * 14 + C * 36, Y = p.y - 48 + S * 36, A = Math.atan2(S, C); M.fx.push({ x: X, y: Y, vx: 0, vy: 0, t: 5, T: 5, bola: 10, c: '#ffffff', g: 0 }); p.rec = 5;
  if (p.arma) { const n = M.bl.length, x = p.x, y = p.y; p.x += p.dir * 14 + C * 20; p.y -= 28 - S * 20; dispara(p); p.x = x; p.y = y; for (let i = n; i < M.bl.length; i++) { M.bl[i].d *= 1.6; M.bl[i].r += 2; } return; }
  const b = (an, v, o) => M.bl.push(Object.assign({ k: 'gomon', x: X, y: Y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, d: 3, r: 8, z: 16, t: 60, p, col: COLR[p.id] }, o));
  if (p.id === 'dana') { SND.fx('goma'); b(A + rnd(-.05, .05), 8, { d: 2.3, z: 14, col: pick([PAL.lima, PAL.mag, PAL.nar, PAL.lim]) }); p.cd = 8; }
  if (p.id === 'pug') { SND.fx('pelota'); b(A, 6.6, { d: 4.6, r: 10, z: 20, bo: 1, g: .15, rb: 3, vy: S * 6.6 - (p.aim === 'f' ? 1 : 0), col: '#d8ff3a' }); p.cd = 14; }
  if (p.id === 'gomini') { SND.fx('estrella'); for (const q of [-.2, 0, .2]) b(A + q, 6.4, { d: 2.1, z: 13, col: q ? PAL.lima : '#ffd24a' }); p.cd = 15; }
  if (p.id === 'copi') { SND.fx('luna'); b(A, 5.6, { d: 3.3, guia: 1, t: 90, col: '#ff8a2a' }); p.cd = 13; }
}
function barraRob(p, x, y) { txt(g, 'ROBOT', x, y, '#ffffff'); rr(g, x + 32, y - 1, 52, 9, PAL.tinta); rr(g, x + 33, y, 50, 7, '#4a1a5a'); const w = 50 * p.rob / ROBMAX; rr(g, x + 33, y, w, 7, p.rob < 6 && M.t & 8 ? '#ff2b6a' : COLR[p.id]); rr(g, x + 33, y, w, 2, '#ffffff'); }
function golpeMuro(w, d) { w.hp -= d; w.fl = 4; if (w.hp <= 0 && !w.ido) { w.ido = 1; if (w.t) { M.tir++; letra(w.x, GY - w.h - 6, '¡CRECES!', PAL.lima); suma(500); } M.sac = 8; for (let i = 0; i < 4; i++) explota(w.x, GY - 16 - i * 30, 20, ['#8a6a4a', '#c89a5a', '#fff4dc']); for (let i = 0; i < 12; i++) M.fx.push({ x: w.x, y: GY - rnd(110), vx: rnd(-1, 4), vy: rnd(-5, -1), t: 60, c: pick(['#8a6a4a', '#c89a5a', '#5a7aa8']), s: 7, g: .22 }); suma(200, w.x, GY - 126); if (rnd() < .4) suelta(w.x, GY - 40); } }
function pintaRob(p, x, y, vacio) {
  const id = p.id, d = p.dir, an = !p.suelo, sq = p.apl > 0 ? p.apl / 9 * 5 : p.cr ? 9 : 0, A = 13, mov = !vacio && Math.abs(p.vx) > .3, bo = mov ? Math.abs(Math.sin(p.fr)) * 2 : vacio ? 0 : Math.sin(M.t / 16) * .8, by = Math.round(sq - bo), pie = k => { if (an) return [k ? -13 : 9, k ? -2 : -7]; if (!mov) return [k ? -15 : 13, 0]; const a = p.fr + (k ? Math.PI : 0); return [Math.cos(a) * A * 1.3, -Math.max(0, -Math.sin(a)) * 9]; };
  g.save(); g.translate(Math.round(x), Math.round(y) + 1); g.scale(d, 1); if (vacio) g.globalAlpha = .92; const pz = (k, a, b) => g.drawImage(robPza(id, k), Math.round(a), Math.round(b)), pu = p.pu > 0 ? Math.sin(p.pu / 14 * Math.PI) * 34 : 0;
  { const [a, b] = pie(1); pz('m', a - 13 + 2, -34 + by + b * .6); pz('z', a - 14, -17 + b); } if (!(pu > 0)) pz('u', -44, -50 + by);
  { const [a, b] = pie(0); pz('m', a - 12, -34 + by + b * .6); pz('z', a - 13, -17 + b); }
  // cabina de vidrio con el piloto
  const cy = -78 + by; for (const [r, c] of [[21, PAL.tinta], [20, '#dff6ff'], [18, '#2a4a8a']]) { g.fillStyle = c; g.beginPath(); g.arc(0, cy, r, 0, 7); g.fill(); } if (!vacio && RETR[id].complete) { g.save(); g.beginPath(); g.arc(0, cy, 18, 0, 7); g.clip(); g.drawImage(RETR[id], -18, cy - 17, 37, 37); g.restore(); } g.globalAlpha = .3; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-8, cy - 9, 7, 4, -.6, 0, 7); g.fill(); g.globalAlpha = 1; rr(g, -1, cy - 28, 2, 8, '#c8d8f0'); rr(g, -2, cy - 31, 4, 4, M.t & 16 ? '#ff2b4a' : '#ffd24a');
  pz('t', -38, -66 + by);
  g.save(); g.translate(14, -48 + by); g.rotate(vacio ? .9 : ANG[p.aim] || 0); g.drawImage(robPza(id, 'a'), -9 - (p.rec > 0 ? 4 : 0), -13); g.restore(); if (pu > 0) { rr(g, 6, -46 + by, 16 + pu, 12, PAL.tinta); rr(g, 6, -45 + by, 16 + pu, 10, '#8fa0b8'); pz('u', 8 + pu, -54 + by); }
  g.restore();
}
function pintaPared(w, cam) { const x = Math.round(w.x - cam + (w.fl-- > 0 ? Math.sin(M.t * 3) * 2 : 0)); if (x < -30 || x > W + 30) return; for (let i = 0; i < 4; i++) { const y = GY - 30 * (i + 1); rr(g, x - 15, y - 1, 30, 31, PAL.tinta); rr(g, x - 14, y, 28, 29, i % 2 ? '#a8784a' : '#8a5f3a'); rr(g, x - 14, y, 28, 2, '#e8bc84'); rr(g, x - 14, y + 13, 28, 2, '#5a3a24'); rr(g, x - 2, y, 4, 29, '#d8b07a'); } rr(g, x - 13, GY - 75, 26, 13, '#ff2b4a'); txt(g, 'ALTO', x, GY - 72, '#ffffff', { a: 'c' }); const k = 1 - w.hp / w.max; if (k > .25) for (const [a, b, c, d] of [[-10, 20, 4, 40], [4, 40, -6, 62], [10, 80, -4, 98]].slice(0, k > .6 ? 3 : 2)) { g.strokeStyle = PAL.tinta; g.lineWidth = 2; g.beginPath(); g.moveTo(x + a, GY - b); g.lineTo(x + c, GY - d); g.stroke(); } }

/* ---------- jefes ---------- */
const jefeTurno = f => spr('jt' + f, 104, 104, p => { // cuerpo de archiveros con cabeza de reloj checador
  p.B(10, 38, 84, 62, '#7f95a8'); p.R(12, 40, 80, 2, '#e0ecf6'); for (const y of [57, 78]) { p.R(12, y, 80, 1, PAL.tinta); p.B(40, y + 7, 24, 4, '#ffd24a'); } p.B(18, 45, 20, 7, '#fff4dc'); p.R(20, 48, 14, 1, '#8fa0b8'); p.E(12, 48, 12, 12, '#5a6f86'); p.E(92, 48, 12, 12, '#5a6f86'); for (const [x, y] of [[74, 47], [80, 47], [86, 47]]) p.R(x - 10, y, 3, 3, '#ff2b4a');
  p.B(24, 2, 56, 40, f === 2 ? '#c8462a' : '#c89a5a'); p.R(26, 4, 52, 2, '#ffe8b8'); p.E(42, 19, 11, 11, '#fff8e0'); p.E(64, 19, 11, 11, '#fff8e0'); p.E(39, 20, 4, 5, '#d81e33'); p.E(61, 20, 4, 5, '#d81e33'); p.L(28, 6, 50, 14, 2.6, 2.6, PAL.tinta, 0); p.L(56, 14, 78, 6, 2.6, 2.6, PAL.tinta, 0); const h = f ? 9 : 6; p.B(32, 31, 40, h, '#3a0a1a'); for (let i = 0; i < 12; i++) p.M(33 + i * 3, 32, ['oo', '.o'], { o: '#ffffff' }); if (f === 2) { p.L(70, 44, 60, 56, 1, 1, PAL.tinta, 0); p.L(60, 56, 68, 70, 1, 1, PAL.tinta, 0); p.L(24, 66, 36, 74, 1, 1, PAL.tinta, 0); }
});
const jefeTormenta = f => spr('jo' + f, 180, 124, p => {
  const c = f === 2 ? '#6a3a8a' : '#59639a'; for (const [x, y, r] of [[34, 66, 26], [146, 66, 27], [62, 40, 29], [112, 36, 31], [90, 66, 38], [60, 78, 26], [122, 80, 27]]) p.E(x, y, r, r * .86, c); p.E(90, 70, 46, 28, c, 0); p.E(56, 28, 14, 7, '#a8b4e8', 0); p.E(108, 20, 14, 6, '#a8b4e8', 0);
  p.E(66, 58, 14, 14, '#fff6d8'); p.E(104, 58, 14, 14, '#fff6d8'); p.E(61, 60, 6, 7, f === 2 ? '#ff2b4a' : '#e8a01a'); p.E(99, 60, 6, 7, f === 2 ? '#ff2b4a' : '#e8a01a'); p.R(59, 57, 2, 3, PAL.tinta); p.R(97, 57, 2, 3, PAL.tinta); p.L(48, 40, 78, 52, 3.2, 3.2, PAL.tinta, 0); p.L(92, 52, 122, 40, 3.2, 3.2, PAL.tinta, 0);
  const h = f ? 14 : 8; p.E(84, 88, 26, h, '#2a0a3a'); for (let i = 0; i < 7; i++) p.P([[62 + i * 6, 88 - h * .7], [68 + i * 6, 88 - h * .7], [65 + i * 6, 94 - h * .5]], '#ffffff', 0); for (const x of [30, 150]) p.P([[x, 88], [x + 10, 88], [x + 4, 100], [x + 12, 100], [x - 4, 120], [x + 1, 105], [x - 6, 105]], '#F6FF3D');
});
const nuevosJefes = () => Object.assign(JEFES, {
  turno: { n: 'EL JEFE DE TURNO', hp: 560, x: 390, ini: e => Object.assign(e, { y: GY - 250, vy: 0, dir: -1, vx: 0, fr: 0, pu: 0 }), caja: e => [e.x - 42, e.y - 134, 84, 134], act(e) {
    const p = cerca(e.x), dx = p.x - e.x, f = e.hp < e.max * .5; if (f && !e.fur) { e.fur = 1; letra(e.x, e.y - 150, '¡HORAS EXTRA!', PAL.mag); M.flash = 8; SND.fx('alerta'); suelta(M.cam + 90, 60, 'taco'); }
    e.vy += .36; e.y += e.vy; if (e.y >= GY) { if (e.vy > 3) { M.sac = 11; SND.fx('sello'); chispa(e.x, GY, ['#fff4dc', AMBAR], 26, 5); for (const s of [-1, 1]) tiro(e.x + s * 40, GY - 8, s * 2.9, 0, 'onda', { r: 8, t: 120 }); } e.y = GY; e.vy = 0; }
    e.k--; e.pu--; if (e.k <= 0) { e.m = { anda: 'hojas', hojas: 'salto', salto: 'timbre', timbre: 'anda' }[e.m] || 'anda'; e.k = { anda: 240, hojas: 140, salto: 190, timbre: 130 }[e.m]; } if (e.pu < -4) e.dir = sgn(dx); e.vx = 0; e.f = f ? 2 : e.m === 'timbre' || e.pu > 0 ? 1 : 0;
    if (e.m === 'anda') { if (e.pu < -26 && Math.abs(dx) < 118) { e.pu = 36; SND.fx('alerta'); } if (e.pu < 0) e.vx = Math.abs(dx) > 100 ? e.dir * (f ? 1.7 : 1.2) : Math.abs(dx) < 74 ? -e.dir * 1.6 : 0; if (e.pu === 12) { SND.fx('sello'); M.sac = 6; const X = e.x + e.dir * 84; chispa(X, GY - 50, ['#ffffff', AMBAR], 14, 4); for (const q of M.js) if (!q.fuera && (q.x - e.x) * e.dir > 0 && Math.abs(q.x - e.x) < 124 && q.y > GY - 74) lastima(q, q.rob ? 3 : 1, e.dir * 2); } }
    if (e.m === 'hojas' && e.k < 118 && e.k % (f ? 11 : 16) === 0) { SND.fx('disparo'); const T = 52; tiro(e.x + e.dir * 20, e.y - 120, lim((dx + rnd(-50, 50)) / T, -5, 5), -3.6, 'papa', { g: .15, r: 5 }); }
    if (e.m === 'salto') { if (e.k % 86 === 60) { e.vy = -9.4; e.sx = lim(dx / 56, -3.4, 3.4); SND.fx('salto'); } if (e.y < GY) e.vx = e.sx; }
    if (e.m === 'timbre') { if (e.k === 116) SND.fx('alerta'); if (e.k < 104 && e.k % (f ? 22 : 30) === 0) { SND.fx('disparo'); for (const a of [-.24, 0, .24]) { const A = Math.atan2(p.y - 40 - (e.y - 100), dx) + a; tiro(e.x + e.dir * 30, e.y - 100, Math.cos(A) * 2.7, Math.sin(A) * 2.7, 'burb'); } } if (e.k === 60 && M.en.length < 3) for (let i = 0; i < 2; i++) nace('reloj', M.cam + (i ? W + 20 : -20), GY); }
    e.x = lim(e.x + e.vx, M.cam + 50, M.cam + W - 50); const a = e.fr / Math.PI | 0; e.fr += Math.abs(e.vx) * .09; if (e.y >= GY && (e.fr / Math.PI | 0) !== a) { M.sac = Math.max(M.sac, 3); SND.fx('bajo'); }
  }, pinta(e) {
    const x = Math.round(e.x - M.cam), im = jefeTurno(e.f || 0), w = e.fl > 0 ? blanco('jt' + (e.f || 0), im) : im, T = PAL.tinta, an = e.y < GY, mv = Math.abs(e.vx) > .2 && !an, bo = mv ? Math.abs(Math.sin(e.fr)) * 3 : Math.sin(M.t / 14) * 1.2; g.globalAlpha = .4; rr(g, x - 44, GY + 1, 88, 4, T); g.globalAlpha = 1; g.save(); g.translate(x, Math.round(e.y) + 1); g.scale(-e.dir, 1);
    for (const k of [1, 0]) { const a = e.fr + (k ? Math.PI : 0), px = an ? (k ? 20 : -16) : mv ? -Math.cos(a) * 20 : k ? 22 : -20, py = an ? 4 : mv ? -Math.max(0, -Math.sin(a)) * 12 : 0; rr(g, px - 9, -42 - bo + py * .5, 18, 34, T); rr(g, px - 8, -41 - bo + py * .5, 16, 32, '#5a6f86'); rr(g, px - 8, -41 - bo + py * .5, 4, 32, '#a8bccf'); rr(g, px - 20, -13 + py, 34, 14, T); rr(g, px - 19, -12 + py, 32, 11, '#3a4a5a'); rr(g, px - 19, -12 + py, 32, 2, '#8fa0b8'); }
    const br = (lx, ly, ex) => { for (const [q, c] of [[13, T], [10, '#8fa0b8']]) { g.strokeStyle = c; g.lineWidth = q; g.beginPath(); g.moveTo(lx, ly); g.lineTo(ex[0], ex[1]); g.stroke(); } rr(g, ex[0] - 16, ex[1] - 13, 30, 27, T); rr(g, ex[0] - 15, ex[1] - 12, 28, 25, '#ff4f6a'); rr(g, ex[0] - 15, ex[1] - 12, 28, 3, '#ffb0b8'); for (let i = 0; i < 3; i++) rr(g, ex[0] - 15, ex[1] - 5 + i * 6, 9, 1, T); }; br(42, -86 - bo, [52, -52 + Math.sin(M.t / 12) * 3]);
    g.drawImage(w, -52, -134 - Math.round(bo)); const pu = e.pu > 12 ? 26 : e.pu > 0 ? -58 : 0; br(-40, -86 - bo, e.m === 'hojas' ? [-46, -116 + Math.sin(M.t / 3) * 6] : [-50 + pu, -54]); g.restore(); if (e.pu > 12 && e.pu % 8 < 5) txt(g, '!', x, e.y - 158, PAL.lim, { a: 'c', e: 2 });
  } },
  tormenta: { n: 'LA TORMENTA', hp: 280, x: 392, ini: e => Object.assign(e, { y: -70, a: 0 }), caja: e => [e.x - 62, e.y - 38, 124, 80], act(e) {
    const p = cerca(e.x), f = e.hp < e.max * .5; if (f && !e.fur) { e.fur = 1; letra(e.x - 20, e.y - 50, '¡ALERTA ROJA!', PAL.mag); M.flash = 8; SND.fx('alerta'); suelta(M.cam + 120, 70, 'taco'); } e.a += f ? .032 : .024;
    e.k--; if (e.k <= 0) { e.m = { rayos: 'granizo', granizo: 'viento', viento: 'baja', baja: 'rayos' }[e.m] || 'rayos'; e.k = { rayos: 230, granizo: 170, viento: 200, baja: 200 }[e.m]; if (e.m === 'viento') SND.fx('alerta'); } e.f = f ? 2 : e.m === 'granizo' || e.m === 'viento' ? 1 : 0;
    let ox = M.cam + 392, oy = 128 + Math.sin(e.a) * 46; if (e.m === 'rayos') oy = 92;
    if (e.m === 'rayos' && e.k < 200 && e.k > 50 && e.k % (f ? 34 : 46) === 0) { const n = f ? 4 : 2, x = p.x + p.vx * 14; for (let i = 0; i < n; i++) M.ray.push({ x: lim(i ? x + (i % 2 ? 1 : -1) * (i > 2 ? rnd(150, 190) : rnd(70, 110)) : x, M.cam + 20, M.cam + 310), t: 58 }); SND.fx('carga'); }
    if (e.m === 'granizo' && e.k < 146 && e.k % (f ? 22 : 30) === 0) { SND.fx('disparo'); const a0 = Math.atan2(p.y - 16 - e.y, p.x - e.x + 40), n = f ? 6 : 4; for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * .3; tiro(e.x - 50, e.y + 16, Math.cos(a) * 2.8, Math.sin(a) * 2.8, 'hielo', { r: 5 }); } }
    if (e.m === 'viento' && e.k < 170) { M.js.forEach(q => { if (!q.fuera) q.x = Math.max(M.cam + 18, q.x - (f ? 1.25 : .95)); }); if (e.k % (f ? 34 : 48) === 0) nace('memo', M.cam + W + 20, lim(p.y + rnd(-50, 50), 70, 230)); }
    if (e.m === 'baja') { const k = 200 - e.k; if (k > 40 && k < 130) { ox = M.cam + 250; oy = p.y - 20; } if (k === 30) { SND.fx('alerta'); letra(e.x - 20, e.y - 54, '¡A UN LADO!', PAL.lim); } if (k > 130 && k < 170 && k % 13 === 0) tiro(e.x - 40, e.y + 10, -2.6, rnd(-1.6, 1.6), 'hielo', { r: 5 }); }
    e.x += lim((ox - e.x) * .05, -3.4, 3.4); e.y += lim((oy - e.y) * .05, -2.1, 2.1);
  }, pinta(e) { const im = jefeTormenta(e.f || 0), w = e.fl > 0 ? blanco('jo' + (e.f || 0), im) : im, x = Math.round(e.x - M.cam), y = Math.round(e.y), t = REDUCE ? 0 : Math.sin(M.t / 11) * .03; g.save(); g.translate(x, y); g.scale(1 + t, 1 - t); g.drawImage(w, -90, -62); g.restore(); if (e.m === 'viento' && e.k < 170) for (let i = 0; i < 14; i++) { const X = ((i * 71 - M.t * 9) % (W + 60) + W + 60) % (W + 60) - 30; g.globalAlpha = .6; rr(g, X, 50 + i * 47 % 200, 34, 1 + i % 2, '#ffffff'); g.globalAlpha = 1; } } }
});

/* ---------- pasos y dibujo comunes ---------- */
function iniVeh(L, ck) {
  M.cho = (L.muro || []).flatMap(cajaMuro); M.ray = []; M.av = 0; M.tip = (L.vuela || L.moto || L.gigante || L.gra0 || L.drag) && !ck ? 330 : 0; M.par = (L.pared || []).filter(x => !ck || x > ck.x + 150).map(x => ({ x, a: 14, h: 120, hp: 22, max: 22 })); iniRuta(L, ck); iniCielos(L, ck); M.caps = [];
  if (L.robot) { if (ck && ck.x > L.robot - 240) M.js.forEach((p, i) => { p.x = p.segx = ck.x + 60 + i * 80; subeRob(p); M.tip = 0; }); else M.js.forEach((p, i) => M.caps.push({ x: L.robot + i * 96, y: GY, p })); }
}
function pasoVeh() { // antes de mover a los jugadores
  const L = M.L; if (M.tip > 0) M.tip--; M.av = 0;
  if (L.vuela) { if (!M.zona && !M.jefe && !M.avisa) { const c = Math.min(L.lar - W, M.cam + L.vuela); M.av = c - M.cam; M.cam = c; } M.sigue = 0; for (const r of M.ray) { if (--r.t === 14) { SND.fx('rayo'); M.flash = 3; M.sac = 5; } if (r.t < 14 && r.t > 2) for (const p of M.js) if (!p.fuera && Math.abs(p.x - r.x) < 15) lastima(p, 1, sgn(p.x - r.x)); } M.ray = M.ray.filter(r => r.t > 0); }
  pasoRuta(L); pasoCielos(L);
  if (L.robot) {
    for (const p of M.js) if (p.rt > 0 && !p.fuera && --p.rt === 0) { M.caps.push({ x: lim(p.x + p.dir * 40, M.cam + 50, M.cam + W - 50), y: -100, vy: 0, p }); SND.fx('alerta'); }
    for (const q of M.caps) { if (q.y < GY) { q.vy += .3; q.y = Math.min(GY, q.y + q.vy); if (q.y === GY) { M.sac = 9; SND.fx('sello'); polvo(q.x, GY, 10); } } const p = q.p; if (p.fuera && p.vidas <= 0) q.ido = 1; else if (!p.fuera && !p.rob && q.y >= GY && Math.abs(p.x - q.x) < 20 && p.y > GY - 70) { q.ido = 1; p.x = q.x; subeRob(p); } } M.caps = M.caps.filter(q => !q.ido);
    M.par = M.par.filter(w => !w.ido); for (const w of M.par) { for (const e of M.en) if (!ENE[e.t].v && Math.abs(e.x - w.x) < 28) e.x = w.x + sgn(e.x - w.x) * 28; for (const p of M.js) if (!p.rob && !p.fuera && Math.abs(p.x - w.x) < 20) p.x = w.x + sgn(p.x - w.x) * 20; }
  }
}
const topeCaps = () => M.caps.some(q => q.vy === undefined) ? M.L.robot - 240 : 1e9; // nadie avanza sin su robot
function balasVeh() { // lo que detiene a las balas
  if (M.L.gra0) for (const b of M.be) if (b.y < TY || chocaB(b.x, b.y)) b.t = 0; if (M.L.gra0) for (const b of M.bl) if (b.y < TY && !b.per) b.t = 0; if (M.av && !corre()) for (const b of M.bl) if (b.k === 'portal') b.x += M.av; balasRuta();
  for (const b of M.bl) if (b.t > 0) { for (const w of M.par) if (b.k !== 'portal' && Math.abs(b.x - w.x) < w.a + b.r && b.y > GY - w.h - 2) { golpeMuro(w, b.d); if (!b.per) b.t = 0; chispa(b.x, b.y, '#c89a5a', 4); } for (const [x, y, w, h] of M.cho) if (b.k !== 'portal' && b.k !== 'broco' && !b.per && b.x > x && b.x < x + w && b.y > y && b.y < y + h) { b.t = 0; chispa(b.x, b.y, '#fff4dc', 4); } }
}
function balaVeh(b, x, y) { const T = PAL.tinta;
  if (b.k === 'gomon' && b.bo) { for (const [r, c] of [[11, T], [10, b.col], [6, '#eaff8a']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } rr(g, x - 1 + (M.t / 3 % 5 | 0) - 2, y - 9, 2, 18, '#ffffff'); return true; }
  if (b.k === 'gomon') { const a = M.t / 5; g.save(); g.translate(x, y); g.rotate(a); g.scale((b.z || 16) / 16, (b.z || 16) / 16); rr(g, -8, -8, 16, 16, T); rr(g, -7, -7, 14, 14, mezH(b.col)); rr(g, -7, -7, 12, 12, b.col); rr(g, -5, -5, 6, 3, '#ffffff'); rr(g, 2, 3, 1, 1, '#ffffff'); rr(g, -3, 4, 1, 1, '#ffffff'); g.restore(); return true; }
  if (b.k === 'hielo') { for (const [r, c] of [[7, T], [6, '#8ad8ff'], [4, '#e8fbff']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } rr(g, x - 2, y - 3, 2, 2, '#ffffff'); return true; } return false; }
function pintaVehAtras(cam) {
  if (M.L.gra0) pintaEstacion(cam); if (M.L.drag) pintaDragon(cam);
  for (const m of M.L.muro || []) pintaMuro(m, cam); if (M.L.vuela || M.L.drag) for (const o of M.ob) if (dura(o)) { const x = Math.round(o.x - cam), y = o.y - 34; for (const [q, c] of [[-9, '#ff4f8a'], [9, '#22b8e0'], [0, '#F6FF3D']]) { rr(g, x + (q >> 1), y - 16, 1, 18, '#ffffff'); for (const [r, k] of [[10, PAL.tinta], [9, c]]) { g.fillStyle = k; g.beginPath(); g.arc(x + q, y - 24 - (q ? 0 : 6), r, 0, 7); g.fill(); } rr(g, x + q - 4, y - 30 - (q ? 0 : 6), 3, 3, '#ffffff'); } } for (const w of M.par) w.t ? pintaAnuncio(w, cam) : pintaPared(w, cam); pintaRuta(cam);
  for (const q of M.caps) { const x = q.x - cam; if (x < -60 || x > W + 60) continue; if (q.vy !== undefined && q.y < GY) { g.globalAlpha = .5; rr(g, x - 30, GY + 1, 60, 4, M.t & 4 ? '#ff2b4a' : PAL.lim); g.globalAlpha = 1; } pintaRob({ id: q.p.id, dir: 1, suelo: true, vx: 0, aim: 'd', fr: 0 }, x, q.y, 1); if (M.t % 40 < 28 && q.y >= GY) { txt(g, '¡SÚBETE!', x, GY - 132, PAL.lim, { a: 'c' }); g.fillStyle = PAL.lim; g.beginPath(); g.moveTo(x - 7, GY - 120); g.lineTo(x + 7, GY - 120); g.lineTo(x, GY - 112); g.fill(); } }
}
function pintaVehFrente(cam) { for (const r of M.ray) { const x = Math.round(r.x - cam); if (r.t > 14) { g.globalAlpha = r.t % 8 < 4 ? .75 : .3; rr(g, x - 1, 0, 3, H, '#F6FF3D'); rr(g, x - 13, 0, 1, H, '#ff2b6a'); rr(g, x + 13, 0, 1, H, '#ff2b6a'); g.globalAlpha = 1; } else { let a = x; for (let y = -10; y < H + 10; y += 14) { const b = x + (y * 37 + r.t * 53) % 21 - 10; for (const [w, c] of [[15, '#8a6aff'], [9, '#F6FF3D'], [4, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = w * Math.min(1, r.t / 6); g.beginPath(); g.moveTo(a, y); g.lineTo(b, y + 14); g.stroke(); } a = b; } } } }
function pintaTip() { // cómo se maneja, solo al empezar
  if (!(M.tip > 0) || J.est !== 'juego') return; const v = M.L.vuela, l = TACTIL ? V.p ? ['CRUZ', 'BOTÓN A', 'BOTÓN B'] : ['PALANCA', 'SALTO', 'DISPARO'] : J.duo ? ['MOVER', 'SALTO', 'DISPARO'] : ['FLECHAS', 'K', 'J'], L = v ? [l[0] + ': VUELA A DONDE QUIERAS', l[1] + ': IMPULSO, ESQUIVA GOLPES', l[2] + ': DISPARA AL FRENTE'] : M.L.moto ? [l[0] + ': ACELERA, FRENA O AGÁCHATE', l[1] + ': BRINCA BACHES Y CONOS', l[2] + ': DISPARA A QUIEN TE SIGA'] : M.L.gra0 ? [l[1] + ': SALTA AL TECHO Y AL MURO', 'CADA DISPARO TE EMPUJA HACIA ATRÁS', 'NO PISES LO ELÉCTRICO'] : M.L.drag ? ['QUE LAS TIJERAS NO CORTEN AL DRAGÓN', 'DISPARA SOBRE SU CABEZA:', '¡ÉL ESCUPE CONFETI!'] : M.L.gigante ? ['TIRA LOS ANUNCIOS PARA CRECER', l[2] + ': DE CERCA, PUÑETAZO', 'ESPECIAL: GRITO GIGANTE'] : [l[2] + ': CAÑÓN. DE CERCA, PUÑETAZO', l[1] + ': SALTA Y CAE ENCIMA DE TODOS', 'ESPECIAL: LLUVIA DE GOMITAS'], w = 226, x = Math.round((V.w - w) / 2), y = V.p ? V.oy + 6 : 58, k = Math.min(1, M.tip / 14);
  g.globalAlpha = k; rr(g, x - 2, y - 2, w + 4, 48, PAL.mag); rr(g, x, y, w, 44, PAL.tinta); L.forEach((t, i) => txt(g, t, V.w / 2, y + 4 + i * 13, i === 2 && !v && !M.L.moto ? PAL.lima : i ? '#ffffff' : PAL.lim, { a: 'c' })); g.globalAlpha = 1; }

/* ---------- avance guardado: se puede seguir en el último nivel alcanzado ---------- */
const CLAVEA = 'palla-avance';
function guardaAvance() { try { localStorage.setItem(CLAVEA, JSON.stringify({ id: M.L.id, dif: J.dif, duo: J.duo, sel: J.sel, pts: J.pts, res: J.res || 0, ra: [...(J.ra || [])], js: M.js.map(p => ({ vidas: p.vidas, arma: p.arma, mun: p.mun, esp: p.esp })) })); } catch (e) { } }
function borraAvance() { try { localStorage.removeItem(CLAVEA); } catch (e) { } }
function leeAvance(duo) { try { const d = JSON.parse(localStorage.getItem(CLAVEA)); if (!d || !!d.duo !== !!duo || !DIFS[d.dif] || !d.sel.every(s => HID[s])) return null; const n = NIV.findIndex(L => L.id === d.id); if (n < 1 || !d.js.every(p => p.vidas >= 0 && (!p.arma || ARMAS[p.arma]))) return null; d.n = n; return d; } catch (e) { return null; } }
function sigueAvance(d) { J.dif = d.dif; J.duo = !!d.duo; J.sel = d.sel; J.pts = +d.pts || 0; J.k = {}; J.res = +d.res || 0; J.ra = new Set(d.ra); J.int = 0; J.intN = -1; J.racha = 0; M = { js: d.js }; cargaNivel(d.n); J.est = 'carta'; J.t = 0; SND.fx('ok'); }
function eligeSigue(i) { if (!i) return sigueAvance(J.av); J.est = 'dif'; J.t = 0; SND.fx('ok'); mando(0); if (J.duo) mando(1); }
function sigue() {
  cuadros(); const d = J.av, c = V.w / 2, w = Math.min(V.w - 24, 300), x = Math.round(c - w / 2), y0 = V.p ? 44 : 62; txt(g, '¿SEGUIMOS?', c, V.p ? 14 : 26, PAL.mag, { a: 'c', e: 2, g: PAL.lim }); V.z = [];
  [['SEGUIR EN EL NIVEL ' + (d.n + 1), (NIV[d.n].c || NIV[d.n].n) + ' · ' + DIFS[d.dif].n], ['EMPEZAR DE NUEVO', 'DESDE EL NIVEL 1']].forEach(([a, b], i) => { const y = y0 + i * 78, s = J.ops === i; V.z.push([x, y, w, 64]); rr(g, x - 2, y - 2, w + 4, 68, s ? PAL.lima : PAL.tinta); rr(g, x, y, w, 64, s ? '#4a1a7a' : '#1f0a3c'); if (!i) d.sel.slice(0, d.duo ? 2 : 1).forEach((h, k) => { if (RETR[HID[h]].complete) g.drawImage(RETR[HID[h]], x + 6 + k * 26, y + 8, 48, 48); }); const X = i ? c : x + (d.duo ? 90 : 62), o = i ? { a: 'c' } : {}; txt(g, a, X, y + 18, s ? '#ffffff' : '#d8c0f0', o); txt(g, b, X, y + 36, s ? PAL.lim : '#b89ad8', o); });
  if (V.p) { botonAtras(6, 231, '< ATRÁS', 62, 19); txt(g, 'TOCA UNA OPCIÓN', 170, 238, '#ffffff', { a: 'c' }); } else { botonAtras(xAtras(), 9); txt(g, TACTIL ? 'TOCA UNA OPCIÓN' : 'FLECHAS PARA MOVER · ENTER PARA ELEGIR', c, 247, '#ffffff', { a: 'c' }); }
}
