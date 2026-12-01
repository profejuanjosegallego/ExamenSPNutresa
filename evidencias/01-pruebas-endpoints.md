# Evidencia: pruebas de los endpoints

Generado automáticamente contra la API en ejecución (`http://localhost:8080/api`) (1/12/2026, 2:27:10 p. m.).

**Resultado: 17 de 17 pruebas devolvieron el código esperado.**

| # | Prueba | Método | Ruta | Esperado | Obtenido | |
|---|---|---|---|---|---|---|
| 1 | Crear editorial | `POST` | `/editoriales` | 201 | 201 | ✅ |
| 2 | Listar editoriales | `GET` | `/editoriales` | 200 | 200 | ✅ |
| 3 | Buscar editorial por id | `GET` | `/editoriales/{id}` | 200 | 200 | ✅ |
| 4 | Buscar editorial inexistente | `GET` | `/editoriales/{id}` | 404 | 404 | ✅ |
| 5 | Actualizar editorial | `PUT` | `/editoriales/{id}` | 200 | 200 | ✅ |
| 6 | Actualizar editorial inexistente | `PUT` | `/editoriales/{id}` | 404 | 404 | ✅ |
| 7 | Crear cómic (con su editorial) | `POST` | `/comics` | 201 | 201 | ✅ |
| 8 | Listar cómics | `GET` | `/comics` | 200 | 200 | ✅ |
| 9 | Buscar cómic por id | `GET` | `/comics/{id}` | 200 | 200 | ✅ |
| 10 | Buscar cómic inexistente | `GET` | `/comics/{id}` | 404 | 404 | ✅ |
| 11 | Actualizar cómic | `PUT` | `/comics/{id}` | 200 | 200 | ✅ |
| 12 | Crear cómic con editorial inexistente (validación extra) | `POST` | `/comics` | 400 | 400 | ✅ |
| 13 | Eliminar editorial que tiene cómics (validación extra) | `DELETE` | `/editoriales/{id}` | 409 | 409 | ✅ |
| 14 | Eliminar cómic | `DELETE` | `/comics/{id}` | 204 | 204 | ✅ |
| 15 | Eliminar cómic inexistente | `DELETE` | `/comics/{id}` | 404 | 404 | ✅ |
| 16 | Eliminar editorial | `DELETE` | `/editoriales/{id}` | 204 | 204 | ✅ |
| 17 | Eliminar editorial inexistente | `DELETE` | `/editoriales/{id}` | 404 | 404 | ✅ |

**CORS:** la petición de verificación desde `http://localhost:5173` respondió con `Access-Control-Allow-Origin: http://localhost:5173`.

## Detalle de cada petición

### 1. Crear editorial → 201

```http
POST /editoriales
```

Cuerpo enviado:

```json
{
  "nombre": "Image Comics",
  "paisOrigen": "Estados Unidos",
  "anioFundacion": 1992,
  "sitioWeb": "https://imagecomics.com",
  "activa": true
}
```

Respuesta (201):

```json
{
  "id": "d47c74f2-f103-4385-bdfe-8fa428000766",
  "nombre": "Image Comics",
  "paisOrigen": "Estados Unidos",
  "anioFundacion": 1992,
  "sitioWeb": "https://imagecomics.com",
  "activa": true
}
```

### 2. Listar editoriales → 200

```http
GET /editoriales
```

Respuesta (200):

