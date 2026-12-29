import { PASOS } from '../data/pasos.js';
import Aparece from './Aparece.jsx';

export default function Proceso() {
  return (
    <section className="proceso seccion" id="proceso">
      <Aparece as="h2">¿Cómo funciona?</Aparece>
      <ol>
        {PASOS.map(({ titulo, texto }, i) => (
          <Aparece as="li" key={titulo}>
            <span aria-hidden="true">{i + 1}</span>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </Aparece>
        ))}
      </ol>
      <p className="proceso-nota">
        Tu invitación se envía a revisión máximo dos veces: el primer borrador y la vista previa final con tus cambios.
      </p>
    </section>
  );
}
