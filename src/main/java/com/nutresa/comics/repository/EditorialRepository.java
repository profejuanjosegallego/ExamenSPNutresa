package com.nutresa.comics.repository;

import com.nutresa.comics.model.Editorial;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface EditorialRepository extends JpaRepository<Editorial, UUID> {
}
