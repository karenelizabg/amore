import Aparece from './Aparece.jsx';
import Celular from './Celular.jsx';

const TIPOS = ['Bodas', 'XV años', 'Bautizos', 'Baby showers', 'Revelaciones de género', 'Cumpleaños'];

/* Capturas que salen del sobre. Para cambiarlas, reemplaza la imagen (640 × 1397 px). */
const CAPTURAS = {
  xv: 'img/proyectos/portada-babyshower.webp?v=2',
  boda: 'img/proyectos/portada-sobre.webp?v=2',
};

function Sobre() {
  return (
    <Aparece
      className="suite"
      role="img"
      aria-label="Una invitación de boda y una de revelación de género, que salen de un sobre color vino sellado con el logotipo de Amore"
    >
      <div className="sobre-solapa">
        <i />
      </div>
      <img className="suite-flor suite-flor--izq" src="img/bouquet-izq.webp" alt="" width="700" height="880" loading="lazy" />
      <img className="suite-flor suite-flor--der" src="img/flores-sobre.webp" alt="" width="693" height="1100" loading="lazy" />
      {Object.entries(CAPTURAS).map(([id, src]) => (
        <div key={id} className={`suite-cel suite-cel--${id}`}>
          <div>
            <Celular>
              <img className="phone-captura" src={src} alt="" loading="lazy" />
            </Celular>
          </div>
        </div>
      ))}
      <div className="sobre-frente">
        <i className="lado izq" />
        <i className="lado der" />
        <div className="bolsa">
          <i />
        </div>
      </div>
      <img className="suite-sello" src="img/sello-amore.webp" alt="" width="410" height="420" />
    </Aparece>
  );
}

export default function Eventos() {
  return (
    <section className="eventos seccion" id="eventos">
      <Sobre />
      <div className="eventos-texto">
        <Aparece as="h2">
          La <em>primera impresión</em>
          <br /> de tu evento
        </Aparece>
        <p className="eventos-intro">
          Todo empieza con una invitación. Esa que emociona a tus invitados y los hace empezar a contar los días para
          celebrar contigo.
        </p>
        <ul className="eventos-lista">
          {TIPOS.map((tipo) => (
            <li key={tipo}>
              <b>{tipo}</b>
            </li>
          ))}
          <li className="eventos-mas">Y muchas otras celebraciones.</li>
        </ul>
      </div>
    </section>
  );
}
