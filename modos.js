/* Operación Pa'llá · modos de juego: reto del día y sin fin. También la ropa que se gana y la tarjeta para presumir */

/* ---------- ropa: basada en las hojas oficiales de cada personaje ---------- */
const TRAJES = {
  dana: [['', 'DE MISIÓN'], ['s', 'SANTA', 'hojas'], ['r', 'RENO', 'logros'], ['c', 'CLÁSICA', 'retos']], pug: [['', 'DE MISIÓN'], ['s', 'SANTA', 'hojas'], ['r', 'RENO', 'logros'], ['c', 'AL NATURAL', 'retos']],
  gomini: [['', 'CLÁSICA'], ['s', 'SANTA', 'hojas'], ['r', 'INVIERNO', 'logros']], copi: [['', 'DE CARRERAS'], ['s', 'SANTA', 'hojas'], ['r', 'RENO', 'logros']]
};
const PIDE = { hojas: [6, () => nHojas(), 'HOJAS DORADAS'], logros: [5, () => LOG.l.length, 'LOGROS'], retos: [3, () => RET.d.length, 'RETOS DEL DÍA'] };
const abierto = t => !t[2] || PIDE[t[2]][1]() >= PIDE[t[2]][0], ropaDe = id => TRAJES[id].filter(abierto);
const RET = { d: [] }; try { const d = JSON.parse(localStorage.getItem('palla-reto')); if (d && Array.isArray(d.d)) RET.d = d.d.filter(Number.isInteger); } catch (e) { }
const SF = { o: 0, p: 0 }; try { const d = JSON.parse(localStorage.getItem('palla-sinfin')); if (d) { SF.o = +d.o || 0; SF.p = +d.p || 0; } } catch (e) { }
try { const d = JSON.parse(localStorage.getItem('palla-ropa')) || {}; for (const id of HID) { const t = TRAJES[id].find(q => q[0] === d[id]); if (t && abierto(t)) TRA[id] = t[0]; } } catch (e) { }
function ponRopa(id, t) { if (!abierto(t)) { SND.fx('dolor'); return false; } TRA[id] = t[0]; try { localStorage.setItem('palla-ropa', JSON.stringify(TRA)); } catch (e) { } SND.fx('vida'); if (t[0]) logro('traje'); return true; }
function cambiaRopa(id, m) { const l = ropaDe(id); if (l.length < 2) return; const i = l.findIndex(t => t[0] === TRA[id]); ponRopa(id, l[(i + m + l.length) % l.length]); }
function revisaRopa() { // avisa una sola vez por cada premio
  for (const k in PIDE) if (PIDE[k][1]() >= PIDE[k][0] && !LOG.u.includes(k)) { LOG.u.push(k); AVISOL.push({ q: [0, { hojas: 'TRAJES DE SANTA', logros: 'TRAJES DE RENO E INVIERNO', retos: 'ROPA DE NIKI Y PUGCHECO' }[k], 0, 'dorada'], t: 210, h: 'ROPA NUEVA' }); }
  if (Object.keys(PIDE).every(k => LOG.u.includes(k))) logro('trajes');
}
let ropaH = 0, ropaT = 0;
function abreRopa() { J.est = 'ropa'; ropaH = J.sel[0]; ropaT = Math.max(0, TRAJES[HID[ropaH]].findIndex(t => t[0] === TRA[HID[ropaH]])); }
function menuRopa(c, ok) {
  const m = (c.n.de || NUE.ArrowRight ? 1 : 0) - (c.n.iz || NUE.ArrowLeft ? 1 : 0), v = (c.n.ab || NUE.ArrowDown ? 1 : 0) - (c.n.ar || NUE.ArrowUp ? 1 : 0), l = () => TRAJES[HID[ropaH]];
  if (m) { ropaH = (ropaH + m + 4) % 4; ropaT = l().findIndex(t => t[0] === TRA[HID[ropaH]]); SND.fx('sel'); } if (v) { ropaT = (ropaT + v + l().length) % l().length; SND.fx('sel'); } if (ok && J.t > 8) ponRopa(HID[ropaH], l()[ropaT]);
}
function tocaRopa(z) { if (z < 0) return; if (z < 4) { ropaH = z; ropaT = TRAJES[HID[z]].findIndex(t => t[0] === TRA[HID[z]]); SND.fx('sel'); } else { ropaT = z - 4; ponRopa(HID[ropaH], TRAJES[HID[ropaH]][ropaT]); } }
function ropa() {
  cuadros(); V.z = []; const c = V.w / 2, X0 = V.p ? 8 : 66, id = HID[ropaH], T = PAL.tinta, w = V.w - X0 * 2, y0 = V.p ? 64 : 72, pw = V.p ? 106 : 136, ph = 162, L = TRAJES[id], sel = L[ropaT]; txt(g, 'ROPA', c, 7, PAL.mag, { a: 'c', e: 2, g: PAL.lim });
  HID.forEach((h, i) => { const x = X0 + i * (V.p ? 36 : 40), y = V.p ? 27 : 31, a = i === ropaH; V.z.push([x, y, 33, 33]); rr(g, x - 1, y - 1, 35, 35, a ? PAL.lima : T); rr(g, x, y, 33, 33, a ? '#6a1f8a' : '#2a1050'); if (RETR[h].complete) g.drawImage(RETR[h], x, y, 33, 33); }); txt(g, HEROES[id].n, X0 + w, V.p ? 39 : 43, '#ffffff', { a: 'd' });
  rr(g, X0 - 2, y0 - 2, pw + 4, ph + 4, PAL.mag); rr(g, X0, y0, pw, ph, ['#c81e8a', '#2a7ad8', '#1f8a6a', '#c84a2a'][ropaH]); g.save(); g.beginPath(); g.rect(X0, y0, pw, ph); g.clip(); for (let k = 0; k < 10; k++) rr(g, X0, y0 + 8 + k * 17, pw, 6, ['#a81a7a', '#2468b8', '#1a7458', '#a83c24'][ropaH]);
  g.globalAlpha = .4; rr(g, X0 + pw / 2 - 34, y0 + ph - 18, 68, 6, T); g.globalAlpha = 1; { const im = hero(id, REDUCE ? 'idle' : 'run', REDUCE ? 0 : (J.t / 5 | 0) % 8, 'f', sel[0]); g.drawImage(im, Math.round(X0 + pw / 2 - (HB.cx + 5) * 2), y0 + ph - 14 - HB.gy * 2, HB.w * 2, HB.h * 2); } g.restore();
  L.forEach((t, i) => { const x = X0 + pw + 8, W2 = w - pw - 8, y = y0 + i * 41, a = i === ropaT, ab = abierto(t), pu = TRA[id] === t[0]; V.z.push([x, y, W2, 38]); rr(g, x - 1, y - 1, W2 + 2, 40, a ? PAL.lima : T); rr(g, x, y, W2, 38, a ? '#4a1a7a' : '#1f0a3c'); txt(g, t[1], x + 8, y + 9, ab ? '#ffffff' : '#b89ad8'); const p = t[2] && PIDE[t[2]]; txt(g, pu ? 'PUESTA' : ab ? 'YA ES TUYA' : p[2] + ': ' + p[1]() + '/' + p[0], x + 8, y + 23, pu ? PAL.lima : ab ? PAL.cian : '#ffe98a'); if (!ab) { rr(g, x + W2 - 18, y + 7, 8, 7, '#a88ac8'); rr(g, x + W2 - 16, y + 9, 4, 5, a ? '#4a1a7a' : '#1f0a3c'); rr(g, x + W2 - 20, y + 13, 12, 9, '#a88ac8'); } });
  if (V.p) { botonAtras(6, 231, '< ATRÁS', 62, 19); txt(g, 'TOCA UN TRAJE', 170, 238, '#ffffff', { a: 'c' }); } else { botonAtras(xAtras(), 7); txt(g, TACTIL ? 'TOCA UN TRAJE PARA PONÉRSELO' : 'FLECHAS PARA MOVER · ENTER PARA PONÉRSELO', c, 247, '#ffffff', { a: 'c' }); }
}

