// Datos del perfil: formación, habilidades e idiomas.
// Separados de la presentación: para añadir una habilidad, se añade una línea
// aquí y la web se actualiza sola, sin tocar el HTML.

export const formacion = [
	{ periodo: "2025 – actualidad", titulo: "CFGM Sistemas Microinformáticos y Redes", centro: "Centro Monlau" },
	{ periodo: "2021 – 2025", titulo: "ESO", centro: "San Gabriel, Ripollet" },
];

export const habilidades = [
	{
		id: "sistemas",
		categoria: "Sistemas y redes",
		descripcion: "Instalo, configuro y mantengo equipos, servidores y redes.",
		items: [
			{ nombre: "Instalación de Windows y Linux", detalle: "Instalación y configuración de sistemas operativos Windows y distribuciones Linux desde cero." },
			{ nombre: "Windows Server y Linux Server", detalle: "Administración básica de servidores: usuarios, permisos y servicios de red." },
			{ nombre: "Redes locales", detalle: "Configuración de redes LAN: direccionamiento IP, cableado y conectividad entre equipos." },
			{ nombre: "Montaje y mantenimiento de ordenadores", detalle: "Montaje de equipos por componentes, diagnóstico de averías y mantenimiento preventivo." },
		],
	},
	{
		id: "web",
		categoria: "Desarrollo web",
		descripcion: "Construyo webs rápidas, accesibles y adaptadas a móvil.",
		items: [
			{ nombre: "HTML", detalle: "Estructura semántica y accesible de páginas web." },
			{ nombre: "CSS", detalle: "Diseño responsive mobile-first, Flexbox, variables CSS y modo oscuro." },
			{ nombre: "JavaScript", detalle: "Lógica básica y trabajo con datos mediante arrays y objetos." },
			{ nombre: "Astro", detalle: "Con Astro está hecho este portfolio: componentes, layouts y generación estática." },
			{ nombre: "Git y GitHub", detalle: "Control de versiones y despliegue automático con GitHub Actions." },
			{ nombre: "WordPress básico", detalle: "Creación y gestión de sitios web con WordPress." },
		],
	},
	{
		id: "herramientas",
		categoria: "Herramientas",
		descripcion: "Ofimática para documentar y presentar el trabajo.",
		items: [
			{ nombre: "Microsoft Office", detalle: "Word, Excel y PowerPoint para documentación y presentaciones." },
		],
	},
	{
		id: "ia",
		categoria: "Inteligencia artificial",
		descripcion: "Uso la IA como herramienta de trabajo, entendiendo cada resultado.",
		items: [
			{ nombre: "ChatGPT", detalle: "Apoyo para estudiar conceptos y resolver dudas técnicas." },
			{ nombre: "Claude", detalle: "Planificación y explicación paso a paso de proyectos de desarrollo." },
			{ nombre: "Claude Code", detalle: "Agente de programación en la terminal, usado en GitHub Codespaces para este portfolio." },
			{ nombre: "Cursor", detalle: "Editor de código con IA integrada, basado en VS Code." },
			{ nombre: "Prompt engineering", detalle: "Instrucciones claras y con contexto para obtener mejores resultados de la IA." },
		],
	},
	{
		id: "personales",
		categoria: "Habilidades personales",
		descripcion: "Cómo trabajo en equipo y con las personas.",
		items: [
			{ nombre: "Aprendizaje rápido", detalle: "Me adapto con rapidez a nuevas herramientas y entornos." },
			{ nombre: "Organización", detalle: "Planifico mis tareas y mantengo el trabajo ordenado." },
			{ nombre: "Creatividad", detalle: "Busco soluciones diferentes a los problemas." },
			{ nombre: "Buena comunicación", detalle: "Explico ideas con claridad y escucho a los demás." },
			{ nombre: "Trabajo en equipo", detalle: "Colaboro con otros para conseguir objetivos comunes." },
			{ nombre: "Profesionalidad", detalle: "Cumplo plazos y cuido los detalles de mi trabajo." },
			{ nombre: "Respeto", detalle: "Trato a compañeros y clientes con respeto y empatía." },
		],
	},
];

export const idiomas = [
	{ idioma: "Español", nivel: "Nativo" },
	{ idioma: "Catalán", nivel: "Nativo" },
	{ idioma: "Inglés", nivel: "B1+" },
];

// Recorrido: de dónde vengo, dónde estoy y adónde voy (sección "Sobre mí").
// "estado": hecho, ahora o futuro. Cuando avances, cambia el estado aquí y
// la línea de tiempo se actualiza sola.
export const recorrido = [
	{ estado: "hecho", cuando: "2021 – 2025", titulo: "ESO", detalle: "San Gabriel, Ripollet" },
	{ estado: "ahora", cuando: "2025 – actualidad", titulo: "CFGM Sistemas Microinformáticos y Redes", detalle: "Centro Monlau" },
	{ estado: "futuro", cuando: "Lo siguiente", titulo: "Prácticas en empresa", detalle: "Soporte técnico, sistemas, redes o desarrollo web" },
	{ estado: "futuro", cuando: "Después", titulo: "Grado Superior de Ciberseguridad", detalle: "" },
	{ estado: "futuro", cuando: "Más adelante", titulo: "Grado en Informática", detalle: "" },
] as const;
