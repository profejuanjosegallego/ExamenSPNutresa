package com.nutresa.comics.controller;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.service.EditorialService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/editoriales")
@CrossOrigin(origins = "http://localhost:5173")
public class EditorialController {

    private final EditorialService editorialService;

    public EditorialController(EditorialService editorialService) {
        this.editorialService = editorialService;
    }

    @GetMapping
    public List<Editorial> listar() {
        return editorialService.listar();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Editorial> buscarPorId(@PathVariable UUID id) {
        return editorialService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Editorial> crear(@RequestBody Editorial editorial) {
        Editorial creada = editorialService.crear(editorial);
        return ResponseEntity.status(HttpStatus.CREATED).body(creada);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Editorial> actualizar(@PathVariable UUID id, @RequestBody Editorial editorial) {
        return editorialService.actualizar(id, editorial)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable UUID id) {
        return switch (editorialService.eliminar(id)) {
            case ELIMINADA -> ResponseEntity.noContent().build();
            case NO_ENCONTRADA -> ResponseEntity.notFound().build();
            case TIENE_COMICS -> ResponseEntity.status(HttpStatus.CONFLICT).build();
        };
    }
}
