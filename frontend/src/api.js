// Funciones para consumir la API REST de Spring Boot con fetch.
const BASE_URL = 'http://localhost:8080/api';

async function peticion(ruta, opciones = {}) {
  const respuesta = await fetch(`${BASE_URL}${ruta}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones,
  });

  if (!respuesta.ok) {
    // El back-end devuelve { "error": "..." } en los 400 y 409
    let mensaje = `Error ${respuesta.status}`;
    try {
      const cuerpo = await respuesta.json();
      if (cuerpo.error) mensaje = cuerpo.error;
    } catch {
      // la respuesta no traía cuerpo (por ejemplo, un 404)
    }
    throw new Error(mensaje);
  }

  // 204 No Content no trae cuerpo
  return respuesta.status === 204 ? null : respuesta.json();
}

// Crea las 4 operaciones CRUD para un recurso, por ejemplo "/editoriales"
function crearCrud(recurso) {
  return {
    listar: () => peticion(recurso),
    crear: (datos) => peticion(recurso, { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      peticion(`${recurso}/${id}`, { method: 'PUT', body: JSON.stringify(datos) }),
    eliminar: (id) => peticion(`${recurso}/${id}`, { method: 'DELETE' }),
  };
}

export const editorialesApi = crearCrud('/editoriales');
export const comicsApi = crearCrud('/comics');
