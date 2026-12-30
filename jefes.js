/* Operación Pa'llá · reglas de los jefes: dos barras de vida, modo berserker y zona segura. También la curva de dificultad */

/* ---------- curva: cada nivel aprieta un poco más que el anterior ---------- */
const cur = () => M.L.arena ? curA() : M.n / (NIV.length - 1), apuro = () => .82 + .4 * cur(), duroE = () => .8 + .45 * cur(), veloB = () => (.84 + .26 * cur()) * (M.jefe && M.jefe.bk ? 1.06 : 1);
/* resistencia de cada jefe (suma de sus dos barras), en el orden de los niveles; cambia según la fuerza que llevas: moto, robot, gigante... */
const VIDAJ = [165, 205, 220, 260, 1120, 340, 1330, 440, 500, 500];
const velJefe = e => (.84 + .2 * cur() + (e.bk ? .1 + .12 * cur() : 0)) * [.92, 1, 1.06][J.dif];
/* gente por nivel: quita uno de cada tantos al principio y agrega al final */
function gente(cola, n) { const D = [-4, -5, 0, 0, 0, 9, 7, 6, 5, 4][n] || 0; if (D < 0) return cola.filter((q, i) => i % -D !== -D - 1); if (!D) return cola; return cola.flatMap((q, i) => i % D === D - 1 && !FIJOS.includes(q.t) && ENE[q.t].hp < 12 ? [q, { ...q, x: q.x + 34 }] : [q]); }
/* entre dos: uno de cada tres enemigos ligeros llega acompañado y cada oleada trae uno más */
const ligero = t => !FIJOS.includes(t) && ENE[t].hp < 12;
function masGente() { let k = 0; M.cola = M.cola.flatMap(q => ligero(q.t) && ++k % 3 === 0 ? [q, { ...q, x: q.x + 34 }] : [q]); M.zo = M.zo.map(([x, o]) => [x, o.map(w => { const t = w.find(ligero); return t ? [...w, t] : w; })]); }
const FIJOS = ['impresora', 'semaforo', 'archivero', 'checador', 'torni', 'alarma', 'camion'];

