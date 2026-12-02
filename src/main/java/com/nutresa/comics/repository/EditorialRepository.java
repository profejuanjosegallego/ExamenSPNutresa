package com.nutresa.comics.repository;

import com.nutresa.comics.model.Editorial;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EditorialRepository extends JpaRepository<Editorial, UUID> {
}