/* ---------- elegir modo ---------- */
const MODOS = () => J.duo ? ['h', 's'] : ['h', 'r', 's'];
function sueltaReto() { if (J.prev) { J.dif = J.prev.dif; J.sel = J.prev.sel; J.prev = null; } }
function abreModo() { sueltaReto(); J.modo = 'h'; J.est = 'modo'; J.t = 0; J.opm = Math.min(J.opm || 0, MODOS().length - 1); }
function eligeModo(i) {
  J.modo = MODOS()[i]; J.opm = i; J.t = 0; SND.fx('ok'); if (J.modo === 'h') { J.av = leeAvance(J.duo); J.ops = 0; J.est = J.av ? 'sigue' : 'dif'; } else if (J.modo === 's') J.est = 'dif'; else { J.prev = { dif: J.dif, sel: J.sel }; J.reto = retoDe(hoyN()); J.dif = 1; J.sel = [HID.indexOf(J.reto.h), 1]; J.est = 'reto'; } mando(0); if (J.duo) mando(1);
}
function modo() {
  cuadros(); V.z = []; const c = V.w / 2, w = Math.min(V.w - 24, 320), x = Math.round(c - w / 2), av = leeAvance(J.duo), n = hoyN(), l = MODOS(), y0 = (V.p ? 36 : 44) + (l.length < 3 ? 26 : 0); txt(g, '¿QUÉ JUGAMOS?', c, V.p ? 11 : 16, PAL.mag, { a: 'c', e: 2, g: PAL.lim });
  l.forEach((k, i) => {
    const y = y0 + i * 64, s = J.opm === i, [t, d, o, q] = { h: ['HISTORIA', av ? 'VAS EN EL NIVEL ' + (av.n + 1) + ' DE ' + NIV.length : NIV.length + " NIVELES PARA LLEGAR PA'LLÁ", 'refres', PAL.lim], r: ['RETO DEL DÍA', RET.d.includes(n) ? '¡HECHO! MAÑANA HAY OTRO' : rachaR() ? 'LLEVAS ' + dias(rachaR()) + ' SEGUIDOS' : 'UNO DISTINTO CADA DÍA', 'dorada', PAL.nar], s: ['SIN FIN', SF.o ? 'TU MEJOR OLEADA: ' + SF.o : '¿CUÁNTAS OLEADAS AGUANTAS?', 'sinfin', PAL.cian] }[k];
    V.z.push([x, y, w, 56]); rr(g, x - 2, y - 2, w + 4, 60, s ? PAL.lima : PAL.tinta); rr(g, x, y, w, 56, s ? '#4a1a7a' : '#1f0a3c'); rr(g, x + 4, y + 4, 48, 48, s ? '#6a1f8a' : '#32145a'); g.drawImage(obj(o), x + 7, y + 7, 42, 42); txt(g, t, x + 60, y + 11, s ? q : '#d8c0f0', { e: 2 }); txt(g, d, x + 60, y + 36, s ? '#ffffff' : '#b89ad8');
  });
  if (V.p) { botonAtras(6, 231, '< ATRÁS', 62, 19); txt(g, 'TOCA UNA OPCIÓN', 170, 238, '#ffffff', { a: 'c' }); } else { botonAtras(xAtras(), 9); txt(g, TACTIL ? 'TOCA UNA OPCIÓN' : 'FLECHAS PARA MOVER · ENTER PARA ELEGIR', c, 247, '#ffffff', { a: 'c' }); }
}

