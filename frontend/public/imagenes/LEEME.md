# Imágenes propias

1. Copia aquí tus imágenes (por ejemplo `fondo-doom.jpg`, `portadas/watchmen.jpg`, `personajes/doom.jpg`).
2. Abre `frontend/src/data/imagenes.js` y cambia el `null` correspondiente por la ruta,
   por ejemplo `doom: '/imagenes/personajes/doom.jpg',`.
3. Guarda: la página se actualiza sola.

| Qué | Dónde se configura | Dónde se ve |
|-----|--------------------|-------------|
| Fondo superior (ej. Doctor Doom) | `FONDOS.arriba` | Detrás del título, al inicio de la página |
| Fondo inferior (ej. Vengadores) | `FONDOS.abajo` | Aparece poco a poco al bajar |
| Portada de un cómic | `PORTADAS['título del cómic']` | Tabla de cómics y fichas de personajes |
| Personaje versión cómic | `IMAGENES_PERSONAJES.id` | Tarjeta y ficha (la foto del actor pasa a la esquina) |

Si un valor es `null`, se muestra el diseño original (portada dibujada, foto del actor o fondo animado).
Las portadas, el arte de cómics y los fotogramas tienen derechos de autor: si subes el repo a GitHub, quedan públicos.
