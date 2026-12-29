import { COMPARACION, CONDICIONES, PLANES } from '../data/precios.js';
import { enlaceWhatsApp } from '../lib/enlaces.js';
import Aparece from './Aparece.jsx';

function Palomita({ d }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Plan({ plan }) {
  const { nombre, precio, frase, recomendado, encabezadoLista, incluye } = plan;
  return (
    <article className={recomendado ? 'plan plan--premium' : 'plan'}>
      <header>
        {recomendado && <span className="plan-sello">Recomendado</span>}
        <h3>{nombre}</h3>
        <p className="plan-precio">
          ${precio} <small>MXN</small>
        </p>
        <p className="plan-frase">{frase}</p>
      </header>
      <a
        className="boton elegir"
        href={enlaceWhatsApp('paquete', `Invitación Web ${nombre} ($${precio} MXN)`)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Elegir {nombre}
      </a>
      <div className="plan-lista">
        {encabezadoLista && <p className="plan-mas">{encabezadoLista}</p>}
        <ul>
          {incluye.map((beneficio) => (
            <li key={beneficio}>
              <Palomita d="m2.500 8.700 3.500 3.300 7.500-8" />
              {beneficio}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Celda({ valor }) {
  if (typeof valor === 'string') return <td>{valor}</td>;
  return (
    <td>
      <svg className={valor ? 'marca-si' : 'marca-no'} viewBox="0 0 16 16" aria-hidden="true">
        <path d={valor ? 'm3 8.500 3.300 3.300L13 4.700' : 'M4.500 8h7'} />
      </svg>
      <span className="oculto">{valor ? 'Incluido' : 'No incluido'}</span>
    </td>
  );
}

function Comparacion() {
  return (
    <details className="comparar">
      <summary>
        <span>Comparar todos los beneficios</span>
        <span>Ocultar la comparación</span>
      </summary>
      <div className="comparador">
        <div className="tabla">
          <i className="c-panel" />
          <i className="c-premium" />
          <table>
            <thead>
              <tr>
                <td />
                {PLANES.map((plan) => (
                  <th key={plan.id} scope="col">
                    {plan.recomendado && <span className="recomendado">Recomendado</span>}
                    <span className="paquete">{plan.nombre}</span>
                    <span className="precio">
                      ${plan.precio} <small>MXN</small>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARACION.map((fila) => (
                <tr key={fila.beneficio}>
                  <th scope="row">{fila.beneficio}</th>
                  <Celda valor={fila.basica} />
                  <Celda valor={fila.premium} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );
}

export default function Precios() {
  return (
    <section className="precios seccion" id="precios">
      <Aparece className="precios-cab">
        <h2>Encuentra tu invitación ideal</h2>
        <p>Dos formas de celebrar una historia única.</p>
      </Aparece>
      <Aparece className="planes">
        {PLANES.map((plan) => (
          <Plan key={plan.id} plan={plan} />
        ))}
      </Aparece>
      <Comparacion />
      <Aparece className="ajuste">
        <p className="ajuste-titulo">Cada cotización se ajusta a tu proyecto</p>
        <p>
          Algunas invitaciones llevan más detalles, funciones personalizadas o un diseño más exclusivo, y el precio se
          adapta a lo que necesitas. Si buscas algo más sencillo, pregunta por nuestras plantillas ya existentes: tienen
          un costo menor.
        </p>
      </Aparece>
      <p className="entrega">Tiempo de entrega estimado: 4 a 5 días</p>
      <dl className="condiciones">
        {CONDICIONES.map(({ titulo, texto }) => (
          <div key={titulo}>
            <dt>{titulo}</dt>
            <dd>{texto}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
