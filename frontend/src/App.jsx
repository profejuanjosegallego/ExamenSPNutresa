import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:8080/api'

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
  editorialId: '',
}

const solicitar = async (url, opciones) => {
  const respuesta = await fetch(url, opciones)
  if (!respuesta.ok) {
    if (respuesta.status === 409) {
      throw new Error('No se puede eliminar una editorial que tiene cómics asociados.')
    }
    const detalle = await respuesta.text()
    throw new Error(detalle || `La solicitud falló (HTTP ${respuesta.status}).`)
  }
  return respuesta.status === 204 ? null : respuesta.json()
}

function App() {
  const [seccion, setSeccion] = useState('editoriales')
  const [editoriales, setEditoriales] = useState([])
  const [comics, setComics] = useState([])
  const [error, setError] = useState('')
  const [editorial, setEditorial] = useState(editorialInicial)
  const [comic, setComic] = useState(comicInicial)
  const [editandoEditorial, setEditandoEditorial] = useState(null)
  const [editandoComic, setEditandoComic] = useState(null)

  const cargarEditoriales = async () => {
    setEditoriales(await solicitar(`${API}/editoriales`))
  }

  const cargarComics = async () => {
    setComics(await solicitar(`${API}/comics`))
  }

  useEffect(() => {
    let cancelado = false
    const cargarDatosIniciales = async () => {
      try {
        const [editorialesCargadas, comicsCargados] = await Promise.all([
          solicitar(`${API}/editoriales`),
          solicitar(`${API}/comics`),
        ])
        if (!cancelado) {
          setEditoriales(editorialesCargadas)
          setComics(comicsCargados)
        }
      } catch (error) {
        if (!cancelado) setError(error.message)
      }
    }

    cargarDatosIniciales()
    return () => {
      cancelado = true
    }
  }, [])

  const guardarEditorial = async (event) => {
    event.preventDefault()
    setError('')
    const datos = {
      ...editorial,
      anioFundacion: Number(editorial.anioFundacion),
      activa: Boolean(editorial.activa),
    }
    try {
      await solicitar(
        editandoEditorial ? `${API}/editoriales/${editandoEditorial}` : `${API}/editoriales`,
        {
          method: editandoEditorial ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(datos),
        },
      )
      setEditorial(editorialInicial)
      setEditandoEditorial(null)
      await cargarEditoriales()
    } catch (error) {
      setError(error.message)
    }
  }

  const editarEditorial = (item) => {
    setEditorial({
      nombre: item.nombre,
      paisOrigen: item.paisOrigen,
      anioFundacion: item.anioFundacion,
      sitioWeb: item.sitioWeb,
      activa: item.activa,
    })
    setEditandoEditorial(item.id)
  }

  const eliminarEditorial = async (id) => {
    if (!window.confirm('¿Eliminar esta editorial?')) return
    setError('')
    try {
      await solicitar(`${API}/editoriales/${id}`, { method: 'DELETE' })
      await Promise.all([cargarEditoriales(), cargarComics()])
    } catch (error) {
      setError(error.message)
    }
  }

  const guardarComic = async (event) => {
    event.preventDefault()
    setError('')
    const datos = {
      titulo: comic.titulo,
      numeroEdicion: Number(comic.numeroEdicion),
      fechaPublicacion: comic.fechaPublicacion,
      precio: Number(comic.precio),
      esPrimeraEdicion: Boolean(comic.esPrimeraEdicion),
      editorial: { id: comic.editorialId },
    }
    try {
      await solicitar(
        editandoComic ? `${API}/comics/${editandoComic}` : `${API}/comics`,
        {
          method: editandoComic ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(datos),
        },
      )
      setComic(comicInicial)
      setEditandoComic(null)
      await cargarComics()
    } catch (error) {
      setError(error.message)
    }
  }

  const editarComic = (item) => {
    setComic({
      titulo: item.titulo,
      numeroEdicion: item.numeroEdicion,
      fechaPublicacion: item.fechaPublicacion,
      precio: item.precio,
      esPrimeraEdicion: item.esPrimeraEdicion,
      editorialId: item.editorial?.id || '',
    })
    setEditandoComic(item.id)
  }

  const eliminarComic = async (id) => {
    if (!window.confirm('¿Eliminar este cómic?')) return
    setError('')
    try {
      await solicitar(`${API}/comics/${id}`, { method: 'DELETE' })
      await cargarComics()
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <main>
      <h1>Universo Cómic</h1>
      <nav>
        <button className={seccion === 'editoriales' ? 'activo' : ''} onClick={() => setSeccion('editoriales')}>
          Editoriales
        </button>
        <button className={seccion === 'comics' ? 'activo' : ''} onClick={() => setSeccion('comics')}>
          Cómics
        </button>
      </nav>
      {error && <p className="error" role="alert">{error}</p>}

      {seccion === 'editoriales' ? (
        <section>
          <h2>{editandoEditorial ? 'Editar editorial' : 'Nueva editorial'}</h2>
          <form onSubmit={guardarEditorial}>
            <input required placeholder="Nombre" value={editorial.nombre}
              onChange={(event) => setEditorial({ ...editorial, nombre: event.target.value })} />
            <input required placeholder="País de origen" value={editorial.paisOrigen}
              onChange={(event) => setEditorial({ ...editorial, paisOrigen: event.target.value })} />
            <input required type="number" placeholder="Año de fundación" value={editorial.anioFundacion}
              onChange={(event) => setEditorial({ ...editorial, anioFundacion: event.target.value })} />
            <input required type="url" placeholder="Sitio web" value={editorial.sitioWeb}
              onChange={(event) => setEditorial({ ...editorial, sitioWeb: event.target.value })} />
            <label>
              Activa
              <input type="checkbox" checked={editorial.activa}
                onChange={(event) => setEditorial({ ...editorial, activa: event.target.checked })} />
            </label>
            <button type="submit">{editandoEditorial ? 'Actualizar' : 'Crear'}</button>
            {editandoEditorial && (
              <button type="button" onClick={() => { setEditorial(editorialInicial); setEditandoEditorial(null) }}>
                Cancelar
              </button>
            )}
          </form>

          <h2>Editoriales</h2>
          <div className="tabla">
            <table>
              <thead>
                <tr><th>Nombre</th><th>País</th><th>Fundación</th><th>Sitio web</th><th>Activa</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                {editoriales.map((item) => (
                  <tr key={item.id}>
                    <td>{item.nombre}</td><td>{item.paisOrigen}</td><td>{item.anioFundacion}</td>
                    <td>{item.sitioWeb}</td><td>{item.activa ? 'Sí' : 'No'}</td>
                    <td>
                      <button onClick={() => editarEditorial(item)}>Editar</button>
                      <button onClick={() => eliminarEditorial(item.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section>
          <h2>{editandoComic ? 'Editar cómic' : 'Nuevo cómic'}</h2>
          <form onSubmit={guardarComic}>
            <input required placeholder="Título" value={comic.titulo}
              onChange={(event) => setComic({ ...comic, titulo: event.target.value })} />
            <input required type="number" placeholder="Número de edición" value={comic.numeroEdicion}
              onChange={(event) => setComic({ ...comic, numeroEdicion: event.target.value })} />
            <input required type="date" value={comic.fechaPublicacion}
              onChange={(event) => setComic({ ...comic, fechaPublicacion: event.target.value })} />
            <input required type="number" step="0.01" placeholder="Precio" value={comic.precio}
              onChange={(event) => setComic({ ...comic, precio: event.target.value })} />
            <label>
              Primera edición
              <input type="checkbox" checked={comic.esPrimeraEdicion}
                onChange={(event) => setComic({ ...comic, esPrimeraEdicion: event.target.checked })} />
            </label>
            <select required value={comic.editorialId}
              onChange={(event) => setComic({ ...comic, editorialId: event.target.value })}>
              <option value="">Seleccione una editorial</option>
              {editoriales.map((item) => (
                <option key={item.id} value={item.id}>{item.nombre}</option>
              ))}
            </select>
            <button type="submit">{editandoComic ? 'Actualizar' : 'Crear'}</button>
            {editandoComic && (
              <button type="button" onClick={() => { setComic(comicInicial); setEditandoComic(null) }}>
                Cancelar
              </button>
            )}
          </form>

          <h2>Cómics</h2>
          <div className="tabla">
            <table>
              <thead>
                <tr><th>Título</th><th>Edición</th><th>Fecha</th><th>Precio</th><th>Primera edición</th><th>Editorial</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                {comics.map((item) => (
                  <tr key={item.id}>
                    <td>{item.titulo}</td><td>{item.numeroEdicion}</td><td>{item.fechaPublicacion}</td>
                    <td>{item.precio}</td><td>{item.esPrimeraEdicion ? 'Sí' : 'No'}</td>
                    <td>{item.editorial?.nombre || ''}</td>
                    <td>
                      <button onClick={() => editarComic(item)}>Editar</button>
                      <button onClick={() => eliminarComic(item.id)}>Eliminar</button>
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
