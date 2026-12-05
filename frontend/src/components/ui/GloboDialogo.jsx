// Globo de diálogo de cómic: se usa como título del formulario y se monta
// sobre el borde superior de la viñeta.
function GloboDialogo({ children }) {
  return (
    <div className="relative mb-6 -mt-14 inline-block sm:-mt-16">
      <h3 className="relative z-10 rounded-[2rem] border-3 border-tinta bg-white px-6 py-2 font-rotulo text-xl tracking-wide sm:text-2xl">
        {children}
      </h3>
      {/* Colita del globo: un cuadrado girado con solo dos bordes */}
      <span
        aria-hidden="true"
        className="absolute -bottom-2.5 left-8 z-20 size-5 rotate-45 border-r-3 border-b-3 border-tinta bg-white"
      />
    </div>
  );
}

export default GloboDialogo;
