/**
 * Personajes de "Avengers: Doomsday" (estreno: 18 de diciembre de 2026),
 * según la cobertura de prensa de los tráilers oficiales.
 *
 * Campos:
 *  - enTrailer: true si se vio en algún tráiler; false si está confirmado pero no apareció en el primero.
 *  - foto: retrato del ACTOR o ACTRIZ tomado de Wikimedia Commons, con licencia libre
 *          (CC BY / CC BY-SA / CC0). La licencia exige dar crédito al autor: se muestra en la ficha.
 *  - primeraAparicion: cómic donde debutó el personaje, año (fecha de portada) y precio de portada original (USD).
 *  - imagen (opcional): ruta a una imagen propia en public/personajes/ (ver LEEME.md); reemplaza la foto.
 *  - palabrasClave: textos que se buscan en los títulos de TU catálogo para contar en cuántos cómics aparece.
 *
 * Los datos de cómics son de referencia: verifícalos antes de la sustentación.
 */

export const EQUIPOS = {
  latveria: { nombre: 'Latveria', color: '#2bff88' },
  vengadores: { nombre: 'Vengadores', color: '#4da3ff' },
  xmen: { nombre: 'X-Men', color: '#ffd23f' },
  fantasticos: { nombre: 'Los 4 Fantásticos', color: '#5ec8ff' },
  thunderbolts: { nombre: 'Thunderbolts*', color: '#ff7a45' },
  wakanda: { nombre: 'Wakanda', color: '#b57bff' },
  asgard: { nombre: 'Asgard', color: '#9fd8ff' },
};

const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const THUMB = 'https://upload.wikimedia.org/wikipedia/commons/';

