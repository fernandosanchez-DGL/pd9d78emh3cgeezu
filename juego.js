/* Operación Pa'llá · motor, niveles y jefes */
const vis = document.getElementById('juego'), g = vis.getContext('2d'); vis.width = W; vis.height = H; g.imageSmoothingEnabled = false;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], lim = (v, a, b) => Math.max(a, Math.min(b, v)), sgn = v => v < 0 ? -1 : 1;

/* celular: lo que diga el navegador, o pantalla chica con toque; y si alguien toca, también cuenta */
const chica = n => Math.min(screen.width, screen.height) <= n; let TACTIL = matchMedia('(pointer: coarse)').matches || chica(540) && (navigator.maxTouchPoints > 0 || 'ontouchstart' in window);
addEventListener('touchstart', () => { if (!TACTIL && chica(900)) { TACTIL = true; medV = 0; } }, { passive: true, capture: true });
/* ---------- vista: horizontal 480×270 o vertical (celular) ---------- */
const V = { w: W, h: H, x: 0, oy: 0, p: false, z: [] }, marco = document.getElementById('marco');
let medV = 0, cw = 0, ch = 0; addEventListener('resize', () => { medV = 0; });
const VMENU = { titulo: [270, 251], dif: [270, 251], sel: [270, 251], logros: [270, 251], sigue: [270, 251], modo: [270, 251], reto: [270, 251], ropa: [270, 251], carta: [300, 279], cruce: [440, 409] }; // la pantalla de la consola siempre mide lo mismo
function vista() {
  if (medV-- <= 0) { medV = 30; cw = marco.clientWidth; ch = innerHeight; } const p = TACTIL && ch > cw * 1.15; let w = W, h = H; V.oy = 0;
  if (p) {
    const m = VMENU[J.est === 'final' ? J.fin[0].k : J.est];
    if (m) [w, h] = m; else if (J.est === 'final') { w = 340; h = 316; } else if (M && (M.jefe || M.avisa > 0)) { w = 400; h = 372; V.oy = 86; } else { w = 340; h = 316; V.oy = 46; }
  }
  if (p !== V.p || vis.width !== w || vis.height !== h || medV === 30) {
    const nue = p !== V.p || vis.width !== w || vis.height !== h, b = document.body, an = Math.floor(Math.min(cw - (cw < 375 ? 20 : 36), (ch - 280) * 340 / 316));
    if (nue) { V.p = p; V.w = vis.width = w; V.h = vis.height = h; g.imageSmoothingEnabled = false; if (!p) V.x = 0; }
    b.dataset.v = p ? 'p' : TACTIL ? 'h' : 'd'; vis.style.aspectRatio = w + '/' + h; vis.style.width = p ? an + 'px' : ''; vis.style.height = p ? Math.round(an * 316 / 340) + 'px' : ''; marco.style.setProperty('--bx', cw < 375 ? '6px' : '12px');
  }
}
const LOGO = {}; for (const [k, f] of [['h', 'logo-pixel.png'], ['v', 'logo-v-pixel.png']]) { LOGO[k] = new Image(); LOGO[k].src = f; }
const ponLogo = (k, cx, y) => { const i = LOGO[k], w = i.naturalWidth, h = i.naturalHeight; if (!w) return; const x = Math.round(cx - w / 2); if (REDUCE) { g.drawImage(i, x, y); return; }
  const c = i.lz || (i.lz = Object.assign(document.createElement('canvas'), { width: w, height: h })), q = c.getContext('2d'), t = J.t, f = t % 260; y += Math.round(Math.sin(t / 34)); // flota apenas y, cada tanto, le cruza un brillo
  q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, w, h); q.drawImage(i, 0, 0); if (f < 74) { q.globalCompositeOperation = 'source-atop'; const X = f / 74 * (w + h + 40) - 20; for (const [d, a, n] of [[0, .8, 9], [-13, .4, 4], [14, .3, 3]]) { q.globalAlpha = a; q.fillStyle = '#fff6d8'; for (let r = 0; r < h; r += 2) q.fillRect(Math.round(X + d - r), r, n, 2); } } g.drawImage(c, x, y);
  for (const [px, py, d] of [[.01, .12, 0], [.94, .19, 88], [.97, .52, 176]]) { const e = (t + 260 - d) % 260 - 60; if (e >= 0 && e < 26) { const r = e < 13 ? e >> 2 : 26 - e >> 2, X = Math.round(x + w * px), Y = Math.round(y + h * py); rr(g, X - r, Y, r * 2 + 1, 1, '#ffffff'); rr(g, X, Y - r, 1, r * 2 + 1, '#ffffff'); if (r > 1) rr(g, X - 1, Y - 1, 3, 3, '#fff6d8'); } }
};
const placa = (x, y) => { const w = M.L.sub.length * 6 + 10; g.globalAlpha = .8; rr(g, Math.round(x - w / 2), y - 3, w, 14, '#1a0630'); g.globalAlpha = 1; };
function encuadra() { // en vertical se ve un tramo de 340 que sigue al jugador y al jefe
  if (!V.p) return; const a = M.js.filter(q => !q.fuera), p = a[0]; if (!p) return; const x = p.x - M.cam, e = M.jefe; let t = x - V.w * (p.dir > 0 ? .3 : .7);
  if (e && !e.ido) t = e.tr > 0 ? e.x - M.cam - V.w / 2 : lim((x + e.x - M.cam) / 2 - V.w / 2, x - V.w + 34, x - 34); V.x += (lim(t, 0, W - V.w) - V.x) * .09;
}

/* ---------- controles ---------- */
const TEC = {}, NUE = {};
const MAPA = {
  1: { iz: ['ArrowLeft', 'KeyA'], de: ['ArrowRight', 'KeyD'], ar: ['ArrowUp', 'KeyW'], ab: ['ArrowDown', 'KeyS'], fu: ['KeyJ', 'KeyX', 'KeyF'], sa: ['KeyK', 'KeyZ', 'Space', 'KeyG'], es: ['KeyL', 'KeyC', 'KeyH'], gr: ['KeyI', 'KeyV', 'KeyT'] },
  a: { iz: ['KeyA'], de: ['KeyD'], ar: ['KeyW'], ab: ['KeyS'], fu: ['KeyF'], sa: ['KeyG', 'Space'], es: ['KeyH'], gr: ['KeyT'] },
  b: { iz: ['ArrowLeft'], de: ['ArrowRight'], ar: ['ArrowUp'], ab: ['ArrowDown'], fu: ['KeyI', 'Numpad1'], sa: ['KeyO', 'Numpad2'], es: ['KeyP', 'Numpad3'], gr: ['KeyU', 'Numpad4'] }
};
const TOQUE = { iz: 0, de: 0, ar: 0, ab: 0, fu: 0, sa: 0, es: 0, gr: 0 }, ACC = Object.keys(TOQUE);
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.body.dataset.edad) return; SND.abre();
  if (/^Arrow|Space/.test(e.code) && e.target.tagName !== 'BUTTON') e.preventDefault();
  if (e.target.tagName === 'BUTTON' && (e.code === 'Space' || e.code === 'Enter')) return;
  if (!e.repeat) { NUE[e.code] = 1; if (e.code === 'KeyM') botonSon(); if (e.code === 'Escape') pausa(); }
  TEC[e.code] = 1;
});
addEventListener('keyup', e => { TEC[e.code] = 0; });
addEventListener('blur', () => { for (const k in TEC) TEC[k] = 0; for (const k of ACC) TOQUE[k] = 0; if (J.est === 'juego') pausa(true); });
const memo = [{}, {}];
function mando(i) {
  const m = MAPA[J.duo ? 'ab'[i] : 1], o = {}, ant = memo[i], gp = (navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [])[J.duo ? i : 0];
  for (const a of ACC) o[a] = m[a].some(k => TEC[k] || NUE[k]) || (i === 0 && !!TOQUE[a]);
  if (gp) { const b = n => gp.buttons[n] && gp.buttons[n].pressed; o.iz = o.iz || gp.axes[0] < -.4 || b(14); o.de = o.de || gp.axes[0] > .4 || b(15); o.ar = o.ar || gp.axes[1] < -.5 || b(12); o.ab = o.ab || gp.axes[1] > .5 || b(13); o.fu = o.fu || b(2) || b(7); o.sa = o.sa || b(0); o.es = o.es || b(3); o.gr = o.gr || b(1) || b(5); o.st = b(9); }
  o.n = {}; for (const a of [...ACC, 'st']) { o.n[a] = !!o[a] && !ant[a]; ant[a] = o[a]; }
  if (window.BOT && i === 0) window.BOT(o); return o;
}

/* ---------- estado ---------- */
const J = { modo: 'h', opm: 0, est: 'titulo', t: 0, duo: false, sel: [0, 1], listo: [0, 0], niv: 0, pts: 0, rec: 0, op: 0, k: {} };
try { J.rec = +localStorage.getItem('palla-record') || 0; } catch (e) { }
let M = null; // mundo actual
/* dificultad: vi vidas, co corazones extra, en resistencia de enemigos, je del jefe, ba velocidad de balas, mo de enemigos, inv cuadros a salvo tras un golpe, ca premios, pts puntos */
const DIFS = [
  { n: 'TRANQUI', d: ['MÁS VIDAS Y CORAZONES', 'ENEMIGOS MÁS DÉBILES', 'BALAS MÁS LENTAS'], vi: 5, co: 2, en: .6, je: .7, ba: .78, mo: .85, inv: 120, ca: .18, pts: .5, c: '#7CFF3A', b: 'reloj' },
  { n: 'NORMAL', d: ['RETO EQUILIBRADO', 'IDEAL PARA TU', 'PRIMERA PARTIDA'], vi: 3, co: 0, en: 1, je: 1, ba: 1, mo: 1, inv: 80, ca: .09, pts: 1, c: '#F6FF3D', b: 'aviso' },
  { n: 'PICANTE', d: ['MENOS VIDAS', 'ENEMIGOS MÁS FUERTES', 'BALAS MÁS RÁPIDAS'], vi: 2, co: 0, en: 1.1, je: 1.15, ba: 1.12, mo: 1.06, inv: 72, ca: .09, pts: 2, c: '#FF2BD6', b: 'archivero' }
];
J.dif = 1; try { const d = localStorage.getItem('palla-dif'); if (DIFS[d]) J.dif = +d; } catch (e) { }
const DF = () => DIFS[J.dif];
const ARMAS = { rafaga: { n: 'ELOTERA', a: 140 }, chile: { n: 'LANZACHILE', a: 110 }, rockola: { n: 'ROCKOLA', a: 32 }, cohete: { n: 'COHETÓN', a: 22 } };

/* ---------- niveles ---------- */
const NIV = [
  {
    n: 'BARRIO NEÓN', sub: 'LA MALA VIBRA SALIÓ DE NOCHE', d: ['LA MALA VIBRA ENCERRÓ LA COMIDA', 'Y CERRÓ EL PORTAL.', '¡HAY QUE RECUPERARLO TODO!'], lar: 3300, suelo: [[0, 760], [830, 1500], [1580, 2060], [2130, 3300]],
    pl: [[250, 176, 80], [430, 176, 70], [520, 128, 90], [745, 180, 100], [980, 176, 110], [1130, 128, 90], [1480, 182, 110], [1720, 176, 80], [1830, 130, 100], [2040, 180, 100], [2320, 176, 120], [2480, 128, 90], [2760, 176, 90]],
    ob: [[285, 176, 'taco'], [560, 128, 'rafaga'], [700, 226, 'caja'], [1165, 128, 'esp'], [1040, 226, 'caja'], [1400, 226, 'caja'], [1875, 130, 'cohete'], [1990, 226, 'taco'], [2520, 128, 'chile'], [2380, 226, 'caja'], [2850, 226, 'taco'], [2790, 176, 'rockola']],
    en: 'reloj 420;reloj 520;nube 600;reloj 700;impresora 560 128;reloj 900;aviso 960;impresora 1020 176;nube 1080;nube 1160;reloj 1200;bocina 1300;aviso 1640;bocina 1680;reloj 1720;impresora 1760 176;nube 1800;nube 1900;bocina 1960;aviso 2200;aviso 2260;reloj 2300;semaforo 2420;nube 2460;impresora 2500 128;bocina 2560;reloj 2640;aviso 2700;nube 2760;bocina 2800',
    zo: [[1010, [['reloj', 'reloj', 'nube'], ['aviso', 'bocina', 'nube', 'reloj']]], [2150, [['aviso', 'aviso', 'bocina'], ['archivero', 'nube']]]], jefe: 'despertador'
  },
  {
    n: 'CARNAVAL', sub: 'PACIFIC COAST · UNA FERIA SIN FIESTA', d: ['EL PORTAL NOS DEJÓ EN LA COSTA.', 'HAY FERIA, PERO NADIE SE DIVIERTE.', 'CUIDADO CON EL CARRUSEL: MUERDE.'], lar: 3400, suelo: [[0, 640], [715, 1240], [1315, 1980], [2065, 2520], [2595, 3400]],
    pl: [[210, 176, 90], [340, 130, 90], [600, 180, 140], [800, 174, 90], [920, 128, 100], [1060, 174, 80], [1210, 182, 140], [1430, 174, 90], [1560, 126, 110], [1720, 174, 90], [1950, 180, 140], [2160, 130, 110], [2320, 174, 90], [2490, 182, 140], [2680, 174, 90], [2800, 128, 100]],
    ob: [[380, 130, 'rockola'], [520, 226, 'caja'], [965, 128, 'taco'], [860, 226, 'caja'], [1180, 226, 'caja'], [1610, 126, 'chile'], [1500, 226, 'caja'], [1765, 174, 'esp'], [2210, 130, 'rafaga'], [2130, 226, 'taco'], [2440, 226, 'caja'], [2845, 128, 'cohete'], [2700, 226, 'caja'], [2950, 226, 'taco']],
    en: 'reloj 400;impresora 390 130;aviso 520;reloj 580;bocina 760;nube 820;aviso 900;impresora 970 128;reloj 1060;semaforo 1160;nube 1340;aviso 1420;bocina 1480;reloj 1560;impresora 1610 126;nube 1700;archivero 1860;bocina 2100;aviso 2160;aviso 2210;impresora 2210 130;nube 2300;reloj 2360;semaforo 2450;bocina 2640;nube 2700;aviso 2760;impresora 2840 128;reloj 2860;bocina 2900',
    zo: [[735, [['reloj', 'reloj', 'aviso'], ['bocina', 'nube', 'reloj']]], [1400, [['aviso', 'nube', 'bocina'], ['archivero', 'reloj']]], [2600, [['bocina', 'aviso', 'nube'], ['impresora', 'aviso', 'reloj', 'nube']]]], jefe: 'carrusel'
  },
  {
    n: 'FÁBRICA DE GOMITAS', sub: 'AQUÍ NADIE SALE TEMPRANO', d: ['LA MALA VIBRA TOMÓ LA FÁBRICA', 'Y NO DEJA DESCANSAR A NADIE.', 'HAY QUE APAGAR LA ENVASADORA.'], lar: 3500, suelo: [[0, 560], [640, 1180], [1270, 1900], [1990, 2300], [2390, 3500]],
    pl: [[200, 172, 90], [340, 126, 100], [540, 180, 130], [760, 172, 80], [880, 126, 100], [1030, 172, 80], [1160, 184, 130], [1420, 172, 100], [1560, 126, 90], [1700, 172, 90], [1880, 180, 130], [2080, 132, 110], [2280, 182, 130], [2520, 172, 100], [2660, 126, 120], [2830, 172, 90]],
    ob: [[380, 126, 'chile'], [480, 226, 'caja'], [900, 126, 'taco'], [700, 226, 'caja'], [1590, 126, 'rafaga'], [1330, 226, 'caja'], [1740, 172, 'esp'], [2120, 132, 'rockola'], [2240, 226, 'taco'], [2700, 126, 'cohete'], [2440, 226, 'caja'], [3020, 226, 'taco'], [2960, 226, 'esp']],
    en: 'bocina 380;impresora 400 126;reloj 440;aviso 700;semaforo 800;impresora 930 126;nube 960;nube 1020;bocina 1100;aviso 1300;aviso 1380;impresora 1460 172;bocina 1520;nube 1580;impresora 1600 126;archivero 1720;nube 1960;nube 2040;semaforo 2210;bocina 2240;aviso 2420;aviso 2470;impresora 2560 172;bocina 2620;nube 2680;impresora 2720 126;semaforo 2900;nube 2920;bocina 2960;reloj 3000',
    zo: [[720, [['bocina', 'reloj', 'aviso'], ['impresora', 'nube', 'nube', 'reloj']]], [1390, [['aviso', 'aviso', 'nube', 'bocina'], ['archivero', 'impresora']]], [2410, [['bocina', 'bocina', 'nube'], ['archivero', 'aviso', 'aviso', 'nube']]]], jefe: 'maquina'
  },
  {
    n: 'PARADISE', sub: '¿YA LLEGAMOS? CASI.', d: ['HUELE A PLAYA. VAMOS BIEN.', 'PERO EL LUNES SE TRAGÓ EL PORTAL.', '¡VAMOS A ADELANTAR EL VIERNES!'], lar: 3700, suelo: [[0, 480], [580, 900], [1010, 1560], [1680, 1960], [2090, 2700], [2820, 3700]],
    pl: [[180, 172, 80], [310, 126, 90], [470, 184, 120], [660, 172, 80], [760, 126, 80], [890, 182, 130], [1140, 172, 90], [1280, 126, 110], [1420, 172, 90], [1550, 180, 140], [1760, 140, 100], [1950, 184, 150], [2020, 130, 80], [2200, 172, 100], [2350, 126, 110], [2500, 172, 90], [2690, 182, 140], [2960, 172, 100], [3080, 126, 90]],
    ob: [[340, 126, 'rockola'], [420, 226, 'caja'], [790, 126, 'taco'], [840, 226, 'caja'], [1320, 126, 'rafaga'], [1100, 226, 'caja'], [1500, 226, 'esp'], [1800, 140, 'cohete'], [2050, 130, 'taco'], [2390, 126, 'chile'], [2160, 226, 'caja'], [2640, 226, 'caja'], [3110, 126, 'cohete'], [3200, 226, 'taco'], [3240, 226, 'esp']],
    en: 'mosco 360;mosco 420;bocina 440;impresora 690 172;mosco 700;aviso 760;semaforo 860;mosco 980;bocina 1080;aviso 1160;impresora 1310 126;mosco 1340;archivero 1440;mosco 1640;mosco 1720;bocina 1800;semaforo 1900;mosco 2000;aviso 2140;bocina 2240;impresora 2390 126;mosco 2420;mosco 2480;archivero 2600;mosco 2760;bocina 2880;aviso 2940;aviso 3000;impresora 3000 172;semaforo 3120;mosco 3150;mosco 3200',
    zo: [[1040, [['mosco', 'mosco', 'bocina'], ['aviso', 'aviso', 'bocina', 'mosco']]], [2110, [['bocina', 'mosco', 'impresora', 'aviso'], ['archivero', 'mosco', 'mosco']]], [2850, [['archivero', 'bocina'], ['archivero', 'aviso', 'aviso', 'mosco', 'mosco']]]], jefe: 'lunes'
  }
];

