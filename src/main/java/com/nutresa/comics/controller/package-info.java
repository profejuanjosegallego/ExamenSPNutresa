/**
 * CAPA CONTROLADOR
 *
 * Aquí van los @RestController que exponen los endpoints REST:
 *  - EditorialController -> /api/editoriales
 *  - ComicController     -> /api/comics
 *
 * El controlador SOLO habla con la capa de servicio, nunca con el repositorio.
 *
 * Recuerda habilitar CORS para que el front en React pueda consumir la API
 * (por ejemplo: @CrossOrigin(origins = "http://localhost:5173")).
 *
 * Hecho: EditorialController y ComicController (CRUD completo, códigos 200/201/204/404,
 *        400 si la editorial del cómic no existe y 409 si se borra una editorial con cómics).
 */
package com.nutresa.comics.controller;
