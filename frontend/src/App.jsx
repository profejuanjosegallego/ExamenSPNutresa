import { useCallback, useEffect, useState } from 'react';
import { comicsApi, editorialesApi } from './api';
import Fondo from './components/Fondo';
import Confirmacion from './components/Confirmacion';
import Editoriales from './components/Editoriales';
import Comics from './components/Comics';
import Personajes from './components/Personajes';

const formatoDinero = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'USD' });

/**
 * Componente principal.
 * Carga editoriales y cómics una sola vez y los comparte con las dos vistas,
 * así las estadísticas y el <select> de editoriales siempre están sincronizados.
 */
export default function App() {
  const [vista, setVista] = useState('editoriales');
  const [editoriales, setEditoriales] = useState([]);
  const [comics, setComics] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorConexion, setErrorConexion] = useState('');
  const [notificaciones, setNotificaciones] = useState([]);
  const [confirmacion, setConfirmacion] = useState(null); // { titulo, mensaje, resolver }

  const recargar = useCallback(async () => {
    try {
      const [listaEditoriales, listaComics] = await Promise.all([
        editorialesApi.listar(),
        comicsApi.listar(),
      ]);
      setEditoriales(listaEditoriales);
      setComics(listaComics);
      setErrorConexion('');
    } catch {
      setErrorConexion(
        'No hay señal con la base de operaciones (http://localhost:8080). Verifica que el back-end esté corriendo.',
      );
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    recargar();
  }, [recargar]);

  // Si la API está apagada, se reintenta cada 5 segundos: apenas el back-end arranque,
  // la página se reconecta sola sin tener que recargarla.
  useEffect(() => {
    if (!errorConexion) return;
    const intervalo = setInterval(recargar, 5000);
    return () => clearInterval(intervalo);
  }, [errorConexion, recargar]);

  // Muestra un mensaje temporal en la esquina (tipo: "exito" o "error")
  const notificar = useCallback((texto, tipo = 'exito') => {
    const id = crypto.randomUUID();
    setNotificaciones((lista) => [...lista, { id, texto, tipo }]);
    setTimeout(() => setNotificaciones((lista) => lista.filter((n) => n.id !== id)), 3800);
  }, []);

  // Abre el modal y devuelve una promesa que se resuelve con true/false
  const confirmar = useCallback(
    (titulo, mensaje) => new Promise((resolver) => setConfirmacion({ titulo, mensaje, resolver })),
    [],
  );

  const responderConfirmacion = useCallback(
    (respuesta) => {
      confirmacion?.resolver(respuesta);
      setConfirmacion(null);
    },
    [confirmacion],
  );

  // Estadísticas del panel superior
  const activas = editoriales.filter((e) => e.activa).length;
  const primerasEdiciones = comics.filter((c) => c.esPrimeraEdicion).length;
  const valorCatalogo = comics.reduce((total, c) => total + (c.precio ?? 0), 0);

  const estadisticas = [
    { etiqueta: 'Editoriales', valor: editoriales.length, detalle: `${activas} activas` },
    { etiqueta: 'Cómics', valor: comics.length, detalle: 'en el archivo' },
    { etiqueta: 'Primeras ediciones', valor: primerasEdiciones, detalle: 'piezas de colección' },
    { etiqueta: 'Valor del catálogo', valor: formatoDinero.format(valorCatalogo), detalle: 'suma de precios' },
  ];

  const compartido = { editoriales, comics, recargar, notificar, confirmar };

  return (
    <>
      <Fondo />

      <div className="contenedor">
        <header className="cabecera">
          <div className="cabecera-estado">
            <span className={`punto ${errorConexion ? 'punto--caido' : 'punto--activo'}`} />
            {errorConexion ? 'SIN SEÑAL' : 'ENLACE ACTIVO'} · API :8080
          </div>

          <p className="cabecera-protocolo">Protocolo // Día del Juicio</p>
          <h1 className="titulo-glitch" data-texto="UNIVERSO CÓMIC">
            UNIVERSO CÓMIC
          </h1>
          <p className="cabecera-sub">
            Centro de mando del multiverso editorial. Registra editoriales, cataloga cada cómic y
            protege el archivo antes de que llegue el fin.
          </p>
        </header>

        <section className="estadisticas" aria-label="Resumen del archivo">
          {estadisticas.map((e) => (
            <article key={e.etiqueta} className="estadistica panel">
              <span className="estadistica-etiqueta">{e.etiqueta}</span>
              <strong className="estadistica-valor">{cargando ? '—' : e.valor}</strong>
              <span className="estadistica-detalle">{e.detalle}</span>
            </article>
          ))}
        </section>

        {errorConexion && (
          <div className="alerta alerta--error alerta--conexion" role="alert">
            <strong>{errorConexion}</strong>
            <p>Para encender la API, abre una terminal en la raíz del proyecto y ejecuta:</p>
            <code>mvnw.cmd spring-boot:run</code>
            <span className="alerta-nota">
              (en Linux o Mac: <code>./mvnw spring-boot:run</code>, o usa <code>iniciar.bat</code> /{' '}
              <code>iniciar.sh</code> para arrancar todo). Esta página se reconectará sola.
            </span>
          </div>
        )}

        <nav className="pestanas" role="tablist">
          <button
            role="tab"
            aria-selected={vista === 'editoriales'}
            className={`pestana ${vista === 'editoriales' ? 'pestana--activa' : ''}`}
            onClick={() => setVista('editoriales')}
          >
            <span className="pestana-numero">01</span> Editoriales
          </button>
          <button
            role="tab"
            aria-selected={vista === 'comics'}
            className={`pestana ${vista === 'comics' ? 'pestana--activa' : ''}`}
            onClick={() => setVista('comics')}
          >
            <span className="pestana-numero">02</span> Cómics
          </button>
          <button
            role="tab"
            aria-selected={vista === 'personajes'}
            className={`pestana ${vista === 'personajes' ? 'pestana--activa' : ''}`}
            onClick={() => setVista('personajes')}
          >
            <span className="pestana-numero">03</span> Personajes
          </button>
        </nav>

        <main>
          {vista === 'editoriales' && <Editoriales {...compartido} />}
          {vista === 'comics' && <Comics {...compartido} />}
          {vista === 'personajes' && <Personajes {...compartido} />}
        </main>
      </div>

      <div className="notificaciones" aria-live="polite">
        {notificaciones.map((n) => (
          <div key={n.id} className={`notificacion notificacion--${n.tipo}`}>
            {n.texto}
          </div>
        ))}
      </div>

      {confirmacion && (
        <Confirmacion
          titulo={confirmacion.titulo}
          mensaje={confirmacion.mensaje}
          onResponder={responderConfirmacion}
        />
      )}
    </>
  );
}
