package com.nutresa.comics;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.UUID;

import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ComicsApplicationTests {

    private static final UUID ID_INEXISTENTE = UUID.fromString("00000000-0000-0000-0000-000000000001");

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void crudEndpointsHandleIdsAndEditorialRelations() throws Exception {
        mockMvc.perform(get("/api/editoriales/{id}", ID_INEXISTENTE))
                .andExpect(status().isNotFound());
        mockMvc.perform(put("/api/editoriales/{id}", ID_INEXISTENTE)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"nombre\":\"Inexistente\"}"))
                .andExpect(status().isNotFound());
        mockMvc.perform(delete("/api/editoriales/{id}", ID_INEXISTENTE))
                .andExpect(status().isNotFound());

        MvcResult editorialCreada = mockMvc.perform(post("/api/editoriales")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"nombre\":\"Editorial de prueba\",\"paisOrigen\":\"Colombia\","
                                + "\"anioFundacion\":2000,\"sitioWeb\":\"https://example.com\",\"activa\":true}"))
                .andExpect(status().isCreated())
                .andReturn();
        JsonNode editorialJson = objectMapper.readTree(editorialCreada.getResponse().getContentAsString());
        String editorialId = editorialJson.get("id").asText();

        mockMvc.perform(get("/api/editoriales"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].id", hasItem(editorialId)));
        mockMvc.perform(get("/api/editoriales/{id}", editorialId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("Editorial de prueba"));
        mockMvc.perform(put("/api/editoriales/{id}", editorialId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"nombre\":\"Editorial actualizada\",\"paisOrigen\":\"Colombia\","
                                + "\"anioFundacion\":2001,\"sitioWeb\":\"https://example.com\",\"activa\":true}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("Editorial actualizada"));

        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"titulo\":\"Comic de prueba\",\"numeroEdicion\":1,"
                                + "\"fechaPublicacion\":\"2025-01-01\",\"precio\":9.99,"
                                + "\"esPrimeraEdicion\":true,\"editorial\":{\"id\":\"" + editorialId + "\"}}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.editorial.id").value(editorialId));

        MvcResult comicCreado = mockMvc.perform(get("/api/comics"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].editorial.nombre").value("Editorial actualizada"))
                .andReturn();
        JsonNode comicsJson = objectMapper.readTree(comicCreado.getResponse().getContentAsString());
        String comicId = comicsJson.get(0).get("id").asText();

        mockMvc.perform(get("/api/comics/{id}", comicId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titulo").value("Comic de prueba"));
        mockMvc.perform(put("/api/comics/{id}", comicId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"titulo\":\"Comic actualizado\",\"numeroEdicion\":2,"
                                + "\"fechaPublicacion\":\"2025-02-01\",\"precio\":12.5,"
                                + "\"esPrimeraEdicion\":false,\"editorial\":{\"id\":\"" + editorialId + "\"}}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titulo").value("Comic actualizado"));

        mockMvc.perform(delete("/api/editoriales/{id}", editorialId))
                .andExpect(status().isConflict());
        mockMvc.perform(delete("/api/comics/{id}", comicId))
                .andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/comics/{id}", comicId))
                .andExpect(status().isNotFound());
        mockMvc.perform(delete("/api/editoriales/{id}", editorialId))
                .andExpect(status().isNoContent());
        mockMvc.perform(get("/api/editoriales/{id}", editorialId))
                .andExpect(status().isNotFound());
    }

    @Test
    void comicRequestsReturnNotFoundForMissingRecordsOrEditorials() throws Exception {
        mockMvc.perform(get("/api/comics/{id}", ID_INEXISTENTE))
                .andExpect(status().isNotFound());
        mockMvc.perform(put("/api/comics/{id}", ID_INEXISTENTE)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"titulo\":\"Inexistente\"}"))
                .andExpect(status().isNotFound());
        mockMvc.perform(delete("/api/comics/{id}", ID_INEXISTENTE))
                .andExpect(status().isNotFound());
        mockMvc.perform(post("/api/comics")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"titulo\":\"Sin editorial\",\"editorial\":{\"id\":\""
                                + ID_INEXISTENTE + "\"}}"))
                .andExpect(status().isNotFound());
    }
}
