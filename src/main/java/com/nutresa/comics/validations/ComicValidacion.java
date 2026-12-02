package com.nutresa.comics.validations;

import java.time.LocalDate;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component 
public class ComicValidacion {

public void validarTitulo (String titulo){
if (titulo == null || titulo.isBlank()) {
    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo");
}
}

public void validarNumeroEdicion(Integer numeroEdicion){
 if (numeroEdicion == null || numeroEdicion <= 0) {
    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo, y debe ser un numero de edicion mayor que 0");
 }
}

public void validarFechaPublicacion(LocalDate fechaPublicacion){
    if (fechaPublicacion.isAfter(LocalDate.now())) {
       throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor colocar la fecha de hoy"); 
    }
}

public void validarPrecio (Double precio){
    if (precio == null || precio <= 0) {
    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo, y debe ser un precio mayor que 0");
 }
}

public void validarprimeraEdicionTrue(Boolean primeraEdicion){
 if (primeraEdicion == null) {
     throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo");
 }
}

public void validarPrimeraEdicionFalse(Boolean primeraEdicion){
    if (primeraEdicion == null || primeraEdicion.equals(false)) {
       throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La primera edicion debe ser modificada"); 
    }
}


}
