(function () {
  const negocios = window.NEGOCIOS || [];
  const lista = document.getElementById("lista");
  const busqueda = document.getElementById("busqueda");
  const filtros = document.getElementById("filtros");
  const contador = document.getElementById("contador");
  const vacio = document.getElementById("vacio");
  let sectorActivo = "Todos";

  // Formulario de ficha gratuita
  const form = document.getElementById("enlace-formulario");
  if (window.FORMULARIO_FICHA && window.FORMULARIO_FICHA.startsWith("http")) {
    form.href = window.FORMULARIO_FICHA;
  } else {
    form.addEventListener("click", (e) => { e.preventDefault(); alert("Formulario todavía sin enlazar."); });
  }

  const normalizar = (t) => (t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const escapar = (t) => String(t || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Chips de sectores
  const sectores = ["Todos", ...new Set(negocios.map((n) => n.sector).filter(Boolean))];
  sectores.forEach((s) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.textContent = s;
    b.setAttribute("aria-pressed", s === sectorActivo);
    b.addEventListener("click", () => {
      sectorActivo = s;
      filtros.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.textContent === s));
      pintar();
    });
    filtros.appendChild(b);
  });

  function accion(texto, href, nuevaPestana) {
    const ok = Boolean(href);
    return `<a class="accion" ${ok ? `href="${escapar(href)}"` : 'aria-disabled="true"'} ${nuevaPestana && ok ? 'target="_blank" rel="noopener"' : ""}>${texto}</a>`;
  }

  function redes(n) {
    const enlaces = [["Web", n.web], ["Instagram", n.instagram], ["Facebook", n.facebook]]
      .filter(([, url]) => url)
      .map(([t, url]) => `<a href="${escapar(url)}" target="_blank" rel="noopener">${t}</a>`);
    return enlaces.length ? `<p class="ficha__redes">${enlaces.join(" · ")}</p>` : "";
  }

  // Descripción: tocar para abrir / cerrar
  lista.addEventListener("click", (e) => {
    const d = e.target.closest(".ficha__desc");
    if (d) d.classList.toggle("abierta");
  });

  // Dirección propia de cada ficha: descubrealedo.es/#arrabal-taberna (la usan los QR y NFC)
  const slug = (t) => normalizar(t).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  function ficha(n) {
    const mapa = n.direccion ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(n.nombre + ", " + n.direccion) : "";
    const imagen = n.foto
      ? `<img src="${escapar(n.foto)}" alt="${escapar(n.nombre)}" loading="lazy">`
      : `<span aria-hidden="true">${escapar(n.icono || "🏪")}</span>`;
    return `
      <li class="ficha" id="${slug(n.nombre)}">
        <div class="ficha__imagen${n.fotoEsLogo ? " ficha__imagen--logo" : ""}">${imagen}</div>
        <div class="ficha__cuerpo">
          <span class="ficha__sector">${escapar(n.sector)}</span>
          <h3>${escapar(n.nombre)}</h3>
          <p class="ficha__desc" tabindex="0" title="Toca para leer entero">${escapar(n.descripcion)}</p>
          ${redes(n)}
          <p class="ficha__horario">🕒 ${escapar(n.horario || "Horario por confirmar")}
            ${n.horarioConfirmado ? "" : '<span class="ficha__aviso">· pendiente de confirmar</span>'}</p>
          <div class="ficha__acciones">
            ${accion("📞 Llamar", n.telefono ? "tel:" + n.telefono : "")}
            ${accion("📍 Cómo llegar", mapa, true)}
            ${accion("⭐ Reseñas", n.resenas && n.resenas.includes("writereview") ? n.resenas : (n.resenas ? mapa : ""), true)}
          </div>
        </div>
      </li>`;
  }

  function pintar() {
    const q = normalizar(busqueda.value.trim());
    const visibles = negocios.filter((n) =>
      (sectorActivo === "Todos" || n.sector === sectorActivo) &&
      (!q || normalizar([n.nombre, n.sector, n.descripcion].join(" ")).includes(q))
    );
    lista.innerHTML = visibles.map(ficha).join("");
    vacio.hidden = visibles.length > 0;
    contador.textContent = visibles.length === 1 ? "1 sitio" : visibles.length + " sitios";
  }

  busqueda.addEventListener("input", pintar);
  pintar();

  // Si se llega con #nombre-del-negocio, ir a esa ficha y resaltarla
  function irAFicha() {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (!el) return;
    document.querySelectorAll(".ficha.destacada").forEach((f) => f.classList.remove("destacada"));
    el.classList.add("destacada");
    el.scrollIntoView({ behavior: "instant", block: "start" });
  }
  window.addEventListener("hashchange", irAFicha);
  setTimeout(irAFicha, 300);
})();
