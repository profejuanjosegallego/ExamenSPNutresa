package com.nutresa.comics.controller;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.service.EditorialService;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/editoriales")
@CrossOrigin(origins = "http://localhost:5173")
public class EditorialController {

    private final EditorialService service;

    public EditorialController(EditorialService service) {
        this.service = service;
    }

    @GetMapping
    public List<Editorial> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Editorial> buscarPorId(@PathVariable UUID id) {
        return service.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Editorial> crear(@RequestBody Editorial editorial) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.crear(editorial));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Editorial> actualizar(@PathVariable UUID id, @RequestBody Editorial editorial) {
        return service.actualizar(id, editorial)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable UUID id) {
        try {
            return service.eliminar(id)
                    ? ResponseEntity.noContent().build()
                    : ResponseEntity.notFound().build();
        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
    }
}