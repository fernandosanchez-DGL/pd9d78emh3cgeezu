/* Ataques especiales: presentación, bocinas, ojo azul, portal y auto */
const CORTE = () => REDUCE && !J.red ? 20 : 38; // con dos celulares debe durar igual en ambos
function presenta(p) { M.corte = { p, t: CORTE(), T: CORTE() }; }
function corteTic() { const c = M.corte; if (!c) return false; if (--c.t <= 0) M.corte = null; return true; }
function pintaCorte() { // franja con la cara y el nombre del ataque
  const c = M.corte; if (!c) return; const u = c.T - c.t, k = REDUCE ? 1 : Math.min(1, u / 7, c.t / 5), d = c.p.dir, h = Math.round(74 * k), y = Math.round((V.p ? V.oy + 110 : 112) - h / 2), col = { dana: ['#ff2bd6', '#ffd23a'], pug: ['#1a7ad8', '#8feaff'], gomini: ['#1a7a4a', '#7CFF3A'], copi: ['#ff6a10', '#fff0d0'] }[c.p.id];
  g.globalAlpha = .5 * k; rr(g, 0, 0, V.w, V.h, '#12032a'); g.globalAlpha = 1; if (h < 4) return;
  g.save(); g.beginPath(); g.rect(0, y, V.w, h); g.clip(); rr(g, 0, y, V.w, h, col[0]);
  g.globalAlpha = .35; for (let i = 0; i < 16; i++) { const L = 40 + i * 17 % 70, x = ((i * 97 + u * (REDUCE ? 0 : 15 + i % 5 * 4)) % (V.w + 160)) - 120; rr(g, d > 0 ? V.w - x - L : x, y + (i * 23) % 72, L, 2 + i % 3, i % 3 ? '#ffffff' : col[1]); } g.globalAlpha = 1;
  const s = 96, x0 = d > 0 ? 8 : V.w - s - 8, e = REDUCE ? 0 : Math.round((1 - Math.min(1, u / 9)) * 130) * -d; g.save(); g.translate(x0 + e + (d > 0 ? 0 : s), y + h / 2 - 45); g.scale(d, 1); if (RETR[c.p.id].complete) g.drawImage(RETR[c.p.id], 0, 0, s, s); g.restore(); g.restore();
  rr(g, 0, y - 3, V.w, 3, col[1]); rr(g, 0, y + h, V.w, 3, col[1]);
  if (k > .8) { const cx = d > 0 ? (V.w + 100) / 2 : (V.w - 100) / 2; txt(g, c.p.H.n + (c.p.H.ap ? ' PÉREZ VILLAVICENCIO...' : ''), cx, y + 16, '#ffffff', { a: 'c' }); txt(g, c.p.H.esp, cx, y + 34, col[1], { a: 'c', e: V.p ? 2 : 3 }); }
}
const sueloX = (p, dx) => lim(p.x + dx, M.cam + 26, M.cam + W - 26);
function lanzaEsp(p) {
  if (p.id === 'dana') (M.esps = M.esps || []).push({ k: 'bocinas', p, t: 0, y: M.L.gra0 ? GY : p.suelo ? p.y : GY, xs: [sueloX(p, -62), sueloX(p, 62)], v: p.mon && M.via ? M.via.x : null });
  if (p.id === 'pug') { p.act = 86; SND.fx('carga'); }
  if (p.id === 'gomini') { M.bl.push({ k: 'portal', x: lim(p.x + p.dir * 100, M.cam + 50, M.cam + W - 50), y: M.L.vuela || M.L.gra0 ? p.y - 20 : Math.min(p.y - 46, GY - 50), vx: p.dir * .25, vy: 0, t: 160, d: .22, r: 34, per: 1, p }); SND.fx('portal'); }
  if (p.id === 'copi') { p.auto = 120; p.inv = Math.max(p.inv, 150); p.act = 0; SND.fx('motor'); chispa(p.x, p.y, ['#ffffff', '#fff0d0', '#ff9626'], 16, 3); }
}
const PULSO = [16, 40, 64];
function pasoEsp() {
  const L = M.esps; if (!L) return;
  for (const e of L) { e.t++; const vx = corre() ? (e.mx = (e.mx || 0) + M.av) : e.v !== null && M.via ? M.via.x - e.v : 0, i = PULSO.indexOf(e.t); e.dx = vx;
    if (i >= 0) { SND.fx('bajo'); M.sac = 9; M.be = []; M.flash = 3; for (const x of e.xs) for (let q = 0; q < 2; q++) M.fx.push({ x: x + vx, y: e.y - 34, r: 260 + q * 60, c: [PAL.mag, PAL.lima, PAL.cian, PAL.lim][(i + q * 2) % 4], t: 22 + q * 7, T: 22 + q * 7, on: 1 }); objetivos().forEach(q => { if (!enPant(q)) return; if (!q.jefe && !ENE[q.t].v) q.vy = -3; hiere(q, i ? 3 : 4); }); }
    if (e.t > 12 && e.t < 84 && e.t % 6 === 0) for (const x of e.xs) M.no = (M.no || []), M.no.push({ x: x + vx + rnd(-10, 10), y: e.y - 50, t: 40, d: rnd(-.8, .8), c: pick([PAL.mag, PAL.lima, PAL.cian, PAL.lim]) }); }
  M.esps = L.filter(e => e.t < 100); if (M.no) M.no = M.no.filter(n => { n.y -= 1.3; n.x += n.d + Math.sin(n.t / 5) * .6; return --n.t > 0; });
}
function pintaEspAtras(cam) { // torres de bocinas
  for (const e of M.esps || []) { const s = Math.min(1, e.t / 9, (100 - e.t) / 9), H0 = Math.round(66 * s), late = PULSO.some(q => e.t >= q && e.t < q + 7) ? 2 : 0;
    for (const x1 of e.xs) { const x = Math.round(x1 + e.dx - cam), y = Math.round(e.y) - H0; g.save(); g.beginPath(); g.rect(x - 24, y - 8, 48, H0 + 8); g.clip();
      rr(g, x - 18, y, 36, 66, PAL.tinta); rr(g, x - 16, y + 2, 32, 62, '#6a2ab0'); rr(g, x - 16, y + 2, 32, 2, '#c08af5'); rr(g, x - 16, y + 2, 2, 62, '#8a45d0');
      for (const [cy, r] of [[14, 8], [44, 14]]) for (const [q, c] of [[r + 1, PAL.tinta], [r, '#d4ff3a'], [r - 2, '#2b1a40'], [r * .55 + late, '#5a4578'], [r * .25 + late, '#ff5fc0']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y + cy, q, 0, 7); g.fill(); }
      rr(g, x - 13, y + 25, 4, 2, PAL.lima); rr(g, x + 9, y + 25, 4, 2, PAL.mag); g.restore(); } }
}
function pintaEspFrente(cam) { for (const n of M.no || []) { const x = Math.round(n.x - cam), y = Math.round(n.y); rr(g, x - 1, y - 1, 6, 5, PAL.tinta); rr(g, x + 2, y - 9, 6, 10, PAL.tinta); rr(g, x, y, 4, 3, n.c); rr(g, x + 3, y - 8, 1, 9, n.c); rr(g, x + 4, y - 8, 3, 2, n.c); } }
/* ojo azul: 22 cuadros de carga y 64 de rayo */
function pintaOjo(p, x) {
  const y = Math.round(p.y - 33), d = p.dir, ex = x + d * 7;
  if (p.act > 64) { const k = (86 - p.act) / 22; for (let i = 0; i < 14; i++) { const a = i * 2.4 + M.t * .05, r = 46 * (1 - (k * 1.6 + i / 14) % 1); rr(g, ex + Math.cos(a) * r - 1, y + Math.sin(a) * r - 1, 3, 3, i % 2 ? '#ffffff' : '#5fe2ff'); } for (const [r, c, o] of [[14, '#1a7ad8', .4], [9, '#5fe2ff', .8], [5, '#ffffff', 1]]) { g.globalAlpha = o; g.fillStyle = c; g.beginPath(); g.arc(ex, y, r * k, 0, 7); g.fill(); } g.globalAlpha = 1; return; }
  const w = Math.min(1, p.act / 10, (65 - p.act) / 4), L = W + 20, caja = (h, c, o = 1) => { h = Math.max(1, Math.round(h * w)); g.globalAlpha = o; rr(g, d > 0 ? ex : ex - L, y - (h >> 1), L, h, c); g.globalAlpha = 1; };
  caja(38, '#1a7ad8', .3); caja(27 + Math.sin(M.t) * 3, '#22b8f0'); caja(18, '#9af0ff'); caja(9, '#ffffff');
  for (let i = 0; i < L; i += 5) { const f = (i - M.t * 11) / 17, s = Math.sin(f) * 17 * w; rr(g, ex + d * i, y + s - 1, 4, 3, Math.cos(f) > 0 ? '#ffffff' : '#1a7ad8'); rr(g, ex + d * i, y - s - 1, 4, 3, Math.cos(f) > 0 ? '#c77aff' : '#6a35d8'); }
  for (const [r, c] of [[11, '#22b8f0'], [8, '#9af0ff'], [5, '#ffffff']]) { g.fillStyle = c; g.beginPath(); g.arc(ex, y, (r + (M.t & 2)) * w, 0, 7); g.fill(); }
}
/* portal */
function pintaPortal(b, x, y) {
  const k = Math.max(0, Math.min(1, (160 - b.t) / 14, b.t / 10)), t = REDUCE ? 0 : M.t; g.globalAlpha = .22; g.fillStyle = PAL.lima; g.beginPath(); g.arc(x, y, Math.max(.1, 62 * k + Math.sin(t / 4) * 3 * k), 0, 7); g.fill(); g.globalAlpha = 1;
  for (const [r, c] of [[46, PAL.tinta], [44, '#1f8a3a'], [36, '#4fd83a'], [25, '#c8ff6a'], [15, '#1a5a2a'], [9, PAL.tinta]]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r * k * .86, r * k, 0, 0, 7); g.fill(); }
  for (let n = 0; n < 3; n++) for (let i = 0; i < 13; i++) { const a = n * 2.094 + i * .28 - t / 7, r = (12 + i * 2.6) * k; rr(g, x + Math.cos(a) * r * .86 - 1, y + Math.sin(a) * r - 1, 3, 3, i > 8 ? '#0f5a2a' : '#f4ffd0'); }
  for (let i = 0; i < 16; i++) { const f = 1 - ((t * .02 + i / 16) % 1), a = i * 2.4 + f * 3, r = (44 + f * 64) * k; g.globalAlpha = 1 - f * .7; rr(g, x + Math.cos(a) * r, y + Math.sin(a) * r, i % 3 ? 2 : 4, i % 3 ? 2 : 4, i % 2 ? '#ffd24a' : PAL.lima); } g.globalAlpha = 1;
}
function cierraPortal(b) { explota(b.x, b.y, 56, [PAL.lima, '#ffffff', '#ffd24a']); for (let i = 0; i < 3; i++) onda(b.x, b.y, 70 + i * 45, [PAL.lima, '#ffffff', '#ffd24a'][i], 18 + i * 6); M.flash = 5; M.be = M.be.filter(q => Math.hypot(q.x - b.x, q.y - b.y) > 100); objetivos().forEach(q => { const [x, y, w, h] = caja(q); if (Math.hypot(lim(b.x, x, x + w) - b.x, lim(b.y, y, y + h) - b.y) < 78) hiere(q, 5); }); }
/* auto de Chibi-Gomi */
function actAuto(p, c) { // sustituye al movimiento normal
  p.auto--; p.aim = 'f'; p.cr = false; if (p.auto < 2 && !M.L.vuela && !M.L.gra0 && !haySuelo(p.x) && !(M.via && M.via.on)) p.auto = 2; p.inv = Math.max(p.inv, 40);
  if (p.x <= M.cam + 14 && p.dir < 0 || p.x >= M.cam + W - 16 && p.dir > 0 || M.via && p.mon && (p.x >= M.via.x + M.via.w - 10 && p.dir > 0 || p.x <= M.via.x + 10 && p.dir < 0)) { p.dir *= -1; p.vx = 0; SND.fx('golpe'); M.sac = 4; }
  p.vx += (p.dir * 5.2 - p.vx) * .16; p.fr += .5; M.sac = Math.max(M.sac, 1);
  if (p.auto % 2 === 0) M.fx.push({ x: p.x - p.dir * 34, y: p.y - rnd(4, 12), vx: -p.dir * rnd(.5, 2), vy: rnd(-.6, 0), t: 20, T: 20, bola: rnd(3, 6), c: p.auto % 4 ? '#ffffff' : '#ffb95a', g: 0 }); if (p.auto % 24 === 0) SND.fx('motor');
  M.be = M.be.filter(b => !(Math.abs(b.x - p.x) < 36 && b.y > p.y - 44 && b.y < p.y + 8 && (chispa(b.x, b.y, '#fff0d0', 3), 1)));
  p.ata = p.ata || new Map(); for (const e of objetivos()) { const [x, y, w, h] = caja(e); if (enPant(e) && p.x + 34 > x && p.x - 34 < x + w && p.y > y && p.y - 42 < y + h && M.t - (p.ata.get(e) || -99) > 11) { p.ata.set(e, M.t); hiere(e, 5); if (!e.jefe && e.hp > 0) { e.vx = p.dir * 3; e.vy = -3; } chispa(p.x + p.dir * 30, p.y - 14, [PAL.lim, '#ffffff', PAL.nar], 6, 3.5); } }
  for (const o of M.ob) if (dura(o) && Math.abs(o.x - p.x) < 40 && o.y > p.y - 40 && o.y - 26 < p.y) { o.hp = 0; abre(o, p); }
  if (p.auto <= 0) { p.auto = 0; p.ata = null; p.vy = -5; p.suelo = false; p.vx = 0; M.bl.push({ k: 'auto', x: p.x, y: p.y - 13, vx: p.dir * 6.5, vy: 0, d: 5, r: 15, t: 90, per: 1, p, y0: p.y }); for (let i = 0; i < 4; i++) M.bl.push({ k: 'luna', x: p.x, y: p.y - 26, vx: (i - 1.5) * 1.6, vy: -3, d: 2.5, r: 5, guia: 1, t: 90, p }); }
}
function pintaAuto(x, y, d, conductor) {
  g.save(); g.translate(Math.round(x), Math.round(y) + (REDUCE ? 0 : M.t >> 1 & 1)); g.scale(d, 1); const T = PAL.tinta;
  if (conductor) { const im = hero('copi', 'idle', 0, 'f'); g.drawImage(im, 22, 34, 40, 34, -24, -47, 40, 34); }
  rr(g, -35, -23, 70, 17, T); rr(g, -33, -21, 66, 13, '#ff7a1a'); rr(g, -33, -21, 66, 3, '#ffc061'); rr(g, -33, -11, 66, 3, '#c84a08'); rr(g, 12, -21, 8, 13, '#fff0d0'); rr(g, -34, -31, 14, 4, T); rr(g, -33, -30, 12, 2, '#ff7a1a'); rr(g, -29, -27, 3, 5, T); rr(g, 14, -31, 3, 9, T); rr(g, 15, -30, 2, 8, '#9ae8ff'); rr(g, 31, -19, 5, 5, '#F6FF3D'); rr(g, -36, -19, 3, 5, '#ff2b4a');
  g.globalAlpha = .28; g.fillStyle = '#F6FF3D'; g.beginPath(); g.moveTo(36, -18); g.lineTo(86, -30); g.lineTo(86, 0); g.lineTo(36, -13); g.fill(); g.globalAlpha = 1; for (const q of [-20, 20]) llanta(q, -7, 7, REDUCE ? 0 : M.t / 2);
  if (!REDUCE) for (let i = 0; i < 5; i++) rr(g, -48 - (M.t * 9 + i * 31) % 50, -34 + i * 7, 22, 1, '#ffffff'); g.restore();
}
/* granada: brócoli explosivo */
const GRA0 = 5, GRAMAX = 9, RADIO = 48;
function lanzaBroco(p) {
  if (p.act > 0 || p.auto > 0 || p.cdg > 0) return; if (!(p.gra > 0)) { p.cdg = 20; SND.fx('vacio'); letra(p.x, p.y - 50, 'SIN BRÓCOLIS', '#ffd0f0'); return; }
  p.gra--; p.cdg = 22; p.lan = 12; SND.fx('lanza'); const ar = p.aim === 'u' || p.aim === 'fu', ab = p.cr || p.aim === 'd' || p.aim === 'fd';
  M.bl.push({ k: 'broco', x: p.x + p.dir * 8, y: p.y - (p.cr ? 18 : 34), vx: p.dir * (p.aim === 'u' ? 1.2 : ar ? 3 : 3.9) + p.vx * .35, vy: ar ? -6.4 : ab ? -1 : -4.3, g: .22, d: 2, r: 7, t: 110, rb: 2, p });
}
function explotaBroco(b) {
  const V3 = ['#7CFF3A', '#4fae22', '#d4ff3a']; explota(b.x, b.y, 40, [...V3, '#ffffff']); SND.fx('broco'); M.sac = Math.max(M.sac, 8); onda(b.x, b.y, RADIO + 14, '#7CFF3A', 16); onda(b.x, b.y, RADIO + 34, '#d4ff3a', 22);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; M.fx.push({ x: b.x, y: b.y - 6, vx: Math.cos(a) * rnd(2, 4), vy: Math.sin(a) * rnd(2, 4) - 2, t: 38, T: 38, flo: 1, c: V3[i % 2], s: 4, g: .18 }); }
  const cerca2 = (x, y, w, h) => Math.hypot(lim(b.x, x, x + w) - b.x, lim(b.y, y, y + h) - b.y) < RADIO;
  const vivos = M.en.filter(e => !e.muerto).length; objetivos().forEach(e => { if (enPant(e) && !e.muerto && cerca2(...caja(e))) hiere(e, 7); }); if (vivos - M.en.filter(e => !e.muerto).length >= 3) logro('broco'); M.be = M.be.filter(q => Math.hypot(q.x - b.x, q.y - b.y) > RADIO);
  for (const o of M.ob) if (dura(o) && cerca2(o.x - 13, o.y - 26, 26, 26)) { o.hp = 0; abre(o, b.p); }
}
function brocoPiso(b, y0) { // rebota también en plataformas
  if (b.vy <= 0) return; const f = piso(b.x, y0 + 7, b.y + 7, b.vy, false); if (f === null) return; b.y = f - 7; b.vy *= -.5; b.vx *= .7; if (--b.rb <= 0) b.t = 0; else SND.fx('bota');
}
function pintaBroco(b, x, y) { g.save(); g.translate(x, y); g.rotate(REDUCE ? 0 : b.t * .22 * -sgn(b.vx)); g.drawImage(obj('broco'), -11, -11, 22, 22); g.restore(); const c = M.t & 2 ? '#ffffff' : PAL.nar; rr(g, x - 1, y - 16, 3, 3, c); if (M.t % 2 === 0) M.fx.push({ x: b.x, y: b.y - 10, vx: 0, vy: -.3, t: 12, c: M.t & 2 ? '#ffd24a' : '#e8d4f8', s: 2, g: 0 }); }
function pintaFlor(x, y, c) { x = Math.round(x); y = Math.round(y); rr(g, x - 3, y - 3, 7, 5, PAL.tinta); rr(g, x - 1, y + 1, 3, 4, PAL.tinta); rr(g, x - 2, y - 2, 5, 3, c); rr(g, x, y + 1, 1, 3, '#d4ff8a'); }
