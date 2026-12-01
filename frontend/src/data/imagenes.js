/**
 * IMÁGENES PROPIAS
 * =================
 * Aquí configuras las imágenes que quieras mostrar en la página.
 * Copia tus archivos dentro de  frontend/public/imagenes/  y escribe la ruta
 * empezando por "/imagenes/...". Si un valor es null, la página muestra el
 * diseño original generado (portada dibujada, foto del actor o fondo animado).
 *
 * Ojo: portadas, arte de cómics y fotogramas de películas tienen derechos de autor.
 * Si subes el repositorio a GitHub, esas imágenes quedan públicas.
 */

/** Fondo de la página: "arriba" se ve al inicio y "abajo" aparece al hacer scroll. */
export const FONDOS = {
  arriba: null, // ej: '/imagenes/fondo-doom.jpg'
  abajo: null, // ej: '/imagenes/fondo-vengadores.jpg'
};

/**
 * Portadas de cómics, por TÍTULO exacto del cómic en el catálogo
 * (no importan mayúsculas ni tildes). Ej: 'batman: year one': '/imagenes/portadas/batman-year-one.jpg'
 */
export const PORTADAS = {
  'batman: year one': null,
  watchmen: null,
  'the dark knight returns': null,
  'fantastic four': null,
  'amazing fantasy': null,
  'the x-men': null,
  'infinity gauntlet': null,
  'dragon ball vol. 1': null,
  spawn: null,
  // Primeras apariciones de los personajes
  'captain america comics': null,
  'journey into mystery': null,
  'tales of suspense': null,
  'young avengers': null,
  'captain america: sam wilson': null,
  'ms. marvel': null,
  'uncanny x-men': null,
  'black panther (vol. 4)': null,
  'the avengers': null,
  'inhumans (vol. 2)': null,
  'captain america': null,
  'iron man': null,
  'the sentry': null,
  'giant-size x-men': null,
};

/**
 * Imagen del personaje en su versión de cómic, por id del personaje.
 * Cuando hay imagen, la foto del actor se muestra en pequeño en la esquina.
 */
export const IMAGENES_PERSONAJES = {
  doom: null, // ej: '/imagenes/personajes/doom.jpg'
  steve: null,
  thor: null,
  peggy: null,
  kate: null,
  falcon: null,
  cyclops: null,
  xavier: null,
  magneto: null,
  mystique: null,
  gambit: null,
  shuri: null,
  mbaku: null,
  thing: null,
  sue: null,
  bucky: null,
  yelena: null,
  'red-guardian': null,
  'us-agent': null,
  ghost: null,
  sentry: null,
  beast: null,
  nightcrawler: null,
};

const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();

const PORTADAS_NORMALIZADAS = Object.fromEntries(
  Object.entries(PORTADAS).map(([titulo, ruta]) => [normalizar(titulo), ruta]),
);

export const portadaDe = (titulo) => PORTADAS_NORMALIZADAS[normalizar(titulo ?? '')] ?? null;
