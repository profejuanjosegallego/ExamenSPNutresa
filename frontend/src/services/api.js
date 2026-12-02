const BASE_URL = 'http://localhost:8080/api';

async function manejarRespuesta(res) {
  if (!res.ok) {
    const texto = await res.text();
    throw new Error(texto || `Error HTTP ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const editorialesApi = {
  listar: async () => {
    const res = await fetch(`${BASE_URL}/editoriales`);
    return manejarRespuesta(res);
  },
  crear: async (data) => {
    const res = await fetch(`${BASE_URL}/editoriales`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return manejarRespuesta(res);
  },
  actualizar: async (id, data) => {
    const res = await fetch(`${BASE_URL}/editoriales/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return manejarRespuesta(res);
  },
  eliminar: async (id) => {
    const res = await fetch(`${BASE_URL}/editoriales/${id}`, {
      method: 'DELETE',
    });
    return manejarRespuesta(res);
  },
};

export const comicsApi = {
  listar: async () => {
    const res = await fetch(`${BASE_URL}/comics`);
    return manejarRespuesta(res);
  },
  crear: async (data) => {
    const res = await fetch(`${BASE_URL}/comics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return manejarRespuesta(res);
  },
  actualizar: async (id, data) => {
    const res = await fetch(`${BASE_URL}/comics/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return manejarRespuesta(res);
  },
  eliminar: async (id) => {
    const res = await fetch(`${BASE_URL}/comics/${id}`, {
      method: 'DELETE',
    });
    return manejarRespuesta(res);
  },
};