arreglaNiveles(NIV); ponJaulas(NIV); agregaNiveles(NIV); agregaRutas(NIV); agregaCielos(NIV); agregaMetro(NIV); JAULAS = NIV.reduce((s, L) => s + L.ob.filter(o => o[2] === 'jaula').length, 0);
function nuevoJ(id, i) { const H = Object.assign({}, HEROES[id]); H.hp += DF().co; return { id, i, H, x: 60 - i * 26, y: GY, vx: 0, vy: 0, dir: 1, suelo: true, hp: H.hp, vidas: DF().vi, inv: 90, cd: 0, arma: null, mun: 0, esp: nHojas() >= 12 ? 3 : 2, gra: GRA0, cdg: 0, lan: 0, aim: 'f', cr: false, fr: 0, rec: 0, segx: 60, baja: 0, fuera: 0, act: 0, combo: 0 }; }
function cargaNivel(n, ck) {
  const L = NIV[n], js = M && M.js ? M.js : null; J.niv = n;
  M = { L, n, id: L.id, t: 0, cam: 0, fondo: FONDOS[L.id](), js: [], en: [], bl: [], be: [], ob: [], fx: [], tx: [], sac: 0, pausaT: 0, zona: null, zi: 0, jefe: null, fin: 0, avisa: 0, flash: 0, sigue: 0 };
  const ids = J.duo ? J.sel : [J.sel[0]];
  M.js = ids.map((s, i) => { const p = nuevoJ(HID[s], i), a = js && js[i]; if (a) { p.vidas = Math.max(1, a.vidas); p.arma = a.arma; p.mun = a.mun; p.esp = Math.max(2, a.esp); } return p; });
  M.cola = L.en.split(';').map(s => { const [t, x, y] = s.split(' '); return { t, x: +x, y: +(y || GY) }; }).sort((a, b) => a.x - b.x);
  M.cola = gente(M.cola, n); const suelto = t => t !== 'impresora' && t !== 'semaforo' && t !== 'archivero' && t !== 'checador';
  if (J.dif === 0) M.cola = M.cola.filter((q, i) => i % 4 !== 3 || !suelto(q.t));
  if (J.dif === 2) M.cola = M.cola.flatMap((q, i) => i % 5 === 1 && suelto(q.t) ? [q, { ...q, x: q.x + 30 }] : [q]);
  M.zo = L.zo.map(([x, o]) => [x, o.map((w, i) => J.dif === 0 && w.length > 2 ? w.slice(0, -1) : J.dif === 2 && i === o.length - 1 ? [...w, w.find(suelto) || 'reloj'] : w)]);
  if (J.duo) masGente();
  L.ob.forEach(([x, y, k, c]) => M.ob.push({ k, c, x, y, hp: 3, fijo: 1, t: rnd(99) }));
  if (ck) { M.cam = ck.x; M.zi = ck.zi; M.ck = ck; M.cola = M.cola.filter(q => q.x > ck.x + W - 60); M.ob = M.ob.filter(o => o.x > ck.x); let x = ck.x + 70; while (!L.vuela && (!haySuelo(x - 14) || !haySuelo(x + 14))) x += 8; M.js.forEach((p, i) => { p.x = p.segx = x - i * 12; suelta(x + (L.moto ? 230 : 60) + i * 26, 120, i ? 'cohete' : 'rafaga'); }); }
  if (L.vuela) M.js.forEach((p, i) => { p.x = M.cam + 110 - i * 30; p.y = 120 + i * 50; }); ponHojas(n, ck); iniSorpresas(L); iniVeh(L, ck); ponMonedas(ck);
}

/* ---------- mundo ---------- */
function piso(x, y0, y1, vy, baja) { // devuelve la altura donde se apoya, o null
  if (vy < 0) return null; let r = null; const v = M.via; if (v && x > v.x - 2 && x < v.x + v.w + 2 && y0 <= v.y + 8 && y1 >= v.y - .5) return v.y;
  if (!baja) for (const [px, py, w] of M.L.pl) if (x > px - 5 && x < px + w + 5 && y0 <= py + .5 && y1 >= py && (r === null || py < r)) r = py;
  if (r === null && y0 <= GY + 4 && y1 >= GY && M.L.suelo.some(([a, b]) => x > a - 3 && x < b + 3)) r = GY; return r;
}
const lejos = x => { for (let i = 0; i < 6 && ![14, 28, 42, 56, 70].every(d => haySuelo(x + d)) && haySuelo(x - 24) && x > M.cam + 34; i++) x -= 14; return x; }; // reaparece con espacio antes del hueco
const haySuelo = x => M.L.suelo.some(([a, b]) => x > a && x < b);
const chispa = (x, y, c, n = 6, v = 2.5, g0 = .12) => { for (let i = 0; i < n && M.fx.length < 420; i++) { const a = rnd(6.28), s = rnd(.3, v); M.fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, t: rnd(14, 34), c: Array.isArray(c) ? pick(c) : c, s: rnd() > .6 ? 3 : 2, g: g0 }); } };
const polvo = (x, y, n) => { for (let i = 0; i < n; i++) { const s = n === 1 ? 0 : i % 2 ? 1 : -1; M.fx.push({ x: x + s * 5, y: y - 2, vx: s * rnd(.5, 1.5), vy: -rnd(.1, .5), t: 14, T: 16, bola: rnd(2, 3.6), c: '#e8d4f8', g: 0 }); } };
const onda = (x, y, r, c, t = 18) => M.fx.push({ x, y, r, c, t, T: t, on: 1 });
const letra = (x, y, s, c = '#ffffff') => M.tx.push({ x, y, s, c, t: 50 });
function explota(x, y, r = 26, c = [PAL.nar, PAL.lim, PAL.mag]) { SND.fx(r > 20 ? 'boom' : 'pop'); M.sac = Math.max(M.sac, r > 20 ? 6 : 2); for (let i = 0; i < r / 3; i++) M.fx.push({ x: x + rnd(-r, r) * .5, y: y + rnd(-r, r) * .5, vx: 0, vy: -.25, t: rnd(12, 26), T: 26, c: pick(c), bola: rnd(r * .25, r * .6), g: 0 }); chispa(x, y, c, r / 1.6, 4); onda(x, y, r * 1.4, '#ffffff', 10); }
function suma(n, x, y) { if (M && M.tut) return; n = Math.round(n * DF().pts); J.pts += n; if (x !== undefined) letra(x, y, n, PAL.lim); }

function hiere(e, d, dx = 0) {
  if (e.hp <= 0 || e.inm) return; e.hp -= d; e.fl = 3; SND.fx('golpe');
  if (e.hp <= 0) { if (e.jefe) return e.bk ? finJefe(e) : iniFuria(e); mata(e); }
}
function mata(e) {
  const D = ENE[e.t], c = D.c; e.muerto = 1; sueltaMoneda(e.x, e.y - e.h / 2); J.racha = (J.racha || 0) + 1; if (J.racha >= 30) logro('racha'); J.k[e.t] = (J.k[e.t] || 0) + 1; suma(D.p, e.x, e.y - e.h - 6); explota(e.x, e.y - e.h / 2, D.g || 16, c); if (e.t === 'archivero' || e.t === 'semaforo') { for (let i = 0; i < 3; i++) M.fx.push({ x: e.x, y: e.y - 20, vx: rnd(-2, 2), vy: rnd(-5, -2), t: 60, c: pick(c), s: 5, g: .2 }); if (rnd() < .6) suelta(e.x, e.y - 20); }
  else if (e.t === 'mareo') for (const s of [-1, 1]) { const q = nace('mareito', e.x + s * 8, e.y - 6); q.vy = -4; q.dir = s; }
  else if (rnd() < DF().ca) suelta(e.x, e.y - 10);
}
const suelta = (x, y, k) => M.ob.push({ k: k || azarPremio(), x, y, vy: -3, t: 0 });
function lastima(p, d = 1, dx = 0) {
  if (enZona(p)) return; if (p.rob > 0) return golpeRob(p, d, dx);
  if (p.inv > 0 || p.esc > 0 || p.fuera || M.fin || p.act > 0 || p.auto > 0) return; p.hp -= d; J.racha = 0; if (M.jefe && M.jefe.act) M.golpeJefe = 1; p.inv = DF().inv; p.dol = 18; p.vy = -3; p.vx = dx * 2; M.sac = 4; SND.fx('dolor_' + p.id); chispa(p.x, p.y - 22, ['#ff2b6a', '#ffffff'], 10);
  if (p.hp <= 0) { M.limpio = false; p.vidas--; p.fuera = 90; explota(p.x, p.y - 18, 18, ['#ffffff', PAL.cian, PAL.mag]); SND.fx('muerte'); }
}
function dispara(p) {
  const a = ANG[p.aim], c = Math.cos(a) * (p.dir), s = Math.sin(a), y0 = p.y - (p.cr ? 15 : 21), x = p.x + p.dir * (2 + (p.aim === 'u' ? 8 : p.aim === 'fu' ? 4 : 0)) + c * 16, y = y0 + s * 16;
  const b = (o) => M.bl.push(Object.assign({ x, y, vx: c * 7, vy: s * 7, d: 1, r: 4, t: 70, p }, o)); let k = p.arma;
  M.fx.push({ x: x + c * 4, y: y + s * 4, vx: 0, vy: 0, t: 4, T: 4, bola: 6, c: '#ffffff', g: 0 });
  if (k) {
    if (--p.mun <= 0) p.arma = null; SND.fx(k);
    if (k === 'rafaga') { const e = rnd(-.07, .07), A = Math.atan2(s, c) + e; b({ k, vx: Math.cos(A) * 9, vy: Math.sin(A) * 9, d: 1.2 }); p.cd = 4; }
    if (k === 'chile') { const A = Math.atan2(s, c) + rnd(-.2, .2), v = rnd(4, 5.4); b({ k, vx: Math.cos(A) * v, vy: Math.sin(A) * v - .2, d: .55, r: 8, t: 24, per: 1 }); p.cd = 3; }
    if (k === 'rockola') { b({ k, vx: c * 5, vy: s * 5, d: 3, r: 13, t: 60, per: 1 }); p.cd = 18; }
    if (k === 'cohete') { b({ k, vx: c * 3, vy: s * 3, ax: c * .3, ay: s * .3, d: 4, r: 6, t: 80, exp: 34 }); p.cd = 24; } return;
  }
  if (p.id === 'dana') { SND.fx('goma'); const A = Math.atan2(s, c) + rnd(-.04, .04); b({ k: 'goma', d: 1.2, vx: Math.cos(A) * 7.5, vy: Math.sin(A) * 7.5, col: pick([PAL.lima, PAL.mag, PAL.nar, PAL.lim]) }); p.cd = 8; }
  if (p.id === 'pug') { SND.fx('pelota'); b({ k: 'pelota', vx: c * 6.4 + (s ? 0 : 0), vy: s * 6.4 - (p.aim === 'f' ? 1.2 : 0), g: .16, d: 2.6, r: 5, rb: 3 }); p.cd = 14; }
  if (p.id === 'gomini') { SND.fx('estrella');[-.2, 0, .2].forEach(q => { const A = Math.atan2(s, c) + q; b({ k: 'estrella', vx: Math.cos(A) * 5.8, vy: Math.sin(A) * 5.8, d: 1.2, r: 5, t: 46 }); }); p.cd = 17; }
  if (p.id === 'copi') { SND.fx('luna'); b({ k: 'luna', vx: c * 5, vy: s * 5, d: 1.9, r: 5, guia: 1, t: 90 }); p.cd = 13; }
}
function especial(p) {
  if (p.esp <= 0 || p.act > 0 || p.auto > 0) return; p.esp--; SND.fx('esp'); M.flash = 5; p.inv = Math.max(p.inv, 70); presenta(p); lanzaEsp(p);
}
const objetivos = () => M.jefe && M.jefe.act ? M.en.concat(M.jefe) : M.en, enPant = e => e.x > M.cam - 20 && e.x < M.cam + W + 20;
const caja = e => e.jefe ? e.caja() : [e.x - e.w / 2, e.y - e.h, e.w, e.h], toca = (b, [x, y, w, h], r = b.r) => b.x + r > x && b.x - r < x + w && b.y + r > y && b.y - r < y + h;

function actJ(p) {
  const c = p.c = mando(p.i);
  if (p.fuera) {
    if (p.vidas <= 0) return; if (--p.fuera === 0) { const o = M.js.find(q => q !== p && !q.fuera); p.x = lim(o ? o.x : p.segx, M.cam + 24, M.cam + W - 40); let x = p.x; if (!haySuelo(x)) x = p.segx; p.x = lejos(x); p.y = M.L.vuela ? 130 : 20; if (M.L.moto) p.x = sueloR(M.cam + 90); if (M.L.gra0) ponG0(p, lim(p.x, M.cam + 60, M.cam + W - 60), 140); if (M.via && M.via.on) { p.x = M.via.x + M.via.w / 2; p.mon = 1; p.y = M.via.y - 90; } p.vy = 0; p.hp = p.H.hp; p.inv = 150; p.esp = Math.max(p.esp, 2); p.gra = Math.max(p.gra, 3); }
    return;
  }
  if (p.rob > 0) return actRob(p, c); if (M.L.vuela) return actVuela(p, c); if (M.L.moto) return actMoto(p, c); if (M.L.gra0) return actG0(p, c); if (p.gi) return actGig(p, c);
  p.inv--; p.cd--; p.dol--; p.cdg--; p.lan--; p.apl--; p.est--; ayudas(p); const dx = (c.de ? 1 : 0) - (c.iz ? 1 : 0); p.cr = p.suelo && c.ab && !p.act;
  if (p.auto > 0) actAuto(p, c);
  else if (p.act > 0) { p.act--; p.vx = 0; p.cr = false; p.aim = 'f'; const x0 = p.x + p.dir * 14, y = p.y - 32; if (p.act === 64) { SND.fx('rayo'); M.flash = 4; } M.sac = p.act > 64 ? 1 : 3; if (p.act <= 64 && p.act % 5 === 0) objetivos().forEach(e => { const [a, b, w, h] = caja(e); if (enPant(e) && (p.dir > 0 ? a + w > x0 : a < x0) && b < y + 13 && b + h > y - 13) { hiere(e, 1.7); chispa(lim(p.x + p.dir * W, a, a + w), lim(y, b, b + h), ['#ffffff', '#5fe2ff', '#c77aff'], 5, 3.5); } }); M.be = M.be.filter(b => !(Math.abs(b.y - y) < 14 && (b.x - x0) * p.dir > 0)); }
  else { p.vx += (dx * p.H.vel * (p.cr ? 0 : p.tur > 0 ? 1.3 : 1) - p.vx) * (p.suelo ? .4 : .22); if (dx) p.dir = dx; p.aim = c.ar ? (dx && !p.cr ? 'fu' : 'u') : c.ab && !p.suelo ? (dx ? 'fd' : 'd') : 'f'; }
  if (c.n.sa) p.buf = 7; p.buf--; p.coy = p.suelo ? 6 : p.coy - 1;
  if (p.buf > 0 && p.coy > 0) { p.buf = p.coy = 0; if (c.ab && p.y < GY - 2 && !p.mon) { p.baja = 12; p.suelo = false; p.y += 2; } else { p.vy = -p.H.sal; p.suelo = false; SND.fx('salto_' + p.id); p.est = 7; polvo(p.x, p.y, 3); } }
  if (!c.sa && p.vy < -2.4 && !p.act && !p.auto && !(p.reb-- > 0)) p.vy *= .82;
  if (c.fu && p.cd <= 0 && !p.act && !p.auto) { dispara(p); p.rec = 4; } if (c.n.gr) lanzaBroco(p); if (c.n.es) especial(p); p.rec--; p.baja--;
  p.x = lim(p.x + p.vx, M.cam + 12, M.cam + W - 14); if (p.mon && M.via.on) p.x = lim(p.x, M.via.x + 9, M.via.x + M.via.w - 9); else if (M.via && !M.via.on && !M.via.fin) p.x = Math.min(p.x, M.via.x + M.via.w - 9); if (!p.act) p.vy = Math.min(7, p.vy + .32); else p.vy = 0;
  const y1 = p.y + p.vy; if (toldo(p, y1)) { p.suelo = false; } else { let f = piso(p.x, p.y, y1, p.vy, p.baja > 0); if (f === null && p.auto > 0 && y1 >= GY && !(M.via && M.via.on)) f = GY; if (f !== null) { if (!p.suelo && p.vy > 3) { p.apl = 7; polvo(p.x, f, p.vy > 5.5 ? 6 : 4); } p.y = f; p.vy = 0; p.suelo = true; if (haySuelo(p.x - 14) && haySuelo(p.x + 14) && f === GY) p.segx = p.x; } else { p.y = y1; p.suelo = false; } }
  { const a = p.fr; p.fr += Math.abs(p.vx) * .235; if (p.suelo && !p.auto && Math.abs(p.vx) > 1.4 && (a / 4 | 0) !== (p.fr / 4 | 0)) polvo(p.x - p.dir * 8, p.y, 1); } if (p.y > H + 40) { p.y = GY - 64; p.x = lejos(Math.max(p.segx, M.cam + 20)); p.vx = p.vy = 0; p.inv = Math.min(p.inv, 0); lastima(p, 1); }
  recoge(p);
}
function recoge(p) {
  const R = p.rob > 0, an = R ? 36 : p.gi ? 14 + 7 * p.gi : M.L.moto || M.L.gra0 ? 26 : M.L.vuela ? 22 : 17, al = R ? 130 : p.gi ? 48 * p.gi : M.L.vuela || M.L.gra0 ? 54 : 46;
  for (const o of M.ob) if (!FIJA[o.k] && !o.ido && Math.abs(o.x - p.x) < an && o.y - 12 > p.y - al && o.y - 14 < p.y + (M.L.gra0 ? 14 : 0)) {
    o.ido = 1; if (R && (o.k === 'taco' || o.k === 'hamb')) p.rob = Math.min(ROBMAX, p.rob + (o.k === 'taco' ? 5 : ROBMAX)); if (o.k === 'taco') { p.hp = Math.min(p.H.hp, p.hp + 2); SND.fx('vida'); letra(o.x, o.y - 24, '+2 ♥', '#ff7ad8'); suma(100); } else if (o.k === 'esp') { p.esp = Math.min(5, p.esp + 1); SND.fx('vida'); letra(o.x, o.y - 24, 'ESPECIAL +1', PAL.lima); } else if (o.k === 'dorada') tomaHoja(o); else if (o.k === 'estrella') { suma(500, o.x, o.y - 24); SND.fx('toma'); }
    else if (o.k === 'broco') { p.gra = Math.min(GRAMAX, p.gra + 3); SND.fx('toma'); letra(o.x, o.y - 24, '+3 BRÓCOLIS', PAL.lima); suma(100); }
    else if (AYUDA[o.k]) { const [t, c, f] = AYUDA[o.k]; f(p); SND.fx('vida'); letra(o.x, o.y - 24, t, c); suma(100); }
    else { p.mun = (p.arma === o.k ? p.mun : 0) + ARMAS[o.k].a; p.arma = o.k; SND.fx('toma'); letra(o.x, o.y - 24, ARMAS[o.k].n, PAL.cian); suma(100); } chispa(o.x, o.y - 12, [PAL.lima, '#ffffff'], 10);
  }
}

