import { useCallback, useEffect, useState } from 'react';
import { editorialesApi } from '../services/api.js';

const EMPTY = { nombre: '', paisOrigen: '', anioFundacion: '', sitioWeb: '', activa: true };

export default function EditorialesView({ notify }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await editorialesApi.list());
    } catch (e) {
      notify('error', e.message);
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => { load(); }, [load]);

  const change = (e) => {
    const { name, type, value, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const reset = () => { setForm(EMPTY); setEditingId(null); };

  const startEdit = (ed) => {
    setEditingId(ed.id);
    setForm({
      nombre: ed.nombre ?? '',
      paisOrigen: ed.paisOrigen ?? '',
      anioFundacion: ed.anioFundacion ?? '',
      sitioWeb: ed.sitioWeb ?? '',
      activa: Boolean(ed.activa),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      nombre: form.nombre.trim(),
      paisOrigen: form.paisOrigen.trim(),
      anioFundacion: Number(form.anioFundacion),
      sitioWeb: form.sitioWeb.trim(),
      activa: Boolean(form.activa),
    };
    try {
      if (editingId) {
        await editorialesApi.update(editingId, payload);
        notify('success', 'Editorial actualizada correctamente.');
      } else {
        await editorialesApi.create(payload);
        notify('success', 'Editorial creada correctamente.');
      }
      reset();
      load();
    } catch (err) {
      notify('error', err.message);
      if (err.status === 404) { reset(); load(); }
    }
  };

  const remove = async (ed) => {
    if (!window.confirm(`¿Eliminar la editorial "${ed.nombre}"? Esta acción no se puede deshacer.`)) return;
    try {
      await editorialesApi.remove(ed.id);
      notify('success', 'Editorial eliminada correctamente.');
      if (editingId === ed.id) reset();
      load();
    } catch (err) {
      notify('error', err.message);
      if (err.status === 404) load();
    }
  };

  return (
    <>
      <section className="panel">
        <h2>{editingId ? 'Editar editorial' : 'Nueva editorial'}</h2>
        <form onSubmit={submit} className="form-grid">
          <label>Nombre
            <input name="nombre" value={form.nombre} onChange={change} required placeholder="DC Comics" />
          </label>
          <label>País de origen
            <input name="paisOrigen" value={form.paisOrigen} onChange={change} required placeholder="Estados Unidos" />
          </label>
          <label>Año de fundación
            <input name="anioFundacion" type="number" min="1" max="2100" value={form.anioFundacion}
              onChange={change} required placeholder="1934" />
          </label>
          <label>Sitio web
            <input name="sitioWeb" type="url" value={form.sitioWeb} onChange={change} required
              placeholder="https://www.dc.com" />
          </label>
          <label className="check">
            <input name="activa" type="checkbox" checked={form.activa} onChange={change} />
            Editorial activa
          </label>
          <div className="actions">
            <button type="submit" className="btn primary">
              {editingId ? 'Guardar cambios' : 'Crear editorial'}
            </button>
            {editingId && <button type="button" className="btn" onClick={reset}>Cancelar edición</button>}
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>Editoriales</h2>
        {loading ? <p className="empty">Cargando…</p> : items.length === 0 ? (
          <p className="empty">Aún no hay editoriales. Crea la primera con el formulario.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th><th>País</th><th>Fundación</th><th>Sitio web</th><th>Estado</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {items.map((ed) => (
                  <tr key={ed.id}>
                    <td>{ed.nombre}</td>
                    <td>{ed.paisOrigen}</td>
                    <td>{ed.anioFundacion}</td>
                    <td><a href={ed.sitioWeb} target="_blank" rel="noreferrer">{ed.sitioWeb}</a></td>
                    <td><span className={ed.activa ? 'badge on' : 'badge off'}>{ed.activa ? 'Activa' : 'Inactiva'}</span></td>
                    <td className="row-actions">
                      <button className="btn small" onClick={() => startEdit(ed)}>Editar</button>
                      <button className="btn small danger" onClick={() => remove(ed)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}