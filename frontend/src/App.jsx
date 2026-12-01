import React, { useEffect, useState } from 'react';

const API = 'http://localhost:8080/api';

const vacioEditorial = {
  nombre: '',
  paisOrigen: '',
  anioFundacion: '',
  sitioWeb: '',
  activa: true,
};

const vacioComic = {
  titulo: '',
  numeroEdicion: '',
  fechaPublicacion: '',
  precio: '',
  esPrimeraEdicion: false,
  editorial: { id: '' },
};

function App() {
  const [seccion, setSeccion] = useState('editoriales');
  const [editoriales, setEditoriales] = useState([]);
  const [comics, setComics] = useState([]);
  const [formEditorial, setFormEditorial] = useState(vacioEditorial);
  const [formComic, setFormComic] = useState(vacioComic);
  const [editandoEditorial, setEditandoEditorial] = useState(null);
  const [editandoComic, setEditandoComic] = useState(null);
  const [error, setError] = useState('');

  async function cargarEditoriales() {
    const respuesta = await fetch(`${API}/editoriales`);
    if (!respuesta.ok) throw new Error('No se pudieron cargar las editoriales');
    setEditoriales(await respuesta.json());
  }

  async function cargarComics() {
    const respuesta = await fetch(`${API}/comics`);
    if (!respuesta.ok) throw new Error('No se pudieron cargar los cómics');
    setComics(await respuesta.json());
  }

  async function cargarDatos() {
    setError('');
    try {
      await Promise.all([cargarEditoriales(), cargarComics()]);
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  async function guardarEditorial(e) {
    e.preventDefault();
    setError('');
    const datos = { ...formEditorial, anioFundacion: Number(formEditorial.anioFundacion) };
    const ruta = editandoEditorial ? `${API}/editoriales/${editandoEditorial}` : `${API}/editoriales`;
    const respuesta = await fetch(ruta, {
      method: editandoEditorial ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    if (!respuesta.ok) {
      setError('No se pudo guardar la editorial');
      return;
    }
    setFormEditorial(vacioEditorial);
    setEditandoEditorial(null);
    await cargarEditoriales();
  }

  function editarEditorial(editorial) {
    setFormEditorial({
      nombre: editorial.nombre,
      paisOrigen: editorial.paisOrigen,
      anioFundacion: editorial.anioFundacion,
      sitioWeb: editorial.sitioWeb,
      activa: editorial.activa,
    });
    setEditandoEditorial(editorial.id);
  }

  async function eliminarEditorial(id) {
    if (!window.confirm('¿Eliminar esta editorial?')) return;
    const respuesta = await fetch(`${API}/editoriales/${id}`, { method: 'DELETE' });
    if (!respuesta.ok) {
      setError('No se pudo eliminar la editorial');
      return;
    }
    await cargarDatos();
  }

  async function guardarComic(e) {
    e.preventDefault();
    setError('');
    const datos = {
      ...formComic,
      numeroEdicion: Number(formComic.numeroEdicion),
      precio: Number(formComic.precio),
    };
    const ruta = editandoComic ? `${API}/comics/${editandoComic}` : `${API}/comics`;
    const respuesta = await fetch(ruta, {
      method: editandoComic ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    if (!respuesta.ok) {
      setError('No se pudo guardar el cómic. Verifique que exista la editorial.');
      return;
    }
    setFormComic(vacioComic);
    setEditandoComic(null);
    await cargarComics();
  }

  function editarComic(comic) {
    setFormComic({
      titulo: comic.titulo,
      numeroEdicion: comic.numeroEdicion,
      fechaPublicacion: comic.fechaPublicacion,
      precio: comic.precio,
      esPrimeraEdicion: comic.esPrimeraEdicion,
      editorial: { id: comic.editorial?.id || '' },
    });
    setEditandoComic(comic.id);
  }

  async function eliminarComic(id) {
    if (!window.confirm('¿Eliminar este cómic?')) return;
    const respuesta = await fetch(`${API}/comics/${id}`, { method: 'DELETE' });
    if (!respuesta.ok) {
      setError('No se pudo eliminar el cómic');
      return;
    }
    await cargarComics();
  }

  return (
    <main>
      <h1>Universo Cómic</h1>
      <nav>
        <button className={seccion === 'editoriales' ? 'active' : ''} onClick={() => setSeccion('editoriales')}>
          Editoriales
        </button>
        <button className={seccion === 'comics' ? 'active' : ''} onClick={() => setSeccion('comics')}>
          Cómics
        </button>
      </nav>
      {error && <p className="error">{error}</p>}

      {seccion === 'editoriales' ? (
        <section>
          <h2>Editoriales</h2>
          <form onSubmit={guardarEditorial}>
            <input required placeholder="Nombre" value={formEditorial.nombre}
              onChange={(e) => setFormEditorial({ ...formEditorial, nombre: e.target.value })} />
            <input required placeholder="País de origen" value={formEditorial.paisOrigen}
              onChange={(e) => setFormEditorial({ ...formEditorial, paisOrigen: e.target.value })} />
            <input required type="number" placeholder="Año de fundación" value={formEditorial.anioFundacion}
              onChange={(e) => setFormEditorial({ ...formEditorial, anioFundacion: e.target.value })} />
            <input required type="url" placeholder="Sitio web" value={formEditorial.sitioWeb}
              onChange={(e) => setFormEditorial({ ...formEditorial, sitioWeb: e.target.value })} />
            <label>
              <input type="checkbox" checked={formEditorial.activa}
                onChange={(e) => setFormEditorial({ ...formEditorial, activa: e.target.checked })} />
              Activa
            </label>
            <button type="submit">{editandoEditorial ? 'Actualizar editorial' : 'Crear editorial'}</button>
            {editandoEditorial && (
              <button type="button" className="secondary" onClick={() => {
                setEditandoEditorial(null);
                setFormEditorial(vacioEditorial);
              }}>Cancelar</button>
            )}
          </form>
          <table>
            <thead><tr><th>Nombre</th><th>País</th><th>Año</th><th>Sitio</th><th>Activa</th><th>Acciones</th></tr></thead>
            <tbody>
              {editoriales.map((editorial) => (
                <tr key={editorial.id}>
                  <td>{editorial.nombre}</td><td>{editorial.paisOrigen}</td><td>{editorial.anioFundacion}</td>
                  <td><a href={editorial.sitioWeb} target="_blank" rel="noreferrer">{editorial.sitioWeb}</a></td>
                  <td>{editorial.activa ? 'Sí' : 'No'}</td>
                  <td>
                    <button type="button" onClick={() => editarEditorial(editorial)}>Editar</button>
                    <button type="button" className="danger" onClick={() => eliminarEditorial(editorial.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <section>
          <h2>Cómics</h2>
          <form onSubmit={guardarComic}>
            <input required placeholder="Título" value={formComic.titulo}
              onChange={(e) => setFormComic({ ...formComic, titulo: e.target.value })} />
            <input required type="number" placeholder="Número de edición" value={formComic.numeroEdicion}
              onChange={(e) => setFormComic({ ...formComic, numeroEdicion: e.target.value })} />
            <input required type="date" value={formComic.fechaPublicacion}
              onChange={(e) => setFormComic({ ...formComic, fechaPublicacion: e.target.value })} />
            <input required type="number" step="0.01" placeholder="Precio" value={formComic.precio}
              onChange={(e) => setFormComic({ ...formComic, precio: e.target.value })} />
            <label>
              <input type="checkbox" checked={formComic.esPrimeraEdicion}
                onChange={(e) => setFormComic({ ...formComic, esPrimeraEdicion: e.target.checked })} />
              Primera edición
            </label>
            <select required value={formComic.editorial.id}
              onChange={(e) => setFormComic({ ...formComic, editorial: { id: e.target.value } })}>
              <option value="">Seleccione una editorial</option>
              {editoriales.map((editorial) => (
                <option key={editorial.id} value={editorial.id}>{editorial.nombre}</option>
              ))}
            </select>
            <button type="submit">{editandoComic ? 'Actualizar cómic' : 'Crear cómic'}</button>
            {editandoComic && (
              <button type="button" className="secondary" onClick={() => {
                setEditandoComic(null);
                setFormComic(vacioComic);
              }}>Cancelar</button>
            )}
          </form>
          <table>
            <thead><tr><th>Título</th><th>Edición</th><th>Fecha</th><th>Precio</th><th>Primera</th><th>Editorial</th><th>Acciones</th></tr></thead>
            <tbody>
              {comics.map((comic) => (
                <tr key={comic.id}>
                  <td>{comic.titulo}</td><td>{comic.numeroEdicion}</td><td>{comic.fechaPublicacion}</td>
                  <td>${Number(comic.precio).toFixed(2)}</td><td>{comic.esPrimeraEdicion ? 'Sí' : 'No'}</td>
                  <td>{comic.editorial?.nombre || 'Sin editorial'}</td>
                  <td>
                    <button type="button" onClick={() => editarComic(comic)}>Editar</button>
                    <button type="button" className="danger" onClick={() => eliminarComic(comic.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </main>
  );
}

export default App;