/* ---------- enemigos ---------- */
const ENE = {
  reloj: { hp: 2, w: 26, h: 28, p: 100, c: ['#ff5fb8', '#d08a4a', '#fff4dc'] }, aviso: { hp: 1, w: 18, h: 34, p: 150, c: ['#e8261f', PAL.nar, PAL.lim] }, impresora: { hp: 3, w: 26, h: 36, p: 200, c: ['#6a35d8', '#ffd24a'] }, nube: { hp: 2, w: 28, h: 26, p: 150, c: ['#ffc23a', '#d8261f', '#ff4fa0'], v: 1 },
  bocina: { hp: 4, w: 22, h: 42, p: 200, c: ['#1fb6c9', '#ffffff', PAL.lim] }, archivero: { hp: 26, w: 54, h: 54, p: 1000, c: ['#d99040', '#6adf3a', '#ffc23a', '#6a3220'], g: 34 }, semaforo: { hp: 18, w: 36, h: 64, p: 500, c: ['#d81e7a', PAL.cian, PAL.lim], g: 34 }, mosco: { hp: 3, w: 28, h: 26, p: 200, c: ['#9a5e38', '#fff4dc', '#4ab85a'], v: 1 }, ...ENE2
};
function nace(t, x, y = GY) { const D = ENE[t]; let te = 0; if (M.L.gra0) { if (D.s) { te = y === 1 || y === GY && M.zona && (M.nT = (M.nT || 0) + 1) % 2 ? 1 : 0; y = te ? TY + D.h : GY; if (M.zona && t === 'aspira' && tapado(x, te)) x = M.cam - 24 - rnd(30); if (t === 'alarma' && M.zona) { x = M.cam + (te ? 330 : 420); while (chocaB(x, te ? TY + 10 : GY - 10, 20)) x -= 10; } } else if (y === GY) y = rnd(100, 200); } const e = { t, x, te, y: M.L.gra0 ? y : M.L.vuela || corre() && D.v ? (y === GY ? rnd(80, M.L.moto ? 180 : 215) : y) : D.v ? rnd(80, 130) : y, w: D.w, h: D.h, hp: D.hp * (J.duo ? 1.3 : 1) * DF().en * duroE(), dir: -1, vx: 0, vy: 0, t0: rnd(200) | 0, a: 0, f: 0 }; M.en.push(e); return e; }
const tiro = (x, y, vx, vy, k, o) => { const v = k === 'onda' || (o && o.g) ? 1 : DF().ba * veloB(); if (M.be.length < 70) M.be.push(Object.assign({ x, y, vx: vx * v, vy: vy * v, k, r: 3, t: 240, g: 0 }, o)); };
const cerca = x => M.js.filter(p => !p.fuera).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0] || M.js[0];
const apunta = (x, y, v, k, o) => { const p = cerca(x), a = Math.atan2(p.y - 16 - y, p.x - x); tiro(x, y, Math.cos(a) * v, Math.sin(a) * v, k, o); };
function actE(e) {
  if (M.L.gra0) return actGra0E(e); if (e.t === 'mochila' || e.t === 'torni' || e.t === 'cubeta') return actMetE(e); if (M.L.vuela || corre() && ENE[e.t].v) return actVol(e); if (e.t === 'patin' || e.t === 'camion') return actMotE(e); if (e.t === 'van' || e.t === 'heli') return actGigE(e);
  if (e.tonto) { e.fl--; e.t0++; e.f = (e.t0 / 8 | 0) % 4; return; }
  const D = ENE[e.t], p = cerca(e.x), dx = p.x - e.x; e.t0++; e.a--; e.fl--; const dif = apuro() * DF().mo, ver = enPant(e) && e.x < M.cam + W - 6 && (!V.p || (e.x > M.cam + V.x - 8 && e.x < M.cam + V.x + V.w + 8));
  if (D.v) { // voladores
    e.dir = sgn(dx); e.vx += (sgn(dx) * (Math.abs(dx) > 70 ? 1.1 : -.3) * dif - e.vx) * .03; if (M.zona || M.jefe) { if (e.x > M.cam + W - 20) e.vx -= .16; if (e.x < M.cam + 20) e.vx += .16; } e.x += e.vx; e.y += (lim(p.y - 78, 70, 150) + Math.sin(e.t0 / 22) * 18 - e.y) * .03; e.f = e.t0 / 5 | 0;
    if (ver && e.t0 % (e.t === 'nube' ? 110 : 125) === 0) { SND.fx('disparo'); e.t === 'nube' ? tiro(e.x, e.y, e.vx * .5, 1, 'pepe', { g: .09, r: 4 }) : apunta(e.x, e.y - 14, 2, 'gajo', { r: 4 }); }
  } else {
    const quieto = e.t === 'semaforo' || e.t === 'impresora';
    if (!quieto) {
      let v = ENE2[e.t] ? pasoNuevo(e, dx, ver, dif) : { reloj: 1.05, aviso: 2.2, bocina: .75, archivero: .9 }[e.t] * dif; if (e.t === 'maleta' && (e.x < M.cam + 24 || e.x > M.cam + W - 24)) v = .8;
      if (e.t === 'bocina') { if (Math.abs(dx) < 130 && ver && e.x > M.cam + 14) v = 0; if (e.t0 % 95 === 60) e.a = 22; if (e.a === 8 && ver) { SND.fx('disparo'); apunta(e.x + e.dir * 18, e.y - 26, 2.3, 'burb'); } if (e.a > 0) v = 0; }
      if (e.t === 'archivero') { const c = e.t0 % 230; v = c < 110 ? .7 : c < 150 ? 0 : 3.1; if (c === 150) { e.car = sgn(dx); SND.fx('sello'); } if (c >= 150) e.dir = e.car; if (c === 60 && e.suelo) e.vy = -6; }
      if (!(e.t === 'archivero' && e.t0 % 230 >= 150)) { if (e.t0 % 12 === 0 || e.t === 'aviso' && Math.abs(dx) > 40) e.dir = sgn(dx); }
      e.vx += (e.dir * v - e.vx) * .2; if (e.t === 'maleta' && !e.suelo) e.vx = e.sx || 0; const nx = e.x + e.vx;
      if (e.suelo && e.y >= GY - 1 && !haySuelo(nx + e.dir * 12)) { if (Math.abs(dx) > 60 && e.t !== 'archivero') { e.vy = -6.4; e.vx = e.dir * 2.6; e.brinca = 40; } else e.vx = 0; }
      if (e.brinca-- > 0 && !e.suelo) e.vx = e.dir * 2.6; e.x += e.vx; if (e.t === 'reloj' && e.suelo && e.t0 % 80 === 0) e.vy = -4.2;
      if (M.zona) e.x = lim(e.x, M.cam - 60, M.cam + W + 60);
    } else e.dir = sgn(dx);
    e.vy = Math.min(7, e.vy + .3); const y1 = e.y + e.vy, f = piso(e.x, e.y, y1, e.vy, e.y < GY - 1 && !quieto && p.y > e.y + 20 && e.t0 % 50 === 0), an = e.suelo; e.suelo = f !== null; if (e.suelo) { e.y = f; e.vy = 0; if (!an && e.t === 'archivero') { M.sac = 6; SND.fx('sello'); chispa(e.x, e.y, '#fff4dc', 14, 3); } if (!an && e.t === 'maleta' && e.sx !== undefined) caeNueva(e); } else e.y = y1; if (e.y > H + 60) e.muerto = 1;
    e.f = ENE2[e.t] ? cuadroNuevo(e) : e.t === 'bocina' ? (e.a > 0 ? 1 : 0) : e.t === 'impresora' ? (e.a > 0 ? 3 : 0) : e.t === 'semaforo' ? (e.a > 0 ? 1 : 0) : (e.t0 / (e.t === 'aviso' ? 3 : 6) | 0) % 4;
    if (ver && e.t === 'impresora') { if (e.t0 % 105 === 80) e.a = 24; if (e.a === 10) { SND.fx('disparo'); const T = 46;[-14, 14].forEach(o => tiro(e.x, e.y - 34, lim((dx + o) / T, -4.4, 4.4), -4.4, 'papa', { g: .17, r: 4 })); } }
    if (ver && e.t === 'semaforo') { if (e.t0 % 130 === 90) e.a = 40; if (e.a > 0 && e.a % 13 === 8) { SND.fx('disparo'); tiro(e.x + e.dir * 20, e.y - 14 - (e.a > 26 ? 16 : 0), e.dir * 2.6, 0, 'lata', { r: 5 }); } }
    if (e.t === 'aviso' && Math.abs(dx) < (p.rob ? 36 : p.gi ? 7 * p.gi + 8 : 20) && Math.abs(p.y - e.y) < 34) { e.hp = 0; mata(e); explota(e.x, e.y - 14, 30); lastima(p, 1, sgn(dx)); return; }
  }
  for (const q of M.js) if (!q.fuera && !((q.rob > 0 || q.gi) && D.hp < 15) && Math.abs(q.x - e.x) < e.w / 2 + (q.rob ? 24 : q.gi ? 7 * q.gi : 5) && q.y > e.y - e.h + 4 && q.y - (q.cr ? 22 : 36) < e.y - 2) lastima(q, 1, sgn(q.x - e.x));
  if (e.x < M.cam - 160 || ((e.t === 'impresora' || e.t === 'semaforo') && e.x < M.cam - 16)) e.muerto = 1;
}

/* ---------- jefes ---------- */
const JEFES = {
  despertador: { n: 'EL DESPERTADOR GIGANTE', hp: 190, x: 370, ini: e => Object.assign(e, { y: GY - 220, vy: 0, giro: 0, dir: -1 }), caja: e => [e.x - 50, e.y - 104, 100, 104], act(e) {
      const p = cerca(e.x), I = M.cam + 60, D = M.cam + W - 60, f = e.bk; e.vy += .34; e.y += e.vy; if (e.y >= GY) { if (e.vy > 3) { M.sac = 9; SND.fx('sello'); chispa(e.x, GY, [PAL.nar, '#fff4dc'], 24, 5); if (e.m === 'salta') { for (const s of [-1, 1]) { tiro(e.x, GY - 8, s * 3.1, 0, 'onda', { r: 8, t: 110 }); } } } e.y = GY; e.vy = 0; }
      e.k--; if (e.k <= 0) { e.m = { rueda: 'salta', salta: 'escupe', escupe: 'rueda' }[e.m] || 'rueda'; e.k = { rueda: 230, salta: 200, escupe: 130 }[e.m]; e.dir = sgn(p.x - e.x); }
      if (e.m === 'rueda') { const v = e.k > 195 ? 0 : (f ? 4.4 : 3.3); if (e.k > 195) e.x += Math.sin(e.k) * 1.4; else { e.x += e.dir * v; e.giro += e.dir * v / 48; if (e.x < I) { e.x = I; e.dir = 1; M.sac = 6; SND.fx('sello'); if (f) lluvia(3); } if (e.x > D) { e.x = D; e.dir = -1; M.sac = 6; SND.fx('sello'); if (f) lluvia(3); } if (e.k % 6 === 0) chispa(e.x - e.dir * 40, GY, '#ffd08a', 3, 2); if (e.k < 30 && Math.abs(Math.sin(e.giro / 2)) < .1) { e.giro = 0; e.k = 0; } } }
      else { e.giro *= .8; if (e.m === 'salta') { if (e.y >= GY && e.k % 62 === 40) { e.vy = -9; e.sx = lim((p.x - e.x) / 54, -4, 4); } if (e.y < GY) e.x = lim(e.x + e.sx, I, D); } if (e.m === 'escupe') { e.f = 1; if (e.k < 100 && e.k % (f ? 14 : 20) === 0) { SND.fx('disparo'); const a = Math.atan2(-1, sgn(p.x - e.x) * rnd(.4, 1.3)); tiro(e.x, e.y - 30, Math.cos(a) * 4, Math.sin(a) * 4.6, 'gota', { g: .13, r: 6 }); } } else e.f = 0; }
    }, pinta(e) { const im = jefeDespertador(e.f ? 1 : e.bk ? 2 : 0), i2 = e.fl > 0 ? blanco('jd' + (e.f ? 1 : e.bk ? 2 : 0), im) : im; const ap = e.y >= GY ? 1 + Math.sin(M.t / 9) * .02 : 1.06; g.save(); g.translate(Math.round(e.x - M.cam), Math.round(e.y - 56)); g.rotate(Math.round(e.giro * 8) / 8); g.scale(1 / ap, ap); g.drawImage(i2, -66, -62); g.restore(); } },
  maquina: { n: 'LA ENVASADORA', hp: 230, x: 400, ini: e => Object.assign(e, { y: GY }), caja: e => [e.x - 30, GY - 176, 90, 176], act(e) {
      const p = cerca(e.x), f = e.bk; e.k--; e.f = e.m === 'laser' ? 2 : 0; if (e.k <= 0) { e.m = { frascos: 'donas', donas: 'laser', laser: 'latas', latas: 'frascos' }[e.m] || 'frascos'; e.k = { frascos: 190, donas: 130, laser: 170, latas: 150 }[e.m]; e.ly = 0; }
      if (e.m === 'frascos' && e.k % (f ? 22 : 32) === 0 && e.k > 40) { const x = lim(p.x + rnd(-50, 50), M.cam + 20, M.cam + 330); tiro(x, -24, 0, 0, 'frasco', { g: .1, r: 9, esp: 34, exp: 1 }); }
      if (e.m === 'donas' && e.k % 40 === 20 && M.en.length < 5) { const q = nace(f && rnd() < .5 ? 'aviso' : 'reloj', e.x - 30, GY); q.vy = -4; SND.fx('pop'); }
      M.js.forEach(q => { q.x = Math.min(q.x, e.x - 34); });
      if (e.m === 'latas' && e.k % (f ? 20 : 28) === 0) { SND.fx('disparo'); tiro(e.x - 46, e.k % 56 < 28 ? GY - 10 : GY - 44, -3.2, 0, 'lata', { r: 6 }); }
      if (e.m === 'laser') { if (e.k === 160) SND.fx('alerta'); if (e.k < 110 && e.k > 10) { M.sac = 2; const t = (110 - e.k) / 100, y = GY - 110, a = Math.PI * (.99 - t * .24) * 1; e.la = Math.PI - .02 - (1 - t) * .55 + .0; const an = e.la; for (const q of M.js) { const dx = q.x - (e.x - 22), dy = q.y - 18 - y, l = -Math.cos(an) * -dx - Math.sin(an) * -dy; const px = dx - Math.cos(an) * l, py = dy - Math.sin(an) * l; if (l > 0 && Math.hypot(px, py) < 13) lastima(q, 1, -1); } } else e.la = null; } else e.la = null;
    }, pinta(e) { const im = jefeMaq(e.m === 'laser' ? 2 : M.t % 160 < 8 ? 1 : 0), x = Math.round(e.x - M.cam - 78 + (e.fl > 0 ? 1 : 0)), y = GY - 187 + Math.round(Math.sin(M.t / 4)); g.drawImage(e.fl > 0 ? blanco('jm', im) : im, x, y); rr(g, x + 40, GY - 2, 120, 4, '#1b0633');
      if (e.m === 'laser' && e.k > 10) { const cx = e.x - M.cam - 22, cy = GY - 110; if (e.la != null) { rayo(cx, cy, cx + Math.cos(e.la) * 460, cy + Math.sin(e.la) * 460, [PAL.mag, '#ffb0f0', '#ffffff']); } else if (e.k > 110 && e.k % 8 < 5) { const a = Math.PI - .57; g.strokeStyle = PAL.mag; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 460, cy + Math.sin(a) * 460); g.stroke(); } } } },
  carrusel: { n: 'EL CARRUSEL', hp: 210, x: 384, ini: e => Object.assign(e, { y: GY, gi: 0, vg: .02 }), caja: e => [e.x - 50, GY - 168, 100, 168], act(e) {
      const p = cerca(e.x), f = e.bk; if (f && !e.fur) { e.fur = 1; suelta(M.cam + 80, 60, 'taco'); }
      e.k--; if (e.k <= 0) { e.m = { caballos: 'focos', focos: 'globos', globos: 'vuelta', vuelta: 'caballos' }[e.m] || 'caballos'; e.k = { caballos: 230, focos: 150, globos: 150, vuelta: 210 }[e.m]; if (e.m === 'vuelta') SND.fx('alerta'); }
      e.vg += ((e.m === 'vuelta' ? .16 : e.m === 'caballos' ? .07 : .025) * (f ? 1.3 : 1) - e.vg) * .05; e.gi += e.vg; e.f = f ? 2 : e.m === 'focos' && e.k < 110 ? 1 : 0;
      const ox = M.cam + (e.m === 'vuelta' && e.k < 165 && e.k > 70 ? (f ? 225 : 265) : 384); e.x += lim((ox - e.x) * .05, -2.6, 2.6); if (e.m === 'vuelta' && e.k % 6 === 0) chispa(e.x - 60, GY, '#ffd48a', 3, 2);
      if (e.m === 'caballos' && e.k < 200 && e.k % (f ? 36 : 50) === 0) { SND.fx('disparo'); const alto = e.k / (f ? 36 : 50) % 2; tiro(e.x - 60, GY - 14, f ? -3.1 : -2.7, 0, 'caballo', { r: 9, hp: 1, c: rnd(4) | 0, y0: alto ? GY - 40 : 0 }); }
      if (e.m === 'focos' && e.k < 116 && e.k % (f ? 28 : 38) === 0) { SND.fx('disparo'); const n = f ? 8 : 6, a0 = rnd(.3); for (let i = 0; i < n; i++) { const a = Math.PI * .84 + a0 + i / (n - 1) * Math.PI * .62; tiro(e.x - 20, GY - 88, Math.cos(a) * 2.1, Math.sin(a) * -2.1, 'foco', { r: 4, c: i % 3 }); } }
      if (e.m === 'globos' && e.k % (f ? 28 : 40) === 0 && e.k > 20) { SND.fx('pop'); tiro(e.x - 30, GY - 130, -1.6, rnd(-1.4, .2), 'globo', { r: 7, guia: .045, t: 210, hp: 1, c: rnd(4) | 0 }); }
    }, pinta(e) {
      const x = Math.round(e.x - M.cam + (e.m === 'vuelta' && e.k > 165 ? Math.sin(M.t * 2) * 2 : 0)), im = jefeCarrusel(e.f || 0), w = e.fl > 0 ? blanco('jc' + e.f, im) : im, cab = d => { for (let i = 0; i < 6; i++) { const a = e.gi + i * 1.047; if ((Math.sin(a) > 0) !== d) continue; const cx = x + Math.cos(a) * 62, cy = GY - 50 + Math.sin(a) * 7 + Math.sin(e.gi * 3 + i * 2) * 8; rr(g, cx, GY - 132, 2, 110, d ? '#ffe28a' : '#a86a3a'); const c = caballo(i % 4); if (!d) g.globalAlpha = .75; g.save(); g.translate(Math.round(cx), Math.round(cy)); g.scale(d ? 1 : -1, 1); g.drawImage(c, -21, -19); g.restore(); g.globalAlpha = 1; } };
      cab(false); g.drawImage(w, x - 88, GY - 185); cab(true); for (let i = 0; i < 9; i++) rr(g, x - 72 + i * 17, GY - 139, 4, 4, (i + (M.t >> 3)) % 3 ? '#fff0a8' : '#ff5a8a'); } },
  lunes: { n: 'EL LUNES', hp: 235, x: 240, ini: e => Object.assign(e, { y: -90, sx: 0, fase: 0 }), caja: e => [e.x - 44, e.y - 44, 88, 92], act(e) {
      const p = cerca(e.x), f = e.bk, C = M.cam + W / 2; if (f && !e.fur) { e.fur = 1; suelta(M.cam + 80, 60, 'taco'); for (let i = 0; i < 5; i++) tiro(e.x, e.y, -2.4 + i * 1.2, -2.6, 'dulce', { g: .1, r: 5, c: i % 5 }); }
      e.k--; if (e.k <= 0) { e.m = { columpio: 'dulces', dulces: 'picos', picos: 'cae', cae: 'columpio' }[e.m] || 'columpio'; e.k = { columpio: 300, dulces: 170, picos: 160, cae: f ? 270 : 180 }[e.m]; e.fase = 0; e.pum = 0; } e.f = f ? 2 : e.m === 'dulces' || e.m === 'picos' ? 1 : 0;
      let ox = C + 110, oy = 104, v = .05;
      if (e.m === 'columpio') { e.fase += f ? .036 : .029; const s = Math.sin(e.fase); ox = C + s * 178; oy = 142 - s * s * 62; v = .16; if (e.k % (f ? 46 : 70) === 0) tiro(e.x, e.y + 30, 0, .6, 'dulce', { g: .07, r: 5, c: e.k % 5 }); }
      if (e.m === 'dulces') { ox = C + Math.sin(e.k / 24) * 120; oy = 78; if (e.k < 140 && e.k % (f ? 11 : 16) === 0) { SND.fx('disparo'); tiro(e.x + rnd(-26, 26), e.y + 26, rnd(-1.5, 1.5), -1.6, 'dulce', { g: .08, r: 5, c: rnd(5) | 0 }); } }
      if (e.m === 'picos') { ox = C + (p.x < C ? 120 : -120); oy = 100; if (e.k < 124 && e.k % (f ? 32 : 44) === 0) { SND.fx('disparo'); const a0 = Math.atan2(p.y - 16 - e.y, p.x - e.x), n = f ? 7 : 5; for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * .36; tiro(e.x + Math.cos(a) * 34, e.y + Math.sin(a) * 34, Math.cos(a) * 2.3, Math.sin(a) * 2.3, 'cono', { r: 5, c: i % 5 }); } } }
      if (e.m === 'cae') { const q = 90 - (e.k % 90 || 90); if (q < 46) { if (q < 34) e.sx = lim(p.x, M.cam + 50, M.cam + W - 50); ox = e.sx; oy = 66; v = .13; e.pum = 0; } else if (q < 74) { ox = e.sx; oy = GY - 40; v = .3; if (!e.pum && e.y > GY - 54) { e.pum = 1; M.sac = 10; SND.fx('sello'); chispa(e.x, GY, [PAL.mag, PAL.lim, PAL.cian], 26, 5); for (const s of [-1, 1]) tiro(e.x + s * 30, GY - 8, s * 2.9, 0, 'onda', { r: 8, t: f ? 110 : 64 }); } } else { ox = e.sx; oy = 80; } }
      e.x += (ox - e.x) * v; e.y += (oy - e.y) * v; if (f && M.t % 14 === 0) chispa(e.x + rnd(-20, 20), e.y + 30, [PAL.mag, PAL.lim, PAL.cian, PAL.lima], 2, 1.4);
    }, pinta(e) {
      const x = Math.round(e.x - M.cam), y = Math.round(e.y), im = jefeLunes(e.f || 0), w = e.fl > 0 ? blanco('jl' + e.f, im) : im, tx = W / 2 + (x - W / 2) * .35, a = lim((W / 2 - x) / 420, -.45, .45);
      for (const [q, c] of [[4, PAL.tinta], [2, '#f0d8a8']]) { g.strokeStyle = c; g.lineWidth = q; g.beginPath(); g.moveTo(tx, -V.oy - 4); g.lineTo(x, y - 30); g.stroke(); } if (e.m === 'cae' && e.y < GY - 60) { g.globalAlpha = .45; rr(g, e.sx - M.cam - 36, GY + 1, 72, 4, M.t & 4 ? '#d8264a' : '#000000'); g.globalAlpha = 1; }
      g.save(); g.translate(x, y); g.rotate(a + (e.m === 'dulces' ? Math.sin(M.t * .8) * .06 : 0)); g.drawImage(w, -78, -78); g.restore(); } }
};
nuevosJefes(); jefesRuta(); jefesCielos();
function lluvia(n) { for (let i = 0; i < n; i++) tiro(M.cam + rnd(30, W - 30), -10 - i * 30, 0, 1, 'gota', { g: .07, r: 6 }); }
function rayo(x1, y1, x2, y2, c) { const w = [18, 11, 5]; c.forEach((k, i) => { g.strokeStyle = k; g.lineWidth = w[i] + Math.sin(M.t * 1.7 + i) * 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }); }
function naceJefe() { const D = JEFES[M.L.jefe], e = { jefe: 1, D, x: M.cam + D.x, y: 0, k: 60, m: '', f: 0, fl: 0, act: 1, t0: 0 }; ponVidas(e); e.caja = () => D.caja(e); D.ini(e); M.jefe = e; SND.musica('jefe'); }
function finJefe(e) { if (M.n === 0 && J.modo === 'h') logro('zona'); if (M.limpio) logro('limpio'); if (!M.golpeJefe) logro('jefe'); e.act = 0; M.fin = 1; M.be = []; M.en.forEach(q => { q.muerto = 1; explota(q.x, q.y - 14, 14); }); suma(5000 + Math.round(7 * M.n / (NIV.length - 1)) * 1000, e.x, e.y - 90); SND.musica(null); M.pausaT = 12; }

