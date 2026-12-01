import { useEffect, useState } from "react";
import { api } from "../api";

const VACIO = {
  nombre: "",
  paisOrigen: "",
  anioFundacion: "",
  sitioWeb: "",
  activa: true,
};

export default function EditorialesPage() {
  const [editoriales, setEditoriales] = useState([]);
  const [form, setForm] = useState(VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState("");

  const cargar = async () => {
    try {
      setEditoriales(await api.listar("editoriales"));
      setError("");
    } catch (e) {
      setError("No se pudo cargar la lista: " + e.message);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const cancelar = () => {
    setForm(VACIO);
    setEditandoId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const datos = { ...form, anioFundacion: Number(form.anioFundacion) };
    try {
      if (editandoId) {
        await api.actualizar("editoriales", editandoId, datos);
      } else {
        await api.crear("editoriales", datos);
      }
      cancelar();
      cargar();
    } catch (err) {
      setError("No se pudo guardar: " + err.message);
    }
  };

  const editar = (ed) => {
    setEditandoId(ed.id);
    setForm({
      nombre: ed.nombre,
      paisOrigen: ed.paisOrigen,
      anioFundacion: ed.anioFundacion,
      sitioWeb: ed.sitioWeb,
      activa: ed.activa,
    });
  };

  const eliminar = async (ed) => {
    if (!window.confirm(`¿Eliminar la editorial "${ed.nombre}"?`)) return;
    try {
      await api.eliminar("editoriales", ed.id);
      cargar();
    } catch (err) {
      setError(
        "No se pudo eliminar (si tiene cómics asociados, elimínalos primero): " + err.message
      );
    }
  };

  return (
    <section>
      <h2>Editoriales</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="formulario">
        <h3>{editandoId ? "Editar editorial" : "Nueva editorial"}</h3>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
        <input name="paisOrigen" placeholder="País de origen" value={form.paisOrigen} onChange={handleChange} required />
        <input name="anioFundacion" type="number" placeholder="Año de fundación" value={form.anioFundacion} onChange={handleChange} required />
        <input name="sitioWeb" placeholder="Sitio web" value={form.sitioWeb} onChange={handleChange} required />
        <label>
          <input name="activa" type="checkbox" checked={form.activa} onChange={handleChange} /> Activa
        </label>
        <div>
          <button type="submit">{editandoId ? "Actualizar" : "Crear"}</button>
          {editandoId && (
            <button type="button" className="secundario" onClick={cancelar}>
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
            <th>Sitio web</th>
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
              <td>{ed.sitioWeb}</td>
              <td>{ed.activa ? "Sí" : "No"}</td>
              <td>
                <button onClick={() => editar(ed)}>Editar</button>
                <button className="peligro" onClick={() => eliminar(ed)}>Eliminar</button>
              </td>
            </tr>
          ))}
          {editoriales.length === 0 && (
            <tr>
              <td colSpan="6">No hay editoriales registradas.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}