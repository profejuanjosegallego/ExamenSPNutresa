const BASE_URL = 'http://localhost:8080/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`Error ${res.status} en ${path}`)
  return res.status === 204 ? null : res.json()
}

const crud = (recurso) => ({
  listar: () => request(`/${recurso}`),
  crear: (datos) => request(`/${recurso}`, { method: 'POST', body: JSON.stringify(datos) }),
  actualizar: (id, datos) => request(`/${recurso}/${id}`, { method: 'PUT', body: JSON.stringify(datos) }),
  eliminar: (id) => request(`/${recurso}/${id}`, { method: 'DELETE' }),
})

export const editorialesApi = crud('editoriales')
export const comicsApi = crud('comics')
