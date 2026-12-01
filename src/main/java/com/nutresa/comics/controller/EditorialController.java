package com.nutresa.comics.controller;

import com.nutresa.comics.model.Editorial;
import com.nutresa.comics.service.EditorialService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Endpoints REST de Editorial bajo /api/editoriales.
 * Solo usa el servicio, nunca el repositorio directamente.
 */
@RestController
@RequestMapping("/api/editoriales")
@CrossOrigin(origins = "http://localhost:5173") // permite las peticiones del front de React (Vite)
public class EditorialController {

    private final EditorialService editorialService;

    public EditorialController(EditorialService editorialService) {
        this.editorialService = editorialService;
    }

    // GET /api/editoriales -> 200
    @GetMapping
    public List<Editorial> listar() {
        return editorialService.listar();
    }

    // GET /api/editoriales/{id} -> 200 o 404
    @GetMapping("/{id}")
    public ResponseEntity<Editorial> buscarPorId(@PathVariable UUID id) {
        return editorialService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/editoriales -> 201
    @PostMapping
    public ResponseEntity<Editorial> crear(@RequestBody Editorial editorial) {
        Editorial creada = editorialService.crear(editorial);
        return ResponseEntity.status(HttpStatus.CREATED).body(creada);
    }

    // PUT /api/editoriales/{id} -> 200 o 404
    @PutMapping("/{id}")
    public ResponseEntity<Editorial> actualizar(@PathVariable UUID id, @RequestBody Editorial editorial) {
        return editorialService.actualizar(id, editorial)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/editoriales/{id} -> 204, 404, o 409 si aún tiene cómics
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable UUID id) {
        try {
            if (editorialService.eliminar(id)) {
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.notFound().build();
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", e.getMessage()));
        }
    }
}
