import { useState } from "react";
import { comicService } from "../services/comicService";

const ESTADO_INICIAL = {
  titulo: "",
  numeroEdicion: "",
  fechaPublicacion: "",
  precio: "",
  esPrimeraEdicion: false,
  editorialId: "",
};

export function ComicSection({ comics, editoriales, onRecargar }) {
  const [formulario, setFormulario] = useState(ESTADO_INICIAL);
  const [editandoId, setEditandoId] = useState(null);

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;
    setFormulario({
      ...formulario,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    const payload = {
      titulo: formulario.titulo,
      numeroEdicion: Number(formulario.numeroEdicion),
      fechaPublicacion: formulario.fechaPublicacion,
      precio: Number(formulario.precio),
      esPrimeraEdicion: formulario.esPrimeraEdicion,
      editorial: { id: formulario.editorialId },
    };

    if (editandoId) {
      await comicService.actualizar(editandoId, payload);
    } else {
      await comicService.crear(payload);
    }

    setFormulario(ESTADO_INICIAL);
    setEditandoId(null);
    onRecargar();
  };

  const iniciarEdicion = (comic) => {
    setEditandoId(comic.id);
    setFormulario({
      titulo: comic.titulo,
      numeroEdicion: comic.numeroEdicion,
      fechaPublicacion: comic.fechaPublicacion,
      precio: comic.precio,
      esPrimeraEdicion: comic.esPrimeraEdicion,
      editorialId: comic.editorial?.id || "",
    });
  };

  const manejarEliminar = async (id, titulo) => {
    if (window.confirm(`¿Seguro que deseas eliminar el cómic "${titulo}"?`)) {
      await comicService.eliminar(id);
      onRecargar();
    }
  };

  return (
    <section className="card">
      <h2>{editandoId ? "Editar Cómic" : "Nuevo Cómic"}</h2>
      <form onSubmit={manejarEnvio} className="form-grid">
        <input
          name="titulo"
          placeholder="Título (ej. Batman: Year One)"
          value={formulario.titulo}
          onChange={manejarCambio}
          required
        />
        <input
          name="numeroEdicion"
          type="number"
          placeholder="Número de edición"
          value={formulario.numeroEdicion}
          onChange={manejarCambio}
          required
        />
        <input
          name="fechaPublicacion"
          type="date"
          value={formulario.fechaPublicacion}
          onChange={manejarCambio}
          required
        />
        <input
          name="precio"
          type="number"
          step="0.01"
          placeholder="Precio"
          value={formulario.precio}
          onChange={manejarCambio}
          required
        />
        <select
          name="editorialId"
          value={formulario.editorialId}
          onChange={manejarCambio}
          required
        >
          <option value="">-- Selecciona una editorial --</option>
          {editoriales.map((ed) => (
            <option key={ed.id} value={ed.id}>
              {ed.nombre}
            </option>
          ))}
        </select>
        <label className="checkbox-label">
          <input
            name="esPrimeraEdicion"
            type="checkbox"
            checked={formulario.esPrimeraEdicion}
            onChange={manejarCambio}
          />
          Primera Edición
        </label>
        <div className="form-actions">
          <button type="submit">{editandoId ? "Actualizar" : "Guardar"}</button>
          {editandoId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setEditandoId(null);
                setFormulario(ESTADO_INICIAL);
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Edición</th>
            <th>Publicación</th>
            <th>Precio</th>
            <th>1ra Edición</th>
            <th>Editorial</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {comics.map((c) => (
            <tr key={c.id}>
              <td>{c.titulo}</td>
              <td>#{c.numeroEdicion}</td>
              <td>{c.fechaPublicacion}</td>
              <td>${c.precio}</td>
              <td>{c.esPrimeraEdicion ? "Sí" : "No"}</td>
              <td>{c.editorial ? c.editorial.nombre : "Sin editorial"}</td>
              <td>
                <button onClick={() => iniciarEdicion(c)}>Editar</button>
                <button
                  className="btn-danger"
                  onClick={() => manejarEliminar(c.id, c.titulo)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}