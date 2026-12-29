/* Operación Pa'llá · arte pixelado hecho por código
   Todo sprite se dibuja una sola vez en un lienzo chico y se guarda en caché. */
const W = 480, H = 270, GY = 226;
const PAL = { lima: '#7CFF3A', mag: '#FF2BD6', cian: '#22E6FF', lim: '#F6FF3D', nar: '#FF8A1F', noche: '#2A0B4A', tinta: '#1b0633' };

const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mez = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const _tonos = {};
// 5 tonos por color: la sombra siempre se va al morado, la luz al crema
const tonos = c => _tonos[c] || (_tonos[c] = (b => [mez(b, [42, 11, 74], .62), mez(b, [42, 11, 74], .34), b, mez(b, [255, 244, 214], .28), mez(b, [255, 250, 230], .6)])(hex(c)));

class Px {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint8ClampedArray(w * h * 4); }
  set(x, y, c, a = 255) {
    x |= 0; y |= 0; if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4; this.d[i] = c[0]; this.d[i + 1] = c[1]; this.d[i + 2] = c[2]; this.d[i + 3] = a;
  }
  // forma genérica: dentro(x,y) -> nivel de luz (0 a 4) o -1 si está fuera
  forma(x0, y0, x1, y1, fn, c, o = 1) {
    const T = tonos(c), N = hex(PAL.tinta);
    x0 = Math.floor(x0) - 1; y0 = Math.floor(y0) - 1; x1 = Math.ceil(x1) + 1; y1 = Math.ceil(y1) + 1;
    if (o) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++)
      if (fn(x, y) < 0 && (fn(x - 1, y) >= 0 || fn(x + 1, y) >= 0 || fn(x, y - 1) >= 0 || fn(x, y + 1) >= 0)) this.set(x, y, N);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const n = fn(x, y); if (n >= 0) this.set(x, y, T[n]); }
    return this;
  }
  static luz(n) { return n > .78 ? 4 : n > .35 ? 3 : n < -.72 ? 0 : n < -.25 ? 1 : 2; }
  E(cx, cy, rx, ry, c, o = 1) {
    return this.forma(cx - rx, cy - ry, cx + rx, cy + ry, (x, y) => {
      const a = (x - cx) / rx, b = (y - cy) / ry; return a * a + b * b <= 1.04 ? Px.luz(-a * .55 - b * .8) : -1;
    }, c, o);
  }
  L(x1, y1, x2, y2, r1, r2, c, o = 1) {
    const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy || 1, m = Math.max(r1, r2);
    return this.forma(Math.min(x1, x2) - m, Math.min(y1, y2) - m, Math.max(x1, x2) + m, Math.max(y1, y2) + m, (x, y) => {
      const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / l)), a = x - x1 - dx * t, b = y - y1 - dy * t, r = r1 + (r2 - r1) * t;
      return a * a + b * b <= r * r + .3 ? Px.luz((-a * .55 - b * .8) / r) : -1;
    }, c, o);
  }
  P(p, c, o = 1) {
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    return this.forma(x0, y0, x1, y1, (x, y) => {
      let d = false;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const a = p[i], b = p[j];
        if ((a[1] > y + .01) !== (b[1] > y + .01) && x < (b[0] - a[0]) * (y + .01 - a[1]) / (b[1] - a[1]) + a[0] + .01) d = !d;
      }
      if (!d) return -1;
      const u = (x - x0) / (x1 - x0 || 1), v = (y - y0) / (y1 - y0 || 1);
      return Px.luz(.62 - u * 1.05 - v * .35);
    }, c, o);
  }
  // caja con bisel
  B(x, y, w, h, c, o = 1) {
    return this.forma(x, y, x + w - 1, y + h - 1, (a, b) => a < x || b < y || a >= x + w || b >= y + h ? -1 : b < y + 1 ? 4 : a < x + 1 ? 3 : b >= y + h - 1 ? 0 : a >= x + w - 1 ? 1 : 2, c, o);
  }
  R(x, y, w, h, c) { const k = hex(c); for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) this.set(x + a, y + b, k); return this; }
  // dibujo por renglones: cada letra es un color de la tabla
  M(x, y, filas, tabla) { filas.forEach((f, j) => [...f].forEach((k, i) => { if (tabla[k]) this.set(x + i, y + j, hex(tabla[k])); })); return this; }
  lienzo() { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; c.getContext('2d').putImageData(new ImageData(this.d, this.w, this.h), 0, 0); return c; }
}

/* ---------- caché de sprites ---------- */
const SPR = {};
function spr(k, w, h, fn) { if (SPR[k]) return SPR[k]; const p = new Px(w, h); fn(p); return SPR[k] = p.lienzo(); }
function blanco(k, img) {
  k = 'W' + k; if (SPR[k]) return SPR[k];
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d');
  g.drawImage(img, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); return SPR[k] = c;
}

/* ---------- letra propia 5x7 ---------- */
const LET = {
  A: 'ehhvhhh', B: 'uhhuhhu', C: 'ehggghe', D: 'uhhhhhu', E: 'vgguggv', F: 'vgguggg', G: 'ehgnhhf', H: 'hhhvhhh', I: 'e44444e', J: '72222ic', K: 'hikokih', L: 'ggggggv', M: 'hrllhhh',
  N: 'hhpljhh', O: 'ehhhhhe', P: 'uhhuggg', Q: 'ehhhlid', R: 'uhhukih', S: 'fgge11u', T: 'v444444', U: 'hhhhhhe', V: 'hhhhha4', W: 'hhhllla', X: 'hha4ahh', Y: 'hhha444', Z: 'v1248gv',
  0: 'ehjlphe', 1: '4c4444e', 2: 'eh1248v', 3: 'v2421he', 4: '26aiv22', 5: 'vgu11he', 6: '68guhhe', 7: 'v124888', 8: 'ehhehhe', 9: 'ehhf12c',
  '.': '00000cc', ',': '0000c48', '!': '4444004', '?': 'eh12404', '¡': '4004444', '¿': '4048ghe', ':': '0cc0cc0', '-': '000v000', '+': '044v440', '/': '01248g0', "'": 'c480000', '%': 'op248j3',
  '(': '2488842', ')': '8422248', '"': 'aaa0000', '>': '8421248', '<': '248g842', '★': '44veeah', '♥': 'avvve40', '·': '0004000', '∞': '00alla0', '#': 'avaava0'
};
const ACE = { Á: 'A', É: 'E', Í: 'I', Ó: 'O', Ú: 'U', Ñ: 'N' };
const _txt = {};
function txt(g, s, x, y, c = '#ffffff', o = {}) {
  s = String(s).toUpperCase(); const e = o.e || 1, k = s + c + e + (o.s === 0 ? 'n' : '') + (o.g || '');
  let im = _txt[k];
  if (!im) {
    if (Object.keys(_txt).length > 900) for (const q in _txt) delete _txt[q];
    im = _txt[k] = document.createElement('canvas'); im.width = s.length * 6 * e + 2 * e; im.height = 12 * e; const q = im.getContext('2d');
    const pinta = (dx, dy, col, grad) => {
      [...s].forEach((ch, i) => {
        const b = ACE[ch] || ch, m = LET[b]; if (!m) return;
        [...m].forEach((r, j) => {
          const v = parseInt(r, 32); q.fillStyle = grad ? (j < 3 ? grad : col) : col;
          for (let a = 0; a < 5; a++) if (v >> (4 - a) & 1) q.fillRect((i * 6 + a + dx) * e, (j + 3 + dy) * e, e, e);
        });
        q.fillStyle = grad || col;
        if (ACE[ch]) ch === 'Ñ' ? (q.fillRect((i * 6 + 1 + dx) * e, (1 + dy) * e, 2 * e, e), q.fillRect((i * 6 + 3 + dx) * e, (dy) * e, 2 * e, e)) : (q.fillRect((i * 6 + 2 + dx) * e, (1 + dy) * e, e, e), q.fillRect((i * 6 + 3 + dx) * e, dy * e, e, e));
      });
    };
    if (o.s !== 0) { for (const [a, b] of [[0, 1], [2, 1], [1, 0], [1, 2], [0, 0], [2, 2], [2, 0], [0, 2]]) pinta(a, b, PAL.tinta); pinta(1, 1, c, o.g); } else pinta(1, 1, c, o.g);
  }
  const w = s.length * 6 * e; x = o.a === 'c' ? x - w / 2 : o.a === 'd' ? x - w : x;
  g.drawImage(im, Math.round(x - e), Math.round(y - 3 * e)); return w;
}

