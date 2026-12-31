/* Monedas de la historia: se juntan entre todos. Sirven para revivir al compañero y para continuar donde cayeron. */
const REVIVE = 25, CONTINUA = 50;
const conMonedas = () => J.modo === 'h' && M && !M.tut && !M.L.arena;
const puedeSeguir = () => J.est === 'cont' && conMonedas() && (J.mon || 0) >= CONTINUA;
function ponMonedas(ck) { // diez grupos de cuatro, repartidos por el nivel
  M.mo = []; M.burb = null; M.caen = 0; if (J.modo !== 'h' || M.L.arena) return; const L = M.L, n = 10, a = 300, paso = (L.lar - W - a) / n, libre = (x, y) => !M.ob.some(o => Math.abs(o.x - x) < 22 && Math.abs(o.y - y) < 34);
  const pon = (x, y) => { if (!ck || x > ck.x + 40) { if (!libre(x, y)) y -= 40; M.mo.push({ x, y }); } };
  for (let i = 0; i < n; i++) {
    const x = Math.round(a + paso * i); if (L.vuela || L.gra0) { const y = 100 + i * 47 % 90; for (let k = 0; k < 4; k++) pon(x + k * 20, Math.round(y + Math.sin(k * 1.1 + i) * 14)); continue; }
    const pl = i % 2 && !L.moto ? L.pl.find(p => p[0] + p[2] / 2 > x - 90 && p[0] + p[2] / 2 < x + 150 && p[2] > 40 && p[1] > 84) : null; if (pl) { for (let k = 0; k < 4; k++) pon(Math.round(pl[0] + pl[2] * (k + .5) / 4), pl[1] - 12); continue; }
    const hoyo = [0, 1, 2, 3].some(k => !haySuelo(x + k * 20)); for (let k = 0; k < 4; k++) pon(x + k * 20, hoyo || i % 3 === 2 ? GY - 46 - (k === 1 || k === 2 ? 10 : 0) : GY - 13);
  }
}
function sueltaMoneda(x, y) { if (!conMonedas() || !M.mo || ++M.caen % 4) return; M.mo.push({ x, y, vx: M.L.moto ? 2.2 : 0, vy: -3.4, cae: 1, t: 600 }); }
function pasoMonedas() {
  if (!conMonedas() || !M.mo) return; const viv = M.js.filter(p => !p.fuera), cy = p => flota() ? cyJ(p) : p.y - alto(p) / 2;
  for (const m of M.mo) {
    if (m.x > M.cam + W + 60) continue; if (m.x < M.cam - 30) { m.ido = 1; continue; }
    if (m.cae) { if (--m.t <= 0) m.ido = 1; const q = viv.find(p => Math.abs(p.x - m.x) < 52 + ancho(p) && Math.abs(cy(p) - m.y) < 60 + alto(p) / 2); if (q && m.t < 575) { m.x += lim(q.x - m.x, -4, 4) + (M.av || 0); m.y += lim(cy(q) - m.y, -4, 4); m.vy = 0; } else { m.x += m.vx; if (flota()) { m.y += m.vy; m.vy *= .9; } else if (!m.pie) { m.vy = Math.min(5, m.vy + .25); const y1 = m.y + 7 + m.vy, f = piso(m.x, m.y + 7, y1, m.vy); if (f !== null) { m.y = f - 7; m.vy = m.vx = 0; m.pie = 1; } else m.y = y1 - 7; if (m.y > H + 20) m.ido = 1; } } }
    if (viv.some(p => Math.abs(p.x - m.x) < ancho(p) + 10 && Math.abs(cy(p) - m.y) < alto(p) / 2 + 10)) { m.ido = 1; J.mon = Math.min(999, (J.mon || 0) + 1); if (J.mon === 1) { letra(m.x, m.y - 30, 'JUNTA ' + CONTINUA + ' PARA CONTINUAR SI PIERDES', '#ffe98a'); M.tx[M.tx.length - 1].t = 120; } SND.fx('moneda'); chispa(m.x, m.y, '#ffe98a', 3, 1.4); }
  }
  M.mo = M.mo.filter(m => !m.ido);
  /* el compañero sin vidas viaja en una burbuja: tocarla lo revive */
  const c = J.duo && M.js.find(p => p.fuera && p.vidas <= 0), o = viv[0]; if (!c || M.fin) { M.burb = null; return; } if (!o) return;
  const b = M.burb = M.burb || { x: o.x + 60, y: 40, t: 0 }; b.t++; b.x += (lim(o.x + Math.sin(b.t / 70) * 74, M.cam + 30, M.cam + W - 30) - b.x) * .04 + (M.av || 0) * .96; b.y += (lim(o.y - alto(o) - 34 + Math.sin(b.t / 23) * 6, 66, GY - 20) - b.y) * .035;
  if (b.no > 0) b.no--; if (b.t < 60 || Math.abs(o.x - b.x) > ancho(o) + 17 || Math.abs(cy(o) - b.y) > alto(o) / 2 + 17) return;
  if (J.mon >= REVIVE) { J.mon -= REVIVE; c.vidas = 1; c.fuera = 1; c.segx = o.x; onda(b.x, b.y, 50, [PAL.lima, '#ffffff'], 18); chispa(b.x, b.y, ['#ffe98a', '#ffffff', PAL.lima], 16); letra(b.x, b.y - 22, '¡DE REGRESO!', PAL.lima); SND.fx('ok'); M.burb = null; }
  else if (!b.no) { b.no = 90; const f = REVIVE - J.mon; letra(b.x, b.y - 24, f === 1 ? 'FALTA 1 MONEDA' : 'FALTAN ' + f + ' MONEDAS', PAL.lim); SND.fx('sel'); }
}
function continuaAqui() { // nada se reinicia: ni el nivel, ni el jefe
  J.mon -= CONTINUA; M.be = []; M.burb = null; for (const p of M.js) { p.vidas = 2; p.fuera = 1; } J.est = 'juego'; J.t = 0; guardaAvance(); SND.fx('ok'); SND.musica(M.jefe ? 'jefe' : M.avisa > 0 ? null : 'n' + M.id);
}
function monedaP(x, y, t, s = 1) { const w = [10, 8, 3, 8][t & 3] * s, h = 11 * s; x = Math.round(x); y = Math.round(y - h / 2); const X = Math.round(x - w / 2); rr(g, X - 1, y + 1, w + 2, h - 2, PAL.tinta); rr(g, X + 1, y - 1, Math.max(1, w - 2), h + 2, PAL.tinta); rr(g, X, y + 1, w, h - 2, '#ffc21a'); rr(g, X + 1, y, Math.max(1, w - 2), h, '#ffc21a'); if (w > 4) { rr(g, X + 2, y + 2, w - 4, h - 4, '#ffe98a'); rr(g, x - 1, y + 3, 2, h - 6, '#c98a00'); } }
function pintaMonedas(cam) {
  if (!conMonedas() || !M.mo) return; for (const m of M.mo) if (m.x > cam - 12 && m.x < cam + W + 12 && !(m.cae && m.t < 120 && m.t % 8 < 4)) monedaP(m.x - cam, m.y, REDUCE ? 0 : M.t / 8 + m.x / 40 | 0);
  const b = M.burb, c = b && M.js.find(p => p.fuera && p.vidas <= 0); if (!c) return; const x = Math.round(b.x - cam), y = Math.round(b.y), si = J.mon >= REVIVE, im = hero(c.id, 'jump', 0, 'f'), k = si ? PAL.lima : '#9ae8ff';
  g.globalAlpha = .35; g.fillStyle = k; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill(); g.globalAlpha = 1; g.save(); g.translate(x, y + 12); g.scale(.72, .72); g.drawImage(im, -HB.cx, -HB.gy); g.restore(); g.strokeStyle = PAL.tinta; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 19, 0, 7); g.stroke(); g.strokeStyle = k; g.lineWidth = 2; g.stroke(); rr(g, x - 12, y - 12, 5, 3, '#ffffff');
  const t = si ? 'REVIVIR: ' + REVIVE : J.mon + '/' + REVIVE, w = t.length * 6 + 16; rr(g, x - w / 2, y + 23, w, 13, PAL.tinta); monedaP(x - w / 2 + 8, y + 29.5, 0, .7); txt(g, t, x + 7, y + 26, si ? PAL.lima : '#ffffff', { a: 'c' });
}
function marcaMonedas() { if (!conMonedas()) return; const t = String(J.mon || 0), y = J.duo ? 21 : 34, x = J.duo ? Math.round(V.w / 2 + 6) : V.w - 8, w = t.length * 6; txt(g, t, x, y, J.mon >= CONTINUA ? PAL.lima : '#ffe98a', { a: J.duo ? 'c' : 'd' }); monedaP(J.duo ? x - w / 2 - 8 : x - w - 8, y + 4, 0, .8); }
function menuSeguir() { // opciones en SIN VIDAS
  const c = Math.round(V.w / 2); V.z = [[c - 110, 151, 220, 30], [c - 80, 232, 160, 24]]; V.z.forEach(([x, y, w, h], i) => { const on = J.ops === i; rr(g, x - 2, y - 2, w + 4, h + 4, on ? PAL.lim : PAL.tinta); rr(g, x, y, w, h, i ? '#54208a' : '#1f8a34'); if (i) return txt(g, 'EMPEZAR EN EL NIVEL 1', c, y + 8, '#ffffff', { a: 'c' }); txt(g, 'CONTINUAR AQUÍ', c, y + 5, '#ffffff', { a: 'c' }); const t = 'CUESTA ' + CONTINUA + ' DE ' + J.mon + ' MONEDAS'; txt(g, t, c, y + 17, '#ffe98a', { a: 'c' }); });
}
