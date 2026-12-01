# Portfolio

Mi portafolio personal, hecho con [Astro](https://astro.build).

## Comandos

Todos se ejecutan desde la raíz del proyecto, en la terminal:

| Comando           | Qué hace                                              |
| :---------------- | :---------------------------------------------------- |
| `npm install`     | Instala las dependencias                              |
| `npm run dev`     | Arranca el servidor de desarrollo en `localhost:4321` |
| `npm run build`   | Construye la web para producción en `./dist/`         |
| `npm run preview` | Previsualiza la web construida antes de publicarla    |

## Estructura

```text
/
├── public/          → archivos estáticos que se copian tal cual
├── src/
│   └── pages/       → cada archivo .astro es una página
├── astro.config.mjs → configuración de Astro
└── package.json     → scripts y dependencias
```
