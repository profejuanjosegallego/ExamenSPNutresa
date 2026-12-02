package com.nutresa.comics.controllers;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.service.EditorialServicio;

@RestController 
@CrossOrigin ("http://localhost:5173")
public class EditorialControlador {

@Autowired 
private EditorialServicio servicio;

@PostMapping  
public ResponseEntity <Editorial> guardar (@RequestBody Editorial datos){
    return ResponseEntity.status(HttpStatus.CREATED).body(this.servicio.guardar(datos));
}

@GetMapping ({"/{id}"})
public ResponseEntity <Editorial> buscarPorId (@PathVariable UUID id){
    return ResponseEntity.status(HttpStatus.OK).body(this.servicio.buscarPorId(id));
}

@PutMapping ({"/{id}"})
public ResponseEntity <Editorial> modificar (@PathVariable UUID id, @RequestBody Editorial datos){
    return ResponseEntity.status(HttpStatus.OK).body(this.servicio.modificar(id, datos));
}
@DeleteMapping ({"/{id}"})
public ResponseEntity  <Boolean> eliminar (@PathVariable UUID id){
 return ResponseEntity.status(HttpStatus.OK).body(this.servicio.eliminar(id));
}

}
