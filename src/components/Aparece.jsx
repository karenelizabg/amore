import { useLayoutEffect, useRef, useState } from 'react';
import { SIN_MOVIMIENTO } from '../hooks/useMediaQuery.js';

/* Hace aparecer su contenido al llegar a él con el desplazamiento. */
export default function Aparece({ as: Etiqueta = 'div', className = '', ...props }) {
  const ref = useRef(null);
  const [estado, setEstado] = useState('');

  useLayoutEffect(() => {
    const el = ref.current;
    const quieto = window.matchMedia(SIN_MOVIMIENTO).matches;
    if (quieto || el.getBoundingClientRect().top <= window.innerHeight) {
      setEstado('visto');
      return undefined;
    }
    setEstado('por-ver');
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        setEstado('por-ver visto');
        observador.disconnect();
      },
      { rootMargin: '0px 0px -8%' },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return <Etiqueta ref={ref} className={`${className} ${estado}`.trim() || undefined} {...props} />;
}
