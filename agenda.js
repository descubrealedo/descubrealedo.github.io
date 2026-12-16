// ===============================================================
//  DESCUBRE ALEDO — AGENDA DEL PUEBLO
//  Fiestas y tradiciones de Aledo a lo largo del año.
//  Fuente: web del Ayuntamiento (aledo.es, «Fiestas y tradiciones») y
//  el programa de las Fiestas Patronales 2026. Revisado el 2026-12-12.
//
//  Cada evento dice CUÁNDO cae con una de estas formas, y la web calcula
//  sola la próxima fecha (este año o el siguiente):
//    fija:    { mes: 1, dia: 6 }                 → todos los años el mismo día
//    pascua:  { desde: -2, hasta: -2 }           → días antes/después del Domingo de Resurrección
//    domingo: { mes: 1, n: 3 }                   → el 3.er domingo de enero
//    mes:     { mes: 8 }                         → solo se sabe el mes (sale «fecha por confirmar»)
//    rango:   { desde: "2026-12-02", hasta: "2027-01-05" } → fechas concretas de una sola vez
//  fechaTexto: "…" → texto de la fecha a mano, en vez del calculado
//  aprox: true  → la fecha es la habitual, pero puede moverse (sale «fecha aproximada»)
// ===============================================================

window.AGENDA = [
  {
    nombre: "Auto de los Reyes Magos",
    cuando: { fija: { mes: 1, dia: 6 } },
    hora: "10:30",
    lugar: "Plaza de la Diputación",
    descripcion: "Se representa cada 6 de enero desde 1788. Los tres Reyes llegan por tres puntos del pueblo y se encuentran en la plaza; antes, desde las 8:00, la Cuadrilla de Aledo hace migas para quien se acerque."
  },
  {
    nombre: "Encuentro de Cuadrillas Villa de Aledo",
    cuando: { domingo: { mes: 1, n: 3 } },
    aprox: true,
    lugar: "Calles del casco antiguo e iglesia",
    descripcion: "Desde 1998, cuadrillas de toda la región suben por las calles hasta Santa María la Real, cantan en la misa y luego tocan en la calle hasta la tarde."
  },
  {
    nombre: "Carnaval y Las Máscaras",
    cuando: { pascua: { desde: -51, hasta: -47 } },
    lugar: "Plaza de la Diputación y Plaza del Castillo",
    descripcion: "Viernes, desfile de los niños; sábado, desfile de todos a las 16:00. Y el lunes y el martes, al caer la noche, salen Las Máscaras: vecinos irreconocibles con trapos viejos que asustan a quien se asome. Casi no queda en otro sitio."
  },
  {
    nombre: "Encuentro de Bandas de Semana Santa",
    cuando: { pascua: { desde: -14, hasta: -14 } },
    aprox: true,
    hora: "12:30",
    lugar: "Plaza de la Diputación",
    descripcion: "Bandas de Aledo y de fuera desfilan por el pueblo y, a mediodía, tocan tres piezas cada una en la plaza. Es la antesala de la Semana Santa."
  },
  {
    nombre: "Semana Santa",
    cuando: { pascua: { desde: -7, hasta: 0 } },
    lugar: "Calles de Aledo e iglesia de Santa María la Real",
    descripcion: "Cuatro hermandades y casi todo el pueblo en las procesiones, del Domingo de Ramos (bendición de palmas a las 11:30 en la Plaza de la Diputación) al de Resurrección."
  },
  {
    nombre: "La Agonía, Auto Sacramental",
    cuando: { pascua: { desde: -2, hasta: -2 } },
    hora: "18:00",
    destacado: true,
    lugar: "Iglesia de Santa María la Real",
    descripcion: "La tarde del Viernes Santo, en la iglesia en penumbra. Antes, «Los Armaos» hacen su «Caracol»: desfilan en fila enroscándose hasta dibujar un caparazón. El acto central de la Semana Santa de Aledo."
  },
  {
    nombre: "San Marcos: los Jirillos y el Gornazo",
    cuando: { fija: { mes: 4, dia: 25 } },
    lugar: "Todo el pueblo y el campo",
    descripcion: "Al salir el sol aparecen en balcones y esquinas los «Jirillos», peleles de trapo que se burlan de lo que haya pasado en el año. Luego, al campo a comer el Gornazo, la torta con un huevo encima."
  },
  {
    nombre: "Festival Internacional de Música Antigua de Sierra Espuña",
    cuando: { mes: { mes: 7 } },
    lugar: "Aledo y pueblos de Sierra Espuña",
    descripcion: "Jóvenes promesas y artistas consagrados de la música antigua, en un programa que junta arte, cultura y gastronomía."
  },
  {
    nombre: "Fiesta de «El Barrio»",
    cuando: { fija: { mes: 8, dia: 14 } },
    lugar: "Plaza de la Diputación",
    descripcion: "La antesala de las fiestas: diana floreada, almuerzo para quien se acerque, la Cuadrilla de Aledo, paella gigante, juegos de agua por la tarde y música hasta la noche."
  },
  {
    nombre: "La Noche en Vela",
    cuando: { mes: { mes: 8 } },
    destacado: true,
    lugar: "Casco antiguo",
    descripcion: "Una noche de agosto el casco antiguo se ilumina solo con velas. Los vecinos preparan sus rincones y hay poesía, danza y narradores. Pasan más de cinco mil personas."
  },
  {
    nombre: "Fiestas Patronales",
    cuando: { fija: { mes: 8, dia: 21 }, hastaFija: { mes: 8, dia: 30 } },
    aprox: true,
    destacado: true,
    lugar: "Plaza del Ayuntamiento y calles de Aledo",
    descripcion: "En honor a San Agustín (28 de agosto) y a la patrona, Santa María la Real. Coronación de las Reinas, el Día del Carro con mantellina y pan con aceite y pimentón, y el Corpus con el canto de «El Motete». En 2026 fueron del 21 al 30 de agosto."
  },
  {
    nombre: "Navidad en el comercio local: rasca y gana",
    cuando: { rango: { desde: "2026-12-02", hasta: "2026-12-31" } },
    aprox: true,
    fechaTexto: "Diciembre de 2026",
    lugar: "Comercios de Aledo",
    descripcion: "Al comprar en los comercios que participan te dan un rasca: hay 10 cestas de Navidad y 30 lotes navideños. Las condiciones y hasta cuándo dura, en cada comercio."
  }
];

