import { useState, useEffect } from 'react';
import { comicsApi, editorialesApi } from '../services/api';

const estadoInicial = {
  titulo: '',
  numeroEdicion: '',
  fechaPublicacion: '',
  precio: '',
  esPrimeraEdicion: false,
  editorialId: '',
};

export default function ComicsView({ mostrarNotificacion }) {
  const [comics, setComics] = useState([]);
  const [editoriales, setEditoriales] = useState([]);
  const [form, setForm] = useState(estadoInicial);
  const [editandoId, setEditandoId] = useState(null);
  const [filtro, setFiltro] = useState('');
  const [cargando, setCargando] = useState(false);

  const cargarDatos = async () => {
    try {
      setCargando(true);
      const [comicsData, editorialesData] = await Promise.all([
        comicsApi.listar(),
        editorialesApi.listar(),
      ]);
      setComics(comicsData || []);
      setEditoriales(editorialesData || []);
    } catch (err) {
      mostrarNotificacion('¡ZAP! Error al cargar cómics o editoriales', 'error');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.editorialId) {
      mostrarNotificacion('¡ALTO! Debes seleccionar una editorial', 'alerta');
      return;
    }

    const payload = {
      titulo: form.titulo.trim(),
      numeroEdicion: form.numeroEdicion ? parseInt(form.numeroEdicion, 10) : null,
      fechaPublicacion: form.fechaPublicacion,
      precio: form.precio ? parseFloat(form.precio) : null,
      esPrimeraEdicion: Boolean(form.esPrimeraEdicion),
      editorial: { id: form.editorialId },
    };

    try {
      if (editandoId) {
        await comicsApi.actualizar(editandoId, payload);
        mostrarNotificacion('¡WHAM! Cómic actualizado correctamente', 'exito');
      } else {
        await comicsApi.crear(payload);
        mostrarNotificacion('¡BAM! Nuevo cómic agregado a tu colección', 'exito');
      }
      setForm(estadoInicial);
      setEditandoId(null);
      cargarDatos();
    } catch (err) {
      mostrarNotificacion('¡CRASH! No se pudo guardar el cómic', 'error');
    }
  };

  const handleEditar = (comic) => {
    setEditandoId(comic.id);
    setForm({
      titulo: comic.titulo || '',
      numeroEdicion: comic.numeroEdicion ?? '',
      fechaPublicacion: comic.fechaPublicacion || '',
      precio: comic.precio ?? '',
      esPrimeraEdicion: Boolean(comic.esPrimeraEdicion),
      editorialId: comic.editorial ? comic.editorial.id : '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEliminar = async (id, titulo) => {
    if (window.confirm(`¿KAPOW! ¿Seguro que deseas eliminar el cómic "${titulo}"?`)) {
      try {
        await comicsApi.eliminar(id);
        mostrarNotificacion('¡SMASH! Cómic eliminado de la colección', 'alerta');
        cargarDatos();
      } catch (err) {
        mostrarNotificacion('¡ERROR! No se pudo eliminar el cómic', 'error');
      }
    }
  };

  const handleCancelar = () => {
    setEditandoId(null);
    setForm(estadoInicial);
  };

  const comicsFiltrados = comics.filter(
    (c) =>
      c.titulo?.toLowerCase().includes(filtro.toLowerCase()) ||
      c.editorial?.nombre?.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="comic-layout">
      <section className="comic-panel form-panel">
        <div className="panel-badge bg-red">
          {editandoId ? '✏️ EDITAR EJEMPLAR' : '💥 NUEVO CÓMIC'}
        </div>
        <h2 className="comic-subtitle">
          {editandoId ? 'Actualizar Número' : 'Agregar a la Colección'}
        </h2>

        {editoriales.length === 0 && (
          <div className="comic-warning-box">
            ⚠️ Primero crea al menos una <strong>Editorial</strong> en la pestaña superior para poder asignarla aquí.
          </div>
        )}

        <form onSubmit={handleSubmit} className="comic-form">
          <div className="form-group">
            <label>Título del Cómic</label>
            <input
              type="text"
              name="titulo"
              placeholder="Ej. Batman: Year One"
              value={form.titulo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Nº Edición</label>
              <input
                type="number"
                name="numeroEdicion"
                placeholder="Ej. 404"
                min="1"
                value={form.numeroEdicion}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Precio ($ USD)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                name="precio"
                placeholder="Ej. 12.99"
                value={form.precio}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Fecha de Publicación</label>
            <input
              type="date"
              name="fechaPublicacion"
              value={form.fechaPublicacion}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Editorial Publicadora</label>
            <select
              name="editorialId"
              value={form.editorialId}
              onChange={handleChange}
              required
            >
              <option value="">-- Selecciona una Editorial --</option>
              {editoriales.map((ed) => (
                <option key={ed.id} value={ed.id}>
                  {ed.nombre} ({ed.paisOrigen})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group checkbox-box">
            <label className="comic-checkbox">
              <input
                type="checkbox"
                name="esPrimeraEdicion"
                checked={form.esPrimeraEdicion}
                onChange={handleChange}
              />
              <span>🌟 ¡Es Primera Edición de Colección!</span>
            </label>
          </div>

          <div className="form-buttons">
            <button type="submit" className="comic-btn btn-primary">
              {editandoId ? '💾 ACTUALIZAR CÓMIC' : '⚡ GUARDAR CÓMIC'}
            </button>
            {editandoId && (
              <button type="button" onClick={handleCancelar} className="comic-btn btn-secondary">
                ✖ CANCELAR
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="comic-panel table-panel">
        <div className="table-header-bar">
          <div>
            <div className="panel-badge bg-yellow">📚 BÓVEDA DE CÓMICS</div>
            <h2 className="comic-subtitle">
              Ejemplares en Catálogo ({comicsFiltrados.length})
            </h2>
          </div>

          <input
            type="text"
            className="comic-search"
            placeholder="🔍 Buscar por título o editorial..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />
        </div>

        {cargando ? (
          <div className="comic-empty">⏳ Abriendo cajas de cómics...</div>
        ) : comicsFiltrados.length === 0 ? (
          <div className="comic-empty">
            💬 ¡Tu estantería está vacía! Registra tu primer cómic en el formulario.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="comic-table">
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Edición</th>
                  <th>Publicación</th>
                  <th>Precio</th>
                  <th>1ª Edición</th>
                  <th>Editorial</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {comicsFiltrados.map((c) => (
                  <tr key={c.id} className={editandoId === c.id ? 'row-editing' : ''}>
                    <td className="font-bold">{c.titulo}</td>
                    <td>
                      <span className="issue-badge">#{c.numeroEdicion}</span>
                    </td>
                    <td>{c.fechaPublicacion}</td>
                    <td className="price-tag">${Number(c.precio).toFixed(2)}</td>
                    <td>
                      {c.esPrimeraEdicion ? (
                        <span className="first-edition-star">★ SÍ</span>
                      ) : (
                        <span className="reprint-tag">No</span>
                      )}
                    </td>
                    <td>
                      <span className="editorial-chip">
                        {c.editorial ? c.editorial.nombre : 'Sin editorial'}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        onClick={() => handleEditar(c)}
                        className="comic-btn-sm btn-edit"
                        title="Editar cómic"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => handleEliminar(c.id, c.titulo)}
                        className="comic-btn-sm btn-delete"
                        title="Eliminar cómic"
                      >
                        💥 Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
