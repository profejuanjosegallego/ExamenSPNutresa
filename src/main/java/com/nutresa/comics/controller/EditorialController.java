package com.nutresa.comics.controller;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.service.EditorialService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/editoriales")
@CrossOrigin(origins = "http://localhost:5173")
public class EditorialController {

    private final EditorialService editorialService;

    // Constructor
    public EditorialController(EditorialService editorialService) {
        this.editorialService = editorialService;
    }

    @GetMapping
    public ResponseEntity<List<Editorial>> listar() {
        return ResponseEntity.ok(editorialService.listar());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Editorial> buscarPorId(@PathVariable UUID id) {
        Optional<Editorial> editorial = editorialService.buscarPorId(id);
        if (editorial.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(editorial.get());
    }

    @PostMapping
    public ResponseEntity<Editorial> crear(@RequestBody Editorial editorial) {
        Editorial creada = editorialService.crear(editorial);
        return ResponseEntity.status(HttpStatus.CREATED).body(creada);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Editorial> actualizar(@PathVariable UUID id, @RequestBody Editorial editorial) {
        Optional<Editorial> actualizada = editorialService.actualizar(id, editorial);
        if (actualizada.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(actualizada.get());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> eliminar(@PathVariable UUID id) {
        if (editorialService.buscarPorId(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        if (editorialService.tieneComics(id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("No se puede eliminar la editorial porque tiene cómics asociados");
        }
        editorialService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
