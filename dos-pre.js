/* Prueba de dos celulares: los dos corren la misma partida, así que las cuentas y el azar deben dar igual en ambos */
(() => {
  const nat = Math.random, PI2 = 6.283185307179586, raiz = Math.sqrt;
  const seno = x => { x -= Math.round(x / PI2) * PI2; if (x > PI2 / 4) x = PI2 / 2 - x; else if (x < -PI2 / 4) x = -PI2 / 2 - x; const q = x * x; let s = 1; for (let n = 17; n > 1; n -= 2) s = 1 - q / (n * (n - 1)) * s; return x * s; };
  const ata = x => { let k = 1; for (let i = 0; i < 3; i++) { x = x / (1 + raiz(1 + x * x)); k *= 2; } const q = x * x; let s = 0; for (let n = 21; n > 0; n -= 2) s = 1 / n - q * s; return k * x * s; };
  Math.sin = seno; Math.cos = x => seno(x + PI2 / 4);
  Math.atan2 = (y, x) => x === 0 ? (y > 0 ? PI2 / 4 : y < 0 ? -PI2 / 4 : 0) : x > 0 ? ata(y / x) : ata(y / x) + (y < 0 ? -PI2 / 2 : PI2 / 2);
  Math.hypot = (...a) => { let s = 0; for (const v of a) s += v * v; return raiz(s); };
  const R = window.AZAR = { s: 1, on: false }; // azar compartido solo mientras avanza la partida
  Math.random = () => { if (!R.on) return nat(); let t = R.s = R.s + 0x6D2B79F5 | 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let real = null; try { real = window.localStorage; } catch (e) { }
  const D = { 'palla-tuto': '1' }, FIJO = { 'palla-edad': 'palla-edad', 'palla-avance': 'palla-dos' }; // el avance de dos se guarda aparte; no toca el de un jugador ni los logros
  Object.defineProperty(window, 'localStorage', { value: { getItem: k => { if (k in FIJO) try { return real.getItem(FIJO[k]); } catch (e) { return null; } return k in D ? D[k] : null; }, setItem: (k, v) => { if (k in FIJO) { try { real.setItem(FIJO[k], v); } catch (e) { } } else D[k] = String(v); }, removeItem: k => { if (k in FIJO) { try { real.removeItem(FIJO[k]); } catch (e) { } } else delete D[k]; } } });
})();
