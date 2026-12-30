/* Logros y hojas doradas escondidas. Se guardan en este navegador. */
const LOGROS = [ // clave, nombre, cómo se gana, dibujo
  ['zona', 'PRIMER PASO', 'TERMINA EL BARRIO NEÓN', 'estrella'], ['limpio', 'CON UNA BASTA', 'TERMINA UN NIVEL SIN PERDER VIDAS', 'esp'],
  ['jefe', 'INTOCABLE', 'VENCE A UN JEFE SIN UN SOLO GOLPE', 'cohete'], ['racha', 'EN RACHA', '30 ENEMIGOS SIN RECIBIR GOLPES', 'rafaga'],
  ['broco', 'TRES DE UN JALÓN', 'ELIMINA A 3 CON UN SOLO BRÓCOLI', 'broco'], ['mesa', 'MESA SERVIDA', 'RESCATA LA COMIDA DE UN NIVEL', 'taco'],
  ['banq', 'BANQUETE', 'RESCATA TODA LA COMIDA DEL JUEGO', 'hamb'], ['fin', "LLEGUÉ PA'LLÁ", 'TERMINA EL JUEGO', 'refres'],
  ['pica', 'AGUANTO EL PICANTE', 'TERMINA EL JUEGO EN PICANTE', 'chile'], ['equipo', 'EQUIPO COMPLETO', 'TERMÍNALO CON LOS 4 PERSONAJES', 'pizza'],
  ['hoja', 'BUEN OJO', 'ENCUENTRA UNA HOJA DORADA', 'maceta'], ['hojas', 'NADA SE ME VA', 'HALLA TODAS LAS HOJAS DORADAS', 'dorada'],
  ['reto', 'RETO CUMPLIDO', 'LOGRA UN RETO DEL DÍA', 'estrella'], ['reto7', 'SEMANA COMPLETA', '7 RETOS EN 7 DÍAS SEGUIDOS', 'dona'],
  ['ola10', 'AQUÍ ME QUEDO', 'LLEGA A LA OLEADA 10', 'rockola'], ['ola20', 'NADIE ME MUEVE', 'LLEGA A LA OLEADA 20', 'chile'],
  ['traje', 'ESTRENANDO', 'PONTE UN TRAJE GANADO', 'esp'], ['trajes', 'GUARDARROPA LLENO', 'GANA TODOS LOS TRAJES', 'dorada']
];
/* por nivel: una flota muy alto, otra está en una maceta y otra bajo un destello del piso */
const HOJAS = [
  [[3124, 42], [1625, GY], [2553, 128]],
  [[1010, 52], [1375, GY], [3752, 130]],
  [[1640, 50], [2510, GY], [964, 126]],
  [[826, 50], [1235, GY], [3942, 126]],
  [[3180, 56], [2140, GY], [4130, GY]],
  [[2250, 62], [3440, 214], [4990, 120]]
]; // van por id de nivel, no por orden
const LOG = { l: [], h: [], p: [], u: [] }; try { const d = JSON.parse(localStorage.getItem('palla-logros')); for (const k in LOG) if (d && Array.isArray(d[k])) LOG[k] = d[k].filter(q => typeof q === 'string'); } catch (e) { }
const guardaLog = () => { try { localStorage.setItem('palla-logros', JSON.stringify(LOG)); } catch (e) { } };
const AVISOL = [], tengo = k => LOG.l.includes(k), nHojas = n => LOG.h.filter(q => n === undefined || q[0] === String(n)).length;
function logro(k) { if (tengo(k) || M && M.tut) return; LOG.l.push(k); guardaLog(); AVISOL.push({ q: LOGROS.find(q => q[0] === k), t: 210 }); revisaRopa(); }
function logroTic() { const a = AVISOL[0]; if (!a) return; if (a.t === 210) SND.fx('logro'); if (--a.t <= 0) AVISOL.shift(); }

COMIDA.dorada = p => p.M(4, 1, [ // hoja sencilla, con vena y tallo
  '........oo........', '.......oyyo.......', '......oyyggo......', '.....oyywvggo.....', '....oyyywvgggo....', '...oyyvywvgvggo...', '..oyyyyvwvvggggo..', '..oyyyyywvgggggo..', '.oyyvyyywvggvgggo.', '.oyyyvyywvgvggggo.', '.oyyyyvywvvgggggo.', '.oyyyyyvwvggggggo.', '.oyyvyyywvggvgggo.', '..oyyvyywvgvgggo..', '..ooyyvywvvgggoo..', '....oyyvwvgggo....', '.....ooywvgoo.....', '.......ovvo.......', '........ovo.......', '........ovvo......', '.........ovvo.....', '..........ooo.....'],
  { o: '#3a1a08', y: '#ffe06a', w: '#fff6c0', g: '#f0a81a', v: '#a8620a' });
