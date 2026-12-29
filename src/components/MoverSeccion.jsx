import { useEffect, useState } from 'react';
import { SIN_MOVIMIENTO } from '../hooks/useMediaQuery.js';

export const SECCIONES = [
  ['inicio', 'Inicio'],
  ['eventos', 'Tu evento'],
  ['invitaciones', 'Invitaciones'],
  ['beneficios', 'Beneficios'],
  ['precios', 'Precios'],
  ['proceso', 'Cómo funciona'],
  ['preguntas', 'Preguntas frecuentes'],
  ['contacto', 'Contacto'],
];

/* La sección actual es la última que ya pasó del primer tercio de la pantalla. */
function seccionVisible() {
  const limite = window.innerHeight / 3;
  const alFinal = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (alFinal) return SECCIONES.length - 1;
  return SECCIONES.reduce((actual, [id], i) => {
    const el = document.getElementById(id);
    return el && el.getBoundingClientRect().top <= limite ? i : actual;
  }, 0);
}

/* Botones para recorrer la página sin desplazarse con el dedo o la rueda. */
export default function MoverSeccion() {
  const [actual, setActual] = useState(0);
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    const revisar = () => setActual(seccionVisible());
    revisar();
    window.addEventListener('scroll', revisar, { passive: true });
    return () => window.removeEventListener('scroll', revisar);
  }, []);

  const ir = (destino) => {
    const seccion = SECCIONES[destino];
    if (!seccion) return;
    const suave = !window.matchMedia(SIN_MOVIMIENTO).matches;
    document.getElementById(seccion[0])?.scrollIntoView({ behavior: suave ? 'smooth' : 'auto' });
    setActual(destino);
    setAviso(`Sección: ${seccion[1]}`);
  };

  const botones = [
    { nombre: 'Sección anterior', destino: actual - 1, d: 'm5 15 7-7 7 7' },
    { nombre: 'Sección siguiente', destino: actual + 1, d: 'm5 9 7 7 7-7' },
  ];

  return (
    <nav className="mover-seccion" aria-label="Moverse por la página">
      {botones.map(({ nombre, destino, d }) => (
        <button
          key={nombre}
          type="button"
          aria-label={nombre}
          title={nombre}
          aria-disabled={!SECCIONES[destino]}
          onClick={() => ir(destino)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={d} />
          </svg>
        </button>
      ))}
      <span className="oculto" aria-live="polite">
        {aviso}
      </span>
    </nav>
  );
}
