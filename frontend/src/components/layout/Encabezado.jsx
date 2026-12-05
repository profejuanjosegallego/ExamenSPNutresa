import { motion } from 'motion/react';
import Explosion from '../ui/Explosion';

const VISTAS = [
  { id: 'editoriales', etiqueta: 'Editoriales' },
  { id: 'comics', etiqueta: 'Cómics' },
];

// Banda roja con borde inferior en diagonal (constructivismo) y trama de
// puntos Ben-Day encima (pop art). La pestaña amarilla se desliza entre
// botones gracias a layoutId de Motion.
function Encabezado({ vista, onCambiarVista }) {
  return (
    <header className="relative bg-rojo-benday pb-12 text-white [clip-path:polygon(0_0,100%_0,100%_72%,0_100%)]">
      <div aria-hidden="true" className="trama-tinta pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-4 px-6 pt-5 sm:px-8">
        <h1 className="flex -rotate-2 items-center gap-3 font-rotulo text-2xl leading-none tracking-wide [text-shadow:4px_4px_0_var(--color-tinta)] sm:text-3xl">
          <Explosion className="size-12 shrink-0 sm:size-16" />
          Universo Cómic
        </h1>

        <nav aria-label="Secciones" className="flex gap-4">
          {VISTAS.map(({ id, etiqueta }) => {
            const activa = vista === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onCambiarVista(id)}
                aria-current={activa ? 'page' : undefined}
                className="relative -skew-x-12 cursor-pointer border-3 border-tinta bg-white px-5 py-2 font-rotulo text-lg tracking-wider text-tinta shadow-boton transition-[translate,box-shadow] duration-100 hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
              >
                {activa && (
                  <motion.span
                    layoutId="pestana-activa"
                    className="absolute inset-0 bg-amarillo-pow"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <span className="relative inline-block skew-x-12">{etiqueta}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export default Encabezado;
