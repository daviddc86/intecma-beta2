/* Lógica de la web: menú móvil, carrusel (con imagen ampliada), cookies, copiar correo y año del pie. */
(function () {
  'use strict';

  /* ---------- Menú desplegable (móvil) ---------- */
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');
  const cabecera = document.querySelector('.cabecera');

  function abrirMenu(abrir) {
    menu.classList.toggle('abierto', abrir);
    btn.setAttribute('aria-expanded', String(abrir));
    btn.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
  }
  btn.addEventListener('click', () => abrirMenu(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('click', e => { if (!cabecera.contains(e.target)) abrirMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); btn.focus(); }
  });
  window.matchMedia('(min-width: 801px)').addEventListener('change', () => abrirMenu(false));

  /* ---------- Carrusel de trabajos ---------- */
  const pista = document.getElementById('lista');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');

  /* Las fotos son botones: al pulsarlas se amplían. Al pasar el ratón, enfocar con teclado
     o mantener el dedo pulsado (CSS) se ponen en gris y sale la descripción. */
  TRABAJOS.forEach((t, i) => {
    const art = document.createElement('article');
    art.className = 'proy';
    art.setAttribute('aria-label', (i + 1) + ' de ' + TRABAJOS.length);

    const foto = document.createElement('button');
    foto.type = 'button';
    foto.className = 'foto';
    foto.setAttribute('aria-label', 'Ampliar imagen: ' + t.titulo);
    const sinImagen = () => { foto.textContent = 'Añadir imagen'; foto.disabled = true; foto.removeAttribute('aria-label'); };
    if (t.img) {
      const im = document.createElement('img');
      im.src = t.img; im.alt = t.titulo; im.loading = 'lazy';
      im.addEventListener('error', sinImagen);
      foto.appendChild(im);
      const velo = document.createElement('span');
      velo.className = 'velo';
      velo.setAttribute('aria-hidden', 'true');
      if (t.descripcion) velo.append(t.descripcion);
      const pista = document.createElement('b');
      pista.textContent = 'Ver ampliada';
      velo.appendChild(pista);
      foto.appendChild(velo);
      foto.addEventListener('click', () => ampliar(t));
    } else { sinImagen(); }

    const cuerpo = document.createElement('div');
    cuerpo.className = 't';
    const h3 = document.createElement('h3');
    h3.textContent = t.titulo;
    cuerpo.appendChild(h3);

    art.append(foto, cuerpo);
    pista.appendChild(art);
  });
  /* iOS solo activa :active (dedo pulsado) si hay algún listener táctil en la página */
  document.addEventListener('touchstart', () => {}, { passive: true });

  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
  function paso() {
    const c = pista.querySelector('.proy');
    return c ? c.offsetWidth + parseFloat(getComputedStyle(pista).columnGap || 0) : pista.clientWidth;
  }
  function mover(dir) {
    pista.scrollBy({ left: dir * paso(), behavior: sinMovimiento.matches ? 'auto' : 'smooth' });
  }
  function actualizarFlechas() {
    prev.disabled = pista.scrollLeft < 4;
    next.disabled = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 4;
  }
  prev.addEventListener('click', () => mover(-1));
  next.addEventListener('click', () => mover(1));
  pista.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); mover(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); }
  });
  let esperando = false;
  pista.addEventListener('scroll', () => {
    if (esperando) return;
    esperando = true;
    requestAnimationFrame(() => { actualizarFlechas(); esperando = false; });
  }, { passive: true });
  window.addEventListener('resize', actualizarFlechas);
  actualizarFlechas();

  /* ---------- Copiar correo ---------- */
  const copiar = document.getElementById('copiar');
  const aviso = document.getElementById('ok');
  const CORREO = 'admonintecma@hotmail.com';
  copiar.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CORREO);
      aviso.textContent = 'Copiado';
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = CORREO; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); aviso.textContent = 'Copiado'; }
      catch (_) { aviso.textContent = 'No se pudo copiar'; }
      t.remove();
    }
    setTimeout(() => { aviso.textContent = ''; }, 2000);
  });

  /* ---------- Imagen ampliada ---------- */
  const visor = document.getElementById('visor');
  const vImg = document.getElementById('visor-img');
  function ampliar(t) {
    if (typeof visor.showModal !== 'function') { window.open(t.img, '_blank', 'noopener'); return; }
    vImg.src = t.img; vImg.alt = t.titulo;
    document.getElementById('visor-titulo').textContent = t.titulo;
    document.getElementById('visor-desc').textContent = t.descripcion || '';
    document.body.classList.add('sin-scroll');
    visor.showModal();
  }
  visor.addEventListener('click', e => {           // fuera de la foto, sobre la foto o en la X
    if (e.target === visor || e.target === vImg || e.target.closest('#visor-cerrar')) visor.close();
  });
  visor.addEventListener('close', () => { document.body.classList.remove('sin-scroll'); vImg.removeAttribute('src'); });

  /* ---------- Política de cookies (ventana) ---------- */
  const politica = document.getElementById('politica');
  function abrirPolitica() {
    if (typeof politica.showModal === 'function') politica.showModal();
  }
  politica.addEventListener('click', e => {
    const r = politica.getBoundingClientRect();
    const fuera = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (fuera || e.target.closest('[data-cerrar]')) politica.close();
  });
  document.getElementById('abrir-politica').addEventListener('click', abrirPolitica);
  document.getElementById('cookies-info').addEventListener('click', abrirPolitica);

  /* ---------- Política de privacidad (ventana) ---------- */
  const privacidad = document.getElementById('privacidad');
  document.getElementById('abrir-privacidad').addEventListener('click', () => {
    if (typeof privacidad.showModal === 'function') privacidad.showModal();
  });
  privacidad.addEventListener('click', e => {
    if (e.target === privacidad || e.target.closest('[data-cerrar]')) privacidad.close();
  });

  /* ---------- Consentimiento de cookies de terceros (Google Maps y Facebook) ---------- */
  const CLAVE = 'intecma-cookies';          // valores guardados: 'si' | 'no'
  const aviso_cookies = document.getElementById('cookies');
  const leer = () => { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } };
  const guardar = v => { try { localStorage.setItem(CLAVE, v); } catch (e) { /* sin almacenamiento: se vuelve a preguntar */ } };

  function terceros(permitir) {
    document.querySelectorAll('iframe[data-src]').forEach(f => {
      const bloqueo = f.parentElement.querySelector('.bloqueo');
      if (permitir) { if (f.getAttribute('src') !== f.dataset.src) f.src = f.dataset.src; }
      else f.removeAttribute('src');
      f.hidden = !permitir;
      if (bloqueo) bloqueo.hidden = permitir;
    });
  }
  function elegir(v) {
    guardar(v);
    terceros(v === 'si');
    aviso_cookies.hidden = true;
  }
  function mostrarAviso(enfocar) {
    aviso_cookies.hidden = false;
    if (enfocar) aviso_cookies.focus();
  }
  document.getElementById('cookies-si').addEventListener('click', () => elegir('si'));
  document.getElementById('cookies-no').addEventListener('click', () => elegir('no'));
  /* El pie y los recuadros del mapa y de Facebook solo reabren el mismo aviso general */
  document.querySelectorAll('#config-cookies, [data-config-cookies]').forEach(b => b.addEventListener('click', () => mostrarAviso(true)));

  const previo = leer();
  terceros(previo === 'si');
  if (previo !== 'si' && previo !== 'no') mostrarAviso(false);

  /* ---------- Año del pie ---------- */
  document.getElementById('y').textContent = new Date().getFullYear();
})();
