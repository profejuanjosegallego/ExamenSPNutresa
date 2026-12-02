const API_URL = "http://localhost:8080/api/comics";

export const comicService = {
  async listar() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al listar cómics");
    return res.json();
  },

  async crear(comic) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(comic),
    });
    if (!res.ok) throw new Error("Error al crear cómic");
    return res.json();
  },

  async actualizar(id, comic) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(comic),
    });
    if (!res.ok) throw new Error("Error al actualizar cómic");
    return res.json();
  },

  async eliminar(id) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar cómic");
  },
};