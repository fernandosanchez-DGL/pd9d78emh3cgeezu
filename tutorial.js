/* Práctica de unos 30 segundos: seis pasos, cada uno espera a que lo hagas. Se puede saltar. */
const TUT = { n: 'PRÁCTICA', lar: 99999, suelo: [[0, 99999]], pl: [], ob: [], zo: [] };
let vistoT = false; try { vistoT = localStorage.getItem('palla-tuto') === '1'; } catch (e) { }
const TECLA = () => TACTIL ? (V.p ? ['CON LA CRUZ', 'CON EL BOTÓN A', 'CON EL BOTÓN B', 'CRUZ HACIA ARRIBA Y BOTÓN B', 'CON EL BOTÓN BRÓCOLI', 'CON EL BOTÓN MAGIA'] : ['CON LA PALANCA', 'CON EL BOTÓN SALTO', 'CON EL BOTÓN DISPARO', 'PALANCA HACIA ARRIBA Y DISPARO', 'CON EL BOTÓN BRÓCOLI', 'CON EL BOTÓN MAGIA'])
  : J.duo ? ['J1: A Y D    J2: FLECHAS', 'J1: G    J2: O', 'J1: F    J2: I', 'J1: W Y F    J2: FLECHA ARRIBA E I', 'J1: T    J2: U', 'J1: H    J2: P'] : ['CON LAS FLECHAS', 'CON LA TECLA K', 'CON LA TECLA J', 'FLECHA ARRIBA Y J', 'CON LA TECLA I', 'CON LA TECLA L'];
const PASOS = [['CAMINA', 'pal'], ['SALTA', 'sa'], ['DISPARA', 'fu'], ['DISPARA HACIA ARRIBA', 'fu pal'], ['LANZA UN BRÓCOLI', 'gr'], ['USA TU ESPECIAL', 'es']];
function iniTuto(menu) { // menu: se abrió desde la portada, así que regresa ahí
  M = null; J.pts = 0; cargaNivel(0); M.L = TUT; for (const p of M.js) p.inv = 0; M.cola = []; M.zo = []; M.ob = []; M.sec = []; M.tol = []; M.pre = []; M.via = null; M.tut = { p: 0, t: 0, ok: 0, menu, a: 0, x0: M.js.map(p => p.x), e: [] }; J.est = 'juego'; J.t = 0; SND.fx('ok'); SND.musica('n0');
}
function finTuto() { const menu = M.tut.menu; vistoT = true; try { localStorage.setItem('palla-tuto', '1'); } catch (e) { } SND.musica(null); if (menu) { J.est = 'titulo'; J.op = 0; J.t = 0; M = null; fT = null; } else empieza(); }
const muneco = (t, x, y) => { const e = nace(t, x, y); e.y = y; e.hp = 2; e.tonto = 1; e.dir = -1; chispa(x, y - 14, ['#ffffff', PAL.lima], 10); return e; };
function pasoTuto() {
  const T = M.tut, viv = M.js.filter(p => !p.fuera), p = viv[0] || M.js[0]; T.a++; document.body.dataset.tut = T.ok || T.p > 5 ? '' : PASOS[T.p][1];
  if (T.a > 20 && NUE.Enter) { NUE.Enter = 0; return finTuto(); }
  if (T.p > 5) { if (++T.t > 100) finTuto(); return; }
  if (T.ok) { if (--T.ok <= 0) { T.p++; T.t = T.usa = 0; T.e = []; M.en = []; if (T.p > 5) { SND.fx('logro'); M.flash = 4; for (let i = 0; i < 3; i++) onda(p.x, p.y - 20, 60 + i * 40, [PAL.lima, PAL.lim, PAL.mag][i], 20 + i * 6); } } return; }
  T.t++; let bien = false; const x = lim(p.x + 130, M.cam + 90, M.cam + W - 60), vivos = T.e.filter(e => !e.muerto && e.x > M.cam + 6 && e.x < M.cam + W + 200);
  if (T.p === 0) bien = M.js.some((q, i) => Math.abs(q.x - T.x0[i]) > 70);
  if (T.p === 1) bien = T.t > 6 && viv.some(q => !q.suelo && q.vy < -1);
  if (T.p === 2) { if (!T.e.length || !vivos.length && !T.e.some(e => e.hp <= 0)) T.e = [muneco('reloj', x, GY)]; bien = T.e.some(e => e.hp <= 0); }
  if (T.p === 3) { if (!T.e.length || !vivos.length && !T.e.some(e => e.hp <= 0)) T.e = [muneco('nube', p.x, 112)]; for (const e of T.e) e.x += (p.x - e.x) * .08; bien = T.e.some(e => e.hp <= 0); }
  if (T.p >= 4) {
    if (vivos.length < 1 && !T.usa) T.e = [0, 1, 2].map(i => muneco(['reloj', 'aviso', 'reloj'][i], x - 24 + i * 26, GY)); if (!T.usa) for (const q of viv) { if (T.p === 4) q.gra = Math.max(1, q.gra); else q.esp = Math.max(1, q.esp); }
    const uso = T.p === 4 ? M.bl.some(b => b.k === 'broco') : viv.some(q => q.act > 0 || q.auto > 0) || (M.esps || []).length > 0 || M.bl.some(b => b.k === 'portal'); if (uso || T.usa) T.usa = (T.usa || 0) + 1; bien = T.usa && (!uso || T.p === 4 && T.usa > 120);
  }
  if (bien) { T.ok = 46; SND.fx('ok'); M.en.forEach(e => { if (!e.muerto && T.p !== 4) { e.muerto = 1; chispa(e.x, e.y - 14, '#ffffff', 8); } }); }
}
function pintaTuto() {
  const T = M.tut; if (!T || J.est !== 'juego') return; const c = V.w / 2, w = Math.min(V.w - 16, 300), x = Math.round(c - w / 2), y = V.p ? V.oy + 6 : 62, fin = T.p > 5, col = T.ok || fin ? PAL.lima : PAL.mag;
  rr(g, x - 2, y - 2, w + 4, 58, col); rr(g, x, y, w, 54, PAL.tinta); for (let i = 0; i < 6; i++) rr(g, c - 44 + i * 15, y + 5, 12, 4, i < T.p || i === T.p && T.ok ? PAL.lima : i === T.p ? PAL.lim : '#4a2a6a');
  if (fin) { txt(g, '¡YA SABES JUGAR!', c, y + 15, PAL.lima, { a: 'c', e: 2, g: PAL.lim }); txt(g, "AHORA SÍ, PA'LLÁ", c, y + 39, '#ffffff', { a: 'c' }); return; }
  txt(g, T.ok ? '¡ESO!' : PASOS[T.p][0], c, y + 15, T.ok ? PAL.lima : PAL.lim, { a: 'c', e: 2, g: '#ffffff' }); if (!T.ok) txt(g, TECLA()[T.p], c, y + 39, '#ffffff', { a: 'c' });
  const W2 = 112, X = V.p ? V.w - 118 : Math.round(c - 56), Y = V.h - (V.p ? 30 : 26); V.z = [[X, Y, W2, 22]]; rr(g, X - 1, Y - 1, W2 + 2, 24, PAL.tinta); rr(g, X, Y, W2, 22, '#54208a'); txt(g, TACTIL ? 'SALTAR PRÁCTICA' : 'ENTER: SALTAR', X + W2 / 2, Y + 8, '#ffffff', { a: 'c' });
}
