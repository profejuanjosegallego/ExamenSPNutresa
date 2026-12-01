import { useEffect, useState } from 'react'
import { comicsApi, editorialesApi } from '../api.js'

const VACIO = {
  titulo: '',
  numeroEdicion: '',
  fechaPublicacion: '',
  precio: '',
  esPrimeraEdicion: false,
  editorialId: '',
}

export default function Comics() {
  const [comics, setComics] = useState([])
  const [editoriales, setEditoriales] = useState([])
  const [form, setForm] = useState(VACIO)
  const [editandoId, setEditandoId] = useState(null)
  const [error, setError] = useState('')

  const cargar = () =>
    comicsApi.listar().then(setComics).catch((e) => setError(e.message))

  useEffect(() => {
    cargar()
    editorialesApi.listar().then(setEditoriales).catch((e) => setError(e.message))
  }, [])

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const guardar = async (e) => {
    e.preventDefault()
    setError('')
    const datos = {
      titulo: form.titulo,
      numeroEdicion: Number(form.numeroEdicion),
      fechaPublicacion: form.fechaPublicacion,
      precio: Number(form.precio),
      esPrimeraEdicion: form.esPrimeraEdicion,
      editorial: { id: form.editorialId },
    }
    try {
      if (editandoId) await comicsApi.actualizar(editandoId, datos)
      else await comicsApi.crear(datos)
      cancelar()
      cargar()
    } catch (err) {
      setError(err.message)
    }
  }

  const editar = (c) => {
    setEditandoId(c.id)
    setForm({
      titulo: c.titulo ?? '',
      numeroEdicion: c.numeroEdicion ?? '',
      fechaPublicacion: c.fechaPublicacion ?? '',
      precio: c.precio ?? '',
      esPrimeraEdicion: !!c.esPrimeraEdicion,
      editorialId: c.editorial?.id ?? '',
    })
  }

  const cancelar = () => {
    setEditandoId(null)
    setForm(VACIO)
  }

  const eliminar = async (c) => {
    if (!window.confirm(`¿Eliminar el cómic "${c.titulo}"?`)) return
    try {
      await comicsApi.eliminar(c.id)
      cargar()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section>
      <h2>Cómics</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={guardar}>
        <input name="titulo" placeholder="Título" value={form.titulo} onChange={cambiar} required />
        <input name="numeroEdicion" type="number" placeholder="N.º de edición" value={form.numeroEdicion} onChange={cambiar} required />
        <input name="fechaPublicacion" type="date" value={form.fechaPublicacion} onChange={cambiar} required />
        <input name="precio" type="number" step="0.01" placeholder="Precio" value={form.precio} onChange={cambiar} required />
        <label>
          <input name="esPrimeraEdicion" type="checkbox" checked={form.esPrimeraEdicion} onChange={cambiar} /> Primera edición
        </label>
        <select name="editorialId" value={form.editorialId} onChange={cambiar} required>
          <option value="">-- Selecciona una editorial --</option>
          {editoriales.map((ed) => (
            <option key={ed.id} value={ed.id}>{ed.nombre}</option>
          ))}
        </select>
        <button type="submit">{editandoId ? 'Actualizar' : 'Crear'}</button>
        {editandoId && <button type="button" onClick={cancelar}>Cancelar</button>}
      </form>

      <table>
        <thead>
          <tr>
            <th>Título</th><th>Edición</th><th>Publicación</th><th>Precio</th>
            <th>1.ª edición</th><th>Editorial</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {comics.map((c) => (
            <tr key={c.id}>
              <td>{c.titulo}</td>
              <td>{c.numeroEdicion}</td>
              <td>{c.fechaPublicacion}</td>
              <td>${c.precio}</td>
              <td>{c.esPrimeraEdicion ? 'Sí' : 'No'}</td>
              <td>{c.editorial?.nombre}</td>
              <td>
                <button onClick={() => editar(c)}>Editar</button>
                <button className="danger" onClick={() => eliminar(c)}>Eliminar</button>
              </td>
            </tr>
          ))}
          {comics.length === 0 && (
            <tr><td colSpan="7">No hay cómics todavía.</td></tr>
          )}
        </tbody>
      </table>
    </section>
  )
}
