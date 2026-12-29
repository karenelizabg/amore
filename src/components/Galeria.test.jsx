import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { simularPantalla } from '../test/setup.js';
import Galeria from './Galeria.jsx';

const PROYECTOS = [
  { nombre: 'Uno', categoria: 'bodas', url: 'demos/uno/', imagen: 'uno.webp' },
  { nombre: 'Dos', categoria: 'baby', url: '', imagen: 'dos.webp' },
];
const tarjetas = () => within(screen.getByRole('list', { name: 'Diseños' })).getAllByRole('button');

describe('Galeria', () => {
  it('filtra por categoría', async () => {
    const usuario = userEvent.setup();
    render(<Galeria proyectos={PROYECTOS} />);
    expect(tarjetas()).toHaveLength(2);
    await usuario.click(screen.getByRole('button', { name: 'Bodas' }));
    expect(tarjetas()).toHaveLength(1);
    expect(screen.getByText('1 diseño')).toBeInTheDocument();
  });

  it('abre la vista previa, cambia de diseño y al cerrar regresa el foco', async () => {
    const usuario = userEvent.setup();
    render(<Galeria proyectos={PROYECTOS} />);
    const primera = tarjetas()[0];
    await usuario.click(primera);
    const visor = screen.getByRole('dialog');
    expect(within(visor).getByRole('heading', { name: 'Uno' })).toBeInTheDocument();
    expect(within(visor).getByTitle('Invitación Uno')).toBeInTheDocument();

    await usuario.click(within(visor).getByRole('button', { name: 'Diseño siguiente' }));
    expect(within(visor).getByRole('heading', { name: 'Dos' })).toBeInTheDocument();
    fireEvent.keyDown(visor, { key: 'ArrowRight' });
    expect(within(visor).getByRole('heading', { name: 'Uno' })).toBeInTheDocument();

    await usuario.click(within(visor).getByRole('button', { name: 'Cerrar vista previa' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(primera).toHaveFocus();
  });

  it('en celular se recorre con los botones del carrusel', async () => {
    simularPantalla((consulta) => consulta.includes('max-width'));
    const usuario = userEvent.setup();
    render(<Galeria proyectos={PROYECTOS} />);
    const siguiente = screen.getByRole('button', { name: 'Invitación siguiente' });
    await usuario.click(siguiente);
    expect(Element.prototype.scrollBy).toHaveBeenCalled();
    expect(siguiente).toBeDisabled();
  });
});
