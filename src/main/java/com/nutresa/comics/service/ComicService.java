package com.nutresa.comics.service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.IComicRepository;
import com.nutresa.comics.repository.IEditorialRepository;

@Service
public class ComicService {

    
    private final IComicRepository comicRepository;
    private final IEditorialRepository editorialRepository;

    public ComicService(IComicRepository comicRepository, IEditorialRepository editorialRepository) {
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
        comic.setEditorial(obtenerEditorial(comic.getEditorial()));
        return comicRepository.save(comic);
    }

    public Optional<Comic> actualizar(UUID id, Comic datos) {
        return comicRepository.findById(id).map(existente -> {
            existente.setTitulo(datos.getTitulo());
            existente.setNumeroEdicion(datos.getNumeroEdicion());
            existente.setFechaPublicacion(datos.getFechaPublicacion());
            existente.setPrecio(datos.getPrecio());
            existente.setEsPrimeraEdicion(datos.getEsPrimeraEdicion());
            existente.setEditorial(obtenerEditorial(datos.getEditorial()));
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

   
    private Editorial obtenerEditorial(Editorial editorial) {
        if (editorial == null || editorial.getId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El cómic debe tener una editorial");
        }
        return editorialRepository.findById(editorial.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "La editorial con id " + editorial.getId() + " no existe"));
    }
}
