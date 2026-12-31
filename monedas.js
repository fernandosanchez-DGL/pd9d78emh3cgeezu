/* Monedas de la historia: se juntan entre todos. Sirven para revivir al compañero y para continuar donde cayeron. */
const REVIVE = 30, CONTINUA = 35;
const ALTA = 76; // un salto alcanza unos 90
const conMonedas = () => J.modo === 'h' && M && !M.tut && !M.L.arena;
const puedeSeguir = () => J.est === 'cont' && conMonedas() && (J.mon || 0) >= CONTINUA;
/* ocho grupos de cuatro por nivel, ninguno regalado: altas, que suben y bajan, sobre plataformas o fugaces */
function ponMonedas(ck) {
  M.mo = []; M.burb = null; M.caen = M.solto = 0; if (J.modo !== 'h' || M.L.arena) return; const L = M.L, n = 8, a = 340, paso = (L.lar - W - a) / n, e = L.gigante ? 1.3 : 1;
  const pon = (x, y, o) => { if (!ck || x > ck.x + 40) M.mo.push({ x: Math.round(x), y: Math.round(y), y0: Math.round(y), ...o }); };
  for (let i = 0; i < n; i++) {
    let x = Math.round(a + paso * i); const c = [0, 1, 2, 3], topa = () => (L.gra0 ? L.bloq : M.cho || []).some(([bx, , bw]) => x + 120 > bx - 16 && x < bx + bw + 16); for (let k = 0; k < 12 && topa(); k++) x += 20; if (L.vuela || L.gra0) { c.forEach(k => pon(x + k * 38, 138, { am: L.vuela ? 58 : 38, ve: 26 - i % 3 * 3, fa: k * 1.6 + i })); continue; }
    let t = L.moto ? i % 2 : i % 4; const pl = t === 2 && L.pl.filter(p => p[0] > x - 160 && p[0] < x + 260 && p[2] > 40 && p[1] > 84).sort((p, q) => p[1] - q[1])[0]; if (t === 2 && !pl) t = 3;
    if (t === 0) c.forEach(k => pon(x + k * 36, GY - ALTA * e)); // salto casi completo
    if (t === 1) c.forEach(k => pon(x + k * 34, GY - 50 * e, { am: 30 * e, ve: 17, fa: k * 1.9 })); // suben y bajan
    if (t === 2) c.forEach(k => pon(pl[0] + pl[2] * (k + .5) / 4, pl[1] - (pl[1] < 135 ? 48 : ALTA))); // subir y volver a saltar
    if (t === 3) c.forEach(k => pon(x + k * 46, haySuelo(x + k * 46) ? GY - 13 - (k % 2) * 40 : GY - 60, { fu: 150 })); // se apagan si no corres
  }
}
function sueltaMoneda(x, y) { if (!conMonedas() || !M.mo || M.solto >= 8 || ++M.caen % 5) return; M.solto++; M.mo.push({ x, y, vx: M.L.moto ? 2.2 : 0, vy: -4.6, cae: 1, t: 170 }); }
function pasoMonedas() {
  if (!conMonedas() || !M.mo) return; const viv = M.js.filter(p => !p.fuera), cy = p => flota() ? cyJ(p) : p.y - alto(p) / 2;
  for (const m of M.mo) {
    if (m.x > M.cam + W + 60) continue; if (m.x < M.cam - 30) { m.ido = 1; continue; }
    if (m.cae) { if (--m.t <= 0) m.ido = 1; m.x += m.vx; if (flota()) { m.y += m.vy; m.vy *= .9; } else if (!m.pie) { m.vy = Math.min(5, m.vy + .25); const y1 = m.y + 7 + m.vy, f = piso(m.x, m.y + 7, y1, m.vy); if (f !== null) { m.y = f - 7; m.vy = m.vx = 0; m.pie = 1; } else m.y = y1 - 7; if (m.y > H + 20) m.ido = 1; } }
    else if (m.am) m.y = m.y0 + Math.sin(M.t / m.ve + m.fa) * m.am;
    else if (m.fu && (m.ya = m.ya || m.x < M.cam + W - 12 && viv.some(p => Math.abs(p.x - m.x) < 190)) && --m.fu <= 0) { m.ido = 1; chispa(m.x, m.y, '#8a7ab0', 4, 1); }
    if (viv.some(p => Math.abs(p.x - m.x) < ancho(p) + 7 && Math.abs(cy(p) - m.y) < alto(p) / 2 + 6)) { m.ido = 1; J.mon = Math.min(999, (J.mon || 0) + 1); if (J.mon === 1) { letra(m.x, m.y - 30, 'JUNTA ' + CONTINUA + ' PARA CONTINUAR SI PIERDES', '#ffe98a'); M.tx[M.tx.length - 1].t = 120; } SND.fx('moneda'); chispa(m.x, m.y, '#ffe98a', 3, 1.4); }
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
  J.mon -= CONTINUA; M.be = []; M.burb = null; for (const p of M.js) { p.vidas = 2; p.fuera = 1; } J.est = 'juego'; J.t = 0; guardaAvance(); SND.fx('ok'); SND.musica(M.jefe ? M.jefe.bk ? 'furia' : 'jefe' : M.avisa > 0 ? null : 'n' + M.id);
}
function monedaP(x, y, t, s = 1) { const w = [10, 8, 3, 8][t & 3] * s, h = 11 * s; x = Math.round(x); y = Math.round(y - h / 2); const X = Math.round(x - w / 2); rr(g, X - 1, y + 1, w + 2, h - 2, PAL.tinta); rr(g, X + 1, y - 1, Math.max(1, w - 2), h + 2, PAL.tinta); rr(g, X, y + 1, w, h - 2, '#ffc21a'); rr(g, X + 1, y, Math.max(1, w - 2), h, '#ffc21a'); if (w > 4) { rr(g, X + 2, y + 2, w - 4, h - 4, '#ffe98a'); rr(g, x - 1, y + 3, 2, h - 6, '#c98a00'); } }
function pintaMonedas(cam) {
  if (!conMonedas() || !M.mo) return; for (const m of M.mo) if (m.x > cam - 12 && m.x < cam + W + 12 && !(m.cae && m.t < 70 && m.t % 8 < 4) && !(m.ya && m.fu % (m.fu < 60 ? 6 : 12) < 3)) monedaP(m.x - cam, m.y, REDUCE ? 0 : M.t / 8 + m.x / 40 | 0);
  const b = M.burb, c = b && M.js.find(p => p.fuera && p.vidas <= 0); if (!c) return; const x = Math.round(b.x - cam), y = Math.round(b.y), si = J.mon >= REVIVE, im = hero(c.id, 'jump', 0, 'f'), k = si ? PAL.lima : '#9ae8ff';
  g.globalAlpha = .35; g.fillStyle = k; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill(); g.globalAlpha = 1; g.save(); g.translate(x, y + 12); g.scale(.72, .72); g.drawImage(im, -HB.cx, -HB.gy); g.restore(); g.strokeStyle = PAL.tinta; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 19, 0, 7); g.stroke(); g.strokeStyle = k; g.lineWidth = 2; g.stroke(); rr(g, x - 12, y - 12, 5, 3, '#ffffff');
  const t = si ? 'REVIVIR: ' + REVIVE : J.mon + '/' + REVIVE, w = t.length * 6 + 16; rr(g, x - w / 2, y + 23, w, 13, PAL.tinta); monedaP(x - w / 2 + 8, y + 29.5, 0, .7); txt(g, t, x + 7, y + 26, si ? PAL.lima : '#ffffff', { a: 'c' });
}
function marcaMonedas() { if (!conMonedas()) return; const t = String(J.mon || 0), y = J.duo ? 21 : 34, x = J.duo ? Math.round(V.w / 2 + 6) : V.w - 8, w = t.length * 6; txt(g, t, x, y, J.mon >= CONTINUA ? PAL.lima : '#ffe98a', { a: J.duo ? 'c' : 'd' }); monedaP(J.duo ? x - w / 2 - 8 : x - w - 8, y + 4, 0, .8); }
function menuSeguir() { // opciones en SIN VIDAS
  const c = Math.round(V.w / 2); V.z = [[c - 110, 151, 220, 30], [c - 80, 232, 160, 24]]; V.z.forEach(([x, y, w, h], i) => { const on = J.ops === i; rr(g, x - 2, y - 2, w + 4, h + 4, on ? PAL.lim : PAL.tinta); rr(g, x, y, w, h, i ? '#54208a' : '#1f8a34'); if (i) return txt(g, 'EMPEZAR EN EL NIVEL 1', c, y + 8, '#ffffff', { a: 'c' }); txt(g, 'CONTINUAR AQUÍ', c, y + 5, '#ffffff', { a: 'c' }); const t = 'CUESTA ' + CONTINUA + ' DE ' + J.mon + ' MONEDAS'; txt(g, t, c, y + 17, '#ffe98a', { a: 'c' }); });
}