// ---------- Programación de Navidad ----------
//  Fuente: cartel del Ayuntamiento «Aledo 26/27. Programación Navidad» (14-12-2026).
//  Los días que pasan desaparecen solos y, después del último, se quita el bloque entero.
//  Monólogo del día 20: el cartel dice 18:00, pero el aviso posterior del Ayuntamiento
//  en Instagram (villadealedo) dice 19:00. Confirmado por Jesús: 19:00.
window.NAVIDAD = {
  titulo: "Navidad en Aledo",
  nota: "Programa del Ayuntamiento de Aledo. Los horarios y lugares de los talleres infantiles los publica aparte. Para dudas, 968 48 44 22.",
  dias: [
    { desde: "2026-12-16", hasta: "2026-12-22", actos: [["08:00", "Misas de Gozo", "Iglesia de Santa María"]] },
    { desde: "2026-12-19", actos: [["12:00", "Gala de Distinciones Honoríficas", "Auditorio"]] },
    { desde: "2026-12-20", actos: [["19:00", "Monólogo de Agustín Jiménez", "Auditorio"]] },
    { desde: "2026-12-23", actos: [["", "Taller «Montamos el Belén»", ""]] },
    { desde: "2026-12-25", actos: [["00:00", "Fiesta de Nochebuena, la noche del 24 al 25", "Carpa Municipal"]] },
    { desde: "2026-12-26", actos: [["20:00", "Certamen de Villancicos", "Iglesia de Santa María"]] },
    { desde: "2026-12-28", actos: [["", "Taller de decoración navideña", ""]] },
    { desde: "2026-12-29", actos: [["", "Taller de pintura y taller de adornos", ""], ["19:30", "Tarde de Aguilandos", "Plaza de la Diputación"]] },
    { desde: "2026-12-30", actos: [["12:00", "Teatro infantil «El Amarillo da Vidilla»", "Auditorio"]] },
    { desde: "2026-12-31", actos: [["11:30", "Campanadas infantiles", "Plaza del Ayuntamiento"], ["17:00", "Tardevieja, con FYV Band", "Carpa Municipal"]] },
    { desde: "2027-01-03", actos: [["18:00", "Teatro «Charly y la Fábrica de Chocolate»", "Auditorio"]] },
    { desde: "2027-01-04", actos: [["", "Taller navideño de lectura", ""], ["17:30", "Entrega de cartas a los Reyes Magos, hasta las 18:00", "Auditorio"]] },
    { desde: "2027-01-05", actos: [["", "Taller navideño de lectura", ""], ["18:30", "Cabalgata de Reyes", "Sale de la Plaza del Ayuntamiento"]] },
    { desde: "2027-01-06", actos: [["10:30", "Auto de los Reyes Magos", "Empieza en la Plaza de la Diputación"]] }
  ]
};

// ---------- Cálculo de fechas ----------
(function () {
  // Domingo de Resurrección (algoritmo de Meeus/Jones/Butcher)
  function pascua(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mes - 1, dia);
  }
  function mas(f, d) { var x = new Date(f); x.setDate(x.getDate() + d); return x; }
  function enAnio(ev, y) {
    var c = ev.cuando;
    if (c.fija) return [new Date(y, c.fija.mes - 1, c.fija.dia), c.hastaFija ? new Date(y, c.hastaFija.mes - 1, c.hastaFija.dia) : new Date(y, c.fija.mes - 1, c.fija.dia)];
    if (c.pascua) { var p = pascua(y); return [mas(p, c.pascua.desde), mas(p, c.pascua.hasta)]; }
    if (c.domingo) {
      var d = new Date(y, c.domingo.mes - 1, 1); d.setDate(1 + (7 - d.getDay()) % 7 + 7 * (c.domingo.n - 1));
      return [d, d];
    }
    if (c.mes) return [new Date(y, c.mes.mes - 1, 1), new Date(y, c.mes.mes, 0)];
    return null;
  }
  // Próxima vez que toca (o la que está en marcha), a partir de hoy
  window.proximaFecha = function (ev, hoy) {
    hoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    if (ev.cuando.rango) {
      var a = new Date(ev.cuando.rango.desde + "T00:00:00"), b = new Date(ev.cuando.rango.hasta + "T00:00:00");
      return b < hoy ? null : { desde: a, hasta: b };
    }
    for (var y = hoy.getFullYear(); y <= hoy.getFullYear() + 1; y++) {
      var r = enAnio(ev, y);
      if (r && r[1] >= hoy) return { desde: r[0], hasta: r[1] };
    }
    return null;
  };
})();
