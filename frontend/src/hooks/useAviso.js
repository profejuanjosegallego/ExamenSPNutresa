import { useCallback, useEffect, useRef, useState } from 'react';

// Maneja un aviso temporal (onomatopeya + texto) que se oculta solo.
// Devuelve [aviso, mostrarAviso].
export function useAviso(duracion = 2600) {
  const [aviso, setAviso] = useState(null);
  const temporizador = useRef(null);

  const mostrarAviso = useCallback(
    (onomatopeya, texto) => {
      clearTimeout(temporizador.current);
      // El id cambia en cada aviso para que la animación se repita
      setAviso({ id: Date.now(), onomatopeya, texto });
      temporizador.current = setTimeout(() => setAviso(null), duracion);
    },
    [duracion],
  );

  // Si el componente desaparece, se cancela el temporizador pendiente
  useEffect(() => () => clearTimeout(temporizador.current), []);

  return [aviso, mostrarAviso];
}
