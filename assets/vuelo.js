/* Portada: vuelo hasta Aledo. Son imágenes sacadas de nuestro mapa 3D que avanzan al bajar la página.
   Si algo falla, o la persona prefiere menos movimiento o ahorra datos, se queda la foto fija. */
(function () {
  // Distancia de la cámara en cada imagen: sirve para enlazar una con la siguiente sin saltos.
  var SERIES = {
    ordenador: [2500,2430.6,2363.6,2298.6,2235.2,2173,2113.4,2055,1998.3,1942.7,1889.6,1837.1,1786.5,1737.9,1690.5,1644.4,1598.9,1555.9,1513.7,1472.6,1433.5,1395,1358,1321.8,1287.8,1254,1221.5,1190.4,1160,1130.3,1101.8,1073.3,1046,1019.8,993.6,968,943.4,919.4,895.3,872.2,849.6,827,805.3,784.1,762.9,742.5,722.2,702.2,683.1,664.4,646,628.5,611,594.2,577.8,561.8,546.2,531,516.4,501.9,488.1,474.6,461.4,448.6,436.1,423.9,412.1,400.6,389.4,378.5,368.1,357.8,347.6,338.1,328.5,319.2,310.4,301.7,293.3,285,277.1,269.5,262,254.8,247.7,240.9,234.3,227.9,221.8,215.7,210,204.3,198.8,193.6,188.4,183.5,178.7,174,169.6,165.1,160.9,156.7,152.7,148.8,144.9,141.2,137.6,134,130.6,127.2,124,120.9,117.8,114.8,112,109.2,106.5,103.9,101.4,99],
    movil: [2350,2289.6,2230.5,2173.4,2117.3,2062.3,2009.2,1958,1907.4,1858.5,1810.9,1764.8,1719.4,1674.9,1632.4,1590.4,1549.8,1510.7,1471.9,1435,1398.1,1363.3,1329.3,1295.9,1263.9,1232.6,1201.9,1172.4,1143.5,1115.8,1088.2,1061.6,1035.1,1009.7,984.9,960.5,936.7,913.5,890.7,868,846.3,824.6,803.5,782.8,762.6,742.8,723.9,705,686.5,668.8,651.6,634.4,617.9,601.8,586.1,570.7,555.8,541.1,526.9,513,499.4,486.4,473.5,460.9,448.6,436.6,425.1,413.8,402.7,392,381.5,371.3,361.5,352,342.6,333.6,324.7,316.2,308,299.9,292.1,284.5,277.1,269.9,262.9,256.2,249.5,243.2,236.9,230.8,224.9,219.1,213.4,207.9,202.6,197.4,192.2,187.3,182.5,177.8,173.2,168.8,164.5,160.3,156.3,152.4,148.6,144.9,141.4,138]
  };
  // MARGEN: ampliación mínima para que al enlazar dos imágenes nunca asome el borde.
  // RITMO: imágenes por segundo como mucho; por deprisa que se baje, el vuelo se ve pasar.
  var FUNDIDO = 0.8, MARGEN = 1.032, RITMO = 95, PRIMERAS = 24, VERSION = '3';

  var track = document.getElementById('hx-track'), conexion = navigator.connection;
  if (!track || !window.createImageBitmap || !window.fetch || !window.Promise ||
      matchMedia('(prefers-reduced-motion: reduce)').matches || (conexion && conexion.saveData)) return;

  var stage = track.querySelector('.hx-stage'), hero = stage.querySelector('.hx');
  var intro = hero.querySelector('.hx__intro'), hint = hero.querySelector('.hx__hint'), credit = hero.querySelector('.hx__credit');
  var endEl = document.getElementById('hx-end');
  var canvas = document.createElement('canvas'), ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;
  document.getElementById('aerial').appendChild(canvas);

  var serie, D, blobs, fotos, pedidos, cola, activas, hasta, tanda = 0, todo = false, listo = false;
  var meta = 0, vista = 0, cuadro = 0, antes = 0, movido = 0;

  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function suave(t) { return t * t * (3 - 2 * t); }
  function cual() { return stage.offsetWidth / stage.offsetHeight < 0.85 ? 'movil' : 'ordenador'; }

  function empieza() {
    tanda++;
    Object.keys(fotos || {}).forEach(suelta);
    serie = cual(); D = SERIES[serie];
    blobs = {}; fotos = {}; pedidos = {}; cola = []; activas = 0; hasta = -1;
    // Van en orden, para que el vuelo avance siempre de una imagen a la siguiente.
    for (var i = 0; i < PRIMERAS; i++) encola(i);
    if (todo) completa();
  }
  function completa() {
    todo = true;
    if (!D) return; // portada oculta: ya bajarán al mostrarse
    for (var i = 0; i < D.length; i++) encola(i);
  }
  function encola(i) {
    if (pedidos[i]) return;
    pedidos[i] = true; cola.push(i); baja();
  }
  function baja() {
    // La primera va sola para que la portada salga cuanto antes.
    while (cola.length && activas < (blobs[0] ? 6 : 1)) trae(cola.shift(), tanda, 0);
  }
  function trae(i, t, intento) {
    activas++;
    fetch('vuelo/' + serie + '/' + ('00' + i).slice(-3) + '.webp?v=' + VERSION).then(function (r) {
      if (!r.ok) throw Error(r.status);
      return r.blob();
    }).then(function (b) {
      if (t !== tanda) return;
      activas--; blobs[i] = b; avanza();
      prepara(); baja();
    }).catch(function () {
      if (t !== tanda) return;
      activas--;
      if (intento < 2) setTimeout(function () { if (t === tanda) trae(i, t, intento + 1); }, 1200);
      else if (i === 0) apaga();
      else { blobs[i] = null; avanza(); baja(); } // esta se salta
    });
  }

  // Hasta qué imagen está todo bajado
  function avanza() {
    while (hasta + 1 < D.length && blobs[hasta + 1] !== undefined) hasta++;
    pide();
  }
  // Solo se tienen abiertas las de alrededor, para no llenar la memoria del móvil.
  function prepara() {
    if (!blobs[0]) return;
    var sube = meta < vista, c = Math.floor(vista), i, desde = c - (sube ? 5 : 1), fin = c + (sube ? 2 : 6), abriendo = 0, orden = [];
    Object.keys(fotos).forEach(function (j) { if ((j < desde - 1 || j > fin + 1) && fotos[j] !== 'abriendo') suelta(j); });
    Object.keys(fotos).forEach(function (j) { if (fotos[j] === 'abriendo') abriendo++; });
    for (i = Math.max(0, desde); i <= fin; i++) if (blobs[i] && !fotos[i]) orden.push(i);
    // Primero las más próximas, y de tres en tres
    orden.sort(function (x, y) { return Math.abs(x - vista) - Math.abs(y - vista); });
    while (orden.length && abriendo++ < 3) abre(orden.shift(), tanda);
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
    var a = -1, b = -1, d, c, k = Math.floor(vista), t = vista - k;
    Object.keys(fotos).forEach(function (j) {
      if (!abierta(j)) return;
      j = Number(j);
      if (j <= vista && j > a) a = j;
      if (j > vista && (b < 0 || j < b)) b = j;
    });
    if (a < 0 && b < 0) return;
    // La escala sigue a la cámara aunque falte alguna imagen, así el acercamiento no se para.
    d = t ? D[k] * Math.pow(D[k + 1] / D[k], t) : D[k];
    ctx.globalAlpha = 1;
    if (a === k && b === k + 1) {
      pon(fotos[a], MARGEN * D[a] / d);
      if (t > 0.25) { ctx.globalAlpha = suave(cl((t - 0.25) * 2)); pon(fotos[b], Math.max(1, MARGEN * D[b] / d)); }
    } else {
      c = a < 0 || (b >= 0 && b - vista < vista - a) ? b : a;
      pon(fotos[c], Math.max(1, MARGEN * D[c] / d));
    }
  }

  function progreso() {
    var recorrido = track.offsetHeight - stage.offsetHeight;
    return recorrido > 0 ? cl(-track.getBoundingClientRect().top / recorrido) : 0;
  }
  function textos() {
    var p = progreso(), fuera = cl((p - 0.06) / 0.28), fin = cl((p - FUNDIDO) / (1 - FUNDIDO));
    // El menú espera a que el vuelo llegue al castillo (si las imágenes tardan en bajar, no).
    if (listo && hasta === D.length - 1) fin = Math.min(fin, cl((vista - D.length + 13) / 12));
    fin = suave(fin);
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
    var paso = Math.min(50, ahora - antes || 16); antes = ahora;
    // Sigue al dedo con inercia y, al parar, termina en la imagen entera más próxima.
    var destino = Math.max(0, Math.min(hasta, ahora - movido > 160 ? Math.round(meta) : meta));
    var salto = (destino - vista) * (1 - Math.exp(-paso / 120)), tope = RITMO * paso / 1000;
    vista += Math.max(-tope, Math.min(tope, salto));
    if (Math.abs(destino - vista) < 0.01) vista = destino;
    prepara(); pinta(); textos();
    if (vista !== destino || ahora - movido <= 180) pide();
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
  // Con buena conexión, el resto se va bajando nada más abrir; si no, al empezar a bajar.
  if (!conexion || !/2g|3g/.test(conexion.effectiveType || '')) {
    if (document.readyState === 'complete') completa(); else addEventListener('load', completa);
  }
})();
