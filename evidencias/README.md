# Evidencias – Examen 1 Spring Boot + React: Universo Cómic

## 📋 Datos del estudiante

- **Nombre completo:** Diogenes Zambrano
- **Compañeros del equipo:** Johan Felipe Hincapie, Hernan Perez

---

## 🚀 Descripción del proyecto y ejecución

Aplicación web **Universo Cómic** compuesta por una API REST en Spring Boot (arquitectura en 4 capas con base de datos H2 en memoria) y un cliente en React (Vite) para gestionar la relación 1:N entre **Editoriales** y **Cómics**.

### Back-end (Spring Boot)

- **Windows:** `mvnw.cmd spring-boot:run`
- **Linux / Mac:** `./mvnw spring-boot:run`
- **URL base de la API:** `http://localhost:8080/api`
- **Consola H2:** `http://localhost:8080/h2-console`
  - **JDBC URL:** `jdbc:h2:mem:comicsdb`
  - **Usuario:** `sa`
  - **Contraseña:** *(sin contraseña)*

### Front-end (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

- **URL de la aplicación:** `http://localhost:5173`

---

## ⚙️ Evidencias del back-end

### Arranque del servidor

> *Pendiente por adjuntar captura de consola con `Started ComicsApplication` (B00).*

### Editoriales (POST, GET, PUT, DELETE y 404)

#### B01 – Crear editorial DC Comics
- `POST http://localhost:8080/api/editoriales` — **201 Created**
![POST editorial DC Comics 201](evidencias/back/01-post-editorial-dc-201.png)

#### B02 – Crear editorial Marvel Comics
- `POST http://localhost:8080/api/editoriales` — **201 Created**
![POST editorial Marvel Comics 201](evidencias/back/02-post-editorial-marvel-201.png)

#### B03 – Crear Editorial Toutain
- `POST http://localhost:8080/api/editoriales` — **201 Created**
![POST editorial Toutain 201](evidencias/back/03-post-editorial-toutain-201.png)

#### B04 – Listar todas las editoriales
- `GET http://localhost:8080/api/editoriales` — **200 OK**
![GET listar editoriales 200](evidencias/back/04-get-editoriales-200.png)

#### B05 – Consultar editorial por ID (DC Comics)
- `GET http://localhost:8080/api/editoriales/78552c99-3903-40f4-844f-c8d43521921a` — **200 OK**
![GET editorial DC por id 200](evidencias/back/05-get-editorial-dc-200.png)

#### B06 – Actualizar Editorial Toutain
- `PUT http://localhost:8080/api/editoriales/66ff631c-85f7-4538-ad1c-4f764c5daecf` — **200 OK**
![PUT editorial Toutain 200](evidencias/back/06-put-editorial-toutain-200.png)

#### B07 – Consultar editorial con ID inexistente
- `GET http://localhost:8080/api/editoriales/00000000-0000-0000-0000-000000000000` — **404 Not Found**
![GET editorial inexistente 404](evidencias/back/07-get-editorial-inexistente-404.png)

#### B17 – Eliminar Editorial Toutain (sin cómics asociados)
- `DELETE http://localhost:8080/api/editoriales/66ff631c-85f7-4538-ad1c-4f764c5daecf` — **204 No Content**
![DELETE editorial Toutain 204](evidencias/back/17-delete-editorial-toutain-204.png)

#### B18 – Consultar Editorial Toutain ya eliminada
- `GET http://localhost:8080/api/editoriales/66ff631c-85f7-4538-ad1c-4f764c5daecf` — **404 Not Found**
![GET editorial Toutain eliminada 404](evidencias/back/18-get-editorial-toutain-eliminada-404.png)

### Cómics (POST, GET, PUT, DELETE y 404)

#### B08 – Crear cómic Batman: Year One
- `POST http://localhost:8080/api/comics` — **201 Created**
![POST cómic Batman Year One 201](evidencias/back/08-post-comic-batman-201.png)

