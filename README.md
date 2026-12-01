# 💥 Examen 1 – Spring Boot + React: **Universo Cómic equipos max 3 personas**

## 🎯 Objetivo

Construir una **API REST con Spring Boot (Maven)** organizada en **4 capas** (modelo, repositorio, servicio y controlador) con **dos entidades relacionadas uno a muchos (1:N)** sobre una temática de **cómics**, y consumirla desde un **front-end hecho en React**.

---

## 📦 Lo que recibes

Este repositorio ya trae el proyecto base **vacío**, listo para que escribas tu código:

```
examen1springbootnutresa/
├── pom.xml                         ← dependencias ya configuradas (Web, JPA, H2)
├── mvnw / mvnw.cmd                 ← Maven Wrapper (no necesitas instalar Maven)
├── README.md                       ← este enunciado
└── src/
    ├── main/
    │   ├── java/com/nutresa/comics/
    │   │   ├── ComicsApplication.java   ← clase principal (NO modificar)
    │   │   ├── model/                   ← 🟡 TODO: Editorial y Comic
    │   │   ├── repository/              ← 🟡 TODO: 2 repositorios
    │   │   ├── service/                 ← 🟡 TODO: 2 servicios
    │   │   └── controller/              ← 🟡 TODO: 2 controladores
    │   └── resources/
    │       └── application.properties   ← configuración de H2 ya lista
    └── test/java/com/nutresa/comics/
        └── ComicsApplicationTests.java
```

> Cada carpeta tiene un `package-info.java` que explica qué va en esa capa. **No crees clases fuera de estas 4 carpetas** (salvo una clase de configuración de CORS, si la necesitas).

**Requisitos:** Java 17+, Node.js 18+.

---

## 🦸 Entidades del examen

**Una `Editorial` publica muchos `Comic`.** (Relación 1:N)

### `Editorial` (lado UNO)

| Atributo | Tipo Java | Ejemplo |
|----------|-----------|---------|
| `id` | `UUID` | `3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11` |
| `nombre` | `String` | `"DC Comics"` |
| `paisOrigen` | `String` | `"Estados Unidos"` |
| `anioFundacion` | `Integer` | `1934` |
| `sitioWeb` | `String` | `"https://www.dc.com"` |
| `activa` | `Boolean` | `true` |
| `comics` | `List<Comic>` | relación `@OneToMany(mappedBy = "editorial")` |

### `Comic` (lado MUCHOS)

| Atributo | Tipo Java | Ejemplo |
|----------|-----------|---------|
| `id` | `UUID` | `a91c4d2e-7b3f-4c8a-9e1d-5f6b2a8c0d44` |
| `titulo` | `String` | `"Batman: Year One"` |
| `numeroEdicion` | `Integer` | `404` |
| `fechaPublicacion` | `LocalDate` | `1987-02-01` |
| `precio` | `Double` | `12.99` |
| `esPrimeraEdicion` | `Boolean` | `true` |
| `editorial` | `Editorial` | relación `@ManyToOne` + `@JoinColumn(name = "editorial_id")` |

> El `id` y el campo de la relación **no** cuentan dentro de los 5 atributos.

### Cómo generar el `id` como UUID

```java
@Id
@GeneratedValue(strategy = GenerationType.UUID)
private UUID id;
```

---

## ✅ Requisitos del back-end

### 1. Capa **modelo** (`model/`)
- Las clases `Editorial` y `Comic` anotadas con `@Entity`, con **exactamente** los atributos de las tablas anteriores.
- `id` de tipo `UUID` generado automáticamente.
- Relación **1:N** bien mapeada (`@OneToMany` / `@ManyToOne`).
- Evita la recursión infinita al serializar JSON (pista: `@JsonIgnore`, o `@JsonManagedReference` / `@JsonBackReference`).
- Constructor vacío, getters y setters.

### 2. Capa **repositorio** (`repository/`)
- `EditorialRepository extends JpaRepository<Editorial, UUID>`
- `ComicRepository extends JpaRepository<Comic, UUID>`

### 3. Capa **servicio** (`service/`)
- `EditorialService` y `ComicService` anotadas con `@Service`, usando su repositorio (inyección por constructor).
- Métodos mínimos: `listar()`, `buscarPorId(id)`, `crear(entidad)`, `actualizar(id, entidad)`, `eliminar(id)`.
- Si el registro no existe, lanzar una excepción o devolver un `Optional` vacío (el controlador debe responder **404**).

### 4. Capa **controlador** (`controller/`)
- `EditorialController` y `ComicController` anotados con `@RestController`, bajo la ruta `/api/...`.
- El controlador **solo** usa el servicio, **nunca** el repositorio directamente.
- Habilita **CORS** para `http://localhost:5173` (`@CrossOrigin`).

### Endpoints mínimos

