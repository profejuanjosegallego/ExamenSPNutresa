/**
 * CAPA MODELO
 *
 * Aquí van las entidades JPA (@Entity) del examen:
 *  - Editorial (lado UNO de la relación)    -> @OneToMany(mappedBy = "editorial")
 *  - Comic     (lado MUCHOS de la relación) -> @ManyToOne + @JoinColumn(name = "editorial_id")
 *
 * Cada entidad tiene un id de tipo UUID:
 *     @Id
 *     @GeneratedValue(strategy = GenerationType.UUID)
 *     private UUID id;
 * + los 5 atributos indicados en el README.
 *
 * Hecho: Editorial.java y Comic.java. La recursión JSON se evita con @JsonIgnore en Editorial.comics.
 */
package com.nutresa.comics.model;
