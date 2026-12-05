import { motion } from 'motion/react';
import Explosion from './Explosion';

// Título de sección: una explosión con onomatopeya que "estalla" al aparecer
// y se sale de la retícula hacia la izquierda, seguida del título y una
// línea de puntos Ben-Day.
function TituloVineta({ texto, onomatopeya }) {
  return (
    <div className="relative mt-4 mb-8 flex items-center gap-1">
      <motion.div
        className="-ml-3 size-24 shrink-0 sm:-ml-10 sm:size-28"
        initial={{ scale: 0, rotate: -60 }}
        animate={{ scale: 1, rotate: -12 }}
        transition={{ type: 'spring', stiffness: 260, damping: 12 }}
      >
        <Explosion texto={onomatopeya} className="size-full drop-shadow-[4px_4px_0_var(--color-tinta)]" />
      </motion.div>

      <motion.h2
        className="font-rotulo text-2xl leading-none tracking-wide sm:text-3xl"
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {texto}
      </motion.h2>

      <div aria-hidden="true" className="trama-tinta ml-4 h-3 flex-1 opacity-60" />
    </div>
  );
}

export default TituloVineta;
