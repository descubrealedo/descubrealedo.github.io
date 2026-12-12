// ===============================================================
//  DESCUBRE ALEDO — LISTA DE NEGOCIOS
//  Este es el único archivo que hay que tocar para añadir o
//  cambiar negocios. (Noni lo actualiza con /negocio)
//  Datos pasados desde Softr el 2026-12-10.
//
//  Campos:
//   nombre, sector, descripcion, horario
//   horarioConfirmado: true / false
//   telefono: "+34600000000" (sin espacios) o ""
//   direccion: texto para "Cómo llegar"
//   resenas, web, instagram, facebook: enlaces o ""
//   resenas: para que «Reseñas» (y la tablilla QR/NFC) abra directamente «Escribir una reseña» vale cualquiera de:
//     - el enlace "https://search.google.com/local/writereview?placeid=ChIJ…"
//     - el Place ID suelto ("ChIJ…")
//     - el enlace largo de Google Maps en el ordenador, el que lleva "!1s0x…:0x…" dentro
//   Si no, se abre la ficha del negocio en Google Maps (ahí hay que pulsar «Escribir una reseña»).
//   foto: ruta de la imagen principal (ej. "fotos/arrabal-barra.jpg") o "" para usar el icono
//   fotos: lista { src, credito } que sale en la galería de la ficha (opcional)
//   fotoProximamente: true = vista del pueblo con el rótulo «Foto próximamente»
//   icono: un emoji que represente al negocio
// ===============================================================

window.FORMULARIO_FICHA = "https://docs.google.com/forms/d/e/1FAIpQLScXcVT_PA-L4Fs9wqBROFDQpQYLSejSdjOORnJY41gXuCdiIQ/viewform";

