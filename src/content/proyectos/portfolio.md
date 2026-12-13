---
titulo: Portfolio personal
resumen: Mi web personal, hecha con Astro, con despliegue automático en GitHub Pages y diseño adaptado a móvil, modo claro y modo oscuro.
fecha: 2026-12-01
tecnologias:
  - Astro
  - HTML
  - CSS
  - TypeScript
  - Git
  - GitHub Actions
repositorio: https://github.com/ivanflorido04-bot/Portfolio
web: https://ivanflorido04-bot.github.io/Portfolio/
destacado: true
captura:
  src: ./capturas/portfolio.webp
  alt: Portada del portfolio en modo oscuro, con el titular y los botones
puntos:
  - Astro genera HTML estático, así que carga rápido y solo usa JavaScript donde hace falta.
  - Los proyectos son archivos Markdown con un esquema validado; el carrusel es una isla de Vue.
  - Tema claro y oscuro con variables CSS y un interruptor de cristal que se puede arrastrar.
  - Se publica solo en GitHub Pages con GitHub Actions en cada git push.
---

## El objetivo

Aprender desarrollo web de verdad construyendo algo real: una web para presentarme a empresas mientras busco prácticas.

## Cómo está hecho

- **Astro** genera la web como HTML estático: carga rápido y no envía JavaScript innecesario al navegador.
- **Componentes y layouts** reutilizables: la cabecera, el pie y la estructura de cada página existen en un solo sitio.
- **Sistema de diseño con variables CSS** (*design tokens*): colores, tipografía y espaciado definidos una vez y usados en toda la web. Gracias a eso, el modo oscuro funciona sin duplicar estilos.
- **Diseño mobile-first**, con tipografía fluida que se adapta a cualquier pantalla.
- **Despliegue continuo**: cada `git push` a la rama `main` lanza un workflow de GitHub Actions que construye la web y la publica en GitHub Pages.
- **Accesibilidad**: HTML semántico, navegación con teclado y respeto a la preferencia de reducir el movimiento.

## Qué he aprendido

- A trabajar con **Git y GitHub**: commits, ramas, sincronizar varios entornos y resolver errores de rutas y repositorios.
- A desarrollar en la nube con **GitHub Codespaces** y en local con Node.js.
- A usar la **IA como herramienta de trabajo**, con Claude Code y ChatGPT, entendiendo y revisando cada cambio.
- A diagnosticar errores leyendo los mensajes: archivos que no existen, rutas relativas y absolutas, el PATH y problemas de CSS como el apilamiento de capas.

