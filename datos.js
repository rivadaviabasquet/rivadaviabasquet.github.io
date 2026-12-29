// ── CONTENIDO DEL SITIO ──
// Este es el único archivo que hay que tocar para actualizar partidos, categorías, plantel y contacto.
const DATOS = {
  // true = muestra el aviso "datos de ejemplo". Pasar a false cuando se cargue la información real.
  partidosDeEjemplo: false,

  // Fecha AAAA-MM-DD, hora de Mendoza. Los partidos que ya pasaron se ocultan solos.
  // Ejemplo: { fecha: "2027-03-12", hora: "21:30", rival: "Nombre del rival", local: true },
  partidos: [],

  temporada: {
    titulo: "En la Superliga 2026 le ganamos al campeón",
    texto: "En el Clausura, el Naranja venció a Godoy Cruz, que terminó llevándose el torneo, y llegó a los cuartos de final, donde quedó eliminado ante Atenas.",
    // Partido que va en el tablero grande
    destacado: { rival: "Godoy Cruz", nosotros: 80, ellos: 70, instancia: "Clausura 2026, fecha 4" },
    resultados: [
      { instancia: "Fecha 5", rival: "A.C. San Martín", nosotros: 78, ellos: 55 },
      { instancia: "Cuartos, juego 1", rival: "Atenas", nosotros: 71, ellos: 95 },
      { instancia: "Cuartos, juego 2", rival: "Atenas", nosotros: 61, ellos: 71 },
    ],
  },

  // El campeonato "Anual" se destaca en color.
  titulos: [
    { anio: 2024, torneos: ["Anual", "Apertura"] },
    { anio: 2023, torneos: ["Apertura"] },
    { anio: 2014, torneos: ["Anual", "Clausura"] },
    { anio: 2013, torneos: ["Súper 8 Apertura"] },
    { anio: 2012, torneos: ["Anual", "Apertura", "Clausura", "Liga Nacional C, Región Andina"] },
    { anio: 2011, torneos: ["Anual", "Apertura", "Clausura"] },
    { anio: 1990, torneos: ["Apertura"] },
    { anio: 1989, torneos: ["Apertura"] },
    { anio: 1988, torneos: ["Apertura"] },
    { anio: 1987, torneos: ["Anual", "Apertura", "Clausura", "Colegio de Árbitros", "3 torneos de clubes"] },
    { anio: 1986, torneos: ["Torneo Vendimia", "Torneo Federativo"] },
    { anio: 1985, torneos: ["Radio Colón, San Juan"] },
    { anio: 1983, torneos: ["Primera B, Apertura", "Primera B, Clausura"] },
    { anio: 1974, torneos: ["Primera B, invicto"] },
  ],

  // Escuelita Naranja de minibásquet. "desde" y "hasta" son los años que se cumplen en la temporada:
  // los años de nacimiento se calculan solos, y desde diciembre se muestra la temporada siguiente.
  categorias: [
    { nombre: "Piojitos", hasta: 6, dias: "Lunes, miércoles y viernes", hora: "17:50 a 18:30" },
    { nombre: "Mosquitos", desde: 7, hasta: 8, dias: "Lunes, miércoles y viernes", hora: "18:30 a 19:30" },
    { nombre: "Preminis", desde: 9, hasta: 10, dias: "Lunes, miércoles y viernes", hora: "19:30 a 20:30" },
    { nombre: "Minis", desde: 11, hasta: 12, dias: "Martes, jueves y viernes", hora: "18:30 a 19:45" },
  ],

  // Con jugadores cargados aparece la sección Plantel. Ejemplo:
  // { numero: 7, nombre: "Nombre Apellido", puesto: "Base" },
  plantel: [],

  // Contacto. Instagram: solo el usuario. Facebook: la dirección completa de la página.
  instagram: "rivadaviabasquetoficial",
  facebook: "https://www.facebook.com/p/Rivadavia-B%C3%A1squet-100061365562170/",
};
