import { useEffect, useState } from 'react';
import { comicsApi, editorialesApi } from '../api';
import { EQUIPOS, MES_PORTADA, PERSONAJES, comicsDelPersonaje, esDebut } from '../data/personajes';
import { IMAGENES_PERSONAJES } from '../data/imagenes';
import Portada from './Portada';

const ROLES = {
  heroe: { texto: 'Héroe', clase: 'insignia--verde' },
  antiheroe: { texto: 'Antihéroe', clase: 'insignia--dorada' },
  villano: { texto: 'Villano', clase: 'insignia--roja' },
};

const formatoDinero = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'USD' });

// Precios de portada antiguos se leen mejor en centavos: 0.12 -> "12¢"
const precioPortada = (precio) => (precio < 1 ? `${Math.round(precio * 100)}¢` : formatoDinero.format(precio));

const tituloDebut = (p) => `${p.primeraAparicion.comic} #${p.primeraAparicion.numero}`;

const sinTildes = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/**
 * Imagen del personaje:
 *  1) Si configuraste su imagen de cómic (data/imagenes.js), se muestra en grande
 *     y la foto del actor que lo interpreta aparece en pequeño en la esquina.
 *  2) Si no, se muestra la foto del actor (Wikimedia Commons).
 *  3) Si ninguna carga, las iniciales.
 */
