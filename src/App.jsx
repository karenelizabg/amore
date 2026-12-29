import Beneficios from './components/Beneficios.jsx';
import Encabezado from './components/Encabezado.jsx';
import Eventos from './components/Eventos.jsx';
import Galeria from './components/Galeria.jsx';
import Hero from './components/Hero.jsx';
import MoverSeccion from './components/MoverSeccion.jsx';
import Pie from './components/Pie.jsx';
import Precios from './components/Precios.jsx';
import Preguntas from './components/Preguntas.jsx';
import Proceso from './components/Proceso.jsx';

export default function App() {
  return (
    <>
      <a className="saltar" href="#contenido">
        Ir al contenido
      </a>
      <Encabezado />
      <main id="contenido">
        <Hero />
        <Eventos />
        <Galeria />
        <Beneficios />
        <Precios />
        <Proceso />
        <Preguntas />
      </main>
      <Pie />
      <MoverSeccion />
    </>
  );
}
