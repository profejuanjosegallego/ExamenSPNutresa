// Botón de cómic: contorno grueso y sombra dura. Al pasar el mouse se
// "levanta" y al hacer clic se "hunde" sobre su sombra.
const VARIANTES = {
  primario: 'bg-rojo-benday text-white',
  secundario: 'bg-white text-tinta',
  editar: 'bg-cian-imprenta text-white',
  peligro: 'bg-tinta text-papel',
};

function Boton({ variante = 'primario', className = '', children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex cursor-pointer items-center justify-center border-3 border-tinta px-4 py-2 text-sm font-extrabold tracking-wide [font-stretch:115%] shadow-boton transition-[translate,box-shadow] duration-100 hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_0_var(--color-tinta)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variante]} ${className}`}
    >
      {children}
    </button>
  );
}

export default Boton;