/* ---------- paso del mundo ---------- */
function paso() {
  M.t++; if (M.pausaT > 0) { M.pausaT--; return; } M.sac *= .86; M.flash--;
  sorpresas(); pasoVeh(); M.js.forEach(actJ); const viv = M.js.filter(p => !(p.fuera && p.vidas <= 0)); if (!viv.length) { J.est = 'cont'; J.t = J.ops = 0; SND.musica(null); SND.fx('muerte'); guarda(); borraAvance(); return; }
  // cámara
  const act = viv.filter(p => !p.fuera), fx = act.length ? act.reduce((s, p) => s + p.x, 0) / act.length : null, bx = M.via && !M.via.on && !M.via.fin ? M.via.D.a - 210 : Math.min(topeCaps(), M.L.lar - W); /* el carrito espera: nadie se le adelanta */
  if (fx !== null && !M.L.vuela && !corre() && !M.zona && !M.jefe && !M.avisa) { const min = act.length > 1 ? Math.min(...act.map(p => p.x)) - 16 : 1e9, ob = Math.min(fx - 200, min, bx); if (ob > M.cam) { M.cam += Math.min(4, (ob - M.cam) * .12); M.sigue = 0; } else M.sigue++; }
  while (M.cola.length && M.cola[0].x < M.cam + W + 24) { const q = M.cola.shift(); nace(q.t, Math.max(q.x, M.cam + W + 20 > q.x && q.x < M.cam + W - 10 ? q.x : q.x), q.y); }
  const Z = M.zo[M.zi]; if (Z && !M.zona && M.cam >= Z[0]) { M.zona = { o: [...Z[1]], x: M.cam }; M.avT = 80; SND.fx('alerta'); }
  if (M.L.arena) pasoArena(); if (J.modo === 'r' && !M.tut) { pasoReto(); if (J.est !== 'juego') return; } if (M.zona && !M.L.arena && !M.en.length) { const o = M.zona.o.shift(); if (o) o.forEach((t, i) => t === 'impresora' || t === 'semaforo' ? nace(t, M.cam + W - 60, -20) : nace(t, M.L.vuela ? M.cam + W + 24 + i * 36 : i % 2 ? M.cam - 24 - i * 14 : M.cam + W + 24 + i * 14)); else { M.zona = null; M.zi++; M.sigue = 200; SND.fx('ok'); M.ck = { x: M.cam, zi: M.zi }; } }
  if (M.cam >= M.L.lar - W - 2 && !M.jefe && !M.en.length && !M.avisa) { M.avisa = 150; M.ck = { x: bx, zi: 99 }; SND.musica(null); SND.fx('alerta'); } if (M.avisa > 0 && --M.avisa === 0) { naceJefe(); } if (M.avisa === 0 && M.jefe) M.avisa = 0; M.avT--;
  M.en.forEach(actE);
  const e = M.jefe; if (e && e.act) { pasoJefe(e); const [x, y, w, h] = e.caja(); if (!(e.tr > 0)) for (const q of M.js) if (e.t0 > 60 && !q.fuera && q.x + ancho(q) > x && q.x - ancho(q) < x + w && q.y > y && q.y - alto(q) < y + h - (e.D.cuerpo || 0)) lastima(q, 1, sgn(q.x - e.x)); }
  pasoEsp(); pasoHojas(); pasoMonedas(); if (M.tut) { pasoTuto(); if (!M || !M.tut) return; }
  balasVeh();
  // balas propias
  for (const b of M.bl) {
    b.t--; if (b.ax !== undefined) { b.vx += b.ax; b.vy += b.ay; if (b.t % 2) M.fx.push({ x: b.x, y: b.y, vx: 0, vy: 0, t: 14, T: 14, bola: 4, c: '#fff4dc', g: 0 }); } if (b.g) b.vy += b.g;
    if (b.guia) { let m = null, d = 170; for (const q of objetivos()) if (enPant(q) && !q.muerto) { const [x, y, w, h] = caja(q), k = Math.hypot(x + w / 2 - b.x, y + h / 2 - b.y); if (k < d) { d = k; m = [x + w / 2, y + h / 2]; } } if (m) { const a = Math.atan2(m[1] - b.y, m[0] - b.x); b.vx += (Math.cos(a) * 5.4 - b.vx) * .13; b.vy += (Math.sin(a) * 5.4 - b.vy) * .13; } }
    const yb = b.y; b.x += b.vx; b.y += b.vy; if (b.k === 'broco') brocoPiso(b, yb);
    else if (b.rb && b.vy > 0 && b.y > GY - 5 && haySuelo(b.x)) { b.y = GY - 5; b.vy *= -.75; b.rb--; if (!b.rb) b.t = 0; }
    if (b.k === 'portal') { for (const q of M.en) { const dx = b.x - q.x, dy = b.y - q.y + 14, d = Math.hypot(dx, dy); if (d < 190 && q.t !== 'semaforo') { q.x += dx / d * 3; q.y += dy / d * 3; q.vy = 0; } } M.be = M.be.filter(q => { const dx = b.x - q.x, dy = b.y - q.y; const d = Math.hypot(dx, dy); if (d < 150) { q.vx += dx / d * .5; q.vy += dy / d * .5; } return d > 20; }); if (b.t === 1) cierraPortal(b); if (b.t % 30 === 0) SND.fx('portal'); }
    else if (b.y > GY + 2 && haySuelo(b.x) || b.gr && b.y > GY) { b.t = 0; if (b.gr) { explota(b.x, GY - 4, 14, ['#ffe27a', '#ffffff', '#8a5cff']); } }
    for (const q of objetivos()) if (!q.muerto && b.t > 0 && toca(b, caja(q))) { if (b.per) { b.ya = b.ya || new Map(); const u = b.ya.get(q) || -99; if (M.t - u < (b.k === 'portal' ? 4 : b.k === 'chile' ? 9 : 12)) continue; b.ya.set(q, M.t); hiere(q, b.k === 'portal' ? 1 : b.d); chispa(b.x, b.y, PAL.lim, 2); } else { hiere(q, b.d); chispa(b.x, b.y, b.col || '#ffffff', 4); b.t = 0; b.imp = 1; } }
    for (const o of M.ob) if (dura(o) && b.t > 0 && Math.abs(b.x - o.x) < 13 + b.r && b.y > o.y - 26 && b.y < o.y + 2) { o.hp -= b.d; if (!b.per) b.t = 0; chispa(b.x, b.y, '#c9803a', 3); if (o.hp <= 0) abre(o, b.p); }
    if (b.per && b.k !== 'portal') M.be = M.be.filter(q => !(b.k === 'rockola' && Math.hypot(q.x - b.x, q.y - b.y) < 16));
    for (const q of M.be) if (q.hp && b.t > 0 && Math.hypot(q.x - b.x, q.y - b.y) < q.r + b.r + 2) { q.t = 0; if (!b.per) b.t = 0; chispa(q.x, q.y, '#fff4dc', 6); suma(20); }
    if (b.k === 'broco' && b.t <= 0) explotaBroco(b);
    if (b.exp && b.t <= 0) { explota(b.x, b.y, b.exp); objetivos().forEach(q => { const [x, y, w, h] = caja(q); if (Math.hypot(lim(b.x, x, x + w) - b.x, lim(b.y, y, y + h) - b.y) < b.exp) hiere(q, 4); }); }
  }
  // balas enemigas
  for (const b of M.be) {
    if (b.esp > 0) { b.esp--; continue; } b.t--; b.vy += b.g; if (b.guia) { const p = cerca(b.x), a = Math.atan2(p.y - 16 - b.y, p.x - b.x); b.vx += Math.cos(a) * b.guia; b.vy += Math.sin(a) * b.guia; const v = Math.hypot(b.vx, b.vy); if (v > 2.3) { b.vx *= 2.3 / v; b.vy *= 2.3 / v; } }
    b.x += b.vx; b.y += b.vy; if (b.y0) b.y = b.y0 + Math.cos(b.t / 13) * 26; if (b.k !== 'onda' && b.k !== 'ola' && b.y > GY - 3 && haySuelo(b.x)) { b.t = 0; chispa(b.x, GY, '#ffd0f0', 4, 1.5); if (b.exp) explota(b.x, GY - 8, 18, [PAL.lima, '#ffffff', PAL.nar]); } if (b.k === 'onda' && M.t % 3 === 0) chispa(b.x, GY, PAL.nar, 1, 1);
    for (const p of M.js) if (!p.fuera && b.t > 0 && Math.abs(b.x - p.x) < ancho(p) + b.r && b.y > p.y - alto(p) - b.r && b.y < p.y + b.r) { if (p.inv > 0 || p.act) continue; lastima(p, 1, sgn(b.vx)); if (b.k !== 'ola') b.t = 0; }
  }
  for (const o of M.ob) { o.t++; if (!o.fijo && (M.L.vuela || M.L.gra0)) { o.vy *= .9; o.y += o.vy; if (o.t > 900 || o.x < M.cam - 40) o.ido = 1; } else if (!o.fijo) { o.vy = Math.min(4, o.vy + .15); const y1 = o.y + o.vy, f = piso(o.x, o.y, y1, o.vy); o.y = f !== null ? f : y1; if (f !== null) o.vy = 0; if (o.t > 900 || o.y > H + 30) o.ido = 1; } }
  for (const q of M.fx) { q.t--; if (!q.on) { q.vy += q.g; q.x += q.vx; q.y += q.vy; } } M.tx.forEach(q => { q.t--; q.y -= .5; });
  M.en = M.en.filter(q => !q.muerto); M.bl = M.bl.filter(q => q.t > 0 && q.x > M.cam - 40 && q.x < M.cam + W + 40 && q.y > (q.gr ? -400 : -30) && q.y < H + 20); M.be = M.be.filter(q => q.t > 0 && q.y < H + 20 && q.x > M.cam - 40 && q.x < M.cam + W + 60); M.ob = M.ob.filter(q => !q.ido); M.fx = M.fx.filter(q => q.t > 0); M.tx = M.tx.filter(q => q.t > 0);
  if (M.fin) { M.fin++; const e = M.jefe; if (M.fin < 130) { if (M.fin % 7 === 0) explota(e.x + rnd(-50, 50), (e.m !== undefined ? e.caja()[1] : 100) + rnd(110), 26, [PAL.lima, PAL.mag, PAL.nar, '#ffffff']); } else if (M.fin === 130) { M.flash = 14; explota(e.x, e.y - 40, 60); e.ido = 1; SND.musica('victoria'); } if (M.fin > 200 && finModo()) { } else if (M.fin > 330) { guarda(); if (M.n < NIV.length - 1) { J.est = 'carta'; J.t = 0; cargaNivel(M.n + 1); M.js.forEach(p => { p.vidas = Math.max(p.vidas, Math.min(p.vidas + 1, DF().vi + 2)); }); guardaAvance(); SND.musica('titulo'); } else { borraAvance(); iniFinal(); } } }
}
function guarda() { if (J.modo === 's') return guardaSF(); if (J.modo === 'r') return; if (J.pts > J.rec) { J.rec = J.pts; try { localStorage.setItem('palla-record', J.rec); } catch (e) { } } }

