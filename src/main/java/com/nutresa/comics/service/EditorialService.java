package com.nutresa.comics.service;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.ComicRepository;
import com.nutresa.comics.repository.EditorialRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Lógica de negocio de Editorial.
 * El controlador solo habla con esta clase, nunca con el repositorio.
 */
@Service
public class EditorialService {

    private final EditorialRepository editorialRepository;
    private final ComicRepository comicRepository;

    // Inyección de dependencias por constructor
    public EditorialService(EditorialRepository editorialRepository, ComicRepository comicRepository) {
        this.editorialRepository = editorialRepository;
        this.comicRepository = comicRepository;
    }

    public List<Editorial> listar() {
        return editorialRepository.findAll();
    }

    // Optional vacío = no existe (el controlador responde 404)
    public Optional<Editorial> buscarPorId(UUID id) {
        return editorialRepository.findById(id);
    }

    public Editorial crear(Editorial editorial) {
        editorial.setId(null); // el id lo genera la base de datos, nunca el cliente
        return editorialRepository.save(editorial);
    }

    public Optional<Editorial> actualizar(UUID id, Editorial datos) {
        return editorialRepository.findById(id).map(existente -> {
            existente.setNombre(datos.getNombre());
            existente.setPaisOrigen(datos.getPaisOrigen());
            existente.setAnioFundacion(datos.getAnioFundacion());
            existente.setSitioWeb(datos.getSitioWeb());
            existente.setActiva(datos.getActiva());
            return editorialRepository.save(existente);
        });
    }

    /**
     * Elimina la editorial.
     * @return false si no existe (404)
     * @throws IllegalStateException si todavía tiene cómics asociados (409)
     */
    public boolean eliminar(UUID id) {
        if (!editorialRepository.existsById(id)) {
            return false;
        }
        if (comicRepository.existsByEditorialId(id)) {
            throw new IllegalStateException(
                    "No se puede eliminar la editorial porque tiene cómics asociados");
        }
        editorialRepository.deleteById(id);
        return true;
    }
}
