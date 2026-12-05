import { motion } from 'motion/react';

// Aviso de error como cartela de cómic: amarillo, contorno grueso y una
// onomatopeya. Tiembla al aparecer (key={mensaje} repite el temblor con
// cada error nuevo). role="alert" hace que los lectores de pantalla lo anuncien.
function MensajeError({ mensaje }) {
  if (!mensaje) return null;

  return (
    <motion.div
      key={mensaje}
      role="alert"
      className="mb-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-3 border-tinta bg-amarillo-pow px-4 py-3 shadow-boton"
      initial={{ x: 0 }}
      animate={{ x: [0, -10, 9, -7, 5, -2, 0] }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <span className="font-rotulo text-2xl leading-none tracking-wide text-rojo-benday">¡CRASH!</span>
      <p className="font-semibold">{mensaje}</p>
    </motion.div>
  );
}

export default MensajeError;
