package com.nutresa.comics.repository;

import com.nutresa.comics.model.Editorial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

/**
 * Repositorio de Editorial.
 * Al extender JpaRepository<Editorial, UUID> ya tenemos findAll, findById,
 * save, deleteById, existsById, etc., sin escribir SQL.
 */
@Repository
public interface EditorialRepository extends JpaRepository<Editorial, UUID> {
}
