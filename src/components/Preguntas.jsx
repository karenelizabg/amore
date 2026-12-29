import { useState } from 'react';
import { PREGUNTAS } from '../data/preguntas.js';
import Aparece from './Aparece.jsx';

export default function Preguntas() {
  const [abierta, setAbierta] = useState(null);

  return (
    <section className="preguntas seccion" id="preguntas">
      <Aparece as="h2">Preguntas frecuentes</Aparece>
      <div className="faq">
        {PREGUNTAS.map(({ pregunta, respuesta }, i) => {
          const si = abierta === i;
          return (
            <div key={pregunta} className={si ? 'faq-item abierta' : 'faq-item'}>
              <h3>
                <button
                  type="button"
                  id={`p${i}`}
                  aria-expanded={si}
                  aria-controls={`r${i}`}
                  onClick={() => setAbierta(si ? null : i)}
                >
                  {pregunta}
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div className="faq-resp" id={`r${i}`} role="region" aria-labelledby={`p${i}`}>
                <div>
                  <p>{respuesta}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
