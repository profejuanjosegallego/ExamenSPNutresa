import { useCallback, useEffect, useState } from 'react';
import { comicsApi, editorialesApi } from '../services/api.js';

const EMPTY = {
  titulo: '', numeroEdicion: '', fechaPublicacion: '', precio: '', esPrimeraEdicion: false, editorialId: '',
};

export default function ComicsView({ notify }) {
  const [comics, setComics] = useState([]);
  const [editoriales, setEditoriales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [c, e] = await Promise.all([comicsApi.list(), editorialesApi.list()]);
      setComics(c);
      setEditoriales(e);
    } catch (err) {
      notify('error', err.message);
    } finally {
      setLoading(false);
    }
  }, [notify]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
useEffect(() => { load(); }, [load]);

  // Maneja editorial null, objeto completo o solo { id }
  const editorialName = (comic) => {
    const ed = comic.editorial;
    if (!ed) return 'Sin editorial';
    if (ed.nombre) return ed.nombre;
    const found = editoriales.find((x) => x.id === ed.id);
    return found ? found.nombre : 'Sin editorial';
  };

  const change = (e) => {
    const { name, type, value, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const reset = () => { setForm(EMPTY); setEditingId(null); };

  const startEdit = (c) => {
    setEditingId(c.id);
    setForm({
      titulo: c.titulo ?? '',
      numeroEdicion: c.numeroEdicion ?? '',
      fechaPublicacion: c.fechaPublicacion ? String(c.fechaPublicacion).slice(0, 10) : '',
      precio: c.precio ?? '',
      esPrimeraEdicion: Boolean(c.esPrimeraEdicion),
      editorialId: c.editorial?.id ?? '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.editorialId) {
      notify('error', 'Selecciona una editorial para el cómic.');
      return;
    }
    const payload = {
      titulo: form.titulo.trim(),
      numeroEdicion: Number(form.numeroEdicion),
      fechaPublicacion: form.fechaPublicacion, // YYYY-MM-DD
      precio: Number(form.precio),
      esPrimeraEdicion: Boolean(form.esPrimeraEdicion),
      editorial: { id: form.editorialId },
    };
    try {
      if (editingId) {
        await comicsApi.update(editingId, payload);
        notify('success', 'Cómic actualizado correctamente.');
      } else {
        await comicsApi.create(payload);
        notify('success', 'Cómic creado correctamente.');
      }
      reset();
      load();
    } catch (err) {
      notify('error', err.message);
      if (err.status === 404) { reset(); load(); }
    }
  };

  const remove = async (c) => {
    if (!window.confirm(`¿Eliminar el cómic "${c.titulo}"? Esta acción no se puede deshacer.`)) return;
    try {
      await comicsApi.remove(c.id);
      notify('success', 'Cómic eliminado correctamente.');
      if (editingId === c.id) reset();
      load();
    } catch (err) {
      notify('error', err.message);
      if (err.status === 404) load();
    }
  };

  return (
    <>
      <section className="panel">
        <h2>{editingId ? 'Editar cómic' : 'Nuevo cómic'}</h2>
        <form onSubmit={submit} className="form-grid">
          <label>Título
            <input name="titulo" value={form.titulo} onChange={change} required placeholder="Batman: Year One" />
          </label>
          <label>Número de edición
            <input name="numeroEdicion" type="number" min="0" step="1" value={form.numeroEdicion}
              onChange={change} required placeholder="404" />
          </label>
          <label>Fecha de publicación
            <input name="fechaPublicacion" type="date" value={form.fechaPublicacion} onChange={change} required />
          </label>
          <label>Precio
            <input name="precio" type="number" min="0" step="0.01" value={form.precio}
              onChange={change} required placeholder="12.99" />
          </label>
          <label>Editorial
            <select name="editorialId" value={form.editorialId} onChange={change} required>
              <option value="">— Selecciona una editorial —</option>
              {editoriales.map((ed) => (
                <option key={ed.id} value={ed.id}>{ed.nombre}</option>
              ))}
            </select>
          </label>
          <label className="check">
            <input name="esPrimeraEdicion" type="checkbox" checked={form.esPrimeraEdicion} onChange={change} />
            Es primera edición
          </label>
          <div className="actions">
            <button type="submit" className="btn primary">
              {editingId ? 'Guardar cambios' : 'Crear cómic'}
            </button>
            {editingId && <button type="button" className="btn" onClick={reset}>Cancelar edición</button>}
          </div>
        </form>
        {editoriales.length === 0 && !loading && (
          <p className="hint">Primero crea una editorial en la sección Editoriales para poder asignarla.</p>
        )}
      </section>

      <section className="panel">
        <h2>Cómics</h2>
        {loading ? <p className="empty">Cargando…</p> : comics.length === 0 ? (
          <p className="empty">Aún no hay cómics. Crea el primero con el formulario.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Título</th><th>Edición</th><th>Publicación</th><th>Precio</th>
                  <th>1ª edición</th><th>Editorial</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {comics.map((c) => (
                  <tr key={c.id}>
                    <td>{c.titulo}</td>
                    <td>#{c.numeroEdicion}</td>
                    <td>{c.fechaPublicacion}</td>
                    <td>${Number(c.precio).toFixed(2)}</td>
                    <td>{c.esPrimeraEdicion ? 'Sí' : 'No'}</td>
                    <td><strong>{editorialName(c)}</strong></td>
                    <td className="row-actions">
                      <button className="btn small" onClick={() => startEdit(c)}>Editar</button>
                      <button className="btn small danger" onClick={() => remove(c)}>Eliminar</button>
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