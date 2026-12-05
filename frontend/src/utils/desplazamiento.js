// Sube al inicio de la página. Si el usuario pidió reducir el movimiento,
// salta sin animación.
export function subirAlFormulario() {
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducir ? 'auto' : 'smooth' });
}
