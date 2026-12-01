package com.nutresa.comics.service;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.EditorialRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class EditorialService {

    private final EditorialRepository editorialRepository;

    public EditorialService(EditorialRepository editorialRepository) {
        this.editorialRepository = editorialRepository;
    }

    public List<Editorial> listar() {
        return editorialRepository.findAll();
    }

    public Optional<Editorial> buscarPorId(UUID id) {
        return editorialRepository.findById(id);
    }

    public Editorial crear(Editorial editorial) {
        editorial.setId(null); // el id lo genera la BD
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

    /** @return true si existía y se eliminó, false si no existe */
    public boolean eliminar(UUID id) {
        if (!editorialRepository.existsById(id)) {
            return false;
        }
        editorialRepository.deleteById(id);
        return true;
    }
}
