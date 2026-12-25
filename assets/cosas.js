// «Cosas de aquí»: pinta lo que Jesús ha marcado con «sí» en la hoja de respuestas.
(function () {
  var FORMULARIO = ''; // enlace del formulario (el que se manda por WhatsApp)
  var DATOS = '';      // dirección de la aplicación web del script (acaba en /exec)
  var APARTADOS = ['Historias y leyendas', 'Palabras y dichos', 'Recetas de casa', 'Lugares y parajes', 'Recuerdos de antes'];
  var caja = document.getElementById('cosas'), boton = document.getElementById('contar');
  if (FORMULARIO) { boton.href = FORMULARIO; boton.hidden = false; }
  else document.getElementById('pronto').hidden = false;

  function el(tag, texto, clase) { var n = document.createElement(tag); n.textContent = texto; if (clase) n.className = clase; return n; }
  function pinta(lista) {
    caja.textContent = '';
    APARTADOS.forEach(function (a) {
      var suyas = lista.filter(function (c) { return c.apartado === a; });
      var s = document.createElement('section');
      s.appendChild(el('h2', a));
      if (!suyas.length) s.appendChild(el('p', 'Todavía no hay ninguna. La primera puede ser la tuya.'));
      suyas.reverse().forEach(function (c) {
        var art = el('article', '', 'cosa');
        art.appendChild(el('h3', c.titulo));
        art.appendChild(el('p', c.texto));
        if (c.nombre) art.appendChild(el('small', 'Lo cuenta: ' + c.nombre));
        s.appendChild(art);
      });
      caja.appendChild(s);
    });
  }
  if (!DATOS) return pinta([]);
  fetch(DATOS).then(function (r) { return r.json(); }).then(pinta)
    .catch(function () { caja.textContent = 'Ahora mismo no se pueden cargar. Prueba más tarde.'; });
})();
