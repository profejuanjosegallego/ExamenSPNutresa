import { useState } from 'react';
import EditorialesView from './components/EditorialesView';
import ComicsView from './components/ComicsView';

export default function App() {
  const [vista, setVista] = useState('editoriales');
  const [toast, setToast] = useState(null);

  const mostrarNotificacion = (mensaje, tipo = 'exito') => {
    setToast({ mensaje, tipo });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  return (
    <div className="comic-app">
      {toast && (
        <div className={`comic-toast toast-${toast.tipo}`}>
          <span className="toast-burst">!</span>
          {toast.mensaje}
        </div>
      )}

      <header className="comic-header">
        <div className="header-brand">
          <div className="logo-burst">POW!</div>
          <div>
            <h1 className="comic-title">COMIC VAULT</h1>
            <p className="comic-tagline">SISTEMA DE GESTIÓN DE EDITORIALES Y CÓMICS • NUTRESA</p>
          </div>
        </div>

        <nav className="comic-nav">
          <button
            className={`nav-tab ${vista === 'editoriales' ? 'tab-active-yellow' : ''}`}
            onClick={() => setVista('editoriales')}
          >
            🏢 EDITORIALES
          </button>
          <button
            className={`nav-tab ${vista === 'comics' ? 'tab-active-red' : ''}`}
            onClick={() => setVista('comics')}
          >
            🦸 CÓMICS
          </button>
        </nav>
      </header>

      <main className="comic-main">
        {vista === 'editoriales' ? (
          <EditorialesView mostrarNotificacion={mostrarNotificacion} />
        ) : (
          <ComicsView mostrarNotificacion={mostrarNotificacion} />
        )}
      </main>
    </div>
  );
}
