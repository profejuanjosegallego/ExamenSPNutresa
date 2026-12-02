package com.nutresa.comics.repository;

import com.nutresa.comics.model.Comic;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComicRepository extends JpaRepository<Comic, UUID> {
}
