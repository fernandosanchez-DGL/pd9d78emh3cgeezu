/* Dos celulares, la historia completa. Cada celular corre la partida y solo se mandan los botones. */
(() => {
  const $ = i => document.getElementById(i), PRE = 'cl2p-', BITS = [...ACC, 'st', 'ok'], VER = 9; // los dos celulares deben traer la misma versión
  const R = window.RED = { on: false, yo: 0, f: 0, mio: {}, suyo: {}, ms: 0, msS: 0, msN: 0, esp: 0, par: 0, desf: 0, hm: {}, hs: {} };
  let ret = 4, tope = 3, rec = 3, ack = 3, rap = null, retO = 4, cO = 9, vel = 1, cub = [9, 9], tCub = 0, holg = 0; // margen de botones, que se ajusta solo según el wifi
  let toq = [], sigo = null, peer = null, con = null, elegido = -1, otro = -1, pOk = 0, pSt = 0, ultMs = 0, listoMio = false, latido = 0;

  /* ---------- pantallas ---------- */
  const ver = p => { document.body.dataset.dos = p; document.querySelectorAll('#dos section').forEach(s => { s.hidden = s.id !== 'd-' + p; }); };
  const msj = (t, d, b = 'Volver a empezar') => { $('m-t').textContent = t; $('m-d').textContent = d; $('m-b').textContent = b; ver('msj'); };
  const cierra = () => { R.on = false; AZAR.on = false; SND.musica(null); try { if (con) con.close(); if (peer) peer.destroy(); } catch (e) { } con = peer = null; };
  const falla = (t, d) => { if (R.acabo || !peer && !R.on) return; const n = R.on && M && !['cont', 'final'].includes(J.est) ? M.n : 0; cierra(); msj(t, n ? d + ` Su avance quedó guardado en el nivel ${n + 1}.` : d, n ? 'Volver a unirse' : undefined); };
  const liga = location.hash.match(/^#s=([a-z0-9]{10})(?:&p=([0-3]))?$/) || [], sala = liga[1], ocupa = liga[2] === undefined ? -1 : +liga[2];
  HID.forEach((h, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img src="retratos/${h}.png" alt=""><span></span>`; b.children[1].textContent = HEROES[h].n; if (i === ocupa) { b.disabled = true; b.children[1].textContent = 'Lo eligió tu amigo'; } b.onclick = () => { SND.abre(); elegido = i; listoMio = true; document.querySelectorAll('#d-per button').forEach((q, k) => { q.dataset.on = k === i ? 1 : ''; }); setTimeout(() => sala ? entra() : crea(), 120); }; $('p-l').append(b); });
  $('p-t').textContent = sala ? 'Tu amigo te espera' : 'Jugar con un amigo';
  if (!sala && (sigo = leeAvance(true))) $('s-m').textContent = `La última vez llegaron al nivel ${sigo.n + 1} de ${NIV.length}.`; $('s-s').onclick = () => ver('per'); $('s-n').onclick = () => { sigo = null; ver('per'); };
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
    con = c; c.on('open', () => { try { rap = c.peerConnection.createDataChannel('b', { negotiated: true, id: 77, ordered: false, maxRetransmits: 0 }); rap.onmessage = e => { try { botones(JSON.parse(e.data)); } catch (x) { } }; } catch (e) { rap = null; } c.send({ k: 'hola', p: elegido, v: VER }); }); c.on('data', llega);
    c.on('close', () => { if (c === con) falla('Tu amigo salió', 'Se cortó la conexión entre los celulares.'); }); c.on('error', () => { if (c === con) falla('Se cortó la conexión', 'Inténtenlo otra vez.'); });
  }
  const manda = m => { if (con && con.open) con.send(m); };
  /* botones: [recibidos, primero, margen que me queda, mi retraso, ...valores]; repite lo que el otro no ha confirmado, así un paquete perdido no detiene nada */
  const mandaB = () => { const i = Math.max(ack + 1, tope - 59), m = [rec, i, Math.min(...cub), ret]; for (let f = i; f <= tope; f++) m.push(R.mio[f]); if (rap && rap.readyState === 'open') try { rap.send(JSON.stringify(m)); return; } catch (e) { } manda({ k: 'b', b: m }); };
  function botones(m) {
    if (!R.on || !Array.isArray(m)) return; latido = performance.now(); ack = Math.max(ack, m[0] | 0); cO = +m[2]; retO = m[3] | 0; for (let i = 4; i < m.length; i++) { const f = m[1] + i - 4; if (f > rec && f < R.f + 200) R.suyo[f] = m[i] | 0; } while (rec + 1 in R.suyo) rec++;
  }
  function llega(m) {
    latido = performance.now();
    if (m.k === 'b') botones(m.b);
    else if (m.k === 'h') { R.hs[m.f] = m.h; compara(m.f); }
    else if (m.k === 'pi') manda({ k: 'po', t: m.t });
    else if (m.k === 'po') { R.ms = performance.now() - m.t; R.msS += R.ms; R.msN++; }
    else if (m.k === 'hola') { if (m.v !== VER) return falla('Falta actualizar un celular', 'Cierren el juego en los dos y vuelvan a abrirlo.'); if (R.on || !(m.p >= 0 && m.p < HID.length)) return; otro = m.p | 0; if (!R.yo) { const s = crypto.getRandomValues(new Uint32Array(1))[0] | 0; manda({ k: 'va', s, a: elegido, b: otro, d: sigo }); empiezaRed(s, elegido, otro, sigo); } }
    else if (m.k === 'va') { if (R.yo && !R.on && HID[m.a] && HID[m.b]) empiezaRed(m.s | 0, m.a, m.b, m.d ? revisaAvance(m.d, true) : null); }
    else if (m.k === 'desf') desfase();
    else if (m.k === 'adios') falla('Tu amigo salió', 'Terminó la partida.');
  }

  /* ---------- la partida ---------- */
  const mundoFijo = f => { const v = { ...V, z: V.z }; Object.assign(V, { p: false, w: W, h: H, x: 0, oy: 0 }); AZAR.on = true; try { f(); } finally { AZAR.on = false; Object.assign(V, v); } };
  function empiezaRed(s, a, b, d) {
    Object.assign(R, { on: true, f: 0, mio: {}, suyo: {}, esp: 0, trab: 0, lento: 0 }); ret = retO = 4; tope = rec = ack = 3; cO = 9; cub = [9, 9]; vel = 1; holg = 0; for (let i = 0; i < 4; i++) R.mio[i] = R.suyo[i] = 0; AZAR.s = s; latido = performance.now();
    J.red = 1; try { history.pushState({ juego: 1 }, ''); } catch (e) { } try { navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { }
    mundoFijo(() => { J.duo = true; J.sel = [a, b]; J.listo = [1, 1]; J.modo = 'h'; J.dif = 1; if (d) sigueAvance({ ...d, sel: [a, b] }); else empieza(); J.est = 'carta'; J.t = 0; for (const m of memo) for (const k in m) delete m[k]; }); acu = 0; pOk = pSt = 0; ver('jue');
  }
  const mandoOri = mando, bitsYa = [0, 0];
  const lee = () => { let v = 0; const d = J.duo; J.duo = false; const m = { ...memo[0] }, o = mandoOri(0); Object.assign(memo[0], m); J.duo = d; ACC.forEach((a, i) => { if (o[a]) v |= 1 << i; }); if (o.st || pSt) v |= 1 << 8; if (pOk || NUE.Enter || NUE.NumpadEnter) v |= 1 << 9; if (toq.length) v |= toq.shift(); pOk = pSt = 0; for (const k in NUE) delete NUE[k]; return v; };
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
    const mi = M.js[R.yo]; if (mi.fuera) { const t = mi.vidas > 0 ? 'YA REGRESAS' : (J.mon | 0) >= REVIVE ? 'TU AMIGO YA PUEDE REVIVIRTE' : `FALTAN ${REVIVE - (J.mon | 0)} MONEDAS PARA REVIVIRTE`, y = V.oy + 62, w = t.length * 6 + 14; rr(g, V.w / 2 - w / 2, y - 5, w, 17, PAL.tinta); txtOri(g, t, V.w / 2, y, PAL.lima, { a: 'c' }); } };
  const corOri = pintaCorte; pintaCorte = () => { corOri(); const c = M.corte; if (R.on && c) { const y = V.p ? V.oy + 160 : 162; rr(g, V.w / 2 - 62, y - 5, 124, 17, PAL.tinta); txtOri(g, c.p.i === R.yo ? 'TU MAGIA' : 'MAGIA DE TU AMIGO', V.w / 2, y, c.p.i === R.yo ? PAL.lima : PAL.cian, { a: 'c' }); } }; // en vertical, los puntos no se enciman con el jugador 1
  const huella = () => { let h = AZAR.s | 0; const c = v => { h = Math.imul(h ^ Math.round(v * 1000), 16777619); }; M.js.forEach(p => { c(p.x); c(p.y); c(p.hp); c(p.vidas); }); c(M.cam); c(J.pts); c(J.mon | 0); c((M.mo || []).length); c(M.en.length); M.en.forEach(e => { c(e.x); c(e.y); }); c(M.be.length); return h; };
  const compara = f => { if (f in R.hm && f in R.hs) { if (R.hm[f] !== R.hs[f]) R.desf++; delete R.hm[f]; delete R.hs[f]; if (R.desf > 2) { manda({ k: 'desf' }); setTimeout(desfase, 150); } } };
  function desfase() { falla('Las partidas se desfasaron', 'Los dos celulares dejaron de ver lo mismo. Empiecen otra vez.'); }
  const pulsoOri = tic;
  function avanza() { // un paso, solo si ya llegaron los botones del otro
    const f = R.f; if (!(f in R.suyo)) return false; const a = [R.mio[f], R.suyo[f]]; if (R.yo) a.reverse(); const ant = bitsYa.slice(); bitsYa[0] = a[0]; bitsYa[1] = a[1];
    const ok = (a[0] | a[1]) >> 9 & 1, sa2 = J.est !== 'juego' && J.est !== 'pausa' && (a[1] & ~ant[1]) & (1 << ACC.indexOf('sa') | 1 << ACC.indexOf('fu')), st2 = (a[1] & ~ant[1]) >> 8 & 1; if (J.est === 'juego') { if ((a[0] & ~ant[0]) >> 8 & 1) R.quien = 0; else if (st2) R.quien = 1; }
    mundoFijo(() => { if (ok && J.est !== 'juego' || sa2) NUE.Enter = 1; if (st2) pausaOri(); pulsoOri(); });
    delete R.mio[f - 240]; delete R.suyo[f]; R.f++; if (R.f % 60 === 0 && M) { const h = huella(); R.hm[R.f] = h; manda({ k: 'h', f: R.f, h }); compara(R.f); }
    if (R.f % 60 === 0 && M && J.est === 'final') R.fin = 1; if (!M) { R.acabo = true; for (let i = 1; i < 24; i++) setTimeout(mandaB, i * 50); R.on = false; SND.musica(null); setTimeout(cierra, 1500); msj(R.fin ? '¡Terminaron el juego!' : 'Se acabó la partida', `${J.pts} puntos entre los dos.`, 'Jugar otra vez'); }
    return true;
  }
  function ajusta(t) { // cada medio segundo: más margen si llegan justos, menos si sobra; y quien va adelante afloja tantito
    if (t - tCub < 500) return; tCub = t; const mia = Math.min(...cub); cub = [cub[1], 9]; if (cO < 1) { ret = Math.min(10, ret + Math.min(3, Math.ceil(1 - cO))); holg = 0; cO = 9; } else if (cO > 2 && cO < 9) { if (++holg > 7 && ret > 3) { ret--; holg = 0; } } else holg = 0;
    const ade = cO < 9 && mia < 9 ? (retO - mia - (ret - cO)) / 2 : 0; vel = ade > 1.5 ? .95 : ade > .6 ? .98 : 1;
  }
  /* deja listos los dibujos desde la presentación, para que no den tirones a media partida */
  let cola = [], deM = null; const alista = () => { cola = []; deM = M; const L = Object.keys(HFR); for (const i of J.sel) for (const a of HAI) for (const p of L) for (let f = 0; f < (p === 'run' ? 8 : p === 'idle' ? 2 : 1); f++) cola.push(() => hero(HID[i], p, f, a)); for (const t of new Set([...M.cola.map(q => q.t), ...M.zo.flatMap(z => z[1])].filter(t => BICHO[t]))) for (let f = 0; f < 4; f++) cola.push(() => bicho(t, f)); };
  const captura = () => { const n = R.f + ret; if (tope < n) { const v = lee(); while (tope < n) R.mio[++tope] = v; } };
  let ultB = 0, ruta = '';
  const senal = t => { if (t - ultMs < 1000) return; ultMs = t; manda({ k: 'pi', t: performance.now() }); $('senal').textContent = R.msN ? 'Señal: ' + Math.round(R.ms) + ' ms' + ruta : 'Señal: …'; if (!ruta && R.msN > 2) { ruta = ' '; try { con.peerConnection.getStats().then(s => { s.forEach(q => { if (q.type === 'candidate-pair' && q.nominated && q.state === 'succeeded') { const l = s.get(q.localCandidateId), o = s.get(q.remoteCandidateId); ruta = [l, o].some(c => c && c.candidateType === 'relay') ? ' · indirecta' : ' · directa'; } }); }); } catch (e) { } } };
  cuadro = t => {
    requestAnimationFrame(cuadro); if (!R.on) { ult = t; return; }
    const dt = t - ult || 0; if (dt > 45) R.lento++; acu += Math.min(100, dt) * vel; ult = t; let n = 0, falta = false;
    while (R.on && acu >= 1000 / 60 && n < 5) { captura(); const c = rec - R.f; cub[1] = Math.min(cub[1], c < 0 ? -Math.max(1, Math.round((R.esp ? t - R.esp : 0) / 17)) : c); if (!avanza()) { falta = true; acu = Math.min(acu, 1000 / 60); break; } acu -= 1000 / 60; n++; }
    if (n === 5) acu = 0; if (R.on && t - ultB > 12) { ultB = t; mandaB(); senal(t); ajusta(t); }
    if (falta) { if (!R.esp) R.esp = t; } else if (n && R.esp) { const e = t - R.esp; if (e > 60) { R.par++; R.trab += e; } R.esp = 0; }
    const largo = R.esp && t - R.esp > 600; $('aviso').hidden = !largo; if (R.on && largo && performance.now() - latido > 30000) return falla('Se perdió a tu amigo', 'Pasaron 30 segundos sin señal del otro celular.');
    if (n && R.on) { pinta(); V.tj = null; if (M && deM !== M) alista(); if (J.est === 'carta') for (let i = 0; i < 2 && cola.length; i++) try { cola.pop()(); } catch (e) { } }
  };
  vis.addEventListener('pointerdown', e => { if (!R.on) return; const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * V.w, y = (e.clientY - r.top) / r.height * V.h, b = V.b; e.stopImmediatePropagation(); SND.abre(); if (b && x >= b[0] - 6 && x <= b[0] + b[2] + 6 && y >= b[1] - 3 && y <= b[1] + b[3] + 5) return atras(); if (puedeSeguir()) { const z = V.z.findIndex(([a, c, w, h]) => x >= a - 3 && x <= a + w + 3 && y >= c - 3 && y <= c + h + 3); if (z >= 0 && J.t > 50 && !toq.length) toq = z === J.ops ? [1 << 9] : [1 << ACC.indexOf('ab'), 0, 0, 1 << 9]; return; } if (J.est !== 'juego') pOk = 1; }, true);
  addEventListener('popstate', () => { if (R.on) try { history.pushState({ juego: 1 }, ''); } catch (e) { } }); // el gesto de regresar de Android no saca de la partida
  document.addEventListener('visibilitychange', () => { if (R.on && !document.hidden) try { navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { } });
  addEventListener('pagehide', () => manda({ k: 'adios' }));
  ver(sigo ? 'seg' : 'per');
})();
