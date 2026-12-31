/* Conteo anónimo: mira la partida desde fuera (no toca las reglas) y manda avisos cortos a una hoja de cálculo. Sin nombre, correo ni ubicación */
const CONTEO = (() => {
  const URL_HOJA = window.CONTEO_URL || 'https://script.google.com/macros/s/AKfycbxY5y-lxz5bJjU4ACYYXuuqqTRwkJBONBtLx0MLTzPZo6oan9Hy550g6Eneu7O4QmEnSA/exec', PERS = { dana: 'niki', pug: 'pugcheco', gomini: 'gomini', copi: 'chibi-gomi' }, MOD = { h: 'historia', r: 'reto', s: 'sinfin' };
  if (!URL_HOJA || navigator.webdriver && !window.CONTEO_PRUEBA) return null;
  const nuevo = () => { const b = crypto.getRandomValues(new Uint8Array(8)); return [...b].map(x => x.toString(16).padStart(2, '0')).join(''); };
  let id; try { id = localStorage.getItem('palla-id'); if (!/^[0-9a-f]{16}$/.test(id || '')) localStorage.setItem('palla-id', id = nuevo()); } catch (e) { id = nuevo(); }
  let P = null, ant = 'titulo', nivel = 0, reloj = 0, ult = performance.now(), salio = '';
  const red = () => window.RED && RED.on, tienda = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const tacto = matchMedia('(pointer: coarse)').matches;
  function manda(ev, n, fin) {
    const yo = red() ? RED.yo : 0, d = { v: 1, id, partida: P.id, evento: ev, modo: MOD[J.modo] || 'historia', nivel: n + 1, jefe: P.jefe, personaje: PERS[HID[J.sel[yo]]] || '', dificultad: J.dif, jugadores: J.duo ? 2 : 1, segundo: yo ? 1 : 0, puntos: Math.round(J.pts || 0), segundos: Math.round(reloj), equipo: tacto ? 'celular' : 'computadora', origen: tienda ? 'tienda' : 'link' }, t = JSON.stringify(d);
    try { if (fin && navigator.sendBeacon && navigator.sendBeacon(URL_HOJA, t)) return; fetch(URL_HOJA, { method: 'POST', mode: 'no-cors', keepalive: true, body: t }).catch(() => { }); } catch (e) { }
  }
  function mira() {
    const a = performance.now(), dt = Math.min(1, (a - ult) / 1000), e = J.est; ult = a; if (M && M.tut) return;
    if (P && e === 'juego') { reloj += dt; P.jefe = M.jefe ? M.jefe.bk ? 2 : 1 : 0; }
    if (!P && e === 'juego' && M) { P = { id: nuevo(), jefe: 0 }; reloj = 0; nivel = M.n; salio = ''; manda('empieza', nivel); }
    else if (P && M && J.modo === 'h' && M.n > nivel) { P.jefe = 2; manda('pasa', nivel); nivel = M.n; P.jefe = 0; }
    else if (P && M && M.n < nivel && e !== 'cont') nivel = M.n;
    if (P && e !== ant) {
      if (e === 'cont') manda(J.gana ? 'gana' : 'pierde', nivel); else if (e === 'final') { P.jefe = 2; manda('termina', nivel); P = null; }
      else if (ant === 'cont' && (e === 'juego' || e === 'carta')) manda('reintenta', M ? M.n : nivel);
    }
    if (P && !M) { if (ant !== 'cont') manda('sale', nivel); P = null; }
    ant = e;
  }
  setInterval(mira, 250);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'hidden' || !P || J.est === 'cont') return; const k = P.id + nivel + P.jefe; if (salio !== k) { salio = k; manda('sale', nivel, true); } });
  return { mira };
})();
