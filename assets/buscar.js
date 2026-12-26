// Buscador de toda la web. Negocios, monumentos y fiestas salen solos de sus archivos;
// lo demás (teléfonos, rutas, comida…) está apuntado en FIJOS: si cambia en su página, cámbialo aquí.
(function () {
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function key(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // Palabras con las que la gente busca cada tipo de negocio
  var SINONIMOS = {
    'Bares y restaurantes': 'bar restaurante comer cenar almorzar desayunar tapas cafe cerveza donde comer',
    'Alojamientos': 'dormir alojamiento hotel casa rural habitacion',
    'Tiendas': 'tienda comprar compra',
    'Campo y empresas': 'campo agricultura empresa',
    'Servicios': 'servicio'
  };
  // [título, detalle, enlace, palabras]
  var FIJOS = [
    ['Emergencias 112', 'Llamar al 112', 'tel:112', 'urgencia emergencia incendio bomberos accidente socorro'],
    ['Urgencias sanitarias 061', 'Llamar al 061', 'tel:061', 'ambulancia medico urgencia salud'],
    ['Policía Local', '696 96 21 14 · Calle Santiago', 'tel:+34696962114', 'policia multa denuncia seguridad proteccion civil'],
    ['Consultorio médico', 'Plaza de la Diputación, 1 · cita 968 48 44 82', '/informacion.html#salud', 'medico doctor enfermera pediatra salud ambulatorio centro de salud cita'],
    ['Ayuntamiento y trámites', '968 48 44 22 · Plaza del Ayuntamiento, 2', '/informacion.html#ayuntamiento', 'ayuntamiento tramites alcaldia urbanismo servicios sociales sede electronica empadronamiento'],
    ['Autobús Totana – La Santa – Aledo', 'Horarios · de lunes a viernes', '/informacion.html#autobus-h', 'autobus bus horario transporte totana'],
    ['Cómo llegar y dónde aparcar', 'En coche y en autobús', '/#llegar', 'aparcar aparcamiento parking coche llegar carretera'],
    ['Torre y oficina de turismo', '696 96 21 16 · llama antes de subir', '/informacion.html#servicios', 'turismo torre horario visita visitar oficina informacion'],
    ['Ecoparque y recogida de muebles', 'Sábados de 10:00 a 12:00', '/informacion.html#servicios', 'ecoparque basura reciclar muebles trastos escombros'],
    ['Pabellón de deportes', 'Actividades de 18:00 a 21:00', '/informacion.html#servicios', 'deporte pabellon gimnasio futbol'],
    ['Biblioteca municipal', 'Pregunta el horario', '/informacion.html#servicios', 'biblioteca libros estudiar'],
    ['Rutas a pie', 'La Santa, Corazón de Jesús, Alquerías, Purgatorio y Pedro López', '/informacion.html#rutas', 'ruta senderismo andar caminar sendero montaña espuña purgatorio alquerias mirador pedro lopez'],
    ['Historia de Aledo', 'Del castillo andalusí a hoy', '/historia.html', 'historia castillo orden de santiago moros asedio pasado'],
    ['Pedanías de Aledo', 'Las Canales, Los Allozos, Patalache, Nonihay y Montysol', '/turismo/', 'pedanias canales allozos patalache nonihay montysol barrio'],
    ['Jallullo, gornazo, migas y mantellina', 'Qué se come y se bebe en Aledo', '/gastronomia/', 'comida plato tipico receta gastronomia jallullo gornazo migas mantellina uva dominga'],
    ['Auto de Reyes Magos 2027', '6 de enero · horario y lugar', '/fiestas/auto-reyes-magos-2027/', 'reyes auto navidad enero cuadrilla'],
    ['Mapa interactivo', 'El pueblo en 3D, con los negocios', '/mapa/', 'mapa calle donde esta plano'],
    ['Cosas de aquí', 'Historias, palabras, recetas y recuerdos de los vecinos', '/cosas-de-aqui/', 'leyenda historia palabra dicho receta recuerdo vecino paraje cosas'],
    ['Contacto y avisar de un error', 'Escribe a Descubre Aledo', '/legal.html#contacto', 'contacto correo error sugerencia foto']
  ];

  var todo = [];
  function mete(tipo, titulo, detalle, url, palabras) {
    todo.push({ tipo: tipo, titulo: titulo, detalle: detalle, url: url, t: norm(titulo), p: norm([titulo, tipo, detalle, palabras].join(' ')) });
  }
  (window.NEGOCIOS || []).forEach(function (n) {
    mete('Negocio', n.nombre, n.sector, '/#' + key(n.nombre), [n.descripcion, n.direccion, SINONIMOS[n.sector]].join(' '));
  });
  (window.MONUMENTOS || []).forEach(function (m) {
    mete('Qué ver', m.nombre, m.descripcion.split('. ')[0], '/#todos-los-monumentos', m.descripcion + ' monumento visitar ver');
  });
  (window.RINCONES || []).forEach(function (z) {
    z.sitios.forEach(function (s) { mete('Qué ver', s[0], s[1].split('. ')[0], '/turismo/#guia-monumentos', s[1] + ' rincon visitar ver'); });
  });
  (window.AGENDA || []).forEach(function (a) {
    mete('Fiesta', a.nombre, a.lugar || 'Aledo', '/fiestas/', a.descripcion + ' fiesta agenda');
  });
  FIJOS.forEach(function (f) { mete('Información', f[0], f[1], f[2], f[3]); });

  var VACIAS = /^(de|del|la|las|el|los|en|y|a|un|una|que|donde|como|aledo)$/;
  function buscar(texto) {
    var palabras = norm(texto).split(/[^a-z0-9]+/).filter(function (w) { return w && !VACIAS.test(w); })
      .map(function (w) { return w.length > 4 ? w.replace(/(es|s)$/, '') : w; });
    if (!palabras.length) return [];
    return todo.map(function (x) {
      var n = 0;
      for (var i = 0; i < palabras.length; i++) {
        // cada palabra tiene que empezar alguna palabra del texto (las de menos de 4 letras, entera)
        var re = new RegExp('(^|[^a-z0-9])' + palabras[i] + (palabras[i].length < 4 ? '(s|es)?($|[^a-z0-9])' : ''));
        if (!re.test(x.p)) return null;
        if (re.test(x.t)) n += 2;
        if (new RegExp('(^|[^a-z0-9])' + palabras[i] + '(s|es)?($|[^a-z0-9])').test(x.p)) n += 3; // la palabra entera pesa más
        if (x.tipo === 'Información') n += 1;
      }
      return { x: x, n: n };
    }).filter(Boolean).sort(function (a, b) { return b.n - a.n; }).map(function (r) { return r.x; });
  }

  var q = document.getElementById('q'), res = document.getElementById('res'), cuenta = document.getElementById('cuenta');
  function pinta() {
    var v = q.value.trim(), r = buscar(v);
    res.innerHTML = r.map(function (x) {
      return '<li><a href="' + esc(x.url) + '"><strong>' + esc(x.titulo) + '</strong><span>' + esc(x.tipo + ' · ' + x.detalle) + '</span></a></li>';
    }).join('');
    cuenta.textContent = !v ? '' : r.length ? r.length + (r.length === 1 ? ' resultado' : ' resultados') : 'No hay nada con esas palabras. Prueba con otra.';
    history.replaceState(null, '', v ? '?q=' + encodeURIComponent(v) : location.pathname);
  }
  document.getElementById('ideas').innerHTML = ['Comer', 'Dormir', 'Farmacia', 'Autobús', 'Aparcar', 'Rutas', 'Fiestas'].map(function (t) { return '<button type="button">' + t + '</button>'; }).join('');
  document.getElementById('ideas').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { q.value = b.textContent; pinta(); } });
  q.addEventListener('input', pinta);
  q.value = new URLSearchParams(location.search).get('q') || '';
  pinta();
})();
