import { useState } from 'react'
import Editoriales from './components/Editoriales.jsx'
import Comics from './components/Comics.jsx'

export default function App() {
  const [vista, setVista] = useState('editoriales')

  return (
    <div className="container">
      <h1>🦸 Universo Cómic</h1>
      <nav>
        <button className={vista === 'editoriales' ? 'active' : ''} onClick={() => setVista('editoriales')}>
          Editoriales
        </button>
        <button className={vista === 'comics' ? 'active' : ''} onClick={() => setVista('comics')}>
          Cómics
        </button>
      </nav>
      {vista === 'editoriales' ? <Editoriales /> : <Comics />}
    </div>
  )
}
