import { useId } from 'react';

// Combinaciones de tintas de imprenta para las portadas
const PALETAS = [
  { fondo: 'var(--color-rojo-benday)', banda: 'var(--color-amarillo-pow)', puntos: 'var(--color-tinta)', texto: '#fff' },
  { fondo: 'var(--color-cian-imprenta)', banda: 'var(--color-amarillo-pow)', puntos: 'var(--color-papel)', texto: '#fff' },
  { fondo: 'var(--color-amarillo-pow)', banda: 'var(--color-rojo-benday)', puntos: 'var(--color-tinta)', texto: 'var(--color-tinta)' },
  { fondo: 'var(--color-rosa-trama)', banda: 'var(--color-cian-imprenta)', puntos: 'var(--color-rojo-benday)', texto: 'var(--color-tinta)' },
  { fondo: 'var(--color-tinta)', banda: 'var(--color-rojo-benday)', puntos: 'var(--color-amarillo-pow)', texto: 'var(--color-amarillo-pow)' },
];

// Convierte un texto en un número entero (siempre el mismo para el mismo texto)
function hashTexto(texto) {
  let hash = 5381;
  for (const letra of texto) {
    hash = ((hash << 5) + hash + letra.charCodeAt(0)) | 0;
  }
  // Mezcla final ("avalancha"): títulos parecidos terminan muy distintos
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x45d9f3b);
  hash ^= hash >>> 16;
  return hash >>> 0; // entero positivo
}

// "Batman: Year One" -> "BY"
function iniciales(titulo) {
  const palabras = titulo.match(/[\p{L}\p{N}]+/gu) ?? [];
  return palabras.slice(0, 2).map((p) => p[0].toUpperCase()).join('') || '?';
}

// Portada generativa: los colores y la composición salen del título, así
// cada cómic tiene una portada distinta pero siempre la misma.
function PortadaComic({ titulo = '', numero, className = '', decorativa = false }) {
  const idTrama = `trama-${useId().replace(/:/g, '')}`;
  const hash = hashTexto(titulo || 'Universo Cómic');
  const paleta = PALETAS[hash % PALETAS.length];

  // Variaciones de composición derivadas del hash
  const yBanda = 22 + (hash % 18); // altura de la banda diagonal
  const inclinacion = (hash % 2 === 0 ? 1 : -1) * (6 + (hash % 9));
  const xCirculo = 14 + ((hash >>> 3) % 32);
  const yCirculo = 26 + ((hash >>> 5) % 22);
  const tamPunto = 1 + ((hash >>> 7) % 3) * 0.35;

  return (
    <svg
      viewBox="0 0 60 80"
      className={className}
      role={decorativa ? undefined : 'img'}
      aria-hidden={decorativa ? 'true' : undefined}
      aria-label={decorativa ? undefined : `Portada generada para ${titulo || 'un cómic nuevo'}`}
    >
      <defs>
        <pattern id={idTrama} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r={tamPunto} style={{ fill: paleta.puntos }} />
        </pattern>
      </defs>

      <rect width="60" height="80" style={{ fill: paleta.fondo }} />
      <circle cx={xCirculo} cy={yCirculo} r="20" fill={`url(#${idTrama})`} />
      <polygon
        points={`0,${yBanda} 60,${yBanda + inclinacion} 60,${yBanda + inclinacion + 12} 0,${yBanda + 12}`}
        style={{ fill: paleta.banda, stroke: 'var(--color-tinta)' }}
        strokeWidth="1.5"
      />

      {/* Cabecera de la revista */}
      <rect width="60" height="11" style={{ fill: 'var(--color-tinta)' }} />
      <text x="4" y="8.3" className="font-rotulo" fontSize="8" style={{ fill: 'var(--color-papel)' }}>
        UNIVERSO
      </text>
      {numero !== '' && numero != null && (
        <text x="56" y="8.3" textAnchor="end" className="font-rotulo" fontSize="7" style={{ fill: 'var(--color-amarillo-pow)' }}>
          #{numero}
        </text>
      )}

      {/* Iniciales del título como gran rótulo */}
      <text
        x="30"
        y="72"
        textAnchor="middle"
        className="font-rotulo"
        fontSize="22"
        strokeWidth="1"
        paintOrder="stroke"
        style={{ fill: paleta.texto, stroke: 'var(--color-tinta)' }}
      >
        {iniciales(titulo)}
      </text>

      <rect x="1" y="1" width="58" height="78" fill="none" style={{ stroke: 'var(--color-tinta)' }} strokeWidth="2" />
    </svg>
  );
}

export default PortadaComic;
