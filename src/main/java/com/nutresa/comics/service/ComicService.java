package com.nutresa.comics.service;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.ComicRepository;
import com.nutresa.comics.repository.EditorialRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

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
        comic.setId(null);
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
            if (datos.getEditorial() != null) {
                existente.setEditorial(resolverEditorial(datos.getEditorial()));
            }
            return comicRepository.save(existente);
        });
    }

    public boolean eliminar(UUID id) {
        if (!comicRepository.existsById(id)) {
            return false;
        }
        comicRepository.deleteById(id);
        return true;
    }

    private Editorial resolverEditorial(Editorial editorialEntrada) {
        if (editorialEntrada == null || editorialEntrada.getId() == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Debe indicar un editorial.id válido"
            );
        }
        return editorialRepository.findById(editorialEntrada.getId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "La editorial indicada no existe"
            ));
    }
}
