(function () {
  const A = window.AMORE, P = window.AMORE_PROYECTOS, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = window.amoreEsc, celular = window.amoreCelular, invitacion = window.amoreInvitacion;
  const CATS = { bodas: 'Boda', xv: 'XV años', bautizos: 'Bautizo', baby: 'Baby shower', comunion: 'Primera comunión', cumple: 'Cumpleaños' };
  const PLURAL = { bodas: 'Bodas', bautizos: 'Bautizos' };

  /* WhatsApp */
  const wa = (tipo, nombre = '') => `https://wa.me/${String(A.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent((A.mensajes[tipo] || A.mensajes.general).replace('{nombre}', nombre))}`;
  $$('[data-wa]').forEach((a) => { a.href = wa(a.dataset.wa, a.dataset.nombre); a.target = '_blank'; a.rel = 'noopener'; });

  /* Navegación */
  const nav = $('.nav'), menu = $('.nav-boton'), panel = $('#menu');
  const alDesplazar = () => nav.classList.toggle('fija', scrollY > 20);
  addEventListener('scroll', alDesplazar, { passive: true }); alDesplazar();
  const movil = matchMedia('(max-width: 1023px)');
  const abrir = (si) => {
    document.body.classList.toggle('menu-abierto', si);
    menu.setAttribute('aria-expanded', si);
    menu.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
    panel.inert = movil.matches && !si;
    $('main').inert = $('footer').inert = si;
  };
  abrir(false);
  menu.addEventListener('click', () => abrir(menu.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-abierto')) { abrir(false); menu.focus(); } });
  movil.addEventListener('change', () => abrir(false));

  const enlaces = $$('#menu a[href^="#"]');
  const vigia = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) enlaces.forEach((a) => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }), { rootMargin: '-45% 0px -50%' });
  enlaces.forEach((a) => { const s = $(a.getAttribute('href')); if (s) vigia.observe(s); });

  /* Celulares de la portada: capturas de invitaciones abiertas. Para cambiarlas, reemplaza la imagen (640 × 1397 px). */
  const HERO = { izquierda: 'img/proyectos/portada-kary.webp?v=2', derecha: 'img/proyectos/portada-babyshower.webp?v=2' };
  $$('[data-hero]').forEach((el) => { el.innerHTML = celular(`<img class="phone-captura" src="${HERO[el.dataset.hero]}" alt="">`); });

  /* Galería */
  const rejilla = $('#rejilla'), estado = $('#galeria-estado');
  rejilla.innerHTML = P.map((p, i) => `<li data-cat="${esc(p.categoria)}"><button type="button" class="pieza" data-i="${i}" aria-haspopup="dialog">
      <span class="pieza-fondo" aria-hidden="true">${celular(invitacion(p, 'portada'))}</span>
      <span class="pieza-pie"><span class="pieza-nombre">${esc(p.nombre)}</span>${CATS[p.categoria] === p.nombre ? '' : `<span class="pieza-tipo">${esc(CATS[p.categoria] || p.categoria)}</span>`}</span>
      <span class="pieza-desc">${esc(p.descripcion || '')}</span>
      <span class="pieza-nota">${p.url ? 'Ver invitación interactiva' : p.muestra ? 'Diseño de muestra' : 'Ver portada'}</span></button></li>`).join('');
  const usadas = Object.keys(CATS).filter((c) => P.some((p) => p.categoria === c));
  $('.filtros').innerHTML = ['todas', ...usadas].map((c) => `<button type="button" data-filtro="${c}" aria-pressed="${c === 'todas'}">${c === 'todas' ? 'Todas' : PLURAL[c] || CATS[c]}</button>`).join('');
  const filtros = $$('[data-filtro]');
  const filtrar = (cat) => {
    filtros.forEach((b) => b.setAttribute('aria-pressed', b.dataset.filtro === cat));
    let n = 0; rejilla.scrollLeft = 0;
    $$('li', rejilla).forEach((li) => { const si = cat === 'todas' || li.dataset.cat === cat; li.hidden = !si; if (si) { li.style.setProperty('--n', n++); li.classList.remove('entra'); void li.offsetWidth; li.classList.add('entra'); } });
    estado.textContent = `${n} ${n === 1 ? 'diseño' : 'diseños'}`;
  };
  filtros.forEach((b) => b.addEventListener('click', () => filtrar(b.dataset.filtro)));

  /* En celular: carrusel de una invitación a la vez; cada diseño tiñe el fondo con su `tono` */
  const chico = matchMedia('(max-width: 680px)'), puntos = $('.puntos'), galeria = $('.galeria');
  puntos.innerHTML = P.map(() => '<i></i>').join('');
  let pendiente = 0;
  const carrusel = () => {
    pendiente = 0; if (!chico.matches) return;
    const c = rejilla.getBoundingClientRect(), medio = c.left + c.width / 2; let mejor = 0, min = Infinity;
    $$('li', rejilla).forEach((li, i) => {
      const r = li.getBoundingClientRect(), d = Math.min(1, Math.abs(r.left + r.width / 2 - medio) / r.width);
      li.style.setProperty('--d', d.toFixed(3)); if (d < min) { min = d; mejor = i; }
    });
    $$('i', puntos).forEach((p, i) => p.classList.toggle('es', i === mejor));
    galeria.classList.toggle('con-tono', !!P[mejor].tono); galeria.style.setProperty('--tono', P[mejor].tono || '');
  };
  const pedir = () => { if (!pendiente) pendiente = requestAnimationFrame(carrusel); };
  rejilla.addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir); chico.addEventListener('change', () => { filtrar('todas'); pedir(); }); carrusel();

  /* Vista previa */
  const visor = $('#visor'), escena = $('#visor-celular'); let actual = 0, reloj;
  const contar = () => $$('[data-cuenta]', escena).forEach((c) => {
    const s = Math.max(0, Math.floor((new Date(c.dataset.cuenta) - Date.now()) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, i) => { $$('b', c)[i].textContent = v; });
  });
  const segura = (u) => { try { const x = new URL(u, location.href); return /^https?:$/.test(x.protocol) || x.origin === location.origin ? x.href : ''; } catch { return ''; } };
  /* La invitación enlazada se dibuja a 390 px (celular real) y se reduce al mockup */
  const escalar = () => {
    const f = $('iframe', escena); if (!f) return;
    if (chico.matches) { f.style.cssText = ''; return; } /* en celular llena la pantalla */
    const w = f.parentElement.clientWidth, h = f.parentElement.clientHeight - parseFloat(getComputedStyle(f.parentElement).paddingTop);
    if (!w) return; const k = w / 390;
    f.style.cssText = `width:390px;height:${h / k}px;transform:scale(${k});transform-origin:0 0`;
  };
  new ResizeObserver(escalar).observe(escena);
  const visibles = () => $$('li:not([hidden]) .pieza', rejilla).map((b) => +b.dataset.i);
  const mostrar = (i) => {
    actual = i; const p = P[i], url = p.url ? segura(p.url) : '';
    escena.innerHTML = celular(url ? `<iframe src="${esc(url)}" title="Invitación ${esc(p.nombre)}" allow="autoplay; fullscreen"></iframe>${p.imagen ? `<img class="phone-espera" src="${esc(p.imagen)}" alt="">` : ''}` : p.muestra ? `<div class="phone-scroll" tabindex="0" role="region" aria-label="Diseño ${esc(p.nombre)}, desplázate para verlo completo">${invitacion(p, 'completa')}</div>` : invitacion(p, 'portada'));
    escena.firstElementChild.classList.toggle('en-vivo', !!url);
    $('#visor-tipo').textContent = CATS[p.categoria] === p.nombre ? '' : CATS[p.categoria] || p.categoria;
    $('#visor-nombre').textContent = p.nombre;
    $('#visor-desc').textContent = p.descripcion || '';
    $('#visor-nota').textContent = url ? 'Puedes navegarla aquí mismo o abrirla en pantalla completa.' : !p.muestra ? 'Portada de la invitación.' : 'Diseño de muestra. Desliza dentro del celular para ver la invitación completa.';
    const ab = $('#visor-abrir'); ab.hidden = !url; if (url) ab.href = url; else ab.removeAttribute('href');
    $('#visor-wa').href = wa('diseno', p.nombre);
    /* La portada cubre el celular hasta que la invitación enlazada termina de cargar */
    const marco = $('iframe', escena), espera = $('.phone-espera', escena);
    if (marco && espera) {
      const quitar = () => setTimeout(() => espera.classList.add('lista'), 1600);
      marco.addEventListener('load', quitar, { once: true }); setTimeout(quitar, 10000);
    }
    contar(); escalar(); visor.scrollTop = 0;
  };
  const mover = (d) => { const v = visibles(); mostrar(v[(v.indexOf(actual) + d + v.length) % v.length]); };
  rejilla.addEventListener('click', (e) => { const b = e.target.closest('.pieza'); if (!b) return; mostrar(+b.dataset.i); visor.showModal(); visor.scrollTop = 0; document.body.classList.add('con-visor'); reloj = setInterval(contar, 1000);
    if (chico.matches) { history.scrollRestoration = 'manual'; history.pushState({ visor: true }, ''); } });
  /* El gesto «atrás» del celular cierra la invitación en vez de salir de la página */
  addEventListener('popstate', () => { if (visor.open && !history.state?.visor) visor.close(); });
  visor.addEventListener('close', () => { if (history.state?.visor) history.back(); clearInterval(reloj); escena.innerHTML = ''; document.body.classList.remove('con-visor'); $(`.pieza[data-i="${actual}"]`)?.focus({ preventScroll: true }); });
  visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
  visor.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1); });
  $('#visor-cerrar').addEventListener('click', () => visor.close());
  $('#visor-ant').addEventListener('click', () => mover(-1));
  $('#visor-sig').addEventListener('click', () => mover(1));

  /* Preguntas */
  $$('.faq button').forEach((b) => b.addEventListener('click', () => {
    const si = b.getAttribute('aria-expanded') !== 'true';
    $$('.faq button').forEach((o) => { const v = o === b && si; o.setAttribute('aria-expanded', v); o.closest('.faq-item').classList.toggle('abierta', v); });
  }));

  /* En celular la Completa se desliza sobre la Básica solo cuando esta ya se vio entera */
  const basica = $('.tarjeta');
  new ResizeObserver(() => basica.style.setProperty('--alto', basica.offsetHeight + 'px')).observe(basica);

  /* Iconos que se dibujan al aparecer (celular) */
  $$('.beneficios-lista li').forEach((li) => { li.classList.add('traza'); $$('svg *', li).forEach((n) => n.setAttribute('pathLength', 1)); });

  /* Aparición al desplazar */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8%' });
    $$('[data-aparece]').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('por-ver'); io.observe(el); } else el.classList.add('visto'); });
  }
  else $$('[data-aparece]').forEach((el) => el.classList.add('visto'));
  $('#anio').textContent = new Date().getFullYear();
})();
