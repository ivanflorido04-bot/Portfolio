// Ruta base del sitio: "/Portfolio" en GitHub Pages (definida en astro.config.mjs).
// Quitamos la barra final, si la hubiera, para unir rutas sin dobles barras.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/**
 * Antepone la ruta base a una ruta interna del sitio.
 * withBase("/favicon.svg") → "/Portfolio/favicon.svg"
 * withBase("/")            → "/Portfolio/"
 */
export function withBase(path: string): string {
	const normalized = path.startsWith("/") ? path : `/${path}`;
	return `${base}${normalized}`;
}