/* ---------- héroes ---------- */
const HEROES = {
  dana: { n: 'DANA', lema: 'AVENTURERA A LA FUERZA', arma: 'LANZAGOMAS', esp: 'BAJO A TOPE', vel: 2.05, sal: 6.3, hp: 5, st: [5, 3, 3] },
  pug: { n: 'PUGCHECO', lema: 'EL HÉROE SIN SABERLO', arma: 'PELOTERA', esp: 'OJO AZUL', vel: 2.2, sal: 6.6, hp: 4, st: [5, 4, 2] },
  gomini: { n: 'EL GRAN GOMINI', lema: 'YA MERITO LLEGA', arma: 'BASTÓN ESTELAR', esp: "¡PA'LLÁ!", vel: 1.6, sal: 6, hp: 7, st: [2, 4, 5] },
  bruja: { n: 'LA HECHICERA', lema: 'LA QUE SÍ SABE MAGIA', arma: 'LUNAS GUÍA', esp: 'LLUVIA LUNAR', vel: 1.85, sal: 6.4, hp: 5, st: [4, 4, 3] }
};
const HID = Object.keys(HEROES);
const ANG = { f: 0, u: -Math.PI / 2, d: Math.PI / 2, fu: -Math.PI / 4, fd: Math.PI / 4 };
const HB = { w: 92, h: 88, cx: 40, gy: 84 };
function hero(id, pose, f, aim) {
  return spr(`h${id}${pose}${f}${aim}`, HB.w, HB.h, p => {
    const cx = HB.cx, gy = HB.gy, cr = pose === 'crouch', an = ANG[aim], run = pose === 'run', ph = f / 8 * Math.PI * 2;
    const bob = run ? 1 - Math.abs(Math.sin(ph)) * 2 : pose === 'idle' ? (f % 2) : 0;
    const lean = run ? 2 : 0;
    const hip = [cx - (cr ? 2 : 0), gy - (cr ? 10 : 17) + bob * .5], sh = [cx + lean, hip[1] - 13 + bob * .4], hd = [cx + 2 + lean, sh[1] - 10];
    const tunica = id === 'gomini' || id === 'bruja';
    const C = {
      dana: { pi: '#e8b696', pie: '#2b2433', piel: '#f3c6a8', man: '#A6E22E', cue: '#c81e33' },
      pug: { pi: '#2f3a5c', pie: '#e0263a', piel: '#73737f', man: '#A6E22E', cue: '#c81e33' },
      gomini: { pi: '#17506b', pie: '#20304f', piel: '#f0b9a5', man: '#1f6c8c', cue: '#1f6c8c' },
      bruja: { pi: '#2b2433', pie: '#2b2433', piel: '#d99f7c', man: '#4a2aa0', cue: '#4a2aa0' }
    }[id];
    // piernas
    const pierna = (q, at) => {
      let fx, fy, kx, ky;
      if (run) { const al = Math.max(0, -Math.sin(q)); /* se levanta solo al ir hacia adelante; apoyado, va hacia atrás */ fx = cx + 1 + Math.cos(q) * 10 - al * 2; fy = gy - 2 - al * 8; kx = (hip[0] + fx) / 2 + 3 + al * 4; ky = (hip[1] + fy) / 2 - al * 2; }
      else if (pose === 'jump') { fx = cx + (at ? -8 : 6); fy = gy - (at ? 4 : 8); kx = cx + (at ? -2 : 8); ky = hip[1] + 6; }
      else if (cr) { fx = cx + (at ? -9 : 6); fy = gy - 2; kx = cx + (at ? -4 : 9); ky = gy - (at ? 4 : 11); }
      else { fx = cx + (at ? -5 : 4); fy = gy - 2; kx = cx + (at ? -4 : 5); ky = hip[1] + 8; }
      p.L(hip[0] + (at ? -2 : 2), hip[1], kx, ky, 3.4, 2.8, C.pi); p.L(kx, ky, fx, fy - 2, 2.8, 2.4, C.pi);
      if (id === 'dana' || id === 'bruja') p.L((kx + fx) / 2, (ky + fy) / 2 + 1, fx, fy - 2, 3.2, 3.2, C.pie);
      p.E(fx + 2, fy, 5, 2.8, C.pie); p.R(fx - 2, fy + 2, 8, 1, id === 'pug' ? '#ffffff' : id === 'gomini' ? '#f5c542' : '#4b4059');
    };
    pierna(ph + Math.PI, 1);
    if (id === 'pug') { p.E(hip[0] - 7, hip[1] - 3, 3.2, 3.2, '#73737f'); p.R(hip[0] - 8, hip[1] - 4, 2, 2, '#34343e'); }
    if (id === 'dana' || id === 'bruja') { // melena detrás
      const s = run ? 5 : pose === 'jump' ? 3 : 0, k = Math.sin(ph) * 2, m = id === 'dana' ? '#3a2430' : '#4a2e2a';
      p.P([[hd[0] - 6, hd[1] - 7], [hd[0] + 3, hd[1] - 6], [hd[0] + 1, sh[1] + 6], [hd[0] - 5 - s, sh[1] + 13 + (pose === 'jump' ? -6 : 0) + k], [hd[0] - 11 - s, sh[1] + 9 + k], [hd[0] - 10, hd[1] + 2]], m);
      p.L(hd[0] - 7, hd[1] + 2, hd[0] - 8 - s, sh[1] + 8 + k, 1.2, .8, id === 'dana' ? '#f27bd0' : '#d8d8e6', 0);
    }
    pierna(ph, 0);
    // brazo de atrás
    const m = [Math.cos(an), Math.sin(an)], ht = [sh[0] + m[0] * 13, sh[1] + 2 + m[1] * 13];
    p.L(sh[0] - 3, sh[1] + 2, ht[0], ht[1], 3, 2.4, C.man);
    // cuerpo
    if (tunica) {
      const v = run ? Math.sin(ph) * 3 : 0, b = gy - (pose === 'jump' ? 8 : 5);
      p.P([[sh[0] - 6, sh[1] - 2], [sh[0] + 6, sh[1] - 2], [hip[0] + 7, hip[1]], [cx + 10 + v, b], [cx - 11 + v * .4, b], [hip[0] - 7, hip[1]]], C.cue);
      p.L(hip[0] - 7, hip[1] - 1, hip[0] + 7, hip[1] - 1, 1.2, 1.2, '#c9a56b', 0); p.L(hip[0] + 3, hip[1], hip[0] + 4 + v * .5, hip[1] + 8, 1, .8, '#c9a56b', 0);
      if (id === 'gomini') { [[-4, 5], [5, 8], [-7, 11], [1, 12]].forEach(([a, c], i) => { if (hip[1] + c < b) p.M(hip[0] + a, hip[1] + c - 1, i % 2 ? ['.o.', 'ooo', '.o.'] : ['oo.', 'o..', 'oo.'], { o: '#ffd24a' }); }); }
      else { p.P([[sh[0] + 1, sh[1] - 2], [sh[0] + 6, sh[1] - 2], [cx + 8 + v, b], [cx + 3 + v, b]], '#d3173f', 0); [[-5, 6], [-2, 11]].forEach(([a, c]) => hip[1] + c < b && p.M(hip[0] + a, hip[1] + c - 1, ['.o.', 'ooo', '.o.'], { o: '#ff4f6d' })); }
    } else {
      if (id === 'dana') { // falda de tartán
        const v = run ? Math.sin(ph) * 2 : 0;
        p.P([[hip[0] - 6, hip[1] - 5], [hip[0] + 6, hip[1] - 5], [hip[0] + 9 + v, hip[1] + 4], [hip[0] - 9 + v, hip[1] + 4]], '#9c1c30');
        for (let i = -6; i < 8; i += 4) p.R(hip[0] + i + v * .5, hip[1] - 3, 1, 7, '#3b0f28'); p.R(hip[0] - 7, hip[1], 15, 1, '#3b0f28');
      }
      p.P([[sh[0] - 7, sh[1] - 3], [sh[0] + 6, sh[1] - 3], [hip[0] + 7, hip[1] - 2], [hip[0] - 7, hip[1] - 2]], C.cue);
      p.P([[sh[0] + 2, sh[1] - 3], [sh[0] + 6, sh[1] - 3], [hip[0] + 6, hip[1] - 3], [hip[0] + 4, hip[1] - 3]], '#26202f', 0);
      p.R(hip[0] - 7, hip[1] - 3, 13, 1, '#ffffff'); p.R(hip[0] - 7, hip[1] - 2, 13, 1, '#8c1226');
      p.M(sh[0] - 5, sh[1] + 2, ['ooo.', 'oo..', 'ooo.'], { o: '#fff4dc' });
    }
    // cabeza
    const [x, y] = hd;
    if (id === 'dana') {
      p.R(x - 2, y + 7, 5, 2, '#15101c'); p.E(x, y, 8, 8.4, C.piel);
      p.P([[x - 9, y - 1], [x - 7, y - 8], [x, y - 11], [x + 6, y - 9], [x + 9, y - 3], [x + 5, y - 5], [x + 1, y - 5], [x - 2, y + 1], [x - 4, y + 7], [x - 8, y + 6]], '#3a2430');
      p.L(x + 2, y - 8, x - 4, y + 5, 1.2, 1.2, '#f27bd0', 0); p.R(x + 7, y - 4, 2, 5, '#f27bd0');
      p.R(x + 2, y - 1, 2, 4, '#2b1530'); p.R(x + 6, y - 1, 2, 4, '#2b1530'); p.R(x + 2, y - 1, 1, 1, '#ffffff'); p.R(x + 6, y - 1, 1, 1, '#ffffff'); p.R(x + 1, y - 2, 3, 1, '#2b1530');
      p.R(x + 1, y + 4, 1, 1, '#ff2b6a'); p.R(x + 4, y + 5, 3, 1, '#c23a56');
    } else if (id === 'pug') {
      p.E(x + 1, y + 1, 9, 8, C.piel); p.E(x + 5, y + 4, 5.4, 4, '#3d3c48'); p.E(x + 7, y + 1, 2.2, 1.5, '#15101c', 0);
      p.L(x + 3, y + 6, x + 9, y + 5, .6, .6, '#15101c', 0); p.R(x + 9, y + 4, 1, 1, '#15101c');
      p.R(x + 1, y - 2, 4, 3, '#ffffff'); p.R(x + 3, y - 2, 2, 3, '#22b6ff'); p.R(x + 4, y - 1, 1, 1, '#0a1c3a'); p.R(x + 1, y - 3, 5, 1, '#2a2933');
      p.R(x + 8, y - 2, 2, 2, '#7a4322'); p.R(x + 7, y - 4, 3, 1, '#2a2933'); p.R(x + 5, y - 3, 1, 2, '#4d4c59');
      p.P([[x - 7, y - 3], [x - 3, y - 3], [x - 4, y + 5], [x - 8, y + 4]], '#3d3c48');
      p.P([[x - 9, y - 3], [x - 7, y - 9], [x, y - 11], [x + 7, y - 9], [x + 10, y - 4]], '#e0263a'); p.P([[x - 9, y - 4], [x - 8, y - 1], [x - 16, y + 1], [x - 16, y - 1]], '#a81428'); p.R(x, y - 11, 2, 1, '#ffffff');
    } else {
      p.E(x + 1, y + 1, 7.6, 7.6, C.piel);
      if (id === 'gomini') {
        p.L(x - 6, y + 1, x - 6, y + 8, 2.4, 2, '#8d8a94');
        p.P([[x - 4, y + 3], [x + 9, y + 3], [x + 8, y + 12], [x + 4, y + 20], [x - 1, y + 13]], '#a9a6b0'); p.L(x + 2, y + 7, x + 3, y + 14, .6, .6, '#74717d', 0);
        p.L(x + 4, y + 4, x - 5, y + 5, 2, 1, '#c4c1cb'); p.L(x + 6, y + 4, x + 14, y + 4, 2, .8, '#c4c1cb'); p.E(x + 8, y + 1, 3, 2.7, '#ff9d9d');
        p.R(x + 1, y - 3, 4, 4, '#7c5bd6'); p.R(x + 2, y - 2, 3, 3, '#ffffff'); p.R(x + 4, y - 2, 1, 2, '#17306b'); p.R(x + 1, y - 5, 5, 1, '#8d8a94');
        p.E(x, y - 6, 14, 2.6, '#1f6c8c'); p.P([[x - 8, y - 7], [x - 5, y - 17], [x - 4, y - 25], [x, y - 25], [x + 6, y - 14], [x + 8, y - 7]], '#1f6c8c');
        p.R(x - 7, y - 10, 15, 3, '#20304f'); p.B(x + 2, y - 11, 4, 4, '#f5c542', 0); p.M(x - 5, y - 17, ['..o..', 'ooooo', '.ooo.', '.o.o.'], { o: '#ffffff' });
      } else {
        p.P([[x - 8, y - 4], [x + 2, y - 7], [x - 1, y], [x - 3, y + 9], [x - 8, y + 8]], '#4a2e2a'); p.L(x + 1, y - 4, x - 2, y + 7, 1, 1, '#e4e4f0', 0);
        p.R(x + 3, y - 1, 2, 4, '#2b1530'); p.R(x + 7, y - 1, 1, 4, '#2b1530'); p.R(x + 3, y - 1, 1, 1, '#ffffff'); p.R(x + 2, y - 2, 3, 1, '#2b1530'); p.R(x + 5, y + 5, 3, 1, '#e0133c'); p.R(x - 3, y + 5, 1, 3, '#ffd24a');
        p.E(x, y - 5, 14, 2.6, '#4a2aa0'); p.P([[x - 8, y - 6], [x - 5, y - 15], [x - 9, y - 22], [x - 13, y - 21], [x - 6, y - 25], [x + 3, y - 17], [x + 8, y - 6]], '#4a2aa0');
        p.R(x - 7, y - 9, 15, 3, '#d3173f'); p.R(x - 7, y - 9, 15, 1, '#ff5a78'); p.M(x - 2, y - 15, ['.o.', 'ooo', '.o.'], { o: '#ff4f6d' });
      }
    }
    // arma y brazo de enfrente
    const G = (a, b = 0) => [sh[0] + 1 + m[0] * a - m[1] * b, sh[1] + 3 + m[1] * a + m[0] * b];
    const g1 = G(8), g2 = G(21);
    if (id === 'dana') { p.L(...G(5), ...G(17), 3.2, 3.2, '#ff2bb0'); p.L(...G(15), ...g2, 2, 2.4, '#fff0fa'); p.E(...G(10, -4), 3, 3, '#7CFF3A'); }
    else if (id === 'pug') { p.L(...G(5), ...G(18), 3.6, 4.4, '#2aa8d8'); p.L(...G(18), ...g2, 4.4, 4.8, '#1a3f66'); p.E(...G(9, -5), 2.8, 2.8, '#d8ff3a'); }
    else if (id === 'gomini') { p.L(...G(-2), ...G(20), 1.6, 1.8, '#9a6538'); p.E(...G(22), 4, 4, '#7CFF3A'); p.set(...G(21, -1).map(Math.round), [255, 255, 255]); }
    else { p.L(...G(2), ...G(18), 1.3, 1.3, '#d8c04a'); p.E(...G(22), 4.4, 4.4, '#ffe27a'); p.E(...G(24, -1), 3, 3, '#4a2aa0', 0); }
    const el = [(sh[0] + g1[0]) / 2 - 1, (sh[1] + g1[1]) / 2 + 3];
    p.L(sh[0] - 1, sh[1] + 1, ...el, 3.8, 3.4, C.man); p.L(...el, ...g1, 3.4, 2.8, C.man); p.E(...g1, 2.6, 2.6, C.piel);
  });
}