function Foto({ personaje, className = '' }) {
  const [fallo, setFallo] = useState(false);
  const [falloComic, setFalloComic] = useState(false);
  const color = EQUIPOS[personaje.equipo].color;
  const imagenComic = IMAGENES_PERSONAJES[personaje.id] ?? personaje.imagen ?? null;
  const fotoActor = !fallo ? personaje.foto?.url : null;

  if (imagenComic && !falloComic) {
    return (
      <div className={`retrato-doble ${className}`}>
        <img
          className="foto"
          src={imagenComic}
          alt={`${personaje.nombre} en los cómics`}
          loading="lazy"
          onError={() => setFalloComic(true)}
        />
        {fotoActor && (
          <img
            className="foto-actor"
            src={fotoActor}
            alt={`${personaje.actor}, quien lo interpreta`}
            title={`Interpretado por ${personaje.actor}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFallo(true)}
          />
        )}
      </div>
    );
  }

  const src = fotoActor;
  if (!src) {
    const iniciales = personaje.nombre
      .split(/\s+/)
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return (
      <div className={`foto foto--vacia ${className}`} style={{ '--color-equipo': color }}>
        {iniciales}
      </div>
    );
  }
  return (
    <img
      className={`foto ${className}`}
      src={src}
      alt={`${personaje.actor}, quien interpreta a ${personaje.nombre}`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFallo(true)}
    />
  );
}

function CreditoFoto({ foto }) {
  if (!foto) return null;
  return (
    <p className="credito">
      Foto:{' '}
      <a href={foto.fuente} target="_blank" rel="noreferrer">
        {foto.autor}
      </a>{' '}
      · {foto.licencia} · Wikimedia Commons
    </p>
  );
}

/** Ficha completa del personaje: biografía, primera aparición y cómics de tu catálogo. */
function Ficha({ personaje, comics, onAgregarDebut, agregando, onCerrar }) {
  const info = EQUIPOS[personaje.equipo];
  const enCatalogo = comicsDelPersonaje(personaje, comics);
  const total = enCatalogo.reduce((suma, c) => suma + (c.precio ?? 0), 0);
  const debutYaEsta = comics.some((c) => esDebut(personaje, c));
  const { comic, numero, anio, precio } = personaje.primeraAparicion;

  useEffect(() => {
    const alPresionar = (e) => e.key === 'Escape' && onCerrar();
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, [onCerrar]);

  return (
    <div className="modal-fondo" onClick={onCerrar}>
      <article
        className="panel ficha"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ficha-nombre"
        style={{ '--color-equipo': info.color }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="ficha-cerrar" onClick={onCerrar} aria-label="Cerrar ficha">
          ✕
        </button>

        <div className="ficha-lateral">
          <Foto personaje={personaje} className="ficha-foto" />
          <CreditoFoto foto={personaje.foto} />
          <dl className="ficha-datos">
            <div>
              <dt>Actor / actriz</dt>
              <dd>{personaje.actor}</dd>
            </div>
            <div>
              <dt>Equipo</dt>
              <dd>{info.nombre}</dd>
            </div>
            <div>
              <dt>Creado por</dt>
              <dd>{personaje.creadores}</dd>
            </div>
          </dl>
        </div>

        <div className="ficha-cuerpo">
          <span className="tarjeta-equipo">{info.nombre}</span>
          <h3 id="ficha-nombre">{personaje.nombre}</h3>
          <p className="tarjeta-identidad">{personaje.identidad}</p>
          <div className="tarjeta-insignias">
            <span className={`insignia ${ROLES[personaje.rol].clase}`}>{ROLES[personaje.rol].texto}</span>
            <span className="insignia insignia--gris">{personaje.enTrailer ? '▶ En tráiler' : 'Sin aparecer'}</span>
          </div>

          <h4>Biografía</h4>
          <p className="ficha-bio">{personaje.biografia}</p>

          <h4>Primera aparición</h4>
          <div className="debut-con-portada">
            <Portada
              tamano="mediana"
              comic={{
                titulo: comic,
                numeroEdicion: numero,
                fechaPublicacion: `${anio}`,
                editorial: { nombre: 'Marvel Comics' },
              }}
            />
          <div className="debut">
            <div>
              <span>Cómic</span>
              <strong>
                {comic} #{numero}
              </strong>
            </div>
            <div>
              <span>Año</span>
              <strong>{anio}</strong>
            </div>
            <div>
              <span>Precio de portada</span>
              <strong>{precioPortada(precio)}</strong>
            </div>
          </div>
          </div>
          <button
            className="btn btn--primario btn--bloque"
            disabled={debutYaEsta || agregando}
            onClick={() => onAgregarDebut(personaje)}
          >
            {debutYaEsta ? '✓ Su debut ya está en tu catálogo' : agregando ? 'Agregando…' : '+ Agregar su debut al catálogo'}
          </button>

          <h4>
            En tu catálogo · {enCatalogo.length} {enCatalogo.length === 1 ? 'cómic' : 'cómics'}
            {enCatalogo.length > 0 && <span className="ficha-total"> · {formatoDinero.format(total)}</span>}
          </h4>
          {enCatalogo.length === 0 ? (
            <p className="ficha-vacio">Ningún cómic de tu catálogo menciona a este personaje en el título.</p>
          ) : (
            <ul className="ficha-comics">
              {enCatalogo.map((c) => (
                <li key={c.id}>
                  <Portada comic={c} />
                  <span className="ficha-comic-titulo">{c.titulo}</span>
                  <span className="mono">{c.fechaPublicacion?.slice(0, 4) ?? '—'}</span>
                  <span className="mono">{formatoDinero.format(c.precio ?? 0)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>
    </div>
  );
}

export default function Personajes({ editoriales, comics, recargar, notificar }) {
  const [equipo, setEquipo] = useState('todos');
  const [soloTrailer, setSoloTrailer] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [seleccionado, setSeleccionado] = useState(null);
  const [agregando, setAgregando] = useState(false);

  const villano = PERSONAJES.find((p) => p.rol === 'villano');
  const texto = sinTildes(busqueda.trim());
  const coincide = (p) =>
    !texto || [p.nombre, p.identidad, p.actor, EQUIPOS[p.equipo].nombre].some((campo) => sinTildes(campo).includes(texto));

  const resto = PERSONAJES.filter(
    (p) =>
      p.rol !== 'villano' &&
      (equipo === 'todos' || p.equipo === equipo) &&
      (!soloTrailer || p.enTrailer) &&
      coincide(p),
  );
  const mostrarVillano = equipo === 'todos' && coincide(villano);
  const enTrailer = PERSONAJES.filter((p) => p.enTrailer).length;

  /**
   * Guarda la primera aparición del personaje como un cómic real en la API,
   * asociado a la editorial "Marvel" (si no existe, la crea).
   */
  const agregarDebut = async (personaje) => {
    setAgregando(true);
    try {
      let marvel = editoriales.find((e) => /marvel/i.test(e.nombre));
      if (!marvel) {
        marvel = await editorialesApi.crear({
          nombre: 'Marvel Comics',
          paisOrigen: 'Estados Unidos',
          anioFundacion: 1939,
          sitioWeb: 'https://www.marvel.com',
          activa: true,
        });
      }
      const { numero, anio, precio } = personaje.primeraAparicion;
      const mes = String(MES_PORTADA[personaje.id] ?? 1).padStart(2, '0');
      await comicsApi.crear({
        // Igual que el resto del catálogo: el número va en numeroEdicion, no en el título
        titulo: personaje.primeraAparicion.comic,
        numeroEdicion: numero,
        fechaPublicacion: `${anio}-${mes}-01`,
        precio,
        esPrimeraEdicion: true,
        editorial: { id: marvel.id },
      });
      notificar(`"${tituloDebut(personaje)}" agregado al catálogo`);
      await recargar();
    } catch (error) {
      notificar(error.message, 'error');
    } finally {
      setAgregando(false);
    }
  };

  return (
    <div className="personajes">
      {/* Amenaza principal */}
      {mostrarVillano && (
        <section className="panel amenaza" style={{ '--color-equipo': EQUIPOS[villano.equipo].color }}>
          <div className="amenaza-retrato">
            <Foto personaje={villano} className="amenaza-foto" />
          </div>
          <div className="amenaza-info">
            <span className="panel-codigo amenaza-codigo">
              ⚠ Amenaza nivel omega · {EQUIPOS[villano.equipo].nombre}
            </span>
            <h2 className="amenaza-nombre">{villano.nombre}</h2>
            <p className="amenaza-identidad">
              {villano.identidad} · interpretado por <strong>{villano.actor}</strong>
            </p>
            <p className="amenaza-descripcion">{villano.biografia}</p>
            <div className="amenaza-datos">
              <div>
                <strong>{villano.primeraAparicion.anio}</strong>
                <span>debut · {tituloDebut(villano)}</span>
              </div>
              <div>
                <strong>{enTrailer}</strong>
                <span>personajes en los tráilers</span>
              </div>
              <div>
                <strong>18·12·2026</strong>
                <span>estreno en cines</span>
              </div>
            </div>
            <button className="btn btn--primario amenaza-boton" onClick={() => setSeleccionado(villano)}>
              Ver ficha completa
            </button>
          </div>
        </section>
      )}

      {/* Buscador y filtros */}
      <div className="panel barra-personajes">
        <input
          className="buscador buscador--grande"
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar personaje, identidad, actor o equipo…"
          aria-label="Buscar personajes"
        />
        <div className="filtro-equipos" role="group" aria-label="Filtrar por equipo">
          <button
            className={`chip ${equipo === 'todos' ? 'chip--activo' : ''}`}
            onClick={() => setEquipo('todos')}
          >
            Todos
          </button>
          {Object.entries(EQUIPOS)
            .filter(([clave]) => clave !== 'latveria')
            .map(([clave, info]) => (
              <button
                key={clave}
                className={`chip ${equipo === clave ? 'chip--activo' : ''}`}
                style={{ '--color-equipo': info.color }}
                onClick={() => setEquipo(clave)}
              >
                <span className="chip-punto" />
                {info.nombre}
              </button>
            ))}
          <label className="interruptor interruptor--chip">
            <input type="checkbox" checked={soloTrailer} onChange={(e) => setSoloTrailer(e.target.checked)} />
            <span className="interruptor-pista" />
            <span>Solo vistos en tráiler</span>
          </label>
        </div>
      </div>

      {/* Tarjetas */}
      <div className="rejilla-personajes">
        {resto.map((p) => {
          const info = EQUIPOS[p.equipo];
          const enCatalogo = comicsDelPersonaje(p, comics).length;
          return (
            <article
              key={p.id}
              className={`panel tarjeta-personaje ${p.enTrailer ? '' : 'tarjeta-personaje--pendiente'}`}
              style={{ '--color-equipo': info.color }}
            >
              <button className="tarjeta-boton" onClick={() => setSeleccionado(p)} aria-label={`Ver ficha de ${p.nombre}`}>
                <div className="tarjeta-retrato">
                  <Foto personaje={p} />
                  <span className="tarjeta-anio">{p.primeraAparicion.anio}</span>
                </div>
                <div className="tarjeta-cuerpo">
                  <span className="tarjeta-equipo">{info.nombre}</span>
                  <h3>{p.nombre}</h3>
                  <p className="tarjeta-identidad">{p.identidad}</p>
                  <p className="tarjeta-actor">{p.actor}</p>
                  <p className="tarjeta-descripcion">{p.resumen}</p>
                  <dl className="tarjeta-cifras">
                    <div>
                      <dt>Debut</dt>
                      <dd>{p.primeraAparicion.anio}</dd>
                    </div>
                    <div>
                      <dt>Portada</dt>
                      <dd>{precioPortada(p.primeraAparicion.precio)}</dd>
                    </div>
                    <div>
                      <dt>En catálogo</dt>
                      <dd>{enCatalogo}</dd>
                    </div>
                  </dl>
                  <div className="tarjeta-insignias">
                    <span className={`insignia ${ROLES[p.rol].clase}`}>{ROLES[p.rol].texto}</span>
                    <span className="insignia insignia--gris">{p.enTrailer ? '▶ En tráiler' : 'Sin aparecer'}</span>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
        {resto.length === 0 && !mostrarVillano && (
          <p className="vacio">Ningún personaje coincide con la búsqueda.</p>
        )}
      </div>


      {seleccionado && (
        <Ficha
          personaje={seleccionado}
          comics={comics}
          agregando={agregando}
          onAgregarDebut={agregarDebut}
          onCerrar={() => setSeleccionado(null)}
        />
      )}
    </div>
  );
}
