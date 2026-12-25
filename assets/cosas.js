// «Cosas de aquí»: pinta lo que Jesús ha marcado con «sí» en la hoja de respuestas.
(function () {
  var FORMULARIO = 'https://docs.google.com/forms/d/e/1FAIpQLSfXX0us8qm38si6G_UkWkLg9fesQdOa0kpmlKSFPOsNdPyzIA/viewform'; // enlace del formulario (el que se manda por WhatsApp)
  var DATOS = 'https://script.google.com/macros/s/AKfycbwVnS-y0b9SNBtT2vTup_J2RGxRSZNMN3yC5Hz_gM9yPUh_Wa0EKQ-H0r0Uxz2qyKzX/exec'; // dirección de la aplicación web del script (acaba en /exec)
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