/* ---------- Munchies y compañía ---------- */
const ojoM = (p, x, y, r = 3, c = '#ff2b4a') => { p.E(x, y, r, r, '#fff6d8'); p.R(x - 1, y - 1, 2, 3, c); p.R(x - 1, y, 1, 1, PAL.tinta); };
const dientes = (p, x, y, n) => { for (let i = 0; i < n; i++) p.M(x + i * 3, y, ['ooo', '.o.'], { o: '#ffffff' }); };
const patas = (p, cx, y, f, c, s = 6) => { const q = f / 4 * Math.PI * 2; for (const k of [0, Math.PI]) { const a = Math.cos(q + k) * s, b = Math.max(0, Math.sin(q + k)) * 4; p.L(cx + (k ? -3 : 3), y - 7, cx + a, y - 1 - b, 1.8, 1.6, c); p.E(cx + a - 1, y - b, 3.4, 2, c); } };
const BICHO = { // todos miran a la izquierda
  dona: [40, 40, (p, f) => {
    patas(p, 20, 37, f, '#8a4a2a'); const y = 18 + (f % 2); p.E(20, y, 14, 13, '#d08a4a'); p.E(20, y - 2, 13.4, 10.6, '#ff5fb8', 0);
    [[10, 12], [28, 12], [15, 8], [24, 7], [31, 18], [9, 19]].forEach(([a, b], i) => p.R(a, b + f % 2, 2, 1, ['#F6FF3D', '#22E6FF', '#ffffff'][i % 3]));
    ojoM(p, 12, y - 3); ojoM(p, 22, y - 3); p.E(17, y + 5, 8, f % 2 ? 4 : 3, '#4a0f3a'); dientes(p, 11, y + 3, 4);
  }],
  chile: [36, 44, (p, f) => {
    patas(p, 18, 41, f, '#3a7a2a', 8); p.P([[10, 12], [18, 8], [27, 13], [27, 24], [20, 36], [12, 26]], '#e8261f'); p.E(18, 10, 6, 3, '#4fb83a'); p.L(19, 9, 22, 3, 1.6, 1.2, '#4fb83a');
    ojoM(p, 13, 17, 3, '#1b0633'); ojoM(p, 21, 17, 3, '#1b0633'); p.L(9, 12, 15, 14, 1, 1, PAL.tinta, 0); p.L(19, 14, 25, 12, 1, 1, PAL.tinta, 0); p.R(12, 23, 10, 4, '#5a0a18'); dientes(p, 12, 23, 3);
    p.E(23, 2, f % 2 ? 2.4 : 1.4, f % 2 ? 2.4 : 1.4, '#F6FF3D', 0);
  }],
  papas: [44, 48, (p, f) => {
    const t = f === 3;[10, 15, 20, 25, 30].forEach((x, i) => p.L(x + 2, 22, x + (i - 2) + 2, 6 + (i * 7 % 5) - (t ? 3 : 0), 2, 2, '#ffd24a'));
    p.P([[7, 18], [35, 18], [32, 40], [11, 40]], '#6a35d8'); p.R(11, 34, 21, 3, '#F6FF3D'); ojoM(p, 14, 24); ojoM(p, 24, 24); p.L(10, 20, 16, 21, 1, 1, PAL.tinta, 0); p.L(22, 21, 28, 20, 1, 1, PAL.tinta, 0);
    p.R(13, 29, 13, t ? 5 : 3, '#240a4a'); dientes(p, 13, 29, 4); p.L(7, 26, t ? 3 : 3, t ? 12 : 32, 2, 2, '#6a35d8'); p.E(14, 44, 4, 2.4, '#3a1a80'); p.E(28, 44, 4, 2.4, '#3a1a80'); p.L(15, 40, 14, 43, 1.6, 1.6, '#3a1a80'); p.L(27, 40, 28, 43, 1.6, 1.6, '#3a1a80');
  }],
  pizza: [48, 40, (p, f) => {
    const a = [-6, 0, 5, 0][f % 4]; p.P([[24, 12], [46, 10 + a], [40, 18], [36, 17], [30, 22]], '#c81e6a'); p.P([[22, 12], [4, 8 + a], [6, 17], [12, 17], [18, 22]], '#ff4fa0');
    p.P([[11, 11], [36, 11], [24, 38]], '#ffc23a'); p.L(11, 10, 36, 10, 3, 3, '#c9803a'); p.E(18, 29 - 6, 0, 0, '#ffc23a', 0); p.E(25, 29, 2.4, 2.4, '#d8261f', 0); p.E(31, 16, 2, 2, '#d8261f', 0);
    ojoM(p, 19, 17); ojoM(p, 27, 17); p.R(19, 23, 9, 3, '#5a0a18'); dientes(p, 19, 23, 3);
  }],
  soda: [40, 52, (p, f) => {
    p.L(14, 42, 12, 48, 2, 2, '#22557a'); p.L(26, 42, 28, 48, 2, 2, '#22557a'); p.E(11, 49, 4, 2, '#163a5a'); p.E(29, 49, 4, 2, '#163a5a');
    p.B(9, 10, 22, 32, '#1fb6c9'); p.E(20, 10, 11, 3, '#cfd8e6'); p.E(20, 42, 10.6, 2.6, '#8fa0b8'); p.P([[9, 30], [31, 22], [31, 34], [9, 40]], '#F6FF3D', 0); p.L(20, 9, 24, 1, 1.4, 1.4, '#ff2bd6');
    ojoM(p, 14, 19); ojoM(p, 23, 19); p.R(12, 25, 12, f === 1 ? 5 : 3, '#0a2a4a'); dientes(p, 12, 25, 4); p.L(9, 28, 3, f === 1 ? 26 : 33, 2, 2, '#1fb6c9'); if (f === 1) p.E(2, 26, 2.6, 2.6, '#ffffff');
  }],
  burger: [72, 62, (p, f) => {
    patas(p, 36, 58, f, '#7a4422', 14); const y = f % 2; p.E(36, 40 + y, 28, 10, '#d99040'); p.L(11, 34 + y, 61, 34 + y, 5, 5, '#6a3220'); p.P([[8, 28 + y], [64, 28 + y], [56, 36 + y], [48, 30 + y], [38, 37 + y], [28, 30 + y], [18, 36 + y]], '#ffc23a'); p.L(9, 27 + y, 63, 27 + y, 2.4, 2.4, '#6adf3a');
    p.E(36, 18 + y, 29, 15, '#e8a04a'); p.R(5, 25 + y, 62, 1, PAL.tinta);[[22, 8], [34, 5], [46, 8], [54, 14], [40, 11]].forEach(([a, b]) => p.R(a, b + y, 3, 1, '#fff4dc'));
    ojoM(p, 20, 17 + y, 5); ojoM(p, 38, 17 + y, 5); p.L(12, 9 + y, 23, 13 + y, 1.6, 1.6, PAL.tinta, 0); p.L(33, 13 + y, 45, 9 + y, 1.6, 1.6, PAL.tinta, 0);
    p.R(14, 28 + y, 34, 7, '#4a0f1a'); for (let i = 0; i < 8; i++) p.M(14 + i * 4, 28 + y, ['oooo', '.oo.', '.oo.'], { o: '#ffffff' });
  }],
  maquina: [48, 72, (p, f) => {
    p.B(6, 4, 36, 64, '#d81e7a'); p.B(10, 8, 28, 10, '#F6FF3D'); p.R(13, 11, 22, 3, '#d81e7a'); p.B(10, 21, 20, 30, '#12305a'); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) p.B(12 + i * 6, 23 + j * 9, 4, 6, ['#7CFF3A', '#FF8A1F', '#22E6FF'][(i + j) % 3], 0);
    ojoM(p, 15, 13, 3); ojoM(p, 32, 13, 3); p.B(33, 26, 5, 8, '#cfd8e6', 0); p.B(9, 54, 24, 9, '#240a4a'); dientes(p, 10, 54, 7); if (f) p.E(12, 59, 5, 4, '#F6FF3D', 0); p.R(8, 68, 6, 3, '#3a0f30'); p.R(34, 68, 6, 3, '#3a0f30');
  }],
  folder: [48, 40, (p, f) => {
    const a = [-7, -1, 6, -1][f % 4]; p.P([[24, 14], [46, 9 + a], [47, 16 + a], [30, 24]], '#fff4dc'); p.P([[24, 14], [2, 9 + a], [1, 16 + a], [18, 24]], '#fff4dc');
    p.P([[10, 9], [19, 9], [21, 12], [38, 12], [37, 33], [11, 33]], '#f0b850'); p.R(14, 28, 20, 2, '#b06a20'); ojoM(p, 19, 19, 3.4); ojoM(p, 29, 19, 3.4); p.R(19, 25, 10, 2, '#4a1a10'); dientes(p, 19, 25, 3);
  }]
};
const bicho = (t, f) => spr('b' + t + f, BICHO[t][0], BICHO[t][1], p => BICHO[t][2](p, f));

