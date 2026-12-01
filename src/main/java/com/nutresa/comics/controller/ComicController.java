package com.nutresa.comics.controller;

import com.nutresa.comics.model.Comic;
import com.nutresa.comics.service.ComicService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/comics")
@CrossOrigin(origins = "http://localhost:5173")
public class ComicController {

    private static final String EDITORIAL_NO_EXISTE = "La editorial indicada no existe";

    private final ComicService comicService;

    // Constructor
    public ComicController(ComicService comicService) {
        this.comicService = comicService;
    }

    @GetMapping
    public ResponseEntity<List<Comic>> listar() {
        return ResponseEntity.ok(comicService.listar());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Comic> buscarPorId(@PathVariable UUID id) {
        Optional<Comic> comic = comicService.buscarPorId(id);
        if (comic.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(comic.get());
    }

    @PostMapping
    public ResponseEntity<Object> crear(@RequestBody Comic comic) {
        Optional<Comic> creado = comicService.crear(comic);
        if (creado.isEmpty()) {
            return ResponseEntity.badRequest().body(EDITORIAL_NO_EXISTE);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(creado.get());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Object> actualizar(@PathVariable UUID id, @RequestBody Comic comic) {
        // 404 / 400
        if (comicService.buscarPorId(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        Optional<Comic> actualizado = comicService.actualizar(id, comic);
        if (actualizado.isEmpty()) {
            return ResponseEntity.badRequest().body(EDITORIAL_NO_EXISTE);
        }
        return ResponseEntity.ok(actualizado.get());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable UUID id) {
        if (!comicService.eliminar(id)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}