COMIDA.maceta = p => { for (const [x, y, a] of [[6, 5, 4], [13, 3, 4.6], [20, 5, 4], [9, 9, 4], [17, 9, 4]]) p.E(x, y, a, a, '#2f9a4a'); for (const [x, y] of [[5, 4], [12, 2], [19, 4], [9, 8], [16, 8]]) p.R(x, y, 2, 1, '#8af07a'); p.P([[5, 14], [21, 14], [18, 24], [8, 24]], '#c8562a'); p.R(4, 12, 18, 4, '#e87a42'); };
FIJA.maceta = 1;

function ponHojas(n, ck) { // al cargar un nivel
  M.sec = []; M.limpio = !ck; HOJAS[M.id].forEach(([x, y], i) => { const id = M.id + '-' + i; if (ck && x <= ck.x + 40) return; if (i === 0) M.ob.push({ k: 'dorada', id, x, y, fijo: 1, t: 0 }); if (i === 1) M.ob.push({ k: 'maceta', id, x, y, hp: 3, fijo: 1, t: 0 }); if (i === 2) M.sec.push({ id, x, y, t: 0 }); });
}
const sacaHoja = (x, y, id) => { M.ob.push({ k: 'dorada', id, x, y, vy: -3.4, t: -1e6 }); SND.fx('ok'); chispa(x, y - 10, ['#ffe98a', '#ffc21a', '#ffffff'], 18, 3); };
function tomaHoja(o) {
  SND.fx('esp'); onda(o.x, o.y - 12, 50, '#ffe98a', 20); chispa(o.x, o.y - 12, ['#ffe98a', '#ffc21a', '#ffffff'], 24, 3.4); suma(1000);
  if (!LOG.h.includes(o.id)) { LOG.h.push(o.id); revisaRopa(); guardaLog(); logro('hoja'); if (nHojas() >= NIV.length * 3) logro('hojas'); } letra(o.x, o.y - 26, 'HOJA DORADA ' + nHojas(M.id) + ' DE 3', '#ffe98a');
}
function pasoHojas() { // agacharse sobre el destello
  for (const s of M.sec) { const q = M.js.some(p => !p.fuera && (M.L.vuela || M.L.gra0 ? Math.hypot(p.x - s.x, p.y - 20 - s.y) < (M.L.gra0 ? 34 : 28) : p.cr && Math.abs(p.x - s.x) < (p.rob ? 28 : p.gi ? 10 * p.gi : corre() ? 26 : 16) && Math.abs(p.y - s.y) < 4)); s.t = q ? s.t + 1 : 0; if (q && s.t % 6 === 0) chispa(s.x, s.y - 2, '#ffe98a', 2, 1.8); if (s.t > (corre() ? 1 : M.L.vuela || M.L.gra0 ? 14 : 36)) { s.ido = 1; sacaHoja(s.x, s.y - 6, s.id); } }
  M.sec = M.sec.filter(s => !s.ido);
}
function pintaHojas(cam) {
  const brillo = (x, y, k) => { const r = Math.round(5 * Math.sin(k * Math.PI)); x = Math.round(x); rr(g, x - r, y, r * 2 + 1, 1, '#fff6c0'); rr(g, x, y - r, 1, r * 2 + 1, '#fff6c0'); rr(g, x - 1, y - 1, 3, 3, '#ffffff'); };
  for (const s of M.sec) { const k = (M.t % 74) / 34; if (k < 1) brillo(s.x - cam + (M.t / 74 & 1 ? 5 : -4), s.y - 5, k); rr(g, Math.round(s.x - cam) - 5, s.y, 10, 1, '#ffd84a'); }
  for (const o of M.ob) if (o.k === 'maceta') { const k = (M.t % 88) / 32; if (k < 1) brillo(o.x - cam + (M.t / 88 & 1 ? 7 : -6), o.y - 20, k); }
}
/* anuncio de logro */
function pintaLogro() {
  const a = AVISOL[0]; if (!a) return; const k = REDUCE ? 1 : Math.min(1, (210 - a.t) / 10, a.t / 10), w = Math.max(150, a.q[1].length * 6 + 48), x = Math.round((V.w - w) / 2), y = Math.round((V.p ? (V.oy ? V.oy + 6 : 28) : 26) - (1 - k) * 60);
  rr(g, x - 2, y - 2, w + 4, 34, '#ffc21a'); rr(g, x, y, w, 30, PAL.tinta); g.drawImage(obj(a.q[3]), x + 6, y + 2); txt(g, a.h || 'LOGRO NUEVO', x + 38, y + 5, '#ffe98a'); txt(g, a.q[1], x + 38, y + 17, '#ffffff');
}
/* pantalla de logros: el botón de abajo regresa, las flechas cambian de página */
const PAGS = () => V.p ? 4 : 3;
function logros() {
  cuadros(); V.z = []; J.pag = lim(J.pag || 0, 0, PAGS() - 1); const c = V.w / 2, por = V.p ? 6 : 12, ult = J.pag === PAGS() - 1; txt(g, ult ? 'HOJAS DORADAS' : 'LOGROS', c, 8, ult ? '#ffc21a' : PAL.mag, { a: 'c', e: 2, g: ult ? '#fff6c0' : PAL.lim });
  if (!ult) LOGROS.slice(J.pag * por, J.pag * por + por).forEach(([k, n, d, o], i) => {
    const w = V.p ? 254 : 234, x = V.p ? 8 : 4 + (i / 6 | 0) * 238, y = 29 + i % 6 * (V.p ? 32 : 34), s = tengo(k); rr(g, x, y, w, 29, s ? '#ffc21a' : PAL.tinta); rr(g, x + 1, y + 1, w - 2, 27, s ? '#4a1a7a' : '#1f0a3c');
    if (s) g.drawImage(obj(o), x + 4, y + 2); else { rr(g, x + 5, y + 4, 22, 21, '#32145a'); txt(g, '?', x + 16, y + 11, '#a88ac8', { a: 'c' }); } txt(g, n, x + 32, y + 5, s ? '#ffe98a' : '#d8c0f0'); txt(g, d, x + 32, y + 17, s ? '#ffffff' : '#b89ad8');
  });
  else {
    const co = Math.ceil(NIV.length / 2), al = V.p ? 15 : 26; NIV.forEach((L, i0) => { const n = L.id, w = V.p ? 254 : 234, x = V.p ? 8 : 4 + (i0 / co | 0) * 238, y = 29 + (V.p ? i0 : i0 % co) * al, s = nHojas(n) === 3; rr(g, x, y, w, al - 2, s ? '#ffc21a' : PAL.tinta); rr(g, x + 1, y + 1, w - 2, al - 4, s ? '#4a1a7a' : '#1f0a3c'); txt(g, (i0 + 1) + ' ' + (L.c || L.n), x + 8, y + (al >> 1) - 5, s ? '#ffe98a' : '#ffffff'); for (let i = 0; i < 3; i++) { const X = x + w - 66 + i * 21; if (LOG.h.includes(n + '-' + i)) g.drawImage(obj('dorada'), X + (V.p ? 2 : 0), y + (V.p ? 0 : 3), V.p ? 13 : 18, V.p ? 13 : 18); else { rr(g, X + 1, y + (V.p ? 2 : 3), 16, al - (V.p ? 6 : 8), '#32145a'); txt(g, '?', X + 9, y + (al >> 1) - 5, '#a88ac8', { a: 'c' }); } } });
    ['UNA FLOTA MUY ALTO. OTRA, EN UNA MACETA.', 'LA ÚLTIMA BRILLA: AGÁCHATE O QUÉDATE AHÍ.', 'CON 12 HOJAS, EMPIEZAS CON OTRO ESPECIAL.'].forEach((l, i) => txt(g, l, c, V.p ? 184 + i * 12 : 164 + i * 14, i === 2 ? PAL.lima : '#ffffff', { a: 'c' }));
  }
  const y = V.h - 27; [[c - 50, 100, 'VOLVER', PAL.mag], [c - 96, 38, '<', '#54208a'], [c + 58, 38, '>', '#54208a']].forEach(([x, w, t, k]) => { rr(g, x - 1, y - 1, w + 2, 22, PAL.tinta); rr(g, x, y, w, 20, k); txt(g, t, x + w / 2, y + 7, '#ffffff', { a: 'c' }); V.z.push([x, y, w, 20]); });
  txt(g, (J.pag + 1) + '/' + PAGS(), c + 100, y + 7, '#d8b0f0');
}
