// Guías de Turismo, Fiestas y Gastronomía: pintan las listas a partir de los mismos datos
// que la portada (agenda.js, monumentos.js y negocios.js). Un cambio allí sale también aquí.
// Sin JavaScript se queda el texto que ya lleva cada página.
(function () {
  function e(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  var MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var SEM = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var hoy = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Madrid' })); // «hoy» en Aledo
  hoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dia(t) { return new Date(t + 'T00:00:00'); }

  // Los avisos de una fecha concreta desaparecen al día siguiente
  [].forEach.call(document.querySelectorAll('[data-hasta]'), function (n) { if (dia(n.getAttribute('data-hasta')) < hoy) n.hidden = true; });

  function rango(a, b) {
    if (+a === +b) return SEM[a.getDay()] + ' ' + a.getDate() + ' de ' + MES[a.getMonth()] + ' de ' + a.getFullYear();
    return 'del ' + a.getDate() + (a.getMonth() === b.getMonth() ? '' : ' de ' + MES[a.getMonth()]) + ' al ' + b.getDate() + ' de ' + MES[b.getMonth()] + ' de ' + b.getFullYear();
  }
  function falta(a, b) {
    if (a <= hoy && hoy <= b) return +a === +b ? '¡Es hoy!' : 'En marcha';
    var d = Math.round((a - hoy) / 864e5);
    return d === 1 ? 'Mañana' : 'Faltan ' + d + ' días';
  }
  function calendario(ev, f) {
    var c = function (d) { return iso(d).replace(/-/g, ''); }, fin = new Date(f.hasta);
    fin.setDate(fin.getDate() + 1);
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(ev.nombre + ' · Aledo') +
      '&dates=' + c(f.desde) + '/' + c(fin) + '&location=' + encodeURIComponent((ev.lugar ? ev.lugar + ', ' : '') + 'Aledo, Murcia') +
      '&details=' + encodeURIComponent(ev.descripcion + (ev.hora ? ' Hora: ' + ev.hora + '.' : '') + (ev.aprox ? ' Fecha aproximada: confírmala antes de ir.' : '') + ' — descubrealedo.es');
  }

  // Fiestas: agenda ordenada por la próxima fecha
  var agenda = $('guia-agenda');
  if (agenda && window.AGENDA && window.proximaFecha) {
    agenda.innerHTML = '<ol class="guia-lista">' + window.AGENDA.map(function (ev) { return { ev: ev, f: window.proximaFecha(ev, hoy) }; })
      .filter(function (x) { return x.f; }).sort(function (a, b) { return a.f.desde - b.f.desde; })
      .map(function (x) {
        var ev = x.ev, soloMes = !!ev.cuando.mes;
        var cuando = ev.fechaTexto || (soloMes ? MES[x.f.desde.getMonth()] + ' de ' + x.f.desde.getFullYear() : rango(x.f.desde, x.f.hasta));
        var nota = soloMes ? 'Día por confirmar' : ev.fechaTexto ? '' : (ev.aprox ? 'Fecha aproximada' : falta(x.f.desde, x.f.hasta));
        return '<li><h3>' + e(ev.nombre) + '</h3><p class="guia-fecha"><strong>' + e(cuando.charAt(0).toUpperCase() + cuando.slice(1)) + '</strong>' +
          (ev.hora ? ' · ' + e(ev.hora) + ' h' : '') + (nota ? ' · ' + nota : '') + '</p><p>' + e(ev.descripcion) + '</p><p class="guia-meta">' + e(ev.lugar || 'Aledo') +
          (soloMes || ev.cuando.rango ? '' : ' · <a href="' + e(calendario(ev, x.f)) + '" target="_blank" rel="noopener" aria-label="Añadir al calendario: ' + e(ev.nombre) + '">Añadir al calendario</a>') + '</p></li>';
      }).join('') + '</ol>';
  }

  // Fiestas: lo que queda del programa de Navidad; después del último día se quita solo
  var navidad = $('guia-navidad'), N = window.NAVIDAD;
  if (navidad && N) {
    var quedan = N.dias.filter(function (d) { return dia(d.hasta || d.desde) >= hoy; });
    if (quedan.length) {
      navidad.innerHTML = '<h2>' + e(N.titulo) + '</h2><dl>' + quedan.map(function (d) {
        var a = dia(d.desde), t = d.hasta ? rango(a, dia(d.hasta)) : SEM[a.getDay()] + ' ' + a.getDate() + ' de ' + MES[a.getMonth()];
        return '<dt>' + e(t.charAt(0).toUpperCase() + t.slice(1)) + '</dt>' + d.actos.map(function (x) {
          return '<dd>' + e(x[1]) + ' · ' + e([x[0] ? x[0] + ' h' : 'Horario por anunciar', x[2]].filter(Boolean).join(' · ')) + '</dd>';
        }).join('');
      }).join('') + '</dl><p>' + e(N.nota) + '</p>';
      navidad.hidden = false;
    }
  }

  // Turismo: monumentos con foto y otros rincones
  // Tres pestañas de tarjetas pequeñas; la historia se abre al tocar la tarjeta
  var monu = $('guia-monumentos');
  if (monu && window.MONUMENTOS) {
    var rincones = window.RINCONES || [];
    var tarjetas = function (zona) {
      return '<ul class="guia-tarjetas">' + window.MONUMENTOS.filter(function (m) { return m.zona === zona; }).map(function (m) {
        var sinFoto = /sin-foto/.test(m.foto);
        return '<li><details><summary>' + (sinFoto ? '<span class="guia-sinfoto" aria-hidden="true"></span>' :
          '<img src="/' + e(m.foto) + '" alt="" loading="lazy" decoding="async" style="object-position:' + e(m.encuadre || '50% 50%') + '">') +
          '<span class="guia-nombre">' + e(m.nombre) + '</span></summary><div><p>' + e(m.descripcion) + '</p>' +
          (m.aviso ? '<p class="guia-aviso"><strong>Antes de ir:</strong> ' + e(m.aviso) + '</p>' : '') +
          (m.credito ? '<p class="guia-meta">Foto: ' + e(m.credito) + '</p>' : '') + '</div></details></li>';
      }).join('') + '</ul>';
    };
    var grupos = [['En el pueblo', tarjetas('pueblo')], ['Alrededores', tarjetas('alrededores')]];
    if (rincones.length) grupos.push(['Más rincones', rincones.map(function (z) {
      return '<h3 class="guia-zona">' + e(z.zona) + '</h3><dl>' + z.sitios.map(function (s) { return '<dt>' + e(s[0]) + '</dt><dd>' + e(s[1]) + '</dd>'; }).join('') + '</dl>';
    }).join('')]);
    monu.innerHTML = '<div class="guia-pestanas" role="group" aria-label="Elegir zona">' + grupos.map(function (g, i) {
      return '<button type="button" aria-pressed="' + !i + '" aria-controls="guia-zona-' + i + '">' + g[0] + '</button>';
    }).join('') + '</div>' + grupos.map(function (g, i) { return '<div id="guia-zona-' + i + '"' + (i ? ' hidden' : '') + '>' + g[1] + '</div>'; }).join('');
    var pestanas = [].slice.call(monu.querySelectorAll('.guia-pestanas button'));
    pestanas.forEach(function (b, i) {
      b.addEventListener('click', function () {
        pestanas.forEach(function (o, j) { o.setAttribute('aria-pressed', i === j); $('guia-zona-' + j).hidden = i !== j; });
      });
    });
  }

  // Gastronomía: todos los bares y restaurantes, por orden alfabético
  var comer = $('guia-comer');
  if (comer && window.NEGOCIOS) {
    comer.innerHTML = '<ul class="guia-lista">' + window.NEGOCIOS.filter(function (n) { return n.sector === 'Bares y restaurantes'; })
      .sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }).map(function (n) {
        var tel = (n.telefono || '').replace(/[^\d+]/g, '');
        return '<li><h3><a href="/#' + clave(n.nombre) + '">' + e(n.nombre) + '</a></h3><p class="guia-meta">' + e(n.direccion.replace(/,?( 30859)? Aledo, Murcia$/, '')) +
          (tel ? ' · <a href="tel:' + e(tel) + '">' + e(tel.replace(/^\+34/, '').replace(/^(\d{3})(\d\d)(\d\d)(\d\d)$/, '$1 $2 $3 $4')) + '</a>' : '') + '</p></li>';
      }).join('') + '</ul>';
  }
  function clave(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
})();
