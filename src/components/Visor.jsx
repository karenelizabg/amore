import { useEffect, useRef, useState } from 'react';
import { CATEGORIAS } from '../data/proyectos.js';
import { MOVIL } from '../hooks/useMediaQuery.js';
import { enlaceWhatsApp, urlSegura } from '../lib/enlaces.js';
import Celular from './Celular.jsx';
import { Flecha } from './Iconos.jsx';

/* La invitación se dibuja a 390 px (un celular real) y se reduce al tamaño del marco. */
function InvitacionEnVivo({ proyecto, url }) {
  const marco = useRef(null);
  const [lista, setLista] = useState(false);
  const [cargada, setCargada] = useState(false);

  useEffect(() => {
    const iframe = marco.current;
    const pantalla = iframe.parentElement;
    const escalar = () => {
      if (window.matchMedia(MOVIL).matches) {
        iframe.style.cssText = '';
        return;
      }
      const ancho = pantalla.clientWidth;
      if (!ancho) return;
      const k = ancho / 390;
      const alto = pantalla.clientHeight - (parseFloat(getComputedStyle(pantalla).paddingTop) || 0);
      iframe.style.cssText = `width:390px;height:${alto / k}px;transform:scale(${k});transform-origin:0 0`;
    };
    const observador = new ResizeObserver(escalar);
    observador.observe(pantalla);
    escalar();
    return () => observador.disconnect();
  }, []);

  /* La portada cubre el celular hasta que la invitación termina de cargar */
  useEffect(() => {
    const espera = setTimeout(() => setLista(true), cargada ? 1600 : 10000);
    return () => clearTimeout(espera);
  }, [cargada]);

  return (
    <>
      <iframe
        ref={marco}
        src={url}
        title={`Invitación ${proyecto.nombre}`}
        allow="autoplay; fullscreen"
        onLoad={() => setCargada(true)}
      />
      {proyecto.imagen && <img className={lista ? 'phone-espera lista' : 'phone-espera'} src={proyecto.imagen} alt="" />}
    </>
  );
}

/* Vista previa de un diseño. En celular, el gesto «atrás» la cierra en vez de salir de la página. */
export default function Visor({ proyectos, indice, onCambiar, onCerrar }) {
  const dialogo = useRef(null);
  const proyecto = proyectos[indice];
  const url = urlSegura(proyecto.url);
  const tipo = CATEGORIAS[proyecto.categoria]?.nombre || proyecto.categoria;
  const mover = (paso) => onCambiar((indice + paso + proyectos.length) % proyectos.length);

  useEffect(() => {
    const el = dialogo.current;
    if (!el.open) el.showModal();
    document.body.classList.add('con-visor');
    return () => document.body.classList.remove('con-visor');
  }, []);

  useEffect(() => {
    if (!window.matchMedia(MOVIL).matches) return undefined;
    if (!window.history.state?.visor) window.history.pushState({ visor: true }, '');
    const alVolver = () => dialogo.current?.close();
    window.addEventListener('popstate', alVolver);
    return () => window.removeEventListener('popstate', alVolver);
  }, []);

  useEffect(() => {
    dialogo.current.scrollTop = 0;
  }, [indice]);

  const alCerrar = () => {
    if (window.history.state?.visor) window.history.back();
    onCerrar();
  };
  const cerrar = () => dialogo.current.close();

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogo}
      className="visor"
      aria-labelledby="visor-nombre"
      onClose={alCerrar}
      onClick={(e) => e.target === dialogo.current && cerrar()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') mover(1);
        if (e.key === 'ArrowLeft') mover(-1);
      }}
    >
      <div className="visor-in">
        <button type="button" className="visor-cerrar" aria-label="Cerrar vista previa" onClick={cerrar}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m3 3 14 14M17 3 3 17" />
          </svg>
        </button>
        <div className="visor-escena">
          <Celular className={url ? 'en-vivo' : ''}>
            {url ? (
              <InvitacionEnVivo key={proyecto.nombre} proyecto={proyecto} url={url} />
            ) : (
              <img className="phone-captura" src={proyecto.imagen || 'img/logo-vino.webp'} alt="" />
            )}
          </Celular>
        </div>
        <div className="visor-texto">
          <p className="visor-tipo">{tipo !== proyecto.nombre && tipo}</p>
          <h2 id="visor-nombre">{proyecto.nombre}</h2>
          <p id="visor-desc">{proyecto.descripcion}</p>
          <p className="visor-nota">
            {url ? 'Puedes navegarla aquí mismo o abrirla en pantalla completa.' : 'Portada de la invitación.'}
          </p>
          <div className="visor-acc">
            {url && (
              <a className="boton" id="visor-abrir" href={url} target="_blank" rel="noopener noreferrer">
                Abrir invitación
              </a>
            )}
            <a
              className="boton boton--linea"
              href={enlaceWhatsApp('diseno', proyecto.nombre)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quiero algo así
            </a>
          </div>
          <div className="visor-mover">
            <button type="button" className="visor-ant" aria-label="Diseño anterior" onClick={() => mover(-1)}>
              <Flecha />
            </button>
            <button type="button" aria-label="Diseño siguiente" onClick={() => mover(1)}>
              <Flecha />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
