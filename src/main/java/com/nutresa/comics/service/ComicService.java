package com.nutresa.comics.service;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.ComicRepository;
import com.nutresa.comics.repository.EditorialRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Lógica de negocio de Comic.
 */
@Service
public class ComicService {

    private final ComicRepository comicRepository;
    private final EditorialRepository editorialRepository;

    // Inyección de dependencias por constructor
    public ComicService(ComicRepository comicRepository, EditorialRepository editorialRepository) {
        this.comicRepository = comicRepository;
        this.editorialRepository = editorialRepository;
    }

    public List<Comic> listar() {
        return comicRepository.findAll();
    }

    public Optional<Comic> buscarPorId(UUID id) {
        return comicRepository.findById(id);
    }

    public Comic crear(Comic comic) {
        comic.setId(null); // el id lo genera la base de datos
        comic.setEditorial(resolverEditorial(comic.getEditorial()));
        return comicRepository.save(comic);
    }

    public Optional<Comic> actualizar(UUID id, Comic datos) {
        return comicRepository.findById(id).map(existente -> {
            existente.setTitulo(datos.getTitulo());
            existente.setNumeroEdicion(datos.getNumeroEdicion());
            existente.setFechaPublicacion(datos.getFechaPublicacion());
            existente.setPrecio(datos.getPrecio());
            existente.setEsPrimeraEdicion(datos.getEsPrimeraEdicion());
            existente.setEditorial(resolverEditorial(datos.getEditorial()));
            return comicRepository.save(existente);
        });
    }

    // false = no existe (404)
    public boolean eliminar(UUID id) {
        if (!comicRepository.existsById(id)) {
            return false;
        }
        comicRepository.deleteById(id);
        return true;
    }

    /**
     * El cliente solo envía { "editorial": { "id": "..." } }.
     * Aquí buscamos la editorial completa en la base de datos para:
     *  1) validar que exista (si no, error 400), y
     *  2) devolver en la respuesta el nombre y demás datos de la editorial.
     */
    private Editorial resolverEditorial(Editorial editorial) {
        if (editorial == null || editorial.getId() == null) {
            throw new IllegalArgumentException("El cómic debe tener una editorial (editorial.id)");
        }
        return editorialRepository.findById(editorial.getId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "No existe la editorial con id " + editorial.getId()));
    }
}