/* ---------- pelea ---------- */
const GRITO = { despertador: '¡SONÓ LA SEGUNDA ALARMA!', carrusel: '¡YA NO HAY FRENOS!', caseta: '¡TARIFA NOCTURNA!', maquina: '¡PRODUCCIÓN AL TRIPLE!', turno: '¡DOBLE TURNO!', tormenta: '¡AHORA SÍ ES HURACÁN!', torre: '¡CIERRE DE MES!', satelite: '¡TRANSMISIÓN EN VIVO!', cruda: '¡ESTO ES CRUDA DE DOS DÍAS!', lunes: '¡LUNES SIN CAFÉ!' };
const TFUR = 150;
function ponVidas(e) { const T = (M.L.arena ? vidaA() : VIDAJ[M.n]) * DF().je * (J.duo ? 1.5 : 1); e.hp = e.max = T * .46; e.h2 = T * .54; }
function iniFuria(e) { // se acabó la primera barra
  Object.assign(e, { bk: 1, tr: TFUR, inm: 1, hp: .1, la: null, br: 0, ang: 0, apa: 0, eco: null, pu: 0, giro: 0, f: 1 }); M.be = []; M.ray = []; M.zs = null; M.en.forEach(q => { q.muerto = 1; explota(q.x, q.y - 14, 14); }); M.js.forEach(p => { p.inv = Math.max(p.inv, TFUR + 40); }); M.pausaT = 8; M.sac = 8; SND.musica(null); SND.fx('boom');
}
const centroJ = e => { const [x, y, w, h] = e.caja(); return [x + w / 2, y + h / 2, w, h]; };
function pasoFuria(e) {
  const t = TFUR - --e.tr, [x, y, w, h] = centroJ(e); e.hp = e.max = e.h2; e.hp *= lim((t - 84) / 50, .002, 1); // la segunda barra se llena a la vista
  if (e.vy !== undefined) { e.vy += .34; e.y = Math.min(GY, e.y + e.vy); if (e.y === GY) e.vy = 0; }
  if (t < 46) { e.fl = t % 10 < 4 ? 2 : 0; if (t % 9 === 0) explota(x + rnd(-w, w) * .4, y + rnd(-h, h) * .4, 16, ['#ffffff', PAL.nar, '#8a8aa0']); }
  else if (t < 88) { if (t === 47) SND.fx('carga'); if (t % 14 === 0) SND.fx('bajo'); M.sac = Math.max(M.sac, (t - 46) / 12); for (let i = 0; i < 3; i++) { const a = rnd(6.28), r = rnd(90, 150); M.fx.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, vx: -Math.cos(a) * r / 20, vy: -Math.sin(a) * r / 20, t: 19, c: pick(['#ff2b4a', PAL.nar, PAL.lim]), s: 4, g: 0 }); } }
  else if (t === 88) { e.f = 2; M.flash = 12; M.sac = 16; SND.fx('boom'); SND.fx('rayo'); SND.musica('furia'); for (const [r, c] of [[90, '#ffffff'], [170, '#ff2b4a'], [260, PAL.nar]]) onda(x, y, r, c, 30); chispa(x, y, ['#ff2b4a', PAL.nar, PAL.lim, '#ffffff'], 46, 7); }
  else if (t % 12 === 0) { M.sac = Math.max(M.sac, 5); onda(x, y, 110, '#ff2b4a', 16); }
  if (e.tr <= 0) { e.inm = 0; e.hp = e.max; e.k = 0; e.ac = 0; }
}
function pasoJefe(e) {
  e.t0++; e.fl--; if (e.tr > 0) return pasoFuria(e);
  e.ac = (e.ac || 0) + velJefe(e); while (e.ac >= 1) { e.ac--; e.D.act(e); } pasoZona(e);
  if (e.bk && (!REDUCE || J.red) && M.t % 5 === 0) { const [x, y, w, h] = centroJ(e); M.fx.push({ x: x + rnd(-w, w) * .5, y: y - h * .3 + rnd(-10, 20), vx: rnd(-.4, .4), vy: rnd(-2, -1), t: 24, T: 24, bola: rnd(3, 6), c: pick(['#ff2b4a', PAL.nar]), g: 0 }); }
}
function pintaJefe(e, cam) {
  if (!e.bk) return e.D.pinta(e); const [X, y, w, h] = centroJ(e), x = X - cam, t = TFUR - e.tr, tr = e.tr > 0, k = tr ? lim((t - 46) / 42, 0, 1) : 1;
  if (tr) { g.globalAlpha = Math.min(.6, t / 40) * Math.min(1, e.tr / 14); rr(g, -20, -20, W + 40, H + 80, '#14021f'); g.globalAlpha = 1; if (t > 88) for (let i = 0; i < 12; i++) { const a = i * .5236 + (REDUCE ? 0 : M.t / 60); g.globalAlpha = .22 * Math.min(1, e.tr / 14); g.fillStyle = i % 2 ? '#ff2b4a' : PAL.nar; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 520, y + Math.sin(a) * 520); g.lineTo(x + Math.cos(a + .17) * 520, y + Math.sin(a + .17) * 520); g.fill(); } g.globalAlpha = 1; }
  if (k > 0) for (const [m, c, a] of [[1, '#ff2b4a', .5], [.84, '#ff8a1f', .5], [.7, '#ffe27a', .32]]) { g.globalAlpha = a * k; g.fillStyle = c; g.beginPath(); for (let i = 0; i < 36; i++) { const q = i / 36 * 6.283, up = Math.max(0, -Math.sin(q)), s = i % 2 ? 1 : 1.17 + up * .28 + (REDUCE ? 0 : Math.sin(M.t / 3.5 + i * 2.3) * .1); g.lineTo(x + Math.cos(q) * w * .66 * m * s * k, y + Math.sin(q) * h * .62 * m * s * k); } g.fill(); } g.globalAlpha = 1;
  if (!tr) return e.D.pinta(e); const z = t < 46 ? 1 - .05 * Math.abs(Math.sin(t / 5)) : t < 88 ? .95 - .13 * (t - 46) / 42 : 1 + .34 * Math.max(0, 1 - (t - 88) / 26) + .03 * Math.sin(t / 3), b = y + h / 2, q = REDUCE ? 0 : t < 88 ? Math.sin(t * 2.4) * (1 + t / 22) : Math.sin(t * 1.9) * 2;
  g.save(); g.translate(x + q, b); if (t < 46) g.rotate(Math.sin(t / 7) * .07); g.scale(z, z); g.translate(-x, -b); e.D.pinta(e); g.restore();
}
function barrasJefe(e, n) { // la primera barra es la de la derecha; al vaciarse queda la roja
  const w = 260, m = 127, x = (V.w - w) / 2, T = PAL.tinta, bar = (X, v, c, on) => { rr(g, X - 2, 257, m + 4, 9, on ? T : '#1b0633'); rr(g, X, 259, m, 5, '#4a1a5a'); rr(g, X, 259, m * v, 5, c); rr(g, X, 259, m * v, 1, '#ffffff'); };
  { const q = n.length * 6 + 10; g.globalAlpha = .72; rr(g, Math.round(V.w / 2 - q / 2), 244, q, 13, T); g.globalAlpha = 1; } txt(g, n, V.w / 2, 247, e.bk && M.t % 40 < 20 ? '#ff8a9a' : '#ffffff', { a: 'c' }); bar(x, e.bk ? e.hp / e.max : 1, '#ff2b4a', 1); bar(x + m + 6, e.bk ? 0 : e.hp / e.max, PAL.lima, !e.bk);
}
function avisoFuria(e) { // abajo, para no tapar al jefe
  const t = TFUR - e.tr, z = M.zs; if (z && z.tip > 0) txt(g, 'LA LUZ TE PROTEGE UN RATO', V.w / 2, 58, '#d8ffc0', { a: 'c' }); if (!(e.tr > 0) || t < 88) return; const k = Math.min(1, (t - 88) / 8), h = 46 * k, y = 215; rr(g, 0, y - h / 2, V.w, h, '#2a0210'); rr(g, 0, y - h / 2, V.w, 2, '#ff2b4a'); rr(g, 0, y - 2 + h / 2, V.w, 2, '#ff2b4a'); if (k < 1) return; txt(g, '¡MODO BERSERKER!', V.w / 2, y - 17, '#ff2b4a', { a: 'c', e: 2, g: PAL.lim }); txt(g, GRITO[M.L.jefe], V.w / 2, y + 7, '#ffffff', { a: 'c' }); }

