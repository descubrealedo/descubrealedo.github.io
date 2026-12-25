// «Cosas de aquí»: pinta lo que Jesús ha marcado con «sí» en la hoja de respuestas.
(function () {
  var FORMULARIO = ''; // enlace del formulario (el que se manda por WhatsApp)
  var DATOS = '';      // dirección de la aplicación web del script (acaba en /exec)
  var caja = document.getElementById('cosas'), boton = document.getElementById('contar');
  if (FORMULARIO) {
    boton.href = FORMULARIO; boton.hidden = false;
    document.getElementById('pronto').hidden = true;
    document.getElementById('sello').hidden = true;
  }
  function el(tag, texto, clase) { var n = document.createElement(tag); n.textContent = texto; if (clase) n.className = clase; return n; }
  // Cada historia aprobada se añade dentro de la tarjeta de su apartado
  if (DATOS) fetch(DATOS).then(function (r) { return r.json(); }).then(function (lista) {
    lista.reverse().forEach(function (c) {
      var ficha = [].filter.call(caja.children, function (f) { return f.dataset.apartado === c.apartado; })[0];
      if (!ficha) return;
      var art = el('article', '', 'cosa');
      art.appendChild(el('h3', c.titulo));
      art.appendChild(el('p', c.texto));
      if (c.nombre) art.appendChild(el('small', 'Lo cuenta: ' + c.nombre));
      ficha.appendChild(art);
    });
  }).catch(function () {});
})();
