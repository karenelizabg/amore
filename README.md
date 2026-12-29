# Amore · Invitaciones digitales personalizadas

Página de Amore: muestra los diseños, paquetes, proceso y preguntas frecuentes, y lleva a cotizar por WhatsApp.
Hecha con **React** y **Vite**.

## Cómo usarla

Necesitas [Node.js](https://nodejs.org) 22.12 o más nuevo.

```bash
npm install
npm run dev      # abre la página en tu computadora
npm run check    # revisión de código, pruebas y compilación
```

## Qué editar

| Quiero cambiar… | Archivo |
| --- | --- |
| WhatsApp, mensajes y **redes sociales** | `src/data/config.js` |
| Diseños de la galería | `src/data/proyectos.js` |
| Paquetes, precios y comparación | `src/data/precios.js` |
| Beneficios | `src/data/beneficios.js` |
| Pasos de «¿Cómo funciona?» | `src/data/pasos.js` |
| Preguntas frecuentes | `src/data/preguntas.js` |
| Textos de portada y eventos | `src/components/Hero.jsx`, `Eventos.jsx` |
| Colores y tipografías | `src/styles/base.css` |

## Estructura

```
src/
  components/   una pieza de la página por archivo
  data/         contenido editable
  hooks/        lógica reutilizable de React
  lib/          enlaces de WhatsApp y validación de direcciones
  styles/       un archivo por sección (movil.css va al final)
public/
  img/          imágenes
  demos/        invitaciones de muestra, ya compiladas
```

## Accesibilidad

- Botones para pasar a la sección anterior o siguiente.
- Flechas para recorrer las invitaciones en celular y dentro de la vista previa (también con las flechas del teclado).
- Enlace «Ir al contenido», foco visible y textos para lectores de pantalla.
- Se respetan las preferencias de «reducir movimiento».

## Pruebas

`npm test` comprueba el encabezado, las redes, los botones de sección, la galería, la vista previa,
las preguntas, los enlaces y que cada diseño tenga su imagen y su demo.

## Publicación

Al unir cambios a `main`, GitHub Actions revisa el código y publica en GitHub Pages.
En el repositorio, **Settings → Pages → Source** debe estar en **GitHub Actions**.
