package com.nutresa.comics.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nutresa.comics.model.Comic;

@Repository
public interface IComicRepository extends JpaRepository<Comic, UUID> {

    
    boolean existsByEditorialId(UUID editorialId);
}
