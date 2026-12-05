package com.nutresa.comics.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nutresa.comics.model.Editorial;

@Repository
public interface IEditorialRepository extends JpaRepository<Editorial, UUID> {
}
