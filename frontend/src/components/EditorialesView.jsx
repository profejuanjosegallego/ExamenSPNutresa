import { useState, useEffect } from 'react';
import { editorialesApi } from '../services/api';

const estadoInicial = {
  nombre: '',
  paisOrigen: '',
  anioFundacion: '',
  sitioWeb: '',
  activa: true,
};

export default function EditorialesView({ mostrarNotificacion }) {
  const [editoriales, setEditoriales] = useState([]);
  const [form, setForm] = useState(estadoInicial);
  const [editandoId, setEditandoId] = useState(null);
  const [filtro, setFiltro] = useState('');
  const [cargando, setCargando] = useState(false);

  const cargarEditoriales = async () => {
    try {
      setCargando(true);
      const data = await editorialesApi.listar();
      setEditoriales(data || []);
    } catch (err) {
      mostrarNotificacion('¡ZAP! Error al conectar con el servidor Spring Boot', 'error');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEditoriales();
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
    const payload = {
      nombre: form.nombre.trim(),
      paisOrigen: form.paisOrigen.trim(),
      anioFundacion: form.anioFundacion ? parseInt(form.anioFundacion, 10) : null,
      sitioWeb: form.sitioWeb.trim(),
      activa: Boolean(form.activa),
    };

    try {
      if (editandoId) {
        await editorialesApi.actualizar(editandoId, payload);
        mostrarNotificacion('¡KABOOM! Editorial actualizada en la bóveda', 'exito');
      } else {
        await editorialesApi.crear(payload);
        mostrarNotificacion('¡POW! Nueva editorial registrada con éxito', 'exito');
      }
      setForm(estadoInicial);
      setEditandoId(null);
      cargarEditoriales();
    } catch (err) {
      mostrarNotificacion('¡CRASH! No se pudo guardar la editorial', 'error');
    }
  };

  const handleEditar = (editorial) => {
    setEditandoId(editorial.id);
    setForm({
      nombre: editorial.nombre || '',
      paisOrigen: editorial.paisOrigen || '',
      anioFundacion: editorial.anioFundacion ?? '',
      sitioWeb: editorial.sitioWeb || '',
      activa: Boolean(editorial.activa),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEliminar = async (id, nombre) => {
    if (window.confirm(`¿BOOM! ¿Seguro que deseas eliminar la editorial "${nombre}"?`)) {
      try {
        await editorialesApi.eliminar(id);
        mostrarNotificacion('¡SMASH! Editorial eliminada', 'alerta');
        cargarEditoriales();
      } catch (err) {
        mostrarNotificacion('¡OOPS! No se puede eliminar (verifica que no tenga cómics asociados)', 'error');
      }
    }
  };

  const handleCancelar = () => {
    setEditandoId(null);
    setForm(estadoInicial);
  };

  const editorialesFiltradas = editoriales.filter(
    (ed) =>
      ed.nombre?.toLowerCase().includes(filtro.toLowerCase()) ||
      ed.paisOrigen?.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="comic-layout">
      <section className="comic-panel form-panel">
        <div className="panel-badge bg-yellow">
          {editandoId ? '✏️ MODO EDICIÓN' : '⚡ NUEVA EDITORIAL'}
        </div>
        <h2 className="comic-subtitle">
          {editandoId ? 'Modificar Casa Editorial' : 'Registrar Casa Editorial'}
        </h2>

        <form onSubmit={handleSubmit} className="comic-form">
          <div className="form-group">
            <label>Nombre de la Editorial</label>
            <input
              type="text"
              name="nombre"
              placeholder="Ej. DC Comics, Marvel, Image..."
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>País de Origen</label>
            <input
              type="text"
              name="paisOrigen"
              placeholder="Ej. Estados Unidos, Japón..."
              value={form.paisOrigen}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Año de Fundación</label>
            <input
              type="number"
              name="anioFundacion"
              placeholder="Ej. 1934"
              min="1800"
              max="2026"
              value={form.anioFundacion}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Sitio Web Oficial</label>
            <input
              type="url"
              name="sitioWeb"
              placeholder="https://www.dc.com"
              value={form.sitioWeb}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group checkbox-box">
            <label className="comic-checkbox">
              <input
                type="checkbox"
                name="activa"
                checked={form.activa}
                onChange={handleChange}
              />
              <span>Editorial actualmente activa</span>
            </label>
          </div>

          <div className="form-buttons">
            <button type="submit" className="comic-btn btn-primary">
              {editandoId ? '💾 GUARDAR CAMBIOS' : '🚀 CREAR EDITORIAL'}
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
            <div className="panel-badge bg-cyan">🏢 ARCHIVO DE EDITORIALES</div>
            <h2 className="comic-subtitle">
              Universos Registrados ({editorialesFiltradas.length})
            </h2>
          </div>

          <input
            type="text"
            className="comic-search"
            placeholder="🔍 Buscar por nombre o país..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />
        </div>

        {cargando ? (
          <div className="comic-empty">⏳ Cargando archivos secretos...</div>
        ) : editorialesFiltradas.length === 0 ? (
          <div className="comic-empty">
            💬 ¡No hay editoriales aquí todavía! Usa el panel izquierdo para crear la primera.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="comic-table">
              <thead>
                <tr>
                  <th>Editorial</th>
                  <th>País</th>
                  <th>Fundación</th>
                  <th>Sitio Web</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {editorialesFiltradas.map((ed) => (
                  <tr key={ed.id} className={editandoId === ed.id ? 'row-editing' : ''}>
                    <td className="font-bold">{ed.nombre}</td>
                    <td>{ed.paisOrigen}</td>
                    <td>
                      <span className="year-tag">{ed.anioFundacion}</span>
                    </td>
                    <td>
                      <a
                        href={ed.sitioWeb}
                        target="_blank"
                        rel="noreferrer"
                        className="comic-link"
                      >
                        Visitar web ↗
                      </a>
                    </td>
                    <td>
                      <span className={`status-pill ${ed.activa ? 'pill-active' : 'pill-inactive'}`}>
                        {ed.activa ? '★ ACTIVA' : '💤 INACTIVA'}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        onClick={() => handleEditar(ed)}
                        className="comic-btn-sm btn-edit"
                        title="Editar editorial"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => handleEliminar(ed.id, ed.nombre)}
                        className="comic-btn-sm btn-delete"
                        title="Eliminar editorial"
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
