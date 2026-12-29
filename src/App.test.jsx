import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App.jsx';
import { SECCIONES } from './components/MoverSeccion.jsx';
import { PREGUNTAS } from './data/preguntas.js';

describe('encabezado', () => {
  it('no tiene menú y sí las redes sociales y el botón de cotizar', () => {
    render(<App />);
    const encabezado = document.querySelector('header.nav');
    expect(within(encabezado).queryByRole('navigation')).not.toBeInTheDocument();
    expect(within(encabezado).queryByRole('button', { name: /menú/i })).not.toBeInTheDocument();
    const redes = within(encabezado).getByRole('list', { name: 'Redes sociales' });
    expect(within(redes).getAllByRole('listitem')).toHaveLength(4);
    expect(within(redes).getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(within(encabezado).getByRole('link', { name: 'Cotizar' })).toBeInTheDocument();
  });
});

describe('moverse con botones', () => {
  it('avanza y regresa entre secciones', async () => {
    const usuario = userEvent.setup();
    /* Coloca cada sección una pantalla debajo de la anterior */
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function caja() {
      const i = SECCIONES.findIndex(([id]) => id === this.id);
      return { top: i * window.innerHeight, left: 0, width: 0, height: 0 };
    });
    render(<App />);
    const anterior = screen.getByRole('button', { name: 'Sección anterior' });
    expect(anterior).toHaveAttribute('aria-disabled', 'true');
    await usuario.click(screen.getByRole('button', { name: 'Sección siguiente' }));
    expect(screen.getByText('Sección: Tu evento')).toBeInTheDocument();
    expect(Element.prototype.scrollIntoView.mock.contexts.at(-1).id).toBe('eventos');
  });
});

describe('preguntas frecuentes', () => {
  it('abre una respuesta a la vez', async () => {
    const usuario = userEvent.setup();
    render(<App />);
    const [primera, segunda] = PREGUNTAS.map((p) => screen.getByRole('button', { name: p.pregunta }));
    await usuario.click(primera);
    expect(primera).toHaveAttribute('aria-expanded', 'true');
    await usuario.click(segunda);
    expect(primera).toHaveAttribute('aria-expanded', 'false');
    expect(segunda).toHaveAttribute('aria-expanded', 'true');
  });
});