/* ---------- reto del día: el mismo para todos, según la fecha ---------- */
const hoyN = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }, dias = n => n === 1 ? '1 DÍA' : n + ' DÍAS';
function rachaR() { let n = hoyN(), k = 0; if (!RET.d.includes(n)) n--; while (RET.d.includes(n)) { k++; n--; } return k; }
const MES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'], fechaR = n => { const d = new Date(n * 864e5); return d.getUTCDate() + ' ' + MES[d.getUTCMonth()]; };
const vidasR = n => n < 3 ? 1 : n < 6 ? 2 : 3, conV = v => v === 1 ? 'CON UNA SOLA VIDA' : 'CON SOLO ' + v + ' VIDAS';
function retoDe(n) {
  let s = (n * 2654435761 >>> 0) || 1; const r = k => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s % k; }; r(9); const h = HID[(n + Math.floor(n / 4)) % 4], b = { n, h, vidas: 2, esc: r(4) }, T = n % 7;
  if (T === 0) { const k = r(10); return { ...b, k: 'jefe', niv: k, vidas: vidasR(k), l: ['VENCE A ESTE JEFE', JEFES[NIV[k].jefe].n, conV(vidasR(k))] }; }
  if (T === 1) { const q = 70 + r(3) * 10; return { ...b, k: 'bajas', meta: q, seg: 60, l: ['ELIMINA A ' + q + ' ENEMIGOS', 'EN 60 SEGUNDOS', conV(2)] }; }
  if (T === 2) { const q = 30 + r(3) * 5; return { ...b, k: 'racha', meta: q, vidas: 3, l: ['ELIMINA A ' + q + ' SEGUIDOS', 'SIN RECIBIR NI UN GOLPE', conV(3)] }; }
  if (T === 3) { const k = r(4); return { ...b, k: 'jefe', niv: k, vidas: 2, sin: 1, l: ['VENCE A ESTE JEFE', JEFES[NIV[k].jefe].n, 'SIN USAR TU ESPECIAL'] }; }
  if (T === 4) { const q = 7000 + r(3) * 1000; return { ...b, k: 'puntos', meta: q, seg: 60, l: ['JUNTA ' + q + ' PUNTOS', 'EN 60 SEGUNDOS', conV(2)] }; }
  if (T === 5) { const k = r(3); return { ...b, k: 'nivel', niv: k, vidas: 2, l: ['TERMINA ESTE NIVEL', NIV[k].c || NIV[k].n, conV(2)] }; }
  return { ...b, k: 'aguanta', seg: 45, vidas: 1, l: ['AGUANTA 45 SEGUNDOS', 'CON SOLO 3 CORAZONES', conV(1)] };
}
function limpiaPartida() { J.pts = J.mon = 0; J.k = {}; J.res = 0; J.int = 0; J.intN = -1; J.racha = 0; J.ra = new Set(); J.gana = 0; J.nuevo = 0; M = null; J.t = 0; SND.fx('ok'); }
function iniReto() {
  const R = J.reto; limpiaPartida(); J.ar = null; if (R.k === 'jefe') cargaNivel(R.niv, { x: NIV[R.niv].lar - W, zi: 99 }); else if (R.k === 'nivel') cargaNivel(R.niv); else { J.ar = { reto: R, ola: 5, t: 0, por: [] }; cargaArena(R.esc); }
  for (const p of M.js) { p.vidas = R.vidas; if (R.sin) p.esp = 0; if (R.k === 'aguanta') p.H.hp = p.hp = 3; } M.reT = 170; J.est = 'juego'; SND.musica('n' + M.id);
}
function ganaReto() {
  J.gana = 1; J.est = 'cont'; J.t = 0; SND.musica('fin'); const n = J.reto.n; if (!RET.d.includes(n)) { RET.d.push(n); try { localStorage.setItem('palla-reto', JSON.stringify(RET)); } catch (e) { } } logro('reto'); if (rachaR() >= 7) logro('reto7'); revisaRopa();
}
const progR = () => { const R = J.reto, s = R.seg ? Math.max(0, R.seg - Math.floor((M.rt || 0) / 60)) + ' S' : '', b = Object.values(J.k).reduce((a, q) => a + q, 0); return R.k === 'bajas' ? s + '  ' + b + '/' + R.meta : R.k === 'puntos' ? s + '  META ' + R.meta : R.k === 'racha' ? 'SEGUIDOS ' + Math.min(J.racha, R.meta) + '/' + R.meta : R.k === 'aguanta' ? 'FALTAN ' + s : 'RETO DEL DÍA'; };
function pasoReto() { // revisa la meta en cada cuadro
  const R = J.reto; if (M.reT > 0) M.reT--; if (M.gan) { if (++M.gan > 80) ganaReto(); return; } if (!J.ar) return; if (M.reT <= 40) M.rt = (M.rt || 0) + 1; const b = Object.values(J.k).reduce((a, q) => a + q, 0), se = R.seg && M.rt >= R.seg * 60;
  if (R.k === 'bajas' && b >= R.meta || R.k === 'puntos' && J.pts >= R.meta || R.k === 'racha' && J.racha >= R.meta || R.k === 'aguanta' && se) { M.gan = 1; M.flash = 10; M.be = []; M.en.forEach(q => { q.muerto = 1; explota(q.x, q.y - 14, 14); }); M.js.forEach(p => { p.inv = 999; }); SND.fx('logro'); SND.musica(null); }
  else if (se) { J.est = 'cont'; J.t = 0; SND.musica(null); SND.fx('muerte'); }
}
function retoP() {
  cuadros(); V.z = []; const R = J.reto, c = V.w / 2, w = Math.min(V.w - 16, 340), x = Math.round(c - w / 2), y = V.p ? 46 : 56, he = RET.d.includes(R.n), T = PAL.tinta, i = HID.indexOf(R.h), pw = V.p ? 88 : 110, X = x + pw + (w - pw) / 2; txt(g, 'RETO DEL DÍA', c, V.p ? 8 : 14, PAL.mag, { a: 'c', e: 2, g: PAL.lim }); txt(g, fechaR(R.n), c, V.p ? 30 : 36, '#ffe98a', { a: 'c' });
  rr(g, x - 2, y - 2, w + 4, 126, PAL.nar); rr(g, x, y, w, 122, T); rr(g, x + 2, y + 2, pw - 4, 118, ['#c81e8a', '#2a7ad8', '#1f8a6a', '#c84a2a'][i]); for (let k = 0; k < 7; k++) rr(g, x + 2, y + 10 + k * 16, pw - 4, 5, ['#a81a7a', '#2468b8', '#1a7458', '#a83c24'][i]);
  { const im = hero(R.h, REDUCE ? 'idle' : 'run', REDUCE ? 0 : (J.t / 5 | 0) % 8, 'f'); g.save(); g.beginPath(); g.rect(x + 2, y + 2, pw - 4, 118); g.clip(); g.drawImage(im, Math.round(x + pw / 2 - (HB.cx + 5) * 1.5), y + 114 - HB.gy * 1.5, HB.w * 1.5, HB.h * 1.5); g.restore(); }
  txt(g, 'JUEGAS CON', X, y + 10, '#d8b0f0', { a: 'c' }); txt(g, HEROES[R.h].n, X, y + 23, PAL.cian, { a: 'c' }); rr(g, x + pw + 10, y + 38, w - pw - 20, 1, '#5a2a8a'); R.l.forEach((l, k) => txt(g, l, X, y + 50 + k * 17, [PAL.lim, PAL.lima, '#ffffff'][k], { a: 'c' })); txt(g, 'INTENTOS LIBRES', X, y + 107, '#b89ad8', { a: 'c' });
  const r = rachaR(), Y = y + 134, m = PIDE.retos[0]; txt(g, he ? '¡YA LO LOGRASTE HOY!' : 'RACHA: ' + dias(r), c, Y, he ? PAL.lima : '#ffffff', { a: 'c' }); txt(g, RET.d.length < m ? 'CON ' + m + ' RETOS GANAS ROPA: LLEVAS ' + RET.d.length : 'RETOS LOGRADOS: ' + RET.d.length, c, Y + 14, '#ffe98a', { a: 'c' });
  const by = V.p ? 209 : 220; V.z.push([c - 70, by, 140, 19]); rr(g, c - 71, by - 1, 142, 21, T); rr(g, c - 70, by, 140, 19, J.t % 50 < 36 ? PAL.mag : '#a8148c'); txt(g, he ? 'JUGAR OTRA VEZ' : 'EMPEZAR', c, by + 7, '#ffffff', { a: 'c' });
  if (V.p) { botonAtras(6, 231, '< ATRÁS', 62, 19); } else { botonAtras(xAtras(), 9); if (!TACTIL) txt(g, 'ENTER PARA EMPEZAR', c, 252, '#ffffff', { a: 'c' }); }
}

