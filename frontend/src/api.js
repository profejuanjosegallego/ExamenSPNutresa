const BASE_URL = "http://localhost:8080/api";

async function request(ruta, opciones = {}) {
  const respuesta = await fetch(`${BASE_URL}${ruta}`, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!respuesta.ok) {
    throw new Error(`HTTP ${respuesta.status}`);
  }
  return respuesta.status === 204 ? null : respuesta.json();
}

export const api = {
  listar: (recurso) => request(`/${recurso}`),
  crear: (recurso, datos) =>
    request(`/${recurso}`, { method: "POST", body: JSON.stringify(datos) }),
  actualizar: (recurso, id, datos) =>
    request(`/${recurso}/${id}`, { method: "PUT", body: JSON.stringify(datos) }),
  eliminar: (recurso, id) => request(`/${recurso}/${id}`, { method: "DELETE" }),
};