/* ---------- jefes ---------- */
const jefeGomita = f => spr('jg' + f, 132, 124, p => { // f: 0 normal, 1 grita, 2 dañada
  const cx = 66, cy = 64; const con = Array.from({ length: 48 }, (_, i) => { const a = i / 48 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = s > 0 ? .5 : .85; return [66 + Math.sign(c) * Math.abs(c) ** e * (55 + s * 4), 62 + Math.sign(s) * Math.abs(s) ** (s > 0 ? .55 : .95) * 57]; }); p.P(con, f === 2 ? '#ff5a1f' : '#FF8A1F');
  p.E(44, 30, 18, 12, '#ffc27a', 0); p.E(40, 27, 8, 5, '#fff0d8', 0);
  for (let i = 0; i < 90; i++) { const a = i * 2.4, r = 16 + (i * 37 % 40), x = cx + Math.cos(a) * r * 1.1, y = cy + 4 + Math.sin(a) * r; p.R(x, y, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? '#fff4d8' : '#ffd08a'); }
  p.E(42, 54, 14, 14, '#fff6d8'); p.E(84, 54, 14, 14, '#fff6d8'); p.E(38, 57, 6, 7, '#c81e33'); p.E(80, 57, 6, 7, '#c81e33'); p.E(36, 57, 2, 4, PAL.tinta, 0); p.E(78, 57, 2, 4, PAL.tinta, 0);
  p.L(24, 34, 54, 46, 4, 4, '#9a2a10'); p.L(72, 46, 102, 34, 4, 4, '#9a2a10');
  p.E(62, 90, 32, f === 1 ? 18 : 10, '#5a0f2a'); for (let i = 0; i < 8; i++) p.P([[34 + i * 7, 84 - (f === 1 ? 6 : 2)], [41 + i * 7, 84 - (f === 1 ? 6 : 2)], [37 + i * 7, 93 - (f === 1 ? 4 : 2)]], '#ffffff', 0);
  if (f === 2) { p.L(90, 20, 100, 40, 1, 1, '#7a1a10', 0); p.L(100, 40, 94, 52, 1, 1, '#7a1a10', 0); p.L(20, 74, 34, 84, 1, 1, '#7a1a10', 0); }
});
const jefeMaq = f => spr('jm' + f, 150, 190, p => {
  p.B(40, 30, 104, 152, '#6b4fa8'); p.B(48, 6, 84, 24, '#cfa23a'); p.P([[56, 6], [124, 6], [138, -8], [44, -8]], '#e8c05a'); for (let i = 0; i < 7; i++) p.P([[48 + i * 12, 30], [54 + i * 12, 30], [60 + i * 12, 38], [54 + i * 12, 38]], '#F6FF3D', 0);
  p.B(52, 42, 80, 62, '#2a1650'); p.E(92, 72, 27, 27, '#cfd8e6'); p.E(92, 72, 22, 22, f === 2 ? '#ff2b4a' : '#7CFF3A'); p.E(86, 72, 9, f === 1 ? 14 : 10, '#12300a'); p.E(83, 66, 3, 3, '#ffffff', 0);
  p.B(50, 112, 60, 40, '#3a2470'); p.R(54, 116, 52, 32, '#150628'); for (let i = 0; i < 6; i++) p.P([[54 + i * 9, 116], [62 + i * 9, 116], [58 + i * 9, 125]], '#cfd8e6', 0), p.P([[54 + i * 9, 148], [62 + i * 9, 148], [58 + i * 9, 139]], '#cfd8e6', 0);
  [118, 128].forEach((y, i) => { p.E(124, y + i * 6, 5, 5, i ? '#FF2BD6' : '#F6FF3D'); }); p.B(116, 142, 20, 8, '#22E6FF'); p.L(140, 40, 148, 20, 5, 5, '#8f7ac8'); p.B(34, 176, 112, 12, '#3a2470');
  for (let i = 0; i < 9; i++) p.R(42 + i * 11, 34, 2, 2, '#b8a4e8');
  p.L(40, 60, 22, 50, 7, 6, '#8f7ac8'); p.L(22, 50, 10, 72, 6, 5, '#8f7ac8'); p.P([[2, 70], [18, 70], [22, 84], [14, 80], [10, 86], [4, 80], [0, 84]], '#cfa23a');
});
const jefeGuardian = f => spr('jq' + f, 140, 150, p => { // 0 normal, 1 dicta sentencia, 2 furioso
  const c = f === 2 ? '#a02468' : '#3b3f8f'; p.P([[70, 62], [106, 66], [126, 92], [118, 146], [22, 146], [14, 92], [34, 66]], c);
  p.P([[56, 64], [84, 64], [70, 104]], '#fff4dc'); p.P([[66, 68], [74, 68], [77, 98], [70, 106], [63, 98]], '#FF2BD6'); p.P([[52, 64], [64, 104], [44, 92]], mezH(c)); p.P([[88, 64], [76, 104], [96, 92]], mezH(c));
  p.B(92, 92, 16, 12, '#fff4dc', 0); p.R(94, 95, 12, 1, '#7a6a9a'); p.R(94, 98, 9, 1, '#7a6a9a'); p.R(92, 90, 16, 2, '#7CFF3A');
  p.B(62, 54, 16, 12, '#8fdcc0'); p.E(70, 34, 32, 26, '#a8f0d0'); p.E(70, 12, 30, 8, '#8fdcc0', 0);
  for (let i = 0; i < 14; i++) p.R(48 + (i * 23 % 46), 12 + (i * 11 % 14), 1, 1, '#5aa890');
  p.E(56, 34, 12, 11, '#ffffff'); p.E(86, 34, 9, 8, '#ffffff'); p.E(53, 36, 5, 5, f === 2 ? '#ff2b4a' : '#6a35d8'); p.E(84, 36, 4, 4, f === 2 ? '#ff2b4a' : '#6a35d8'); p.R(51, 35, 2, 2, '#ffffff');
  p.L(42, 24, 66, 27, 1.6, 1.6, PAL.tinta, 0); p.L(77, 27, 96, 22, 1.6, 1.6, PAL.tinta, 0); p.L(68, 34, 76, 34, .8, .8, '#cfa23a', 0); p.L(44, 34, 38, 30, .8, .8, '#cfa23a', 0);
  p.L(56, 49, 70, 47, 2.4, 2, '#5a4a8a'); p.L(70, 47, 84, 49, 2, 2.4, '#5a4a8a'); if (f === 1) p.E(70, 54, 8, 4, '#4a0f3a');
  p.P([[38, 14], [46, -2], [94, -2], [102, 14]], '#5a35b0'); p.R(38, 11, 65, 4, '#F6FF3D');
});
function mezH(c) { return '#' + mez(hex(c), [20, 5, 50], .45).map(v => v.toString(16).padStart(2, '0')).join(''); }
const manoG = f => spr('mano' + f, 44, 40, p => { p.B(12, 2, 20, 10, '#3b3f8f'); p.E(22, 20, 13, 10, '#a8f0d0'); for (let i = 0; i < 4; i++) p.L(12 + i * 6, 24, 11 + i * 6, f ? 28 : 34, 3, 2.4, '#a8f0d0'); });
const sello = () => spr('sello', 60, 62, p => { p.E(30, 10, 11, 9, '#d8261f'); p.L(30, 16, 30, 34, 5, 7, '#d8261f'); p.B(4, 38, 52, 14, '#7a3a20'); p.B(6, 52, 48, 6, '#FF2BD6'); });

