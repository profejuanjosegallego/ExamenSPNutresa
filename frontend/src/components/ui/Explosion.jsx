// Explosión de cómic en SVG (estrella de picos irregulares).
// Los puntos se calculan una sola vez: picos largos y cortos alternados.
function calcularPuntos(picos = 14, radioExterno = 48, radioInterno = 34) {
  const puntos = [];
  for (let i = 0; i < picos * 2; i++) {
    const esPico = i % 2 === 0;
    const radio = esPico ? radioExterno - (i % 4 === 0 ? 0 : 6) : radioInterno;
    const angulo = (Math.PI * i) / picos - Math.PI / 2;
    const x = 50 + radio * Math.cos(angulo);
    const y = 50 + radio * Math.sin(angulo);
    puntos.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return puntos.join(' ');
}

const PUNTOS = calcularPuntos();

function Explosion({ texto, className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon
        points={PUNTOS}
        className="fill-amarillo-pow stroke-tinta"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {texto && (
        <text
          x="50"
          y="52"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-rojo-benday stroke-tinta font-rotulo"
          fontSize={texto.length > 5 ? 22 : 27}
          strokeWidth="1"
          paintOrder="stroke"
          transform="rotate(-6 50 50)"
        >
          {texto}
        </text>
      )}
    </svg>
  );
}

export default Explosion;