/* ---------- arena: una pantalla fija donde llegan oleadas ---------- */
const ESCEN = [0, 1, 3, 9], ESCL = [[[70, 176, 90], [320, 176, 90], [195, 128, 90]], [[60, 174, 90], [195, 128, 90], [330, 174, 90]], [[90, 172, 90], [300, 172, 90], [195, 126, 90]], [[70, 172, 90], [195, 126, 90], [320, 172, 90]]];
function cargaArena(k) {
  const n = ESCEN[k % 4]; cargaNivel(n); const B = M.L; M.L = { ...B, arena: 1, lar: 99999, suelo: [[0, 99999]], pl: ESCL[k % 4], ob: [], zo: [], en: '', tol: null, pre: null, ban: null, ola: null, via: null, sale: 'SIGUE OTRO ESCENARIO' };
  Object.assign(M, { cola: [], zo: [], ob: [], sec: [], tol: [], pre: [], via: null, zona: { o: [] }, limpio: false, ck: null }); J.ar.desc = 110; J.ar.por = []; J.ar.k = k; M.cam = 0;
}
function iniSinfin() { limpiaPartida(); J.ar = { ola: 0, t: 0, por: [] }; cargaArena(0); J.est = 'juego'; SND.musica('n' + M.id); }
const curA = () => J.ar.reto ? .3 : Math.min(2.6, (J.ar.ola - 1) / 13), vidaA = () => [165, 210, 270, 330][J.ar.k % 4] * (1 + .6 * Math.floor(J.ar.k / 4));
const GENTE = [['reloj', 1], ['nube', 1], ['aviso', 1], ['bocina', 2], ['impresora', 3], ['mareo', 4], ['mosco', 6], ['sombrilla', 7], ['checador', 8], ['semaforo', 9], ['maleta', 11], ['archivero', 13]], PESO = { semaforo: 3, archivero: 4, checador: 2, maleta: 2 };
function eligeE() { const o = J.ar.ola, l = GENTE.filter(q => q[1] <= o && !(PESO[q[0]] > 2 && M.en.some(e => PESO[e.t] > 2))); return pick(l)[0]; }
function sacaE(t) { const i = J.ar.lado = 1 - (J.ar.lado || 0); if (t === 'impresora' || t === 'semaforo') { let x = 0; for (let k = 0; k < 8; k++) { x = rnd(60, W - 60); if (Math.abs(x - cerca(x).x) > 90) break; } nace(t, x, -20); } else nace(t, i ? -20 : W + 20); }
function guardaSF() { const o = J.ar.ola; if (o > SF.o || o === SF.o && J.pts > SF.p) { if (o > SF.o) J.nuevo = 1; SF.p = Math.max(SF.p, J.pts); SF.o = o; try { localStorage.setItem('palla-sinfin', JSON.stringify(SF)); } catch (e) { } } }
function pasoArena() {
  const A = J.ar; A.t++; if (M.fin || M.gan || M.jefe || M.avisa > 0) return; for (const e of M.en) if (e.x < -90 || e.x > W + 90) e.x = lim(e.x, -20, W + 20);
  if (A.reto) { if (A.desc > 0) { A.desc--; return; } const sua = A.reto.k === 'aguanta'; if (M.en.length < (sua ? 4 : 6) && A.t % (sua ? 48 : 24) === 0) sacaE(eligeE()); if (A.t % 900 === 0) suelta(rnd(90, W - 90), 60); return; }
  if (A.desc > 0) {
    if (--A.desc) return; A.ola++; A.ini = A.t; M.olT = 110; guardaSF(); if (A.ola >= 10) logro('ola10'); if (A.ola >= 20) logro('ola20'); if (A.ola % 5 === 0) { M.avisa = 150; SND.musica(null); SND.fx('alerta'); return; }
    SND.fx('alerta'); let p = 4 + Math.min(30, Math.round(A.ola * 1.25)); A.por = []; while (p > 0) { let t = eligeE(); if ((PESO[t] || 1) > p) t = 'reloj'; A.por.push(t); p -= PESO[t] || 1; } return;
  }
  if (A.por.length) { if (M.en.length < Math.min(11, 4 + A.ola / 3) && A.t % Math.max(16, 40 - A.ola) === 0) sacaE(A.por.shift()); }
  else if (!M.en.length) { A.desc = 130; suma(300 * A.ola); SND.fx('ok'); M.olT = -90; suelta(rnd(80, 200), 50); suelta(rnd(280, W - 80), 50, A.ola % 3 === 0 ? 'esp' : A.ola % 2 ? 'taco' : 'broco'); }
}
/* qué pasa después de vencer a un jefe fuera de la historia; avisa si ya se encargó */
function finModo() {
  if (J.modo === 'h') return false; if (M.fin < 230) return true; if (J.modo === 'r') { ganaReto(); return true; }
  const f = DF().vi + 2; suma(300 * J.ar.ola); cargaArena(J.ar.k + 1); M.js.forEach(p => { p.vidas = Math.max(p.vidas, Math.min(p.vidas + 1, f)); }); M.flash = 12; SND.musica('n' + M.id); return true;
}
function pintaModo() {
  if (J.modo === 'h' || M.tut || J.est !== 'juego') return; const c = V.w / 2, y = V.oy + 74; if (M.olT > 0) M.olT--; else if (M.olT < 0) M.olT++;
  if (J.modo === 's' && M.olT > 0 && !(M.avisa > 0)) { txt(g, 'OLEADA ' + J.ar.ola, c, y, PAL.lim, { a: 'c', e: 3, g: '#ffffff' }); }
  if (J.modo === 's' && M.olT < 0) txt(g, '¡OLEADA SUPERADA!', c, y, PAL.lima, { a: 'c', e: 2, g: PAL.lim });
  if (J.modo === 's' && !J.ar.ola) txt(g, 'PREPÁRATE', c, y, PAL.lim, { a: 'c', e: 2, g: '#ffffff' });
  if (M.reT > 0 && !(M.avisa > 0 && M.reT < 60)) { const w = 224, x = Math.round(c - w / 2), Y = V.p ? V.oy + 6 : 60; if (M.tip > 0) M.tip = 0; rr(g, x - 2, Y - 2, w + 4, 56, PAL.nar); rr(g, x, Y, w, 52, PAL.tinta); J.reto.l.forEach((l, k) => txt(g, l, c, Y + 6 + k * 15, [PAL.lim, PAL.lima, '#ffffff'][k], { a: 'c' })); }
  if (M.gan) txt(g, '¡LO LOGRASTE!', c, y, PAL.lima, { a: 'c', e: 3, g: PAL.lim });
}
const textoHud = () => J.modo === 's' && J.ar ? 'OLEADA ' + Math.max(1, J.ar.ola) : J.modo === 'r' && J.reto ? progR() : 'RÉCORD ' + Math.max(J.rec, J.pts);

