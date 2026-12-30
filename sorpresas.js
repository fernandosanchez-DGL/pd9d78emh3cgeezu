/* Operación Pa'llá · lo que le da vida a cada nivel: viajes, bandas, prensas, olas, toldos, cohetones y ambiente */

/* ---------- enemigos de cada nivel (dibujos en malavibra.js) ---------- */
const ENE2 = {
  sombrilla: { hp: 5, w: 24, h: 44, p: 250, c: ['#ffd24a', '#4fb83a', '#fff4dc'] }, mareo: { hp: 4, w: 34, h: 42, p: 200, c: ['#ff9ad8', '#ffd0f0', '#8ad8ff'] }, mareito: { hp: 1, w: 18, h: 20, p: 100, c: ['#8ad8ff', '#ffffff'] },
  checador: { hp: 9, w: 32, h: 50, p: 350, c: ['#ff4f8a', '#5ad83a', '#f0d02a', '#22b8e0'], g: 26 }, maleta: { hp: 7, w: 30, h: 48, p: 300, c: ['#f0a82a', '#ffd86a', '#4ab85a'] }
};
/* mueve a los nuevos; devuelve la velocidad que quieren al caminar */
function pasoNuevo(e, dx, ver, dif) {
  if (e.t === 'sombrilla') { const c = e.t0 % 220; e.inm = c >= 100 && c < 165 ? 1 : 0; if (c === 185 && ver) { SND.fx('disparo'); for (let i = 0; i < 5; i++) tiro(e.x + e.dir * 12, e.y - 30, e.dir * (1 + i * .55), -3.4 + i * .5, 'grano', { g: .1, r: 3 }); } return c < 100 ? .85 * dif : 0; }
  if (e.t === 'mareo') { if (e.suelo && e.t0 % 70 === 0) e.vy = -5.4; return 1 * dif; }
  if (e.t === 'mareito') { if (e.suelo && e.t0 % 26 === 0) e.vy = -4.6; return 1.7 * dif; }
  if (e.t === 'checador') { const m = ENE.checador.hp * DF().en * duroE() * .5; if (!e.sin && e.hp <= m) { e.sin = 1; e.vy = -4; letra(e.x, e.y - 60, '¡SE ENOJÓ!', PAL.lim); SND.fx('sello'); M.fx.push({ x: e.x, y: e.y - 50, vx: rnd(-2, 2), vy: -5, t: 60, c: '#cfd8e6', s: 9, g: .2 }); } return (e.sin ? 1.9 : .8) * dif; }
  if (e.t === 'maleta') { if (e.suelo && e.t0 % 105 === 0 && ver) { e.vy = -7.6; e.sx = lim(dx / 48, -2.6, 2.6); SND.fx('salto'); } return 0; }
}
function caeNueva(e) { M.sac = Math.max(M.sac, 4); SND.fx('sello'); chispa(e.x, e.y, ['#f0a82a', '#fff4dc'], 10, 3); for (const [a, b] of [[-2.2, -2.6], [-1, -3.6], [1, -3.6], [2.2, -2.6]]) tiro(e.x, e.y - 20, a, b, 'hoja', { g: .1, r: 4 }); }
const cuadroNuevo = e => e.t === 'sombrilla' ? (e.inm ? 1 : e.t0 % 220 >= 175 ? 2 : 0) : e.t === 'maleta' ? (e.suelo ? 0 : 1) : (e.t0 / 6 | 0) % 4 + (e.t === 'checador' && e.sin ? 4 : 0);