/* ---------- objetos ---------- */
const obj = (k) => spr('o' + k, 26, 26, p => {
  const orb = (c, fn) => { p.E(13, 13, 10, 10, c); p.E(9, 8, 3, 2, '#ffffff', 0); fn(); };
  ({
    taco: () => { p.P([[2, 19], [4, 11], [13, 5], [22, 11], [24, 19]], '#ffc23a');[5, 9, 13, 17, 21].forEach((x, i) => p.E(x, 9 - Math.abs(2 - i) * -1.4 - 1, 2.6, 2.2, i % 2 ? '#6adf3a' : '#e8463a')); p.P([[3, 21], [5, 14], [13, 9], [21, 14], [23, 21]], '#ffd86a'); },
    esp: () => { p.M(3, 3, ['.........oo.........', '........oyyo........', '........oyyo........', '.......oyyyyo.......', 'oooooooyyyyyyooooooo', '.oyyyyyyyyyyyyyyyyo.', '..oyyyyyyyyyyyyyyo..', '...oyyyyyyyyyyyyo...', '....oyyyyyyyyyyo....', '....oyyyyyyyyyyo....', '...oyyyyyyyyyyyyo...', '...oyyyyyooyyyyyo...', '..oyyyyoo..ooyyyyo..', '..oyyoo......ooyyo..', '..ooo..........ooo..'], { o: PAL.tinta, y: '#7CFF3A' }); },
    rafaga: () => orb('#7CFF3A', () => [7, 12, 17].forEach((x, i) => p.L(x, 16 - i, x + 3, 16 - i, 1.4, 1.4, '#0f3a10', 0))),
    chile: () => orb('#ff4a2a', () => { p.L(9, 9, 16, 18, 2.6, .8, '#7a0a10', 0); p.R(8, 6, 3, 3, '#7CFF3A'); }),
    rockola: () => orb('#FF2BD6', () => { p.L(11, 17, 11, 8, 1, 1, '#ffffff', 0); p.L(11, 8, 17, 7, 1, 1, '#ffffff', 0); p.L(17, 7, 17, 15, 1, 1, '#ffffff', 0); p.E(9, 17, 2.4, 2, '#ffffff', 0); p.E(15, 15, 2.4, 2, '#ffffff', 0); }),
    cohete: () => orb('#22E6FF', () => { p.L(9, 17, 16, 10, 2, 2, '#d81e4a', 0); p.R(16, 7, 3, 3, '#ffffff'); p.R(7, 17, 3, 3, '#F6FF3D'); }),
    estrella: () => p.M(6, 6, ['......o......', '.....oyo.....', '.....oyo.....', 'ooooooyoooooo'.slice(0, 13), '.oyyyyyyyyyo.', '..oyyyyyyyo..', '...oyyyyyo...', '..oyyyoyyyo..', '..oyoo.ooyo..', '..oo.....oo..'], { o: PAL.tinta, y: '#F6FF3D' }),
    caja: () => { p.B(2, 4, 22, 21, '#c9803a'); p.B(4, 6, 18, 17, '#9a5a28', 0); p.L(5, 7, 20, 21, 1.4, 1.4, '#c9803a', 0); p.L(20, 7, 5, 21, 1.4, 1.4, '#c9803a', 0); p.B(9, 10, 8, 8, '#F6FF3D', 0); p.M(11, 11, ['.oo.', 'oooo', 'oooo', '.oo.'], { o: '#7a3a10' }); }
  })[k]();
});