window.NEGOCIOS = [
  {
    nombre: "Arrabal Taberna",
    lat: 37.7918161, lng: -1.5731272, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "En pleno casco histórico de Aledo, Arrabal Taberna ofrece una cocina que combina las recetas tradicionales de nuestra tierra con nuevas técnicas culinarias. De la mano del chef Gabino Martínez, su propuesta apuesta por los productos de proximidad y los sabores de la gastronomía murciana.",
    horario: "Lunes, martes, jueves y domingo: 10:00–17:00. Viernes y sábado: 10:00–16:30. Miércoles: cerrado.",
    horarioConfirmado: true,
    telefono: "+34621193933",
    direccion: "Plaza del Ayuntamiento, 2, 30859 Aledo, Murcia",
    resenas: "https://search.google.com/local/writereview?placeid=ChIJqSQKfADtZA0R4lOEMbuuMnM",
    web: "https://arrabaltaberna.com/",
    instagram: "https://www.instagram.com/arrabaltaberna/",
    facebook: "",
    foto: "fotos/arrabal-barra.jpg",
    fotos: [
      { src: "fotos/arrabal-barra.jpg", credito: "Arrabal Taberna" },
      { src: "fotos/arrabal-pulpo.jpg", credito: "Arrabal Taberna" },
      { src: "fotos/arrabal-carne.jpg", credito: "Arrabal Taberna" },
      { src: "fotos/arrabal-gambas.jpg", credito: "Arrabal Taberna" }
    ],
    icono: "🍷"
  },
  {
    nombre: "La Muralla de Aledo",
    lat: 37.7960563, lng: -1.5737117, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "La Muralla es uno de esos lugares donde puedes empezar el día con un buen café, disfrutar de unas tapas o comprar el pan. Situada en la Plaza de la Diputación, ofrece desayunos, bollería, pizzas artesanales, bocadillos y productos de alimentación. Entre sus especialidades destaca la tradicional torta de pimentón. También dispone de administración oficial de loterías.",
    horario: "Todos los días: 07:00–15:00.",
    horarioConfirmado: true,
    telefono: "+34621252201",
    direccion: "Plaza de la Diputación, 1, Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/La+Muralla+de+Aledo+%22Dulce,+Salado+y+Rico%22/@37.7960563,-1.5737117,17z",
    web: "", // lamurallaaledo.com ya no es del bar (2026-12-10)
    instagram: "https://www.instagram.com/lamurallaaledo/",
    facebook: "https://www.facebook.com/LaMurallaAledo/",
    foto: "fotos/muralla-fachada.jpg",
    fotos: [
      { src: "fotos/muralla-fachada.jpg", credito: "La Muralla de Aledo" },
      { src: "fotos/muralla-pan.jpg", credito: "La Muralla de Aledo" },
      { src: "fotos/muralla-vitrina.jpg", credito: "La Muralla de Aledo" },
      { src: "fotos/muralla-empanadas.jpg", credito: "La Muralla de Aledo" }
    ],
    icono: "🥐"
  },
  {
    nombre: "Restaurante Mandola",
    lat: 37.8083479, lng: -1.5708986, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "A las afueras de Aledo, en dirección a Bullas, el Restaurante Hermanos Mandola ofrece cocina tradicional murciana. Sus especialidades son las carnes a la brasa, el conejo al ajillo, los arroces, los asados y las migas. Un lugar para disfrutar de la gastronomía de nuestra tierra en familia o con amigos, rodeado del entorno natural de Sierra Espuña.",
    horario: "Miércoles a domingo: 09:30–18:30. Lunes y martes: cerrado.",
    horarioConfirmado: true,
    telefono: "+34968484534",
    direccion: "Carretera Aledo-Bullas, km 11",
    resenas: "https://search.google.com/local/writereview?placeid=ChIJaYW-LBbzZA0RYWHKVXs3n0s",
    web: "", // restaurantemandola.com no existe (2026-12-10)
    instagram: "",
    facebook: "https://www.facebook.com/rsthnosmandola/",
    foto: "fotos/mandola-comedor.jpg",
    fotos: [
      { src: "fotos/mandola-comedor.jpg", credito: "Restaurante Mandola" }
    ],
    icono: "🔥"
  },
  {
    nombre: "Bar Las Mamis",
    lat: 37.7959861, lng: -1.5738379, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "Bar Las Mamis es un rincón de Aledo donde disfrutar de un buen desayuno, compartir un aperitivo o hacer una parada para tomar café. Un establecimiento de nuestro pueblo en el que disfrutar de los pequeños momentos del día junto a familiares y amigos.",
    horario: "Todos los días: 6:30–21:00.",
    horarioConfirmado: true,
    telefono: "+34643773752",
    direccion: "Calle Emilio Rubio, 2, Aledo, Murcia",
    // OJO: en Softr este enlace apunta a "Bar Mojaos" en Google Maps. Revisar.
    resenas: "https://www.google.com/maps/place/Bar+Mojaos/@37.7959861,-1.5738379,20z",
    web: "",
    instagram: "",
    facebook: "",
    foto: "fotos/mamis-cafe.jpg",
    fotos: [
      { src: "fotos/mamis-cafe.jpg", credito: "Bar Las Mamis" },
      { src: "fotos/mamis-tapa.jpg", credito: "Bar Las Mamis" },
      { src: "fotos/mamis-almuerzo.jpg", credito: "Bar Las Mamis" }
    ],
    icono: "☕"
  },
  {
    nombre: "Hotel Mirador de Aledo",
    lat: 37.7751543, lng: -1.6183726, // ubicación para el mapa
    sector: "Alojamientos",
    descripcion: "El Hotel Mirador de Aledo es un alojamiento boutique rural ubicado en una antigua casa señorial del siglo XIX, rodeado de naturaleza y con unas espectaculares vistas a Sierra Espuña. Dispone de nueve habitaciones, piscina infinity, jardines, terrazas y el restaurante El Juncarejo, especializado en gastronomía de proximidad. Un lugar ideal para desconectar, disfrutar de una escapada romántica o celebrar ocasiones especiales en un entorno privilegiado.",
    horario: "Recepción: 24 horas. Entrada desde las 14:00. Salida hasta las 12:00.",
    horarioConfirmado: true,
    telefono: "+34868681403",
    direccion: "Finca El Juncarejo, Camino del Caserío de los Allozos, Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Hotel+%26+Restaurante+Mirador+de+Aledo/@37.7751543,-1.6183726,17z",
    web: "https://www.miradordealedo.com",
    instagram: "https://www.instagram.com/hotelmiradordealedo/",
    facebook: "https://www.facebook.com/miradordealedo/",
    foto: "fotos/mirador-comedor.jpg",
    fotos: [
      { src: "fotos/mirador-comedor.jpg", credito: "Hotel Mirador de Aledo" },
      { src: "fotos/mirador-atardecer.jpg", credito: "Hotel Mirador de Aledo" },
      { src: "fotos/mirador-terraza.jpg", credito: "Hotel Mirador de Aledo" },
      { src: "fotos/mirador-salon.jpg", credito: "Hotel Mirador de Aledo" },
      { src: "fotos/mirador-plato.jpg", credito: "Hotel Mirador de Aledo" },
      { src: "fotos/mirador-jardin.jpg", credito: "Hotel Mirador de Aledo" }
    ],
    icono: "🏡"
  },
  {
    nombre: "Autoservicio Miguel",
    lat: 37.7948278, lng: -1.5725936, // ubicación para el mapa
    sector: "Tiendas",
    descripcion: "Autoservicio Miguel es una tienda de alimentación de Aledo donde encontrarás productos para tu compra diaria, alimentos y artículos básicos para el hogar. Un comercio de proximidad que destaca por su trato cercano y familiar, manteniendo viva la esencia del pequeño comercio de nuestro pueblo.",
    horario: "Lunes a sábado: 08:00–14:00 y 17:00–20:00.",
    horarioConfirmado: true,
    telefono: "+34968484573",
    direccion: "Avenida José Antonio, 8, Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Autoservicio+Miguel/@37.7948278,-1.5725936,17z",
    web: "",
    instagram: "",
    facebook: "",
    foto: "fotos/miguel.png",
    icono: "🛒"
  },

  // ---------------------------------------------------------------
  //  Añadidos el 2026-12-10 desde Google Maps (elegidos por Jesús).
  //  Horarios sacados de Google: pendientes de confirmar en persona.
  //  Sin foto todavía: sale el icono hasta tener una del negocio.
  // ---------------------------------------------------------------
  {
    nombre: "Origen Taberna",
    lat: 37.795696, lng: -1.5732605, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "Taberna en plena Plaza de la Diputación, en el casco antiguo. De las mejor valoradas del pueblo por la gente que pasa por allí.",
    horario: "Consulta el horario por teléfono.",
    horarioConfirmado: false,
    telefono: "+34621257930",
    direccion: "Plaza de la Diputación, 6, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/ORIGEN+TABERNA/@37.795696,-1.5732605,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "🍽️"
  },
  {
    nombre: "D'Tapeo Bar",
    lat: 37.7953432, lng: -1.572655, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "Bar de tapeo en la calle Lorca. Abre temprano para el café y los fines de semana alarga hasta la madrugada.",
    horario: "Domingo a jueves: 7:00–21:00. Viernes y sábado: 7:00–1:00.",
    horarioConfirmado: false,
    telefono: "",
    direccion: "Calle Lorca, 1, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/D'TAPEO+BAR/@37.7953432,-1.572655,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "🍺"
  },
  {
    nombre: "Panadería Isabel Cánovas",
    lat: 37.7931807, lng: -1.572485, // ubicación para el mapa
    sector: "Tiendas",
    descripcion: "El pan de cada día en Aledo. Panadería de toda la vida en la calle Colón, abierta desde primera hora.",
    horario: "Lunes a sábado: 6:00–14:00. Domingo: cerrado.",
    horarioConfirmado: false,
    telefono: "+34968484424",
    direccion: "Calle Colón, 12, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Isabel+C%C3%A1novas+S%C3%A1nchez/@37.7931807,-1.572485,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "🥖"
  },
  {
    nombre: "Frutería Plaza de la Fuente",
    lat: 37.7939487, lng: -1.5726855, // ubicación para el mapa
    sector: "Tiendas",
    descripcion: "Fruta y verdura en la Plaza de la Fuente. Para la compra fresca sin salir del pueblo.",
    horario: "Lunes a sábado: 9:00–14:00. Domingo: cerrado.",
    horarioConfirmado: false,
    telefono: "",
    direccion: "Calle Fuente, 1, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/FRUTER%C3%8DA+PLAZA+DE+LA+FUENTE/@37.7939487,-1.5726855,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "🍊"
  },
  {
    nombre: "Farmacia Martín Rodríguez",
    lat: 37.7944457, lng: -1.5733809, // ubicación para el mapa
    sector: "Servicios",
    descripcion: "La farmacia del pueblo, en la calle Quintana. También parafarmacia.",
    horario: "Lunes a viernes: 9:30–14:00 y 17:00–20:00. Sábado: 9:30–14:00. Domingo: cerrado.",
    horarioConfirmado: false,
    telefono: "+34968142878",
    direccion: "Calle Quintana, 9, bajo, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Farmacia+Mart%C3%ADn+Rodr%C3%ADguez/@37.7944457,-1.5733809,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "💊"
  },
  {
    nombre: "Gasolinera de Aledo",
    lat: 37.7976229, lng: -1.5758404, // ubicación para el mapa
    sector: "Servicios",
    descripcion: "Estación de servicio a la entrada del pueblo, en la carretera C-21. Combustible y tienda con lo básico.",
    horario: "Lunes a viernes: 7:00–22:00. Sábado: 7:00–21:00. Domingo: 8:00–20:00.",
    horarioConfirmado: false,
    telefono: "",
    direccion: "Carretera C-21, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/E.S.+Aledo/@37.7976229,-1.5758404,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "⛽"
  },
  {
    nombre: "Cerámica de Aledo",
    lat: 37.7957813, lng: -1.5810026, // ubicación para el mapa
    sector: "Tiendas",
    descripcion: "Cooperativa de cerámica en Las Canales. Piezas hechas aquí, para casa o para regalar.",
    horario: "Consulta el horario antes de ir.",
    horarioConfirmado: false,
    telefono: "",
    direccion: "Las Canales, 20, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Cer%C3%A1mica+de+Aledo+S.Coop.Ltda./@37.7957813,-1.5810026,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "🏺"
  },
  {
    nombre: "Aledorural",
    lat: 37.794158, lng: -1.5791405, // ubicación para el mapa
    sector: "Alojamientos",
    descripcion: "Cabañas de madera con piscina en la calle Escuelas, dentro del pueblo. Para visitar Aledo andando, sin tener que coger el coche.",
    horario: "Con reserva previa. Salida hasta las 11:00.",
    horarioConfirmado: false,
    telefono: "+34609808532",
    direccion: "Calle Escuelas, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Aledorural/@37.794158,-1.5791405,17z",
    web: "https://aledorural.com/",
    instagram: "", facebook: "",
    foto: "fotos/aledorural.jpg", // de su web

    icono: "🏠"
  },
  {
    nombre: "Casa Rural Los Faroles",
    lat: 37.7933977, lng: -1.559698, // ubicación para el mapa
    sector: "Alojamientos",
    descripcion: "Casa rural entera para alquilar, con nueve plazas, en la calle Librilla (Montisol). Para venir en familia o con amigos.",
    horario: "Con reserva previa.",
    horarioConfirmado: false,
    telefono: "+34622104454", // teléfono de reservas de su web (Google pone 606 09 94 13)
    direccion: "Calle Librilla, 3, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Casa+Rural+Los+Faroles/@37.7933977,-1.559698,17z",
    web: "https://sites.google.com/view/casa-rural-los-faroles/p%C3%A1gina-principal",
    instagram: "", facebook: "",
    foto: "",
    icono: "🏠"
  },
  {
    nombre: "Casa Rural Los Albares",
    lat: 37.7792455, lng: -1.5858533, // ubicación para el mapa
    sector: "Alojamientos",
    descripcion: "Casa rural en el paraje de Los Albares, en pleno campo de Aledo.",
    horario: "Con reserva previa.",
    horarioConfirmado: false,
    telefono: "",
    direccion: "Paraje Los Albares, s/n, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/CASA+RURAL+LOS+ALBARES/@37.7792455,-1.5858533,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "🏠"
  },
  {
    nombre: "Espuña Walks Casa Los Arcos",
    lat: 37.8151695, lng: -1.5672715, // ubicación para el mapa
    sector: "Alojamientos",
    descripcion: "Apartamento vacacional en la sierra, camino de Sierra Espuña. Buen punto de partida para rutas a pie.",
    horario: "Con reserva previa.",
    horarioConfirmado: false,
    telefono: "+34642683265",
    direccion: "Lugar Sierra, 65, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Espu%C3%B1a+Walks+Casa+Los+Arcos/@37.8151695,-1.5672715,17z",
    web: "", // su "web" redirige a una página de reservas ajena (hotelmania)
    instagram: "", facebook: "",
    foto: "",
    icono: "🥾"
  },
  {
    nombre: "Allianz Seguros – Asesores Garvic",
    lat: 37.7942403, lng: -1.572484, // ubicación para el mapa
    sector: "Servicios",
    descripcion: "Agencia de seguros en la calle Marqueses de Aledo. Seguros de coche, casa, campo y negocio sin salir del pueblo.",
    horario: "Lunes a viernes: 9:00–19:00. Sábado y domingo: cerrado.",
    horarioConfirmado: false,
    telefono: "+34968484446",
    direccion: "Calle Marqueses de Aledo, 16, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Allianz+Seguros+-+Agencia+Asesores+Garvic+S.L./@37.7942403,-1.572484,17z",
    web: "https://www.allianz.es/agencia/asesores-garvic.html",
    instagram: "", facebook: "",
    foto: "",
    icono: "🛡️"
  },
  {
    nombre: "Agroset",
    lat: 37.7973669, lng: -1.5762827, // ubicación para el mapa
    sector: "Campo y empresas",
    descripcion: "Empresa agrícola con oficinas en la carretera de Lorca.",
    horario: "Consulta el horario antes de ir.",
    horarioConfirmado: false,
    telefono: "",
    direccion: "Carretera a Lorca, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Agroset/@37.7973669,-1.5762827,17z",
    web: "", instagram: "", facebook: "",
    foto: "",
    icono: "🚜"
  },
  {
    nombre: "Agrícola Zúñiga",
    lat: 37.7844812, lng: -1.5983742, // ubicación para el mapa
    sector: "Campo y empresas",
    descripcion: "Empresa de frutas y hortalizas en Noniay, pedanía de Aledo.",
    horario: "Consulta el horario antes de ir.",
    horarioConfirmado: false,
    telefono: "+34679474953",
    direccion: "Paraje Noniay, 5 bis, 30859 Aledo, Murcia",
    resenas: "https://www.google.com/maps/place/Agr%C3%ADcola+Z%C3%BA%C3%B1iga/@37.7844812,-1.5983742,17z",
    web: "https://agricolazuniga.com/",
    instagram: "", facebook: "",
    foto: "fotos/zuniga.jpg", // de su web

    icono: "🥬"
  },
  {
    nombre: "Finca Caruana",
    lat: 37.8244899, lng: -1.5996724, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "Restaurante, centro de actividades y campamentos en la sierra, a un paso de Aledo. Para comer en el campo o pasar el día con críos.",
    horario: "Consulta el horario por teléfono.",
    horarioConfirmado: false,
    telefono: "+34968484621",
    direccion: "Santa Leocadia - La Sierra, 30850 Totana, Murcia",
    resenas: "https://www.google.com/maps/place/Restaurante,+Centro+de+Actividades+y+Campamentos+Finca+Caruana/@37.8244899,-1.5996724,17z",
    web: "https://www.fincacaruana.es/",
    instagram: "", facebook: "",
    foto: "fotos/caruana.jpg", // de su web

    icono: "🌳"
  },
  {
    nombre: "Restaurante Los Donceles",
    lat: 37.8342763, lng: -1.5794903, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "Restaurante de cocina de siempre en Las Alquerías, dentro del Parque Regional de Sierra Espuña. Parada clásica después de una ruta.",
    horario: "Miércoles a viernes: 10:00–17:00. Sábado y domingo: 9:00–18:00. Lunes y martes: cerrado.",
    horarioConfirmado: false,
    telefono: "+34692140375",
    direccion: "Las Alquerías, Parque Regional de Sierra Espuña, 30859 Totana, Murcia",
    resenas: "https://www.google.com/maps/place/Restaurante+Los+Donceles/@37.8342763,-1.5794903,17z",
    web: "https://restaurantelosdonceles.com/",
    instagram: "", facebook: "",
    foto: "fotos/donceles.jpg", // de su web

    icono: "🍲"
  }
];

// Enlace de reseñas: directo a «Escribir una reseña» si se conoce el sitio exacto en Google
window.enlaceResena = function (n) {
  var r = String((n && n.resenas) || "").trim();
  var base = "https://search.google.com/local/writereview?placeid=";
  if (/writereview\?placeid=/.test(r)) return r;
  if (/^ChIJ[\w-]+$/.test(r)) return base + r;
  var m = r.match(/(?:!1s|ftid=)(0x[0-9a-f]+):(0x[0-9a-f]+)/i);
  if (m && typeof BigInt === "function") {
    // El Place ID "ChIJ…" es el par de números del sitio en Maps, escrito en base64
    var bytes = [10, 18, 9];
    var pon = function (hex) { var v = BigInt(hex); for (var i = 0; i < 8; i++) { bytes.push(Number(v & 255n)); v >>= 8n; } };
    pon(m[1]); bytes.push(17); pon(m[2]);
    var b64 = btoa(String.fromCharCode.apply(null, bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return base + b64;
  }
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(n.nombre + ", " + (n.direccion || "Aledo"));
};