/* ---------- zona segura: una luz tenue que cambia de lugar con cada ataque y se gasta al usarla ---------- */
const flota = () => M.L.vuela || M.L.gra0, cyJ = p => M.L.gra0 ? p.cy : p.y - 20;
function pasoZona(e) {
  let z = M.zs; if (e.zm !== e.m && e.m && !e.sube) { e.zm = e.m; const p = cerca(e.x), r = p.rob > 0 ? 44 : p.gi ? 46 : M.L.moto ? 32 : flota() ? 30 : 24, a = M.cam + (V.p ? 44 : 34), b = M.cam + 336, ant = z ? z.x : p.x, [X, Y, w] = centroJ(e), c = []; for (let x = a; x <= b; x += 12) if ((flota() || haySuelo(x - r) && haySuelo(x + r)) && Math.abs(x - X) > w / 2 + r + 8) c.push([x, Math.abs(Math.abs(x - p.x) - 85) + (Math.abs(x - ant) < 60 ? 90 : 0) + rnd(20)]);
    c.sort((q, s) => q[1] - s[1]); z = M.zs = { x: c.length ? c[0][0] : a + 20, y: M.L.gra0 ? (M.nz = (M.nz || 0) + 1) % 2 ? GY - 24 : TY + 24 : M.L.vuela ? lim(p.y - 20 + (p.y > 140 ? -50 : 50), 70, 210) : GY, r, t: 0, al: 0, uso: e.bk ? 90 : 125 }; if (!M.n && !M.yaZ) { M.yaZ = 1; z.tip = 150; } }
  if (!z) return; z.t++; z.al = lim(z.al + (z.uso > 0 ? .05 : -.04), 0, 1); if (z.tip) z.tip--; let d = 0; for (const p of M.js) if (enZona(p)) { d = 1; if (!M.yaS) { M.yaS = 1; letra(p.x, p.y - alto(p) - 24, 'A SALVO', PAL.lima); } } z.d = d; if (d) z.uso--;
  if (z.al > .5) for (const b of M.be) if (Math.abs(b.x - z.x) < z.r && (flota() ? Math.hypot(b.x - z.x, b.y - z.y) < z.r : b.y > GY - 74) && M.js.some(enZona)) { b.t = 0; chispa(b.x, b.y, ['#d8ffc0', '#ffffff'], 4, 1.6); }
}
function enZona(p) { const z = M.zs; if (!z || z.al < .5 || p.fuera || !M.jefe || !M.jefe.act) return false; return flota() ? Math.hypot(p.x - z.x, cyJ(p) - z.y) < z.r : Math.abs(p.x - z.x) < z.r && p.y > GY - 44; }
function pintaZona(cam) {
  const z = M.zs; if (!z || z.al <= 0 || !M.jefe || !M.jefe.act) return; const x = Math.round(z.x - cam), poco = z.uso < 45 && z.uso > 0 && M.t % 12 < 5 ? .4 : 1, a = z.al * poco, c = '#b8ff8a', pul = REDUCE ? 0 : Math.sin(M.t / 16) * .04;
  if (flota()) { g.globalAlpha = a * (z.d ? .2 : .13 + pul); g.fillStyle = c; g.beginPath(); g.arc(x, z.y, z.r, 0, 7); g.fill(); g.globalAlpha = a * .55; g.strokeStyle = c; g.lineWidth = 1; g.setLineDash([5, 6]); g.lineDashOffset = -M.t / 4; g.beginPath(); g.arc(x, z.y, z.r, 0, 7); g.stroke(); g.setLineDash([]); }
  else { for (const [m, h] of [[1, 34], [.8, 54], [.56, 72]]) { g.globalAlpha = a * (z.d ? .13 : .085 + pul * .5); rr(g, x - z.r * m, GY - h, z.r * 2 * m, h, c); } g.globalAlpha = a * .75; rr(g, x - z.r, GY - 1, z.r * 2, 2, c); rr(g, x - z.r, GY - 5, 2, 5, c); rr(g, x + z.r - 2, GY - 5, 2, 5, c); }
  if (!REDUCE) for (let i = 0; i < 4; i++) { const k = (M.t / 70 + i * .25) % 1; g.globalAlpha = a * (1 - k) * .8; rr(g, x + Math.sin(i * 2.4 + M.t / 40) * z.r * .7, (flota() ? z.y + z.r * .6 : GY) - k * 50, 2, 2, '#ffffff'); } g.globalAlpha = 1;
}

