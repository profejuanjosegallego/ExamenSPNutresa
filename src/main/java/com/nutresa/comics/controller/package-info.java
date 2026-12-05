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
 * TODO: crear aquí tus dos controladores.
 * 
 **/
package com.nutresa.comics.controller;
