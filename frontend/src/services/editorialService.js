const API_URL = "http://localhost:8080/api/editoriales";

export const editorialService = {
  async listar() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al listar editoriales");
    return res.json();
  },

  async crear(editorial) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editorial),
    });
    if (!res.ok) throw new Error("Error al crear editorial");
    return res.json();
  },

  async actualizar(id, editorial) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editorial),
    });
    if (!res.ok) throw new Error("Error al actualizar editorial");
    return res.json();
  },

  async eliminar(id) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar editorial");
  },
};