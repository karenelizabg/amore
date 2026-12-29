/* ─────────────────────────────────────────────
   AMORE · Galería de invitaciones

   PARA AGREGAR OTRA CARD
   Copia un bloque completo { … }, pégalo al final y edítalo.
   · url: dirección de la invitación interactiva ('' si solo hay portada)
   · imagen: captura vertical de celular en public/img/proyectos (640 × 1397 px aprox.)
   · tono: color suave que toma el fondo de la galería en celular
   · categoria: una de las claves de CATEGORIAS
   El filtro de cada categoría aparece solo cuando tiene cards.
   ───────────────────────────────────────────── */
export const CATEGORIAS = {
  bodas: { nombre: 'Boda', filtro: 'Bodas' },
  xv: { nombre: 'XV años' },
  bautizos: { nombre: 'Bautizo', filtro: 'Bautizos' },
  baby: { nombre: 'Revelación de género' },
  comunion: { nombre: 'Primera comunión' },
  cumple: { nombre: 'Cumpleaños' },
};

export const PROYECTOS = [
  {
    nombre: 'Nardo',
    categoria: 'bodas',
    url: 'https://karenelizabg.github.io/nardo/',
    imagen: 'img/proyectos/nardo.webp',
    tono: '#D5D6C2',
    descripcion: 'Verde olivo, encaje y un sello de lacre botánico que abre la invitación.',
  },
  {
    nombre: 'Boda mexicana',
    categoria: 'bodas',
    url: 'demos/dalia/index.html',
    imagen: 'img/proyectos/dalia.webp',
    tono: '#EBCBD3',
    descripcion: 'Magenta, naranja y flores vivas para una boda llena de color.',
  },
  {
    nombre: 'Boda azul',
    categoria: 'bodas',
    url: 'demos/kary/index.html',
    imagen: 'img/proyectos/kary.webp',
    tono: '#E3D4C6',
    descripcion: 'Monograma en relieve, sobre de encaje y tonos café para una boda clásica.',
  },
  {
    nombre: 'Revelación de género',
    categoria: 'baby',
    url: 'demos/babyshower/index.html',
    imagen: 'img/proyectos/babyshower.webp',
    tono: '#E9DFC9',
    descripcion: 'Globos aerostáticos, nubes a línea y un sello de osito que guarda la sorpresa.',
  },
  {
    nombre: 'Primera comunión',
    categoria: 'comunion',
    url: 'demos/comunion/index.html',
    imagen: 'img/proyectos/comunion.webp',
    tono: '#DAD3E3',
    descripcion: 'Flores en lavanda y un sobre blanco sellado en dorado.',
  },
];
