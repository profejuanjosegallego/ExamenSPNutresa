import { useState } from 'react';
import { portadaDe } from '../data/imagenes';

// Color estable por editorial (mismo nombre -> mismo tono)
const tonoDe = (texto = '') => [...texto].reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) % 360, 140);

/**
 * Portada de un cómic.
 * - Si en data/imagenes.js hay una imagen para ese título, la muestra.
 * - Si no, dibuja una portada original con título, número, año y editorial.
 */
export default function Portada({ comic, tamano = 'mini' }) {
  const [fallo, setFallo] = useState(false);
  const imagen = portadaDe(comic.titulo);
  const editorial = comic.editorial?.nombre ?? '';
  const anio = comic.fechaPublicacion?.slice(0, 4) ?? '';

  if (imagen && !fallo) {
    return (
      <img
        className={`portada portada--${tamano}`}
        src={imagen}
        alt={`Portada de ${comic.titulo}`}
        loading="lazy"
        onError={() => setFallo(true)}
      />
    );
  }

  return (
    <div
      className={`portada portada--${tamano} portada--dibujada`}
      style={{ '--tono': tonoDe(editorial) }}
      role="img"
      aria-label={`Portada ilustrada de ${comic.titulo}`}
    >
      <span className="portada-editorial">{editorial.replace(/\s*comics?$/i, '') || 'Cómic'}</span>
      <span className="portada-numero">#{comic.numeroEdicion ?? '?'}</span>
      <span className="portada-titulo">{comic.titulo}</span>
      <span className="portada-anio">{anio}</span>
    </div>
  );
}
