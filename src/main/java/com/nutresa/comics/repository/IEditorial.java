package com.nutresa.comics.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nutresa.comics.model.Editorial;

@Repository 
public interface IEditorial extends JpaRepository <Editorial, UUID>{

Optional<Editorial> findById (UUID id);

List<Editorial> findByNombre (String nombre);

Optional<Editorial> findByPaisOrigen (String paisOrigen );

Optional<Editorial> findByAnioFundacion(Integer anioFundacion);

Optional<Editorial> findBySitioWeb(String sitioWeb);

List <Editorial> findByActivaFalse(Boolean activa);

List<Editorial> findByActivaTrue(Boolean activa);


}
