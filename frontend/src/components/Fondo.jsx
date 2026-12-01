import { useEffect, useRef } from 'react';
import { FONDOS } from '../data/imagenes';

/**
 * Fondo animado "Día del Juicio": diseño original (sin imágenes con derechos de autor).
 * - Capas CSS: cielo de tormenta, rejilla hexagonal, sello de energía girando y relámpagos.
 * - Canvas: chispas verdes y brasas que suben lentamente.
 * Respeta "prefers-reduced-motion": si el usuario pide menos movimiento, no se animan las chispas.
 */
export default function Fondo() {
  const canvasRef = useRef(null);
  const fondoRef = useRef(null);

  // Progreso del scroll (0 = arriba, 1 = abajo) para cruzar las imágenes de fondo
  useEffect(() => {
    if (!FONDOS.arriba && !FONDOS.abajo) return;
    const actualizar = () => {
      const maximo = document.documentElement.scrollHeight - window.innerHeight;
      const progreso = maximo > 0 ? Math.min(1, Math.max(0, window.scrollY / maximo)) : 0;
      fondoRef.current?.style.setProperty('--progreso', progreso.toFixed(3));
    };
    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    window.addEventListener('resize', actualizar);
    return () => {
      window.removeEventListener('scroll', actualizar);
      window.removeEventListener('resize', actualizar);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ancho = 0;
    let alto = 0;
    let particulas = [];
    let animacionId;

    const crearParticula = (desdeAbajo) => {
      const esBrasa = Math.random() < 0.22; // algunas chispas naranjas para dar contraste
      return {
        x: Math.random() * ancho,
        y: desdeAbajo ? alto + Math.random() * 40 : Math.random() * alto,
        radio: Math.random() * 1.8 + 0.4,
        velocidadY: Math.random() * 0.6 + 0.2,
        deriva: (Math.random() - 0.5) * 0.3,
        fase: Math.random() * Math.PI * 2,
        color: esBrasa ? '255, 140, 60' : '60, 255, 150',
        vida: Math.random() * 0.6 + 0.4,
      };
    };

    const ajustarTamano = () => {
      const dpr = window.devicePixelRatio || 1;
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = ancho * dpr;
      canvas.height = alto * dpr;
      canvas.style.width = `${ancho}px`;
      canvas.style.height = `${alto}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cantidad = Math.min(140, Math.floor((ancho * alto) / 11000));
      particulas = Array.from({ length: cantidad }, () => crearParticula(false));
    };

    const dibujar = () => {
      ctx.clearRect(0, 0, ancho, alto);
      for (const p of particulas) {
        p.y -= p.velocidadY;
        p.fase += 0.02;
        p.x += p.deriva + Math.sin(p.fase) * 0.25;

        // Las chispas se desvanecen a medida que suben
        const opacidad = Math.max(0, Math.min(1, p.y / alto)) * p.vida;
        const brillo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radio * 6);
        brillo.addColorStop(0, `rgba(${p.color}, ${opacidad})`);
        brillo.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = brillo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio * 6, 0, Math.PI * 2);
        ctx.fill();

        if (p.y < -20) Object.assign(p, crearParticula(true));
      }
      animacionId = requestAnimationFrame(dibujar);
    };

    ajustarTamano();
    window.addEventListener('resize', ajustarTamano);
    if (reducirMovimiento) {
      // Un solo cuadro estático
      dibujar();
      cancelAnimationFrame(animacionId);
    } else {
      dibujar();
    }

    return () => {
      cancelAnimationFrame(animacionId);
      window.removeEventListener('resize', ajustarTamano);
    };
  }, []);

  return (
    <div className="fondo" aria-hidden="true" ref={fondoRef}>
      <div className="fondo-cielo" />
      {FONDOS.arriba && (
        <div className="fondo-imagen fondo-imagen--arriba" style={{ backgroundImage: `url("${FONDOS.arriba}")` }} />
      )}
      {FONDOS.abajo && (
        <div className="fondo-imagen fondo-imagen--abajo" style={{ backgroundImage: `url("${FONDOS.abajo}")` }} />
      )}
      <div className="fondo-nubes" />
      <div className="fondo-sello">
        <div className="sello-anillo sello-anillo--exterior" />
        <div className="sello-anillo sello-anillo--interior" />
        <div className="sello-nucleo" />
      </div>
      <div className="fondo-hex" />
      <div className="fondo-relampago" />
      <canvas ref={canvasRef} className="fondo-chispas" />
      <div className="fondo-vineta" />
    </div>
  );
}
