import Celular from './Celular.jsx';

/* Portada de un diseño: su captura o, si aún no la tiene, el logotipo y el nombre. */
export default function Portada({ proyecto }) {
  return (
    <Celular>
      {proyecto.imagen ? (
        <img className="phone-captura" src={proyecto.imagen} alt="" loading="lazy" />
      ) : (
        <div className="phone-sustituta">
          <img src="img/logo-vino.webp" alt="" />
          <p>{proyecto.nombre}</p>
        </div>
      )}
    </Celular>
  );
}
