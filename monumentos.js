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
    foto: "fotos/mon-torre-atardecer.jpg",
    encuadre: "50% 55%",
    credito: "Descubre Aledo",
    descripcion: "El símbolo de Aledo y lo único que queda en pie del castillo. La levantó la Orden de Santiago en lo más alto de la peña; dentro está el centro de interpretación y, arriba, una terraza con vistas a Sierra Espuña y La Tercia."
  },
  {
    nombre: "Iglesia de Santa María la Real",
    foto: "fotos/mon-santa-maria-atardecer.jpg",
    encuadre: "55% 50%",
    credito: "Descubre Aledo",
    descripcion: "Junto a la torre, donde estuvo la mezquita del castillo. El templo de hoy, con sus dos campanarios, se terminó a principios del siglo XIX y guarda la Virgen de la Aurora de Salzillo (1775)."
  },
  {
    nombre: "Plaza del Castillo",
    foto: "fotos/mon-plaza-castillo-atardecer.jpg",
    encuadre: "50% 50%",
    credito: "Descubre Aledo",
    descripcion: "El sitio que ocupaba el castillo es hoy la plaza y el mirador del pueblo: la torre, la iglesia y, a los pies, todo el valle del Guadalentín. Aquí están también la Picota y la Puerta de las Tradiciones."
  },
  {
    nombre: "La Picota",
    foto: "fotos/mon-picota-atardecer.jpg",
    encuadre: "50% 50%",
    credito: "Descubre Aledo",
    descripcion: "Columna de finales del siglo XVI, la única picota que se conserva en la Región de Murcia. Era el símbolo de la justicia de la villa: aquí se exponía a los condenados a la vergüenza pública."
  },
  {
    nombre: "Puerta de las Tradiciones",
    lat: 37.79160, lng: -1.57345,
    foto: "fotos/mon-puerta-tradiciones-atardecer.jpg",
    encuadre: "50% 50%",
    credito: "Descubre Aledo",
    descripcion: "Una puerta de bronce con las costumbres del pueblo grabadas: el Auto de los Reyes, los Jirillos, la Cuadrilla, la uva. Es obra de Antonio Labaña, de 2008."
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

// Más sitios, sin foto. Fuente: aledo.es, «Lugares de interés» (revisado el 2026-12-16).
// Si hay foto propia o con permiso, se puede pasar a la lista de arriba.
window.RINCONES = [
  { zona: "En el pueblo", sitios: [
    ["Las Cuestas", "El camino empinado por el que se entraba a la villa amurallada. Paredes de greda, fósiles y la muralla encima."],
    ["Busto del Tío Juan Rita", "Homenaje a Juan Tudela Piernas, el trovero de la Cuadrilla de Aledo. Está en la calle donde nació, en «el Rancho», donde cada 6 de enero se hace el baile de pujas."],
    ["Monumento al Donante de Sangre", "En la Plaza de la Diputación. Lo puso la Hermandad de Donantes de Murcia porque Aledo fue durante años el pueblo de la región con más donantes por vecino."]
  ] },
  { zona: "Por los alrededores", sitios: [
    ["Arco de Aledo", "A 2 km, hacia Sierra Espuña. Por encima pasaba el agua que bajaba de la sierra al pueblo. Aquí se cruzan varios senderos."],
    ["Las Canales y sus alfarerías", "A 600 metros. El barrio de los alfareros, con hornos morunos. Todavía se trabaja el barro y se puede visitar."],
    ["Rambla de los Molinos", "Seis molinos de agua, al oeste del pueblo. El mejor conservado es el de Patalache."],
    ["Ermita de Los Allozos", "A unos 4 km, en un caserío abandonado que era paso obligado hacia Lorca. De 1792 y en ruinas: mírala desde fuera."],
    ["Torre de Chichar", "Los restos de una torre, quizá de vigía, para avisar con fuego o humo entre Aledo y Lorca. Queda poco en pie."]
  ] }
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