/* ---------- niveles: tramos nuevos ---------- */
function mete(L, x0, q) { // abre un hueco de q pixeles a partir de x0 y recorre todo lo que sigue
  const m = x => x >= x0 ? x + q : x; L.lar += q; L.suelo.forEach(s => { s[0] = m(s[0]); s[1] = m(s[1]); }); L.pl.forEach(s => { s[0] = m(s[0]); }); L.ob.forEach(s => { s[0] = m(s[0]); }); L.zo.forEach(s => { s[0] = m(s[0]); });
  L.en = L.en.split(';').map(s => { const p = s.split(' '); p[1] = m(+p[1]); return p.join(' '); }).join(';');
}
const cambia = (L, l) => l.split(';').forEach(s => { const [a, b] = s.split('>'); L.en = L.en.replace(new RegExp(a + '(?= |;|$)'), b); });
function arreglaNiveles(N) {
  let [b, c, f, p] = N;
  // Barrio: toldos que rebotan, azoteas con premios y cohetones
  mete(b, 2900, 560); b.pl.push([2990, 82, 80], [3150, 150, 90], [3300, 82, 80], [1230, 70, 70]);
  b.tol = [[1300, 198], [2925, 198], [3100, 198], [3255, 198]]; b.ob.push([1265, 70, 'esp'], [3010, 82, 'estrella'], [3030, 82, 'estrella'], [3050, 82, 'estrella'], [3340, 82, 'cohete'], [3195, 150, 'taco'], [640, 226, 'pirot'], [1945, 226, 'pirot'], [3170, 226, 'pirot']);
  cambia(b, 'reloj 1200>sombrilla 1200;nube 1800>sombrilla 1810;aviso 2700>sombrilla 2700'); b.en += ';reloj 3000;sombrilla 3080;aviso 3140;aviso 3190;nube 3240;sombrilla 3330;reloj 3380'; b.zo[1][1][1] = ['archivero', 'sombrilla', 'nube'];
  // Carnaval: viaje en la montaña rusa
  c.pl = c.pl.filter(q => q[0] !== 1950); mete(c, 2000, 1500); c.via = { k: 'carro', a: 1983, b: 3565, w: 92, v: 2.6, y: t => 226 - 62 * Math.sin(Math.min(1, t * 9, (1 - t) * 9) * 1.5708) - (t > .1 && t < .9 ? 40 * Math.sin((t - .1) * 23.56) : 0), viga: [.3, .53, .77] };
  for (let i = 0; i < 12; i++) c.ob.push([2190 + i * 108, 0, 'estrella']); 
  cambia(c, 'reloj 580>mareo 560;reloj 1060>mareo 1060;reloj 1560>mareo 1560'); c.en += ';nube 2260;nube 2520;nube 2560;nube 2840;nube 3080;nube 3120;nube 3350'; c.zo[1][1][0] = ['aviso', 'mareo', 'bocina']; c.zo[2][1][1] = ['mareo', 'aviso', 'mareo', 'nube']; c.tol = [[1665, 198]]; c.pl.push([1690, 72, 80]); c.ob.push([1715, 72, 'estrella'], [1745, 72, 'estrella'], [1465, 226, 'pirot']);
  // Fábrica: bandas y prensas
  mete(f, 2800, 620); f.ban = [[230, 440, -.9], [1290, 1420, .9], [2060, 2200, -.9], [2810, 3400, -.8]]; f.pre = [[1355, 0], [2860, 0], [2980, 45], [3100, 90], [3220, 135], [3340, 0]];
  f.ob.push([2920, 226, 'taco'], [3040, 226, 'estrella'], [3160, 226, 'estrella'], [3280, 226, 'estrella']); cambia(f, 'reloj 440>checador 470;nube 1020>checador 1060;bocina 1520>checador 1500;bocina 2240>checador 2250'); f.en += ';nube 3000;bocina 3060;aviso 3180;checador 3300;nube 3360'; f.zo[1][1][1] = ['checador', 'impresora', 'checador'];
  // Paradise: olas y viaje en tabla
  p.pl = p.pl.filter(q => q[0] !== 1950 && q[0] !== 2020); p.ob = p.ob.filter(q => q[0] !== 2050); mete(p, 2000, 1500); p.via = { k: 'tabla', a: 1963, b: 3590, w: 96, v: 2.7, y: t => 226 - 14 * Math.min(1, t * 12, (1 - t) * 12) + (t > .08 && t < .92 ? 9 * Math.sin((t - .08) * 60) : 0) };
  p.ola = [[560, 1900], [3600, 4640]]; for (let i = 0; i < 9; i++) p.ob.push([2200 + i * 140, 0, 'estrella']); p.ob.push([2760, 0, 'taco']);
  cambia(p, 'aviso 1160>maleta 1160;bocina 1800>maleta 1790'); cambia(p, 'bocina 3740>maleta 3740;aviso 4500>maleta 4500'); p.en += ';mosco 2300;mosco 2560;mosco 2600;mosco 2900;mosco 3150;mosco 3190'; p.zo[1][1][0] = ['maleta', 'mosco', 'impresora']; p.zo[2][1][0] = ['archivero', 'maleta'];
  // cada quien en su nivel
  const en = (L, a, z) => { L.en = L.en.replace(new RegExp('\\b' + a + '\\b', 'g'), z); L.zo.forEach(o => { o[1] = o[1].map(w => w.map(t => t === a ? z : t)); }); };
  en(b, 'sombrilla', 'bocina'); en(b, 'archivero', 'semaforo'); en(c, 'archivero', 'semaforo'); cambia(p, 'bocina 440>sombrilla 440;bocina 1080>sombrilla 1080;bocina 4380>sombrilla 4380'); p.zo[0][1][0][2] = 'sombrilla';
  // las estrellas del viaje siguen el camino, a la altura de un salto
  c.ob = c.ob.filter(o => o[1] || !c.via.viga.some(q => Math.abs(c.via.a + 46 + q * (c.via.b - c.via.w - c.via.a) - 60 - o[0]) < 56)); // sin tapar los letreros
  for (const L of [c, p]) L.ob.forEach(o => { if (!o[1]) o[1] = viaY(L.via, o[0]) - 44; });
}
const viaY = (v, x) => v.y(lim((x - v.a - v.w / 2) / (v.b - v.w - v.a), 0, 1));

