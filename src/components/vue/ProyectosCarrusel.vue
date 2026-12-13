<script setup lang="ts">
// Carrusel de proyectos: UNA tarjeta por proyecto (su captura).
// Al hacer clic, la tarjeta CRECE desde donde está hasta el centro de la
// pantalla y explica el proyecto en breve. Así la página no se alarga.
//
// Cómo se anima la expansión (técnica "FLIP"):
//   First:  medimos dónde está la tarjeta en pantalla (aunque esté girada en 3D).
//   Last:   abrimos el diálogo y medimos dónde acaba la caja grande.
//   Invert: colocamos la caja grande encima de la tarjeta (mismo tamaño y sitio).
//   Play:   animamos hasta su tamaño final. Al cerrar, lo mismo al revés.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import CircularCarousel, { type CircularCarouselItem } from "./CircularCarousel.vue";

export interface Proyecto {
	id: string;
	titulo: string;
	resumen: string;
	puntos: string[];
	tecnologias: string[];
	web?: string;
	repositorio?: string;
	src: string; // URL de la captura ya optimizada
	alt: string;
}

const props = defineProps<{ proyectos: Proyecto[] }>();

// Con pocos proyectos el anillo quedaría vacío: lo completamos con tarjetas
// de "Próximo proyecto" hasta tener MINIMO. Desaparecen al añadir proyectos.
const MINIMO = 6;

// --- Tema: las tarjetas de relleno son imágenes, así que cambian de color con él
const oscuro = ref(false);
let observador: MutationObserver | undefined;

