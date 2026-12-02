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
	schema: z.object({
		titulo: z.string(),
		resumen: z.string().max(160), // corto: se muestra en el listado
		fecha: z.coerce.date(), // "2026-12-01" → objeto Date
		tecnologias: z.array(z.string()).min(1),
		repositorio: z.url().optional(),
		web: z.url().optional(),
		destacado: z.boolean().default(false), // ¿sale en la portada?
	}),
});

export const collections = { proyectos };
