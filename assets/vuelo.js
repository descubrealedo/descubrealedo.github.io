/* Portada: vuelo hasta Aledo. Son imágenes sacadas de nuestro mapa 3D que avanzan al bajar la página.
   Si algo falla, o la persona prefiere menos movimiento o ahorra datos, se queda la foto fija. */
(function () {
  // Distancia de la cámara en cada imagen: sirve para enlazar una con la siguiente sin saltos.
  var SERIES = {
    ordenador: [2500,2423.6,2329.3,2222.5,2108.6,1991.9,1876.4,1765.2,1660.9,1565.2,1479.4,1399,1322.1,1248.7,1178.6,1111.8,1048.3,987.9,930.5,876.1,824.6,775.8,729.6,685.8,644.3,605.1,567.9,532.6,499.2,467.6,436.9,405.6,375,346,319.5,295.9,275.5,258.5,244.9,235],
    movil: [2350,2279.8,2190.5,2088.8,1980.8,1871.8,1766.2,1667.7,1578.6,1494.8,1414.1,1336.4,1261.4,1189.2,1119.6,1052.6,988,925.8,866.3,809.4,755.4,704.3,656.1,610.9,566.9,521.8,478.3,438.4,403.3,374.1,351.1,335]
  };
  var FUNDIDO = 0.78, MARGEN = 1.092, PASO = 4, VERSION = '2';

  var track = document.getElementById('hx-track'), conexion = navigator.connection;
  if (!track || !window.createImageBitmap || !window.fetch || !window.Promise ||
      matchMedia('(prefers-reduced-motion: reduce)').matches || (conexion && conexion.saveData)) return;

  var stage = track.querySelector('.hx-stage'), hero = stage.querySelector('.hx');
  var intro = hero.querySelector('.hx__intro'), hint = hero.querySelector('.hx__hint'), credit = hero.querySelector('.hx__credit');
  var endEl = document.getElementById('hx-end');
  var canvas = document.createElement('canvas'), ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;
  document.getElementById('aerial').appendChild(canvas);

  var serie, D, blobs, fotos, pedidos, cola, activas, tanda = 0, todo = false, listo = false;
  var meta = 0, vista = 0, cuadro = 0, antes = 0, movido = 0;

  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function suave(t) { return t * t * (3 - 2 * t); }
  function cual() { return stage.offsetWidth / stage.offsetHeight < 0.85 ? 'movil' : 'ordenador'; }

  function empieza() {
    tanda++;
    Object.keys(fotos || {}).forEach(suelta);
    serie = cual(); D = SERIES[serie];
    blobs = {}; fotos = {}; pedidos = {}; cola = []; activas = 0;
    // Primero unas pocas repartidas por todo el vuelo; el resto, cuando se empieza a bajar.
    encola(0);
    for (var i = PASO; i < D.length; i += PASO) encola(i);
    encola(D.length - 1);
    if (todo) completa();
  }
  function completa() {
    todo = true;
    for (var i = 2; i < D.length; i += 2) encola(i);
    for (i = 1; i < D.length; i++) encola(i);
  }
  function encola(i) {
    if (pedidos[i]) return;
    pedidos[i] = true; cola.push(i); baja();
  }
  function baja() {
    // La primera va sola para que la portada salga cuanto antes.
    while (cola.length && activas < (blobs[0] ? 4 : 1)) trae(cola.shift(), tanda, 0);
  }
  function trae(i, t, intento) {
    activas++;
    fetch('vuelo/' + serie + '/' + (i < 10 ? '0' : '') + i + '.webp?v=' + VERSION).then(function (r) {
      if (!r.ok) throw Error(r.status);
      return r.blob();
    }).then(function (b) {
      if (t !== tanda) return;
      activas--; blobs[i] = b;
      prepara(); baja();
    }).catch(function () {
      if (t !== tanda) return;
      activas--;
      if (intento < 2) setTimeout(function () { if (t === tanda) trae(i, t, intento + 1); }, 1200);
      else if (i === 0) apaga();
      else baja();
    });
  }

  // Las dos imágenes ya bajadas entre las que cae la posición
  function vecinas(v) {
    var a = Math.min(Math.floor(v), D.length - 1), b = a + 1;
    while (a > 0 && !blobs[a]) a--;
    while (b < D.length && !blobs[b]) b++;
    return [a, b < D.length ? b : a];
  }
  // Solo se tienen abiertas las de alrededor, para no llenar la memoria del móvil.
  function prepara() {
    if (!blobs[0]) return;
    var n = vecinas(vista), quiero = {}, i, k;
    quiero[n[0]] = quiero[n[1]] = true;
    for (i = n[1] + 1, k = 0; i < D.length && k < 3; i++) if (blobs[i]) { quiero[i] = true; k++; }
    for (i = n[0] - 1, k = 0; i >= 0 && k < 2; i--) if (blobs[i]) { quiero[i] = true; k++; }
    Object.keys(fotos).forEach(function (j) { if (!quiero[j] && fotos[j] !== 'abriendo') suelta(j); });
    Object.keys(quiero).forEach(function (j) { if (!fotos[j]) abre(j, tanda); });
  }
  function abre(i, t) {
    fotos[i] = 'abriendo';
    createImageBitmap(blobs[i]).then(function (f) {
      if (t !== tanda) { f.close(); return; }
      fotos[i] = f; pide();
      if (!listo) { listo = true; hero.classList.add('is-3d'); pinta(); textos(); }
    }).catch(function () { if (t === tanda) apaga(); });
  }
  function suelta(i) { if (fotos[i] && fotos[i].close) fotos[i].close(); delete fotos[i]; }
  function abierta(i) { return fotos[i] && fotos[i] !== 'abriendo'; }

  function pon(f, escala) {
    var w = canvas.width, h = canvas.height, k = Math.max(w / f.width, h / f.height) * escala;
    ctx.drawImage(f, (w - f.width * k) / 2, (h - f.height * k) / 2, f.width * k, f.height * k);
  }
  function pinta() {
    var n = vecinas(vista), a = n[0], b = n[1], t = a === b ? 0 : (vista - a) / (b - a);
    if (!abierta(a)) {
      // Aún abriéndose: vale la más cercana que ya esté
      var cerca = Object.keys(fotos).filter(abierta).sort(function (x, y) { return Math.abs(x - vista) - Math.abs(y - vista); })[0];
      if (cerca === undefined) return;
      a = b = Number(cerca); t = 0;
    }
    var d = t ? D[a] * Math.pow(D[b] / D[a], t) : D[a];
    ctx.globalAlpha = 1;
    pon(fotos[a], MARGEN * D[a] / d);
    if (t && abierta(b)) {
      ctx.globalAlpha = suave(t);
      pon(fotos[b], Math.max(1, MARGEN * D[b] / d));
    }
  }

  function progreso() {
    var recorrido = track.offsetHeight - stage.offsetHeight;
    return recorrido > 0 ? cl(-track.getBoundingClientRect().top / recorrido) : 0;
  }
  function textos() {
    var p = progreso(), fuera = cl((p - 0.06) / 0.28), fin = suave(cl((p - FUNDIDO) / (1 - FUNDIDO)));
    hero.style.setProperty('--intro-out', String(fuera));
    intro.inert = fuera > 0.6;
    hero.style.setProperty('--shade', String(1 - 0.85 * cl(p / 0.35)));
    endEl.style.setProperty('--landing', String(fin));
    endEl.inert = fin < 0.6;
    credit.inert = fin === 1;
    hint.style.opacity = String(1 - cl(p / 0.08));
    meta = cl(p / FUNDIDO) * (D.length - 1);
  }
  function anda(ahora) {
    cuadro = 0;
    if (!listo) return;
    var paso = Math.min(60, ahora - antes || 16); antes = ahora;
    // Sigue al dedo con un poco de inercia y, al parar, se queda en una imagen limpia.
    var destino = ahora - movido > 140 ? Math.round(meta) : meta;
    vista += (destino - vista) * (1 - Math.exp(-paso / 70));
    if (Math.abs(destino - vista) < 0.01) vista = destino;
    prepara(); pinta();
    if (vista !== destino || ahora - movido <= 160) pide();
  }
  function pide() { if (!cuadro && listo) cuadro = requestAnimationFrame(anda); }

  function mide() {
    if (!stage.offsetWidth) return;
    if (serie !== cual()) { vista = 0; empieza(); }
    var f = serie === 'movil' ? 720 : 1600, e = Math.min(window.devicePixelRatio || 1, 2, f / stage.offsetWidth);
    var w = Math.round(stage.offsetWidth * e), h = Math.round(stage.offsetHeight * e);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; if (listo) { textos(); pinta(); } }
  }
  function apaga() {
    tanda++; listo = false;
    removeEventListener('scroll', alBajar); removeEventListener('resize', mide);
    hero.classList.remove('is-3d'); hero.classList.add('is-foto');
    credit.inert = false; canvas.remove();
    dispatchEvent(new Event('scroll'));
  }
  function alBajar() {
    if (track.getBoundingClientRect().bottom < 0) return;
    if (!todo && scrollY > 4) completa();
    if (!listo) return;
    textos(); movido = performance.now(); pide();
  }

  endEl.inert = true;
  mide();
  addEventListener('resize', mide); // también avisa al volver de un apartado completo
  addEventListener('scroll', alBajar, { passive: true });
})();
