package com.nutresa.comics.service;

import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.repository.IComic;
import com.nutresa.comics.validations.ComicValidacion;

@Service 
public class ComicServicio {

@Autowired 
private IComic repositorio;

@Autowired 
private ComicValidacion validador;

public Comic guardar (Comic datos){
this.validador.validarTitulo(datos.getTitulo());
this.validador.validarNumeroEdicion(datos.getNumeroEdicion());
this.validador.validarFechaPublicacion(datos.getFechaPublicacion());
this.validador.validarPrecio(datos.getPrecio());
this.validador.validarprimeraEdicionTrue(datos.getEsPrimeraEdicion());
return this.repositorio.save(datos);
}

public Comic buscarPorId(UUID id){
Optional<Comic> idEncontrado = this.repositorio.findById(id);
if (!idEncontrado.isPresent()) {
    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Id no encontrado");
} else {
    return idEncontrado.get();
}
}


public Comic modificar (UUID id, Comic datos){
Optional<Comic> comicBuscado = this.repositorio.findById(id);
if (!comicBuscado.isPresent()) {
 throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Id no encontrado");
} else {
    Comic comicEncontrado = comicBuscado.get();
    
    this.validador.validarPrecio(datos.getPrecio());
    comicEncontrado.setPrecio(datos.getPrecio());
    return this.repositorio.save(comicEncontrado);
}
}


public Boolean eliminar (UUID  id){
    Optional<Comic> comicBuscado = this.repositorio.findById(id);
    if (!comicBuscado.isPresent()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Id no encontrado");  
    } else {
        this.repositorio.deleteById(id);
        return true;
    }
}


}