/* ---------- pintar ---------- */
function fondos(cam) { for (const [k, im] of M.fondo) { if (!k) { g.drawImage(im, 0, 0); continue; } let x = -Math.round(cam * k) % im.width; if (x > 0) x -= im.width; for (; x < W; x += im.width) g.drawImage(im, x, 0); } }
function llanta(x, y, r, a) { for (const [q, k] of [[r + 1, '#fff0d0'], [r, '#2b2433'], [r * .55, '#ff8a1f'], [r * .25, '#2b2433']]) { g.fillStyle = k; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); } g.fillStyle = '#cfd8e6'; for (let i = 0; i < 3; i++) g.fillRect(Math.round(x + Math.cos(a + i * 2.094) * r * .78) - 1, Math.round(y + Math.sin(a + i * 2.094) * r * .78) - 1, 2, 2); }
function pintaBala(b) {
  const x = Math.round(b.x - M.cam), y = Math.round(b.y), c = b.k, T = PAL.tinta;
  const disco = (r, a, l) => { g.fillStyle = T; g.beginPath(); g.arc(x, y, r + 1, 0, 7); g.fill(); g.fillStyle = a; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); rr(g, x - r / 2, y - r / 2, Math.max(1, r / 2), Math.max(1, r / 2), l || '#ffffff'); };
  if (balaRuta(b, x, y) || balaCielo(b, x, y) || balaMetro(b, x, y) || balaVeh(b, x, y) || balaVibra(b, x, y)) return;
  if (c === 'goma') { rr(g, x - 4, y - 3, 8, 6, T); rr(g, x - 3, y - 2, 6, 4, b.col); rr(g, x - 2, y - 2, 2, 1, '#ffffff'); }
  else if (c === 'pelota') { disco(4, '#d8ff3a'); rr(g, x - 1 + (M.t / 3 % 3 | 0), y - 3, 1, 6, '#ffffff'); }
  else if (c === 'estrella') { const s = M.t / 3 & 1; rr(g, x - 5, y - 1, 11, 3, PAL.lima); rr(g, x - 1, y - 5, 3, 11, PAL.lima); if (s) rr(g, x - 3, y - 3, 7, 7, PAL.lima); rr(g, x - 1, y - 1, 3, 3, '#ffffff'); }
  else if (c === 'luna') llanta(x, y, b.gr ? 10 : 6, M.t / 4);
  else if (c === 'rafaga') { const a = Math.atan2(b.vy, b.vx); for (let i = 0; i < 8; i++) rr(g, x - Math.cos(a) * i * 1.6 - 1, y - Math.sin(a) * i * 1.6 - 1, 3, 3, i < 3 ? '#fff4c8' : '#ffc23a'); }
  else if (c === 'chile') { const k = b.t / 24; g.fillStyle = k > .7 ? '#ffffff' : k > .5 ? PAL.lim : k > .25 ? PAL.nar : '#e8261f'; g.beginPath(); g.arc(x, y, 3 + (1 - k) * 9, 0, 7); g.fill(); }
  else if (c === 'rockola') { for (let i = 0; i < 3; i++) { g.strokeStyle = [PAL.mag, PAL.lim, PAL.cian][i]; g.lineWidth = 3; g.beginPath(); const a = Math.atan2(b.vy, b.vx); g.arc(x - Math.cos(a) * i * 6, y - Math.sin(a) * i * 6, 14 - i * 2, a - 1, a + 1); g.stroke(); } }
  else if (c === 'cohete') { const a = Math.atan2(b.vy, b.vx); g.save(); g.translate(x, y); g.rotate(a); rr(g, -8, -4, 15, 8, T); rr(g, -7, -3, 10, 6, '#d81e4a'); rr(g, 3, -2, 3, 4, '#ffffff'); rr(g, -12, -2, 5, 4, M.t & 2 ? PAL.lim : PAL.nar); g.restore(); }
  else if (c === 'portal') pintaPortal(b, x, y); else if (c === 'broco') pintaBroco(b, x, y); else if (c === 'auto') pintaAuto(b.x - M.cam, b.y0, sgn(b.vx), 0);
  else if (c === 'burb') disco(4, '#8af0ff'); else if (c === 'gota') disco(6, PAL.nar, '#fff0d8'); else if (c === 'lata') { rr(g, x - 7, y - 5, 14, 10, T); rr(g, x - 6, y - 4, 12, 8, '#22E6FF'); rr(g, x - 2, y - 4, 4, 8, '#F6FF3D'); rr(g, x - 6, y - 4, 12, 1, '#ffffff'); }
  else if (c === 'gajo') { disco(4, '#fff4dc'); rr(g, x - 3, y + 2, 6, 2, '#9a5e38'); }
  else if (c === 'caballo') { const im = caballo(b.c, M.t >> 3 & 1); g.save(); g.translate(x, y); if (b.vx > 0) g.scale(-1, 1); g.drawImage(im, -21, -22); g.restore(); }
  else if (c === 'foco') { g.globalAlpha = .35; g.fillStyle = '#fff0a8'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.globalAlpha = 1; disco(4, ['#ffd24a', '#ff5a8a', '#22E6FF'][b.c]); }
  else if (c === 'globo') { rr(g, x, y + 8, 1, 10, '#fff4dc'); disco(8, CAB[b.c]); rr(g, x - 2, y + 8, 4, 2, T); }
  else if (c === 'dulce') { const k = ['#ff3a8a', '#ffb02a', '#3ad0a0', '#8a5aff', '#22b8e0'][b.c]; rr(g, x - 9, y - 4, 18, 8, T); rr(g, x - 8, y - 3, 3, 6, '#fff4dc'); rr(g, x + 5, y - 3, 3, 6, '#fff4dc'); disco(5, k); }
  else if (c === 'cono') { const a = Math.atan2(b.vy, b.vx); g.save(); g.translate(x, y); g.rotate(a); for (const [q, k] of [[2, T], [0, ['#ff3a8a', '#ffb02a', '#3ad0a0', '#8a5aff', '#22b8e0'][b.c]]]) { g.fillStyle = k; g.beginPath(); g.moveTo(10 + q, 0); g.lineTo(-6 - q, -6 - q); g.lineTo(-6 - q, 6 + q); g.fill(); } rr(g, -3, -3, 2, 6, '#fff4dc'); g.restore(); }
  else if (c === 'grano' || c === 'hoja' || c === 'barril' || c === 'pez' || c === 'ola') balaNueva(b, x, y);
  else if (c === 'onda') { const d = b.vx < 0 ? -1 : 1; for (let q = 0; q < 3; q++) for (const [w, k] of [[5, T], [3, ['#ffffff', '#22E6FF', '#7a6cff'][q]]]) { g.strokeStyle = k; g.lineWidth = w; g.beginPath(); g.ellipse(x - d * (q * 6 - 2), GY, 6, 17 - q * 4 + (M.t & 2), 0, d > 0 ? -1.571 : 3.142, d > 0 ? 0 : 4.712); g.stroke(); } }
  else if (c === 'frasco') { if (b.esp > 0 || b.y < GY - 40) { g.globalAlpha = .5; rr(g, x - 11, GY + 1, 22, 3, M.t & 4 ? '#ff2b4a' : '#000000'); g.globalAlpha = 1; } rr(g, x - 11, y - 11, 22, 23, T); rr(g, x - 10, y - 10, 20, 21, '#b98a55'); rr(g, x - 10, y - 10, 20, 3, '#e0b87a'); rr(g, x - 2, y - 10, 4, 21, '#7a8aa8'); rr(g, x + 3, y + 3, 6, 5, '#ffffff'); rr(g, x - 8, y - 4, 4, 4, '#ff2b4a'); }
}
function pintaJ(p) {
  if (p.auto > 0 && !p.fuera) { pintaAuto(p.x - M.cam, p.y + 1, p.dir, 1); pintaAyudas(p, Math.round(p.x - M.cam)); return; }
  if (p.fuera || !(p.dol > 0) && (p.inv > 0 && p.inv % 6 < 3 && !p.act && !(p.esc > 0))) return; const x = Math.round(p.x - M.cam);
  if (p.rob > 0) { pintaRob(p, x, p.y); pintaAyudas(p, x); if (J.duo) txt(g, 'J' + (p.i + 1), x, p.y - 122, p.i ? PAL.cian : PAL.lima, { a: 'c' }); return; } if (M.L.moto || p.gi) { p.gi ? pintaGig(p, x) : pintaMoto(p, x); if (p.act > 0) pintaOjo(p, x); pintaAyudas(p, x); if (J.duo) txt(g, 'J' + (p.i + 1), x, p.y - (p.gi ? 52 * p.gi : 66), p.i ? PAL.cian : PAL.lima, { a: 'c' }); return; } if (M.L.gra0) { pintaG0(p, x); if (p.act > 0) pintaOjo(p, x); pintaAyudas(p, x); if (J.duo) txt(g, 'J' + (p.i + 1), x, p.cy + (p.s === 't' ? 38 : -44), p.i ? PAL.cian : PAL.lima, { a: 'c' }); return; } if (M.L.vuela) pintaJet(p, x, Math.round(p.y));
  const pose = p.dol > 0 ? 'hurt' : p.cr ? 'crouch' : !p.suelo ? p.vy > .8 ? 'fall' : 'jump' : Math.abs(p.vx) > .35 ? 'run' : 'idle', f = pose === 'run' ? (p.fr | 0) % 8 : pose === 'idle' ? (M.t / 26 | 0) % 2 : 0, im = hero(p.id, pose, f, p.lan > 6 ? 'u' : p.lan > 0 ? 'fu' : p.aim), r = p.rec > 0 ? 1 : 0;
  g.save(); g.translate(x - p.dir * r, Math.round(p.y)); const q = REDUCE ? 0 : p.apl > 0 ? p.apl / 7 * .13 : p.est > 0 ? -p.est / 7 * .1 : 0; g.scale(p.dir * (1 + q * .8), 1 - q); g.drawImage(im, -HB.cx, -HB.gy + 1); g.restore();
  if (p.act > 0) pintaOjo(p, x);
  pintaAyudas(p, x);
  if (J.duo) txt(g, 'J' + (p.i + 1), x, p.y - 51 - (p.id === 'gomini' ? 14 : 5), p.i ? PAL.cian : PAL.lima, { a: 'c' });
}
const VELO = .38; // cuánto se atenúa el fondo para que resalten los personajes (0 a 1)
function mundo() {
  const cam = Math.round(M.cam), sx = Math.round(rnd(-M.sac, M.sac) * .6), sy = Math.round(rnd(-M.sac, M.sac) * .6); encuadra(); const vx = Math.round(V.x); g.save(); g.translate((REDUCE ? 0 : sx) - vx, (REDUCE ? 0 : sy) + V.oy - (M.L.metro ? ALZA : 0)); fondos(M.cam + M.ex); if (M.L.metro) pintaTunel(); pintaAmbiente(); g.globalAlpha = M.id === 7 ? .1 : M.id > 4 ? .27 : VELO; rr(g, -10, -10, W + 20, H + 20, '#1b0633'); g.globalAlpha = 1;
  if (!M.L.metro) M.L.suelo.forEach(([, b], i) => { const n = M.L.suelo[i + 1]; if (!n || M.via && b > M.via.D.a - 9 && b < M.via.D.a + 9 || n[0] < cam - 10 || b > cam + W + 10) return; const x = b - cam, w = n[0] - b; rr(g, x, GY, w, 60, '#12032a'); for (let k = 0; k < 3; k++) { g.globalAlpha = .16 + k * .13; rr(g, x, H - 24 + k * 8, w, 24, PAL.mag); } g.globalAlpha = 1; for (let k = 0; k < 3; k++) { const y = GY + 8 + ((M.t / 3 + k * 14) % 36); g.fillStyle = PAL.lim; g.globalAlpha = .55; g.beginPath(); g.moveTo(x + w / 2 - 6, y); g.lineTo(x + w / 2 + 6, y); g.lineTo(x + w / 2, y + 5); g.fill(); } g.globalAlpha = 1; });
  if (!M.L.metro) for (const [a, b] of M.L.suelo) { if (b < cam - 10 || a > cam + W + 10) continue; const x0 = Math.max(a, cam - 8), x1 = Math.min(b, cam + W + 8); const ex = M.ex % 64; for (let x = Math.floor((x0 + ex) / 64) * 64 - ex; x < x1; x += 64) { const i = Math.max(0, x0 - x), w = Math.min(64, x1 - x) - i; if (w > 0) g.drawImage(SUELO[M.id], i, 0, w, 60, x + i - cam, GY, w, 60); } if (a > cam - 8) { rr(g, a - cam, GY, 3, 60, PAL.tinta); rr(g, a - cam, GY, 10, 3, PAL.lim); } if (b < cam + W + 8) { rr(g, b - cam - 3, GY, 3, 60, PAL.tinta); rr(g, b - cam - 10, GY, 10, 3, PAL.lim); } }
  for (const [x, y, w] of M.L.pl) if (x + w > cam && x < cam + W) plataforma(g, M.id, x - cam, y, w);
  pintaAtras(cam); pintaVehAtras(cam);
  const sombra = (x, w, y) => { if (y > GY + 1 || !haySuelo(x)) return; g.globalAlpha = .35; rr(g, x - cam - w / 2, GY + 1, w, 3, '#1b0633'); g.globalAlpha = 1; }; M.en.forEach(e => sombra(e.x, e.w, e.y)); M.js.forEach(p => !p.fuera && sombra(p.x, p.rob ? 70 : p.gi ? 22 * p.gi : M.L.moto ? 56 : 22, p.y));
  for (const o of M.ob) { const im = obj(o.k), y = FIJA[o.k] ? o.y - 25 : o.y - 27 + Math.sin(o.t / 14) * 2; if (o.t > 760 && !o.fijo && o.t % 8 < 4) continue; if (!FIJA[o.k] && o.k !== 'estrella') { g.globalAlpha = .22; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(o.x - cam, y + 13, 15 + Math.sin(o.t / 9) * 2, 0, 7); g.fill(); g.globalAlpha = 1; } g.drawImage(im, Math.round(o.x - cam - 13), Math.round(y)); if (o.k === 'jaula') pintaJaula(o, cam); }
  if (M.jefe && !M.jefe.ido) { pintaZona(cam); pintaJefe(M.jefe, cam); }
  for (const e of M.en) { let im = bicho(e.t, e.f); if (e.fl > 0) im = blanco('b' + e.t + e.f, im); const V = ENE[e.t].v, y = Math.round(e.y - im.height + (V ? 6 : 1)) + (e.t === 'semaforo' ? 3 : 0); g.save(); g.translate(Math.round(e.x - cam), e.te ? TY + im.height - 1 : y); g.scale(-e.dir, e.te ? -1 : 1); g.drawImage(im, -im.width / 2, 0); g.restore(); }
  pintaMonedas(cam); pintaEspAtras(cam); M.js.forEach(pintaJ); pintaFrente(cam); pintaHojas(cam); pintaEspFrente(cam); pintaVehFrente(cam); M.bl.forEach(pintaBala); M.be.forEach(pintaBala);
  for (const q of M.fx) { const x = q.x - cam; if (q.on) { const k = 1 - q.t / q.T; g.strokeStyle = q.c; g.lineWidth = Math.max(1, 5 * (1 - k)); g.beginPath(); g.arc(x, q.y, Math.max(1, q.r * k), 0, 7); g.stroke(); } else if (q.bola) { g.fillStyle = q.t < 5 ? '#6a2a8a' : q.t > q.T * .7 ? '#ffffff' : q.c; g.beginPath(); g.arc(Math.round(x), Math.round(q.y), Math.max(1, q.bola * Math.min(1, q.t / q.T * 1.5)), 0, 7); g.fill(); } else if (q.flo) pintaFlor(x, q.y, q.c); else rr(g, x, q.y, q.s, q.s, q.c); }
  M.tx.forEach(q => { const m = Math.max(40, q.s.length * 3.3); txt(g, q.s, lim(q.x - cam, vx + m, vx + V.w - m), q.y, q.c, { a: 'c' }); }); if (M.L.metro) pintaOscuro(cam); g.restore(); if (V.p) avisos(cam + vx); if (M.flash > 0 && !REDUCE) { g.globalAlpha = Math.min(.55, M.flash / 14); rr(g, 0, 0, V.w, V.h, '#ffffff'); g.globalAlpha = 1; }
}
function avisos(x0) { // flechas hacia enemigos que quedan fuera del encuadre vertical
  const l = M.jefe && M.jefe.act ? [...M.en, { x: M.jefe.x, y: M.jefe.y - 30 - (M.L.metro ? ALZA : 0), w: 60, h: 0 }] : M.en, f = M.t % 24 < 16 ? PAL.mag : PAL.lim;
  for (const e of l) { const d = e.x - x0, iz = d < -e.w / 2, de = d > V.w + e.w / 2; if (!(iz || de) || !enPant(e)) continue; const y = lim(e.y - e.h / 2, 30, 200) + V.oy, x = iz ? 5 : V.w - 5, s = iz ? 1 : -1; for (const [k, c] of [[2, PAL.tinta], [0, f]]) { g.fillStyle = c; g.beginPath(); g.moveTo(x - s * k, y); g.lineTo(x + s * (9 + k), y - 7 - k); g.lineTo(x + s * (9 + k), y + 7 + k); g.fill(); } }
}
function marcador() {
  if (V.p) { rr(g, 0, 0, V.w, V.oy, PAL.tinta); rr(g, 0, V.oy - 2, V.w, 2, PAL.mag); }
  M.js.forEach((p, i) => {
    const der = i === 1, x = der ? V.w - 146 : 6; rr(g, x, 6, 34, 34, PAL.tinta); rr(g, x + 1, 7, 32, 32, i ? '#156a8a' : '#8a1a7a'); if (RETR[p.id].complete) g.drawImage(RETR[p.id], x + 1, 7, 32, 32);
    const mx = p.H.hp; for (let k = 0; k < mx; k++) txt(g, '♥', x + 39 + k * 8, 8, k < p.hp && !p.fuera ? '#ff4f8a' : '#5a3a7a'); txt(g, p.fuera && p.vidas <= 0 ? 'FUERA' : 'VIDAS ' + p.vidas, x + 39, 20, '#ffffff'); if (p.rob > 0) barraRob(p, x + 39, 31); else txt(g, p.arma ? ARMAS[p.arma].n + ' ' + p.mun : p.H.arma + ' ∞', x + 39, 31, p.arma ? PAL.cian : '#ffd0f0'); for (let k = 0; k < p.esp; k++) txt(g, '★', V.p ? x + 90 + k * 8 : x + 2 + k * 8, V.p ? 20 : 43, PAL.lima); { const X = V.p ? x + 43 + mx * 8 : x + 50, Y = V.p ? 6 : 42; g.drawImage(obj('broco'), X, Y, 11, 11); txt(g, 'x' + p.gra, X + 13, Y + 1, p.gra ? '#d4ff3a' : '#ff8ab0'); if (!i && !M.tut && !M.L.arena) { g.drawImage(obj('dorada'), X + 34, Y - 1, 12, 12); txt(g, nHojas(M.id) + '/3', X + 48, Y + 1, '#ffe98a'); } } pintaRelojes(p, V.p ? x + (J.duo ? 76 : 126) : x, V.p ? 20 : 54);
  });
  const c = J.duo ? V.w / 2 : V.w - 8, a = J.duo ? 'c' : 'd'; txt(g, String(J.pts).padStart(6, '0'), c, 9, PAL.lim, { a }); if (!J.duo && !M.tut) txt(g, 'X' + DF().pts, V.w - 50, 9, DF().c, { a: 'd' }); if (!J.duo || J.modo === 's') txt(g, textoHud(), c, 21, J.modo === 'h' ? '#d8b0f0' : PAL.cian, { a });
  marcaMonedas(); g.save(); g.translate(0, V.oy);
  if (M.sigue > 110 && !M.zona && !M.jefe && !M.avisa && M.t % 40 < 26) { txt(g, '¡PA\'LLÁ! >>', V.w - 12, 110, PAL.lima, { a: 'd', e: 2, g: PAL.lim }); }
  if (M.avT > 0 && M.avT % 16 < 11) txt(g, '¡MALA VIBRA!', V.w / 2, 74, PAL.mag, { a: 'c', e: 2, g: PAL.lim }); const D = JEFES[M.L.jefe];
  if (M.avisa > 0) { rr(g, 0, 92, V.w, 52, '#1b0633'); for (let i = -1; i < 26; i++) { const x = i * 20 + (M.t % 20); g.fillStyle = PAL.lim; for (const y of [92, 138]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 10, y); g.lineTo(x + 4, y + 6); g.lineTo(x - 6, y + 6); g.fill(); } } txt(g, 'AHÍ VIENE', V.w / 2, 102, '#ffffff', { a: 'c' }); txt(g, D.n, V.w / 2, 116, PAL.mag, { a: 'c', e: 2, g: PAL.nar }); }
  if (M.jefe && M.jefe.hp > 0) { const e = M.jefe; if (!V.p) avisoFuria(e); else { avisoFuria(e); g.translate(0, -V.oy - 192); } barrasJefe(e, D.n); }
  
  if (M.fin > 140) { const u = M.n === NIV.length - 1 && J.modo === 'h'; txt(g, u ? '¡ADIÓS, LUNES!' : '¡ZONA LIBRE!', V.w / 2, 96, PAL.lima, { a: 'c', e: 3, g: PAL.lim }); txt(g, J.modo === 'r' ? 'RETO DEL DÍA LOGRADO' : u ? 'EL PORTAL ESTABA ADENTRO' : M.L.sale || 'EL PORTAL SE VUELVE A ABRIR...', V.w / 2, 132, '#ffffff', { a: 'c' }); const h = nHojas(M.id); if (J.modo === 'h') txt(g, h === 3 ? 'ENCONTRASTE SUS 3 HOJAS DORADAS' : 'HOJAS DORADAS ' + h + ' DE 3', V.w / 2, 150, '#ffe98a', { a: 'c' }); }
  g.restore(); pintaModo();
}

