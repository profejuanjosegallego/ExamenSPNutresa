import { useEffect, useState } from 'react'
import { editorialesApi } from '../api.js'

const VACIO = { nombre: '', paisOrigen: '', anioFundacion: '', sitioWeb: '', activa: true }

export default function Editoriales() {
  const [editoriales, setEditoriales] = useState([])
  const [form, setForm] = useState(VACIO)
  const [editandoId, setEditandoId] = useState(null)
  const [error, setError] = useState('')

  const cargar = () =>
    editorialesApi.listar().then(setEditoriales).catch((e) => setError(e.message))

  useEffect(() => { cargar() }, [])

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const guardar = async (e) => {
    e.preventDefault()
    setError('')
    const datos = { ...form, anioFundacion: Number(form.anioFundacion) }
    try {
      if (editandoId) await editorialesApi.actualizar(editandoId, datos)
      else await editorialesApi.crear(datos)
      cancelar()
      cargar()
    } catch (err) {
      setError(err.message)
    }
  }

  const editar = (ed) => {
    setEditandoId(ed.id)
    setForm({
      nombre: ed.nombre ?? '',
      paisOrigen: ed.paisOrigen ?? '',
      anioFundacion: ed.anioFundacion ?? '',
      sitioWeb: ed.sitioWeb ?? '',
      activa: !!ed.activa,
    })
  }

  const cancelar = () => {
    setEditandoId(null)
    setForm(VACIO)
  }

  const eliminar = async (ed) => {
    if (!window.confirm(`¿Eliminar la editorial "${ed.nombre}"? También se borrarán sus cómics.`)) return
    try {
      await editorialesApi.eliminar(ed.id)
      cargar()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section>
      <h2>Editoriales</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={guardar}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={cambiar} required />
        <input name="paisOrigen" placeholder="País de origen" value={form.paisOrigen} onChange={cambiar} required />
        <input name="anioFundacion" type="number" placeholder="Año de fundación" value={form.anioFundacion} onChange={cambiar} required />
        <input name="sitioWeb" placeholder="Sitio web" value={form.sitioWeb} onChange={cambiar} />
        <label>
          <input name="activa" type="checkbox" checked={form.activa} onChange={cambiar} /> Activa
        </label>
        <button type="submit">{editandoId ? 'Actualizar' : 'Crear'}</button>
        {editandoId && <button type="button" onClick={cancelar}>Cancelar</button>}
      </form>

      <table>
        <thead>
          <tr>
            <th>Nombre</th><th>País</th><th>Año</th><th>Sitio web</th><th>Activa</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {editoriales.map((ed) => (
            <tr key={ed.id}>
              <td>{ed.nombre}</td>
              <td>{ed.paisOrigen}</td>
              <td>{ed.anioFundacion}</td>
              <td>{ed.sitioWeb}</td>
              <td>{ed.activa ? 'Sí' : 'No'}</td>
              <td>
                <button onClick={() => editar(ed)}>Editar</button>
                <button className="danger" onClick={() => eliminar(ed)}>Eliminar</button>
              </td>
            </tr>
          ))}
          {editoriales.length === 0 && (
            <tr><td colSpan="6">No hay editoriales todavía.</td></tr>
          )}
        </tbody>
      </table>
    </section>
  )
}
