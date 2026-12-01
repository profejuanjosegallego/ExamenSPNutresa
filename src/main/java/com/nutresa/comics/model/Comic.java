package com.nutresa.comics.model;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.UUID;

/**
 * Entidad Comic: es el lado MUCHOS de la relación 1:N.
 * Cada cómic pertenece a una sola editorial.
 */
@Entity
@Table(name = "comics")
public class Comic {

    // Identificador único generado automáticamente como UUID
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String titulo;

    private Integer numeroEdicion;

    // Formato JSON esperado: "1987-02-01"
    private LocalDate fechaPublicacion;

    private Double precio;

    private Boolean esPrimeraEdicion;

    // Lado MUCHOS: aquí vive la llave foránea "editorial_id" en la tabla comics.
    // No se ignora en el JSON para que el front pueda mostrar el nombre de la editorial;
    // la recursión ya se corta en Editorial.comics con @JsonIgnore.
    @ManyToOne
    @JoinColumn(name = "editorial_id")
    private Editorial editorial;

    // Constructor vacío que exige JPA
    public Comic() {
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
