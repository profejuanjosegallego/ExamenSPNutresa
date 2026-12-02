import { useState } from "react";
import { editorialService } from "../services/editorialService";

const ESTADO_INICIAL = {
  nombre: "",
  paisOrigen: "",
  anioFundacion: "",
  sitioWeb: "",
  activa: true,
};

export function EditorialSection({ editoriales, onRecargar }) {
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
      ...formulario,
      anioFundacion: Number(formulario.anioFundacion),
    };

    if (editandoId) {
      await editorialService.actualizar(editandoId, payload);
    } else {
      await editorialService.crear(payload);
    }

    setFormulario(ESTADO_INICIAL);
    setEditandoId(null);
    onRecargar();
  };

  const iniciarEdicion = (editorial) => {
    setEditandoId(editorial.id);
    setFormulario({
      nombre: editorial.nombre,
      paisOrigen: editorial.paisOrigen,
      anioFundacion: editorial.anioFundacion,
      sitioWeb: editorial.sitioWeb,
      activa: editorial.activa,
    });
  };

  const manejarEliminar = async (id, nombre) => {
    if (window.confirm(`¿Seguro que deseas eliminar la editorial "${nombre}"?`)) {
      await editorialService.eliminar(id);
      onRecargar();
    }
  };

  return (
    <section className="card">
      <h2>{editandoId ? "Editar Editorial" : "Nueva Editorial"}</h2>
      <form onSubmit={manejarEnvio} className="form-grid">
        <input
          name="nombre"
          placeholder="Nombre (ej. DC Comics)"
          value={formulario.nombre}
          onChange={manejarCambio}
          required
        />
        <input
          name="paisOrigen"
          placeholder="País de origen"
          value={formulario.paisOrigen}
          onChange={manejarCambio}
          required
        />
        <input
          name="anioFundacion"
          type="number"
          placeholder="Año de fundación"
          value={formulario.anioFundacion}
          onChange={manejarCambio}
          required
        />
        <input
          name="sitioWeb"
          placeholder="Sitio web (https://...)"
          value={formulario.sitioWeb}
          onChange={manejarCambio}
          required
        />
        <label className="checkbox-label">
          <input
            name="activa"
            type="checkbox"
            checked={formulario.activa}
            onChange={manejarCambio}
          />
          Activa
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
            <th>Nombre</th>
            <th>País</th>
            <th>Año</th>
            <th>Sitio Web</th>
            <th>Activa</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {editoriales.map((ed) => (
            <tr key={ed.id}>
              <td>{ed.nombre}</td>
              <td>{ed.paisOrigen}</td>
              <td>{ed.anioFundacion}</td>
              <td>
                <a href={ed.sitioWeb} target="_blank" rel="noreferrer">
                  {ed.sitioWeb}
                </a>
              </td>
              <td>{ed.activa ? "Sí" : "No"}</td>
              <td>
                <button onClick={() => iniciarEdicion(ed)}>Editar</button>
                <button
                  className="btn-danger"
                  onClick={() => manejarEliminar(ed.id, ed.nombre)}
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