import { useEffect, useRef } from 'react';

/**
 * Ventana modal de confirmación (reemplaza a window.confirm).
 * Se cierra con "Cancelar", con la tecla Escape o haciendo clic fuera del panel.
 */
export default function Confirmacion({ titulo, mensaje, onResponder }) {
  const botonCancelarRef = useRef(null);

  useEffect(() => {
    botonCancelarRef.current?.focus(); // el foco inicia en la opción segura
    const alPresionar = (e) => {
      if (e.key === 'Escape') onResponder(false);
    };
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, [onResponder]);

  return (
    <div className="modal-fondo" onClick={() => onResponder(false)}>
      <div
        className="modal panel"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        aria-describedby="modal-mensaje"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-alerta">⚠ Alerta de nivel omega</div>
        <h3 id="modal-titulo">{titulo}</h3>
        <p id="modal-mensaje">{mensaje}</p>
        <div className="acciones acciones--fin">
          <button ref={botonCancelarRef} className="btn btn--fantasma" onClick={() => onResponder(false)}>
            Cancelar
          </button>
          <button className="btn btn--peligro" onClick={() => onResponder(true)}>
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
