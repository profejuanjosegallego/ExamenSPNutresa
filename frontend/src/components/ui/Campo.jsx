// Etiqueta + control de formulario. El input va como children y usa la
// clase "entrada" definida en index.css.
function Campo({ etiqueta, className = '', children }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm font-bold ${className}`}>
      {etiqueta}
      {children}
    </label>
  );
}

export default Campo;
