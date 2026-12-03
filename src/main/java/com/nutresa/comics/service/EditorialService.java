package com.nutresa.comics.service;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.ComicRepository;
import com.nutresa.comics.repository.EditorialRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class EditorialService {

    private final EditorialRepository editorialRepository;
    private final ComicRepository comicRepository;

    public EditorialService(EditorialRepository editorialRepository, ComicRepository comicRepository) {
        this.editorialRepository = editorialRepository;
        this.comicRepository = comicRepository;
    }

    public List<Editorial> listar() {
        return editorialRepository.findAll();
    }

    public Optional<Editorial> buscarPorId(UUID id) {
        return editorialRepository.findById(id);
    }

    public Editorial crear(Editorial editorial) {
        editorial.setId(null);
        return editorialRepository.save(editorial);
    }

    public Optional<Editorial> actualizar(UUID id, Editorial datos) {
        return editorialRepository.findById(id).map(editorial -> {
            editorial.setNombre(datos.getNombre());
            editorial.setPaisOrigen(datos.getPaisOrigen());
            editorial.setAnioFundacion(datos.getAnioFundacion());
            editorial.setSitioWeb(datos.getSitioWeb());
            editorial.setActiva(datos.getActiva());
            return editorialRepository.save(editorial);
        });
    }

    @Transactional
    public ResultadoEliminacion eliminar(UUID id) {
        if (!editorialRepository.existsById(id)) {
            return ResultadoEliminacion.NO_ENCONTRADA;
        }
        if (comicRepository.existsByEditorial_Id(id)) {
            return ResultadoEliminacion.TIENE_COMICS;
        }

        editorialRepository.deleteById(id);
        return ResultadoEliminacion.ELIMINADA;
    }

    public enum ResultadoEliminacion {
        ELIMINADA,
        NO_ENCONTRADA,
        TIENE_COMICS
    }
}
