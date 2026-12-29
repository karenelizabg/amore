import { Flecha } from './Iconos.jsx';

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-texto">
        <h1>Invitaciones digitales para momentos inolvidables</h1>
        <p className="hero-sub">
          Tu evento merece una invitación única.
          <br />
          Nosotros la hacemos realidad.
        </p>
        <div className="acciones">
          <a className="boton" href="#invitaciones">
            Ver invitaciones
            <Flecha />
          </a>
        </div>
      </div>
      <img
        className="mesa"
        src="img/portada.webp?v=49"
        srcSet="img/portada-800.webp?v=49 800w, img/portada.webp?v=49 1400w"
        sizes="(max-width:680px) 94vw, (max-width:860px) 32rem, 40rem"
        width="1400"
        height="1541"
        fetchPriority="high"
        alt="Invitación de Kary y Marce, 19 de abril de 2028, sobre una bandeja plateada, con una tira de cuatro fotos de la pareja, un disco de vinilo, orquídeas y rosas, y un corazón de encaje con la fecha"
      />
    </section>
  );
}
