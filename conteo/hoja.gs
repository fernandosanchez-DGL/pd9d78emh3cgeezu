/** Operación Pa'llá · conteo anónimo de partidas. Pegar completo en Extensiones > Apps Script. */
var COLS = ['fecha', 'jugador', 'partida', 'evento', 'modo', 'nivel', 'jefe', 'personaje', 'dificultad', 'jugadores', 'segundo', 'puntos', 'segundos', 'equipo', 'origen'];
var NIVELES = ["BARRIO NEÓN","CARNAVAL","CARRETERA A LA COSTA","FÁBRICA DE GOMITAS","ROBOT DE GOMITA","CIELO ROSA","GOMITA GIGANTE","ESTACIÓN ESPACIAL PA'LLÁ","EL ÚLTIMO METRO","PARADISE"];
var DIFIC = ["TRANQUI","NORMAL","PICANTE"];
var VALE = {
  evento: ['empieza', 'pasa', 'pierde', 'reintenta', 'sale', 'termina', 'gana'], modo: ['historia', 'reto', 'sinfin'],
  personaje: ['niki', 'pugcheco', 'gomini', 'chibi-gomi', ''], equipo: ['celular', 'computadora'], origen: ['tienda', 'link']
};
var ZONA = 'America/Mexico_City', MAXFILAS = 200000;

function onOpen() { SpreadsheetApp.getUi().createMenu('Juego').addItem('Actualizar resumen', 'resumen').addToUi(); }
function doGet() { resumen(); return ContentService.createTextOutput('El conteo del juego está listo.'); }

function doPost(e) {
  try {
    var t = e && e.postData && e.postData.contents || ''; if (t.length > 1000) return fin_();
    var fila = revisa_(JSON.parse(t)); if (!fila) return fin_();
    var h = datos_(); if (h.getLastRow() < MAXFILAS) h.appendRow(fila);
    var c = CacheService.getScriptCache(); if (!c.get('resumen')) { c.put('resumen', '1', 300); resumen(); } // como mucho cada 5 minutos
  } catch (x) { }
  return fin_();
}
function fin_() { return ContentService.createTextOutput('ok'); }

/** Solo entran los datos esperados; cualquier otra cosa se descarta. */
function revisa_(d) {
  if (!d || !/^[0-9a-f]{16}$/.test(d.id) || !/^[0-9a-f]{16}$/.test(d.partida)) return null;
  for (var k in VALE) if (VALE[k].indexOf(d[k]) < 0) return null;
  var n = function (v, a, b) { v = Math.round(Number(v)); return isFinite(v) && v >= a && v <= b ? v : null; };
  var r = [n(d.nivel, 1, NIVELES.length), n(d.jefe, 0, 2), n(d.dificultad, 0, DIFIC.length - 1), n(d.jugadores, 1, 2), n(d.segundo, 0, 1), n(d.puntos, 0, 1e8), n(d.segundos, 0, 86400)];
  if (r.indexOf(null) >= 0) return null;
  return [new Date(), 'j-' + d.id, 'p-' + d.partida, d.evento, d.modo, r[0], r[1], d.personaje, r[2], r[3], r[4], r[5], r[6], d.equipo, d.origen];
}

function datos_() {
  var l = SpreadsheetApp.getActiveSpreadsheet(), h = l.getSheetByName('Datos');
  if (!h) { h = l.insertSheet('Datos'); h.appendRow(COLS); h.setFrozenRows(1); }
  return h;
}

function resumen() {
  var h = datos_(), n = h.getLastRow() - 1, f = n > 0 ? h.getRange(2, 1, n, COLS.length).getValues() : [];
  var t = calcula_(f, function (d) { return Utilities.formatDate(new Date(d), ZONA, 'yyyy-MM-dd'); });
  var l = SpreadsheetApp.getActiveSpreadsheet(), r = l.getSheetByName('Resumen') || l.insertSheet('Resumen', 0);
  var ancho = 6, sal = t.map(function (x) { x = x.slice(); while (x.length < ancho) x.push(''); return x; });
  r.clearContents(); r.clearFormats(); r.getRange(1, 1, sal.length, ancho).setNumberFormat('@').setValues(sal.map(function (x) { return x.map(String); }));
  t.forEach(function (x, i) { if (x.length === 1 && x[0]) r.getRange(i + 1, 1).setFontWeight('bold').setFontSize(12); });
  r.setColumnWidth(1, 260);
}