/* ---------- mecánicas ---------- */
function iniSorpresas(L) { M.via = L.via ? { D: L.via, x: L.via.a, y: GY, w: L.via.w, on: 0, fin: 0, t: 0 } : null; M.tol = (L.tol || []).map(([x, y]) => ({ x, y, w: 48, f: 0 })); M.pre = (L.pre || []).map(([x, f]) => ({ x, f, y: 60, m: 0 })); M.amb = { a: [], t: 0 }; M.olaT = 200; if (M.via && M.cam > L.via.b - 60) { M.via.x = L.via.b - L.via.w; M.via.fin = 1; } }
function sorpresas() { // corre antes de mover a los jugadores
  const L = M.L, viv = M.js.filter(p => !p.fuera), v = M.via;
  if (v) {
    const D = v.D, t0 = v.x; if (!v.on && !v.fin) { const s = viv.some(p => p.y > v.y - 80 && p.x > v.x + 18 && p.x < v.x + v.w); v.t = s ? v.t + 1 : 0; if (v.t > 16) { v.on = 1; v.t = 0; SND.fx('alerta'); letra(v.x + v.w / 2, 130, D.k === 'carro' ? '¡AGÁRRENSE!' : '¡A SURFEAR!', PAL.lim); viv.forEach(p => { if (p.x < v.x + 8) { p.x = v.x + 20; p.y = v.y; p.vy = 0; p.inv = Math.max(p.inv, 40); } p.mon = 1; }); } }
    if (v.on) {
      v.t++; v.x = Math.min(D.b - v.w, v.x + Math.min(D.v, .4 + v.t * .04)); const t = (v.x - D.a) / (D.b - v.w - D.a); v.y = D.y(t); for (const p of viv) { p.x += v.x - t0; if (p.suelo) p.y = v.y; p.mon = 1; }
      if (D.k === 'carro') { if (v.t % 9 === 0) SND.fx('riel'); if (v.t % 3 === 0) chispa(v.x + 10, v.y + 20, [PAL.lim, PAL.nar], 1, 1.6); }
      else { chispa(v.x + 4, v.y + 12, ['#ffffff', '#8af0ff'], 2, 1.8); if (t > .05 && t < .88 && v.t % 88 === 60) tiro(M.cam + W + 30, 212, -.5, 0, 'barril', { r: 9, hp: 2, t: 400 }); if (t > .05 && t < .88 && v.t % 88 === 16) { const x = v.x + v.w + rnd(170, 240); tiro(x + 60, 262, -.4, -6.4, 'pez', { g: .13, r: 6, hp: 1 }); chispa(x + 60, 236, ['#ffffff', '#8af0ff'], 14, 3); } }
      for (const q of D.viga || []) { const x = D.a + v.w / 2 + q * (D.b - v.w - D.a), y = viaY(D, x); for (const p of viv) if (Math.abs(p.x - x) < 9 && p.y - (p.cr ? 17 : 29) < y - 25 && p.y > y - 60) lastima(p, 1, -.2); }
      if (v.x >= D.b - v.w) { v.on = 0; v.fin = 1; v.y = GY; M.js.forEach(p => { p.mon = 0; p.segx = D.b + 30; }); SND.fx('ok'); }
    }
  }
  for (const [a, b, q] of L.ban || []) { for (const p of viv) if (p.suelo && p.y === GY && p.x > a && p.x < b) p.x = lim(p.x + q, M.cam + 12, M.cam + W - 14); for (const e of M.en) if (e.suelo && e.y === GY && e.x > a && e.x < b && e.t !== 'maquina') e.x += q; }
  for (const z of M.pre) { // prensas: espera, tiembla, cae, sube
    const c = (M.t + z.f) % 180, ve = z.x > M.cam - 30 && z.x < M.cam + W + 30, y0 = z.y; z.m = c < 90 ? 0 : c < 125 ? 1 : c < 150 ? 2 : 3; if (z.m === 0) z.y = 60; if (z.m === 2) z.y = Math.min(GY, z.y + 15); if (z.m === 3) z.y = Math.max(60, z.y - 6);
    if (z.m === 2 && ve) {
      if (y0 < GY && z.y >= GY) { SND.fx('sello'); M.sac = Math.max(M.sac, 4); chispa(z.x, GY, ['#fff4dc', PAL.mag], 12, 3); M.ob.forEach(o => { if (dura(o) && Math.abs(o.x - z.x) < 30) abre(o); }); }
      if (y0 < GY) { for (const p of viv) if (Math.abs(p.x - z.x) < 27 && z.y > p.y - (p.cr ? 17 : 29)) lastima(p, 1, sgn(p.x - z.x)); for (const e of M.en) if (!e.muerto && Math.abs(e.x - z.x) < 22 + e.w / 4 && z.y > e.y - e.h) hiere(e, 14); } else for (const p of viv) if (Math.abs(p.x - z.x) < 28 && p.y > GY - 160) p.x = z.x + sgn(p.x - z.x) * 28;
    }
  }
  if (L.ola && !M.jefe && !M.avisa && !(v && v.on) && L.ola.some(([a, b]) => M.cam > a && M.cam + W < b + 200)) { if (--M.olaT === 70) { SND.fx('alerta'); M.avOla = 70; } if (M.olaT <= 0) { M.olaT = 430; SND.fx('ola'); tiro(M.cam + W + 40, GY - 10, -3.3, 0, 'ola', { r: 11, t: 260 }); } } if (M.avOla > 0) M.avOla--;
  for (const b of M.be) if (b.k === 'ola') { if (M.t % 3 === 0) chispa(b.x - 6, GY - 30, ['#ffffff', '#8af0ff'], 1, 1.6); for (const e of M.en) if (!ENE[e.t].v && e.y > GY - 6 && Math.abs(e.x - b.x) < 18) e.x -= 2.6; }
  M.tol.forEach(q => q.f--); ambiente();
}
function toldo(p, y1) { // rebote; devuelve si rebotó
  if (p.vy <= 0 || p.baja > 0) return false; const q = M.tol.find(q => p.x > q.x - 4 && p.x < q.x + q.w + 4 && p.y <= q.y + .5 && y1 >= q.y); if (!q) return false;
  p.y = q.y; p.vy = -9.9; p.reb = 40; q.f = 14; SND.fx('resorte'); chispa(p.x, q.y, ['#ffffff', PAL.lima], 8, 2); return true;
}
const FIJA = { caja: 1, pirot: 1, jaula: 1 }, dura = o => FIJA[o.k] && !o.ido;
function abre(o, p) {
  o.ido = 1; if (o.k === 'caja') { explota(o.x, o.y - 10, 14, ['#c9803a', '#7a3a10']); suelta(o.x, o.y - 8, azarPremio()); return; }
  if (o.k === 'maceta') { explota(o.x, o.y - 10, 14, ['#c8562a', '#2f9a4a']); sacaHoja(o.x, o.y - 8, o.id); return; }
  if (o.k === 'jaula') { J.res = (J.res || 0) + 1; (J.ra = J.ra || new Set()).add(M.id + ':' + o.x); { const de = n => [...J.ra].filter(q => +q.split(':')[0] === n).length; if (de(M.id) >= M.L.ob.filter(q => q[2] === 'jaula').length) logro('mesa'); if (J.ra.size >= JAULAS) logro('banq'); } explota(o.x, o.y - 12, 16, ['#cfd8e6', '#ffffff', PAL.lima]); SND.fx('ok'); suma(300); letra(o.x, o.y - 48, '¡LIBRE!', PAL.lima); suelta(o.x, o.y - 10, o.c); return; }
  explota(o.x, o.y - 12, 34); letra(o.x, o.y - 44, '¡COHETONES!', PAL.lim); for (let i = 0; i < 8; i++) M.bl.push({ k: 'cohete', x: o.x, y: o.y - 20, vx: (i - 3.5) * 1.1, vy: -4 - i % 3, g: .1, guia: 1, d: 4, r: 6, t: 48 + i * 5, exp: 34, p });
}

