import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:8080/api'

const editorialInicial = {
  nombre: '',
  paisOrigen: '',
  anioFundacion: '',
  sitioWeb: '',
  activa: true,
}

const comicInicial = {
  titulo: '',
  numeroEdicion: '',
  fechaPublicacion: '',
  precio: '',
  esPrimeraEdicion: true,
  editorial: { id: '' },
}

function App() {
  const [seccion, setSeccion] = useState('editoriales')
  const [editoriales, setEditoriales] = useState([])
  const [comics, setComics] = useState([])
  const [editorialForm, setEditorialForm] = useState(editorialInicial)
  const [comicForm, setComicForm] = useState(comicInicial)
  const [editandoEditorial, setEditandoEditorial] = useState(null)
  const [editandoComic, setEditandoComic] = useState(null)
  const [mensaje, setMensaje] = useState('')

  const cargarEditoriales = async () => {
    const respuesta = await fetch(`${API_URL}/editoriales`)
    if (!respuesta.ok) throw new Error('No se pudieron cargar las editoriales')
    setEditoriales(await respuesta.json())
  }

  const cargarComics = async () => {
    const respuesta = await fetch(`${API_URL}/comics`)
    if (!respuesta.ok) throw new Error('No se pudieron cargar los cómics')
    setComics(await respuesta.json())
  }

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- carga inicial de datos externos
    Promise.all([cargarEditoriales(), cargarComics()]).catch((error) => {
      setMensaje(error.message)
    })
  }, [])

  const actualizarEditorial = (campo, valor) => {
    setEditorialForm((actual) => ({ ...actual, [campo]: valor }))
  }

  const guardarEditorial = async (event) => {
    event.preventDefault()
    const metodo = editandoEditorial ? 'PUT' : 'POST'
    const ruta = editandoEditorial
      ? `${API_URL}/editoriales/${editandoEditorial}`
      : `${API_URL}/editoriales`

    try {
      const respuesta = await fetch(ruta, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...editorialForm,
          anioFundacion: Number(editorialForm.anioFundacion),
        }),
      })
      if (!respuesta.ok) throw new Error('No se pudo guardar la editorial')
      setEditorialForm(editorialInicial)
      setEditandoEditorial(null)
      await Promise.all([cargarEditoriales(), cargarComics()])
      setMensaje('Editorial guardada correctamente')
    } catch (error) {
      setMensaje(error.message)
    }
  }

  const editarEditorial = (editorial) => {
    setEditandoEditorial(editorial.id)
    setEditorialForm({
      nombre: editorial.nombre,
      paisOrigen: editorial.paisOrigen,
      anioFundacion: editorial.anioFundacion,
      sitioWeb: editorial.sitioWeb,
      activa: editorial.activa,
    })
  }

  const eliminarEditorial = async (id) => {
    if (!window.confirm('¿Eliminar esta editorial?')) return
    try {
      const respuesta = await fetch(`${API_URL}/editoriales/${id}`, { method: 'DELETE' })
      if (!respuesta.ok) throw new Error('No se pudo eliminar la editorial')
      await Promise.all([cargarEditoriales(), cargarComics()])
      setMensaje('Editorial eliminada correctamente')
    } catch (error) {
      setMensaje(error.message)
    }
  }

  const actualizarComic = (campo, valor) => {
    setComicForm((actual) => ({ ...actual, [campo]: valor }))
  }

  const guardarComic = async (event) => {
    event.preventDefault()
    const metodo = editandoComic ? 'PUT' : 'POST'
    const ruta = editandoComic ? `${API_URL}/comics/${editandoComic}` : `${API_URL}/comics`

    try {
      const respuesta = await fetch(ruta, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...comicForm,
          numeroEdicion: Number(comicForm.numeroEdicion),
          precio: Number(comicForm.precio),
          editorial: { id: comicForm.editorial.id },
        }),
      })
      if (!respuesta.ok) throw new Error('No se pudo guardar el cómic')
      setComicForm(comicInicial)
      setEditandoComic(null)
      await cargarComics()
      setMensaje('Cómic guardado correctamente')
    } catch (error) {
      setMensaje(error.message)
    }
  }

  const editarComic = (comic) => {
    setEditandoComic(comic.id)
    setComicForm({
      titulo: comic.titulo,
      numeroEdicion: comic.numeroEdicion,
      fechaPublicacion: comic.fechaPublicacion,
      precio: comic.precio,
      esPrimeraEdicion: comic.esPrimeraEdicion,
      editorial: { id: comic.editorial?.id || '' },
    })
  }

  const eliminarComic = async (id) => {
    if (!window.confirm('¿Eliminar este cómic?')) return
    try {
      const respuesta = await fetch(`${API_URL}/comics/${id}`, { method: 'DELETE' })
      if (!respuesta.ok) throw new Error('No se pudo eliminar el cómic')
      await cargarComics()
      setMensaje('Cómic eliminado correctamente')
    } catch (error) {
      setMensaje(error.message)
    }
  }

  return (
    <main className="app">
      <header>
        <h1>Universo Cómic</h1>
        <nav>
          <button
            className={seccion === 'editoriales' ? 'activo' : ''}
            onClick={() => setSeccion('editoriales')}
          >
            Editoriales
          </button>
          <button
            className={seccion === 'comics' ? 'activo' : ''}
            onClick={() => setSeccion('comics')}
          >
            Cómics
          </button>
        </nav>
      </header>

      {mensaje && <p className="mensaje">{mensaje}</p>}

      {seccion === 'editoriales' && (
        <section className="seccion">
          <h2>{editandoEditorial ? 'Editar editorial' : 'Nueva editorial'}</h2>
          <form className="formulario" onSubmit={guardarEditorial}>
            <input
              required
              placeholder="Nombre"
              value={editorialForm.nombre}
              onChange={(event) => actualizarEditorial('nombre', event.target.value)}
            />
            <input
              required
              placeholder="País de origen"
              value={editorialForm.paisOrigen}
              onChange={(event) => actualizarEditorial('paisOrigen', event.target.value)}
            />
            <input
              required
              type="number"
              placeholder="Año de fundación"
              value={editorialForm.anioFundacion}
              onChange={(event) => actualizarEditorial('anioFundacion', event.target.value)}
            />
            <input
              required
              type="url"
              placeholder="Sitio web"
              value={editorialForm.sitioWeb}
              onChange={(event) => actualizarEditorial('sitioWeb', event.target.value)}
            />
            <label className="check">
              <input
                type="checkbox"
                checked={editorialForm.activa}
                onChange={(event) => actualizarEditorial('activa', event.target.checked)}
              />
              Activa
            </label>
            <button type="submit">{editandoEditorial ? 'Actualizar' : 'Crear'}</button>
            {editandoEditorial && (
              <button
                type="button"
                className="secundario"
                onClick={() => {
                  setEditandoEditorial(null)
                  setEditorialForm(editorialInicial)
                }}
              >
                Cancelar
              </button>
            )}
          </form>

          <h2>Listado de editoriales</h2>
          <div className="tabla-contenedor">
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
                {editoriales.map((editorial) => (
                  <tr key={editorial.id}>
                    <td>{editorial.nombre}</td>
                    <td>{editorial.paisOrigen}</td>
                    <td>{editorial.anioFundacion}</td>
                    <td>{editorial.sitioWeb}</td>
                    <td>{editorial.activa ? 'Sí' : 'No'}</td>
                    <td>
                      <button onClick={() => editarEditorial(editorial)}>Editar</button>
                      <button className="peligro" onClick={() => eliminarEditorial(editorial.id)}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {seccion === 'comics' && (
        <section className="seccion">
          <h2>{editandoComic ? 'Editar cómic' : 'Nuevo cómic'}</h2>
          <form className="formulario" onSubmit={guardarComic}>
            <input
              required
              placeholder="Título"
              value={comicForm.titulo}
              onChange={(event) => actualizarComic('titulo', event.target.value)}
            />
            <input
              required
              type="number"
              placeholder="Número de edición"
              value={comicForm.numeroEdicion}
              onChange={(event) => actualizarComic('numeroEdicion', event.target.value)}
            />
            <input
              required
              type="date"
              value={comicForm.fechaPublicacion}
              onChange={(event) => actualizarComic('fechaPublicacion', event.target.value)}
            />
            <input
              required
              type="number"
              step="0.01"
              placeholder="Precio"
              value={comicForm.precio}
              onChange={(event) => actualizarComic('precio', event.target.value)}
            />
            <label className="check">
              <input
                type="checkbox"
                checked={comicForm.esPrimeraEdicion}
                onChange={(event) => actualizarComic('esPrimeraEdicion', event.target.checked)}
              />
              Primera edición
            </label>
            {editoriales.length === 0 && (
              <p className="editorial-vacia">
                No hay editoriales para seleccionar.{' '}
                <button
                  type="button"
                  onClick={() => setSeccion('editoriales')}
                >
                  Crea una editorial primero.
                </button>
              </p>
            )}
            <select
              required
              disabled={editoriales.length === 0}
              value={comicForm.editorial.id}
              onChange={(event) =>
                setComicForm((actual) => ({
                  ...actual,
                  editorial: { id: event.target.value },
                }))
              }
            >
              <option value="">
                {editoriales.length === 0
                  ? 'No hay editoriales disponibles'
                  : 'Seleccione una editorial'}
              </option>
              {editoriales.map((editorial) => (
                <option key={editorial.id} value={editorial.id}>
                  {editorial.nombre}
                </option>
              ))}
            </select>
            <button type="submit" disabled={editoriales.length === 0}>
              {editandoComic ? 'Actualizar' : 'Crear'}
            </button>
            {editandoComic && (
              <button
                type="button"
                className="secundario"
                onClick={() => {
                  setEditandoComic(null)
                  setComicForm(comicInicial)
                }}
              >
                Cancelar
              </button>
            )}
          </form>

          <h2>Listado de cómics</h2>
          <div className="tabla-contenedor">
            <table>
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Edición</th>
                  <th>Fecha</th>
                  <th>Precio</th>
                  <th>Primera edición</th>
                  <th>Editorial</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {comics.map((comic) => (
                  <tr key={comic.id}>
                    <td>{comic.titulo}</td>
                    <td>{comic.numeroEdicion}</td>
                    <td>{comic.fechaPublicacion}</td>
                    <td>${comic.precio}</td>
                    <td>{comic.esPrimeraEdicion ? 'Sí' : 'No'}</td>
                    <td>{comic.editorial?.nombre || '-'}</td>
                    <td>
                      <button onClick={() => editarComic(comic)}>Editar</button>
                      <button className="peligro" onClick={() => eliminarComic(comic.id)}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  )
}

export default App
