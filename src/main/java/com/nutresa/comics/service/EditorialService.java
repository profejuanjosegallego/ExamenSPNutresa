package com.nutresa.comics.service;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.EditorialRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class EditorialService {

    private final EditorialRepository repository;

    public EditorialService(EditorialRepository repository) {
        this.repository = repository;
    }

    public List<Editorial> listar() {
        return repository.findAll();
    }

    public Optional<Editorial> buscarPorId(UUID id) {
        return repository.findById(id);
    }

    public Editorial crear(Editorial editorial) {
        editorial.setId(null); // el id lo genera la BD
        return repository.save(editorial);
    }

    public Optional<Editorial> actualizar(UUID id, Editorial datos) {
        return repository.findById(id).map(existente -> {
            existente.setNombre(datos.getNombre());
            existente.setPaisOrigen(datos.getPaisOrigen());
            existente.setAnioFundacion(datos.getAnioFundacion());
            existente.setSitioWeb(datos.getSitioWeb());
            existente.setActiva(datos.getActiva());
            return repository.save(existente);
        });
    }

    public boolean eliminar(UUID id) {
        if (!repository.existsById(id)) {
            return false;
        }
        repository.deleteById(id);
        return true;
    }
}