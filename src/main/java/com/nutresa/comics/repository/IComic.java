package com.nutresa.comics.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.nutresa.comics.model.Comic;

import java.time.LocalDate;
import java.util.List;


public interface IComic  extends JpaRepository <Comic, UUID>{

Optional<Comic>findById(UUID id);

Optional<Comic>findByTitulo (String titulo);

Optional<Comic> findByNumeroDeEdicion(Integer numeroEdicion);

Optional<Comic> findByFechaDePublicacion(LocalDate fechaPublicacion);

Optional<Comic> findByPrecio (Double precio);

List<Comic> findByEsPrimeraEdicionTrue(Boolean esPrimeraEdicion);

List<Comic> findByEsPrimeraEdicionFalse(Boolean esPrimeraEdicion);


}