#### B09 – Crear cómic The Amazing Spider-Man
- `POST http://localhost:8080/api/comics` — **201 Created**
![POST cómic The Amazing Spider-Man 201](evidencias/back/09-post-comic-spiderman-201.png)

#### B10 – Crear cómic Superman: Red Son
- `POST http://localhost:8080/api/comics` — **201 Created**
![POST cómic Superman Red Son 201](evidencias/back/10-post-comic-superman-201.png)

#### B11 – Listar todos los cómics (con su editorial)
- `GET http://localhost:8080/api/comics` — **200 OK**
![GET listar cómics 200](evidencias/back/11-get-comics-200.png)

#### B12 – Consultar cómic por ID (Batman: Year One)
- `GET http://localhost:8080/api/comics/c4f6ce36-08b2-439e-b1ab-7e906242bf51` — **200 OK**
![GET cómic Batman por id 200](evidencias/back/12-get-comic-batman-200.png)

#### B13 – Actualizar cómic Batman Deluxe (cambio de editorial a Marvel Comics)
- `PUT http://localhost:8080/api/comics/c4f6ce36-08b2-439e-b1ab-7e906242bf51` — **200 OK**
![PUT cómic Batman Deluxe 200](evidencias/back/13-put-comic-batman-200.png)

#### B14 – Consultar cómic con ID inexistente
- `GET http://localhost:8080/api/comics/00000000-0000-0000-0000-000000000000` — **404 Not Found**
![GET cómic inexistente 404](evidencias/back/14-get-comic-inexistente-404.png)

#### B15 – Eliminar cómic Batman: Year One
- `DELETE http://localhost:8080/api/comics/c4f6ce36-08b2-439e-b1ab-7e906242bf51` — **204 No Content**
![DELETE cómic Batman 204](evidencias/back/15-delete-comic-batman-204.png)

#### B16 – Eliminar cómic Batman por segunda vez
- `DELETE http://localhost:8080/api/comics/c4f6ce36-08b2-439e-b1ab-7e906242bf51` — **404 Not Found**
![DELETE cómic Batman repetido 404](evidencias/back/16-delete-comic-batman-repetido-404.png)

### Consola H2

#### B19 – Consulta de tabla EDITORIALES
- SQL: `SELECT * FROM EDITORIALES`
![Consola H2 SELECT EDITORIALES](evidencias/back/19-h2-select-editoriales.png)

#### B20 – Consulta de tabla COMICS (clave foránea EDITORIAL_ID)
- SQL: `SELECT * FROM COMICS`
![Consola H2 SELECT COMICS](evidencias/back/20-h2-select-comics.png)

---

## 🖥️ Evidencias del front-end

### Editoriales (listar, crear, editar, eliminar)

#### F01 – Listado inicial de editoriales
- Vista en `http://localhost:5173`
![Listado inicial de editoriales](evidencias/front/01-editoriales-listado.png)

#### F02 – Formulario de creación de editorial lleno
- Registro: *Image Comics* (Estados Unidos, 1992, activa)
![Formulario nueva editorial lleno](evidencias/front/02-editoriales-crear-formulario.png)

#### F03 – Tabla con la nueva editorial creada
- Vista actualizada (*Catálogo · 3*) con notificación *Editorial creada*
![Tabla con editorial creada](evidencias/front/03-editoriales-creada-tabla.png)

#### F04 – Formulario de edición de editorial con datos cargados
- Edición del país de origen de *Image Comics* a *Canada*
![Formulario editar editorial](evidencias/front/04-editoriales-editar-formulario.png)

#### F05 – Tabla con la editorial actualizada
- Vista actualizada con el cambio a *Canada* y notificación *Cambios guardados*
![Tabla con editorial actualizada](evidencias/front/05-editoriales-actualizada-tabla.png)

#### F07 – Tabla tras eliminar la editorial
- Vista actualizada (*Catálogo · 2*) y notificación *Editorial eliminada*
![Tabla sin editorial eliminada](evidencias/front/07-editoriales-eliminada-tabla.png)

### Cómics (listar, `<select>`, crear, editar, eliminar)

