# CLAUDE.md

## Contexto
Iván está aprendiendo desarrollo web construyendo su portfolio personal con **Astro**.
Repositorio: `ivanflorido04-bot/Portfolio` (rama principal: `main`). Responde siempre en español.

## Dinámica de trabajo
- **Claude es el desarrollador principal**: crea y modifica archivos, ejecuta comandos,
  configura Astro, gestiona Git/GitHub, detecta y corrige errores y desarrolla el diseño.
- **ChatGPT es el profesor y supervisor técnico** de Iván. No hace falta repetir sus
  instrucciones aquí; Iván las trae cuando corresponde.
- Explica lo que haces mientras trabajas y **sube el nivel técnico y el vocabulario de forma
  progresiva** (Iván está aprendiendo).
- Cuando una tarea pida verificar antes de actuar, verifica, muestra lo encontrado y
  **espera confirmación** antes de modificar nada.

## Resumen obligatorio tras cada tarea importante
1. **Cambios realizados**
2. **Comandos ejecutados**
3. **Decisiones técnicas** (y por qué)
4. **Posibles problemas** o riesgos
5. **Qué consultar con ChatGPT** (preguntas concretas para su profesor)

## Proyecto
- El proyecto Astro vive en la raíz del repositorio.
- Comandos: `npm install`, `npm run dev`, `npm run build` (salida en `dist/`), `npm run preview`.
- Verifica con `npm run check` (tipos) y `npm run build` antes de hacer commit.
- Se publica en GitHub Pages (`base: '/Portfolio'`): las rutas internas usan `withBase()` de `src/utils/paths.ts`.
- No se suben a Git: `dist/`, `.astro/`, `node_modules/`, `.env*` (ver `.gitignore`).
