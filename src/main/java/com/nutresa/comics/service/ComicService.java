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
        asignarEditorialCompleta(comic);
        return comicRepository.save(comic);
    }

    public Optional<Comic> actualizar(UUID id, Comic datosActualizados) {
        return comicRepository.findById(id).map(comicExistente -> {
            comicExistente.setTitulo(datosActualizados.getTitulo());
            comicExistente.setNumeroEdicion(datosActualizados.getNumeroEdicion());
            comicExistente.setFechaPublicacion(datosActualizados.getFechaPublicacion());
            comicExistente.setPrecio(datosActualizados.getPrecio());
            comicExistente.setEsPrimeraEdicion(datosActualizados.getEsPrimeraEdicion());
            comicExistente.setEditorial(datosActualizados.getEditorial());
            asignarEditorialCompleta(comicExistente);
            return comicRepository.save(comicExistente);
        });
    }

    public boolean eliminar(UUID id) {
        if (!comicRepository.existsById(id)) {
            return false;
        }
        comicRepository.deleteById(id);
        return true;
    }

    private void asignarEditorialCompleta(Comic comic) {
        if (comic.getEditorial() != null && comic.getEditorial().getId() != null) {
            Editorial editorial = editorialRepository.findById(comic.getEditorial().getId())
                    .orElseThrow(() -> new RuntimeException("Editorial no encontrada"));
            comic.setEditorial(editorial);
        }
    }
}