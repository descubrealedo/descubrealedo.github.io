(() => {
  const menu = document.getElementById('menu-mapa');
  const enlaces = document.getElementById('enlaces-mapa');
  const escritorio = matchMedia('(min-width: 1024px)');
  const cerrarMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') === 'false'));
  });
  enlaces.addEventListener('click', event => {
    if (event.target.closest('a')) cerrarMenu();
  });
  escritorio.addEventListener('change', cerrarMenu);
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
    event.preventDefault();
    event.stopPropagation();
    cerrarMenu();
    menu.focus();
  }, { capture: true });

  // La misma clave que usa el directorio para los enlaces y las tablillas.
  function key(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  const ficha = document.getElementById('ficha');
  const cerrar = document.getElementById('cerrar');
  const pines = document.getElementById('pines');
  let vista = '';
  let claveAbierta = '';
  const guardar = hash => history.replaceState(history.state, '', location.pathname + location.search + hash);

  function abrirDesdeDireccion() {
    const hash = location.hash;
    if (hash.startsWith('#vista=')) vista = hash;
    const clave = hash.slice(1);
    if (clave === claveAbierta && !ficha.hidden) return;
    const boton = [...pines.querySelectorAll('button.pin')].find(pin =>
      // «12. Nombre» y, si cae fuera de la vista, «12. Nombre, NE, 4,3 km».
      key(pin.getAttribute('aria-label').replace(/^[^.]+\.\s*/, '').replace(/, [NSEO]{1,2}, [\d.,]+ k?m$/, '')) === clave);
    if (boton) boton.click();
    else if (!ficha.hidden) {
      claveAbierta = '';
      cerrar.click();
    }
  }

  function guardarFicha() {
    if (ficha.hidden) {
      if (claveAbierta && location.hash === '#' + claveAbierta) guardar(vista);
      claveAbierta = '';
    } else {
      const nombre = document.getElementById('nombre-ficha');
      if (!nombre) return;
      if (location.hash.startsWith('#vista=')) vista = location.hash;
      claveAbierta = key(nombre.textContent);
      if (location.hash !== '#' + claveAbierta) guardar('#' + claveAbierta);
    }
  }
  const fichas = new MutationObserver(guardarFicha);
  fichas.observe(ficha, { attributes: true, attributeFilter: ['hidden'] });
  fichas.observe(document.getElementById('detalle'), { childList: true });
  window.addEventListener('hashchange', abrirDesdeDireccion);
  window.addEventListener('pageshow', abrirDesdeDireccion);
  abrirDesdeDireccion();

  const aviso = document.getElementById('aviso');
  function enlazarMapaPlano() {
    if (!document.body.classList.contains('solo-lista') || aviso.querySelector('a')) return;
    const enlace = document.createElement('a');
    enlace.href = '../index.html#mapa';
    enlace.textContent = 'Abrir el mapa plano';
    aviso.append(' ', enlace);
  }
  new MutationObserver(enlazarMapaPlano).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  enlazarMapaPlano();
})();
