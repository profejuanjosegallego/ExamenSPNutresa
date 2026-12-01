import { useState } from 'react';
import { comicsApi } from '../api';
import Portada from './Portada';

// Valores iniciales del formulario (los 5 atributos de Comic + la editorial)
const FORM_VACIO = {
  titulo: '',
  numeroEdicion: '',
  fechaPublicacion: '',
  precio: '',
  esPrimeraEdicion: false,
  editorialId: '',
};

const formatoDinero = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'USD' });
const formatoFecha = new Intl.DateTimeFormat('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });

// "1987-02-01" -> "01 feb 1987" (sin desfases de zona horaria)
const mostrarFecha = (iso) => {
  if (!iso) return '—';
  const [anio, mes, dia] = iso.split('-').map(Number);
  return formatoFecha.format(new Date(anio, mes - 1, dia));
};

export default function Comics({ editoriales, comics, recargar, notificar, confirmar }) {
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEditorial, setFiltroEditorial] = useState('');
  const [guardando, setGuardando] = useState(false);

  const texto = busqueda.trim().toLowerCase();
  const filtrados = comics.filter(
    (c) =>
      c.titulo.toLowerCase().includes(texto) &&
      (!filtroEditorial || c.editorial?.id === filtroEditorial),
  );

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    // La API espera la relación como { editorial: { id } }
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
        await comicsApi.actualizar(editandoId, datos);
        notificar(`Cómic "${datos.titulo}" actualizado`);
      } else {
        await comicsApi.crear(datos);
        notificar(`Cómic "${datos.titulo}" catalogado`);
      }
      cancelar();
      await recargar();
    } catch (error) {
      notificar(error.message, 'error');
    } finally {
      setGuardando(false);
    }
  };

  const editar = (comic) => {
    setEditandoId(comic.id);
    setForm({
      titulo: comic.titulo,
      numeroEdicion: comic.numeroEdicion ?? '',
      fechaPublicacion: comic.fechaPublicacion ?? '',
      precio: comic.precio ?? '',
      esPrimeraEdicion: Boolean(comic.esPrimeraEdicion),
      editorialId: comic.editorial?.id ?? '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelar = () => {
    setEditandoId(null);
    setForm(FORM_VACIO);
  };

  const eliminar = async (comic) => {
    const ok = await confirmar(
      `Eliminar "${comic.titulo}"`,
      'Este cómic será borrado del archivo. Esta acción no se puede deshacer.',
    );
    if (!ok) return;
    try {
      await comicsApi.eliminar(comic.id);
      if (editandoId === comic.id) cancelar();
      notificar(`Cómic "${comic.titulo}" eliminado`);
      await recargar();
    } catch (error) {
      notificar(error.message, 'error');
    }
  };

  return (
    <div className="vista">
      <form onSubmit={guardar} className="panel formulario">
        <div className="panel-cabecera">
          <span className="panel-codigo">{editandoId ? 'MODO EDICIÓN' : 'NUEVO REGISTRO'}</span>
          <h2>{editandoId ? 'Editar cómic' : 'Catalogar cómic'}</h2>
        </div>

        {editoriales.length === 0 && (
          <div className="alerta alerta--aviso">
            Primero registra una editorial para poder asignarla al cómic.
          </div>
        )}

        <label className="campo">
          <span>Título</span>
          <input
            name="titulo"
            value={form.titulo}
            onChange={cambiar}
            placeholder="Batman: Year One"
            required
          />
        </label>
        <div className="campos-fila">
          <label className="campo">
            <span>N.º de edición</span>
            <input
              name="numeroEdicion"
              type="number"
              min="0"
              value={form.numeroEdicion}
              onChange={cambiar}
              placeholder="404"
              required
            />
          </label>
          <label className="campo">
            <span>Precio (USD)</span>
            <input
              name="precio"
              type="number"
              step="0.01"
              min="0"
              value={form.precio}
              onChange={cambiar}
              placeholder="12.99"
              required
            />
          </label>
        </div>
        <label className="campo">
          <span>Fecha de publicación</span>
          <input
            name="fechaPublicacion"
            type="date"
            value={form.fechaPublicacion}
            onChange={cambiar}
            required
          />
        </label>
        <label className="campo">
          <span>Editorial</span>
          <select name="editorialId" value={form.editorialId} onChange={cambiar} required>
            <option value="">— Selecciona una editorial —</option>
            {editoriales.map((ed) => (
              <option key={ed.id} value={ed.id}>
                {ed.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="interruptor">
          <input
            name="esPrimeraEdicion"
            type="checkbox"
            checked={form.esPrimeraEdicion}
            onChange={cambiar}
          />
          <span className="interruptor-pista" />
          <span>Primera edición</span>
        </label>

        <div className="acciones">
          <button
            type="submit"
            className="btn btn--primario"
            disabled={guardando || editoriales.length === 0}
          >
            {guardando ? 'Guardando…' : editandoId ? 'Guardar cambios' : 'Catalogar'}
          </button>
          {editandoId && (
            <button type="button" className="btn btn--fantasma" onClick={cancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <section className="panel listado">
        <div className="panel-cabecera panel-cabecera--fila">
          <div>
            <span className="panel-codigo">ARCHIVO // {filtrados.length} REGISTROS</span>
            <h2>Cómics</h2>
          </div>
          <div className="filtros">
            <select
              className="buscador"
              value={filtroEditorial}
              onChange={(e) => setFiltroEditorial(e.target.value)}
              aria-label="Filtrar por editorial"
            >
              <option value="">Todas las editoriales</option>
              {editoriales.map((ed) => (
                <option key={ed.id} value={ed.id}>
                  {ed.nombre}
                </option>
              ))}
            </select>
            <input
              className="buscador"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por título…"
              aria-label="Buscar cómics"
            />
          </div>
        </div>

        <div className="tabla-contenedor">
          <table>
            <thead>
              <tr>
                <th aria-label="Portada"></th>
                <th>Título</th>
                <th>Edición</th>
                <th>Publicación</th>
                <th>Precio</th>
                <th>Editorial</th>
                <th>Tipo</th>
                <th aria-label="Acciones"></th>
              </tr>
            </thead>
            <tbody>
              {filtrados.length === 0 && (
                <tr>
                  <td colSpan="8" className="vacio">
                    {comics.length === 0
                      ? 'Ningún cómic catalogado todavía.'
                      : 'Ningún cómic coincide con los filtros.'}
                  </td>
                </tr>
              )}
              {filtrados.map((c) => (
                <tr key={c.id} className={editandoId === c.id ? 'fila--editando' : ''}>
                  <td className="celda-portada">
                    <Portada comic={c} />
                  </td>
                  <td className="celda-titulo">{c.titulo}</td>
                  <td className="mono">#{c.numeroEdicion}</td>
                  <td>{mostrarFecha(c.fechaPublicacion)}</td>
                  <td className="mono">{formatoDinero.format(c.precio ?? 0)}</td>
                  <td>{c.editorial?.nombre ?? '—'}</td>
                  <td>
                    {c.esPrimeraEdicion ? (
                      <span className="insignia insignia--dorada">★ 1.ª edición</span>
                    ) : (
                      <span className="insignia insignia--gris">Reimpresión</span>
                    )}
                  </td>
                  <td>
                    <div className="acciones acciones--tabla">
                      <button className="btn btn--mini" onClick={() => editar(c)}>
                        Editar
                      </button>
                      <button className="btn btn--mini btn--peligro" onClick={() => eliminar(c)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