/** Recibe las filas y devuelve las tablas del resumen. */
function calcula_(F, dia) {
  var P = {}, jug = {}, dias = {}, niv = NIVELES.map(function () { return { lle: {}, pas: {}, per: 0, jef: 0, ber: 0 }; }), pers = {}, dif = DIFIC.map(function () { return [0, 0]; }), eq = {}, ori = {}, modos = {}, rec = null;
  F.forEach(function (r) {
    var j = r[1], p = r[2], ev = r[3], h = r[4] === 'historia', k = dia(r[0]), otro = r[10] == 1; jug[j] = 1; dias[k] = dias[k] || { j: {}, p: 0 }; dias[k].j[j] = 1;
    if (ev === 'empieza') { pers[r[7]] = (pers[r[7]] || 0) + 1; eq[r[13]] = (eq[r[13]] || 0) + 1; ori[r[14]] = (ori[r[14]] || 0) + 1; }
    if (otro) return; // el segundo celular de una pareja no cuenta doble
    var q = P[p] = P[p] || { s: 0, h: h, d: r[8], fin: 0, dos: r[9] == 2 }; q.s = Math.max(q.s, r[12]);
    if (ev === 'empieza') { dias[k].p++; modos[r[4]] = (modos[r[4]] || 0) + 1; if (h) dif[r[8]][0]++; }
    if (!h) return; var N = niv[r[5] - 1]; if (!rec || r[11] > rec[0]) rec = [r[11], r[7], r[5]];
    if (ev === 'termina') { if (!q.fin) dif[r[8]][1]++; q.fin = 1; N.pas[p] = 1; } N.lle[p] = 1; if (ev === 'pasa') N.pas[p] = 1;
    if (ev === 'pierde') { N.per++; if (r[6] == 1) N.jef++; if (r[6] == 2) N.ber++; }
  });
  var L = function (o) { return Object.keys(o); }, ps = L(P).map(function (k) { return P[k]; }), his = ps.filter(function (q) { return q.h; }), ter = his.filter(function (q) { return q.fin; }).length, pct = function (a, b) { return b ? Math.round(100 * a / b) + '%' : '-'; };
  var ss = ps.map(function (q) { return q.s; }).sort(function (a, b) { return a - b; }), med = ss.length ? ss[Math.floor(ss.length / 2)] : 0;
  var T = [["OPERACIÓN PA'LLÁ · RESUMEN"], ['Personas (celulares o computadoras distintas)', L(jug).length], ['Partidas', ps.length], ['Partidas de dos jugadores', ps.filter(function (q) { return q.dos; }).length], ['Terminaron la historia', ter, pct(ter, his.length)], ['Tiempo de juego típico', Math.floor(med / 60) + ' min ' + med % 60 + ' s'], ['Puntaje más alto', rec ? rec[0] : '-', rec ? rec[1] : '', rec ? 'nivel ' + rec[2] : ''], [''],
    ['DÓNDE PIERDEN (HISTORIA)'], ['Nivel', 'Partidas que llegaron', 'Lo pasaron', 'Veces que perdieron', 'Con el jefe', 'Con el jefe berserker']];
  niv.forEach(function (N, i) { var a = L(N.lle).length; T.push([(i + 1) + '. ' + NIVELES[i], a, pct(L(N.pas).length, a), N.per, N.jef, N.ber]); });
  T.push([''], ['DIFICULTAD (HISTORIA)'], ['Dificultad', 'Partidas', 'Terminaron']); dif.forEach(function (d, i) { T.push([DIFIC[i], d[0], pct(d[1], d[0])]); });
  var lista = function (t, o) { T.push([''], [t]); L(o).sort(function (a, b) { return o[b] - o[a]; }).forEach(function (k) { T.push([k || '-', o[k]]); }); };
  lista('MODO', modos); lista('PERSONAJE', pers); lista('EQUIPO', eq); lista('DESDE DÓNDE ENTRAN', ori);
  T.push([''], ['POR DÍA'], ['Día', 'Personas', 'Partidas']); L(dias).sort().reverse().slice(0, 60).forEach(function (k) { T.push([k, L(dias[k].j).length, dias[k].p]); });
  return T;
}
