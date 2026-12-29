import { useCallback, useSyncExternalStore } from 'react';

export const MOVIL = '(max-width: 680px)';
export const SIN_MOVIMIENTO = '(prefers-reduced-motion: reduce)';

export function useMediaQuery(consulta) {
  const suscribir = useCallback(
    (avisar) => {
      const lista = window.matchMedia(consulta);
      lista.addEventListener('change', avisar);
      return () => lista.removeEventListener('change', avisar);
    },
    [consulta],
  );
  return useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches);
}
