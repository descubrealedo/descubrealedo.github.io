// Sitios públicos que salen en el mapa interactivo, además de los negocios y los monumentos.
// Para añadir uno: nombre, lat, lng, sector (rótulo de la ficha), distancia de la cámara e icono.
// publicar: false lo deja guardado sin enseñarlo.
// Recorte nítido de foto aérea (PNOA · IGN) que falta en el mapa original.
window.ALEDO_CERCANAS_WEB = [{ ruta: "texturas/cerca/pabellon-polideportivo.jpg", x: -94, n: 1029, lado: 520 }];
window.LUGARES_PUBLICOS = [
  {
    nombre: "CEIP San Cristóbal", sector: "Colegio", lat: 37.796934, lng: -1.575766, distancia: 130,
    descripcion: "El colegio público del pueblo.",
    icono: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11.5V17c3 2.5 9 2.5 12 0v-5.5M22 9v6"/>'
  },
  {
    nombre: "Cementerio municipal", sector: "Cementerio", lat: 37.798650, lng: -1.573630, distancia: 170,
    foto: "fotos/cementerio-entrada.jpg",
    icono: '<path d="M12 3v18M7 8h10"/>'
  },
  {
    nombre: "Pabellón polideportivo", sector: "Deporte", lat: 37.800784, lng: -1.574279, distancia: 170,
    descripcion: "El pabellón deportivo, a la salida del pueblo.",
    foto: "fotos/pabellon-exterior.jpg",
    icono: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M6 5.5c3.5 4 3.5 9 0 13M18 5.5c-3.5 4-3.5 9 0 13"/>'
  },
  {
    nombre: "Ayuntamiento de Aledo", sector: "Ayuntamiento", lat: 37.791894, lng: -1.573360, distancia: 105,
    foto: "fotos/ayuntamiento-fachada.jpg",
    icono: '<path d="M3 9 12 4l9 5M4 20h16M6 9v8m6-8v8m6-8v8"/>'
  },
  {
    nombre: "Centro Juvenil de Aledo", sector: "Centro juvenil", lat: 37.800542, lng: -1.574512, distancia: 145,
    foto: "fotos/centro-juvenil.jpg",
    icono: '<path d="M4 10l8-6 8 6v10H4Zm6 10v-6h4v6"/>'
  },
  {
    nombre: "Centro Social de Mayores", sector: "Centro social", lat: 37.79537, lng: -1.57269, distancia: 105,
    foto: "fotos/centro-social-mayores.jpg",
    icono: '<circle cx="12" cy="8" r="3"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/>'
  },
  {
    nombre: "CEPAP Aledo", sector: "Centro de mayores", lat: 37.79524, lng: -1.57263, distancia: 105,
    foto: "fotos/cepap-aledo.jpg",
    icono: '<circle cx="12" cy="8" r="3"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/>'
  },
  {
    nombre: "Centro Sociocultural Villa de Aledo", sector: "Cultura", lat: 37.79504, lng: -1.57266, distancia: 105,
    foto: "fotos/centro-sociocultural.jpg",
    icono: '<path d="M4 10l8-6 8 6v10H4Zm6 10v-6h4v6"/>'
  },
  {
    nombre: "Rotonda de entrada a Aledo", sector: "Entrada al pueblo", lat: 37.79752, lng: -1.57341, distancia: 115,
    foto: "fotos/entrada-aledo.jpg",
    icono: '<circle cx="12" cy="12" r="7"/><path d="m15 4 3 2-1 4M9 20l-3-2 1-4"/>'
  },
  {
    nombre: "Frutería y pescadería", sector: "Tienda", lat: 37.79379, lng: -1.57322, distancia: 105,
    foto: "fotos/fruteria-pescaderia.jpg",
    icono: '<path d="M4 10h16v10H4zM3 10l2-5h14l2 5M9 20v-6h6v6"/>'
  },
  {
    nombre: "Aparcamiento del Estrecho de la Arboleja", sector: "Aparcamiento", lat: 37.786061, lng: -1.594325, distancia: 200,
    foto: "fotos/estrecho-aparcamiento.jpg",
    icono: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M10 16V8h3a2 2 0 0 1 0 4h-3"/>'
  },
  {
    nombre: "Área recreativa del Estrecho de la Arboleja", sector: "Área recreativa", lat: 37.78381, lng: -1.59537, distancia: 200,
    foto: "fotos/estrecho-area-recreativa.jpg",
    icono: '<path d="M12 3 6 11h3l-5 6h16l-5-6h3zM12 17v4"/>'
  },
  {
    // Edificio entre la plaza y la calle de Lorca, señalado por Jesús el 17-12-2026 (coincide con OpenStreetMap).
    nombre: "Centro de salud", sector: "Salud", lat: 37.795400, lng: -1.572781, distancia: 110,
    direccion: "Plaza de la Diputación, 1, Aledo",
    telefono: "+34968484482",
    descripcion: "Consultorio médico de Aledo. Cita previa: 968 48 44 82 y 968 22 82 50.",
    icono: '<path d="M12 4v16M4 12h16"/>'
  }
].filter(function (l) { return l.publicar !== false; });
