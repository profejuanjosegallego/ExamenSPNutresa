package com.nutresa.comics.validations;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component 
public class EditorialValidacion {

public void validarNombre (String nombre){
 if (nombre == null || nombre.isBlank()) {
     throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo");
 }
}

public void validarPaisOrigen (String paisOrigen){
  if (paisOrigen == null || paisOrigen.isBlank()) {
    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo");
    }
}

public void validarAnioFundacion(Integer anioFundacion){
 if (anioFundacion == null || anioFundacion <= 0 ) {
     throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo, y colocar el respectivo año");
 }
}

public void validarSitioWeb (String sitioWeb){
    if (sitioWeb == null || sitioWeb.isBlank() || !sitioWeb.trim().startsWith("https://") || !sitioWeb.trim().startsWith("http://")) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo, colocando el sitio web correspondiente");
    }
}

public void validarActivaTrue(Boolean activa){
 if (activa == null) {
    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor llenar el campo");
 }
}

public void validarActivaFalse(Boolean activa){
 if (activa == null || activa.equals(false)) {
    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Por favor modificar el campo");
 }
}
}
