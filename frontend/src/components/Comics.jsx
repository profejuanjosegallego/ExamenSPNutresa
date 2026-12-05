import { useEffect, useState } from 'react';
import { comicsApi, editorialesApi } from '../services/api';
import TituloVineta from './ui/TituloVineta';
import GloboDialogo from './ui/GloboDialogo';
import Campo from './ui/Campo';
import Boton from './ui/Boton';
import MensajeError from './ui/MensajeError';
import Explosion from './ui/Explosion';
import Aviso from './ui/Aviso';
import { useAviso } from '../hooks/useAviso';
import { subirAlFormulario } from '../utils/desplazamiento';
import PortadaComic from './ui/PortadaComic';

const FORMULARIO_VACIO = {
  titulo: '',
  numeroEdicion: '',
  fechaPublicacion: '',
  precio: '',
  esPrimeraEdicion: false,
  editorialId: '',
};

// "1987-02-01" -> "01 feb 1987" (se agrega la hora para evitar el desfase de zona horaria)
const formatearFecha = (fecha) =>
  fecha
    ? new Date(`${fecha}T00:00:00`).toLocaleDateString('es-CO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

function Comics() {
  const [comics, setComics] = useState([]);
  const [editoriales, setEditoriales] = useState([]);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [idEditando, setIdEditando] = useState(null);
  const [error, setError] = useState('');
  const [aviso, mostrarAviso] = useAviso();

  const cargarComics = async () => {
    try {
      setComics(await comicsApi.listar());
    } catch (e) {
      setError(e.message);
    }
  };

  const cargarEditoriales = async () => {
    try {
      setEditoriales(await editorialesApi.listar());
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    cargarComics();
    cargarEditoriales();
  }, []);

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;
    setFormulario({ ...formulario, [name]: type === 'checkbox' ? checked : value });
  };

  const limpiarFormulario = () => {
    setFormulario(FORMULARIO_VACIO);
    setIdEditando(null);
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');

    const datos = {
      titulo: formulario.titulo,
      numeroEdicion: Number(formulario.numeroEdicion),
      fechaPublicacion: formulario.fechaPublicacion,
      precio: Number(formulario.precio),
      esPrimeraEdicion: formulario.esPrimeraEdicion,
      editorial: { id: formulario.editorialId },
    };
    try {
      if (idEditando) {
        await comicsApi.actualizar(idEditando, datos);
      } else {
        await comicsApi.crear(datos);
      }
      mostrarAviso(idEditando ? '¡BAM!' : '¡ZAS!', idEditando ? 'Cambios guardados' : 'Cómic creado');
      limpiarFormulario();
      cargarComics();
    } catch (e) {
      setError(e.message);
    }
  };

  const editar = (comic) => {
    setIdEditando(comic.id);
    setFormulario({
      titulo: comic.titulo ?? '',
      numeroEdicion: comic.numeroEdicion ?? '',
      fechaPublicacion: comic.fechaPublicacion ?? '',
      precio: comic.precio ?? '',
      esPrimeraEdicion: comic.esPrimeraEdicion ?? false,
      editorialId: comic.editorial?.id ?? '',
    });
    subirAlFormulario();
  };

  const eliminar = async (comic) => {
    if (!window.confirm(`¿Eliminar el cómic "${comic.titulo}"?`)) return;
    setError('');
    try {
      await comicsApi.eliminar(comic.id);
      if (idEditando === comic.id) limpiarFormulario();
      mostrarAviso('¡PUF!', 'Cómic eliminado');
      cargarComics();
    } catch (e) {
      setError(e.message);
    }
  };

  const sinEditoriales = editoriales.length === 0;

  return (
    <section>
      <TituloVineta texto="Cómics" onomatopeya="¡ZAS!" />

      <form
        onSubmit={manejarEnvio}
        className={`relative mt-14 mb-10 border-3 border-tinta p-5 shadow-vineta transition-colors sm:p-7 ${
          idEditando ? 'bg-amarillo-pow/15' : 'bg-white'
        }`}
      >
        <GloboDialogo>{idEditando ? 'Editar cómic' : 'Nuevo cómic'}</GloboDialogo>

        <div className="grid gap-6 lg:grid-cols-[1fr_11rem]">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            <Campo etiqueta="Título" className="sm:col-span-2 lg:col-span-8">
              <input
                name="titulo"
                className="entrada"
                placeholder="Batman: Year One"
                value={formulario.titulo}
                onChange={manejarCambio}
                required
              />
            </Campo>
            <Campo etiqueta="Número de edición" className="lg:col-span-4">
              <input
                name="numeroEdicion"
                type="number"
                min="0"
                className="entrada"
                placeholder="404"
                value={formulario.numeroEdicion}
                onChange={manejarCambio}
                required
              />
            </Campo>
            <Campo etiqueta="Fecha de publicación" className="lg:col-span-4">
              <input
                name="fechaPublicacion"
                type="date"
                className="entrada"
                value={formulario.fechaPublicacion}
                onChange={manejarCambio}
                required
              />
            </Campo>
            <Campo etiqueta="Precio (USD)" className="lg:col-span-4">
              <input
                name="precio"
                type="number"
                step="0.01"
                min="0"
                className="entrada"
                placeholder="12.99"
                value={formulario.precio}
                onChange={manejarCambio}
                required
              />
            </Campo>
            <label className="flex cursor-pointer items-center gap-3 self-end py-2 text-sm font-bold lg:col-span-4">
              <input
                name="esPrimeraEdicion"
                type="checkbox"
                className="size-6 cursor-pointer accent-rojo-benday"
                checked={formulario.esPrimeraEdicion}
                onChange={manejarCambio}
              />
              Es primera edición
            </label>
            <Campo etiqueta="Editorial" className="sm:col-span-2 lg:col-span-12">
              {/* Las opciones se cargan desde la API (GET /api/editoriales) */}
              <select
                name="editorialId"
                className="entrada cursor-pointer"
                value={formulario.editorialId}
                onChange={manejarCambio}
                required
              >
                <option value="">-- Selecciona una editorial --</option>
                {editoriales.map((editorial) => (
                  <option key={editorial.id} value={editorial.id}>
                    {editorial.nombre}
                  </option>
                ))}
              </select>
              {sinEditoriales && (
                <span className="font-normal text-rojo-benday">
                  Primero crea una editorial en la pestaña Editoriales.
                </span>
              )}
            </Campo>
          </div>

          {/* Vista previa en vivo: la portada cambia mientras escribes */}
          <figure className="mx-auto w-36 lg:w-full">
            <PortadaComic
              titulo={formulario.titulo}
              numero={formulario.numeroEdicion}
              className="w-full -rotate-2 shadow-vineta"
            />
            <figcaption className="mt-3 text-center text-xs font-bold text-tinta/70">
              Portada generada a partir del título
            </figcaption>
          </figure>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          {idEditando && (
            <Boton variante="secundario" onClick={limpiarFormulario}>
              Cancelar
            </Boton>
          )}
          <Boton type="submit" disabled={sinEditoriales}>
            {idEditando ? 'Guardar cambios' : 'Crear cómic'}
          </Boton>
        </div>
      </form>

      <MensajeError mensaje={error} />

      <p className="mb-3 font-rotulo text-xl tracking-wide">
        Colección <span className="text-rojo-benday">· {comics.length}</span>
      </p>

      <div className="marco-tabla">
        <table className="tabla-vinetas">
          <thead>
            <tr>
              <th>
                <span className="sr-only">Portada</span>
              </th>
              <th>Título</th>
              <th>Núm.</th>
              <th>Publicación</th>
              <th>Precio</th>
              <th>Edición</th>
              <th>Editorial</th>
              <th>
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {comics.length === 0 ? (
              <tr>
                <td colSpan="8" className="py-10">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <Explosion className="size-16" />
                    <p className="font-semibold">Aún no hay cómics en la colección.</p>
                    <p className="text-sm text-tinta/70">Agrega el primero con el formulario de arriba.</p>
                  </div>
                </td>
              </tr>
            ) : (
              comics.map((comic) => (
                <tr key={comic.id}>
                  <td data-label="Portada" className="md:w-16">
                    <PortadaComic
                      titulo={comic.titulo}
                      numero={comic.numeroEdicion}
                      decorativa
                      className="w-12 shrink-0 shadow-boton"
                    />
                  </td>
                  <td data-label="Título" className="font-extrabold [font-stretch:110%]">
                    {comic.titulo}
                  </td>
                  <td data-label="Núm.">
                    <span className="font-rotulo text-lg tabular-nums">#{comic.numeroEdicion}</span>
                  </td>
                  <td data-label="Publicación" className="whitespace-nowrap">
                    {formatearFecha(comic.fechaPublicacion)}
                  </td>
                  <td data-label="Precio" className="font-semibold tabular-nums">
                    ${comic.precio?.toFixed(2)}
                  </td>
                  <td data-label="Edición">
                    <span
                      className={`inline-block -rotate-2 border-2 border-tinta px-2 py-0.5 text-xs font-extrabold whitespace-nowrap ${
                        comic.esPrimeraEdicion ? 'bg-amarillo-pow' : 'bg-white text-tinta/60'
                      }`}
                    >
                      {comic.esPrimeraEdicion ? '1.ª edición' : 'Reedición'}
                    </span>
                  </td>
                  <td data-label="Editorial" className="font-semibold">
                    {comic.editorial?.nombre ?? 'Sin editorial'}
                  </td>
                  <td data-label="Acciones">
                    <div className="flex justify-end gap-2">
                      <Boton variante="editar" onClick={() => editar(comic)}>
                        Editar
                      </Boton>
                      <Boton variante="peligro" onClick={() => eliminar(comic)}>
                        Eliminar
                      </Boton>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <Aviso aviso={aviso} />
    </section>
  );
}

export default Comics;