/* ---------- pantallas ---------- */
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches; let fT = null;
const cieloP = oy => { g.drawImage(M.fondo[0][1], 0, 0, 1, 1, 0, 0, V.w, oy + 1); if (M.id !== 3 && M.id < 5) for (let i = 0; i < 40; i++) rr(g, i * 83 % V.w, i * 47 % (oy + 20), i % 6 ? 1 : 2, i % 6 ? 1 : 2, i % 4 ? '#ffffff' : PAL.cian); };
const cuadros = () => { rr(g, 0, 0, V.w, V.h, '#2A0B4A'); for (let j = 0; j * 32 < V.h; j++) for (let i = 0; i < 17; i++) if ((i + j) % 2) rr(g, i * 32 - (REDUCE ? 0 : J.t / 3 % 64), j * 32, 32, 32, '#36105c'); };
/* en celular, dos jugadores se juega con dos teléfonos (dos.html); solo donde esa página existe */
const DOSCEL = () => TACTIL && /(^|\.)github\.io$|^localhost$/.test(location.hostname);
function botonJ(x, y, w, h, i) { const a = J.op === i; rr(g, x, y, w, h, a ? (J.t % 50 < 36 ? PAL.mag : '#a8148c') : '#54208a'); txt(g, i ? '2 JUGADORES' : '1 JUGADOR', Math.round(x + w / 2), y + (h >> 1) - 3, '#ffffff', { a: 'c' }); }
function botonesP(x, y, w, h) { V.z = []; let X = x; [['LOGROS ' + LOG.l.length + '/' + LOGROS.length, 2, .43], ['ROPA', 4, .2], ['CÓMO JUGAR', 3, .37]].forEach(([t, k, p], i) => { const a = J.op === k, q = Math.floor(w * p) - 2; V.z.push([X, y, q, h]); V.zk = [2, 4, 3]; rr(g, X, y, q, h, a ? '#8a45d0' : '#54208a'); if (a) rr(g, X, y, q, 2, PAL.lima); txt(g, t, X + q / 2, y + (h >> 1) - 4, ['#ffe98a', PAL.cian, '#ffffff'][i], { a: 'c' }); X += q + 2; }); }
function tituloP() {
  if (!fT) fT = FONDOS[0](); const s = M, oy = -27, c = V.w / 2; M = { fondo: fT, t: J.t }; g.save(); g.translate(0, oy); fondos(REDUCE ? 200 : J.t * .5); g.restore(); M = s;
  for (let x = -(REDUCE ? 0 : J.t % 64); x < V.w; x += 64) g.drawImage(SUELO[0], x, oy + GY + 4);
  HID.forEach((h, i) => { const im = hero(h, REDUCE ? 'idle' : 'run', REDUCE ? 0 : (J.t / 5 + i * 2 | 0) % 8, i === 2 ? 'fu' : 'f'); g.drawImage(im, Math.round(c - 97 + i * 62 - HB.cx), oy + GY + 5 - HB.gy); });
  ponLogo('h', c, 3); const y = 108 + (REDUCE ? 0 : Math.round(Math.sin(J.t / 30))); g.globalAlpha = .6; rr(g, 0, 103, V.w, 25, PAL.tinta); g.globalAlpha = 1; txt(g, 'OPERACIÓN', c - 95, y, '#FF2BD6', { e: 2, g: '#ff9af0' }); txt(g, "PA'LLÁ", c + 25, y, '#7CFF3A', { e: 2, g: '#F6FF3D' });
  rr(g, 0, 207, V.w, 44, PAL.tinta); if (DOSCEL()) { botonJ(0, 207, c - 1, 17, 0); botonJ(c + 1, 207, c - 1, 17, 1); } else { rr(g, 0, 207, V.w, 17, J.op < 2 && J.t % 50 < 36 ? PAL.mag : '#a8148c'); txt(g, 'TOCA PARA JUGAR', c, 212, '#ffffff', { a: 'c' }); } botonesP(0, 225, V.w, 14); txt(g, 'RÉCORD ' + J.rec, 6, 242, '#ffd0f0'); txt(g, 'MAYORES DE 18 AÑOS', V.w - 6, 242, '#ffd0f0', { a: 'd' });
}
/* regresar un paso; en pausa y al continuar, sale al inicio */
const puedeAtras = () => ['modo', 'reto', 'ropa', 'sigue', 'dif', 'sel', 'logros', 'pausa', 'cont'].includes(J.est) || J.est === 'carta' && M.n === 0;
function atras() {
  if (!puedeAtras()) return; const e = J.est, mo = J.modo; if (e === 'pausa' || e === 'cont') return alInicio(); SND.fx('sel');
  if (e === 'sel' && J.duo && (J.listo[0] || J.listo[1])) { J.listo = [0, 0]; J.t = 0; return; } // primero libera a los personajes ya elegidos
  if (e === 'reto' || e === 'dif' || e === 'sigue') { abreModo(); J.opm = MODOS().indexOf(e === 'reto' ? 'r' : mo); } else J.est = e === 'sel' ? 'dif' : e === 'carta' ? 'sel' : 'titulo'; J.t = e === 'logros' || e === 'ropa' || e === 'modo' ? 3 : 0; if (e === 'carta') { M = null; SND.musica('titulo'); } J.listo = [0, 0]; mando(0); mando(1);
}
const xAtras = () => { if (!TACTIL) return 12; const r = vis.getBoundingClientRect(); return Math.max(12, Math.ceil((88 - r.left) * W / r.width)); }; // que no lo tapen los botones de la orilla
function botonAtras(x, y, t = '< ATRÁS', w = 62, h = 24) { V.b = [x, y, w, h]; rr(g, x - 1, y - 1, w + 2, h + 2, PAL.tinta); rr(g, x, y, w, h, '#54208a'); rr(g, x, y, w, 2, '#8a45d0'); txt(g, t, x + w / 2, y + (h >> 1) - 3, '#ffffff', { a: 'c' }); }
function dificultadP() {
  cuadros(); const c = V.w / 2; txt(g, 'ELIGE DIFICULTAD', c, 8, PAL.mag, { a: 'c', e: 2, g: PAL.lim }); V.z = [];
  DIFS.forEach((D, i) => {
    const x = 8, y = 32 + i * 68, w = V.w - 16, h = 60, a = J.dif === i; V.z.push([x, y, w, h]); rr(g, x - 2, y - 2, w + 4, h + 4, a ? D.c : PAL.tinta); rr(g, x, y, w, h, PAL.tinta); rr(g, x + 2, y + 2, 60, h - 4, a ? '#6a1f8a' : '#3a1560');
    const im = bicho(D.b, a && !REDUCE ? (J.t / 7 | 0) % 4 : 0), e = Math.min(1, 54 / im.width, 52 / im.height); g.drawImage(im, Math.round(x + 32 - im.width * e / 2), Math.round(y + 56 - im.height * e), Math.round(im.width * e), Math.round(im.height * e));
    txt(g, D.n, x + 70, y + 5, D.c, { e: 2 }); txt(g, 'VIDAS ' + D.vi, x + w - 6, y + 4, PAL.cian, { a: 'd' }); txt(g, 'PUNTOS X' + D.pts, x + w - 6, y + 14, PAL.cian, { a: 'd' }); D.d.forEach((l, k) => txt(g, l, x + 70, y + 26 + k * 11, a ? '#ffffff' : '#d8c0f0'));
  });
  botonAtras(6, 231, '< ATRÁS', 62, 19); txt(g, 'TOCA UNA, O PALANCA Y SALTO', 170, 238, '#ffffff', { a: 'c' });
}
function seleccionP() { // un personaje a la vez
  cuadros(); const c = V.w / 2, i = J.sel[0], h = HID[i], D = HEROES[h], x = 32, w = 206, y = 30; txt(g, 'ELIGE PERSONAJE', c, 7, PAL.mag, { a: 'c', e: 2, g: PAL.lim }); V.z = [[0, 26, 28, 200], [V.w - 28, 26, 28, 200], [x, y, w, 194]];
  rr(g, x - 2, y - 2, w + 4, 198, PAL.lima); rr(g, x, y, w, 194, PAL.tinta); rr(g, x + 2, y + 2, w - 4, 88, ['#c81e8a', '#2a7ad8', '#1f8a6a', '#c84a2a'][i]); for (let k = 0; k < 5; k++) rr(g, x + 2, y + 10 + k * 17, w - 4, 6, ['#a81a7a', '#2468b8', '#1a7458', '#a83c24'][i]);
  if (RETR[h].complete) g.drawImage(RETR[h], x + 10, y + 10); g.drawImage(hero(h, REDUCE ? 'idle' : 'run', REDUCE ? 0 : (J.t / 5 | 0) % 8, 'f'), x + 106, y + 2);
  txt(g, D.n, c, y + (D.ap ? 91 : 98), '#ffffff', { a: 'c', e: 2 }); (D.ap || [D.lema]).forEach((l, k) => txt(g, l, c, y + (D.ap ? 109 : 118) + k * 10, D.ap ? '#ffd9b0' : '#d8b0f0', { a: 'c' }));
  ['VEL', 'ATQ', 'RES'].forEach((t, k) => { const X = x + 10 + k * 65; const Y = y + (D.ap ? 142 : 136); txt(g, t, X, Y, '#ffffff'); for (let q = 0; q < 5; q++) rr(g, X + 22 + q * 6, Y + 1, 5, 6, q < D.st[k] ? [PAL.cian, PAL.nar, '#ff4f8a'][k] : '#3a1a5a'); });
  txt(g, D.arma, c, y + 156, PAL.lim, { a: 'c' }); txt(g, '★ ' + D.esp, c, y + 171, PAL.lima, { a: 'c' }); for (let k = 0; k < 4; k++) rr(g, c - 17 + k * 10, y + 185, 5, 5, k === i ? PAL.lima : '#5a3a7a');
  for (const d of [-1, 1]) { const X = d < 0 ? 15 : V.w - 15, o = REDUCE ? 0 : J.t % 40 < 20 ? d : 0; g.fillStyle = PAL.lima; g.beginPath(); g.moveTo(X + d * 8 + o, 126); g.lineTo(X - d * 6 + o, 114); g.lineTo(X - d * 6 + o, 138); g.fill(); }
  botonAtras(6, 231, '< ATRÁS', 62, 19); txt(g, 'TÓCALO, O PRESIONA A', 170, 238, '#ffffff', { a: 'c' });
}
function cartaP() {
  const c = V.w / 2; rr(g, 0, 0, V.w, V.h, PAL.tinta); g.save(); g.beginPath(); g.rect(0, 24, V.w, 104); g.clip(); g.translate(0, -74); fondos(J.t * .8); g.restore(); rr(g, 0, 22, V.w, 3, PAL.mag); rr(g, 0, 127, V.w, 3, PAL.lima);
  txt(g, 'MISIÓN ' + (M.n + 1) + ' · ' + DF().n, c, 8, '#ffffff', { a: 'c' }); { const l = M.L.n.length > 21 ? [M.L.c, M.L.n.slice(M.L.c.length + 1)] : [M.L.n]; l.forEach((t, i) => txt(g, t, c, l.length > 1 ? 48 + i * 21 : 58, PAL.lim, { a: 'c', e: M.L.n.length * 18 > V.w - 12 ? 2 : 3, g: '#ffffff' })); } placa(c, 94); txt(g, M.L.sub, c, 94, '#ffffff', { a: 'c' });
  rr(g, c - 41, 136, 82, 82, '#1f8a6a'); if (RETR.gomini.complete) g.drawImage(RETR.gomini, c - 40, 137); let n = J.t * .7 | 0; M.L.d.forEach((l, i) => { txt(g, l.slice(0, Math.max(0, n)), c, 224 + i * 13, i ? '#ffffff' : PAL.lima, { a: 'c' }); n -= l.length; }); if (J.t % 50 < 32) txt(g, 'TOCA PARA SEGUIR >', c + 24, 267, PAL.mag, { a: 'c' }); V.z = []; if (puedeAtras()) botonAtras(6, 257, '< ATRÁS', 62, 20);
}
function titulo() {
  if (V.p) return tituloP();
  if (!fT) fT = FONDOS[0](); const s = M; M = { fondo: fT, t: J.t }; fondos(REDUCE ? 200 : J.t * .5); M = s; for (let x = -(J.t * 1 % 64); x < W; x += 64) g.drawImage(SUELO[0], x, GY + 4);
  HID.forEach((h, i) => { const x = 96 + i * 92; const im = hero(h, REDUCE ? 'idle' : 'run', REDUCE ? 0 : (J.t / 5 + i * 2 | 0) % 8, i === 2 ? 'fu' : 'f'); g.drawImage(im, x - HB.cx, GY + 5 - HB.gy); });
  const y = 115 + (REDUCE ? 0 : Math.round(Math.sin(J.t / 30))), z = W / 2 - 95; txt(g, 'OPERACIÓN', z, y, '#FF2BD6', { e: 2, g: '#ff9af0' }); txt(g, "PA'LLÁ", z + 120, y, '#7CFF3A', { e: 2, g: '#F6FF3D' });
  const d2 = DOSCEL(); rr(g, W / 2 - (d2 ? 114 : 60), 137, d2 ? 228 : 120, 34, PAL.tinta); rr(g, 0, H - 18, W, 18, PAL.tinta); if (d2) { botonJ(W / 2 - 112, 139, 111, 30, 0); botonJ(W / 2 + 1, 139, 111, 30, 1); } else if (TACTIL) { if (J.t % 50 < 36) txt(g, 'TOCA PARA JUGAR', W / 2, 150, PAL.lim, { a: 'c' }); } else ['1 JUGADOR', '2 JUGADORES'].forEach((t, i) => { const yy = 143 + i * 16, a = J.op === i; if (a) rr(g, W / 2 - 58, yy - 4, 116, 14, '#5a1a8a'); txt(g, (a ? '> ' : '') + t + (a ? ' <' : ''), W / 2, yy, a ? PAL.lim : '#ffffff', { a: 'c' }); });
  ponLogo('h', W / 2, 3); txt(g, 'RÉCORD ' + J.rec, 8, H - 13, '#ffd0f0'); txt(g, 'PARA MAYORES DE 18 AÑOS', W - 8, H - 13, '#ffd0f0', { a: 'd' }); botonesP(100, H - 18, 222, 18);
}
function dificultad() {
  if (V.p) return dificultadP(); V.z = [];
  rr(g, 0, 0, W, H, '#2A0B4A'); for (let j = 0; j < 10; j++) for (let i = 0; i < 17; i++) if ((i + j) % 2) rr(g, i * 32 - (REDUCE ? 0 : J.t / 3 % 64), j * 32, 32, 32, '#36105c'); txt(g, 'ELIGE DIFICULTAD', W / 2, 14, PAL.mag, { a: 'c', e: 2, g: PAL.lim });
  DIFS.forEach((D, i) => {
    const x = 12 + i * 154, y = 44, a = J.dif === i; V.z.push([x, y, 148, 182]); rr(g, x - 2, y - 2, 152, 186, a ? D.c : PAL.tinta); rr(g, x, y, 148, 182, PAL.tinta); rr(g, x + 2, y + 2, 144, 80, a ? '#6a1f8a' : '#3a1560');
    const im = bicho(D.b, a && !REDUCE ? (J.t / 7 | 0) % 4 : 0), e = i === 2 ? 1 : 1.5; g.globalAlpha = .4; rr(g, x + 50, y + 74, 48, 4, PAL.tinta); g.globalAlpha = 1; g.drawImage(im, Math.round(x + 74 - im.width * e / 2), Math.round(y + 78 - im.height * e), im.width * e, im.height * e);
    txt(g, D.n, x + 74, y + 92, a ? D.c : '#c8a8e8', { a: 'c', e: 2 }); D.d.forEach((l, k) => txt(g, l, x + 74, y + 118 + k * 13, a ? '#ffffff' : '#c8a8e8', { a: 'c' })); txt(g, 'VIDAS ' + D.vi + '   PUNTOS X' + D.pts, x + 74, y + 166, a ? PAL.cian : '#c8a8e8', { a: 'c' });
  }); txt(g, TACTIL ? 'TOCA UNA DIFICULTAD' : J.duo ? 'J1: A/D Y F    J2: FLECHAS Y I' : 'FLECHAS PARA MOVER · ENTER O J PARA ELEGIR', W / 2, 247, '#ffffff', { a: 'c' }); botonAtras(xAtras(), 9);
}
function seleccion() {
  if (V.p) return seleccionP();
  cuadros(); V.z = []; const c = V.w / 2, sx = V.p ? Math.round(c - 116) : 12, sy = V.p ? Math.round((V.h - 428) / 2) + 26 : 40; txt(g, J.duo ? 'ELIJAN PERSONAJE' : 'ELIGE PERSONAJE', c, V.p ? sy - 24 : 12, PAL.mag, { a: 'c', e: 2, g: PAL.lim });
  HID.forEach((h, i) => {
    const x = sx + (V.p ? (i % 2) * 122 : i * 116), D = HEROES[h], a = J.sel[0] === i, b = J.duo && J.sel[1] === i, y = sy + (V.p && i > 1 ? 198 : 0); V.z.push([x, y, 108, 188]); const cb = a ? PAL.lima : b ? PAL.cian : '#6a2a9a'; rr(g, x - 2, y - 2, 112, 192, a || b ? cb : PAL.tinta); rr(g, x, y, 108, 188, PAL.tinta); rr(g, x + 2, y + 2, 104, 82, ['#c81e8a', '#2a7ad8', '#1f8a6a', '#c84a2a'][i]); for (let k = 0; k < 5; k++) rr(g, x + 2, y + 10 + k * 16, 104, 5, ['#a81a7a', '#2468b8', '#1a7458', '#a83c24'][i]);
    if (RETR[h].complete) g.drawImage(RETR[h], x + 14, y + 4); txt(g, D.n, x + 54, y + 87, '#ffffff', { a: 'c' }); const im = hero(h, a || b ? 'run' : 'idle', a || b ? (J.t / 5 | 0) % 8 : 0, 'f'); g.drawImage(im, x - 14, y + 79);
    ['VEL', 'ATQ', 'RES'].forEach((t, k) => { txt(g, t, x + 58, y + 110 + k * 13, '#d8b0f0'); for (let q = 0; q < 5; q++) rr(g, x + 79 + q * 5, y + 111 + k * 13, 4, 5, q < D.st[k] ? [PAL.cian, PAL.nar, '#ff4f8a'][k] : '#3a1a5a'); }); txt(g, D.arma, x + 54, y + 167, PAL.lim, { a: 'c' }); txt(g, '★ ' + D.esp, x + 54, y + 178, PAL.lima, { a: 'c' });
    if (a) txt(g, J.listo[0] ? '¡LISTO!' : J.duo ? 'J1' : '', x + 6, y + 5, PAL.lima); if (b) txt(g, J.listo[1] ? '¡LISTO!' : 'J2', x + 102, y + 5, PAL.cian, { a: 'd' });
  }); txt(g, TACTIL ? 'TOCA UN PERSONAJE PARA EMPEZAR' : J.duo ? 'J1: A/D Y F    J2: FLECHAS Y I' : HID.some(h => ropaDe(h).length > 1) ? 'FLECHAS: PERSONAJE Y ROPA · ENTER PARA ELEGIR' : 'FLECHAS PARA MOVER · ENTER O J PARA ELEGIR', c, 257, '#ffffff', { a: 'c' }); botonAtras(xAtras(), 8);
  const k = [0, 1].find(i => (i === 0 || J.duo) && HEROES[HID[J.sel[i]]].ap); if (k !== undefined) { const D = HEROES[HID[J.sel[k]]]; [D.n + ' ' + D.ap[0], D.ap[1] + ' ' + D.ap[2]].forEach((l, i) => txt(g, l, c, 233 + i * 11, '#ffd9b0', { a: 'c' })); } // nombre completo
}
function carta() {
  if (V.p) return cartaP();
  rr(g, 0, 0, W, H, PAL.tinta); g.save(); g.beginPath(); g.rect(0, 40, W, 116); g.clip(); g.translate(0, -60); fondos(J.t * .8); g.restore(); rr(g, 0, 38, W, 3, PAL.mag); rr(g, 0, 155, W, 3, PAL.lima);
  txt(g, 'MISIÓN ' + (M.n + 1) + ' · ' + DF().n, W / 2, 14, '#ffffff', { a: 'c' }); txt(g, M.L.n, W / 2, 78, PAL.lim, { a: 'c', e: M.L.n.length > 19 ? 3 : 4, g: '#ffffff' }); placa(W / 2, 120); txt(g, M.L.sub, W / 2, 120, '#ffffff', { a: 'c' });
  rr(g, 24, 170, 82, 82, '#1f8a6a'); if (RETR.gomini.complete) g.drawImage(RETR.gomini, 25, 171); let n = J.t * .7 | 0; M.L.d.forEach((l, i) => { txt(g, l.slice(0, Math.max(0, n)), 120, 184 + i * 17, i ? '#ffffff' : PAL.lima); n -= l.length; }); if (J.t % 50 < 32) txt(g, TACTIL ? 'TOCA PARA SEGUIR >' : 'ENTER >', W - 12, 250, PAL.mag, { a: 'd' }); V.z = []; if (puedeAtras()) botonAtras(xAtras(), 7);
}
/* final: cruce del portal, desenlace por personaje, créditos y puntos */
const DESEN = {
  dana: ["EN PA'LLÁ SÍ HABÍA TACOS.", 'PIDIÓ DIEZ.', 'TE GUARDÓ UNO.'],
  pug: ['ENCONTRÓ SU PELOTA PERDIDA.', 'LA BUSCÓ DURANTE AÑOS.', 'YA NO SE LA PRESTA A NADIE.'],
  gomini: ['ABRIÓ EL PORTAL A LA PRIMERA.', 'NADIE SABE CÓMO LO HIZO.', 'ÉL TAMPOCO.'],
  copi: ['LLEGÓ EN PRIMER LUGAR.', 'NADIE MÁS ESTABA CORRIENDO.', 'EN EL TROFEO NO CUPO SU NOMBRE.']
};
const ELENCO = [['reloj', 'DESPERTADOR', 'POR FIN SE CALLÓ'], ['aviso', 'NOTIFICACIÓN', 'AHORA ESTÁ EN SILENCIO'], ['bocina', 'BOCINA ESCANDALOSA', 'LOS VECINOS LO AGRADECEN'], ['nube', 'NUBE GRIS', 'YA SALIÓ EL SOL'], ['impresora', 'IMPRESORA', 'SE LE ATORÓ EL PAPEL'], ['semaforo', 'SEMÁFORO', 'POR FIN SE PUSO EN VERDE'], ['mareo', 'GLOBO DEL MAREO', 'TODO DEJÓ DE GIRAR'], ['checador', 'RELOJ CHECADOR', 'HOY SALIÓ TEMPRANO'], ['archivero', 'ARCHIVERO', 'CASO CERRADO'], ['mosco', 'MOSCO', 'YA PUEDES DORMIR'], ['sombrilla', 'SOMBRILLA', 'SE LA LLEVÓ EL VIENTO'], ['maleta', 'MALETA', 'LLEGÓ A OTRO AEROPUERTO'], ['memo', 'AVIÓN DE MEMORÁNDUM', 'NADIE LO LEYÓ'], ['correo', 'CORREO URGENTE', 'NO ERA URGENTE'], ['dron', 'DRON VIGILANTE', 'SE QUEDÓ SIN PILA'], ['patin', 'PATÍN CON PRISA', 'LLEGÓ TARDE DE TODOS MODOS'], ['camion', 'PAQUETE GIGANTE', 'ENTREGADO CON EL VECINO'], ['van', 'CAMIONETA DE NOTICIAS', 'HOY NO HUBO NOTA'], ['heli', 'HELICÓPTERO CHISMOSO', 'POR FIN ATERRIZÓ'], ['aspira', 'ASPIRADORA SIN RUMBO', 'SE LE LLENÓ LA BOLSA'], ['alarma', 'ALARMA', 'CINCO MINUTOS MÁS'], ['satelito', 'MINISATÉLITE', 'PERDIÓ LA SEÑAL'], ['chatarra', 'CHATARRA ESPACIAL', 'YA SE RECICLÓ'], ['mochila', 'MOCHILA ESTORBOSA', 'YA VIAJA AL FRENTE'], ['torni', 'TORNIQUETE NECIO', 'POR FIN DEJÓ PASAR'], ['cubeta', 'CUBETA AGUAFIESTAS', 'SE LE ACABÓ EL AGUA']];
const JEFEL = [['EL DESPERTADOR GIGANTE', 'POSPUESTO PARA SIEMPRE', () => jefeDespertador(2)], ['EL CARRUSEL', 'YA NO DA VUELTAS', () => jefeCarrusel(0)], ['LA CASETA', 'AHORA EL PASO ES GRATIS', () => jefeCaseta(2)], ['LA ENVASADORA', 'APAGADA Y DESCONECTADA', () => jefeMaq(0)], ['EL JEFE DE TURNO', 'SE FUE DE VACACIONES', () => jefeTurno(2)], ['LA TORMENTA', 'QUEDÓ EN LLOVIZNA', () => jefeTormenta(2)], ['LA TORRE DE OFICINAS', 'YA TODOS SE FUERON A CASA', () => jefeTorre(2)], ['EL SATÉLITE CHISMOSO', 'NADIE LE CREYÓ', () => jefeSat(2)], ['LA CRUDA', 'SE LE QUITÓ CON UN CALDITO', () => jefeCruda(0)], ['EL LUNES', 'YA ES VIERNES', () => jefeLunes(2)], ['EL GUARDIÁN DEL PORTAL', 'ESE SÍ NOS DEJÓ PASAR', () => jefeGuardian(1)]];
const RUEDA = 230 + ELENCO.length * 62 + JEFEL.length * 176 + 200;
function iniFinal() {
  const ids = J.duo ? J.sel : [J.sel[0]]; logro('fin'); if (J.dif === 2) logro('pica'); ids.forEach(i => { if (!LOG.p.includes(HID[i])) LOG.p.push(HID[i]); }); guardaLog(); if (HID.every(h => LOG.p.includes(h))) logro('equipo'); J.est = 'final'; J.t = 0; J.fin = [{ k: 'cruce', d: 640 }, ...[...new Set(ids)].map(i => ({ k: 'pers', h: HID[i], d: 560 })), { k: 'cred', d: RUEDA + 60 }, { k: 'fin' }];
  J.fila = [...HID.filter((h, i) => !ids.includes(i)), ...[...new Set(ids)].map(i => HID[i])]; M.fondo = FONDOS[3](); SND.musica('fin');
}
const sale = i => 190 + i * 62, PX = 292;
function pasoCruce(t) { if (t === 70) SND.fx('esp'); J.fila.forEach((h, i) => { if (t === sale(i) + Math.ceil((PX - 150 + i * 34) / 2.2)) SND.fx('estrella'); }); if (t === 30) SND.fx('sello'); }
function portal(x, y, k, e = 1) { for (let i = 5; i >= 0; i--) { g.fillStyle = [PAL.tinta, '#1a5a2a', '#3ab83a', PAL.lima, '#b0ff80', '#e0ffc0'][i]; g.beginPath(); g.ellipse(x, y, (8 + i * 8) * k * e, (14 + i * 11) * k * e, Math.sin(J.t / 20 + i) * .12, 0, 7); g.fill(); } }
function globo(q, t, c) { const x = 16; if (V.p) { rr(g, 0, 232, W, 90, PAL.tinta); rr(g, 0, 232, W, 2, c); g.save(); g.translate(56, 244); g.scale(1.6, 1.6); txt(g, q, 0, 0, c); txt(g, t, 0, 15, '#ffffff'); g.restore(); return; } rr(g, 0, 232, W, 38, PAL.tinta); rr(g, 0, 232, W, 2, c); txt(g, q, x, 239, c); txt(g, t, x, 254, '#ffffff'); }
const velo = a => { g.globalAlpha = a; rr(g, 0, 0, W, H, '#1b0633'); g.globalAlpha = 1; };
function cruce() {
  const t = J.t; fondos(120); velo(VELO); for (let x = 0; x < W; x += 64) g.drawImage(SUELO[3], 0, 0, 64, 50, x, GY - 6, 64, 50);
  const gy = GY - 5, jy = Math.round(Math.sin(t / 30) * 4); g.drawImage(jefeGuardian(t < 190 ? 1 : 0), 356, 78 + jy); if (t > 62) portal(PX, 158, Math.min(1, (t - 62) / 40));
  J.fila.forEach((h, i) => {
    const x0 = 150 - i * 34, s = sale(i), x = x0 + Math.max(0, t - s) * 2.2, d = x - PX; if (d > 26) return; const e = d > 0 ? Math.max(.05, 1 - d / 26) : 1, corre = t > s, im = hero(h, corre ? (d > -34 ? 'jump' : 'run') : 'idle', corre && d <= -34 ? (t * .44 | 0) % 8 : (t / 24 + i | 0) % 2, h === 'gomini' && t > 50 && t < 130 ? 'fu' : 'f');
    g.save(); g.translate(Math.min(x, PX), gy - Math.max(0, d + 34) * .7); g.scale(e, e); g.drawImage(im, -HB.cx, -HB.gy); g.restore();
  });
  if (t > 24 && t < 62) { txt(g, 'APROBADO', 240, 92, PAL.lima, { a: 'c', e: 4, g: PAL.lim }); }
  if (t < 62) globo('EL GUARDIÁN', 'TRÁMITE APROBADO. PASEN. NO EMPUJEN.', PAL.cian); else if (t < 180) globo('EL GRAN GOMINI', "¡GOMI, GOMI... PA'LLÁ!", PAL.lima); else if (t < 470) globo('EL GUARDIÁN', 'DE UNO EN UNO, POR FAVOR. ¡SIN CORRER!', PAL.cian); else globo('EL GUARDIÁN', '...SE LLEVARON MI PLUMA.', PAL.cian);
  if (t > 600) velo(Math.min(1, (t - 600) / 38));
}
let playa = null;
function pintaPlaya() {
  if (!playa) {
    playa = document.createElement('canvas'); playa.width = W; playa.height = 196; const c = playa.getContext('2d'), R = (x, y, w, h, k) => { c.fillStyle = k; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    ['#160a3e', '#24105a', '#3a1674', '#5a1c86', '#852490', '#b83292', '#e0508c'].forEach((k, i) => R(0, i * 18, W, 18, k)); for (let i = 0; i < 70; i++) R(i * 97 % W, i * 41 % 74, i % 5 ? 1 : 2, i % 5 ? 1 : 2, i % 3 ? '#ffffff' : PAL.cian);
    c.fillStyle = '#ffb25a'; for (let y = -34; y < 34; y++) { if (y > 4 && (y - 4) % 8 < 2) continue; const w = Math.sqrt(34 * 34 - y * y); R(300 - w, 110 + y, w * 2, 1, y < -8 ? '#ffe27a' : '#ffb25a'); }
    R(0, 124, W, 40, '#1a2a78'); for (let i = 0; i < 46; i++) R(i * 71 % W, 127 + i * 13 % 34, 10 + i % 4 * 6, 1, i % 3 ? '#3a5ad0' : PAL.cian); for (let y = 0; y < 34; y += 4) R(300 - 26 + y * .5 + (y % 8 ? 5 : 0), 126 + y, 52 - y, 2, '#ffb25a');
    R(0, 160, W, 36, '#7a3a8c'); R(0, 160, W, 3, '#ffd0f0'); R(0, 163, W, 3, '#a85aac'); for (let i = 0; i < 60; i++) R(i * 53 % W, 170 + i * 17 % 26, 2, 1, i % 2 ? '#9a56a8' : '#5e2a74');
    for (const [x, a, h] of [[24, 1, 104], [448, -1, 122]]) { for (let y = 0; y < h; y += 4) R(x + a * (y / 15) ** 2 * .35, 172 - y, 7 - y / 40, 4, y % 8 ? '#3a1450' : '#54206c'); const tx = x + a * (h / 15) ** 2 * .35 + 3, ty = 172 - h; for (let k = 0; k < 7; k++) { const an = -Math.PI * (k / 6) * 1.1 + .15; for (let q = 0; q < 34; q++) R(tx + Math.cos(an) * q, ty + Math.sin(an) * q * .6 + q * q * .022, 4, 4 + (q % 4 ? 0 : 4), q % 4 < 2 ? '#1f8a5a' : '#146044'); } }
  }
  g.drawImage(playa, 0, 0);
}
function personal(h) {
  const t = J.t, gy = 184; rr(g, 0, 0, W, H, PAL.tinta); pintaPlaya(); const bota = REDUCE ? 0 : Math.abs(Math.sin(t / 16));
  if (h === 'dana') { rr(g, 262, 84, 130, 100, PAL.tinta); rr(g, 264, 86, 126, 16, PAL.mag); txt(g, "TACOS PA'LLÁ", 327, 91, '#ffffff', { a: 'c' }); rr(g, 268, 104, 118, 38, '#ffb25a'); for (let i = 0; i < 9; i++) rr(g, 264 + i * 14, 102, 14, 9, i % 2 ? '#ffffff' : '#e8265a'); rr(g, 264, 142, 126, 40, '#1f8a8a'); rr(g, 260, 140, 134, 5, '#fff4dc'); for (let i = 0; i < 4; i++) g.drawImage(obj('taco'), 270 + i * 28, 118); for (let i = 0; i < 6; i++) g.drawImage(obj('taco'), 196 + (i % 3) * 18 + (i > 2 ? 9 : 0) - (i > 4 ? 0 : 0), 162 - (i > 2 ? 14 : 0) + 0); }
  if (h === 'gomini') { portal(320, 116, Math.min(1, t / 40), 1.05); const q = t % 110; if (q < 70) { for (let i = 0; i < 3; i++) if (q > i * 14) { g.strokeStyle = PAL.lim; g.lineWidth = 2; g.beginPath(); g.arc(196, 92, 8 + i * 7, -.7, .7); g.stroke(); } } }
  if (h === 'copi') { const x = 232, y = 184, T = PAL.tinta; for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) rr(g, 262 + i * 13, 58 + j * 8, 13, 8, (i + j) % 2 ? '#ffffff' : T); rr(g, 258, 56, 4, 128, '#cfd8e6'); rr(g, 379, 56, 4, 128, '#cfd8e6'); // meta y auto
    rr(g, x + 6, y - 34, 112, 24, T); rr(g, x + 8, y - 32, 108, 20, '#ff7a1a'); rr(g, x + 8, y - 32, 108, 4, '#ffc061'); rr(g, x + 30, y - 50, 50, 18, T); rr(g, x + 33, y - 47, 44, 15, '#9ae8ff'); rr(g, x + 53, y - 47, 4, 15, T); rr(g, x + 48, y - 32, 14, 20, '#fff0d0'); rr(g, x + 110, y - 28, 8, 6, '#F6FF3D'); rr(g, x, y - 46, 26, 5, T); rr(g, x + 10, y - 42, 5, 10, T); for (const q of [28, 94]) llanta(x + q, y - 11, 12, REDUCE ? 0 : t / 9); }
  const im = hero(h, 'idle', REDUCE ? 0 : (t / 24 | 0) % 2, 'f'); g.globalAlpha = .4; rr(g, 104, gy - 1, 60, 5, '#1b0633'); g.globalAlpha = 1; g.drawImage(im, 132 - HB.cx * 2, gy - HB.gy * 2 + 2, im.width * 2, im.height * 2);
  if (h === 'pug') { const x = 268, y = gy - 11 - bota * 84; g.globalAlpha = .4; rr(g, x - 12, gy - 1, 24, 4, '#1b0633'); g.globalAlpha = 1; g.fillStyle = PAL.tinta; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); g.fillStyle = '#d8ff3a'; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.arc(x - 12, y, 10, -.8, .8); g.stroke(); g.beginPath(); g.arc(x + 12, y, 10, 2.3, 3.9); g.stroke(); }
  const px = V.p ? 90 : 0;
  rr(g, 0, 196, W, 74, PAL.tinta); rr(g, 0, 196, W, 2, PAL.mag); rr(g, px + 10, 201, 66, 66, '#8a1a7a'); if (RETR[h].complete) g.drawImage(RETR[h], px + 11, 202, 64, 64); txt(g, HEROES[h].n, px + 88, 204, PAL.lima);
  let n = t * .8 | 0; DESEN[h].forEach((l, i) => { txt(g, l.slice(0, Math.max(0, n)), px + 88, 219 + i * 14, '#ffffff'); n -= l.length; }); if (t > 130 && t % 50 < 32) txt(g, '>', V.p ? px + 334 : W - 12, 254, PAL.mag, { a: 'd' }); if (t < 24) velo(1 - t / 24);
}
function creditos() {
  const k0 = V.p ? 0 : 70; if (V.p) rr(g, 0, 0, V.w, V.h, '#1b0633'); else
  { fondos(200); velo(.8); } let y = V.h - J.t * 1.0 - 0; const ve = (y0, h) => y0 < V.h && y0 + h > 0;
  txt(g, 'ADIÓS, MALA VIBRA', V.w / 2, y + 10, PAL.lima, { a: 'c', e: 3, g: PAL.lim }); txt(g, 'TODO LO QUE DEJASTE ATRÁS', V.w / 2, y + 44, '#ffffff', { a: 'c' }); y += 84;
  ELENCO.forEach(([t, n, d]) => { if (ve(y, 74)) { const im = bicho(t, (J.t / 8 | 0) % (t === 'impresora' || t === 'bocina' || t === 'semaforo' || t === 'sombrilla' || t === 'maleta' ? 1 : 4)); g.drawImage(im, Math.round(k0 + 50 - im.width / 2), Math.round(y + 54 - im.height)); txt(g, n, k0 + 110, y + 20, PAL.lim); txt(g, d, k0 + 110, y + 34, '#ffffff'); txt(g, 'X ' + (J.k[t] || 0), V.p ? 288 : 420, y + 27, PAL.mag, { e: 2 }); } y += 62; }); y += 14;
  JEFEL.forEach(([n, d, f]) => { if (ve(y, 176)) { const im = f(), k = Math.min(1, 140 / im.height), h = im.height * k; g.drawImage(im, Math.round(k0 + 50 - im.width * k / 2), Math.round(y + 156 - h), Math.round(im.width * k), Math.round(h)); txt(g, n, k0 + 150, y + 84, PAL.mag); txt(g, d, k0 + 150, y + 100, '#ffffff'); } y += 176; });
  { const n = Math.min(JAULAS, J.res || 0); txt(g, 'COMIDA RESCATADA', V.w / 2, y + 30, PAL.lim, { a: 'c' }); ['taco', 'hamb', 'pizza', 'refres', 'dona', 'rafaga', 'chile'].forEach((k, i) => g.drawImage(obj(k), Math.round(V.w / 2 - 115 + i * 34), Math.round(y + 44 + Math.sin(J.t / 9 + i) * 2))); txt(g, n + ' DE ' + JAULAS, V.w / 2, y + 80, PAL.mag, { a: 'c', e: 2 }); y += 110; }
  txt(g, 'UN JUEGO DE CALIFORNIA LEAF', V.w / 2, y + 40, PAL.lima, { a: 'c', e: 2, g: PAL.lim }); txt(g, 'GRACIAS POR JUGAR', V.w / 2, y + 68, '#ffffff', { a: 'c' });
  if (J.t < 160) txt(g, TACTIL ? 'TOCA PARA SALTAR' : 'ENTER PARA SALTAR', V.w - 8, 8, '#d8b0f0', { a: 'd' });
}
function final() {
  const f = J.fin[0]; if (f.k === 'cred') return creditos(); if (V.p) { rr(g, 0, 0, V.w, V.h, PAL.tinta); g.save(); g.translate(f.k === 'cruce' ? -40 : f.k === 'pers' ? -90 : -70, Math.round((V.h - H) / 2)); }
  if (f.k === 'cruce') cruce(); else if (f.k === 'pers') personal(f.h); else llegada(); if (V.p) g.restore();
}
function llegada() {
  fondos(J.t * .3); velo(.2); for (let x = 0; x < W; x += 64) g.drawImage(SUELO[0], x, GY + 4); portal(W / 2, 158, Math.min(1, J.t / 60));
  HID.forEach((h, i) => { const im = hero(h, 'idle', (J.t / 24 + i | 0) % 2, i % 2 ? 'fu' : 'u'), x = [110, 165, 315, 370][i]; g.save(); g.translate(x, GY + 5); g.scale(i > 1 ? -1 : 1, 1); g.drawImage(im, -HB.cx, -HB.gy); g.restore(); });
  txt(g, '¡LLEGAMOS!', W / 2, 18, PAL.lima, { a: 'c', e: 4, g: PAL.lim }); txt(g, 'SIN MALA VIBRA Y CON LA COMIDA A SALVO.', W / 2, 60, '#ffffff', { a: 'c' }); txt(g, DF().n + '   PUNTOS ' + J.pts + '   RÉCORD ' + J.rec, W / 2, 76, PAL.lim, { a: 'c' }); botonPresume(W / 2 - 60, 92, 120, 22, V.p ? -70 : 0, V.p ? Math.round((V.h - H) / 2) : 0); if (J.t > 60 && J.t % 50 < 32) txt(g, TACTIL ? 'TOCA PARA VOLVER' : 'ENTER PARA VOLVER', W / 2, H - 13, '#ffffff', { a: 'c' });
}
const tapa = (a, t, s, c = PAL.mag) => { g.globalAlpha = a; rr(g, 0, 0, V.w, V.h, '#1b0633'); g.globalAlpha = 1; txt(g, t, V.w / 2, 84, c, { a: 'c', e: 4, g: PAL.lim }); s.forEach((l, i) => txt(g, l, V.w / 2, 136 + i * 16, '#ffffff', { a: 'c' })); };

