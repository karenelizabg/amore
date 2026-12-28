/* Plantillas de los diseños de muestra: portada + contenido desplazable */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (n, c) => `<img class="${c}" src="img/${n}.webp" alt="" draggable="false">`;
  const partes = (s) => String(s).split('&').map((x) => esc(x.trim()));
  const pareja = (s) => { const [a, b] = partes(s); return b ? `<b>${a}</b><i>&amp;</i><b>${b}</b>` : `<b>${a}</b>`; };
  const f = (d, o) => new Intl.DateTimeFormat('es-MX', o).format(new Date(d));
  const larga = (d) => f(d, { day: 'numeric', month: 'long', year: 'numeric' });
  const puntos = (d) => { const x = new Date(d), p = (n) => String(n).padStart(2, '0'); return `${p(x.getDate())} · ${p(x.getMonth() + 1)} · ${x.getFullYear()}`; };
  const hora = (d) => { const x = new Date(d), h = x.getHours(); return `${h % 12 || 12}:${String(x.getMinutes()).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
  const cruz = '<svg class="i-cruz" viewBox="0 0 40 60" fill="none" stroke="currentColor" stroke-width="1"><path d="M17 2h6v15h15v6H23v35h-6V23H2v-6h15z"/><path d="M20 6v48M6 20h28" stroke-width=".5"/></svg>';

  const portadas = {
    alcatraces: (m) => `<p class="i-sobre">${esc(m.sobre)}</p><h3 class="i-nombre">${pareja(m.titulo)}</h3><p class="i-fecha">${puntos(m.fecha)}</p>${img('alcatraz', 'i-flor')}`,
    terciopelo: (m) => `<span class="i-xv">XV</span>${img('lisianthus', 'i-flor')}${img('lisianthus', 'i-flor2')}<div class="i-pie"><p class="i-sobre">${esc(m.sobre)}</p><h3 class="i-nombre">${esc(m.titulo)}</h3><p class="i-fecha">${larga(m.fecha)}</p></div>`,
    encaje: (m) => `<div class="i-corazon">${img('corazon-encaje', '')}<div><p class="i-sobre">${esc(m.sobre)}</p><h3 class="i-nombre">${esc(m.titulo)}</h3></div></div><p class="i-fecha">${larga(m.fecha)}</p>`,
    osito: (m) => `${img('nube', 'i-nube a')}${img('nube', 'i-nube b')}${img('oso', 'i-dibujo')}<div class="i-pie"><p class="i-sobre">${esc(m.sobre)}</p><h3 class="i-nombre">${esc(m.titulo)}</h3><p class="i-fecha">${larga(m.fecha)}</p></div>`,
    olivo: (m) => `${img('encaje', 'i-encaje arriba')}<p class="i-sobre">${esc(m.sobre)}</p><h3 class="i-nombre">${pareja(m.titulo)}</h3>${img('sello-olivo', 'i-sello')}<p class="i-fecha">${larga(m.fecha)}</p>${img('encaje', 'i-encaje abajo')}`,
    saten: (m) => `<div class="i-oval"><p class="i-sobre">${esc(m.sobre)}</p><h3 class="i-nombre">${esc(m.titulo)}</h3><p class="i-fecha">${puntos(m.fecha)}</p></div>`,
    gypsophila: (m) => `${img('nube-flor', 'i-flor')}${img('nube-flor', 'i-flor2')}${cruz}<p class="i-sobre">${esc(m.sobre)}</p><h3 class="i-nombre">${esc(m.titulo)}</h3><p class="i-fecha">${larga(m.fecha)}</p>`,
    viaje: (m) => `${img('globo', 'i-dibujo')}${img('nube', 'i-nube a')}<div class="i-pie"><p class="i-sobre">${esc(m.sobre)}</p><h3 class="i-nombre">${esc(m.titulo)}</h3><p class="i-fecha">${larga(m.fecha)}</p></div>`,
  };

  const textos = {
    bodas: ['Con la alegría de compartir la vida, queremos que nos acompañes en el día más importante de nuestra historia.', 'Ceremonia', 'Recepción', 'Formal'],
    xv: ['Hay momentos que se guardan para siempre. Quiero vivir este contigo.', 'Misa', 'Recepción', 'Formal'],
    bautizos: ['Con el corazón lleno de gratitud, te invitamos a celebrar el inicio de su camino en la fe.', 'Ceremonia', 'Comida', 'Tonos claros'],
    baby: ['Muy pronto seremos uno más. Acompáñanos a celebrar su llegada con una tarde especial.', 'Bienvenida', 'Merienda', 'Casual'],
  };

  const portada = (p) => `<section class="i-portada">${(portadas[p.muestra.plantilla] || portadas.alcatraces)(p.muestra)}</section>`;

  const interior = (p) => {
    const m = p.muestra, t = textos[p.categoria], x = new Date(m.fecha), dos = new Date(x.getTime() + 2 * 36e5);
    return `<section class="i-sec"><p class="i-frase">${t[0]}</p></section>
    <section class="i-sec"><p class="i-sobre">Faltan</p><div class="i-cuenta" data-cuenta="${m.fecha}">${['días', 'horas', 'min', 'seg'].map((u) => `<span><b>–</b>${u}</span>`).join('')}</div></section>
    <section class="i-sec i-itin"><div><p class="i-sobre">${t[1]}</p><p class="i-hora">${hora(x)}</p><p>Aquí va el lugar de tu evento</p></div><div><p class="i-sobre">${t[2]}</p><p class="i-hora">${hora(dos)}</p><p>Con ubicación en Google Maps</p></div></section>
    <section class="i-sec"><p class="i-sobre">Código de vestimenta</p><p class="i-hora">${t[3]}</p></section>
    <section class="i-sec"><p class="i-frase">¿Nos acompañas?</p><span class="i-boton">Confirmar asistencia</span></section>`;
  };

  const sustituta = (p) => `<div class="inv i-vacia"><section class="i-portada"><img src="img/logo-vino.webp" alt="" class="i-logo"><h3 class="i-nombre">${esc(p.nombre)}</h3></section></div>`;

  /* modo: 'portada' (cards y hero) | 'completa' (vista previa) */
  window.amoreInvitacion = (p, modo) => {
    if (modo === 'portada' && p.imagen) return `<img class="phone-captura" src="${esc(p.imagen)}" alt="" loading="lazy">`;
    if (!p.muestra) return p.imagen ? `<img class="phone-captura" src="${esc(p.imagen)}" alt="">` : sustituta(p);
    return `<div class="inv inv--${esc(p.muestra.plantilla)}">${portada(p)}${modo === 'completa' ? interior(p) : ''}</div>`;
  };
  window.amoreCelular = (contenido) => `<div class="phone"><div class="phone-cuerpo"><div class="phone-pantalla">${contenido}</div><span class="phone-isla"></span></div></div>`;
  window.amoreEsc = esc;
})();
