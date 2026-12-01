import { useState, useEffect } from "react";
import { API_URL } from "../api";

// Formulario vacío
const formularioVacio = {
  titulo: "",
  numeroEdicion: "",
  fechaPublicacion: "",
  precio: "",
  esPrimeraEdicion: false,
  editorialId: "",
};

function Comics() {
  const [comics, setComics] = useState([]);
  const [editoriales, setEditoriales] = useState([]);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // Cargar lista
  async function cargarComics() {
    try {
      const respuesta = await fetch(API_URL + "/comics");
      if (!respuesta.ok) {
        setMensaje("No se pudo cargar la lista");
        return;
      }
      const datos = await respuesta.json();
      setComics(datos);
    } catch {
      setMensaje("No se pudo conectar con el servidor");
    }
  }

  // Cargar editoriales
  async function cargarEditoriales() {
    try {
      const respuesta = await fetch(API_URL + "/editoriales");
      if (!respuesta.ok) {
        setMensaje("No se pudo cargar la lista");
        return;
      }
      const datos = await respuesta.json();
      setEditoriales(datos);
    } catch {
      setMensaje("No se pudo conectar con el servidor");
    }
  }

  // Al montar
  useEffect(() => {
    cargarComics();
    cargarEditoriales();
  }, []);

  // Cambio de campo
  function cambiarCampo(evento) {
    const { name, value, type, checked } = evento.target;
    if (type === "checkbox") {
      setFormulario({ ...formulario, [name]: checked });
    } else {
      setFormulario({ ...formulario, [name]: value });
    }
  }

  // Crear o actualizar
  async function guardar(evento) {
    evento.preventDefault();
    setMensaje("");

    if (formulario.titulo.trim() === "") {
      setMensaje("El título es obligatorio");
      return;
    }
    if (formulario.editorialId === "") {
      setMensaje("Debes seleccionar una editorial");
      return;
    }

    const comic = {
      titulo: formulario.titulo,
      numeroEdicion: Number(formulario.numeroEdicion),
      fechaPublicacion: formulario.fechaPublicacion,
      precio: Number(formulario.precio),
      esPrimeraEdicion: formulario.esPrimeraEdicion,
      editorial: { id: formulario.editorialId },
    };

    let url = API_URL + "/comics";
    let metodo = "POST";
    if (editandoId !== null) {
      url = url + "/" + editandoId;
      metodo = "PUT";
    }

    try {
      const respuesta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(comic),
      });
      if (respuesta.ok) {
        cancelar();
        cargarComics();
      } else {
        // Errores
        const texto = await respuesta.text();
        if ((respuesta.status === 400 || respuesta.status === 409) && texto !== "" && !texto.startsWith("{")) {
          setMensaje(texto);
        } else {
          setMensaje("No se pudo guardar");
        }
      }
    } catch {
      setMensaje("No se pudo conectar con el servidor");
    }
  }

  // Editar
  function editar(comic) {
    setEditandoId(comic.id);
    setFormulario({
      titulo: comic.titulo ?? "",
      numeroEdicion: comic.numeroEdicion ?? "",
      fechaPublicacion: comic.fechaPublicacion ?? "",
      precio: comic.precio ?? "",
      esPrimeraEdicion: comic.esPrimeraEdicion ?? false,
      editorialId: comic.editorial ? comic.editorial.id : "",
    });
    setMensaje("");
  }

  // Cancelar
  function cancelar() {
    setEditandoId(null);
    setFormulario(formularioVacio);
  }

  async function eliminar(comic) {
    if (!window.confirm("¿Seguro que deseas eliminar " + comic.titulo + "?")) {
      return;
    }
    setMensaje("");

    try {
      const respuesta = await fetch(API_URL + "/comics/" + comic.id, {
        method: "DELETE",
      });
      if (respuesta.ok) {
        if (editandoId === comic.id) cancelar();
        cargarComics();
      } else {
        setMensaje("No se pudo eliminar el cómic");
      }
    } catch {
      setMensaje("No se pudo conectar con el servidor");
    }
  }

  return (
    <div>
      <h2>Cómics</h2>

      {mensaje !== "" && <p className="mensaje">{mensaje}</p>}

      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>N.º edición</th>
            <th>Fecha de publicación</th>
            <th>Precio</th>
            <th>Primera edición</th>
            <th>Editorial</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {comics.map((comic) => (
            <tr key={comic.id}>
              <td>{comic.titulo}</td>
              <td>{comic.numeroEdicion}</td>
              <td>{comic.fechaPublicacion}</td>
              <td>{comic.precio}</td>
              <td>{comic.esPrimeraEdicion ? "Sí" : "No"}</td>
              <td>{comic.editorial ? comic.editorial.nombre : ""}</td>
              <td>
                <button onClick={() => editar(comic)}>Editar</button>
                <button className="peligro" onClick={() => eliminar(comic)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>{editandoId === null ? "Nuevo cómic" : "Editar cómic"}</h3>
      <form onSubmit={guardar}>
        <label>
          Título
          <input type="text" name="titulo" value={formulario.titulo} onChange={cambiarCampo} />
        </label>
        <label>
          Número de edición
          <input type="number" required name="numeroEdicion" value={formulario.numeroEdicion} onChange={cambiarCampo} />
        </label>
        <label>
          Fecha de publicación
          <input type="date" required name="fechaPublicacion" value={formulario.fechaPublicacion} onChange={cambiarCampo} />
        </label>
        <label>
          Precio
          <input type="number" required step="0.01" name="precio" value={formulario.precio} onChange={cambiarCampo} />
        </label>
        <label className="casilla">
          <input type="checkbox" name="esPrimeraEdicion" checked={formulario.esPrimeraEdicion} onChange={cambiarCampo} />
          Es primera edición
        </label>
        <label>
          Editorial
          <select name="editorialId" value={formulario.editorialId} onChange={cambiarCampo}>
            <option value="">Selecciona una editorial</option>
            {editoriales.map((editorial) => (
              <option key={editorial.id} value={editorial.id}>
                {editorial.nombre}
              </option>
            ))}
          </select>
        </label>
        <div className="botones">
          <button type="submit">{editandoId === null ? "Guardar" : "Actualizar"}</button>
          <button type="button" className="secundario" onClick={cancelar}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default Comics;
