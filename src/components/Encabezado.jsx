import { useEffect, useState } from 'react';
import { enlaceWhatsApp } from '../lib/enlaces.js';
import Redes from './Redes.jsx';

export default function Encabezado() {
  const [fija, setFija] = useState(false);

  useEffect(() => {
    const alDesplazar = () => setFija(window.scrollY > 20);
    alDesplazar();
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);

  return (
    <header className={fija ? 'nav fija' : 'nav'}>
      <div className="nav-in">
        <a className="marca" href="#inicio" aria-label="Amore, inicio">
          <img src="img/logo-vino.webp" alt="" width="345" height="420" />
        </a>
        <div className="nav-acciones">
          <Redes />
          <a className="boton nav-cotizar" href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
            Cotizar
          </a>
        </div>
      </div>
    </header>
  );
}
