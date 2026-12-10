/* Lógica de la web: menú móvil, carrusel, copiar correo y año del pie. */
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

  TRABAJOS.forEach((t, i) => {
    const art = document.createElement('article');
    art.className = 'proy';
    art.setAttribute('aria-label', (i + 1) + ' de ' + TRABAJOS.length);

    const foto = document.createElement('div');
    foto.className = 'foto';
    const placeholder = () => { foto.textContent = 'Añadir imagen'; };
    if (t.img) {
      const im = document.createElement('img');
      im.src = t.img; im.alt = t.titulo; im.loading = 'lazy';
      im.addEventListener('error', () => { im.remove(); placeholder(); });
      foto.appendChild(im);
    } else { placeholder(); }

    const cuerpo = document.createElement('div');
    cuerpo.className = 't';
    const h3 = document.createElement('h3');
    h3.textContent = t.titulo;
    cuerpo.appendChild(h3);
    if (t.texto) { const p = document.createElement('p'); p.textContent = t.texto; cuerpo.appendChild(p); }

    art.append(foto, cuerpo);
    pista.appendChild(art);
  });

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

  /* ---------- Año del pie ---------- */
  document.getElementById('y').textContent = new Date().getFullYear();
})();
