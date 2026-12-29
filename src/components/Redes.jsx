import { REDES } from '../data/config.js';
import { enlaceWhatsApp } from '../lib/enlaces.js';

const ICONOS = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8h.01" />
    </>
  ),
  facebook: <path d="M14 21v-8h3l.5-3.5H14V7.4c0-1.2.5-1.9 2-1.9h1.7V2.4A18 18 0 0 0 15.3 2C12.6 2 11 3.7 11 6.7v2.8H8V13h3v8z" />,
  tiktok: <path d="M14 3v11.5a4 4 0 1 1-4-4M14 3c.4 3 2.4 5 5.5 5.3" />,
  whatsapp: (
    <>
      <path d="M3 21l1.6-4.6a9 9 0 1 1 3.2 3.1z" />
      <path d="M9 8.5c-.8 3 3 7 6.3 6.6l.8-1.7-2.2-1.1-.9 1c-1.3-.5-2.3-1.500-2.8-2.800l1-.9-1-2.200z" />
    </>
  ),
};

export default function Redes({ redes = REDES, etiqueta = 'Redes sociales' }) {
  return (
    <ul className="redes" aria-label={etiqueta}>
      {redes.map(({ id, nombre, url }) => {
        const destino = url || (id === 'whatsapp' ? enlaceWhatsApp() : '');
        const icono = (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {ICONOS[id]}
          </svg>
        );
        return (
          <li key={id}>
            {destino ? (
              <a href={destino} target="_blank" rel="noopener noreferrer" aria-label={nombre}>
                {icono}
              </a>
            ) : (
              <span role="img" aria-label={`${nombre} (próximamente)`}>
                {icono}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
