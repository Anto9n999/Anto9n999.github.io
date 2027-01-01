// Para añadir algo nuevo: copiar un bloque, ponerlo donde toque y dejar su imagen (960x600) en img/.
// tipo: 'destacado' (los mejores, en grande), 'juego' (normal), 'pagina' o 'fracasado' (conceptos fracasados, en pequeño).
const CREACIONES = [
  { tipo: 'destacado', nombre: 'Fusileros', url: 'https://anto9n999.github.io/Fusileros/', img: 'fusileros.png',
    texto: 'Manda a tus pelotones en batallas en tiempo real, con blindados, tanques, francotiradores, ingenieros y casas donde cubrirse. Tutorial, cuatro misiones y duelos.', nota: 'Un jugador o contra un amigo. Sin cuenta. PC y móvil.' },
  { tipo: 'destacado', nombre: 'Juegos de Magia', url: 'https://anto9n999.github.io/DueloDeConjuros/', img: 'magia.jpg',
    texto: 'Duelos de magos por equipos en los que cada disparo es un hechizo que haces con las manos. Si te equivocas, te explota en la cara.', nota: 'Hasta 5 contra 5, o entrenar solo. Sin cuenta. PC con teclado y ratón.' },
  { tipo: 'destacado', nombre: 'Era de las Guerras', url: 'https://anto9n999.github.io/EraDeLasGuerras/', img: 'era.jpg',
    texto: 'Levanta tu ciudad y su ejército en un mundo de dragones, dinosaurios y máquinas de vapor.', nota: 'En desarrollo.' },
  { tipo: 'destacado', nombre: 'Colecpulpo', url: 'https://anto9n999.github.io/Colecpulpo/', img: 'colecpulpo.jpg',
    texto: 'Colecciona 319 especies reales de pulpo, abre huevos y pelea en combates de tres contra tres.', nota: 'Hay que crear una cuenta gratis.' },
  { tipo: 'pagina', nombre: 'Mis animes', url: 'https://anto9n999.github.io/Mis-Animes/', img: 'animes.jpg',
    texto: 'Todos los animes que he visto, con su nota, de los peores a mis favoritos.', nota: '' },
  { tipo: 'fracasado', nombre: 'ChismosoSimulator', url: 'https://anto9n999.github.io/ChismosoSimulator/', img: 'chismoso.jpg',
    texto: 'Un pueblo que vive solo: familias, bodas, peleas y rumores que cambian lo que cada vecino piensa del otro.', nota: 'Un jugador. Sin cuenta.' },
  { tipo: 'fracasado', nombre: 'Juego de Palacios', url: 'https://anto9n999.github.io/JuegoDePalacios/', img: 'palacios.png',
    texto: 'Gobierna una nación desde tu palacio: leyes, guerras, esposas, herederos y nobles que quieren tu trono.', nota: 'Un jugador. Sin cuenta.' },
  { tipo: 'fracasado', nombre: 'Cartas Espaciales', url: 'https://anto9n999.github.io/Cartas-Espaciales/', img: 'cartas.jpg', parado: true,
    texto: 'Duelos de cartas entre flotas de naves.', nota: 'Ahora no se puede jugar: su servidor de cuentas no funciona.' },
];