/* ---------- fin de partida ---------- */
function textoFin() {
  const o = t => TACTIL ? 'TOCA PARA ' + t : 'ENTER PARA ' + t; if (J.modo === 's') return ['OLEADA ' + Math.max(1, J.ar.ola), [J.pts + ' PUNTOS', J.nuevo ? '¡NUEVA MARCA PERSONAL!' : 'TU MEJOR OLEADA: ' + SF.o, o('INTENTARLO OTRA VEZ')]];
  if (J.modo === 'r') return J.gana ? ['¡LOGRADO!', ['RACHA DE ' + dias(rachaR()), 'MAÑANA HAY UN RETO DISTINTO', o('CONTINUAR')]] : ['CASI, CASI', [J.reto.l[0] + (J.reto.k === 'jefe' || J.reto.k === 'nivel' ? '' : ': ' + progR()), 'PUEDES INTENTARLO LAS VECES QUE QUIERAS', o('INTENTARLO OTRA VEZ')]];
  return ['SIN VIDAS', ['LLEGASTE AL NIVEL ' + (M.n + 1) + ' CON ' + J.pts + ' PUNTOS', ...(puedeSeguir() ? [] : [`CON ${CONTINUA} MONEDAS PUEDES CONTINUAR, TIENES ${J.mon || 0}`, o('EMPEZAR EN EL NIVEL 1')])]];
}
const sePresume = () => !(window.RED && RED.on) && (J.est === 'cont' ? J.modo !== 'r' || J.gana : J.est === 'final' && J.fin.length === 1);
function botonPresume(x, y, w, h, ox = 0, oy = 0) { if (window.RED && RED.on) return; V.tj = [x + ox, y + oy, w, h]; rr(g, x - 1, y - 1, w + 2, h + 2, PAL.tinta); rr(g, x, y, w, h, '#1f9a3a'); rr(g, x, y, w, 2, '#7CFF3A'); txt(g, TACTIL ? 'PRESUMIR' : 'L: PRESUMIR', x + w / 2, y + (h >> 1) - 3, '#ffffff', { a: 'c' }); }

