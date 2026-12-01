package com.nutresa.comics.service;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.model.Editorial;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

// Revertir cambios
@SpringBootTest
@Transactional
class ServiciosTest {

    @Autowired
    private EditorialService editorialService;

    @Autowired
    private ComicService comicService;

    private Editorial nuevaEditorial(String nombre) {
        Editorial editorial = new Editorial();
        editorial.setNombre(nombre);
        return editorialService.crear(editorial);
    }

    private Comic nuevoComic(String titulo, Editorial editorial) {
        Comic comic = new Comic();
        comic.setTitulo(titulo);
        comic.setEditorial(editorial);
        return comic;
    }

    @Test
    void buscarEditorialInexistenteDevuelveVacio() {
        assertTrue(editorialService.buscarPorId(UUID.randomUUID()).isEmpty());
    }

    @Test
    void buscarComicInexistenteDevuelveVacio() {
        assertTrue(comicService.buscarPorId(UUID.randomUUID()).isEmpty());
    }

    @Test
    void crearYListarEditorial() {
        Editorial creada = nuevaEditorial("Marvel");
        assertNotNull(creada.getId());
        assertTrue(editorialService.listar().size() >= 1);
    }

    @Test
    void actualizarEditorialCambiaLosCampos() {
        Editorial creada = nuevaEditorial("Marvel");
        Editorial cambios = new Editorial();
        cambios.setNombre("Marvel Comics");
        cambios.setActiva(true);

        Optional<Editorial> resultado = editorialService.actualizar(creada.getId(), cambios);

        assertEquals("Marvel Comics", resultado.get().getNombre());
        assertTrue(editorialService.actualizar(UUID.randomUUID(), cambios).isEmpty());
    }

    @Test
    void eliminarEditorialDevuelveFalseSiNoExiste() {
        Editorial creada = nuevaEditorial("Marvel");
        assertTrue(editorialService.eliminar(creada.getId()));
        assertFalse(editorialService.eliminar(creada.getId()));
    }

    @Test
    void tieneComicsEsVerdaderoSoloConComics() {
        Editorial editorial = nuevaEditorial("DC Comics");
        assertFalse(editorialService.tieneComics(editorial.getId()));

        comicService.crear(nuevoComic("Batman", editorial));

        assertTrue(editorialService.tieneComics(editorial.getId()));
    }

    @Test
    void crearComicAsignaLaEditorialCompleta() {
        Editorial editorial = nuevaEditorial("DC Comics");
        // Solo id
        Editorial soloId = new Editorial();
        soloId.setId(editorial.getId());

        Optional<Comic> creado = comicService.crear(nuevoComic("Batman", soloId));

        assertEquals("DC Comics", creado.get().getEditorial().getNombre());
    }

    @Test
    void crearComicConEditorialInexistenteDevuelveVacio() {
        Editorial inexistente = new Editorial();
        inexistente.setId(UUID.randomUUID());

        assertTrue(comicService.crear(nuevoComic("Batman", inexistente)).isEmpty());
        assertTrue(comicService.crear(nuevoComic("Batman", null)).isEmpty());
    }

    @Test
    void actualizarComicCambiaCamposYEditorial() {
        Editorial dc = nuevaEditorial("DC Comics");
        Editorial marvel = nuevaEditorial("Marvel");
        Comic creado = comicService.crear(nuevoComic("Batman", dc)).get();

        Comic cambios = nuevoComic("Spider-Man", marvel);
        Comic actualizado = comicService.actualizar(creado.getId(), cambios).get();

        assertEquals("Spider-Man", actualizado.getTitulo());
        assertEquals("Marvel", actualizado.getEditorial().getNombre());
    }

    @Test
    void actualizarComicConEditorialInexistenteDevuelveVacio() {
        Editorial dc = nuevaEditorial("DC Comics");
        Comic creado = comicService.crear(nuevoComic("Batman", dc)).get();
        Editorial inexistente = new Editorial();
        inexistente.setId(UUID.randomUUID());

        assertTrue(comicService.actualizar(creado.getId(), nuevoComic("X", inexistente)).isEmpty());
    }

    @Test
    void eliminarComicDevuelveFalseSiNoExiste() {
        Editorial dc = nuevaEditorial("DC Comics");
        Comic creado = comicService.crear(nuevoComic("Batman", dc)).get();

        assertTrue(comicService.eliminar(creado.getId()));
        assertFalse(comicService.eliminar(creado.getId()));
    }
}