```json
[
  {
    "id": "3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11",
    "nombre": "DC Comics",
    "paisOrigen": "Estados Unidos",
    "anioFundacion": 1934,
    "sitioWeb": "https://www.dc.com",
    "activa": true
  },
  {
    "id": "6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d",
    "nombre": "Marvel Comics",
    "paisOrigen": "Estados Unidos",
    "anioFundacion": 1939,
    "sitioWeb": "https://www.marvel.com",
    "activa": true
  },
  {
    "id": "8b2e1d3c-5f6a-4b8c-0d9e-2f3a4b5c6d7e",
    "nombre": "Shueisha",
    "paisOrigen": "Japón",
    "anioFundacion": 1925,
    "sitioWeb": "https://www.shueisha.co.jp",
    "activa": true
  },
  {
    "id": "9c3f2e4d-6a7b-4c9d-1e0f-3a4b5c6d7e8f",
    "nombre": "Image Comics",
    "paisOrigen": "Estados Unidos",
    "anioFundacion": 1992,
    "sitioWeb": "https://imagecomics.com",
    "activa": true
  },
  {
    "id": "0d4a3f5e-7b8c-4d0e-2f1a-4b5c6d7e8f90",
    "nombre": "EC Comics",
    "paisOrigen": "Estados Unidos",
    "anioFundacion": 1944,
    "sitioWeb": "https://www.eccomics.com",
    "activa": false
  },
  {
    "id": "d47c74f2-f103-4385-bdfe-8fa428000766",
    "nombre": "Image Comics",
    "paisOrigen": "Estados Unidos",
    "anioFundacion": 1992,
    "sitioWeb": "https://imagecomics.com",
    "activa": true
  }
]
```

### 3. Buscar editorial por id → 200

```http
GET /editoriales/d47c74f2-f103-4385-bdfe-8fa428000766
```

Respuesta (200):

```json
{
  "id": "d47c74f2-f103-4385-bdfe-8fa428000766",
  "nombre": "Image Comics",
  "paisOrigen": "Estados Unidos",
  "anioFundacion": 1992,
  "sitioWeb": "https://imagecomics.com",
  "activa": true
}
```

### 4. Buscar editorial inexistente → 404

```http
GET /editoriales/00000000-0000-0000-0000-000000000000
```

Respuesta (404):

_Sin cuerpo._

### 5. Actualizar editorial → 200

```http
PUT /editoriales/d47c74f2-f103-4385-bdfe-8fa428000766
```

Cuerpo enviado:

```json
{
  "nombre": "Image Comics Inc.",
  "paisOrigen": "Estados Unidos",
  "anioFundacion": 1992,
  "sitioWeb": "https://imagecomics.com",
  "activa": true
}
```

Respuesta (200):

```json
{
  "id": "d47c74f2-f103-4385-bdfe-8fa428000766",
  "nombre": "Image Comics Inc.",
  "paisOrigen": "Estados Unidos",
  "anioFundacion": 1992,
  "sitioWeb": "https://imagecomics.com",
  "activa": true
}
```

### 6. Actualizar editorial inexistente → 404

```http
PUT /editoriales/00000000-0000-0000-0000-000000000000
```

Cuerpo enviado:

```json
{
  "nombre": "X"
}
```

Respuesta (404):

_Sin cuerpo._

### 7. Crear cómic (con su editorial) → 201

```http
POST /comics
```

Cuerpo enviado:

```json
{
  "titulo": "Spawn",
  "numeroEdicion": 1,
  "fechaPublicacion": "1992-05-01",
  "precio": 1.95,
  "esPrimeraEdicion": true,
  "editorial": {
    "id": "d47c74f2-f103-4385-bdfe-8fa428000766"
  }
}
```

Respuesta (201):

```json
{
  "id": "a1b56f72-b400-437c-a29b-2700a4033038",
  "titulo": "Spawn",
  "numeroEdicion": 1,
  "fechaPublicacion": "1992-05-01",
  "precio": 1.95,
  "esPrimeraEdicion": true,
  "editorial": {
    "id": "d47c74f2-f103-4385-bdfe-8fa428000766",
    "nombre": "Image Comics Inc.",
    "paisOrigen": "Estados Unidos",
    "anioFundacion": 1992,
    "sitioWeb": "https://imagecomics.com",
    "activa": true
  }
}
```

### 8. Listar cómics → 200

```http
GET /comics
```

Respuesta (200):