/* ---------- tarjeta para presumir ---------- */
function dibujaTarjeta() {
  const w = 270, h = 338, c = document.createElement('canvas'), q = c.getContext('2d'), T = PAL.tinta; c.width = w; c.height = h; q.imageSmoothingEnabled = false; const R = J.modo === 'r', S = J.modo === 's', Y = 232;
  const t = R ? 'RETO DEL ' + fechaR(J.reto.n) : S ? 'OLEADA ' + Math.max(1, J.ar.ola) : J.est === 'final' ? "¡LLEGUÉ PA'LLÁ!" : 'LLEGUÉ AL NIVEL ' + (M.n + 1), l = R ? '¡LOGRADO! RACHA DE ' + dias(rachaR()) : J.pts + ' PUNTOS · ' + DF().n;
  rr(q, 0, 0, w, h, '#3a0f6a'); for (let i = 0; i < 18; i += 2) { const a = i / 18 * 6.283 - .2; q.fillStyle = '#5a1a8a'; q.beginPath(); q.moveTo(135, 176); q.lineTo(135 + Math.cos(a) * 400, 176 + Math.sin(a) * 400); q.lineTo(135 + Math.cos(a + .349) * 400, 176 + Math.sin(a + .349) * 400); q.fill(); }
  for (let i = 0; i < 46; i++) rr(q, i * 83 % w, i * 47 % 220, i % 5 ? 1 : 2, i % 5 ? 1 : 2, i % 3 ? '#ffffff' : PAL.cian); for (const [r, k] of [[74, '#FF2BD6'], [70, '#ff8a1f'], [58, '#F6FF3D']]) { q.fillStyle = k; q.beginPath(); q.arc(135, 176, r, 0, 7); q.fill(); }
  for (let x = 0; x < w; x += 64) q.drawImage(SUELO[0], x, Y); const L = LOGO.h; if (L.naturalWidth) q.drawImage(L, Math.round(135 - L.naturalWidth / 2), 7);
  const ids = (J.duo ? J.sel : [J.sel[0]]).map(i => HID[i]); ids.forEach((id, i) => { q.save(); q.translate(ids.length > 1 ? (i ? 184 : 86) : 132, Y + 4); q.scale(ids.length > 1 && i ? -1 : 1, 1); q.drawImage(hero(id, 'idle', 0, ids.length > 1 ? 'fu' : 'f'), -(HB.cx + 5) * 2, -HB.gy * 2, HB.w * 2, HB.h * 2); q.restore(); });
  rr(q, 0, 246, w, 92, T); rr(q, 0, 246, w, 2, PAL.mag); txt(q, t, 135, 255, PAL.lima, { a: 'c', e: 2, g: PAL.lim }); txt(q, l, 135, 278, '#ffffff', { a: 'c' }); txt(q, '¿ME GANAS?', 135, 294, PAL.mag, { a: 'c', e: 2, g: PAL.nar }); txt(q, "OPERACIÓN PA'LLÁ · SOLO MAYORES DE 18", 135, 322, '#d8b0f0', { a: 'c' });
  const o = document.createElement('canvas'), z = o.getContext('2d'); o.width = 1080; o.height = 1352; z.imageSmoothingEnabled = false; z.drawImage(c, 0, 0, 1080, 1352); return o;
}
let cajaT = null;
function cierraTarjeta() { if (!cajaT) return; URL.revokeObjectURL(cajaT.u); cajaT.remove(); cajaT = null; for (const k in NUE) delete NUE[k]; mando(0); }
async function presume() {
  if (cajaT || !sePresume()) return; SND.fx('ok'); const o = dibujaTarjeta(), d = cajaT = document.createElement('div'); d.id = 'tarjeta'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Tu tarjeta para presumir'); d.u = '';
  const im = document.createElement('img'), b = document.createElement('div'), aviso = document.createElement('p'); im.alt = 'Tarjeta con tu personaje y tu resultado'; b.className = 'bot'; const pon = (t, f) => { const q = document.createElement('button'); q.textContent = t; q.onclick = f; b.append(q); return q; }; d.append(im, aviso, b); document.getElementById('marco').append(d);
  let bl = null; try { bl = await new Promise(s => o.toBlob(s, 'image/png')); } catch (e) { } if (cajaT !== d) return; if (!bl) { im.replaceWith(o); o.setAttribute('role', 'img'); aviso.textContent = 'Toma una captura de pantalla para compartirla.'; } else { d.u = im.src = URL.createObjectURL(bl); }
  const nom = 'operacion-palla.png', f = bl && new File([bl], nom, { type: 'image/png' }); let puede = false; try { puede = !!(f && navigator.canShare && navigator.canShare({ files: [f] })); } catch (e) { }
  if (puede) pon('Compartir', async () => { try { await navigator.share({ files: [f], title: "Operación Pa'llá" }); } catch (e) { if (e.name !== 'AbortError') aviso.textContent = 'No se pudo compartir. Usa Guardar.'; } });
  if (bl) pon('Guardar', () => { const a = document.createElement('a'); a.href = d.u; a.download = nom; a.click(); aviso.textContent = 'Si no se guarda, deja presionada la imagen.'; }); pon('Cerrar', cierraTarjeta); b.firstChild.focus();
}
addEventListener('keydown', e => { if (cajaT && e.code === 'Escape') cierraTarjeta(); });
revisaRopa();
