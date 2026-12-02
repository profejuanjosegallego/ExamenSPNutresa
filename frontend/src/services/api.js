export const API_URL = 'http://localhost:8080/api';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new ApiError(
      'No se pudo conectar con el back-end en http://localhost:8080. Verifica que esté corriendo.',
      0
    );
  }

  if (!response.ok) {
    const msg =
      response.status === 404
        ? 'Error 404: el registro no existe (puede haber sido eliminado).'
        : `Error ${response.status}: el servidor no pudo completar la operación.`;
    throw new ApiError(msg, response.status);
  }
  if (response.status === 204) return null;
  return response.json();
}

const crud = (resource) => ({
  list: () => request(`/${resource}`),
  create: (data) => request(`/${resource}`, { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/${resource}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/${resource}/${id}`, { method: 'DELETE' }),
});

export const editorialesApi = crud('editoriales');
export const comicsApi = crud('comics');