```json
[
  {
    "id": "a91c4d2e-7b3f-4c8a-9e1d-5f6b2a8c0d44",
    "titulo": "Batman: Year One",
    "numeroEdicion": 404,
    "fechaPublicacion": "1987-02-01",
    "precio": 12.99,
    "esPrimeraEdicion": true,
    "editorial": {
      "id": "3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11",
      "nombre": "DC Comics",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1934,
      "sitioWeb": "https://www.dc.com",
      "activa": true
    }
  },
  {
    "id": "b02d5e3f-8c4a-4d9b-0f2e-6a7c3b9d1e55",
    "titulo": "Watchmen",
    "numeroEdicion": 1,
    "fechaPublicacion": "1986-09-01",
    "precio": 24.5,
    "esPrimeraEdicion": true,
    "editorial": {
      "id": "3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11",
      "nombre": "DC Comics",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1934,
      "sitioWeb": "https://www.dc.com",
      "activa": true
    }
  },
  {
    "id": "c13e6f4a-9d5b-4e0c-1a3f-7b8d4c0e2f66",
    "titulo": "The Dark Knight Returns",
    "numeroEdicion": 1,
    "fechaPublicacion": "1986-02-01",
    "precio": 18.75,
    "esPrimeraEdicion": false,
    "editorial": {
      "id": "3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11",
      "nombre": "DC Comics",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1934,
      "sitioWeb": "https://www.dc.com",
      "activa": true
    }
  },
  {
    "id": "d24f7a5b-0e6c-4f1d-2b4a-8c9e5d1f3a77",
    "titulo": "Fantastic Four",
    "numeroEdicion": 5,
    "fechaPublicacion": "1962-07-01",
    "precio": 0.1,
    "esPrimeraEdicion": true,
    "editorial": {
      "id": "6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d",
      "nombre": "Marvel Comics",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1939,
      "sitioWeb": "https://www.marvel.com",
      "activa": true
    }
  },
  {
    "id": "e35a8b6c-1f7d-4a2e-3c5b-9d0f6e2a4b88",
    "titulo": "Amazing Fantasy",
    "numeroEdicion": 15,
    "fechaPublicacion": "1962-08-10",
    "precio": 45,
    "esPrimeraEdicion": true,
    "editorial": {
      "id": "6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d",
      "nombre": "Marvel Comics",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1939,
      "sitioWeb": "https://www.marvel.com",
      "activa": true
    }
  },
  {
    "id": "f46b9c7d-2a8e-4b3f-4d6c-0e1a7f3b5c99",
    "titulo": "The X-Men",
    "numeroEdicion": 1,
    "fechaPublicacion": "1963-09-01",
    "precio": 0.12,
    "esPrimeraEdicion": true,
    "editorial": {
      "id": "6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d",
      "nombre": "Marvel Comics",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1939,
      "sitioWeb": "https://www.marvel.com",
      "activa": true
    }
  },
  {
    "id": "a57c0d8e-3b9f-4c4a-5e7d-1f2b8a4c6d00",
    "titulo": "Infinity Gauntlet",
    "numeroEdicion": 1,
    "fechaPublicacion": "1991-07-01",
    "precio": 15.99,
    "esPrimeraEdicion": false,
    "editorial": {
      "id": "6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d",
      "nombre": "Marvel Comics",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1939,
      "sitioWeb": "https://www.marvel.com",
      "activa": true
    }
  },
  {
    "id": "b68d1e9f-4c0a-4d5b-6f8e-2a3c9b5d7e11",
    "titulo": "Dragon Ball Vol. 1",
    "numeroEdicion": 1,
    "fechaPublicacion": "1984-12-03",
    "precio": 9.99,
    "esPrimeraEdicion": true,
    "editorial": {
      "id": "8b2e1d3c-5f6a-4b8c-0d9e-2f3a4b5c6d7e",
      "nombre": "Shueisha",
      "paisOrigen": "Japón",
      "anioFundacion": 1925,
      "sitioWeb": "https://www.shueisha.co.jp",
      "activa": true
    }
  },
  {
    "id": "c79e2f0a-5d1b-4e6c-7a9f-3b4d0c6e8f22",
    "titulo": "Spawn",
    "numeroEdicion": 1,
    "fechaPublicacion": "1992-05-01",
    "precio": 1.95,
    "esPrimeraEdicion": true,
    "editorial": {
      "id": "9c3f2e4d-6a7b-4c9d-1e0f-3a4b5c6d7e8f",
      "nombre": "Image Comics",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1992,
      "sitioWeb": "https://imagecomics.com",
      "activa": true
    }
  },
  {
    "id": "a1b56f72-b400-437c-a29b-2700a4033038",
    "titulo": "Spawn",
    "numeroEdicion": 1,
    "fechaPublicacion": "1992-05-01",
    "precio": 1.95,
    "esPrimeraEdicion": true,
    "editorial": {
      "id": "d47c74f2-f103-4385-bdfe-8fa428000766",
      "nombre": "Image Comics Inc.",
      "paisOrigen": "Estados Unidos",
      "anioFundacion": 1992,
      "sitioWeb": "https://imagecomics.com",
      "activa": true
    }
  }
]
```

