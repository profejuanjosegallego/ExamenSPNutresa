package com.nutresa.comics;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.ComicRepository;
import com.nutresa.comics.repository.EditorialRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import tools.jackson.databind.ObjectMapper;

import java.util.UUID;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ComicsApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private ComicRepository comicRepository;

    @Autowired
    private EditorialRepository editorialRepository;

    @BeforeEach
    void limpiarBaseDeDatos() {
        comicRepository.deleteAll();
        editorialRepository.deleteAll();
    }

    @Test
    void contextLoads() {
    }

    @Test
    void creaListaActualizaYEliminaEditorial() throws Exception {
        String respuesta = mockMvc.perform(post("/api/editoriales")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "nombre": "DC Comics",
                                  "paisOrigen": "Estados Unidos",
                                  "anioFundacion": 1934,
                                  "sitioWeb": "https://www.dc.com",
                                  "activa": true
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andReturn()
                .getResponse()
                .getContentAsString();

        Editorial editorial = objectMapper.readValue(respuesta, Editorial.class);

        mockMvc.perform(get("/api/editoriales"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].nombre").value("DC Comics"));

        mockMvc.perform(put("/api/editoriales/{id}", editorial.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "nombre": "Marvel Comics",
                                  "paisOrigen": "Estados Unidos",
                                  "anioFundacion": 1939,
                                  "sitioWeb": "https://www.marvel.com",
                                  "activa": true
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("Marvel Comics"));

        mockMvc.perform(delete("/api/editoriales/{id}", editorial.getId()))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/editoriales/{id}", editorial.getId()))
                .andExpect(status().isNotFound());
    }

    @Test
    void creaComicAsociadoYEjerce404Y400() throws Exception {
        String editorialRespuesta = mockMvc.perform(post("/api/editoriales")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "nombre": "DC Comics",
                                  "paisOrigen": "Estados Unidos",
                                  "anioFundacion": 1934,
                                  "sitioWeb": "https://www.dc.com",
                                  "activa": true
                                }
                                """))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString();

        Editorial editorial = objectMapper.readValue(editorialRespuesta, Editorial.class);
        UUID comicId = UUID.randomUUID();

        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "titulo": "Batman: Year One",
                                  "numeroEdicion": 404,
                                  "fechaPublicacion": "1987-02-01",
                                  "precio": 12.99,
                                  "esPrimeraEdicion": true,
                                  "editorial": { "id": "%s" }
                                }
                                """.formatted(editorial.getId())))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.editorial.nombre").value("DC Comics"));

        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "titulo": "Sin editorial",
                                  "numeroEdicion": 1,
                                  "fechaPublicacion": "2026-01-01",
                                  "precio": 10.0,
                                  "esPrimeraEdicion": false,
                                  "editorial": { "id": "%s" }
                                }
                                """.formatted(UUID.randomUUID())))
                .andExpect(status().isBadRequest());

        mockMvc.perform(get("/api/comics/{id}", comicId))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/comics"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].titulo").value("Batman: Year One"));
    }
}
