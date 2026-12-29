import { describe, expect, it } from 'vitest';
import { enlaceWhatsApp, urlSegura } from './enlaces.js';

describe('enlaceWhatsApp', () => {
  it('limpia el número y sustituye el nombre del diseño', () => {
    const url = new URL(enlaceWhatsApp('diseno', 'Dalia', '+52 (662) 000-0000'));
    expect(url.pathname).toBe('/526620000000');
    expect(url.searchParams.get('text')).toContain('«Dalia»');
  });

  it('usa el mensaje general si el tipo no existe', () => {
    expect(enlaceWhatsApp('otro')).toBe(enlaceWhatsApp('general'));
  });
});

describe('urlSegura', () => {
  const base = 'https://ejemplo.com/amore/';

  it('acepta rutas del sitio y enlaces web', () => {
    expect(urlSegura('demos/kary/index.html', base)).toBe('https://ejemplo.com/amore/demos/kary/index.html');
    expect(urlSegura('https://otro.com/x', base)).toBe('https://otro.com/x');
  });

  it('rechaza direcciones peligrosas o vacías', () => {
    expect(urlSegura('javascript:alert(1)', base)).toBe('');
    expect(urlSegura('data:text/html,hola', base)).toBe('');
    expect(urlSegura('', base)).toBe('');
  });
});
