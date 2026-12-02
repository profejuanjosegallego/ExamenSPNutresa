import { useCallback, useEffect, useState } from 'react';
import Notification from './components/Notification.jsx';
import EditorialesView from './components/EditorialesView.jsx';
import ComicsView from './components/ComicsView.jsx';

export default function App() {
  const [view, setView] = useState('editoriales');
  const [notice, setNotice] = useState(null);

  const notify = useCallback((type, text) => setNotice({ type, text, id: Date.now() }), []);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 6000);
    return () => clearTimeout(t);
  }, [notice]);

  return (
    <div className="app">
      <header className="masthead">
        <h1>Universo Cómic</h1>
        <nav aria-label="Secciones">
          <button
            className={view === 'editoriales' ? 'tab active' : 'tab'}
            onClick={() => setView('editoriales')}
          >
            Editoriales
          </button>
          <button
            className={view === 'comics' ? 'tab active' : 'tab'}
            onClick={() => setView('comics')}
          >
            Cómics
          </button>
        </nav>
      </header>

      <Notification notice={notice} onClose={() => setNotice(null)} />

      <main>
        {view === 'editoriales' ? <EditorialesView notify={notify} /> : <ComicsView notify={notify} />}
      </main>
    </div>
  );
}