function pintaJaula(o, cam) { const x = Math.round(o.x - cam), y = o.y; txt(g, M.t % 60 < 40 ? '¡AYUDA!' : '', x, y - 50, '#ffffff', { a: 'c' }); rr(g, x - 15, y - 28, 30, 26, '#1b0633'); g.drawImage(obj(o.c), x - 13, y - 27 - Math.abs(Math.sin(M.t / 10 + o.x)) * 2); rr(g, x - 16, y - 31, 32, 4, PAL.tinta); rr(g, x - 15, y - 30, 30, 2, '#cfd8e6'); rr(g, x - 16, y - 3, 32, 4, PAL.tinta); rr(g, x - 15, y - 2, 30, 2, '#8fa0b8'); for (const q of [-16, -6, 4, 14]) rr(g, x + q, y - 28, 2, 26, '#cfd8e6'); rr(g, x - 3, y - 35, 6, 4, PAL.tinta); }

/* ---------- ambiente (detrás del velo, para no estorbar) ---------- */
function ambiente() {
  const A = M.amb, r = Math.random, n = M.id; A.t++;
  if (n === 0) { if (A.t % 520 === 60) A.a.push({ k: 'combi', x: -90, vx: 2.1, c: r() * 3 | 0 }); if (A.t % 700 === 300) A.a.push({ k: 'gato', x: W + 20, vx: -.8 }); }
  if (n === 1) { if (A.t % 95 === 0) A.a.push({ k: 'fuego', x: 40 + r() * 400, y: 36 + r() * 60, t: 60, c: ['#ffd24a', '#ff4f8a', '#22c8d8', '#7CFF3A'][r() * 4 | 0] }); if (A.t % 400 === 120) A.a.push({ k: 'ave', x: -20, y: 40 + r() * 40, vx: 1.1, c: '#fff4dc' }); }
  if (n === 2) { if (A.t % 46 === 0) A.a.push({ k: 'vapor', x: r() * W, y: 190, t: 80 }); if (A.t % 34 === 0) A.a.push({ k: 'cubo', x: r() * W, y: -10, v: 0, c: ['#ff4f8a', '#ff8a1f', '#5ad83a', '#22b8e0', '#f0d02a'][r() * 5 | 0] }); }
  if (n === 3) { if (A.t % 260 === 40) for (let i = 0; i < 3; i++) A.a.push({ k: 'ave', x: W + 20 + i * 22, y: 50 + r() * 50, vx: -1.5, c: ['#ff4f4a', '#22b8e0', '#ffb02a'][i] }); if (A.t % 30 === 0) A.a.push({ k: 'petalo', x: r() * W + 60, y: -6, c: r() > .5 ? '#ff9ab8' : '#ffe27a' }); }
  if (n === 4) { if (A.t % 60 === 0) A.a.push({ k: 'vapor', x: r() * W, y: 200, t: 80 }); }
  if (n === 5) { if (A.t % 300 === 60) for (let i = 0; i < 4; i++) A.a.push({ k: 'ave', x: W + 20 + i * 18, y: 60 + r() * 90, vx: -2, c: '#fff4dc' }); }
  if (n === 9 && !M.tun && A.t % 150 === 0) A.a.push({ k: 'fuego', x: 40 + r() * 400, y: 30 + r() * 70, t: 60, c: ['#ffd24a', '#ff4f8a', '#22c8d8', '#7CFF3A'][r() * 4 | 0] });
  if ((n === 6 || n === 7) && A.t % 330 === 60) for (let i = 0; i < 3; i++) A.a.push({ k: 'ave', x: W + 20 + i * 18, y: 40 + r() * 60, vx: -1.8, c: '#ffffff' });
  for (const a of A.a) { if (a.vx) a.x += a.vx; if (a.t) a.t--; if (a.k === 'vapor') a.y -= .8; if (a.k === 'cubo') { a.v += .06; a.y += a.v; } if (a.k === 'petalo') { a.y += .7; a.x += Math.sin(a.y / 16) - .5; } if (a.t === 0 || a.x < -120 || a.x > W + 120 || a.y > 230) a.z = 1; } if (A.t % 20 === 0) A.a = A.a.filter(a => !a.z);
}
function pintaAmbiente() {
  for (const a of M.amb.a) {
    const x = Math.round(a.x), y = Math.round(a.y || 0), t = M.t; if (a.z) continue;
    if (a.k === 'combi') { const c = ['#22c8d8', '#ff5a8a', '#ffb02a'][a.c]; g.globalAlpha = .25; g.fillStyle = '#fff0a8'; g.beginPath(); g.moveTo(x + 78, 208); g.lineTo(x + 130, 196); g.lineTo(x + 130, 226); g.lineTo(x + 78, 218); g.fill(); g.globalAlpha = 1; rr(g, x, 184, 80, 36, PAL.tinta); rr(g, x + 1, 185, 78, 16, '#fff4dc'); rr(g, x + 1, 201, 78, 17, c); for (let i = 0; i < 4; i++) rr(g, x + 6 + i * 18, 189, 14, 10, '#22557a'); rr(g, x + 75, 207, 4, 5, '#fff0a8'); for (const q of [16, 62]) { g.fillStyle = PAL.tinta; g.beginPath(); g.arc(x + q, 220, 7, 0, 7); g.fill(); rr(g, x + q - 2, 218, 4, 4, '#cfd8e6'); } }
    if (a.k === 'gato') { const p = t >> 3 & 1; rr(g, x, 125, 16, 6, '#1b0633'); rr(g, x - 5, 120, 8, 8, '#1b0633'); rr(g, x - 5, 117, 2, 3, '#1b0633'); rr(g, x + 1, 117, 2, 3, '#1b0633'); rr(g, x - 3, 123, 1, 2, '#F6FF3D'); rr(g, x, 123, 1, 2, '#F6FF3D'); rr(g, x + 16, 116 + p, 2, 11, '#1b0633'); rr(g, x + 1 + p * 2, 131, 2, 4, '#1b0633'); rr(g, x + 12 - p * 2, 131, 2, 4, '#1b0633'); }
    if (a.k === 'fuego') { const k = 1 - a.t / 60; g.globalAlpha = Math.min(1, a.t / 24); for (let i = 0; i < 18; i++) { const q = i * .349, d = (i % 2 ? 34 : 22) * Math.sqrt(k); rr(g, x + Math.cos(q) * d, y + Math.sin(q) * d + k * k * 14, 2, 2, i % 3 ? a.c : '#ffffff'); rr(g, x + Math.cos(q) * d * .7, y + Math.sin(q) * d * .7 + k * k * 10, 1, 1, a.c); } g.globalAlpha = 1; }
    if (a.k === 'ave') { const p = [-4, -1, 3, -1][t / 5 & 3], d = sgn(a.vx); rr(g, x - 4, y, 9, 3, a.c); rr(g, x + d * 5, y - 1, 3, 3, a.c); rr(g, x + d * 8, y, 2, 1, '#ffb02a'); rr(g, x - 2, y + Math.min(p, 1), 4, Math.abs(p) + 2, mezH(a.c)); rr(g, x - d * 8, y + 1, 5, 1, mezH(a.c)); }
    if (a.k === 'vapor') { g.globalAlpha = a.t / 200; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 5 + (80 - a.t) / 7, 0, 7); g.fill(); g.globalAlpha = 1; } if (a.k === 'cubo') gomita(g, x, y, 11, a.c); if (a.k === 'petalo') rr(g, x, y, 3, t / 8 & 1 ? 2 : 3, a.c);
  }
}

