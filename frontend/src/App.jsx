import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Encabezado from './components/layout/Encabezado';
import Editoriales from './components/Editoriales';
import Comics from './components/Comics';

function App() {
  // Vista activa: 'editoriales' o 'comics'
  const [vista, setVista] = useState('editoriales');

  return (
    // reducedMotion="user": si el sistema pide reducir movimiento, Motion
    // quita las animaciones de transformación.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Encabezado vista={vista} onCambiarVista={setVista} />

        <main className="mx-auto max-w-6xl px-6 pb-16 sm:px-8">
          {vista === 'editoriales' ? <Editoriales /> : <Comics />}
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
