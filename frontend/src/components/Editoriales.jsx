import { useState, useEffect } from "react";
import { API_URL } from "../api";

// Formulario vacío
const formularioVacio = {
  nombre: "",
  paisOrigen: "",
  anioFundacion: "",
  sitioWeb: "",
  activa: true,
};

function Editoriales() {
  const [editoriales, setEditoriales] = useState([]);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // Cargar lista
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

    if (formulario.nombre.trim() === "") {
      setMensaje("El nombre es obligatorio");
      return;
    }

    const editorial = {
      nombre: formulario.nombre,
      paisOrigen: formulario.paisOrigen,
      anioFundacion: Number(formulario.anioFundacion),
      sitioWeb: formulario.sitioWeb,
      activa: formulario.activa,
    };

    let url = API_URL + "/editoriales";
    let metodo = "POST";
    if (editandoId !== null) {
      url = url + "/" + editandoId;
      metodo = "PUT";
    }

    try {
      const respuesta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editorial),
      });
      if (respuesta.ok) {
        cancelar();
        cargarEditoriales();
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
  function editar(editorial) {
    setEditandoId(editorial.id);
    setFormulario({
      nombre: editorial.nombre ?? "",
      paisOrigen: editorial.paisOrigen ?? "",
      anioFundacion: editorial.anioFundacion ?? "",
      sitioWeb: editorial.sitioWeb ?? "",
      activa: editorial.activa ?? false,
    });
    setMensaje("");
  }

  // Cancelar
  function cancelar() {
    setEditandoId(null);
    setFormulario(formularioVacio);
  }

  async function eliminar(editorial) {
    if (!window.confirm("¿Seguro que deseas eliminar " + editorial.nombre + "?")) {
      return;
    }
    setMensaje("");

    try {
      const respuesta = await fetch(API_URL + "/editoriales/" + editorial.id, {
        method: "DELETE",
      });
      if (respuesta.status === 409) {
        // Errores
        setMensaje(await respuesta.text());
      } else if (respuesta.ok) {
        if (editandoId === editorial.id) cancelar();
        cargarEditoriales();
      } else {
        setMensaje("No se pudo eliminar la editorial");
      }
    } catch {
      setMensaje("No se pudo conectar con el servidor");
    }
  }

  return (
    <div>
      <h2>Editoriales</h2>

      {mensaje !== "" && <p className="mensaje">{mensaje}</p>}

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>País de origen</th>
            <th>Año de fundación</th>
            <th>Sitio web</th>
            <th>Activa</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {editoriales.map((editorial) => (
            <tr key={editorial.id}>
              <td>{editorial.nombre}</td>
              <td>{editorial.paisOrigen}</td>
              <td>{editorial.anioFundacion}</td>
              <td>{editorial.sitioWeb}</td>
              <td>{editorial.activa ? "Sí" : "No"}</td>
              <td>
                <button onClick={() => editar(editorial)}>Editar</button>
                <button className="peligro" onClick={() => eliminar(editorial)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>{editandoId === null ? "Nueva editorial" : "Editar editorial"}</h3>
      <form onSubmit={guardar}>
        <label>
          Nombre
          <input type="text" name="nombre" value={formulario.nombre} onChange={cambiarCampo} />
        </label>
        <label>
          País de origen
          <input type="text" name="paisOrigen" value={formulario.paisOrigen} onChange={cambiarCampo} />
        </label>
        <label>
          Año de fundación
          <input type="number" required name="anioFundacion" value={formulario.anioFundacion} onChange={cambiarCampo} />
        </label>
        <label>
          Sitio web
          <input type="text" name="sitioWeb" value={formulario.sitioWeb} onChange={cambiarCampo} />
        </label>
        <label className="casilla">
          <input type="checkbox" name="activa" checked={formulario.activa} onChange={cambiarCampo} />
          Activa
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

export default Editoriales;
