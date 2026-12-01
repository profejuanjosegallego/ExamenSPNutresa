package com.nutresa.comics.service;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.ComicRepository;
import com.nutresa.comics.repository.EditorialRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ComicService {

    private final ComicRepository comicRepository;
    private final EditorialRepository editorialRepository;

    // Constructor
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

    // Validar editorial
    public Optional<Comic> crear(Comic comic) {
        // Ignorar id recibido
        comic.setId(null);
        Optional<Editorial> editorial = buscarEditorial(comic);
        if (editorial.isEmpty()) {
            return Optional.empty();
        }
        // Asignar editorial
        comic.setEditorial(editorial.get());
        return Optional.of(comicRepository.save(comic));
    }

    // Actualizar
    public Optional<Comic> actualizar(UUID id, Comic datos) {
        Optional<Comic> existente = comicRepository.findById(id);
        if (existente.isEmpty()) {
            return Optional.empty();
        }
        Optional<Editorial> editorial = buscarEditorial(datos);
        if (editorial.isEmpty()) {
            return Optional.empty();
        }
        Comic comic = existente.get();
        comic.setTitulo(datos.getTitulo());
        comic.setNumeroEdicion(datos.getNumeroEdicion());
        comic.setFechaPublicacion(datos.getFechaPublicacion());
        comic.setPrecio(datos.getPrecio());
        comic.setEsPrimeraEdicion(datos.getEsPrimeraEdicion());
        comic.setEditorial(editorial.get());
        return Optional.of(comicRepository.save(comic));
    }

    // Eliminar
    public boolean eliminar(UUID id) {
        if (!comicRepository.existsById(id)) {
            return false;
        }
        comicRepository.deleteById(id);
        return true;
    }

    // Buscar editorial
    private Optional<Editorial> buscarEditorial(Comic comic) {
        if (comic.getEditorial() == null || comic.getEditorial().getId() == null) {
            return Optional.empty();
        }
        return editorialRepository.findById(comic.getEditorial().getId());
    }
}
