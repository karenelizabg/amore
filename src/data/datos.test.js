import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COMPARACION, PLANES } from './precios.js';
import { CATEGORIAS, PROYECTOS } from './proyectos.js';

const enPublic = (ruta) => existsSync(resolve('public', ruta.split('?')[0]));

describe('galería', () => {
  it.each(PROYECTOS)('$nombre tiene categoría, imagen y demo que existen', ({ categoria, imagen, url }) => {
    expect(CATEGORIAS).toHaveProperty(categoria);
    expect(enPublic(imagen)).toBe(true);
    if (url && !url.startsWith('http')) expect(enPublic(url)).toBe(true);
  });
});

describe('precios', () => {
  it('cada fila de la comparación tiene un valor por paquete', () => {
    for (const fila of COMPARACION) for (const plan of PLANES) expect(fila).toHaveProperty(plan.id);
  });
});
