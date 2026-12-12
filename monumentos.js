// ===============================================================
//  DESCUBRE ALEDO — MONUMENTOS Y FOTOS DEL PUEBLO
//  Aquí van las tarjetas de "Monumentos de Aledo" y el crédito
//  de cada foto que no es nuestra.
//
//  credito: autor o web de la foto. Sale muy pequeño al pie.
//  Si está vacío (""), no sale nada: hay que rellenarlo en
//  cuanto se sepa de quién es la foto.
//  encuadre: qué parte de la foto manda si hay que recortar algo
//  ("50% 50%" = el centro). La foto se muestra con su forma real,
//  así que casi nunca se corta.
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
    encuadre: "50% 55%",
    credito: "", // parece de Wikimedia Commons: falta autor y licencia
    descripcion: "El símbolo de Aledo y lo único que queda en pie del castillo. La levantó la Orden de Santiago en lo más alto de la peña; dentro está el centro de interpretación y, arriba, una terraza con vistas a Sierra Espuña y La Tercia."
  },
  {
    nombre: "Iglesia de Santa María la Real",
    foto: "fotos/mon-santa-maria.jpg",
    encuadre: "55% 50%",
    credito: "",
    descripcion: "Junto a la torre, donde estuvo la mezquita del castillo. El templo de hoy, con sus dos campanarios, se terminó a principios del siglo XIX y guarda la Virgen de la Aurora de Salzillo (1775)."
  },
  {
    nombre: "Plaza del Castillo",
    foto: "fotos/mon-plaza-castillo.jpg",
    encuadre: "60% 50%",
    credito: "",
    descripcion: "El sitio que ocupaba el castillo es hoy la plaza y el mirador del pueblo: la torre, la iglesia y, a los pies, todo el valle del Guadalentín. Aquí están también la Picota y la Puerta de las Tradiciones."
  },
  {
    nombre: "La Picota",
    foto: "fotos/mon-picota.jpg",
    encuadre: "62% 50%",
    credito: "",
    descripcion: "Columna de finales del siglo XVI, la única picota que se conserva en la Región de Murcia. Era el símbolo de la justicia de la villa: aquí se exponía a los condenados a la vergüenza pública."
  },
  {
    nombre: "La Muralla",
    foto: "fotos/mon-muralla.jpg",
    encuadre: "50% 50%",
    credito: "",
    descripcion: "Tramos de la muralla medieval que cerraba la villa por encima del barranco. Se recorren a pie subiendo al casco antiguo, y desde ellos se ve el valle entero."
  },
  {
    nombre: "Casco histórico",
    foto: "fotos/mon-casco-historico.jpg",
    encuadre: "55% 50%",
    credito: "",
    descripcion: "Calles empinadas, tejados de teja árabe y casas encaladas alrededor de la iglesia. Desde 1988 es Conjunto Histórico, Bien de Interés Cultural: se ve mejor andando, sin prisa."
  },
  {
    nombre: "Estrecho de la Arboleja",
    foto: "fotos/mon-estrecho-arboleja.jpg",
    encuadre: "50% 50%",
    credito: "",
    descripcion: "Un cañón de roca rojiza en la rambla de Lébor, con paredes de hasta 15 metros. Paseo fácil, pero no vayas si llueve: la rambla se llena en minutos."
  }
];

// Vistas del pueblo de la portada y las cabeceras
window.CREDITOS_PUEBLO = {
  "fotos/pueblo-este.jpg": "",
  "fotos/pueblo-panoramica.jpg": "",
  "fotos/pueblo-tejados.jpg": "",
  "fotos/pueblo-aereo.jpg": ""
};

// Texto del crédito; vacío si no se sabe el autor (entonces no se pinta)
window.creditoFoto = function (credito) {
  return credito ? "Foto: " + credito : "";
};
