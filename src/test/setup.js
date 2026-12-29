import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

/* jsdom no trae estas APIs del navegador */
export function simularPantalla(coincide = () => false) {
  window.matchMedia = vi.fn((media) => ({
    media,
    matches: coincide(media),
    addEventListener() {},
    removeEventListener() {},
  }));
}
simularPantalla();

class Observador {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.IntersectionObserver = Observador;
window.ResizeObserver = Observador;
window.scrollTo = () => {};
Element.prototype.scrollIntoView = vi.fn();
Element.prototype.scrollBy = vi.fn();
HTMLDialogElement.prototype.showModal = function showModal() {
  this.open = true;
};
HTMLDialogElement.prototype.close = function close() {
  this.open = false;
  this.dispatchEvent(new Event('close'));
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  simularPantalla();
});
