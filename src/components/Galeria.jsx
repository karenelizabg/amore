import { useCallback, useEffect, useRef, useState } from 'react';
import { CATEGORIAS, PROYECTOS } from '../data/proyectos.js';
import { MOVIL, SIN_MOVIMIENTO, useMediaQuery } from '../hooks/useMediaQuery.js';
import Aparece from './Aparece.jsx';
import { Flecha } from './Iconos.jsx';
import Portada from './Portada.jsx';
import Visor from './Visor.jsx';

const centro = (el) => {
  const caja = el.getBoundingClientRect();
  return caja.left + caja.width / 2;
};

/* En celular la galería es un carrusel: cada diseño sabe qué tan lejos está del centro (--d). */
function useCarrusel(lista, activo, total) {
  const [enCentro, setEnCentro] = useState(0);

  useEffect(() => {
    const el = lista.current;
    if (!activo || !el) return undefined;
    let pendiente = 0;
    const medir = () => {
      pendiente = 0;
      const medio = centro(el);
      let mejor = 0;
      let minimo = Infinity;
      [...el.children].forEach((li, i) => {
        const distancia = Math.min(1, Math.abs(centro(li) - medio) / (li.getBoundingClientRect().width || 1));
        li.style.setProperty('--d', distancia.toFixed(3));
        if (distancia < minimo) {
          minimo = distancia;
          mejor = i;
        }
      });
      setEnCentro(mejor);
    };
    const pedir = () => {
      if (!pendiente) pendiente = requestAnimationFrame(medir);
    };
    medir();
    el.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    return () => {
      cancelAnimationFrame(pendiente);
      el.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
    };
  }, [lista, activo, total]);

  const irA = useCallback(
    (i) => {
      const el = lista.current;
      const destino = el?.children[i];
      if (!destino) return;
      const suave = !window.matchMedia(SIN_MOVIMIENTO).matches;
      el.scrollBy({ left: centro(destino) - centro(el), behavior: suave ? 'smooth' : 'auto' });
      setEnCentro(i);
    },
    [lista],
  );

  return [enCentro, irA];
}

export default function Galeria({ proyectos = PROYECTOS }) {
  const [filtro, setFiltro] = useState('todas');
  const [abierto, setAbierto] = useState(null);
  const lista = useRef(null);
  const botones = useRef([]);
  const movil = useMediaQuery(MOVIL);

  /* En celular no hay filtros: siempre se ven todos */
  const categoria = movil ? 'todas' : filtro;
  const visibles = proyectos.filter((p) => categoria === 'todas' || p.categoria === categoria);
  const usadas = Object.keys(CATEGORIAS).filter((c) => proyectos.some((p) => p.categoria === c));
  const [enCentro, irA] = useCarrusel(lista, movil, visibles.length);
  const tono = movil ? visibles[enCentro]?.tono : undefined;

  const cerrar = useCallback(() => {
    botones.current[abierto]?.focus({ preventScroll: true });
    setAbierto(null);
  }, [abierto]);

  return (
    <section
      className={tono ? 'galeria seccion con-tono' : 'galeria seccion'}
      id="invitaciones"
      style={tono ? { '--tono': tono } : undefined}
    >
      <Aparece className="galeria-cab">
        <h2>Inspírate con nuestros diseños</h2>
        <div className="filtros" role="group" aria-label="Filtrar por categoría">
          {['todas', ...usadas].map((c) => (
            <button key={c} type="button" aria-pressed={c === categoria} onClick={() => setFiltro(c)}>
              {c === 'todas' ? 'Todas' : CATEGORIAS[c].filtro || CATEGORIAS[c].nombre}
            </button>
          ))}
        </div>
      </Aparece>
      <p className="oculto" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? 'diseño' : 'diseños'}
      </p>
      <ul className="rejilla" aria-label="Diseños" ref={lista}>
        {visibles.map((p, i) => {
          const tipo = CATEGORIAS[p.categoria]?.nombre || p.categoria;
          return (
            <li key={`${categoria}-${p.nombre}`} className="entra" style={{ '--n': i }}>
              <button
                type="button"
                className="pieza"
                aria-haspopup="dialog"
                ref={(el) => {
                  botones.current[i] = el;
                }}
                onClick={() => setAbierto(i)}
              >
                <span className="pieza-fondo" aria-hidden="true">
                  <Portada proyecto={p} />
                </span>
                <span className="pieza-pie">
                  <span className="pieza-nombre">{p.nombre}</span>
                  {tipo !== p.nombre && <span className="pieza-tipo">{tipo}</span>}
                </span>
                <span className="pieza-nota">{p.url ? 'Ver invitación interactiva' : 'Ver portada'}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="carrusel-mandos">
        <button type="button" aria-label="Invitación anterior" disabled={enCentro === 0} onClick={() => irA(enCentro - 1)}>
          <Flecha />
        </button>
        <div className="puntos" aria-hidden="true">
          {visibles.map((p, i) => (
            <i key={p.nombre} className={i === enCentro ? 'es' : undefined} />
          ))}
        </div>
        <button
          type="button"
          aria-label="Invitación siguiente"
          disabled={enCentro >= visibles.length - 1}
          onClick={() => irA(enCentro + 1)}
        >
          <Flecha />
        </button>
      </div>
      {abierto !== null && (
        <Visor proyectos={visibles} indice={abierto} onCambiar={setAbierto} onCerrar={cerrar} />
      )}
    </section>
  );
}
