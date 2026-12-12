// ===============================================================
//  DESCUBRE ALEDO — MONUMENTOS Y FOTOS DEL PUEBLO
//  Aquí van las tarjetas de "Monumentos de Aledo" y el crédito
//  de cada foto que no es nuestra.
//
//  credito: el autor o la web de donde sale la foto.
//  Mientras no se sepa, pon credito: "" y saldrá
//  «Foto: autor por confirmar». NO publicar la web así:
//  antes hay que rellenar todos los créditos.
//
//  Fotos descartadas por llevar marca de agua (no usarlas):
//   aledo noche este.jfif (BlasJo), fuente images (1).jfif
//   (allyouneedmurcia), Noche en Vela images (3).jfif
//   (©Antonio Márquez), Puerta de las Tradiciones images (9).jfif
//   (Sendas y Leyendas), calle images.jfif (allyouneedmurcia),
//   bollos de La Muralla images (3).jfif (sello en la esquina).
// ===============================================================

window.MONUMENTOS = [
  {
    nombre: "Torre del Homenaje",
    foto: "fotos/mon-torre-homenaje.jpg",
    credito: "", // parece de Wikimedia Commons: falta autor y licencia
    descripcion: "El símbolo de Aledo. La levantó la Orden de Santiago en el siglo XIII, en lo más alto de la peña, y hoy guarda el centro de interpretación del castillo."
  },
  {
    nombre: "Iglesia de Santa María la Real",
    foto: "fotos/mon-santa-maria.jpg",
    credito: "",
    descripcion: "La iglesia del pueblo, con sus dos torres de campanario, al lado de la Torre del Homenaje y de la plaza del castillo."
  },
  {
    nombre: "La Muralla",
    foto: "fotos/mon-muralla.jpg",
    credito: "",
    descripcion: "Lo que queda de la muralla que cerraba la villa por encima del barranco. Se recorre a pie por el casco antiguo."
  },
  {
    nombre: "La Picota",
    foto: "fotos/mon-picota.jpg",
    credito: "",
    descripcion: "Columna de ladrillo donde antiguamente se impartía justicia. Recuerda que Aledo era villa con jurisdicción propia."
  },
  {
    nombre: "Torre del Reloj",
    foto: "fotos/mon-torre-reloj.jpg",
    credito: "",
    descripcion: "Torre de ladrillo con el reloj del pueblo, en pleno casco histórico y con la Torre del Homenaje detrás."
  },
  {
    nombre: "Estrecho de la Arboleja",
    foto: "fotos/mon-estrecho-arboleja.jpg",
    credito: "",
    descripcion: "Un cañón de roca rojiza en la rambla de Lébor, de unos 240 metros de largo. Paseo fácil, pero no vayas si llueve: la rambla se llena en minutos."
  }
];

// Vistas del pueblo de la portada y las cabeceras
window.CREDITOS_PUEBLO = {
  "fotos/pueblo-este.jpg": "",
  "fotos/pueblo-panoramica.jpg": "",
  "fotos/pueblo-tejados.jpg": ""
};

window.creditoFoto = function (credito) {
  return "Foto: " + (credito || "autor por confirmar");
};
