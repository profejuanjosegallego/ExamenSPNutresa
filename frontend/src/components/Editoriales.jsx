import { useState } from 'react';
import { editorialesApi } from '../api';

// Valores iniciales del formulario (los 5 atributos de Editorial)
const FORM_VACIO = {
  nombre: '',
  paisOrigen: '',
  anioFundacion: '',
  sitioWeb: '',
  activa: true,
};

export default function Editoriales({ editoriales, comics, recargar, notificar, confirmar }) {
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null); // null = creando, id = editando
  const [busqueda, setBusqueda] = useState('');
  const [guardando, setGuardando] = useState(false);

  // Cuántos cómics tiene cada editorial (para mostrarlo en la tabla)
  const comicsPorEditorial = comics.reduce((conteo, c) => {
    const id = c.editorial?.id;
    if (id) conteo[id] = (conteo[id] ?? 0) + 1;
    return conteo;
  }, {});

  const texto = busqueda.trim().toLowerCase();
  const filtradas = editoriales.filter(
    (e) =>
      e.nombre.toLowerCase().includes(texto) || (e.paisOrigen ?? '').toLowerCase().includes(texto),
  );

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    const datos = { ...form, anioFundacion: Number(form.anioFundacion) };
    try {
      if (editandoId) {
        await editorialesApi.actualizar(editandoId, datos);
        notificar(`Editorial "${datos.nombre}" actualizada`);
      } else {
        await editorialesApi.crear(datos);
        notificar(`Editorial "${datos.nombre}" registrada`);
      }
      cancelar();
      await recargar();
    } catch (error) {
      notificar(error.message, 'error');
    } finally {
      setGuardando(false);
    }
  };

  const editar = (editorial) => {
    setEditandoId(editorial.id);
    setForm({
      nombre: editorial.nombre,
      paisOrigen: editorial.paisOrigen ?? '',
      anioFundacion: editorial.anioFundacion ?? '',
      sitioWeb: editorial.sitioWeb ?? '',
      activa: Boolean(editorial.activa),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelar = () => {
    setEditandoId(null);
    setForm(FORM_VACIO);
  };

  const eliminar = async (editorial) => {
    const ok = await confirmar(
      `Eliminar "${editorial.nombre}"`,
      'Esta editorial será borrada del archivo. Esta acción no se puede deshacer.',
    );
    if (!ok) return;
    try {
      await editorialesApi.eliminar(editorial.id);
      if (editandoId === editorial.id) cancelar();
      notificar(`Editorial "${editorial.nombre}" eliminada`);
      await recargar();
    } catch (error) {
      // Por ejemplo, el 409 cuando todavía tiene cómics asociados
      notificar(error.message, 'error');
    }
  };

  return (
    <div className="vista">
      <form onSubmit={guardar} className="panel formulario">
        <div className="panel-cabecera">
          <span className="panel-codigo">{editandoId ? 'MODO EDICIÓN' : 'NUEVO REGISTRO'}</span>
          <h2>{editandoId ? 'Editar editorial' : 'Registrar editorial'}</h2>
        </div>

        <label className="campo">
          <span>Nombre</span>
          <input name="nombre" value={form.nombre} onChange={cambiar} placeholder="DC Comics" required />
        </label>
        <label className="campo">
          <span>País de origen</span>
          <input
            name="paisOrigen"
            value={form.paisOrigen}
            onChange={cambiar}
            placeholder="Estados Unidos"
            required
          />
        </label>
        <label className="campo">
          <span>Año de fundación</span>
          <input
            name="anioFundacion"
            type="number"
            min="1800"
            max="2100"
            value={form.anioFundacion}
            onChange={cambiar}
            placeholder="1934"
            required
          />
        </label>
        <label className="campo">
          <span>Sitio web</span>
          <input
            name="sitioWeb"
            type="url"
            value={form.sitioWeb}
            onChange={cambiar}
            placeholder="https://www.dc.com"
            required
          />
        </label>
        <label className="interruptor">
          <input name="activa" type="checkbox" checked={form.activa} onChange={cambiar} />
          <span className="interruptor-pista" />
          <span>Editorial activa</span>
        </label>

        <div className="acciones">
          <button type="submit" className="btn btn--primario" disabled={guardando}>
            {guardando ? 'Guardando…' : editandoId ? 'Guardar cambios' : 'Registrar'}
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
            <span className="panel-codigo">ARCHIVO // {filtradas.length} REGISTROS</span>
            <h2>Editoriales</h2>
          </div>
          <input
            className="buscador"
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre o país…"
            aria-label="Buscar editoriales"
          />
        </div>

        <div className="tabla-contenedor">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>País</th>
                <th>Fundación</th>
                <th>Sitio web</th>
                <th>Cómics</th>
                <th>Estado</th>
                <th aria-label="Acciones"></th>
              </tr>
            </thead>
            <tbody>
              {filtradas.length === 0 && (
                <tr>
                  <td colSpan="7" className="vacio">
                    {editoriales.length === 0
                      ? 'El archivo está vacío. Registra la primera editorial.'
                      : 'Ninguna editorial coincide con la búsqueda.'}
                  </td>
                </tr>
              )}
              {filtradas.map((ed) => (
                <tr key={ed.id} className={editandoId === ed.id ? 'fila--editando' : ''}>
                  <td className="celda-titulo">{ed.nombre}</td>
                  <td>{ed.paisOrigen}</td>
                  <td className="mono">{ed.anioFundacion}</td>
                  <td>
                    <a href={ed.sitioWeb} target="_blank" rel="noreferrer">
                      {ed.sitioWeb?.replace(/^https?:\/\//, '')}
                    </a>
                  </td>
                  <td className="mono">{comicsPorEditorial[ed.id] ?? 0}</td>
                  <td>
                    <span className={`insignia ${ed.activa ? 'insignia--verde' : 'insignia--gris'}`}>
                      {ed.activa ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td>
                    <div className="acciones acciones--tabla">
                      <button className="btn btn--mini" onClick={() => editar(ed)}>
                        Editar
                      </button>
                      <button className="btn btn--mini btn--peligro" onClick={() => eliminar(ed)}>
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
