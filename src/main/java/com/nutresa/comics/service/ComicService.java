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
        if (comic.getEditorial() != null && comic.getEditorial().getId() != null) {
            Editorial editorial = editorialRepository.findById(comic.getEditorial().getId()).orElse(null);
            comic.setEditorial(editorial);
        }
        return comicRepository.save(comic);
    }

    public Optional<Comic> actualizar(UUID id, Comic datosActualizados) {
        return comicRepository.findById(id).map(comicExistente -> {
            comicExistente.setTitulo(datosActualizados.getTitulo());
            comicExistente.setNumeroEdicion(datosActualizados.getNumeroEdicion());
            comicExistente.setFechaPublicacion(datosActualizados.getFechaPublicacion());
            comicExistente.setPrecio(datosActualizados.getPrecio());
            comicExistente.setEsPrimeraEdicion(datosActualizados.getEsPrimeraEdicion());

            if (datosActualizados.getEditorial() != null && datosActualizados.getEditorial().getId() != null) {
                Editorial editorial = editorialRepository.findById(datosActualizados.getEditorial().getId()).orElse(null);
                comicExistente.setEditorial(editorial);
            } else {
                comicExistente.setEditorial(null);
            }

            return comicRepository.save(comicExistente);
        });
    }

    public boolean eliminar(UUID id) {
        if (comicRepository.existsById(id)) {
            comicRepository.deleteById(id);
            return true;
        }
        return false;
    }
}