/* ---------- fondos ---------- */
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function cielo(w, h, cs) {
  const p = new Px(w, h), C = cs.map(hex);
  for (let y = 0; y < h; y++) { const t = y / (h - 1) * (C.length - 1) * 4, i = Math.floor(t), fr = t - i; for (let x = 0; x < w; x++) { const j = i + (fr > (BAY[(y % 4) * 4 + x % 4] + .5) / 16 ? 1 : 0), a = Math.min(C.length - 2, Math.floor(j / 4)), u = j / 4 - a; p.set(x, y, mez(C[a], C[a + 1], Math.min(1, u))); } }
  return p;
}
const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const capa = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), azar(w * 7 + 13)); return c; };
const rr = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, w | 0, h | 0); };
const letrero = (g, x, y, t, c, c2 = '#ffffff') => { const w = t.length * 6 + 8; rr(g, x - 2, y - 2, w + 4, 17, c); rr(g, x, y, w, 13, '#1b0633'); txt(g, t, x + 5, y + 3, c2, { s: 0 }); g.globalAlpha = .18; rr(g, x - 6, y - 6, w + 12, 25, c); g.globalAlpha = 1; };

const FONDOS = [
  () => { // Barrio neón
    const s = cielo(W, H, ['#2A0B4A', '#7a1a8c', '#FF2BD6', '#ff7a5a', '#ffd06a']); const r = azar(5);
    for (let i = 0; i < 70; i++) s.set(r() * W, r() * 90, [255, 240, 255]);
    s.E(330, 128, 46, 46, '#ffe06a', 0); for (let i = 0; i < 6; i++) { const y = 128 + i * 8; for (let q = 0; q < 1 + i; q++) for (let x = 280; x < 380; x++) if ((x - 330) ** 2 + (y + q - 128) ** 2 < 2170) s.set(x, y + q, [255, 98, 130]); }
    return [
      [0, s.lienzo()],
      [.12, capa(640, H, (g, r) => { // volcanes y ciudad lejana
        g.fillStyle = '#8a2a9a'; g.beginPath(); g.moveTo(0, 200); g.lineTo(110, 112); g.lineTo(126, 118); g.lineTo(142, 111); g.lineTo(260, 196); g.lineTo(380, 150); g.lineTo(430, 128); g.lineTo(452, 130); g.lineTo(560, 186); g.lineTo(640, 200); g.lineTo(640, H); g.lineTo(0, H); g.fill();
        g.fillStyle = '#ffd0f0'; g.beginPath(); g.moveTo(94, 125); g.lineTo(110, 112); g.lineTo(126, 118); g.lineTo(142, 111); g.lineTo(158, 123); g.lineTo(146, 128); g.lineTo(134, 122); g.lineTo(120, 131); g.lineTo(108, 124); g.fill();
        for (let x = 0; x < 640; x += 14 + r() * 14) { const h = 24 + r() * 46; rr(g, x, 214 - h, 20, h + 60, '#6a1c86'); for (let i = 0; i < 5; i++) rr(g, x + 3 + (i % 3) * 5, 218 - h + r() * h * .7, 2, 2, '#ff9ad8'); }
      })],
      [.32, capa(960, H, (g, r) => {
        let x = 0; while (x < 940) {
          const w = 54 + r() * 50, h = 60 + r() * 66, b = 226 - h, c = ['#4a1470', '#551878', '#3f1066'][r() * 3 | 0]; rr(g, x, b, w, h + 50, c); rr(g, x, b, w, 3, '#7a2a9c'); rr(g, x + w - 6, b, 6, h, '#35095a');
          for (let j = b + 10; j < 216; j += 13) for (let i = x + 7; i < x + w - 12; i += 12) rr(g, i, j, 6, 7, r() > .55 ? ['#ffd06a', '#22E6FF', '#ff7ad8'][r() * 3 | 0] : '#2a0b4a');
          if (r() > .4) { rr(g, x + 14, b - 14, 16, 14, '#6a2a5a'); rr(g, x + 12, b - 17, 20, 4, '#8a3a6a'); } else { rr(g, x + w / 2, b - 22, 1, 22, '#7a2a9c'); rr(g, x + w / 2 - 6, b - 18, 13, 1, '#7a2a9c'); }
          x += w + 4;
        }
        letrero(g, 60, 120, 'TACOS 24 H', '#FF2BD6', '#F6FF3D'); letrero(g, 420, 134, 'HOTEL', '#22E6FF'); letrero(g, 690, 118, 'KARAOKE', '#7CFF3A', '#FF8A1F');
      })],
      [.68, capa(1200, H, (g, r) => {
        const casas = [['ABARROTES', '#e8463a', '#ffb03a'], ['FLORES', '#1f9aa8', '#7CFF3A'], ['TLAPALERÍA', '#d8a02a', '#22E6FF'], ['PELUQUERÍA', '#c23a9a', '#F6FF3D'], ['DISCOS', '#4a5ad8', '#FF2BD6']];
        casas.forEach(([t, c, n], i) => {
          const x = i * 240 + 8, w = 180, b = 138 - (i % 2) * 14, d = '#' + mez(hex(c), [42, 11, 74], .42).map(v => v.toString(16).padStart(2, '0')).join(''), d2 = mezH(d);
          const pie = 234; /* todas llegan al piso, sin importar su altura */ rr(g, x, b, w, pie - b, d); rr(g, x, b, w, 4, c); rr(g, x, 202, w, pie - 202, d2); for (let k = 0; k < 14; k++) rr(g, x + r() * w, b + 8 + r() * 50, 6, 2, d2);
          rr(g, x + 14, b + 32, 52, pie - b - 32, '#1b0633'); for (let y = b + 34; y < 226; y += 6) rr(g, x + 14, y, 52, 2, '#4a3a6a'); // cortina metálica
          rr(g, x + 84, b + 34, 46, 32, '#ffd06a'); rr(g, x + 86, b + 36, 20, 28, '#ff9a4a'); rr(g, x + 108, b + 36, 20, 28, '#ffb86a'); rr(g, x + 80, b + 66, 54, 4, c);
          for (let k = 0; k < 9; k++) rr(g, x + 76 + k * 7, b + 26, 7, 8, k % 2 ? '#fff4dc' : n);
          rr(g, x + 146, b + 36, 22, pie - b - 36, d2); rr(g, x + 149, b + 40, 16, 20, '#22557a'); letrero(g, x + 20, b + 9, t, n);
          rr(g, x + 208, 96, 3, 132, '#2a0b4a'); rr(g, x + 196, 98, 27, 3, '#2a0b4a'); g.globalAlpha = .13; g.fillStyle = '#F6FF3D'; g.beginPath(); g.moveTo(x + 192, 104); g.lineTo(x + 228, 104); g.lineTo(x + 244, 228); g.lineTo(x + 176, 228); g.fill(); g.globalAlpha = 1; rr(g, x + 200, 100, 19, 4, '#F6FF3D');
        });
        // papel picado
        for (let x = 0; x < 1200; x++) { const y = 84 + Math.sin(x % 240 / 240 * Math.PI) * 18; rr(g, x, y, 1, 1, '#fff4dc'); if (x % 15 === 2) { const c = [PAL.mag, PAL.lima, PAL.cian, PAL.lim, PAL.nar][(x / 15 | 0) % 5]; rr(g, x, y + 1, 11, 10, c); rr(g, x + 3, y + 4, 2, 2, '#4a1470'); rr(g, x + 7, y + 4, 2, 2, '#4a1470'); rr(g, x + 4, y + 8, 3, 1, '#4a1470'); rr(g, x + 1, y + 11, 2, 2, c); rr(g, x + 5, y + 11, 2, 2, c); rr(g, x + 9, y + 11, 2, 2, c); } }
      })]
    ];
  },
  () => { // La fábrica
    const s = cielo(W, H, ['#12062e', '#3a1470', '#7a2a7a', '#c8503a']);
    return [
      [0, s.lienzo()],
      [.15, capa(640, H, (g, r) => {
        for (let i = 0; i < 4; i++) { const x = i * 160 + 20; rr(g, x, 40, 96, 120, '#1b0a3c'); rr(g, x + 4, 44, 88, 112, '#ff8a4a'); rr(g, x + 4, 100, 88, 56, '#ff5a7a'); for (let k = 0; k < 4; k++) rr(g, x + 4 + k * 22 + 20, 44, 3, 112, '#1b0a3c'); for (let k = 1; k < 4; k++) rr(g, x + 4, 44 + k * 28, 88, 3, '#1b0a3c'); rr(g, x + 24, 96, 14, 60, '#5a1a6a'); rr(g, x + 26, 76 - i * 3, 10, 24 + i * 3, '#5a1a6a'); rr(g, x + 56, 112, 26, 44, '#5a1a6a'); }
        rr(g, 0, 170, 640, 100, '#1b0a3c'); for (let x = 0; x < 640; x += 32) rr(g, x, 170, 2, 100, '#2f1460');
      })],
      [.38, capa(960, H, (g, r) => {
        for (let i = 0; i < 6; i++) { // tanques
          const x = i * 160 + 14, c = ['#7CFF3A', '#FF2BD6', '#FF8A1F', '#22E6FF', '#F6FF3D', '#FF2BD6'][i], d = mezH(c);
          rr(g, x, 92, 92, 130, '#2f1a5c'); rr(g, x + 4, 92, 6, 130, '#5a3a9a'); rr(g, x + 80, 92, 12, 130, '#1f0f44'); rr(g, x - 4, 86, 100, 8, '#5a3a9a'); rr(g, x - 4, 92, 100, 2, '#1f0f44');
          rr(g, x + 16, 106, 58, 84, '#12062e'); rr(g, x + 18, 128 - (i % 3) * 8, 54, 60 + (i % 3) * 8, d); rr(g, x + 18, 128 - (i % 3) * 8, 54, 5, c); for (let k = 0; k < 12; k++) rr(g, x + 22 + r() * 44, 140 + r() * 40, 3, 3, c); rr(g, x + 21, 108, 4, 78, 'rgba(255,255,255,.25)');
          rr(g, x + 104, 0, 14, 226, '#3a2070'); rr(g, x + 106, 0, 3, 226, '#7a5ac8');[40, 120, 190].forEach(y => rr(g, x + 101, y, 20, 7, '#5a3a9a')); rr(g, x + 30, 0, 10, 88, '#3a2070'); rr(g, x + 32, 0, 2, 88, '#7a5ac8');
        }
        rr(g, 0, 52, 960, 9, '#2a1456'); for (let x = 0; x < 960; x += 24) rr(g, x, 53, 12, 7, '#cfa23a');
      })],
      [.7, capa(1200, H, (g, r) => {
        for (let i = 0; i < 5; i++) { const x = i * 240; rr(g, x + 100, 0, 2, 38, '#12062e'); rr(g, x + 88, 38, 27, 9, '#cfa23a'); rr(g, x + 94, 47, 15, 3, '#fff4dc'); g.globalAlpha = .12; g.fillStyle = '#ffe06a'; g.beginPath(); g.moveTo(x + 90, 50); g.lineTo(x + 113, 50); g.lineTo(x + 160, 226); g.lineTo(x + 43, 226); g.fill(); g.globalAlpha = 1; }
        for (let i = 0; i < 4; i++) { const x = i * 300 + 150; rr(g, x, 176, 84, 50, '#24104a'); rr(g, x, 176, 84, 3, '#5a3a9a'); for (let k = 0; k < 5; k++) { rr(g, x + 6 + k * 15, 184, 12, 16, '#12062e'); rr(g, x + 8 + k * 15, 190, 8, 8, ['#7CFF3A', '#FF8A1F', '#FF2BD6'][k % 3]); rr(g, x + 7 + k * 15, 182, 10, 3, '#fff4dc'); } }
        letrero(g, 30, 168, 'ZONA DE MEZCLA', '#FF8A1F', '#F6FF3D'); letrero(g, 600, 160, 'CASCO OBLIGATORIO', '#22E6FF'); letrero(g, 960, 168, '0 DÍAS SIN DERRAMES', '#FF2BD6');
      })]
    ];
  },
  () => { // Oficinas del portal
    const s = cielo(W, H, ['#0d0430', '#2A0B4A', '#4a1a9a', '#0f7a9a', '#7CFF3A']); const r = azar(9);
    for (let i = 0; i < 160; i++) s.set(r() * W, r() * 200, r() > .7 ? [34, 230, 255] : [255, 240, 255]);
    s.E(90, 66, 34, 34, '#FF2BD6', 0); s.E(80, 58, 9, 6, '#ff8ae8', 0); s.E(102, 80, 7, 5, '#a81a9a', 0); for (let a = 0; a < 6.3; a += .008) { const x = 90 + Math.cos(a) * 58, y = 66 + Math.sin(a) * 12; if (Math.sin(a) > 0 || Math.abs(x - 90) > 34) { s.set(x, y, [246, 255, 61]); s.set(x, y + 1, [255, 138, 31]); } } s.E(400, 40, 14, 14, '#22E6FF', 0);
    return [
      [0, s.lienzo()],
      [.14, capa(640, H, (g, r) => { for (let i = 0; i < 7; i++) { const x = i * 92 + 10, y = 110 + r() * 60, w = 50 + r() * 30; g.fillStyle = '#3a1a80'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w * .7, y + 26); g.lineTo(x + w * .45, y + 44); g.lineTo(x + w * .2, y + 20); g.fill(); rr(g, x, y - 3, w, 4, '#6a3ad8'); rr(g, x + 8, y - 34, 20, 32, '#54289c'); for (let k = 0; k < 4; k++) { rr(g, x + 10, y - 32 + k * 8, 16, 6, '#3a1a80'); rr(g, x + 16, y - 30 + k * 8, 4, 1, '#22E6FF'); } } })],
      [.36, capa(960, H, (g, r) => {
        for (let i = 0; i < 5; i++) { // archiveros gigantes
          const x = i * 192 + 10, h = 110 + (i * 37 % 50), b = 226 - h; rr(g, x, b, 78, h + 40, '#2a3a7a'); rr(g, x, b, 78, 4, '#5a7ad8'); rr(g, x + 70, b, 8, h, '#1a2456'); for (let y = b + 10; y < 214; y += 26) { rr(g, x + 6, y, 62, 21, '#34489a'); rr(g, x + 6, y, 62, 2, '#5a7ad8'); rr(g, x + 28, y + 8, 18, 4, '#F6FF3D'); if (r() > .55) { rr(g, x + 14, y - 7, 18, 8, '#fff4dc'); rr(g, x + 36, y - 5, 14, 6, '#c8f0ff'); } }
          const px = x + 104; for (let k = 0; k < 22; k++) rr(g, px + (k * 7 % 5) - 2, 222 - k * 5, 50, 4, k % 3 ? '#e8dcf4' : '#b8a4d8'); // torres de papel
          g.fillStyle = '#fff4dc'; g.beginPath(); g.arc(px + 24, 66, 17, 0, 7); g.fill(); g.strokeStyle = '#FF2BD6'; g.lineWidth = 3; g.stroke(); rr(g, px + 23, 54, 2, 13, '#2a0b4a'); rr(g, px + 24, 65, 9, 2, '#2a0b4a');
        }
      })],
      [.7, capa(1200, H, (g, r) => {
        for (let i = 0; i < 4; i++) {
          const x = i * 300 + 14; rr(g, x, 128, 150, 98, '#3b2a86'); rr(g, x, 128, 150, 4, '#7CFF3A'); for (let k = 0; k < 2; k++) { rr(g, x + 10 + k * 70, 152, 58, 40, '#12062e'); rr(g, x + 12 + k * 70, 154, 54, 36, '#1f7a8a'); for (let q = 0; q < 6; q++) rr(g, x + 12 + k * 70 + q * 9, 154, 2, 36, '#12062e'); rr(g, x + 6 + k * 70, 192, 66, 5, '#cfa23a'); }
          rr(g, x, 200, 150, 26, '#2a1a66'); letrero(g, x + 26, 134, 'VENTANILLA ' + (i * 4 + 3), '#22E6FF'); if (i % 2) letrero(g, x + 176, 150, 'CERRADO', '#FF2BD6', '#F6FF3D'); else { rr(g, x + 206, 160, 26, 40, '#d81e7a'); rr(g, x + 210, 166, 18, 8, '#fff4dc'); rr(g, x + 217, 200, 4, 26, '#2a0b4a'); letrero(g, x + 172, 138, 'TOME TURNO', '#F6FF3D'); }
        }
      })]
    ];
  }
];
const SUELO = [
  g => { rr(g, 0, 0, 64, 60, '#35105a'); rr(g, 0, 0, 64, 3, '#ffb0e8'); rr(g, 0, 3, 64, 8, '#a04a9c'); rr(g, 0, 11, 64, 2, '#2a0b4a'); rr(g, 31, 3, 1, 8, '#5a1f70'); rr(g, 63, 3, 1, 8, '#5a1f70'); for (let i = 0; i < 26; i++) rr(g, i * 29 % 64, 16 + i * 17 % 30, 2, 1, i % 2 ? '#4f1a7c' : '#230640'); rr(g, 6, 26, 26, 3, '#F6FF3D'); },
  g => { rr(g, 0, 0, 64, 60, '#241048'); rr(g, 0, 0, 64, 2, '#fff0b0'); for (let i = 0; i < 8; i++) rr(g, i * 8, 2, 4, 5, '#cfa23a'), rr(g, i * 8 + 4, 2, 4, 5, '#1b0633'); rr(g, 0, 7, 64, 2, '#7a5ac8'); for (let i = 0; i < 2; i++) { rr(g, i * 32 + 1, 12, 30, 20, '#3a2070'); rr(g, i * 32 + 1, 12, 30, 1, '#5a3a9a'); rr(g, i * 32 + 4, 15, 2, 2, '#8f7ac8'); rr(g, i * 32 + 26, 15, 2, 2, '#8f7ac8'); } },
  g => { rr(g, 0, 0, 64, 60, '#1c0f5a'); for (let i = 0; i < 4; i++) { rr(g, i * 16, 0, 16, 9, i % 2 ? '#c8f0ff' : '#6a3ad8'); rr(g, i * 16, 9, 16, 5, i % 2 ? '#7a9ad8' : '#3a1a80'); } rr(g, 0, 0, 64, 1, '#ffffff'); rr(g, 0, 14, 64, 2, '#7CFF3A'); for (let i = 0; i < 12; i++) rr(g, i * 23 % 64, 20 + i * 11 % 26, 2, 2, i % 3 ? '#3a1a9a' : '#22E6FF'); }
].map(f => capa(64, 60, f));
const PLAT = [['#ff5a8a', '#fff4dc', '#7a1a5a'], ['#cfa23a', '#fff0b0', '#5a3a9a'], ['#fff4dc', '#ffffff', '#6a3ad8']];
function plataforma(g, n, x, y, w) { const [a, b, c] = PLAT[n]; rr(g, x, y, w, 9, PAL.tinta); rr(g, x + 1, y, w - 2, 2, b); for (let i = 1; i < w - 1; i += 10) rr(g, x + i, y + 2, Math.min(10, w - 1 - i), 5, (i / 10 | 0) % 2 ? a : n === 0 ? '#fff4dc' : mezH(a)); rr(g, x + 5, y + 9, 3, 6, c); rr(g, x + w - 8, y + 9, 3, 6, c); }

const RETR = {}; for (const k of HID) { RETR[k] = new Image(); RETR[k].src = 'retratos/' + k + '.png'; }
