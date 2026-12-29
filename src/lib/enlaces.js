import { MENSAJES, WHATSAPP } from '../data/config.js';

export function enlaceWhatsApp(tipo = 'general', nombre = '', numero = WHATSAPP) {
  const mensaje = (MENSAJES[tipo] || MENSAJES.general).replace('{nombre}', nombre);
  return `https://wa.me/${String(numero).replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;
}

/* Solo deja pasar direcciones web (o del mismo sitio): nunca javascript: ni data: */
export function urlSegura(url, base = window.location.href) {
  if (!url) return '';
  try {
    const destino = new URL(url, base);
    const mismoSitio = destino.origin !== 'null' && destino.origin === new URL(base).origin;
    return /^https?:$/.test(destino.protocol) || mismoSitio ? destino.href : '';
  } catch {
    return '';
  }
}