function aSel() { try { localStorage.setItem('palla-dif', J.dif); } catch (e) { } J.est = 'sel'; J.t = 0; J.listo = [0, 0]; SND.fx('ok'); mando(0); if (J.duo) mando(1); }
function empieza() { if (!vistoT) return iniTuto(); if (J.modo === 'r') return iniReto(); if (J.modo === 's') return iniSinfin(); J.ar = null; J.pts = J.mon = 0; J.k = {}; J.res = 0; J.int = 0; J.intN = -1; J.racha = 0; J.ra = new Set(); M = null; cargaNivel(0); J.est = 'carta'; J.t = 0; SND.fx('ok'); }
function alInicio() { // a media partida pide confirmar
  if (J.est === 'titulo') { J.op = 0; NUE.Enter = 1; } else if (J.est === 'carta' || J.est === 'juego' && !M.tut || J.est === 'pausa' && !J.sal && !M.tut) { J.est = 'pausa'; J.sal = 1; SND.musica(null); SND.fx('sel'); } else { sueltaReto(); J.modo = 'h'; J.est = 'titulo'; J.t = 0; J.sal = 0; J.listo = [0, 0]; M = null; fT = null; SND.fx('ok'); }
}
function pausa(f) { J.sal = 0; if (J.est === 'juego') { J.est = 'pausa'; SND.musica(null); } else if (J.est === 'pausa' && !f) { J.est = 'juego'; SND.musica(M.fin ? M.fin < 130 ? null : 'victoria' : M.jefe ? M.jefe.bk ? 'furia' : 'jefe' : M.avisa > 0 ? null : 'n' + M.id, true); } }
function menu() { // un paso de menús
  if (cajaT) return; J.t++; const ent = NUE.Enter || NUE.NumpadEnter, c1 = mando(0), c2 = J.duo ? mando(1) : null; if (NUE.Backspace || NUE.Escape && J.est !== 'pausa' && J.est !== 'cont' || TACTIL && c1.n.fu && ['modo', 'reto', 'ropa', 'sigue', 'dif', 'sel', 'logros'].includes(J.est)) return atras(); // en la consola, B regresa
  if (sePresume() && c1.n.es) return presume();
  const ok = ent || c1.n.fu || c1.n.sa || c1.n.st;
  if (J.est === 'titulo') {
    if (J.t === 2) SND.musica('titulo'); const m = (c1.n.ab || NUE.ArrowDown ? 1 : 0) - (c1.n.ar || NUE.ArrowUp ? 1 : 0), O = TACTIL && !DOSCEL() ? [0, 2, 4, 3] : [0, 1, 2, 4, 3]; if (m) { J.op = O[(O.indexOf(J.op) + m + O.length) % O.length]; SND.fx('sel'); }
    if (ok && J.op === 1 && DOSCEL()) { SND.fx('ok'); J.op = 0; location.href = 'dos.html'; }
    else if (ok && J.op === 3) { J.duo = false; iniTuto(1); mando(0); }
    else if (ok) { if (J.op === 2) { J.est = 'logros'; J.pag = 0; } else if (J.op === 4) abreRopa(); else { J.duo = J.op === 1; abreModo(); } J.t = 0; SND.fx('ok'); mando(0); mando(1); }
  }
  else if (J.est === 'modo') { const n = MODOS().length, m = (c1.n.ab || NUE.ArrowDown ? 1 : 0) - (c1.n.ar || NUE.ArrowUp ? 1 : 0); if (m) { J.opm = (J.opm + m + n) % n; SND.fx('sel'); } if (J.t > 8 && ok) eligeModo(J.opm); }
  else if (J.est === 'reto') { if (J.t > 8 && ok) empieza(); }
  else if (J.est === 'ropa') menuRopa(c1, ok);
  else if (J.est === 'logros') { const m = (c1.n.de || NUE.ArrowRight ? 1 : 0) - (c1.n.iz || NUE.ArrowLeft ? 1 : 0); if (m) { J.pag = (J.pag + m + PAGS()) % PAGS(); SND.fx('sel'); } if (J.t > 8 && ok ) atras(); }
  else if (J.est === 'sigue') { if (c1.n.ab || c1.n.ar || NUE.ArrowDown || NUE.ArrowUp) { J.ops = 1 - J.ops; SND.fx('sel'); } if (J.t > 8 && ok) eligeSigue(J.ops); }
  else if (J.est === 'dif') {
    if (V.p) { c1.n.de = c1.n.de || c1.n.ab; c1.n.iz = c1.n.iz || c1.n.ar; } const m = [c1, c2].reduce((s, c) => s + (c ? (c.n.de ? 1 : 0) - (c.n.iz ? 1 : 0) : 0), 0); if (m) { J.dif = lim(J.dif + sgn(m), 0, 2); SND.fx('sel'); }
    if (J.t > 8 && (ok || (c2 && (c2.n.fu || c2.n.sa)))) aSel(); 
  }
  else if (J.est === 'sel') {
    [c1, c2].forEach((c, i) => { if (!c) return; if (!J.listo[i] && (c.n.ab || c.n.ar)) cambiaRopa(HID[J.sel[i]], c.n.ab ? 1 : -1); if (!J.listo[i] && (c.n.iz || c.n.de)) { J.sel[i] = (J.sel[i] + (c.n.de ? 1 : 3)) % 4; SND.fx('sel'); } if (J.t > 8 && (c.n.fu || c.n.sa || (i === 0 && ent) || (i === 1 && ent && J.listo[0]))) { J.listo[i] = 1; SND.fx('ok'); } });
    if (J.listo[0] && (!J.duo || J.listo[1])) empieza();
  } else if (J.est === 'carta') { if (J.t === 1) SND.musica('titulo'); if ((ok && J.t > 14) || J.t > 420) { J.est = 'juego'; SND.musica('n' + M.id); } }
  else if (J.est === 'pausa') { if (ent || c1.n.st) pausa(); }
  else if (J.est === 'cont') { const s = puedeSeguir(); if (s && [c1, c2].some(c => c && (c.n.ab || c.n.ar))) { J.ops = 1 - J.ops; SND.fx('sel'); } if (s && !J.ops && J.t > 50 && (ok || c2 && (c2.n.fu || c2.n.sa))) continuaAqui(); else if (ok && J.t > 50) { if (J.modo === 'r' && J.gana) { abreModo(); J.opm = 1; M = null; SND.musica('titulo'); } else empieza(); } else if (J.t > 1800) { sueltaReto(); J.modo = 'h'; J.est = 'titulo'; J.t = 0; M = null; } }
  else if (J.est === 'final') {
    const f = J.fin[0], u = J.fin.length === 1; if (f.k === 'cruce') pasoCruce(J.t);
    if ((ok && J.t > (u ? 60 : 20)) || (!u && J.t > f.d + (f.k === 'cred' ? (window.RED && RED.on ? 130 : V.h - H) : 0))) { if (u) { J.est = 'titulo'; M = null; fT = null; } else { J.fin.shift(); if (J.fin.length === 1) { fT = FONDOS[0](); M.fondo = fT; } SND.fx('ok'); } J.t = 0; }
  }
}
function pinta() {
  vista(); V.b = V.tj = null;
  if (document.body.dataset.est !== J.est) { document.body.dataset.est = J.est; bPau.children[1].textContent = J.est === 'juego' ? 'Pausa' : ['titulo', 'modo', 'reto', 'sigue', 'dif', 'sel'].includes(J.est) ? 'Empezar' : J.est === 'ropa' ? 'Elegir' : J.est === 'logros' ? 'Volver' : 'Seguir'; const k = a => a.map(([t, s]) => `<kbd>${t}</kbd> ${s}`).join(' &nbsp;'); document.getElementById('ayuda').innerHTML = J.duo && J.est !== 'titulo' ? 'J1: ' + k([['W A S D', 'mover'], ['F', 'disparo'], ['G', 'salto'], ['T', 'brócoli'], ['H', 'especial']]) + '<br>J2: ' + k([['← ↑ ↓ →', 'mover'], ['I', 'disparo'], ['O', 'salto'], ['U', 'brócoli'], ['P', 'especial']]) : k([['← ↑ ↓ →', 'mover y apuntar'], ['J', 'disparo'], ['K', 'salto'], ['I', 'brócoli explosivo'], ['L', 'especial'], ['Esc', 'pausa']]); }
  if (J.est === 'titulo') titulo(); else if (J.est === 'modo') modo(); else if (J.est === 'reto') retoP(); else if (J.est === 'ropa') ropa(); else if (J.est === 'sigue') sigue(); else if (J.est === 'dif') dificultad(); else if (J.est === 'sel') seleccion(); else if (J.est === 'logros') logros(); else if (J.est === 'carta') carta(); else if (J.est === 'final') final(); else { mundo(); marcador(); pintaTuto(); pintaTip(); pintaCorte(); if (J.est === 'pausa' && J.sal) tapa(.82, '¿SALIR?', [J.modo === 'h' && M.n ? 'LUEGO PUEDES SEGUIR EN EL NIVEL ' + (M.n + 1) : 'SE PIERDE ESTA PARTIDA', TACTIL ? 'TOCA LA PANTALLA PARA SEGUIR JUGANDO' : 'ENTER PARA SEGUIR JUGANDO']); else if (J.est === 'pausa') tapa(.72, 'PAUSA', ['DIFICULTAD ' + DF().n, TACTIL ? 'TOCA PARA SEGUIR' : 'ENTER O ESC PARA SEGUIR']); if (J.est === 'cont') tapa(.86, ...textoFin()); if (puedeSeguir()) menuSeguir(); }
  if (TACTIL && J.est === 'pausa' && !J.sal) [['sa', 'SALTO'], ['fu', 'DISPARO'], ['gr', 'BRÓCOLI'], ['es', 'MAGIA']].forEach(([k, t], i) => { const x = Math.round(V.w / 2) + (i % 2 ? 8 : -72), y = 226 + (i >> 1) * 20; icono(k, x, y + 3, 16); txt(g, t, x + 21, y + 8, '#ffffff'); }); // qué hace cada botón
  if (J.est === 'pausa' || J.est === 'cont') { const s = sePresume(), c = Math.round(V.w / 2); botonAtras(c - (s ? 146 : 70), 194, J.sal && J.est === 'pausa' ? 'SÍ, SALIR' : 'SALIR AL INICIO', 140, 28); if (s) botonPresume(c + 6, 194, 140, 28); }
  pintaLogro();
}
function tic() { logroTic(); if (J.est === 'juego') { if (!corteTic()) paso(); if (memo[0].st && !J.stp) pausa(); J.stp = memo[0].st; } else menu(); for (const k in NUE) delete NUE[k]; }
let ult = 0, acu = 0;
function cuadro(t) { requestAnimationFrame(cuadro); acu += Math.min(100, t - ult || 0); ult = t; let n = 0; while (acu >= 1000 / 60 && n < 4) { tic(); acu -= 1000 / 60; n++; } if (n === 4) acu = 0; if (n) pinta(); }

