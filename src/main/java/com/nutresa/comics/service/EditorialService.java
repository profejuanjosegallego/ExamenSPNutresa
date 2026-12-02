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
        return editorialRepository.save(editorial);
    }

    public Optional<Editorial> actualizar(UUID id, Editorial datosActualizados) {
        return editorialRepository.findById(id).map(editorialExistente -> {
            editorialExistente.setNombre(datosActualizados.getNombre());
            editorialExistente.setPaisOrigen(datosActualizados.getPaisOrigen());
            editorialExistente.setAnioFundacion(datosActualizados.getAnioFundacion());
            editorialExistente.setSitioWeb(datosActualizados.getSitioWeb());
            editorialExistente.setActiva(datosActualizados.getActiva());
            return editorialRepository.save(editorialExistente);
        });
    }

    public boolean eliminar(UUID id) {
        if (editorialRepository.existsById(id)) {
            editorialRepository.deleteById(id);
            return true;
        }
        return false;
    }

}