/* ---------- escudo y dona a la medida de lo que manejas ---------- */
const cuerpoA = p => p.rob > 0 ? [p.y - 50, 54, 62] : p.gi ? [p.y - 23 * p.gi, 21 * p.gi + 4, 28 * p.gi + 4] : M.L.moto ? [p.y - 27, 40, 38] : M.L.gra0 ? [p.cy, 28, 28] : [p.y - 21, 27, 27];
function pintaEscudo(p, x) {
  const [y0, a, b] = cuerpoA(p), y = Math.round(y0), gr = a > 30, n = gr ? 8 : 4, q = gr ? 4 : 2, G = PAL.tinta, el = (r, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, a - r, b - r, 0, 0, 7); g.stroke(); };
  g.save(); if (!flota()) { g.beginPath(); g.rect(x - a - 12, y - b - 12, a * 2 + 24, p.y + 3 - (y - b - 12)); g.clip(); } // no se mete al piso
  g.globalAlpha = .15; g.fillStyle = '#ffd24a'; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); g.globalAlpha = 1; if (gr) { el(0, 7, G); el(0, 5, '#d8893a'); el(4, 2, '#ffe27a'); g.globalAlpha = .5; g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, a - 9, b - 9, 0, 3.6, 4.5); g.stroke(); g.globalAlpha = 1; } else el(0, 2, '#ffd24a');
  for (let i = 0; i < n; i++) { const t = (REDUCE ? 0 : M.t / 40) + i * 6.283 / n, X = Math.round(x + Math.cos(t) * a), Y = Math.round(y + Math.sin(t) * b); if (gr) { for (const [r, c] of [[q + 1, G], [q, '#e8361f']]) { g.fillStyle = c; g.beginPath(); g.arc(X, Y, r, 0, 7); g.fill(); } rr(g, X - 2, Y - 2, 2, 2, '#ff9a7a'); } else rr(g, X - 2, Y - 2, 5, 5, '#e8361f'); } g.restore();
}
const lugarDona = p => { const [y, a, b] = cuerpoA(p); return a > 30 ? [p.x - p.dir * (a + 6), y - b * .75] : [p.x - p.dir * 26, p.y - 58]; };
