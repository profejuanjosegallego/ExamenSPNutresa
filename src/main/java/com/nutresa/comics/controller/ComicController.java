package com.nutresa.comics.controller;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.service.ComicService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/comics")
@CrossOrigin(origins = "http://localhost:5173")
public class ComicController {

    private final ComicService service;

    public ComicController(ComicService service) {
        this.service = service;
    }

    @GetMapping
    public List<Comic> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Comic> buscarPorId(@PathVariable UUID id) {
        return service.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Comic> crear(@RequestBody Comic comic) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.crear(comic));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Comic> actualizar(@PathVariable UUID id, @RequestBody Comic comic) {
        return service.actualizar(id, comic)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable UUID id) {
        return service.eliminar(id)
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }
}