const relleno = (esOscuro: boolean) => {
	const [fondo, linea, texto] = esOscuro ? ["#171717", "#2e2e2e", "#6b6b6b"] : ["#ffffff", "#dcdcd8", "#9a9a96"];
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="${fondo}"/><rect x="28" y="28" width="744" height="444" rx="20" fill="none" stroke="${linea}" stroke-width="2" stroke-dasharray="10 12"/><text x="400" y="262" text-anchor="middle" font-family="system-ui, sans-serif" font-size="34" font-weight="600" fill="${texto}">Próximo proyecto</text></svg>`;
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

type Tarjeta = CircularCarouselItem & { proyecto?: Proyecto };

const tarjetas = computed<Tarjeta[]>(() => {
	const reales: Tarjeta[] = props.proyectos.map((p) => ({ src: p.src, alt: p.alt, title: p.titulo, proyecto: p }));
	const huecos = Math.max(0, MINIMO - reales.length);
	const vacias: Tarjeta[] = Array.from({ length: huecos }, () => ({
		src: relleno(oscuro.value),
		alt: "Próximo proyecto",
		title: "Próximamente",
	}));
	return [...reales, ...vacias]; // primero los proyectos reales

});

// --- Nombre del proyecto que está al frente
const delante = ref(tarjetas.value[0]?.title ?? "");
const cambiar = (indice: number) => {
	delante.value = tarjetas.value[indice]?.title ?? "";
};

// --- Expansión
const raiz = ref<HTMLElement | null>(null);
const dialogo = ref<HTMLDialogElement | null>(null);
const caja = ref<HTMLElement | null>(null);
const imagen = ref<HTMLElement | null>(null);
const abierto = ref<Proyecto | null>(null);
const indiceAbierto = ref(-1);
const textoVisible = ref(false);
const textoSaliendo = ref(false);
let animando = false;

const reducir = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// Ritmo de la animación: lento y sin frenazos, para que resulte relajante.
// La curva arranca suave y se "posa" despacio (la de las hojas de iOS).
const CURVA = "cubic-bezier(0.32, 0.72, 0, 1)";
const ABRIR_MS = 800;
const CERRAR_MS = 600;
const TEXTO_FUERA_MS = 220; // al cerrar, primero se desvanece el texto
// El fondo se oscurece y desenfoca poco, y al mismo ritmo que crece la tarjeta
const FONDO_FUERA = { backgroundColor: "rgb(0 0 0 / 0)", backdropFilter: "blur(0px)" };
const FONDO_DENTRO = { backgroundColor: "rgb(0 0 0 / 0.35)", backdropFilter: "blur(4px)" };
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

// La tarjeta del carrusel es un contenedor 3D de tamaño 0: su silueta real
// es la unión de sus "tiras" (tiles). Sumamos sus rectángulos.
const rectTarjeta = (indice: number): DOMRect | null => {
	const tarjeta = raiz.value?.querySelector(`[data-cc-index="${indice}"]`);
	if (!tarjeta) return null;
	let [x1, y1, x2, y2] = [Infinity, Infinity, -Infinity, -Infinity];
	tarjeta.querySelectorAll(".circular-carousel__tile").forEach((tira) => {
		const r = tira.getBoundingClientRect();
		if (!r.width || !r.height) return;
		x1 = Math.min(x1, r.left);
		y1 = Math.min(y1, r.top);
		x2 = Math.max(x2, r.right);
		y2 = Math.max(y2, r.bottom);
	});
	return x1 === Infinity ? null : new DOMRect(x1, y1, x2 - x1, y2 - y1);
};

// Keyframes de "estar encima de la tarjeta" → "tamaño final"
const fotogramas = (desde: DOMRect, hasta: DOMRect, alturaImagen: number) => {
	const dx = desde.left + desde.width / 2 - (hasta.left + hasta.width / 2);
	const dy = desde.top + desde.height / 2 - (hasta.top + hasta.height / 2);
	return {
		caja: [
			{ width: `${desde.width}px`, height: `${desde.height}px`, translate: `${dx}px ${dy}px`, borderRadius: "14px" },
			{ width: `${hasta.width}px`, height: `${hasta.height}px`, translate: "0px 0px", borderRadius: "20px" },
		],
		imagen: [{ height: `${desde.height}px` }, { height: `${alturaImagen}px` }],
	};
};

const abrir = async (item: CircularCarouselItem, indice: number) => {
	const proyecto = (item as Tarjeta).proyecto;
	if (!proyecto || animando || abierto.value) return; // las de relleno no se abren
	animando = true;
	const desde = rectTarjeta(indice);
	abierto.value = proyecto;
	indiceAbierto.value = indice;
	await nextTick();
	const d = dialogo.value!;
	const c = caja.value!;
	const img = imagen.value!;
	d.showModal(); // top layer: encima de todo, foco dentro y Esc para cerrar
	document.documentElement.classList.add("sin-scroll");

	if (reducir() || !desde) {
		textoVisible.value = true;
		animando = false;
		return;
	}

	const hasta = c.getBoundingClientRect(); // Last: tamaño y sitio finales
	const alturaImagen = img.getBoundingClientRect().height;
	const f = fotogramas(desde, hasta, alturaImagen);
	const opciones = { duration: ABRIR_MS, easing: CURVA };
	c.style.overflow = "hidden";
	d.animate([FONDO_FUERA, FONDO_DENTRO], opciones);
	img.animate(f.imagen, opciones);
	// "Respiración": la captura empieza un poco más grande y se asienta
	img.querySelector("img")?.animate([{ scale: 1.04 }, { scale: 1 }], opciones);
	const animacion = c.animate(f.caja, opciones);
	// El texto empieza a entrar antes de que la caja termine: sin pausas
	setTimeout(() => (textoVisible.value = true), ABRIR_MS * 0.55);
	await animacion.finished;
	c.style.overflow = "";
	animando = false;
};

const cerrar = async () => {
	if (!abierto.value || animando) return;
	animando = true;
	const d = dialogo.value!;
	const c = caja.value!;
	const img = imagen.value!;
	const destino = rectTarjeta(indiceAbierto.value); // la tarjeta ya está al frente

	if (!reducir() && destino) {
		// 1) El texto se desvanece con calma; 2) la tarjeta vuelve a su sitio
		textoSaliendo.value = true;
		await espera(TEXTO_FUERA_MS);
		c.scrollTop = 0;
		c.style.overflow = "hidden";
		const actual = c.getBoundingClientRect();
		const f = fotogramas(destino, actual, img.getBoundingClientRect().height);
		const opciones = { duration: CERRAR_MS, easing: CURVA, fill: "forwards" as const };
		d.animate([FONDO_DENTRO, FONDO_FUERA], opciones);
		img.animate([...f.imagen].reverse(), opciones);
		await c.animate([...f.caja].reverse(), opciones).finished;
	}

	d.close();
	c.getAnimations().forEach((a) => a.cancel());
	img.getAnimations().forEach((a) => a.cancel());
	d.getAnimations().forEach((a) => a.cancel());
	c.style.overflow = "";
	document.documentElement.classList.remove("sin-scroll");
	abierto.value = null;
	textoVisible.value = false;
	textoSaliendo.value = false;
	animando = false;
	// El foco vuelve al carrusel, desde donde se abrió
	raiz.value?.querySelector<HTMLElement>(".circular-carousel")?.focus({ preventScroll: true });
};

// Esc: cancelamos el cierre instantáneo del navegador y cerramos animando
const alCancelar = (evento: Event) => {
	evento.preventDefault();
	cerrar();
};

// Clic fuera de la caja (en el fondo oscuro) = cerrar
const alPulsarFondo = (evento: MouseEvent) => {
	if (evento.target === dialogo.value) cerrar();
};

onMounted(() => {
	const html = document.documentElement;
	const leer = () => (oscuro.value = html.dataset.theme === "dark");
	leer();
	observador = new MutationObserver(leer);
	observador.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
	// El componente trae la etiqueta en inglés: la traducimos sin tocar su código
	raiz.value?.querySelector(".circular-carousel")?.setAttribute("aria-label", "Mis proyectos");
});

onBeforeUnmount(() => observador?.disconnect());
</script>

<template>
	<div ref="raiz" class="carrusel">
		<div class="escenario">
			<CircularCarousel
				:items="tarjetas"
				preset="cylinder"
				intro="rise"
				:card-width="300"
				:aspect-ratio="1.6"
				:gap="28"
				:speed="10"
				:autoplay="abierto ? 'off' : 'drift'"
				:corner-radius="14"
				:depth-fade="0.7"
				:inner-shade="0.5"
				fade-color="var(--color-bg)"
				:on-change="cambiar"
				:on-item-click="abrir"
			/>
		</div>
		<p class="delante" aria-hidden="true">
			<Transition name="nombre" mode="out-in">
				<span :key="delante">{{ delante }}</span>
			</Transition>
		</p>

		<!-- La tarjeta expandida. <dialog> nativo: accesible, con foco y Esc -->
		<dialog
			ref="dialogo"
			class="dialogo"
			:aria-labelledby="abierto ? `proyecto-${abierto.id}` : undefined"
			@cancel="alCancelar"
			@click="alPulsarFondo"
		>
			<article v-if="abierto" ref="caja" class="caja">
				<div ref="imagen" class="caja-imagen">
					<img :src="abierto.src" :alt="abierto.alt" />
				</div>
				<button class="cerrar" type="button" aria-label="Cerrar" @click="cerrar">
					<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
				</button>

				<div class="contenido" :class="{ visible: textoVisible, saliendo: textoSaliendo }">
					<h3 :id="`proyecto-${abierto.id}`" style="--i: 0">{{ abierto.titulo }}</h3>
					<p class="etiqueta" style="--i: 1">Qué es</p>
					<p class="resumen" style="--i: 1">{{ abierto.resumen }}</p>
					<p class="etiqueta" style="--i: 2">Cómo lo hice</p>
					<ul class="puntos">
						<li v-for="(punto, i) in abierto.puntos" :key="punto" :style="{ '--i': i + 3 }">
							<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
							<span>{{ punto }}</span>
						</li>
					</ul>
					<ul class="tecnologias" aria-label="Tecnologías" :style="{ '--i': abierto.puntos.length + 3 }">
						<li v-for="t in abierto.tecnologias" :key="t">{{ t }}</li>
					</ul>
					<div class="enlaces" :style="{ '--i': abierto.puntos.length + 4 }">
						<a v-if="abierto.web" :href="abierto.web" target="_blank" rel="noopener noreferrer">Ver la web ↗</a>
						<a v-if="abierto.repositorio" :href="abierto.repositorio" target="_blank" rel="noopener noreferrer"
							>Código en GitHub ↗</a
						>
					</div>
				</div>
			</article>
		</dialog>
	</div>
</template>

<style scoped>
.escenario {
	position: relative;
	height: clamp(12.5rem, 50vw, 26rem);
}

.delante {
	margin-top: var(--space-2);
	min-height: 1.5em;
	text-align: center;
	font-size: var(--text-lg);
	font-weight: 500;
	letter-spacing: -0.02em;
}

/* El nombre cambia con un pequeño fundido hacia arriba */
.nombre-enter-active,
.nombre-leave-active {
	transition:
		opacity 250ms var(--ease-out),
		translate 250ms var(--ease-out);
}
.nombre-enter-from {
	opacity: 0;
	translate: 0 6px;
}
.nombre-leave-to {
	opacity: 0;
	translate: 0 -6px;
}

.escenario :deep(.circular-carousel__card) {
	cursor: pointer;
}

.escenario :deep(.circular-carousel:focus-visible) {
	box-shadow: none;
	outline: 2px solid var(--color-focus);
	outline-offset: 4px;
	border-radius: var(--radius-xl);
}

/* --- Diálogo: ocupa toda la pantalla y centra la caja --- */
.dialogo {
	width: 100%;
	max-width: none;
	height: 100%;
	max-height: none;
	margin: 0;
	padding: 1rem;
	border: 0;
	background-color: rgb(0 0 0 / 0.5);
	-webkit-backdrop-filter: blur(6px);
	backdrop-filter: blur(6px);
	color: var(--color-text);
}

.dialogo[open] {
	display: grid;
	place-items: center;
}

.dialogo::backdrop {
	background: transparent; /* el fondo lo pinta el propio diálogo (animable) */
}

/* --- La caja expandida --- */
.caja {
	position: relative;
	width: min(44rem, 100%);
	max-height: calc(100dvh - 2rem);
	overflow-y: auto;
	border: 1px solid var(--color-border);
	border-radius: 20px;
	background-color: var(--color-surface);
	box-shadow: 0 30px 80px rgb(0 0 0 / 0.35);
	overscroll-behavior: contain;
}

/* Proporción 2:1: la captura (16:10) se ve casi entera, sin cortar arriba ni abajo */
.caja-imagen {
	aspect-ratio: 2 / 1;
	max-height: 40vh;
	width: 100%;
	overflow: hidden;
}

.caja-imagen img {
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.cerrar {
	position: absolute;
	top: 0.75rem;
	right: 0.75rem;
	display: grid;
	place-items: center;
	width: 2.25rem;
	height: 2.25rem;
	border: 0;
	border-radius: var(--radius-full);
	background-color: rgb(0 0 0 / 0.4);
	-webkit-backdrop-filter: blur(8px);
	backdrop-filter: blur(8px);
	color: #fff;
	cursor: pointer;
	transition: rotate 300ms var(--ease-out);
}

.cerrar:hover {
	rotate: 90deg;
}

.cerrar svg {
	width: 1rem;
	height: 1rem;
	fill: none;
	stroke: currentColor;
	stroke-width: 2;
	stroke-linecap: round;
}

.contenido {
	display: flex;
	flex-direction: column;
	gap: var(--space-3);
	padding: var(--space-6) var(--space-8) var(--space-8);
}

/* Entrada escalonada y tranquila: cada bloque sube solo 6 px y aparece
   80 ms después del anterior, con una curva que se posa despacio */
.contenido > *,
.puntos > li {
	opacity: 0;
	translate: 0 6px;
}

.contenido.visible > *:not(.puntos),
.contenido.visible .puntos > li {
	animation: entrar 650ms cubic-bezier(0.25, 1, 0.5, 1) forwards;
	animation-delay: calc(var(--i, 0) * 80ms);
}

/* Al cerrar, todo el texto se desvanece a la vez, sin prisas */
.contenido.saliendo {
	opacity: 0;
	transition: opacity 220ms ease-out;
}

.contenido.visible > .puntos {
	opacity: 1;
	translate: none;
}

@keyframes entrar {
	to {
		opacity: 1;
		translate: 0 0;
	}
}

/* Etiquetas de bloque ("Qué es", "Cómo lo hice"): pequeñas y discretas */
.etiqueta {
	margin-top: var(--space-2);
	margin-bottom: calc(var(--space-2) * -1);
	font-size: 0.75rem;
	font-weight: 600;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: var(--color-text-muted);
}

h3 {
	padding-right: var(--space-8);
	font-size: var(--text-2xl);
	line-height: 1.1;
}

.resumen {
	color: var(--color-text-muted);
}

.puntos {
	display: flex;
	flex-direction: column;
	gap: var(--space-2);
	margin: var(--space-1) 0;
	padding: 0;
	list-style: none;
}

.puntos li {
	display: flex;
	align-items: flex-start;
	gap: var(--space-3);
}

/* Marca de verificación en un círculo verde */
.puntos svg {
	flex-shrink: 0;
	width: 1.375rem;
	height: 1.375rem;
	padding: 0.25rem;
	border-radius: var(--radius-full);
	background-color: var(--color-accent);
	fill: none;
	stroke: var(--color-on-accent);
	stroke-width: 2;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.tecnologias {
	display: flex;
	flex-wrap: wrap;
	gap: var(--space-2);
	padding: 0;
	list-style: none;
}

.tecnologias li {
	padding: var(--space-1) var(--space-3);
	border-radius: var(--radius-full);
	background-color: var(--color-surface-2);
	font-size: 0.8125rem;
	font-weight: 500;
}

.enlaces {
	display: flex;
	flex-wrap: wrap;
	gap: var(--space-6);
	margin-top: var(--space-1);
	font-weight: 500;
}

.enlaces a {
	color: var(--color-primary);
	text-decoration: none;
}

.enlaces a:hover {
	text-decoration: underline;
}

@media (max-width: 40rem) {
	.contenido {
		padding: var(--space-5, 1.25rem);
	}
}

@media (prefers-reduced-motion: reduce) {
	.nombre-enter-active,
	.nombre-leave-active {
		transition: none;
	}
	.contenido.visible > *:not(.puntos),
	.contenido.visible .puntos > li {
		animation: none;
		opacity: 1;
		translate: none;
	}
	.cerrar,
	.contenido.saliendo {
		transition: none;
	}
}
</style>

<style>
/* Mientras la tarjeta está abierta, la página de detrás no se desplaza */
html.sin-scroll {
	overflow: hidden;
}
</style>
