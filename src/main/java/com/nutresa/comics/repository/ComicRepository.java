package com.nutresa.comics.repository;

import com.nutresa.comics.model.Comic;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ComicRepository extends JpaRepository<Comic, UUID> {

    // Existe por editorial
    boolean existsByEditorialId(UUID editorialId);
}
