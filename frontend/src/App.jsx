import { useCallback, useEffect, useState } from "react";
import { editorialService } from "./services/editorialService";
import { comicService } from "./services/comicService";
import { EditorialSection } from "./components/EditorialSection";
import { ComicSection } from "./components/ComicSection";

export function App() {
  const [vista, setVista] = useState("editoriales");
  const [editoriales, setEditoriales] = useState([]);
  const [comics, setComics] = useState([]);

  const cargarDatos = useCallback(async () => {
    try {
      const [listaEditoriales, listaComics] = await Promise.all([
        editorialService.listar(),
        comicService.listar(),
      ]);
      setEditoriales(listaEditoriales);
      setComics(listaComics);
    } catch (error) {
      console.error("Error cargando datos:", error);
    }
  }, []);

  useEffect(() => {
    let activo = true;
    Promise.all([editorialService.listar(), comicService.listar()])
      .then(([listaEditoriales, listaComics]) => {
        if (activo) {
          setEditoriales(listaEditoriales);
          setComics(listaComics);
        }
      })
      .catch((error) => console.error("Error cargando datos:", error));

    return () => {
      activo = false;
    };
  }, []);

  return (
    <main className="container">
      <header>
        <h1>Universo Cómic - Gestión</h1>
        <nav className="tabs">
          <button
            className={vista === "editoriales" ? "active" : ""}
            onClick={() => setVista("editoriales")}
          >
            Editoriales
          </button>
          <button
            className={vista === "comics" ? "active" : ""}
            onClick={() => setVista("comics")}
          >
            Cómics
          </button>
        </nav>
      </header>

      {vista === "editoriales" ? (
        <EditorialSection editoriales={editoriales} onRecargar={cargarDatos} />
      ) : (
        <ComicSection
          comics={comics}
          editoriales={editoriales}
          onRecargar={cargarDatos}
        />
      )}
    </main>
  );
}

export default App;