| Método | Ruta | Descripción | Código esperado |
|--------|------|-------------|-----------------|
| GET    | `/api/editoriales`       | Listar todas         | 200 |
| GET    | `/api/editoriales/{id}`  | Buscar por id        | 200 / 404 |
| POST   | `/api/editoriales`       | Crear                | 201 |
| PUT    | `/api/editoriales/{id}`  | Actualizar           | 200 / 404 |
| DELETE | `/api/editoriales/{id}`  | Eliminar             | 204 / 404 |
| GET    | `/api/comics`            | Listar todos         | 200 |
| GET    | `/api/comics/{id}`       | Buscar por id        | 200 / 404 |
| POST   | `/api/comics`            | Crear (con su editorial) | 201 |
| PUT    | `/api/comics/{id}`       | Actualizar           | 200 / 404 |
| DELETE | `/api/comics/{id}`       | Eliminar             | 204 / 404 |

> `{id}` es un UUID, por ejemplo: `GET /api/editoriales/3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11`

Ejemplo de JSON para crear una editorial:

```json
POST /api/editoriales
{
  "nombre": "DC Comics",
  "paisOrigen": "Estados Unidos",
  "anioFundacion": 1934,
  "sitioWeb": "https://www.dc.com",
  "activa": true
}
```

Ejemplo de JSON para crear un cómic asociado a su editorial:

```json
POST /api/comics
{
  "titulo": "Batman: Year One",
  "numeroEdicion": 404,
  "fechaPublicacion": "1987-02-01",
  "precio": 12.99,
  "esPrimeraEdicion": true,
  "editorial": { "id": "3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11" }
}
```

---

## ✅ Requisitos del front-end (React)

Crea el front dentro de una carpeta **`frontend/`** en la raíz de este repositorio:

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm run dev          # http://localhost:5173
```

El front debe:
1. Tener una vista/sección para **Editoriales** y otra para **Cómics**.
2. **Listar** los registros en una tabla.
3. **Crear** y **editar** con un formulario (los 5 atributos).
4. **Eliminar** con un botón (con confirmación).
5. En el formulario de **Cómic**, usar un `<select>` que cargue las editoriales desde la API para asignar la relación.
6. Consumir la API con `fetch` o `axios` (URL base: `http://localhost:8080/api`).
7. Mostrar en la tabla de cómics el nombre de la editorial a la que pertenece.

---

## ▶️ Cómo ejecutar

**Back-end**
```bash
./mvnw spring-boot:run        # Linux / Mac / Git Bash
mvnw.cmd spring-boot:run      # Windows (CMD / PowerShell)
```
> No necesitas tener Maven instalado: el *Maven Wrapper* (`mvnw`) lo descarga solo. También puedes ejecutar `ComicsApplication` desde tu IDE.

- API: `http://localhost:8080/api/...`
- Consola H2: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:comicsdb`, usuario `sa`, sin contraseña)

**Front-end**
```bash
cd frontend
npm run dev
```

---

## 📊 Rúbrica de evaluación

| Criterio | Peso |
|----------|------|
| **Modelo**: `Editorial` y `Comic` con `id` UUID y sus 5 atributos | 15 % |
| **Relación 1:N** correctamente mapeada y sin recursión en el JSON | 15 % |
| **Repositorio** y **Servicio** bien separados (inyección por constructor) | 15 % |
| **Controlador**: CRUD completo, rutas REST, códigos HTTP correctos | 20 % |
| **Front React**: listar, crear, editar y eliminar ambas entidades | 20 % |
| **Front React**: `<select>` de editorial en el formulario de cómic | 5 % |
| Buenas prácticas: nombres claros, código ordenado, commits frecuentes | 5 % |
| Evidencias y sustentación | 5 % |
| **Total** | **100 %** |

### Penalizaciones
- ❌ El proyecto no compila / no arranca: **máximo 2.0**.
- ❌ El controlador usa el repositorio directamente: **-0.5**.
- ❌ Código copiado entre compañeros: **0.0 para ambos**.

---

## 📤 Entrega

1. Haz **fork** (o clona) este repositorio y trabaja en tu propia copia.
2. Haz **commits frecuentes** con mensajes descriptivos (mínimo 5 commits).
3. Agrega una carpeta `evidencias/` con capturas de:
   - Las pruebas de los endpoints (Postman, Thunder Client o similar).
   - El front funcionando (listado, creación, edición y eliminación).
4. Completa la sección **Datos del estudiante** al final de este README.
5. Envía el **link de tu repositorio** al docente antes de la fecha límite.

---

## 💡 Pistas

- Si al listar editoriales obtienes un JSON infinito o un `StackOverflowError`, revisa las anotaciones de Jackson en la relación.
- Si el front muestra un error de **CORS** en la consola del navegador, revisa `@CrossOrigin` en tus controladores.
- `ResponseEntity` te permite controlar el código HTTP de respuesta (`ResponseEntity.notFound().build()`, `ResponseEntity.status(HttpStatus.CREATED).body(...)`).
- En `@PathVariable` recibe el id como `UUID id`; Spring lo convierte automáticamente desde el texto de la URL.
- La base de datos H2 es **en memoria**: los datos se borran cada vez que reinicias la aplicación.

---

## 🧑‍🎓 Datos de los estudiantes

- **Integrantes:**
  - Jose David Correa Builes
  - Jose David Valencia
  - Jose Manuel Botero
- **Link del repositorio:** https://github.com/wurst-jpg/ExamenSPNutresa
