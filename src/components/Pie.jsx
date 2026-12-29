import { enlaceWhatsApp } from '../lib/enlaces.js';
import Redes from './Redes.jsx';

export default function Pie() {
  return (
    <footer className="pie" id="contacto">
      <img className="pie-flor" src="img/nube-flor.webp" alt="" loading="lazy" width="560" height="1024" />
      <div className="pie-cta">
        <p className="pie-titulo">Cuéntanos tu historia</p>
        <a className="boton boton--marfil" href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
          Cotizar por WhatsApp
        </a>
      </div>
      <div className="pie-base">
        <a className="marca marca--marfil" href="#inicio" aria-label="Amore, volver al inicio">
          <img src="img/logo-marfil.webp" alt="" width="345" height="420" />
          <span>Amore</span>
        </a>
        <Redes etiqueta="Redes sociales (pie de página)" />
        <p>© {new Date().getFullYear()} Amore</p>
      </div>
    </footer>
  );
}
