import { useState } from "react";
import EditorialesPage from "./pages/EditorialesPage";
import ComicsPage from "./pages/ComicsPage";

export default function App() {
  const [vista, setVista] = useState("editoriales");

  return (
    <div className="container">
      <h1>Universo Cómic</h1>
      <nav>
        <button
          className={vista === "editoriales" ? "activo" : ""}
          onClick={() => setVista("editoriales")}
        >
          Editoriales
        </button>
        <button
          className={vista === "comics" ? "activo" : ""}
          onClick={() => setVista("comics")}
        >
          Cómics
        </button>
      </nav>

      {vista === "editoriales" ? <EditorialesPage /> : <ComicsPage />}
    </div>
  );
}