#### F08 – Listado de cómics con columna de editorial
- Vista en `http://localhost:5173` (*Colección · 2*)
![Listado de cómics con editorial](evidencias/front/08-comics-listado.png)

#### F09 – Selector desplegable (`<select>`) de editoriales
- Opciones cargadas desde la API (*DC Comics*, *Marvel Comics*)
![Selector de editoriales desplegado](evidencias/front/09-comics-select-editorial.png)

#### F10 – Formulario de creación de cómic lleno
- Registro: *Saga* (#1, `14/03/2012`, `$14.99`, primera edición, *Marvel Comics*)
![Formulario nuevo cómic lleno](evidencias/front/10-comics-crear-formulario.png)

#### F11 – Tabla con el nuevo cómic creado
- Vista actualizada (*Colección · 3*) con notificación *Cómic creado*
![Tabla con cómic creado](evidencias/front/11-comics-creado-tabla.png)

#### F12 – Formulario de edición de cómic con datos cargados
- Modificación del título a *X-MEN*
![Formulario editar cómic](evidencias/front/12-comics-editar-formulario.png)

#### F13 – Tabla con el cómic actualizado
- Vista actualizada con *X-MEN* y notificación *Cambios guardados*
![Tabla con cómic actualizado](evidencias/front/13-comics-actualizado-tabla.png)

#### F15 – Tabla tras eliminar un cómic
- Vista actualizada (*Colección · 2*) tras eliminar *Superman: Red Son* y notificación *Cómic eliminado*
![Tabla sin cómic eliminado](evidencias/front/15-comics-eliminado-tabla.png)

### Consola y Network (DevTools F12)

#### F16 – Consola del navegador sin errores de CORS
- Pestaña Console limpia (*No issues*)
![Consola sin errores de CORS](evidencias/front/16-consola-sin-cors.png)

#### F17 y F18 – Peticiones Fetch/XHR de editoriales y cómics
- Pestaña Network mostrando respuestas `200` para `editoriales` y `comics`
![Network editoriales y cómics 200](evidencias/front/17-network-editoriales-comics-200.png)

#### F19 – Detalle de Headers de petición a la API
- `GET http://localhost:8080/api/comics` — **200 OK** con `Access-Control-Allow-Origin: http://localhost:5173`
![Headers petición API 200](evidencias/front/19-network-headers-200.png)

---

## 📊 Resumen de endpoints probados

| Prueba | Método | Ruta | Código esperado | Código obtenido |
|---|---|---|---|---|
| B01 | `POST` | `/api/editoriales` | 201 | 201 Created |
| B02 | `POST` | `/api/editoriales` | 201 | 201 Created |
| B03 | `POST` | `/api/editoriales` | 201 | 201 Created |
| B04 | `GET` | `/api/editoriales` | 200 | 200 OK |
| B05 | `GET` | `/api/editoriales/{id}` | 200 | 200 OK |
| B06 | `PUT` | `/api/editoriales/{id}` | 200 | 200 OK |
| B07 | `GET` | `/api/editoriales/{id}` *(inexistente)* | 404 | 404 Not Found |
| B08 | `POST` | `/api/comics` | 201 | 201 Created |
| B09 | `POST` | `/api/comics` | 201 | 201 Created |
| B10 | `POST` | `/api/comics` | 201 | 201 Created |
| B11 | `GET` | `/api/comics` | 200 | 200 OK |
| B12 | `GET` | `/api/comics/{id}` | 200 | 200 OK |
| B13 | `PUT` | `/api/comics/{id}` | 200 | 200 OK |
| B14 | `GET` | `/api/comics/{id}` *(inexistente)* | 404 | 404 Not Found |
| B15 | `DELETE` | `/api/comics/{id}` | 204 | 204 No Content |
| B16 | `DELETE` | `/api/comics/{id}` *(repetido)* | 404 | 404 Not Found |
| B17 | `DELETE` | `/api/editoriales/{id}` | 204 | 204 No Content |
| B18 | `GET` | `/api/editoriales/{id}` *(eliminada)* | 404 | 404 Not Found |
