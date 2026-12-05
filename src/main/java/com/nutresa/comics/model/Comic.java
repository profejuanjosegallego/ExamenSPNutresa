package com.nutresa.comics.model;

import java.time.LocalDate;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "comics")
public class Comic {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "titulo", nullable = false, length = 150)
    private String titulo;

    @Column(name = "numero_edicion")
    private Integer numeroEdicion;

    @Column(name = "fecha_publicacion")
    private LocalDate fechaPublicacion;

    @Column(name = "precio")
    private Double precio;

    @Column(name = "es_primera_edicion")
    private Boolean esPrimeraEdicion;


    @ManyToOne
    @JoinColumn(name = "editorial_id")
    private Editorial editorial;

    public Comic() {
    }

    public Comic(UUID id, String titulo, Integer numeroEdicion, LocalDate fechaPublicacion, Double precio,
            Boolean esPrimeraEdicion) {
        this.id = id;
        this.titulo = titulo;
        this.numeroEdicion = numeroEdicion;
        this.fechaPublicacion = fechaPublicacion;
        this.precio = precio;
        this.esPrimeraEdicion = esPrimeraEdicion;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public Integer getNumeroEdicion() {
        return numeroEdicion;
    }

    public void setNumeroEdicion(Integer numeroEdicion) {
        this.numeroEdicion = numeroEdicion;
    }

    public LocalDate getFechaPublicacion() {
        return fechaPublicacion;
    }

    public void setFechaPublicacion(LocalDate fechaPublicacion) {
        this.fechaPublicacion = fechaPublicacion;
    }

    public Double getPrecio() {
        return precio;
    }

    public void setPrecio(Double precio) {
        this.precio = precio;
    }

    public Boolean getEsPrimeraEdicion() {
        return esPrimeraEdicion;
    }

    public void setEsPrimeraEdicion(Boolean esPrimeraEdicion) {
        this.esPrimeraEdicion = esPrimeraEdicion;
    }

    public Editorial getEditorial() {
        return editorial;
    }

    public void setEditorial(Editorial editorial) {
        this.editorial = editorial;
    }
}