### 9. Buscar cómic por id → 200

```http
GET /comics/a1b56f72-b400-437c-a29b-2700a4033038
```

Respuesta (200):

```json
{
  "id": "a1b56f72-b400-437c-a29b-2700a4033038",
  "titulo": "Spawn",
  "numeroEdicion": 1,
  "fechaPublicacion": "1992-05-01",
  "precio": 1.95,
  "esPrimeraEdicion": true,
  "editorial": {
    "id": "d47c74f2-f103-4385-bdfe-8fa428000766",
    "nombre": "Image Comics Inc.",
    "paisOrigen": "Estados Unidos",
    "anioFundacion": 1992,
    "sitioWeb": "https://imagecomics.com",
    "activa": true
  }
}
```

### 10. Buscar cómic inexistente → 404

```http
GET /comics/00000000-0000-0000-0000-000000000000
```

Respuesta (404):

_Sin cuerpo._

### 11. Actualizar cómic → 200

```http
PUT /comics/a1b56f72-b400-437c-a29b-2700a4033038
```

Cuerpo enviado:

```json
{
  "titulo": "Spawn (edición especial)",
  "numeroEdicion": 1,
  "fechaPublicacion": "1992-05-01",
  "precio": 4.99,
  "esPrimeraEdicion": false,
  "editorial": {
    "id": "d47c74f2-f103-4385-bdfe-8fa428000766"
  }
}
```

Respuesta (200):

```json
{
  "id": "a1b56f72-b400-437c-a29b-2700a4033038",
  "titulo": "Spawn (edición especial)",
  "numeroEdicion": 1,
  "fechaPublicacion": "1992-05-01",
  "precio": 4.99,
  "esPrimeraEdicion": false,
  "editorial": {
    "id": "d47c74f2-f103-4385-bdfe-8fa428000766",
    "nombre": "Image Comics Inc.",
    "paisOrigen": "Estados Unidos",
    "anioFundacion": 1992,
    "sitioWeb": "https://imagecomics.com",
    "activa": true
  }
}
```

### 12. Crear cómic con editorial inexistente (validación extra) → 400

```http
POST /comics
```

Cuerpo enviado:

```json
{
  "titulo": "Sin editorial",
  "editorial": {
    "id": "00000000-0000-0000-0000-000000000000"
  }
}
```

Respuesta (400):

```json
{
  "error": "No existe la editorial con id 00000000-0000-0000-0000-000000000000"
}
```

### 13. Eliminar editorial que tiene cómics (validación extra) → 409

```http
DELETE /editoriales/d47c74f2-f103-4385-bdfe-8fa428000766
```

Respuesta (409):

```json
{
  "error": "No se puede eliminar la editorial porque tiene cómics asociados"
}
```

### 14. Eliminar cómic → 204

```http
DELETE /comics/a1b56f72-b400-437c-a29b-2700a4033038
```

Respuesta (204):

_Sin cuerpo._

### 15. Eliminar cómic inexistente → 404

```http
DELETE /comics/a1b56f72-b400-437c-a29b-2700a4033038
```

Respuesta (404):

_Sin cuerpo._

### 16. Eliminar editorial → 204

```http
DELETE /editoriales/d47c74f2-f103-4385-bdfe-8fa428000766
```

Respuesta (204):

_Sin cuerpo._

### 17. Eliminar editorial inexistente → 404

```http
DELETE /editoriales/d47c74f2-f103-4385-bdfe-8fa428000766
```

Respuesta (404):

_Sin cuerpo._
