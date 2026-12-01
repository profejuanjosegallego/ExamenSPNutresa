import { useEffect, useState } from "react";
import { api } from "../api";

const VACIO = {
  titulo: "",
  numeroEdicion: "",
  fechaPublicacion: "",
  precio: "",
  esPrimeraEdicion: false,
  editorialId: "",
};

export default function ComicsPage() {
  const [comics, setComics] = useState([]);
  const [editoriales, setEditoriales] = useState([]);
  const [form, setForm] = useState(VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState("");

  const cargar = async () => {
    try {
      const [listaComics, listaEditoriales] = await Promise.all([
        api.listar("comics"),
        api.listar("editoriales"),
      ]);
      setComics(listaComics);
      setEditoriales(listaEditoriales);
      setError("");
    } catch (e) {
      setError("No se pudo cargar la información: " + e.message);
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
    const datos = {
      titulo: form.titulo,
      numeroEdicion: Number(form.numeroEdicion),
      fechaPublicacion: form.fechaPublicacion,
      precio: Number(form.precio),
      esPrimeraEdicion: form.esPrimeraEdicion,
      editorial: { id: form.editorialId },
    };
    try {
      if (editandoId) {
        await api.actualizar("comics", editandoId, datos);
      } else {
        await api.crear("comics", datos);
      }
      cancelar();
      cargar();
    } catch (err) {
      setError("No se pudo guardar: " + err.message);
    }
  };

  const editar = (c) => {
    setEditandoId(c.id);
    setForm({
      titulo: c.titulo,
      numeroEdicion: c.numeroEdicion,
      fechaPublicacion: c.fechaPublicacion,
      precio: c.precio,
      esPrimeraEdicion: c.esPrimeraEdicion,
      editorialId: c.editorial ? c.editorial.id : "",
    });
  };

  const eliminar = async (c) => {
    if (!window.confirm(`¿Eliminar el cómic "${c.titulo}"?`)) return;
    try {
      await api.eliminar("comics", c.id);
      cargar();
    } catch (err) {
      setError("No se pudo eliminar: " + err.message);
    }
  };

  return (
    <section>
      <h2>Cómics</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="formulario">
        <h3>{editandoId ? "Editar cómic" : "Nuevo cómic"}</h3>
        <input name="titulo" placeholder="Título" value={form.titulo} onChange={handleChange} required />
        <input name="numeroEdicion" type="number" placeholder="Número de edición" value={form.numeroEdicion} onChange={handleChange} required />
        <input name="fechaPublicacion" type="date" value={form.fechaPublicacion} onChange={handleChange} required />
        <input name="precio" type="number" step="0.01" placeholder="Precio" value={form.precio} onChange={handleChange} required />
        <label>
          <input name="esPrimeraEdicion" type="checkbox" checked={form.esPrimeraEdicion} onChange={handleChange} /> Es primera edición
        </label>

        <select name="editorialId" value={form.editorialId} onChange={handleChange} required>
          <option value="">-- Selecciona una editorial --</option>
          {editoriales.map((ed) => (
            <option key={ed.id} value={ed.id}>
              {ed.nombre}
            </option>
          ))}
        </select>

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
            <th>Título</th>
            <th>N.º edición</th>
            <th>Fecha</th>
            <th>Precio</th>
            <th>1.ª edición</th>
            <th>Editorial</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {comics.map((c) => (
            <tr key={c.id}>
              <td>{c.titulo}</td>
              <td>{c.numeroEdicion}</td>
              <td>{c.fechaPublicacion}</td>
              <td>${c.precio}</td>
              <td>{c.esPrimeraEdicion ? "Sí" : "No"}</td>
              <td>{c.editorial ? c.editorial.nombre : "—"}</td>
              <td>
                <button onClick={() => editar(c)}>Editar</button>
                <button className="peligro" onClick={() => eliminar(c)}>Eliminar</button>
              </td>
            </tr>
          ))}
          {comics.length === 0 && (
            <tr>
              <td colSpan="7">No hay cómics registrados.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}