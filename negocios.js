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
//   foto: ruta de la imagen (ej. "fotos/arrabal.jpg") o "" para usar el icono
//   icono: un emoji que represente al negocio
// ===============================================================

window.FORMULARIO_FICHA = "https://docs.google.com/forms/d/e/1FAIpQLScXcVT_PA-L4Fs9wqBROFDQpQYLSejSdjOORnJY41gXuCdiIQ/viewform";

window.NEGOCIOS = [
  {
    nombre: "Arrabal Taberna",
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
    foto: "fotos/arrabal.jpg",
    icono: "🍷"
  },
  {
    nombre: "La Muralla de Aledo",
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
    foto: "fotos/muralla.jpg",
    icono: "🥐"
  },
  {
    nombre: "Restaurante Mandola",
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
    icono: "🔥"
  },
  {
    nombre: "Bar Las Mamis",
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
    foto: "fotos/mamis.jpg",
    icono: "☕"
  },
  {
    nombre: "Hotel Mirador de Aledo",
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
    foto: "fotos/mirador-fachada.jpg",
    icono: "🏡"
  },
  {
    nombre: "Autoservicio Miguel",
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
  }
];
