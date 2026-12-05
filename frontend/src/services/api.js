// URL base del back-end (Spring Boot)
const BASE_URL = 'http://localhost:8080/api';

// Función genérica que hace la petición con fetch y maneja la respuesta.
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    // fetch solo falla así cuando no hay conexión con el servidor
    throw new Error('No se pudo conectar con la API. Revisa que el back-end esté encendido en el puerto 8080.');
  }

  if (!response.ok) {
    // Spring devuelve un JSON de error con el campo "message" (si existe).
    let message = `Error ${response.status}`;
    try {
      const error = await response.json();
      if (error.message) message = error.message;
    } catch {
      // la respuesta no traía JSON
    }
    throw new Error(message);
  }

  // DELETE responde 204 (sin contenido): no hay JSON que leer.
  if (response.status === 204) return null;
  return response.json();
}

// Crea las 5 operaciones CRUD para un recurso (/editoriales o /comics).
function crearCrud(recurso) {
  return {
    listar: () => request(recurso),
    buscarPorId: (id) => request(`${recurso}/${id}`),
    crear: (datos) => request(recurso, { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      request(`${recurso}/${id}`, { method: 'PUT', body: JSON.stringify(datos) }),
    eliminar: (id) => request(`${recurso}/${id}`, { method: 'DELETE' }),
  };
}

export const editorialesApi = crearCrud('/editoriales');
export const comicsApi = crearCrud('/comics');
