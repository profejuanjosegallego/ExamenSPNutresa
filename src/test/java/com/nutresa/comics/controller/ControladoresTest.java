package com.nutresa.comics.controller;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.service.ComicService;
import com.nutresa.comics.service.EditorialService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.UUID;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

// Revertir cambios
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class ControladoresTest {

    private static final String MENSAJE_409 = "No se puede eliminar la editorial porque tiene cómics asociados";
    private static final String MENSAJE_400 = "La editorial indicada no existe";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private EditorialService editorialService;

    @Autowired
    private ComicService comicService;

    private Editorial crearEditorial(String nombre) {
        Editorial editorial = new Editorial();
        editorial.setNombre(nombre);
        editorial.setActiva(true);
        return editorialService.crear(editorial);
    }

    private Comic crearComic(String titulo, Editorial editorial) {
        Comic comic = new Comic();
        comic.setTitulo(titulo);
        comic.setFechaPublicacion(LocalDate.of(1987, 2, 1));
        comic.setEditorial(editorial);
        return comicService.crear(comic).get();
    }

    private String jsonComic(String titulo, UUID editorialId) {
        return "{\"titulo\":\"" + titulo + "\",\"numeroEdicion\":404,\"fechaPublicacion\":\"1987-02-01\","
                + "\"precio\":12.99,\"esPrimeraEdicion\":true,\"editorial\":{\"id\":\"" + editorialId + "\"}}";
    }

    private String jsonEditorial(String nombre) {
        return "{\"nombre\":\"" + nombre + "\",\"paisOrigen\":\"Estados Unidos\",\"anioFundacion\":1934,"
                + "\"sitioWeb\":\"https://www.dc.com\",\"activa\":true}";
    }

    // Editoriales

    @Test
    void listarEditorialesDevuelve200SinRecursion() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");
        crearComic("Batman", editorial);

        mockMvc.perform(get("/api/editoriales"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].nombre").value("DC Comics"))
                .andExpect(jsonPath("$[0].comics").doesNotExist());
    }

    @Test
    void buscarEditorialPorIdDevuelve200() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");

        mockMvc.perform(get("/api/editoriales/" + editorial.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("DC Comics"));
    }

    @Test
    void buscarEditorialInexistenteDevuelve404() throws Exception {
        mockMvc.perform(get("/api/editoriales/" + UUID.randomUUID()))
                .andExpect(status().isNotFound());
    }

    @Test
    void crearEditorialDevuelve201ConElObjetoCreado() throws Exception {
        mockMvc.perform(post("/api/editoriales")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonEditorial("DC Comics")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNotEmpty())
                .andExpect(jsonPath("$.nombre").value("DC Comics"));
    }

    @Test
    void actualizarEditorialDevuelve200() throws Exception {
        Editorial editorial = crearEditorial("DC");

        mockMvc.perform(put("/api/editoriales/" + editorial.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonEditorial("DC Comics")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("DC Comics"));
    }

    @Test
    void actualizarEditorialInexistenteDevuelve404() throws Exception {
        mockMvc.perform(put("/api/editoriales/" + UUID.randomUUID())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonEditorial("DC Comics")))
                .andExpect(status().isNotFound());
    }

    @Test
    void eliminarEditorialSinComicsDevuelve204() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");

        mockMvc.perform(delete("/api/editoriales/" + editorial.getId()))
                .andExpect(status().isNoContent());
    }

    @Test
    void eliminarEditorialInexistenteDevuelve404() throws Exception {
        mockMvc.perform(delete("/api/editoriales/" + UUID.randomUUID()))
                .andExpect(status().isNotFound());
    }

    @Test
    void eliminarEditorialConComicsDevuelve409ConMensaje() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");
        crearComic("Batman", editorial);

        mockMvc.perform(delete("/api/editoriales/" + editorial.getId()))
                .andExpect(status().isConflict())
                .andExpect(content().string(MENSAJE_409));
    }

    @Test
    void crearEditorialIgnoraUnIdInventado() throws Exception {
        UUID inventado = UUID.randomUUID();
        String json = "{\"id\":\"" + inventado + "\",\"nombre\":\"DC Comics\"}";

        mockMvc.perform(post("/api/editoriales")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(org.hamcrest.Matchers.not(inventado.toString())));
    }

    @Test
    void crearEditorialConIdExistenteNoSobrescribeLaOriginal() throws Exception {
        Editorial original = crearEditorial("DC Comics");
        String json = "{\"id\":\"" + original.getId() + "\",\"nombre\":\"Otra\"}";

        mockMvc.perform(post("/api/editoriales")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/api/editoriales/" + original.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("DC Comics"));
    }

    // Cómics

    @Test
    void crearComicIgnoraUnIdInventado() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");
        UUID inventado = UUID.randomUUID();
        String json = "{\"id\":\"" + inventado + "\",\"titulo\":\"Batman\",\"editorial\":{\"id\":\"" + editorial.getId() + "\"}}";

        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(org.hamcrest.Matchers.not(inventado.toString())));
    }

    @Test
    void crearComicConIdExistenteNoSobrescribeElOriginal() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");
        Comic original = crearComic("Batman", editorial);
        String json = "{\"id\":\"" + original.getId() + "\",\"titulo\":\"Otro\",\"editorial\":{\"id\":\"" + editorial.getId() + "\"}}";

        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/api/comics/" + original.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titulo").value("Batman"));
    }

    @Test
    void listarComicsDevuelve200ConNombreDeEditorialYFecha() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");
        crearComic("Batman", editorial);

        mockMvc.perform(get("/api/comics"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].titulo").value("Batman"))
                .andExpect(jsonPath("$[0].editorial.nombre").value("DC Comics"))
                .andExpect(jsonPath("$[0].fechaPublicacion").value("1987-02-01"));
    }

    @Test
    void buscarComicPorIdDevuelve200() throws Exception {
        Comic comic = crearComic("Batman", crearEditorial("DC Comics"));

        mockMvc.perform(get("/api/comics/" + comic.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titulo").value("Batman"));
    }

    @Test
    void buscarComicInexistenteDevuelve404() throws Exception {
        mockMvc.perform(get("/api/comics/" + UUID.randomUUID()))
                .andExpect(status().isNotFound());
    }

    @Test
    void crearComicDevuelve201ConEditorialCompleta() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");

        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonComic("Batman: Year One", editorial.getId())))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNotEmpty())
                .andExpect(jsonPath("$.editorial.nombre").value("DC Comics"));
    }

    @Test
    void crearComicConEditorialInexistenteDevuelve400() throws Exception {
        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonComic("Batman", UUID.randomUUID())))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(MENSAJE_400));
    }

    @Test
    void crearComicSinEditorialDevuelve400() throws Exception {
        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"titulo\":\"Batman\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(MENSAJE_400));
    }

    @Test
    void actualizarComicDevuelve200() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");
        Comic comic = crearComic("Batman", editorial);

        mockMvc.perform(put("/api/comics/" + comic.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonComic("Batman: Year One", editorial.getId())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titulo").value("Batman: Year One"))
                .andExpect(jsonPath("$.editorial.nombre").value("DC Comics"));
    }

    @Test
    void actualizarComicInexistenteDevuelve404() throws Exception {
        Editorial editorial = crearEditorial("DC Comics");

        mockMvc.perform(put("/api/comics/" + UUID.randomUUID())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonComic("Batman", editorial.getId())))
                .andExpect(status().isNotFound());
    }

    @Test
    void actualizarComicConEditorialInexistenteDevuelve400() throws Exception {
        Comic comic = crearComic("Batman", crearEditorial("DC Comics"));

        mockMvc.perform(put("/api/comics/" + comic.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(jsonComic("Batman", UUID.randomUUID())))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(MENSAJE_400));
    }

    @Test
    void eliminarComicDevuelve204() throws Exception {
        Comic comic = crearComic("Batman", crearEditorial("DC Comics"));

        mockMvc.perform(delete("/api/comics/" + comic.getId()))
                .andExpect(status().isNoContent());
    }

    @Test
    void eliminarComicInexistenteDevuelve404() throws Exception {
        mockMvc.perform(delete("/api/comics/" + UUID.randomUUID()))
                .andExpect(status().isNotFound());
    }

    @Test
    void corsPermiteElFrontEnReact() throws Exception {
        mockMvc.perform(get("/api/comics").header("Origin", "http://localhost:5173"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5173"));
    }
}
