package com.nutresa.comics.repository;

import com.nutresa.comics.model.Comic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

/**
 * Repositorio de Comic.
 * Hereda de JpaRepository las operaciones CRUD básicas sobre la tabla comics.
 */
@Repository
public interface ComicRepository extends JpaRepository<Comic, UUID> {

    // Indica si una editorial todavía tiene cómics asociados (se usa antes de eliminarla)
    boolean existsByEditorialId(UUID editorialId);
}
