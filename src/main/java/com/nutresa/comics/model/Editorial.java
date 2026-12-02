package com.nutresa.comics.model;

import java.util.List;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity 
@Table (name = "editoriales")
public class Editorial {

     @Id 
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column (name = "nombre", nullable = false, unique = false)
    private String nombre;

    @Column (name = "paisOrigen", nullable = false, unique = false)
    private String paisOrigen;

    @Column (name = "anioFundacion", nullable = false, unique = false)
    private Integer anioFundacion;

    @Column (name = "sitioWeb", nullable = false, unique = false)
    private String sitioWeb;

    @Column (name = "activa", nullable = false, unique = false)
    private Boolean activa;

    @OneToMany (mappedBy = "editorial")
    @JsonManagedReference ("editorial-comic")
    private List<Comic> comics;

    public Editorial() {
    }

    public Editorial(UUID id, String nombre, String paisOrigen, Integer anioFundacion, String sitioWeb, Boolean activa,
            List<Comic> comics) {
        this.id = id;
        this.nombre = nombre;
        this.paisOrigen = paisOrigen;
        this.anioFundacion = anioFundacion;
        this.sitioWeb = sitioWeb;
        this.activa = activa;
        this.comics = comics;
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
