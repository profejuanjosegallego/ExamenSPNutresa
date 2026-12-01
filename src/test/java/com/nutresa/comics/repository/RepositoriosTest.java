package com.nutresa.comics.repository;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.model.Editorial;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class RepositoriosTest {

    @Autowired
    private EditorialRepository editorialRepository;

    @Autowired
    private ComicRepository comicRepository;

    @Test
    void guardaEditorialYComicAsociadoConIdUuid() {
        Editorial editorial = new Editorial();
        editorial.setNombre("DC Comics");
        Editorial editorialGuardada = editorialRepository.save(editorial);

        Comic comic = new Comic();
        comic.setTitulo("Batman: Year One");
        comic.setEditorial(editorialGuardada);
        Comic comicGuardado = comicRepository.save(comic);

        // Id generado
        assertNotNull(editorialGuardada.getId());
        assertNotNull(comicGuardado.getId());
        // Relación guardada
        Comic leido = comicRepository.findById(comicGuardado.getId()).get();
        assertEquals("DC Comics", leido.getEditorial().getNombre());
        assertTrue(comicRepository.existsByEditorialId(editorialGuardada.getId()));
    }
}
