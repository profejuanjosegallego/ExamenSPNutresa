package com.nutresa.comics.service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.IComicRepository;
import com.nutresa.comics.repository.IEditorialRepository;

@Service
public class EditorialService {

   
    private final IEditorialRepository editorialRepository;
    private final IComicRepository comicRepository;

    public EditorialService(IEditorialRepository editorialRepository, IComicRepository comicRepository) {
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
        return editorialRepository.findById(id).map(existente -> {
            existente.setNombre(datos.getNombre());
            existente.setPaisOrigen(datos.getPaisOrigen());
            existente.setAnioFundacion(datos.getAnioFundacion());
            existente.setSitioWeb(datos.getSitioWeb());
            existente.setActiva(datos.getActiva());
            return editorialRepository.save(existente);
        });
    }

    
    public boolean eliminar(UUID id) {
        if (!editorialRepository.existsById(id)) {
            return false;
        }
    
        if (comicRepository.existsByEditorialId(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "No se puede eliminar la editorial porque tiene cómics asociados");
        }
        editorialRepository.deleteById(id);
        return true;
    }
}