/* ---------- toques y botones ---------- */
vis.addEventListener('pointerdown', e => {
  SND.abre(); const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * V.w, y = (e.clientY - r.top) / r.height * V.h, zona = V.z.findIndex(([a, b, w, h]) => x >= a - 3 && x <= a + w + 3 && y >= b - 3 && y <= b + h + 3);
  if (V.tj && x >= V.tj[0] - 5 && x <= V.tj[0] + V.tj[2] + 5 && y >= V.tj[1] - 3 && y <= V.tj[1] + V.tj[3] + 5) return presume();
  if (V.b && x >= V.b[0] - 6 && x <= V.b[0] + V.b[2] + 6 && y >= V.b[1] - 3 && y <= V.b[1] + V.b[3] + 5) return atras();
  if (J.est === 'titulo') { if (zona >= 0) { J.op = V.zk[zona]; NUE.Enter = 1; } else { if (y > 135 && y < 173) J.op = y > 155 ? 1 : 0; if (TACTIL) J.op = DOSCEL() && x > V.w / 2 && (V.p ? y > 202 && y < 225 : y > 133 && y < 175 && x < V.w / 2 + 118) ? 1 : 0; if (y > 135 && y < 173 || TACTIL) NUE.Enter = 1; } }
  else if (J.est === 'modo') { if (zona >= 0 && J.t > 8) eligeModo(zona); }
  else if (J.est === 'reto') { if (J.t > 8) empieza(); }
  else if (J.est === 'ropa') tocaRopa(zona);
  else if (J.est === 'logros') { if (zona === 0) NUE.Enter = 1; else if (zona > 0) NUE[zona === 1 ? 'ArrowLeft' : 'ArrowRight'] = 1; }
  else if (J.est === 'sigue') { if (zona >= 0 && J.t > 8) eligeSigue(zona); }
  else if (J.est === 'dif') { const i = zona; if (i >= 0 && i < 3 && J.t > 8) { J.dif = i; aSel(); } }
  else if (puedeSeguir()) { if (zona >= 0 && J.t > 50) { J.ops = zona; NUE.Enter = 1; } }
  else if (J.est === 'sel' && V.p) { if (zona === 2 && J.t > 8) { J.listo[0] = 1; empieza(); } else if (zona >= 0) { J.sel[0] = (J.sel[0] + (zona ? 1 : 3)) % 4; SND.fx('sel'); } }
  else if (J.est === 'sel') { const i = zona; if (i >= 0) { const q = J.listo[0] && J.duo ? 1 : 0; if (J.t > 8) { J.sel[q] = i; J.listo[q] = 1; if (J.listo[0] && (!J.duo || J.listo[1])) empieza(); else SND.fx('ok'); } } } else if (J.est !== 'juego' || M.tut && zona === 0) NUE.Enter = 1;
});
const pal = document.getElementById('palanca'); let pid = null;
const muevePal = e => { const r = pal.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), d = Math.hypot(dx, dy), k = d > 1 ? 1 / d : 1; pal.style.setProperty('--dx', (dx * k).toFixed(2)); pal.style.setProperty('--dy', (dy * k).toFixed(2)); const u = d > .28; TOQUE.iz = u && dx < -.38 * d ? 1 : 0; TOQUE.de = u && dx > .38 * d ? 1 : 0; TOQUE.ar = u && dy < -.45 * d ? 1 : 0; TOQUE.ab = u && dy > .55 * d ? 1 : 0; };
pal.addEventListener('pointerdown', e => { SND.abre(); pid = e.pointerId; pal.setPointerCapture(pid); muevePal(e); }); pal.addEventListener('pointermove', e => { if (e.pointerId === pid) muevePal(e); });
const sueltaPal = () => { pid = null; pal.style.removeProperty('--dx'); pal.style.removeProperty('--dy'); TOQUE.iz = TOQUE.de = TOQUE.ar = TOQUE.ab = 0; }; pal.addEventListener('pointerup', sueltaPal); pal.addEventListener('pointercancel', sueltaPal);
document.querySelectorAll('[data-a]').forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); SND.abre(); clearTimeout(b.fin); b.t0 = performance.now(); TOQUE[b.dataset.a] = 1; }); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(k, () => { clearTimeout(b.fin); b.fin = setTimeout(() => { TOQUE[b.dataset.a] = 0; }, Math.max(0, 50 - performance.now() + (b.t0 || 0))); }); });
/* iPhone: dos toques seguidos o dos dedos no deben acercar la página */
let ultT = 0, ultB = null; document.addEventListener('touchend', e => {
  const q = e.target, n = performance.now(), dos = n - ultT < 450; ultT = n; if (!e.cancelable || !q.closest || q.closest('#tarjeta,#edad,#dos')) return; const b = q.closest('.bot button');
  const ig = b === ultB; ultB = b; if (b) { if (dos) { e.preventDefault(); if (ig) b.click(); } } else if (dos || q.closest('#juego,#tactil')) e.preventDefault();
}, { passive: false });
for (const k of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(k, e => { if (!(e.target.closest && e.target.closest('#tarjeta'))) e.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', e => { if (e.target.closest('#marco') && !e.target.closest('#tarjeta')) e.preventDefault(); });
const bSon = document.getElementById('b-son'), bPau = document.getElementById('b-pau'), bFul = document.getElementById('b-ful');
function botonSon() { const m = SND.mudo(!SND.mudo()); bSon.children[0].textContent = m ? 'Activar sonido' : 'Silenciar'; bSon.children[1].textContent = m ? 'Con sonido' : 'Silenciar'; }
bSon.onclick = () => { SND.abre(); botonSon(); bSon.blur(); }; bPau.onclick = () => { SND.abre(); if (J.est === 'juego' || J.est === 'pausa') pausa(); else { if (V.p && J.est === 'titulo') J.op = 0; NUE.Enter = 1; } bPau.blur(); };
document.getElementById('b-ini').onclick = e => { SND.abre(); alInicio(); e.currentTarget.blur(); };
bFul.onclick = async () => { bFul.blur(); try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.getElementById('marco').requestFullscreen(); } catch (e) { bFul.textContent = 'No disponible aquí'; } };
document.addEventListener('fullscreenchange', () => { bFul.textContent = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa'; });
requestAnimationFrame(cuadro);
