package com.nutresa.comics.controller;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.service.ComicService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

/**
 * Endpoints REST de Comic bajo /api/comics.
 * Solo usa el servicio, nunca el repositorio directamente.
 */
@RestController
@RequestMapping("/api/comics")
@CrossOrigin(origins = "http://localhost:5173")
public class ComicController {

    private final ComicService comicService;

    public ComicController(ComicService comicService) {
        this.comicService = comicService;
    }

    // GET /api/comics -> 200
    @GetMapping
    public List<Comic> listar() {
        return comicService.listar();
    }

    // GET /api/comics/{id} -> 200 o 404
    @GetMapping("/{id}")
    public ResponseEntity<Comic> buscarPorId(@PathVariable UUID id) {
        return comicService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/comics -> 201, o 400 si la editorial no viene o no existe
    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Comic comic) {
        try {
            Comic creado = comicService.crear(comic);
            return ResponseEntity.status(HttpStatus.CREATED).body(creado);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // PUT /api/comics/{id} -> 200, 404, o 400 si la editorial no existe
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable UUID id, @RequestBody Comic comic) {
        try {
            Optional<Comic> actualizado = comicService.actualizar(id, comic);
            if (actualizado.isPresent()) {
                return ResponseEntity.ok(actualizado.get());
            }
            return ResponseEntity.notFound().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // DELETE /api/comics/{id} -> 204 o 404
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable UUID id) {
        if (comicService.eliminar(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
