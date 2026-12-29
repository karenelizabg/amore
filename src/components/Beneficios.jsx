import { BENEFICIOS } from '../data/beneficios.js';
import Aparece from './Aparece.jsx';

export default function Beneficios() {
  return (
    <section className="beneficios seccion" id="beneficios">
      <Aparece className="beneficios-cab">
        <h2>Mucho más que una invitación</h2>
        <p>Todo lo que tus invitados necesitan saber, en una pieza que da gusto abrir.</p>
        <img src="img/alcatraces.webp" alt="" loading="lazy" width="520" height="900" />
      </Aparece>
      <ul className="beneficios-lista">
        {BENEFICIOS.map(({ titulo, texto, icono }) => (
          <Aparece as="li" key={titulo} className="traza">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              {icono.map(({ figura: Figura, ...atributos }, i) => (
                <Figura key={i} {...atributos} pathLength="1" />
              ))}
            </svg>
            <div>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          </Aparece>
        ))}
      </ul>
    </section>
  );
}
