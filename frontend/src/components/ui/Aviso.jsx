import { AnimatePresence, motion } from 'motion/react';
import Explosion from './Explosion';

// Aviso flotante de éxito: una explosión con onomatopeya que estalla en la
// esquina y se va sola. aria-live="polite" lo anuncia a lectores de pantalla.
function Aviso({ aviso }) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-40 sm:right-8 sm:bottom-8">
      <AnimatePresence>
        {aviso && (
          <motion.div
            key={aviso.id}
            role="status"
            className="flex items-center gap-1 border-3 border-tinta bg-white py-2 pr-5 pl-2 shadow-vineta"
            initial={{ scale: 0.3, rotate: -18, opacity: 0 }}
            animate={{ scale: 1, rotate: -3, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 420, damping: 16 }}
          >
            <Explosion texto={aviso.onomatopeya} className="size-20 shrink-0" />
            <p className="font-extrabold [font-stretch:110%]">{aviso.texto}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Aviso;
