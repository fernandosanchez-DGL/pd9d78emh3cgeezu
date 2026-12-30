/* Prueba: dos celulares, un nivel. Cada celular corre la partida y solo se mandan los botones. */
(() => {
  const $ = i => document.getElementById(i), PRE = 'cl2p-', RET = 4, BITS = [...ACC, 'st', 'ok'];
  const R = window.RED = { on: false, yo: 0, f: 0, mio: {}, suyo: {}, ms: 0, msS: 0, msN: 0, esp: 0, par: 0, desf: 0, hm: {}, hs: {} };
  let peer = null, con = null, elegido = -1, otro = -1, pOk = 0, pSt = 0, ultMs = 0, listoMio = false, latido = 0;

  /* ---------- pantallas ---------- */
  const ver = p => { document.body.dataset.dos = p; document.querySelectorAll('#dos section').forEach(s => { s.hidden = s.id !== 'd-' + p; }); };
  const msj = (t, d, b = 'Volver a empezar') => { $('m-t').textContent = t; $('m-d').textContent = d; $('m-b').textContent = b; ver('msj'); };
  const cierra = () => { R.on = false; AZAR.on = false; SND.musica(null); try { if (con) con.close(); if (peer) peer.destroy(); } catch (e) { } con = peer = null; };
  const falla = (t, d) => { if (R.acabo || !peer && !R.on) return; cierra(); msj(t, d); };
  const liga = location.hash.match(/^#s=([a-z0-9]{10})(?:&p=([0-3]))?$/) || [], sala = liga[1], ocupa = liga[2] === undefined ? -1 : +liga[2];
  HID.forEach((h, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img src="retratos/${h}.png" alt=""><span></span>`; b.children[1].textContent = HEROES[h].n; if (i === ocupa) { b.disabled = true; b.children[1].textContent = 'Lo eligió tu amigo'; } b.onclick = () => { SND.abre(); elegido = i; listoMio = true; document.querySelectorAll('#d-per button').forEach((q, k) => { q.dataset.on = k === i ? 1 : ''; }); setTimeout(() => sala ? entra() : crea(), 120); }; $('p-l').append(b); });
  $('p-t').textContent = sala ? 'Tu amigo te espera' : 'Jugar con un amigo';
  $('p-v').onclick = () => { location.href = './'; }; $('m-b').onclick = () => { location.href = location.pathname; }; $('q-b').onclick = $('m-b').onclick;

  /* ---------- unir los dos celulares ---------- */
  const OP = window.DOS_OP || {};
  const error = e => { if (R.on) return; const t = e && e.type; if (t === 'peer-unavailable') falla('Ese código ya no sirve', 'Pídele a tu amigo que saque uno nuevo.'); else if (t === 'disconnected') return; else falla('No se pudo conectar', 'Revisen que los dos tengan internet e inténtenlo otra vez.'); };
  const lento = () => setTimeout(() => { if (!R.on && !(con && con.open)) falla('No se pudieron unir los celulares', 'Algunos wifi lo bloquean. Prueben compartiendo internet desde uno de los dos.'); }, 20000);
  function crea() {
    const abc = 'abcdefghjkmnpqrstuvwxyz23456789', id = [...crypto.getRandomValues(new Uint8Array(10))].map(v => abc[v % abc.length]).join('');
    ver('esp'); $('e-m').textContent = 'Creando la partida…'; peer = new Peer(PRE + id, OP); peer.on('error', error); peer.on('disconnected', () => { if (!R.on && !con && peer && !peer.destroyed) setTimeout(() => { try { if (peer && peer.disconnected && !peer.destroyed) peer.reconnect(); } catch (e) { } }, 1000); }); peer.on('open', () => { if (R.enlace) return;
      const q = qrcode(0, 'M'), u = location.origin + location.pathname + '#s=' + id + '&p=' + elegido; R.enlace = u; q.addData(u); q.make(); const n = q.getModuleCount(), c = $('qr'), k = c.getContext('2d'); c.width = c.height = n + 8; k.fillStyle = '#ffffff'; k.fillRect(0, 0, n + 8, n + 8); k.fillStyle = '#1b0633'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) k.fillRect(x + 4, y + 4, 1, 1); ver('qr');
    });
    peer.on('connection', c => { if (con) { c.on('open', () => c.close()); return; } ver('esp'); $('e-m').textContent = 'Uniendo los celulares…'; une(c); lento(); });
  }
  function entra() { ver('esp'); $('e-m').textContent = 'Uniendo los celulares…'; R.yo = 1; peer = new Peer(OP); peer.on('error', error); peer.on('open', () => { une(peer.connect(PRE + sala, { reliable: false, serialization: 'json' })); lento(); }); }
  function une(c) {
    con = c; c.on('open', () => { c.send({ k: 'hola', p: elegido }); }); c.on('data', llega);
    c.on('close', () => { if (c === con) falla('Tu amigo salió', 'Se cortó la conexión entre los celulares.'); }); c.on('error', () => { if (c === con) falla('Se cortó la conexión', 'Inténtenlo otra vez.'); });
  }
  const manda = m => { if (con && con.open) con.send(m); };
  function llega(m) {
    latido = performance.now();
    if (m.k === 'b') { for (const f in m.b) if (+f >= R.f) R.suyo[f] = m.b[f] | 0; }
    else if (m.k === 'h') { R.hs[m.f] = m.h; compara(m.f); }
    else if (m.k === 'pi') manda({ k: 'po', t: m.t });
    else if (m.k === 'po') { R.ms = performance.now() - m.t; R.msS += R.ms; R.msN++; }
    else if (m.k === 'hola') { if (R.on || !(m.p >= 0 && m.p < HID.length)) return; otro = m.p | 0; if (!R.yo) { const s = crypto.getRandomValues(new Uint32Array(1))[0] | 0; manda({ k: 'va', s, a: elegido, b: otro }); empiezaRed(s, elegido, otro); } }
    else if (m.k === 'va') { if (R.yo && !R.on && HID[m.a] && HID[m.b]) empiezaRed(m.s | 0, m.a, m.b); }
    else if (m.k === 'desf') desfase();
    else if (m.k === 'adios') falla('Tu amigo salió', 'Terminó la partida.');
  }

  /* ---------- la partida ---------- */
  const mundoFijo = f => { const v = { ...V, z: V.z }; Object.assign(V, { p: false, w: W, h: H, x: 0, oy: 0 }); AZAR.on = true; try { f(); } finally { AZAR.on = false; Object.assign(V, v); } };
  function empiezaRed(s, a, b) {
    Object.assign(R, { on: true, f: 0, mio: {}, suyo: Object.keys(R.suyo).length ? R.suyo : {}, esp: 0 }); for (let i = 0; i < RET; i++) R.mio[i] = R.suyo[i] = 0; AZAR.s = s; latido = performance.now();
    J.red = 1; try { history.pushState({ juego: 1 }, ''); } catch (e) { } try { navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { }
    mundoFijo(() => { J.duo = true; J.sel = [a, b]; J.listo = [1, 1]; J.modo = 'h'; J.dif = 1; empieza(); J.est = 'carta'; J.t = 0; for (const m of memo) for (const k in m) delete m[k]; }); acu = 0; pOk = pSt = 0; ver('jue');
  }
  const mandoOri = mando, bitsYa = [0, 0];
  const lee = () => { let v = 0; const d = J.duo; J.duo = false; const m = { ...memo[0] }, o = mandoOri(0); Object.assign(memo[0], m); J.duo = d; ACC.forEach((a, i) => { if (o[a]) v |= 1 << i; }); if (o.st || pSt) v |= 1 << 8; if (pOk || NUE.Enter || NUE.NumpadEnter) v |= 1 << 9; pOk = pSt = 0; for (const k in NUE) delete NUE[k]; return v; };
  mando = i => { if (!R.on) return mandoOri(i); const o = {}, ant = memo[i]; BITS.slice(0, 9).forEach((a, k) => { o[a] = !!(bitsYa[i] >> k & 1); }); o.n = {}; for (const a of BITS.slice(0, 9)) { o.n[a] = o[a] && !ant[a]; ant[a] = o[a]; } return o; };
  const pausaOri = pausa; pausa = f => { if (!R.on || AZAR.on) return pausaOri(f); if (f !== true) pSt = 1; }; // al pausar, se pausa en los dos
  const atrasOri = atras; atras = () => { if (!R.on || AZAR.on) return atrasOri(); manda({ k: 'adios' }); setTimeout(() => { cierra(); msj('Saliste de la partida', 'Tu amigo también regresó al inicio.'); }, 150); };
  $('b-ini').onclick = () => { if (R.on && J.est === 'juego') pSt = 1; }; const fx = SND.fx; SND.fx = (...a) => { const o = AZAR.on; AZAR.on = false; try { return fx.apply(SND, a); } finally { AZAR.on = o; } };
  encuadra = () => { if (!V.p) return; const mi = M.js[R.yo], p = R.on && !(mi.fuera && mi.vidas <= 0) ? mi : M.js.find(q => !q.fuera); /* mientras regresas, la cámara te espera a ti */ if (!p) return; const x = p.x - M.cam, e = M.jefe; let t = x - V.w * (p.dir > 0 ? .3 : .7); if (e && !e.ido) t = e.tr > 0 ? e.x - M.cam - V.w / 2 : lim((x + e.x - M.cam) / 2 - V.w / 2, x - V.w + 34, x - 34); V.x += (lim(t, 0, W - V.w) - V.x) * .09; };
  const txtOri = txt, marOri = marcador; let enMar = false; txt = (q, t, x, y, c, o) => {
    if (R.on && (t === 'J1' || t === 'J2')) { const mio = +t[1] - 1 === R.yo; if (mio) { q.fillStyle = PAL.tinta; q.fillRect(x - 6, y + 9, 13, 3); q.fillStyle = PAL.lima; for (let i = 0; i < 4; i++) q.fillRect(x - 4 + i, y + 10 + i, 9 - i * 2, 1); } return txtOri(q, mio ? 'TÚ' : 'AMIGO', x, y, mio ? PAL.lima : PAL.cian, o); }
    if (R.on && J.est === 'pausa' && /^DIFICULTAD /.test(t)) t = R.quien === R.yo ? 'TÚ PUSISTE PAUSA' : 'TU AMIGO PUSO PAUSA';
    return txtOri(q, t, x, enMar && V.p && y === 9 ? 31 : y, c, o);
  }; marcador = () => { enMar = true; try { marOri(); } finally { enMar = false; } if (!R.on) return;
    M.js.forEach((p, i) => { const mio = i === R.yo, x = i ? V.w - 146 : 6; rr(g, x + 1, 31, 32, 9, PAL.tinta); txtOri(g, mio ? 'TÚ' : 'AMIGO', x + 17, 32, mio ? PAL.lima : PAL.cian, { a: 'c' }); });
    const mi = M.js[R.yo]; if (mi.fuera) { const t = mi.vidas > 0 ? 'YA REGRESAS' : 'VES A TU AMIGO', y = V.oy + 62; rr(g, V.w / 2 - 54, y - 5, 108, 17, PAL.tinta); txtOri(g, t, V.w / 2, y, PAL.lima, { a: 'c' }); } };
  const corOri = pintaCorte; pintaCorte = () => { corOri(); const c = M.corte; if (R.on && c) { const y = V.p ? V.oy + 160 : 162; rr(g, V.w / 2 - 62, y - 5, 124, 17, PAL.tinta); txtOri(g, c.p.i === R.yo ? 'TU MAGIA' : 'MAGIA DE TU AMIGO', V.w / 2, y, c.p.i === R.yo ? PAL.lima : PAL.cian, { a: 'c' }); } }; // en vertical, los puntos no se enciman con el jugador 1
  const huella = () => { let h = AZAR.s | 0; const c = v => { h = Math.imul(h ^ Math.round(v * 1000), 16777619); }; M.js.forEach(p => { c(p.x); c(p.y); c(p.hp); c(p.vidas); }); c(M.cam); c(J.pts); c(M.en.length); M.en.forEach(e => { c(e.x); c(e.y); }); c(M.be.length); return h; };
  const compara = f => { if (f in R.hm && f in R.hs) { if (R.hm[f] !== R.hs[f]) R.desf++; delete R.hm[f]; delete R.hs[f]; if (R.desf > 2) { manda({ k: 'desf' }); setTimeout(desfase, 150); } } };
  function desfase() { falla('Las partidas se desfasaron', 'Los dos celulares dejaron de ver lo mismo. Empiecen otra vez.'); }
  const pulsoOri = tic;
  function avanza() { // un paso, solo si ya llegaron los botones del otro
    const f = R.f; if (!(f in R.suyo)) return false; const a = [R.mio[f], R.suyo[f]]; if (R.yo) a.reverse(); const ant = bitsYa.slice(); bitsYa[0] = a[0]; bitsYa[1] = a[1];
    const ok = (a[0] | a[1]) >> 9 & 1, sa2 = J.est !== 'juego' && J.est !== 'pausa' && (a[1] & ~ant[1]) & (1 << ACC.indexOf('sa') | 1 << ACC.indexOf('fu')), st2 = (a[1] & ~ant[1]) >> 8 & 1; if (J.est === 'juego') { if ((a[0] & ~ant[0]) >> 8 & 1) R.quien = 0; else if (st2) R.quien = 1; }
    mundoFijo(() => { if (ok && J.est !== 'juego' || sa2) NUE.Enter = 1; if (st2) pausaOri(); pulsoOri(); });
    delete R.mio[f - 30]; delete R.suyo[f]; R.f++; if (R.f % 60 === 0 && M) { const h = huella(); R.hm[R.f] = h; manda({ k: 'h', f: R.f, h }); compara(R.f); }
    if (M && M.n > 0 || !M) { const t = Math.round(R.msS / Math.max(1, R.msN)); R.acabo = true; R.on = false; SND.musica(null); setTimeout(cierra, 1500); msj('¡Nivel terminado!', `${J.pts} puntos entre los dos. Señal: ${t} ms en promedio. Esperas: ${R.par}.`, 'Jugar otra vez'); }
    return true;
  }
  const NIVEL = () => { if (R.on) { const t = performance.now(), b = {}, n = R.f + RET; if (!(n in R.mio)) R.mio[n] = lee(); for (let i = Math.max(0, n - 5); i <= n; i++) if (i in R.mio) b[i] = R.mio[i]; manda({ k: 'b', b }); if (t - ultMs > 1000) { ultMs = t; manda({ k: 'pi', t }); $('senal').textContent = 'Señal: ' + (R.msN ? Math.round(R.ms) + ' ms' : '…'); } } };
  cuadro = t => {
    requestAnimationFrame(cuadro); if (!R.on) { ult = t; return; }
    acu += Math.min(100, t - ult || 0); ult = t; let n = 0, falta = false;
    while (R.on && acu >= 1000 / 60 && n < 5) { NIVEL(); if (!avanza()) { falta = true; acu = Math.min(acu, 1000 / 30); break; } acu -= 1000 / 60; n++; }
    if (n === 5) acu = 0; if (falta) { if (!R.esp) R.esp = t; } else if (n) R.esp = 0;
    const largo = R.esp && t - R.esp > 400; if (largo && $('aviso').hidden) R.par++; $('aviso').hidden = !largo; if (R.on && largo && performance.now() - latido > 30000) return falla('Se perdió a tu amigo', 'Pasaron 30 segundos sin señal del otro celular.');
    if (n && R.on) { pinta(); V.tj = null; }
  };
  vis.addEventListener('pointerdown', e => { if (!R.on) return; const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * V.w, y = (e.clientY - r.top) / r.height * V.h, b = V.b; e.stopImmediatePropagation(); SND.abre(); if (b && x >= b[0] - 6 && x <= b[0] + b[2] + 6 && y >= b[1] - 3 && y <= b[1] + b[3] + 5) return atras(); if (J.est !== 'juego') pOk = 1; }, true);
  addEventListener('popstate', () => { if (R.on) try { history.pushState({ juego: 1 }, ''); } catch (e) { } }); // el gesto de regresar de Android no saca de la partida
  addEventListener('pagehide', () => manda({ k: 'adios' }));
  ver('per');
})();
