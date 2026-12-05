import { useEffect, useState } from 'react';
import { editorialesApi } from '../services/api';
import TituloVineta from './ui/TituloVineta';
import GloboDialogo from './ui/GloboDialogo';
import Campo from './ui/Campo';
import Boton from './ui/Boton';
import MensajeError from './ui/MensajeError';
import Explosion from './ui/Explosion';
import Aviso from './ui/Aviso';
import { useAviso } from '../hooks/useAviso';
import { subirAlFormulario } from '../utils/desplazamiento';

const FORMULARIO_VACIO = {
  nombre: '',
  paisOrigen: '',
  anioFundacion: '',
  sitioWeb: '',
  activa: true,
};

function Editoriales() {
  const [editoriales, setEditoriales] = useState([]);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [idEditando, setIdEditando] = useState(null); // null = creando
  const [error, setError] = useState('');
  const [aviso, mostrarAviso] = useAviso();

  const cargarEditoriales = async () => {
    try {
      setEditoriales(await editorialesApi.listar());
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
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
    const datos = { ...formulario, anioFundacion: Number(formulario.anioFundacion) };
    try {
      if (idEditando) {
        await editorialesApi.actualizar(idEditando, datos);
      } else {
        await editorialesApi.crear(datos);
      }
      mostrarAviso(idEditando ? '¡BAM!' : '¡ZAS!', idEditando ? 'Cambios guardados' : 'Editorial creada');
      limpiarFormulario();
      cargarEditoriales();
    } catch (e) {
      setError(e.message);
    }
  };

  const editar = (editorial) => {
    setIdEditando(editorial.id);
    setFormulario({
      nombre: editorial.nombre ?? '',
      paisOrigen: editorial.paisOrigen ?? '',
      anioFundacion: editorial.anioFundacion ?? '',
      sitioWeb: editorial.sitioWeb ?? '',
      activa: editorial.activa ?? false,
    });
    // Llevar al usuario al formulario
    subirAlFormulario();
  };

  const eliminar = async (editorial) => {
    if (!window.confirm(`¿Eliminar la editorial "${editorial.nombre}"?`)) return;
    setError('');
    try {
      await editorialesApi.eliminar(editorial.id);
      if (idEditando === editorial.id) limpiarFormulario();
      mostrarAviso('¡PUF!', 'Editorial eliminada');
      cargarEditoriales();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section>
      <TituloVineta texto="Editoriales" onomatopeya="¡POW!" />

      {/* Viñeta-formulario: cambia de color cuando se está editando */}
      <form
        onSubmit={manejarEnvio}
        className={`relative mt-14 mb-10 border-3 border-tinta p-5 shadow-vineta transition-colors sm:p-7 ${
          idEditando ? 'bg-amarillo-pow/15' : 'bg-white'
        }`}
      >
        <GloboDialogo>{idEditando ? 'Editar editorial' : 'Nueva editorial'}</GloboDialogo>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          <Campo etiqueta="Nombre" className="lg:col-span-5">
            <input
              name="nombre"
              className="entrada"
              placeholder="DC Comics"
              value={formulario.nombre}
              onChange={manejarCambio}
              required
            />
          </Campo>
          <Campo etiqueta="País de origen" className="lg:col-span-4">
            <input
              name="paisOrigen"
              className="entrada"
              placeholder="Estados Unidos"
              value={formulario.paisOrigen}
              onChange={manejarCambio}
              required
            />
          </Campo>
          <Campo etiqueta="Año de fundación" className="lg:col-span-3">
            <input
              name="anioFundacion"
              type="number"
              className="entrada"
              placeholder="1934"
              value={formulario.anioFundacion}
              onChange={manejarCambio}
              required
            />
          </Campo>
          <Campo etiqueta="Sitio web" className="lg:col-span-8">
            <input
              name="sitioWeb"
              type="url"
              className="entrada"
              placeholder="https://www.dc.com"
              value={formulario.sitioWeb}
              onChange={manejarCambio}
              required
            />
          </Campo>
          <label className="flex cursor-pointer items-center gap-3 self-end py-2 text-sm font-bold lg:col-span-4">
            <input
              name="activa"
              type="checkbox"
              className="size-6 cursor-pointer accent-rojo-benday"
              checked={formulario.activa}
              onChange={manejarCambio}
            />
            Editorial activa
          </label>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          {idEditando && (
            <Boton variante="secundario" onClick={limpiarFormulario}>
              Cancelar
            </Boton>
          )}
          <Boton type="submit">{idEditando ? 'Guardar cambios' : 'Crear editorial'}</Boton>
        </div>
      </form>

      <MensajeError mensaje={error} />

      <p className="mb-3 font-rotulo text-xl tracking-wide">
        Catálogo <span className="text-rojo-benday">· {editoriales.length}</span>
      </p>

      <div className="marco-tabla">
        <table className="tabla-vinetas">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>País</th>
              <th>Fundación</th>
              <th>Sitio web</th>
              <th>Estado</th>
              <th>
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {editoriales.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-10">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <Explosion className="size-16" />
                    <p className="font-semibold">Aún no hay editoriales.</p>
                    <p className="text-sm text-tinta/70">Crea la primera con el formulario de arriba.</p>
                  </div>
                </td>
              </tr>
            ) : (
              editoriales.map((editorial) => (
                <tr key={editorial.id}>
                  <td data-label="Nombre" className="font-extrabold [font-stretch:110%]">
                    {editorial.nombre}
                  </td>
                  <td data-label="País">{editorial.paisOrigen}</td>
                  <td data-label="Fundación" className="tabular-nums">
                    {editorial.anioFundacion}
                  </td>
                  <td data-label="Sitio web" className="md:max-w-56">
                    <a
                      href={editorial.sitioWeb}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-cian-imprenta underline decoration-2 underline-offset-2 [overflow-wrap:anywhere] hover:decoration-amarillo-pow"
                    >
                      {/* Se muestra sin "https://" para que sea más corto; el enlace sí lo usa */}
                      {editorial.sitioWeb?.replace(/^https?:\/\//i, '')}
                    </a>
                  </td>
                  <td data-label="Estado">
                    <span
                      className={`inline-block -rotate-2 border-2 border-tinta px-2 py-0.5 text-xs font-extrabold ${
                        editorial.activa ? 'bg-amarillo-pow' : 'bg-white text-tinta/60'
                      }`}
                    >
                      {editorial.activa ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td data-label="Acciones">
                    <div className="flex justify-end gap-2">
                      <Boton variante="editar" onClick={() => editar(editorial)}>
                        Editar
                      </Boton>
                      <Boton variante="peligro" onClick={() => eliminar(editorial)}>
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

export default Editoriales;
