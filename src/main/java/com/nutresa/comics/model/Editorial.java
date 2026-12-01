package com.nutresa.comics.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Entidad Editorial: es el lado UNO de la relación 1:N.
 * Una editorial publica muchos cómics.
 */
@Entity
@Table(name = "editoriales")
public class Editorial {

    // Identificador único generado automáticamente como UUID
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String nombre;

    private String paisOrigen;

    private Integer anioFundacion;

    private String sitioWeb;

    private Boolean activa;

    // Lado UNO: "mappedBy" indica que la llave foránea la tiene el atributo "editorial" de Comic.
    // @JsonIgnore evita la recursión infinita al convertir a JSON
    // (Editorial -> comics -> editorial -> comics -> ...).
    @OneToMany(mappedBy = "editorial")
    @JsonIgnore
    private List<Comic> comics = new ArrayList<>();

    // Constructor vacío que exige JPA
    public Editorial() {
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getPaisOrigen() {
        return paisOrigen;
    }

    public void setPaisOrigen(String paisOrigen) {
        this.paisOrigen = paisOrigen;
    }

    public Integer getAnioFundacion() {
        return anioFundacion;
    }

    public void setAnioFundacion(Integer anioFundacion) {
        this.anioFundacion = anioFundacion;
    }

    public String getSitioWeb() {
        return sitioWeb;
    }

    public void setSitioWeb(String sitioWeb) {
        this.sitioWeb = sitioWeb;
    }

    public Boolean getActiva() {
        return activa;
    }

    public void setActiva(Boolean activa) {
        this.activa = activa;
    }

    public List<Comic> getComics() {
        return comics;
    }

    public void setComics(List<Comic> comics) {
        this.comics = comics;
    }
}
