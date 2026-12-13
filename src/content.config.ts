// Colecciones de contenido: Astro lee los archivos Markdown de una carpeta,
// VALIDA sus datos con un esquema y nos los da tipados con TypeScript.
// Si a un proyecto le falta un campo obligatorio, el build falla y avisa.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const proyectos = defineCollection({
	// El "loader" dice de dónde salen los datos: cada .md de esta carpeta
	// es un proyecto, y su nombre de archivo será su URL.
	loader: glob({ pattern: "**/*.md", base: "./src/content/proyectos" }),

	// El esquema es el "contrato" del frontmatter de cada proyecto.
	// Es una función porque necesitamos el helper image(): valida que la ruta
	// apunte a una imagen real y deja que Astro la optimice al compilar.
	schema: ({ image }) => z.object({
		titulo: z.string(),
		resumen: z.string().max(160), // corto: se muestra en el listado
		fecha: z.coerce.date(), // "2026-12-01" → objeto Date
		tecnologias: z.array(z.string()).min(1),
		repositorio: z.url().optional(),
		web: z.url().optional(),
		destacado: z.boolean().default(false), // ¿sale en la portada?
		// Captura de la interfaz: es la tarjeta del carrusel. OBLIGATORIA:
		// ningún proyecto se publica sin enseñar cómo es.
		captura: z.object({
			src: image(), // ruta relativa al .md, p. ej. ./capturas/x.webp
			alt: z.string(), // qué se ve en la captura (lectores de pantalla)
		}),
		// Lo que se cuenta al abrir la tarjeta: frases cortas, de 1 a 4.
		puntos: z.array(z.string().max(110)).min(1).max(4),
	}),
});

export const collections = { proyectos };
