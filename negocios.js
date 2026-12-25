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
//   fotoMini, fotoAncho: ruta de la miniatura de 360 px y ancho de la foto original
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
    fotoMini: "fotos/mini/arrabal-barra.jpg",
    fotoAncho: 900,
    fotos: [
      { src: "fotos/arrabal-barra.jpg", credito: "Arrabal Taberna" },
      { src: "fotos/arrabal-entrada.jpg", credito: "Descubre Aledo" },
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJozFjhIntZA0RuAnqbq4v-ZE",
    web: "", // lamurallaaledo.com ya no es del bar (2026-12-10)
    instagram: "https://www.instagram.com/lamurallaaledo/",
    facebook: "https://www.facebook.com/LaMurallaAledo/",
    foto: "fotos/muralla-entrada.jpg",
    fotoMini: "fotos/mini/muralla-entrada.jpg",
    fotoAncho: 1600,
    fotos: [
      { src: "fotos/muralla-entrada.jpg", credito: "Descubre Aledo" },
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
    fotoMini: "fotos/mini/mandola-comedor.jpg",
    fotoAncho: 599,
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJy2psg4ntZA0RsQlsm4MQDpw",
    web: "",
    instagram: "",
    facebook: "",
    foto: "fotos/mamis-terraza.jpg",
    fotoMini: "fotos/mini/mamis-terraza.jpg",
    fotoAncho: 1600,
    fotos: [
      { src: "fotos/mamis-terraza.jpg", credito: "Descubre Aledo" },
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJAQAAU2zuZA0RFrOWjnqKXCE",
    web: "https://www.miradordealedo.com",
    instagram: "https://www.instagram.com/hotelmiradordealedo/",
    facebook: "https://www.facebook.com/miradordealedo/",
    foto: "fotos/mirador-comedor.jpg",
    fotoMini: "fotos/mini/mirador-comedor.jpg",
    fotoAncho: 1600,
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJ6ZuuF4ntZA0Ro6CZmLFncew",
    web: "",
    instagram: "",
    facebook: "",
    foto: "fotos/miguel-fachada.jpg",
    fotoMini: "fotos/mini/miguel-fachada.jpg",
    fotoAncho: 1600,
    fotos: [
      { src: "fotos/miguel-fachada.jpg", credito: "Descubre Aledo" },
      { src: "fotos/miguel.png", credito: "Autoservicio Miguel" }
    ],
    icono: "🛒"
  },

  // ---------------------------------------------------------------
  //  Añadidos el 2026-12-10 desde Google Maps (elegidos por Jesús).
  //  Horarios sacados de Google: pendientes de confirmar en persona.
  //  Las fichas sin foto muestran el icono del negocio.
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJDS-KvEztZA0Re0X2-xsxWyc",
    web: "", instagram: "", facebook: "",
    foto: "fotos/origen-fachada.jpg",
    fotoMini: "fotos/mini/origen-fachada.jpg",
    fotoAncho: 1600,
    fotos: [{ src: "fotos/origen-fachada.jpg", credito: "Descubre Aledo" }],
    icono: "🍽️"
  },
  {
    nombre: "D'Tapeo Bar",
    lat: 37.7953432, lng: -1.572655, // ubicación para el mapa
    sector: "Bares y restaurantes",
    descripcion: "Bar de tapeo en la calle Lorca, justo debajo del Centro Social de Mayores: se entra por el mismo edificio. Abre temprano para el café y los fines de semana alarga hasta la madrugada.",
    horario: "Domingo a jueves: 7:00–21:00. Viernes y sábado: 7:00–1:00.",
    horarioConfirmado: false,
    telefono: "",
    direccion: "Calle Lorca, 1, 30859 Aledo, Murcia",
    resenas: "https://search.google.com/local/writereview?placeid=ChIJA1-ZfgDtZA0RVA1bLtam62Q",
    web: "", instagram: "", facebook: "",
    foto: "fotos/dtapeo-entrada.jpg",
    fotoMini: "fotos/mini/dtapeo-entrada.jpg",
    fotoAncho: 1600,
    fotos: [
      { src: "fotos/dtapeo-entrada.jpg", credito: "Descubre Aledo" },
      { src: "fotos/dtapeo-interior.jpg", credito: "D'Tapeo Bar" }
    ],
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJl1GoM4ntZA0RAFZjpBFYcpM",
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJgfiBbi3tZA0RvxBklkgaA6o",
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJecW2aYntZA0RL7gGsmnmUXE",
    web: "", instagram: "", facebook: "",
    foto: "fotos/farmacia-fachada.jpg",
    fotoMini: "fotos/mini/farmacia-fachada.jpg",
    fotoAncho: 1600,
    fotos: [{ src: "fotos/farmacia-fachada.jpg", credito: "Descubre Aledo" }],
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJC3AabortZA0R5zNUmaNAgCI",
    web: "", instagram: "", facebook: "",
    foto: "fotos/gasolinera-entrada.jpg",
    fotoMini: "fotos/mini/gasolinera-entrada.jpg",
    fotoAncho: 1600,
    fotos: [{ src: "fotos/gasolinera-entrada.jpg", credito: "Descubre Aledo" }],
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJoa4mtortZA0RTnzolaPcn4Y",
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJi9JHTv7rZA0RPM4tFdoip_4",
    web: "https://aledorural.com/",
    instagram: "", facebook: "",
    foto: "fotos/aledorural.jpg", // de su web
    fotoMini: "fotos/mini/aledorural.jpg",
    fotoAncho: 1200,
    fotos: [
      { src: "fotos/aledorural.jpg", credito: "Aledorural" },
      { src: "fotos/aledorural-entrada.jpg", credito: "Descubre Aledo" }
    ],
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJQwoNKGjtZA0R1rbEvBRaJJc",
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJRXYbkd3tZA0RycH9SpH8GK0",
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJjaqLZGbyZA0RcwkmLBN3dv0",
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJ43w9PYntZA0RboJB3fzgRZk",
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJu62LY4rtZA0R9NXvB2ZZp7k",
    web: "", instagram: "", facebook: "",
    foto: "fotos/agroset-nave.jpg",
    fotoMini: "fotos/mini/agroset-nave.jpg",
    fotoAncho: 1210,
    fotos: [{ src: "fotos/agroset-nave.jpg", credito: "Descubre Aledo" }],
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJD-pck7PtZA0RR3KUofV5138",
    web: "https://agricolazuniga.com/",
    instagram: "", facebook: "",
    foto: "fotos/zuniga.jpg", // de su web
    fotoMini: "fotos/mini/zuniga.jpg",
    fotoAncho: 980,
    fotos: [
      { src: "fotos/zuniga.jpg", credito: "Agrícola Zúñiga" },
      { src: "fotos/zuniga-entrada.jpg", credito: "Descubre Aledo" }
    ],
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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJk0GAionxZA0Re-rXrVhfCpo",
    web: "https://www.fincacaruana.es/",
    instagram: "", facebook: "",
    foto: "fotos/caruana.jpg", // de su web
    fotoMini: "fotos/mini/caruana.jpg",
    fotoAncho: 1200,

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
    resenas: "https://search.google.com/local/writereview?placeid=ChIJ10u3DzbyZA0RJq6z8YKBDpM",
    web: "https://restaurantelosdonceles.com/",
    instagram: "", facebook: "",
    foto: "fotos/donceles.jpg", // de su web
    fotoMini: "fotos/mini/donceles.jpg",
    fotoAncho: 1200,

    icono: "🍲"
  },
  {
    nombre: "Peluquería Gema",
    lat: 37.79566, lng: -1.57381,
    sector: "Servicios",
    descripcion: "Peluquería en el pueblo de Aledo.",
    horario: "",
    horarioConfirmado: false,
    telefono: "",
    direccion: "Aledo, Murcia",
    resenas: "",
    web: "", instagram: "", facebook: "",
    foto: "fotos/peluqueria-gema.jpg",
    fotoMini: "fotos/mini/peluqueria-gema.jpg",
    fotoAncho: 1135,
    fotos: [{ src: "fotos/peluqueria-gema.jpg", credito: "Descubre Aledo" }],
    icono: "✂️"
  }
];