export const PERSONAJES = [
  {
    id: 'doom',
    nombre: 'Doctor Doom',
    identidad: 'Victor von Doom',
    actor: 'Robert Downey Jr.',
    equipo: 'latveria',
    rol: 'villano',
    enTrailer: true,
    resumen: 'Soberano de Latveria y la amenaza central de la película.',
    biografia:
      'Genio científico y hechicero nacido en Latveria. Rival de Reed Richards desde la universidad, un experimento fallido le marcó el rostro y lo llevó a forjar su armadura. Hoy gobierna Latveria con puño de hierro y se considera el único capaz de salvar —y dominar— el mundo.',
    creadores: 'Stan Lee y Jack Kirby',
    primeraAparicion: { comic: 'Fantastic Four', numero: 5, anio: 1962, precio: 0.1 },
    palabrasClave: ['doom', 'fantastic four', '4 fantásticos'],
    foto: {
      url: `${THUMB}thumb/a/a9/RobertDowneyJr-byPhilipRomano7_%28cropped%29.jpg/500px-RobertDowneyJr-byPhilipRomano7_%28cropped%29.jpg`,
      autor: 'PhilipRomano',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}RobertDowneyJr-byPhilipRomano7_(cropped).jpg`,
    },
  },
  {
    id: 'steve',
    nombre: 'Steve Rogers',
    identidad: 'El primer Capitán América',
    actor: 'Chris Evans',
    equipo: 'vengadores',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Regresa por primera vez desde Endgame, junto a Peggy Carter.',
    biografia:
      'Un joven frágil de Brooklyn que, gracias al suero del súper soldado, se convirtió en el Capitán América durante la Segunda Guerra Mundial. Congelado por décadas en el hielo, despertó en el presente para liderar a los Vengadores. Su escudo y su sentido del deber lo hacen el corazón del equipo.',
    creadores: 'Joe Simon y Jack Kirby',
    primeraAparicion: { comic: 'Captain America Comics', numero: 1, anio: 1941, precio: 0.1 },
    palabrasClave: ['captain america', 'capitán américa', 'steve rogers', 'avengers', 'vengadores'],
    foto: {
      url: `${THUMB}thumb/d/d5/Chris_Evans_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Chris_Evans_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg`,
      autor: 'Sara Komatsu',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Chris_Evans_at_the_2025_Toronto_International_Film_Festival_(cropped).jpg`,
    },
  },
  {
    id: 'thor',
    nombre: 'Thor',
    identidad: 'Dios del Trueno',
    actor: 'Chris Hemsworth',
    equipo: 'asgard',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Se enfrenta a Doom junto a Steve Rogers en uno de los avances.',
    biografia:
      'Hijo de Odín y príncipe de Asgard. Empuña a Mjolnir (y luego Stormbreaker) y controla el rayo. Fue enviado a la Tierra para aprender humildad y terminó siendo uno de los Vengadores fundadores y el más poderoso del grupo.',
    creadores: 'Stan Lee, Larry Lieber y Jack Kirby',
    primeraAparicion: { comic: 'Journey into Mystery', numero: 83, anio: 1962, precio: 0.1 },
    palabrasClave: ['thor', 'asgard', 'journey into mystery', 'avengers', 'vengadores'],
    foto: {
      url: `${THUMB}thumb/8/86/Chris_Hemsworth_-_Crime_101.jpg/500px-Chris_Hemsworth_-_Crime_101.jpg`,
      autor: 'Kevin Paul',
      licencia: 'CC BY 4.0',
      fuente: `${COMMONS}Chris_Hemsworth_-_Crime_101.jpg`,
    },
  },
  {
    id: 'peggy',
    nombre: 'Peggy Carter',
    identidad: 'Agente Carter',
    actor: 'Hayley Atwell',
    equipo: 'vengadores',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Aparece junto a Steve Rogers en la vida que construyeron juntos.',
    biografia:
      'Agente de inteligencia británica durante la Segunda Guerra Mundial y cofundadora de S.H.I.E.L.D. Fue el gran amor de Steve Rogers. En los cómics debutó como la "Agente 13" que ayudaba al Capitán América en misiones de espionaje.',
    creadores: 'Stan Lee y Jack Kirby',
    primeraAparicion: { comic: 'Tales of Suspense', numero: 75, anio: 1966, precio: 0.12 },
    palabrasClave: ['peggy', 'agent carter', 'agente carter', 'captain america', 'capitán américa'],
    foto: {
      url: `${THUMB}thumb/3/3d/Hayley_Atwell_2025_%28crop%29.jpg/500px-Hayley_Atwell_2025_%28crop%29.jpg`,
      autor: 'Harald Krichel',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Hayley_Atwell_2025_(crop).jpg`,
    },
  },
  {
    id: 'kate',
    nombre: 'Kate Bishop',
    identidad: 'Hawkeye',
    actor: 'Hailee Steinfeld',
    equipo: 'vengadores',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Se le ve con su traje de heroína, lista para unirse a la pelea.',
    biografia:
      'Joven de Nueva York experta en arco, esgrima y artes marciales. Fundó los Jóvenes Vengadores y heredó el título de Hawkeye de Clint Barton, a quien considera su mentor. Es ingeniosa, terca y nunca se rinde.',
    creadores: 'Allan Heinberg y Jim Cheung',
    primeraAparicion: { comic: 'Young Avengers', numero: 1, anio: 2005, precio: 2.99 },
    palabrasClave: ['kate bishop', 'hawkeye', 'young avengers', 'jóvenes vengadores'],
    foto: {
      url: `${THUMB}thumb/8/8a/Hailee_Steinfeld_by_Gage_Skidmore.jpg/500px-Hailee_Steinfeld_by_Gage_Skidmore.jpg`,
      autor: 'Gage Skidmore',
      licencia: 'CC BY-SA 3.0',
      fuente: `${COMMONS}Hailee_Steinfeld_by_Gage_Skidmore.jpg`,
    },
  },
  {
    id: 'falcon',
    nombre: 'Falcon',
    identidad: 'Joaquín Torres',
    actor: 'Danny Ramírez',
    equipo: 'vengadores',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Forma parte de la escena grupal de héroes reunidos.',
    biografia:
      'Joven mexicoamericano que, tras un experimento genético con ADN de halcón, ganó alas y una conexión con las aves. Tomó el manto de Falcon cuando Sam Wilson se convirtió en el Capitán América.',
    creadores: 'Nick Spencer y Daniel Acuña',
    primeraAparicion: { comic: 'Captain America: Sam Wilson', numero: 6, anio: 2016, precio: 3.99 },
    palabrasClave: ['falcon', 'halcón', 'sam wilson', 'joaquín torres'],
    foto: {
      url: `${THUMB}e/ee/Guests_at_the_2026_Met_Gala_416_%28cropped_2%29.jpg`,
      autor: 'SWinxy',
      licencia: 'CC BY 4.0',
      fuente: `${COMMONS}Guests_at_the_2026_Met_Gala_416_(cropped_2).jpg`,
    },
  },
  {
    id: 'cyclops',
    nombre: 'Cíclope',
    identidad: 'Scott Summers',
    actor: 'James Marsden',
    equipo: 'xmen',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Vuelve como líder de campo y convoca a su equipo al combate.',
    biografia:
      'Uno de los cinco X-Men originales. Sus ojos disparan rayos ópticos que solo puede contener con un visor de cuarzo rubí. Estratega nato, ha sido el líder de campo de los mutantes durante décadas.',
    creadores: 'Stan Lee y Jack Kirby',
    primeraAparicion: { comic: 'The X-Men', numero: 1, anio: 1963, precio: 0.12 },
    palabrasClave: ['cyclops', 'cíclope', 'x-men', 'xmen'],
    foto: {
      url: `${THUMB}thumb/f/ff/James_Marsden_by_Gage_Skidmore.jpg/500px-James_Marsden_by_Gage_Skidmore.jpg`,
      autor: 'Gage Skidmore',
      licencia: 'CC BY-SA 3.0',
      fuente: `${COMMONS}James_Marsden_by_Gage_Skidmore.jpg`,
    },
  },
  {
    id: 'xavier',
    nombre: 'Profesor X',
    identidad: 'Charles Xavier',
    actor: 'Patrick Stewart',
    equipo: 'xmen',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'El fundador de los X-Men regresa a la pantalla grande.',
    biografia:
      'El telépata más poderoso del planeta. Fundó la Escuela para Jóvenes Superdotados para entrenar a mutantes y defender su sueño de convivencia pacífica entre humanos y mutantes.',
    creadores: 'Stan Lee y Jack Kirby',
    primeraAparicion: { comic: 'The X-Men', numero: 1, anio: 1963, precio: 0.12 },
    palabrasClave: ['professor x', 'profesor x', 'xavier', 'x-men', 'xmen'],
    foto: {
      url: `${THUMB}thumb/c/cd/Patrick_Stewart_1999_%28retouch%29.jpg/500px-Patrick_Stewart_1999_%28retouch%29.jpg`,
      autor: 'Kingkongphoto & www.celebrity-photos.com',
      licencia: 'CC BY-SA 2.0',
      fuente: `${COMMONS}Patrick_Stewart_1999_(retouch).jpg`,
    },
  },
  {
    id: 'magneto',
    nombre: 'Magneto',
    identidad: 'Erik Lehnsherr',
    actor: 'Ian McKellen',
    equipo: 'xmen',
    rol: 'antiheroe',
    enTrailer: true,
    resumen: 'El amo del magnetismo vuelve, con lealtades siempre en duda.',
    biografia:
      'Sobreviviente del Holocausto con control absoluto sobre el magnetismo. Amigo y rival de Charles Xavier: cree que los mutantes deben protegerse de la humanidad a cualquier precio. A veces villano, a veces aliado.',
    creadores: 'Stan Lee y Jack Kirby',
    primeraAparicion: { comic: 'The X-Men', numero: 1, anio: 1963, precio: 0.12 },
    palabrasClave: ['magneto', 'x-men', 'xmen'],
    foto: {
      url: `${THUMB}thumb/1/15/SDCC13_-_Ian_McKellen.jpg/500px-SDCC13_-_Ian_McKellen.jpg`,
      autor: 'Gage Skidmore',
      licencia: 'CC BY-SA 2.0',
      fuente: `${COMMONS}SDCC13_-_Ian_McKellen.jpg`,
    },
  },
  {
    id: 'mystique',
    nombre: 'Mística',
    identidad: 'Raven Darkhölme',
    actor: 'Rebecca Romijn',
    equipo: 'xmen',
    rol: 'antiheroe',
    enTrailer: true,
    resumen: 'La cambiaformas regresa junto al equipo mutante clásico.',
    biografia:
      'Mutante capaz de imitar a cualquier persona a la perfección. Espía y saboteadora de primer nivel, ha liderado la Hermandad de Mutantes y suele moverse entre el bando de Magneto y sus propios planes.',
    creadores: 'Chris Claremont y Dave Cockrum',
    primeraAparicion: { comic: 'Ms. Marvel', numero: 16, anio: 1978, precio: 0.35 },
    palabrasClave: ['mystique', 'mística', 'x-men', 'xmen'],
    foto: {
      url: `${THUMB}thumb/d/d0/Rebecca_Romijn_by_Gage_Skidmore_2.jpg/500px-Rebecca_Romijn_by_Gage_Skidmore_2.jpg`,
      autor: 'Gage Skidmore',
      licencia: 'CC BY-SA 3.0',
      fuente: `${COMMONS}Rebecca_Romijn_by_Gage_Skidmore_2.jpg`,
    },
  },
  {
    id: 'gambit',
    nombre: 'Gambit',
    identidad: 'Remy LeBeau',
    actor: 'Channing Tatum',
    equipo: 'xmen',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Después de Deadpool & Wolverine, aparece en el tráiler del evento.',
    biografia:
      'Ladrón de Nueva Orleans que carga objetos —sobre todo naipes— con energía cinética explosiva. Carismático y de pasado turbio, terminó uniéndose a los X-Men.',
    creadores: 'Chris Claremont y Jim Lee',
    primeraAparicion: { comic: 'Uncanny X-Men', numero: 266, anio: 1990, precio: 1.0 },
    palabrasClave: ['gambit', 'x-men', 'xmen'],
    foto: {
      url: `${THUMB}thumb/0/0e/Channing_Tatum_at_the_2026_Berlin_International_Film_Festival-69843.jpg/500px-Channing_Tatum_at_the_2026_Berlin_International_Film_Festival-69843.jpg`,
      autor: 'Harald Krichel',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Channing_Tatum_at_the_2026_Berlin_International_Film_Festival-69843.jpg`,
    },
  },
  {
    id: 'shuri',
    nombre: 'Black Panther',
    identidad: 'Shuri',
    actor: 'Letitia Wright',
    equipo: 'wakanda',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'La protectora de Wakanda aparece en la escena grupal.',
    biografia:
      'Princesa de Wakanda, hermana de T’Challa y la mente científica más brillante de su nación. Tras la muerte de su hermano asumió el manto de Black Panther para proteger a su pueblo.',
    creadores: 'Reginald Hudlin y John Romita Jr.',
    primeraAparicion: { comic: 'Black Panther (vol. 4)', numero: 2, anio: 2005, precio: 2.99 },
    palabrasClave: ['black panther', 'pantera negra', 'shuri', 'wakanda'],
    foto: {
      url: `${THUMB}thumb/2/20/Letitia_Wright_at_2025_SXSW_London_%28cropped%29.jpg/500px-Letitia_Wright_at_2025_SXSW_London_%28cropped%29.jpg`,
      autor: 'Duk3L1xon',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Letitia_Wright_at_2025_SXSW_London_(cropped).jpg`,
    },
  },
  {
    id: 'mbaku',
    nombre: "M'Baku",
    identidad: 'Líder de los Jabari',
    actor: 'Winston Duke',
    equipo: 'wakanda',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Acompaña a Shuri en defensa de Wakanda.',
    biografia:
      'Guerrero de las montañas de Wakanda y líder de la tribu Jabari. En los cómics fue el villano Man-Ape; en el cine pasó de rival a aliado leal del trono wakandiano.',
    creadores: 'Roy Thomas y John Buscema',
    primeraAparicion: { comic: 'The Avengers', numero: 62, anio: 1969, precio: 0.12 },
    palabrasClave: ["m'baku", 'mbaku', 'wakanda', 'black panther'],
    foto: {
      url: `${THUMB}thumb/f/f5/Winston_duke_%2849562238976%29.jpg/500px-Winston_duke_%2849562238976%29.jpg`,
      autor: 'Zach Catanzareti Photo',
      licencia: 'CC BY 2.0',
      fuente: `${COMMONS}Winston_duke_(49562238976).jpg`,
    },
  },
  {
    id: 'thing',
    nombre: 'La Mole',
    identidad: 'Ben Grimm',
    actor: 'Ebon Moss-Bachrach',
    equipo: 'fantasticos',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Los 4 Fantásticos llegan desde su propia Tierra al conflicto.',
    biografia:
      'Piloto de pruebas y mejor amigo de Reed Richards. Los rayos cósmicos lo transformaron en un gigante de roca de fuerza descomunal. Bajo su exterior duro hay un corazón noble y mucho humor de Brooklyn.',
    creadores: 'Stan Lee y Jack Kirby',
    primeraAparicion: { comic: 'Fantastic Four', numero: 1, anio: 1961, precio: 0.1 },
    palabrasClave: ['thing', 'la mole', 'ben grimm', 'fantastic four', '4 fantásticos'],
    foto: {
      url: `${THUMB}thumb/e/e0/Ebon_Moss-Bachrach_at_the_2026_New_York_Film_Festival_%282%29_%28cropped%29.jpg/500px-Ebon_Moss-Bachrach_at_the_2026_New_York_Film_Festival_%282%29_%28cropped%29.jpg`,
      autor: 'Amy Hecht',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Ebon_Moss-Bachrach_at_the_2026_New_York_Film_Festival_(2)_(cropped).jpg`,
    },
  },
  {
    id: 'sue',
    nombre: 'Mujer Invisible',
    identidad: 'Sue Storm',
    actor: 'Vanessa Kirby',
    equipo: 'fantasticos',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Se le ve en la escena grupal junto a otros héroes.',
    biografia:
      'Puede volverse invisible y crear campos de fuerza casi indestructibles. Esposa de Reed Richards y, para muchos, el miembro más poderoso de Los 4 Fantásticos.',
    creadores: 'Stan Lee y Jack Kirby',
    primeraAparicion: { comic: 'Fantastic Four', numero: 1, anio: 1961, precio: 0.1 },
    palabrasClave: ['invisible', 'sue storm', 'fantastic four', '4 fantásticos'],
    foto: {
      url: `${THUMB}thumb/b/bf/Vanessa_Kirby_at_the_2024_Toronto_International_Film_Festival_08_%28Cropped%29.jpg/500px-Vanessa_Kirby_at_the_2024_Toronto_International_Film_Festival_08_%28Cropped%29.jpg`,
      autor: 'Jay Dixit',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Vanessa_Kirby_at_the_2024_Toronto_International_Film_Festival_08_(Cropped).jpg`,
    },
  },
  {
    id: 'bucky',
    nombre: 'Soldado del Invierno',
    identidad: 'Bucky Barnes',
    actor: 'Sebastian Stan',
    equipo: 'thunderbolts',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Ahora al frente de los Thunderbolts*, los nuevos Vengadores.',
    biografia:
      'Compañero de Steve Rogers en la guerra, dado por muerto y convertido por los soviéticos en el asesino conocido como el Soldado del Invierno. Recuperó su memoria y hoy busca redimirse.',
    creadores: 'Joe Simon y Jack Kirby (Bucky); Ed Brubaker y Steve Epting (Soldado del Invierno)',
    primeraAparicion: { comic: 'Captain America Comics', numero: 1, anio: 1941, precio: 0.1 },
    palabrasClave: ['bucky', 'winter soldier', 'soldado del invierno', 'thunderbolts'],
    foto: {
      url: `${THUMB}thumb/0/08/Sebastian_Stan-64526.jpg/500px-Sebastian_Stan-64526.jpg`,
      autor: 'Harald Krichel',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Sebastian_Stan-64526.jpg`,
    },
  },
  {
    id: 'yelena',
    nombre: 'Yelena Belova',
    identidad: 'Black Widow',
    actor: 'Florence Pugh',
    equipo: 'thunderbolts',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'Parte del equipo de Thunderbolts* que entra en la batalla.',
    biografia:
      'Entrenada en el Cuarto Rojo, el mismo programa que formó a Natasha Romanoff. Pasó de rival a "hermana" de Natasha y hoy es una espía letal con un humor muy seco.',
    creadores: 'Devin Grayson y J. G. Jones',
    primeraAparicion: { comic: 'Inhumans (vol. 2)', numero: 5, anio: 1999, precio: 2.99 },
    palabrasClave: ['yelena', 'black widow', 'viuda negra', 'thunderbolts'],
    foto: {
      url: `${THUMB}thumb/3/36/Florence_Pugh_2026.jpg/500px-Florence_Pugh_2026.jpg`,
      autor: 'Marlene Landu',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Florence_Pugh_2026.jpg`,
    },
  },
  {
    id: 'red-guardian',
    nombre: 'Red Guardian',
    identidad: 'Alexei Shostakov',
    actor: 'David Harbour',
    equipo: 'thunderbolts',
    rol: 'heroe',
    enTrailer: true,
    resumen: 'El súper soldado soviético vuelve con los Thunderbolts*.',
    biografia:
      'La respuesta soviética al Capitán América. Figura paterna de Yelena y Natasha, presume de sus glorias pasadas pero siempre da la cara cuando su familia lo necesita.',
    creadores: 'Roy Thomas y John Buscema',
    primeraAparicion: { comic: 'The Avengers', numero: 43, anio: 1967, precio: 0.12 },
    palabrasClave: ['red guardian', 'guardián rojo', 'thunderbolts'],
    foto: {
      url: `${THUMB}3/32/David_Harbour_2025.jpg`,
      autor: 'PelucheEn ElEstuche',
      licencia: 'CC BY 3.0',
      fuente: `${COMMONS}David_Harbour_2025.jpg`,
    },
  },
  {
    id: 'us-agent',
    nombre: 'US Agent',
    identidad: 'John Walker',
    actor: 'Wyatt Russell',
    equipo: 'thunderbolts',
    rol: 'antiheroe',
    enTrailer: true,
    resumen: 'Integrante de los Thunderbolts*.',
    biografia:
      'Soldado elegido por el gobierno para reemplazar a Steve Rogers como Capitán América. Sus métodos violentos lo apartaron del cargo y lo convirtieron en US Agent.',
    creadores: 'Mark Gruenwald y Paul Neary',
    primeraAparicion: { comic: 'Captain America', numero: 323, anio: 1986, precio: 0.75 },
    palabrasClave: ['us agent', 'john walker', 'thunderbolts', 'captain america'],
    foto: {
      url: `${THUMB}thumb/b/b5/Wyatt_Russell_at_Comic_Con_Connections_26_19_%28cropped%29.jpg/500px-Wyatt_Russell_at_Comic_Con_Connections_26_19_%28cropped%29.jpg`,
      autor: 'JaceMerlyn',
      licencia: 'CC BY-SA 4.0',
      fuente: `${COMMONS}Wyatt_Russell_at_Comic_Con_Connections_26_19_(cropped).jpg`,
    },
  },
  {
    id: 'ghost',
    nombre: 'Ghost',
    identidad: 'Ava Starr',
    actor: 'Hannah John-Kamen',
    equipo: 'thunderbolts',
    rol: 'antiheroe',
    enTrailer: true,
    resumen: 'Su fase cuántica la hace útil contra cualquier amenaza.',
    biografia:
      'Un accidente cuántico la dejó en un estado inestable que le permite atravesar objetos. En el cine es Ava Starr; en los cómics, Ghost es un saboteador corporativo enemigo de Iron Man.',
    creadores: 'David Michelinie, Bob Layton y Mark Bright',
    primeraAparicion: { comic: 'Iron Man', numero: 219, anio: 1987, precio: 0.75 },
    palabrasClave: ['ghost', 'thunderbolts'],
    foto: {
      url: `${THUMB}thumb/4/4b/Hannah_John-Kamen_Ant-Man_%26_The_Wasp_premiere.jpg/500px-Hannah_John-Kamen_Ant-Man_%26_The_Wasp_premiere.jpg`,
      autor: 'joyparris',
      licencia: 'CC BY 3.0',
      fuente: `${COMMONS}Hannah_John-Kamen_Ant-Man_%26_The_Wasp_premiere.jpg`,
    },
  },
  {
    id: 'sentry',
    nombre: 'Sentry',
    identidad: 'Bob Reynolds',
    actor: 'Lewis Pullman',
    equipo: 'thunderbolts',
    rol: 'antiheroe',
    enTrailer: false,
    resumen: 'Confirmado para la película, pero no apareció en el primer tráiler.',
    biografia:
      'Tiene "el poder de un millón de soles explotando", pero su mente frágil esconde a una entidad oscura llamada el Vacío. Es tan peligroso como poderoso.',
    creadores: 'Paul Jenkins y Jae Lee',
    primeraAparicion: { comic: 'The Sentry', numero: 1, anio: 2000, precio: 2.99 },
    palabrasClave: ['sentry', 'centinela', 'thunderbolts'],
    foto: {
      url: `${THUMB}thumb/c/c0/Lewis_Pullman_at_San_Diego_Comic_Con_2026-2.jpg/500px-Lewis_Pullman_at_San_Diego_Comic_Con_2026-2.jpg`,
      autor: 'Kevin Paul',
      licencia: 'CC BY 4.0',
      fuente: `${COMMONS}Lewis_Pullman_at_San_Diego_Comic_Con_2026-2.jpg`,
    },
  },
  {
    id: 'beast',
    nombre: 'Bestia',
    identidad: 'Hank McCoy',
    actor: 'Kelsey Grammer',
    equipo: 'xmen',
    rol: 'heroe',
    enTrailer: false,
    resumen: 'Confirmado para la película, pero no apareció en el primer tráiler.',
    biografia:
      'Científico brillante con agilidad y fuerza sobrehumanas. Uno de los X-Men originales; una mutación secundaria le dio su característico pelaje azul.',
    creadores: 'Stan Lee y Jack Kirby',
    primeraAparicion: { comic: 'The X-Men', numero: 1, anio: 1963, precio: 0.12 },
    palabrasClave: ['beast', 'bestia', 'hank mccoy', 'x-men', 'xmen'],
    foto: {
      url: `${THUMB}thumb/0/09/Kelsey_Grammer_Young_Washington_Film_Screening_2026_%28cropped%29.jpg/500px-Kelsey_Grammer_Young_Washington_Film_Screening_2026_%28cropped%29.jpg`,
      autor: 'Exchanges Photos',
      licencia: 'CC0',
      fuente: `${COMMONS}Kelsey_Grammer_Young_Washington_Film_Screening_2026_(cropped).jpg`,
    },
  },
  {
    id: 'nightcrawler',
    nombre: 'Rondador Nocturno',
    identidad: 'Kurt Wagner',
    actor: 'Alan Cumming',
    equipo: 'xmen',
    rol: 'heroe',
    enTrailer: false,
    resumen: 'Confirmado para la película, pero no apareció en el primer tráiler.',
    biografia:
      'Mutante alemán de aspecto demoníaco que se teletransporta dejando una nube de humo. Acróbata de circo, profundamente religioso y uno de los X-Men más queridos.',
    creadores: 'Len Wein y Dave Cockrum',
    primeraAparicion: { comic: 'Giant-Size X-Men', numero: 1, anio: 1975, precio: 0.5 },
    palabrasClave: ['nightcrawler', 'rondador', 'kurt wagner', 'x-men', 'xmen'],
    foto: {
      url: `${THUMB}thumb/c/c6/FM_and_Alan_Cumming_in_NY-4_%28cropped%29.jpg/500px-FM_and_Alan_Cumming_in_NY-4_%28cropped%29.jpg`,
      autor: 'Scottish Government',
      licencia: 'CC BY 2.0',
      fuente: `${COMMONS}FM_and_Alan_Cumming_in_NY-4_(cropped).jpg`,
    },
  },
];

/** Cómics de tu catálogo cuyo título menciona al personaje (sin distinguir mayúsculas ni tildes). */
const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/**
 * ¿Este cómic del catálogo es la primera aparición del personaje?
 * Acepta el título con el número aparte ("Fantastic Four" + edición 5)
 * o con el número dentro del título ("Fantastic Four #5").
 */
export function esDebut(personaje, comic) {
  const { comic: nombre, numero } = personaje.primeraAparicion;
  const t = normalizar(comic.titulo ?? '').trim();
  return (
    (t === normalizar(nombre) && comic.numeroEdicion === numero) || t === normalizar(`${nombre} #${numero}`)
  );
}

export function comicsDelPersonaje(personaje, comics) {
  const claves = personaje.palabrasClave.map(normalizar);
  return comics.filter((c) => {
    const t = normalizar(c.titulo);
    return esDebut(personaje, c) || claves.some((k) => t.includes(k));
  });
}

/** Mes de portada de cada primera aparición (para armar la fecha al agregarla al catálogo). */
export const MES_PORTADA = {
  doom: 7, steve: 3, thor: 8, peggy: 3, kate: 4, falcon: 4, cyclops: 9, xavier: 9, magneto: 9,
  mystique: 4, gambit: 8, shuri: 5, mbaku: 3, thing: 11, sue: 11, bucky: 3, yelena: 3,
  'red-guardian': 8, 'us-agent': 11, ghost: 6, sentry: 9, beast: 9, nightcrawler: 5,
};
