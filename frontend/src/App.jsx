import { useState } from "react";
import Editoriales from "./components/Editoriales";
import Comics from "./components/Comics";
import "./App.css";

function App() {
  // Vista actual
  const [vista, setVista] = useState("editoriales");

  return (
    <div className="contenedor">
      <h1>Universo Cómic</h1>

      <div className="pestanas">
        <button
          className={vista === "editoriales" ? "activa" : ""}
          onClick={() => setVista("editoriales")}
        >
          Editoriales
        </button>
        <button
          className={vista === "comics" ? "activa" : ""}
          onClick={() => setVista("comics")}
        >
          Cómics
        </button>
      </div>

      {vista === "editoriales" ? <Editoriales /> : <Comics />}
    </div>
  );
}

export default App;