// Enlace de reseñas: directo a «Escribir una reseña» si se conoce el sitio exacto en Google.
// Google ya no abre la ventana con «writereview?placeid=…» (lleva a una búsqueda normal), así que se
// monta la búsqueda del negocio con «#lrd=<id>,3», que es lo que abre «Escribir una reseña».
// En el móvil (y en las tablillas QR/NFC) el enlace «writereview» sí abre la reseña; en el ordenador
// lleva a una búsqueda, así que ahí se usa la búsqueda con «#lrd=…,3».
window.esOrdenador = function () {
  return !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) && !!(window.matchMedia && matchMedia("(pointer: fine)").matches);
};
window.enlaceResena = function (n, ordenador) {
  var r = String((n && n.resenas) || "").trim();
  var buscar = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(n.nombre + ", " + (n.direccion || "Aledo"));
  if (typeof BigInt !== "function") return /writereview/.test(r) ? r : buscar;
  var a, b, m;
  var pid = (r.match(/placeid=(ChIJ[\w-]+)/) || r.match(/^(ChIJ[\w-]+)$/) || [])[1];
  if (pid) {
    // El Place ID "ChIJ…" son los dos números del sitio en Maps escritos en base64
    var bin = atob(pid.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((pid.length + 3) % 4));
    var lee = function (desde) { var v = 0n; for (var i = 7; i >= 0; i--) v = (v << 8n) | BigInt(bin.charCodeAt(desde + i)); return v; };
    a = lee(3); b = lee(12);
  } else if ((m = r.match(/(?:!1s|ftid=)(0x[0-9a-f]+):(0x[0-9a-f]+)/i))) {
    a = BigInt(m[1]); b = BigInt(m[2]);
  } else return buscar;
  if (!ordenador) {
    if (!pid) {
      var bytes = [10, 18, 9], pon = function (v) { for (var i = 0; i < 8; i++) { bytes.push(Number(v & 255n)); v >>= 8n; } };
      pon(a); bytes.push(17); pon(b);
      pid = btoa(String.fromCharCode.apply(null, bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    return "https://search.google.com/local/writereview?placeid=" + pid;
  }
  var fid = "0x" + a.toString(16) + ":0x" + b.toString(16);
  var q = n.nombre + ", " + (n.direccion || "Aledo");
  return "https://www.google.com/search?q=" + encodeURIComponent(q) + "&ludocid=" + b.toString() + "#lrd=" + fid + ",3,,,,";
};

// ¿Abierto ahora? Lee el texto del horario ("Lunes a viernes: 9:30–14:00 y 17:00–20:00. Domingo: cerrado.")
// ahora = { dia: 0 domingo … 6 sábado, min: minutos desde las 00:00 } en hora de España.
// Devuelve null si el horario no se puede leer (con reserva, consulta por teléfono…).
window.ahoraEnAledo = function (fecha) {
  var f = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Madrid", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
    .formatToParts(fecha || new Date());
  var v = {}; f.forEach(function (p) { v[p.type] = p.value; });
  return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v.weekday), min: (Number(v.hour) % 24) * 60 + Number(v.minute) };
};
window.estadoHorario = function (horario, ahora) {
  var DIAS = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
  var ORDEN = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];
  var norm = function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
  var lineas = String(horario || "").split(/\.\s+/).map(function (x) { return x.replace(/\.$/, "").trim(); }).filter(Boolean);
  if (lineas.some(function (l) { return /24\s*h/i.test(l); })) return { abierto: true, siempre: true };
  var tramos = lineas.map(function (l) {
    var m = l.match(/^([^:]+):\s*(.+)$/);
    if (!m) return null;
    var dias = norm(m[1]), r = [], x, re = /(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/g;
    if (!/cerrado/i.test(m[2])) while ((x = re.exec(m[2]))) {
      var s = +x[1] * 60 + +x[2], e = +x[3] * 60 + +x[4];
      r.push([s, e <= s ? e + 1440 : e]);
    }
    return { dias: dias, r: r };
  }).filter(Boolean);
  function diaEn(d, i) {
    if (/todos los dias|cada dia|diario/.test(d)) return true;
    var hoy = DIAS[i];
    var m = d.match(/(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\s+a\s+(lunes|martes|miercoles|jueves|viernes|sabado|domingo)/);
    if (m) { var a = ORDEN.indexOf(m[1]), b = ORDEN.indexOf(m[2]), h = ORDEN.indexOf(hoy); if (a <= b ? (h >= a && h <= b) : (h >= a || h <= b)) return true; }
    return new RegExp("\\b" + hoy + "\\b").test(d);
  }
  function del(i) { var out = []; tramos.forEach(function (t) { if (diaEn(t.dias, i)) out = out.concat(t.r); }); return out.sort(function (a, b) { return a[0] - b[0]; }); }
  var semana = [0, 1, 2, 3, 4, 5, 6, 7].map(function (o) { return del((ahora.dia + o) % 7); });
  if (!semana.some(function (d) { return d.length; })) return null;
  var ayer = del((ahora.dia + 6) % 7);
  var hora = function (m) { m = ((m % 1440) + 1440) % 1440; return Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0"); };
  var abierto = semana[0].find(function (t) { return t[0] <= ahora.min && ahora.min < t[1]; });
  var fin = abierto ? abierto[1] : null;
  if (!abierto) { var t = ayer.find(function (t) { return t[1] > 1440 && ahora.min < t[1] - 1440; }); if (t) { abierto = t; fin = t[1] - 1440; } }
  if (abierto) return { abierto: true, hasta: hora(fin), pronto: fin - ahora.min <= 45 };
  for (var o = 0; o < 8; o++) {
    var sig = semana[o].find(function (t) { return o > 0 || t[0] > ahora.min; });
    if (sig) return { abierto: false, abre: hora(sig[0]), cuando: o === 0 ? "hoy" : o === 1 ? "mañana" : "el " + ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"][(ahora.dia + o) % 7] };
  }
  return { abierto: false };
};
// Texto corto para la ficha: "Abierto · hasta las 15:00", "Cerrado · abre mañana a las 7:00"…
window.textoEstado = function (e) {
  if (!e) return null;
  var las = function (h) { return (/^1:/.test(h) ? "la " : "las ") + h; };
  if (e.siempre) return { clase: "abierto", texto: "Abierto 24 h" };
  if (e.abierto) return e.pronto ? { clase: "pronto", texto: "Cierra pronto · a " + las(e.hasta) } : { clase: "abierto", texto: "Abierto · hasta " + las(e.hasta) };
  if (!e.abre) return { clase: "cerrado", texto: "Cerrado ahora" };
  return { clase: "cerrado", texto: "Cerrado · abre " + (e.cuando === "hoy" ? "" : e.cuando + " ") + "a " + las(e.abre) };
};