/* ---------- pintar mecánicas ---------- */
function pintaVia(v, cam) { // rieles o mar, debajo de los personajes
  const D = v.D, x0 = Math.max(D.a - 3, cam - 10), x1 = Math.min(D.b + 3, cam + W + 10); if (x1 < x0) return;
  if (D.k === 'carro') {
    rr(g, x0 - cam, GY + 22, x1 - x0, 60, '#1a4a7a'); for (let x = Math.ceil(x0 / 9) * 9; x < x1; x += 9) rr(g, x - cam, GY + 24 + (x * 7 + (M.t >> 4) * 5) % 17, 5, 1, '#5cced2');
    for (let x = Math.ceil(x0 / 34) * 34; x < x1; x += 34) { const y = viaY(D, x) + 24; rr(g, x - cam, y, 4, 290 - y, '#8a3a90'); rr(g, x - cam, y, 1, 290 - y, '#c85aa8'); g.strokeStyle = '#6a2a7e'; g.lineWidth = 1; for (let q = y + 10; q < 270; q += 34) { g.beginPath(); g.moveTo(x - cam + 2, q); g.lineTo(x + 36 - cam, q + 24); g.moveTo(x + 36 - cam, q); g.lineTo(x + 2 - cam, q + 24); g.stroke(); } }
    for (let x = Math.floor(x0); x < x1; x += 2) { const y = Math.round(viaY(D, x)) + 20; rr(g, x - cam, y - 1, 2, 7, PAL.tinta); rr(g, x - cam, y, 2, 3, x % 16 < 3 ? '#fff4dc' : '#ffd24a'); rr(g, x - cam, y + 3, 2, 2, '#ff5a7a'); }
    for (const q of D.viga) { const x = Math.round(D.a + v.w / 2 + q * (D.b - v.w - D.a)) - cam, y = Math.round(viaY(D, x + cam)); if (x < -160 || x > W + 60) continue; rr(g, x - 8, -60, 16, y + 34, PAL.tinta); rr(g, x - 7, -60, 14, y + 33, '#8a3a90'); rr(g, x - 5, -60, 2, y + 33, '#c85aa8'); for (let k = 0; k < 5; k++) rr(g, x - 7, y - 47 + k * 4, 14, 4, k % 2 ? PAL.tinta : PAL.lim); const l = x - 96; rr(g, l - 1, y - 92, 58, 24, PAL.tinta); rr(g, l, y - 91, 56, 22, M.t & 8 ? '#ff2b6a' : '#c81e5a'); txt(g, 'AGÁCHATE', l + 28, y - 87, '#ffffff', { a: 'c' }); g.fillStyle = PAL.lim; g.beginPath(); g.moveTo(l + 22, y - 77); g.lineTo(l + 34, y - 77); g.lineTo(l + 28, y - 71); g.fill(); }
  } else {
    rr(g, x0 - cam, 224, x1 - x0, 60, '#1f8ab0'); for (let x = Math.floor(x0); x < x1; x += 2) { const y = Math.round(224 + Math.sin(x / 19 + M.t / 14) * 3); rr(g, x - cam, y, 2, 6, '#5cd2dc'); rr(g, x - cam, y - 1, 2, 2, '#ffffff'); } for (let x = Math.ceil(x0 / 11) * 11; x < x1; x += 11) rr(g, x - cam - (M.t >> 1) % 11, 236 + x * 7 % 30, 6, 1, '#8ae6ea');
  }
}
function pintaCarro(v, cam, fr) { // fr: la mitad de enfrente, encima de los personajes
  const x = Math.round(v.x) - cam, y = Math.round(v.y), w = v.w; if (x > W + 20 || x < -w - 20) return;
  if (v.D.k === 'carro') {
    if (!fr) { rr(g, x, y - 14, w, 18, PAL.tinta); rr(g, x + 2, y - 12, w - 4, 14, '#7a1a4a'); for (const q of [12, 46]) { rr(g, x + q, y - 24, 6, 24, PAL.tinta); rr(g, x + q + 1, y - 23, 4, 23, '#22c8d8'); } return; }
    g.fillStyle = PAL.tinta; g.beginPath(); g.moveTo(x - 2, y - 11); g.lineTo(x + w + 4, y - 11); g.lineTo(x + w + 10, y + 4); g.lineTo(x + w, y + 16); g.lineTo(x, y + 16); g.fill(); g.fillStyle = '#ff3a7a'; g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x + w + 3, y - 9); g.lineTo(x + w + 8, y + 4); g.lineTo(x + w - 1, y + 14); g.lineTo(x + 2, y + 14); g.fill(); rr(g, x, y - 9, w + 2, 3, '#ffd24a'); rr(g, x + 3, y + 8, w - 6, 2, '#c81e5a'); txt(g, 'PACIFIC COAST', x + w / 2, y - 2, '#ffffff', { a: 'c' }); rr(g, x + w + 1, y - 3, 5, 5, '#fff0a8');
    for (const q of [14, w - 14]) { g.fillStyle = PAL.tinta; g.beginPath(); g.arc(x + q, y + 17, 6, 0, 7); g.fill(); g.fillStyle = '#cfd8e6'; g.beginPath(); g.arc(x + q, y + 17, 4, 0, 7); g.fill(); const a = v.x / 5; rr(g, x + q + Math.cos(a) * 3 - 1, y + 17 + Math.sin(a) * 3 - 1, 2, 2, PAL.tinta); }
  } else if (!fr) {
    g.fillStyle = PAL.tinta; g.beginPath(); g.ellipse(x + w / 2, y + 5, w / 2 + 6, 7, 0, 0, 7); g.fill(); g.fillStyle = '#ffb02a'; g.beginPath(); g.ellipse(x + w / 2, y + 4, w / 2 + 4, 5, 0, 0, 7); g.fill(); rr(g, x + 6, y + 2, w - 12, 2, '#fff4dc'); for (const [q, c] of [[20, '#ff4f8a'], [28, '#22b8e0'], [66, '#ff4f8a'], [74, '#22b8e0']]) rr(g, x + q, y, 5, 8, c);
  } else if (v.on) { for (let i = 0; i < 9; i++) rr(g, x - 26 + i * 5, y + 8 - Math.abs(Math.sin(M.t / 5 + i)) * (9 - i) * 1.6, 5, 10, i % 2 ? '#ffffff' : '#8af0ff'); }
  if (!v.on && !v.fin && !fr && M.t % 40 < 28) { txt(g, '¡SÚBETE!', x + w / 2, y - 74, PAL.lim, { a: 'c' }); g.fillStyle = PAL.lim; g.beginPath(); g.moveTo(x + w / 2 - 7, y - 60); g.lineTo(x + w / 2 + 7, y - 60); g.lineTo(x + w / 2, y - 52); g.fill(); }
}
function pintaAtras(cam) {
  if (M.via) { pintaVia(M.via, cam); pintaCarro(M.via, cam, 0); }
  for (const [a, b, q] of M.L.ban || []) { if (b < cam - 10 || a > cam + W + 10) continue; const x = a - cam, w = b - a, d = (M.t * q % 24 + 24) % 24; rr(g, x - 4, GY - 1, w + 8, 14, PAL.tinta); rr(g, x - 2, GY, w + 4, 2, '#cfd8e6'); rr(g, x - 2, GY + 2, w + 4, 8, '#4a3a6a'); for (let k = -24 + d; k < w; k += 24) { const s = q > 0 ? 1 : -1; for (let i = 0; i < 4; i++) { const cx = x + k + 8 + (s > 0 ? i : 3 - i) * 1.5; if (cx > x && cx < x + w - 3) { rr(g, cx, GY + 2 + i, 3, 1, PAL.lim); rr(g, cx, GY + 9 - i, 3, 1, PAL.lim); } } } }
  for (const q of M.tol) { const x = q.x - cam; if (x < -70 || x > W + 10) continue; const b = q.f > 0 ? Math.round(Math.sin(q.f / 14 * Math.PI * 2) * 7) : 0, y = q.y; for (const k of [3, q.w - 6]) { rr(g, x + k, y, 4, GY - y, PAL.tinta); rr(g, x + k + 1, y, 2, GY - y, '#cfd8e6'); } for (let i = 0; i < q.w; i += 2) { const h = Math.round(Math.sin(i / q.w * Math.PI) * (5 + b)); rr(g, x + i, y - 1 + h, 2, 13, PAL.tinta); rr(g, x + i, y + h, 2, 8, (i >> 3) % 2 ? '#fff4dc' : PAL.lima); rr(g, x + i, y + 8 + h, 2, 3, (i >> 3) % 2 ? '#c8b8d0' : '#2f8a14'); } if (M.t % 50 < 25) { g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x + q.w / 2 - 5, y - 10); g.lineTo(x + q.w / 2 + 5, y - 10); g.lineTo(x + q.w / 2, y - 16); g.fill(); } }
  for (const z of M.pre) { const x = Math.round(z.x - cam + (z.m === 1 ? Math.sin(M.t * 2) * 1.5 : 0)), y = Math.round(z.y); if (x < -40 || x > W + 40) continue; if (z.m > 0 && z.m < 3) { g.globalAlpha = .6; rr(g, x - 24, GY + 1, 48, 3, M.t & 4 ? '#ff2b4a' : PAL.lim); g.globalAlpha = 1; } rr(g, x - 6, -60, 12, y + 34, PAL.tinta); rr(g, x - 4, -60, 8, y + 34, '#cfd8e6'); rr(g, x - 4, -60, 2, y + 34, '#ffffff'); rr(g, x - 25, y - 27, 50, 27, PAL.tinta); rr(g, x - 24, y - 26, 48, 25, '#d84f8e'); rr(g, x - 24, y - 26, 48, 3, '#ffc8e8'); for (let i = 0; i < 6; i++) rr(g, x - 24 + i * 8, y - 8, 8, 7, i % 2 ? PAL.tinta : PAL.lim); gomita(g, x - 6, y - 21, 11, z.m === 1 ? '#ff2b4a' : '#5ad83a'); }
}
function pintaFrente(cam) { if (M.via) pintaCarro(M.via, cam, 1); if (M.avOla > 0 && M.avOla % 16 < 11) { const x = V.x + V.w - 46; rr(g, x - 34, 166, 74, 20, PAL.tinta); rr(g, x - 33, 167, 72, 18, '#1f8ab0'); txt(g, '¡OLA! SALTA', x + 3, 173, '#ffffff', { a: 'c' }); } }
function balaNueva(b, x, y) {
  const T = PAL.tinta, c = b.k;
  if (c === 'barril') { const h = Math.sin(M.t / 9) * 2; rr(g, x - 11, y - 10 + h, 22, 20, T); rr(g, x - 10, y - 9 + h, 20, 18, '#b06a3a'); for (const q of [-7, 5]) rr(g, x - 10, y + q + h, 20, 2, '#ffd24a'); rr(g, x - 3, y - 3 + h, 6, 6, '#ff2b4a'); }
  if (c === 'pez') { const s = b.vx < 0 ? -1 : 1; g.save(); g.translate(x, y); g.scale(s, 1); g.rotate(Math.atan2(b.vy, Math.abs(b.vx) + 1.4)); g.fillStyle = T; g.beginPath(); g.ellipse(0, 0, 12, 7, 0, 0, 7); g.fill(); g.fillStyle = '#ff8a1f'; g.beginPath(); g.ellipse(0, 0, 11, 6, 0, 0, 7); g.fill(); rr(g, -17, -6, 7, 12, '#ff5a3a'); rr(g, -2, -5, 3, 10, '#fff4dc'); rr(g, 5, -4, 4, 4, '#ffffff'); rr(g, 7, -3, 2, 2, T); g.restore(); }
  if (c === 'ola') { for (let i = 0; i < 17; i++) { const k = i / 16, h = Math.round(34 * Math.sin(Math.min(1, k * 2.6) * 1.57) * (1 - Math.max(0, k - .4) * 1.5)); rr(g, x - 20 + i * 3, GY + 2 - h, 3, h + 2, '#1f8ab0'); rr(g, x - 20 + i * 3, GY + 2 - h * .6, 3, 3, '#5cd2dc'); rr(g, x - 20 + i * 3, GY + 1 - h, 3, 4, '#ffffff'); } for (let i = 0; i < 5; i++) rr(g, x - 26 + i * 4, GY - 30 + i % 3 * 4 + (M.t >> 2 & 1) * 2, 4, 3, '#ffffff'); }
}
