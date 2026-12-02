package com.nutresa.comics.service;

import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.repository.IEditorial;
import com.nutresa.comics.validations.EditorialValidacion;

@Service 
public class EditorialServicio {

@Autowired 
private IEditorial repositorio;

@Autowired
private EditorialValidacion validador;

public Editorial guardar (Editorial datos){
this.validador.validarNombre(datos.getNombre());
this.validador.validarPaisOrigen(datos.getPaisOrigen());
this.validador.validarAnioFundacion(datos.getAnioFundacion());
this.validador.validarSitioWeb(datos.getSitioWeb());
this.validador.validarActivaTrue(datos.getActiva());
return this.repositorio.save(datos);
}

public Editorial buscarPorId(UUID id){
Optional<Editorial> idBuscado = this.repositorio.findById(id);
if (!idBuscado.isPresent()) {
    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Id no encontrado");
} else {
    return idBuscado.get();
}
}

public boolean validarSitioWeb(String sitioWeb) {
    if (sitioWeb == null || sitioWeb.isBlank()) {
        return false;
    }
    String regex = "^(https?://)[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}(/.*)?$";
    return sitioWeb.matches(regex);
}


public Editorial modificar (UUID id, Editorial datos){
Optional<Editorial> editorialBuscado = this.repositorio.findById(id);
if (!editorialBuscado.isPresent()) {
 throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Id no encontrado");
} else {
    Editorial editorialEncontrado = editorialBuscado.get();
    
   this.validador.validarSitioWeb(datos.getSitioWeb());
   editorialEncontrado.setSitioWeb(datos.getSitioWeb());
   this.validador.validarActivaFalse(datos.getActiva());
   editorialEncontrado.setActiva(datos.getActiva());
   this.validador.validarNombre(datos.getNombre());
   editorialEncontrado.setNombre(datos.getNombre());
    return this.repositorio.save(editorialEncontrado);
}
}



public Boolean eliminar (UUID  id){
    Optional<Editorial> comicBuscado = this.repositorio.findById(id);
    if (!comicBuscado.isPresent()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Id no encontrado");  
    } else {
        this.repositorio.deleteById(id);
        return true;
    }
}

}
