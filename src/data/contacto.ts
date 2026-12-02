// Datos de contacto en UN solo sitio: los usan la página de Contacto,
// la portada y el pie. Cambiar un enlace aquí lo cambia en toda la web.
import { withBase } from "../utils/paths";

export const linkedin = "https://www.linkedin.com/in/iv%C3%A1n-florido-mart%C3%ADnez-94b3693a5";
export const github = "https://github.com/ivanflorido04-bot";

// El CV vive en public/: se copia tal cual al publicar la web.
export const cv = withBase("/cv-ivan-florido.pdf");

// El email NO se escribe entero en el HTML: los bots que recopilan
// direcciones para enviar spam leen el código de las páginas. Lo
// guardamos en dos partes y el navegador lo une con JavaScript.
export const email = { usuario: "ivan.florido04", dominio: "gmail.com" };
