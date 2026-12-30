// ── CONTENIDO DEL SITIO ──
// Este es el único archivo que hay que tocar para actualizar partidos, categorías, plantel y contacto.
const DATOS = {
  // true = muestra el aviso "datos de ejemplo". Pasar a false cuando se cargue la información real.
  partidosDeEjemplo: false,

  // Fecha AAAA-MM-DD, hora de Mendoza. Los partidos que ya pasaron se ocultan solos.
  // Ejemplo: { fecha: "2027-03-12", hora: "21:30", rival: "Nombre del rival", local: true },
  partidos: [],

  // Partidos jugados, el más reciente primero: ese va en el tablero grande.
  // Si no se conoce el marcador, poner gano: true o gano: false en lugar de los puntos.
  ultimos: [
    { torneo: "Clausura 2026", instancia: "Cuartos de final, juego 2", rival: "Atenas", local: true, nosotros: 70, ellos: 83 },
    { torneo: "Clausura 2026", instancia: "Cuartos de final, juego 1", rival: "Atenas", local: false, nosotros: 71, ellos: 95 },
    { torneo: "Clausura 2026", instancia: "Fecha 22", rival: "Atenas", local: true, nosotros: 63, ellos: 74 },
    { torneo: "Clausura 2026", instancia: "Fecha 21", rival: "Anzorena", local: false, nosotros: 74, ellos: 60 },
    { torneo: "Clausura 2026", instancia: "Fecha 20", rival: "Municipalidad de Junín", local: true, nosotros: 73, ellos: 69 },
    { torneo: "Clausura 2026", instancia: "Fecha 19", rival: "Obras Mendoza", local: false, nosotros: 82, ellos: 63 },
  ],

  // El campeonato "Anual" se destaca en color.
  titulos: [
    { anio: 2024, torneos: ["Anual", "Apertura"] },
    { anio: 2023, torneos: ["Apertura"] },
    { anio: 2014, torneos: ["Anual", "Clausura"] },
    { anio: 2013, torneos: ["Súper 8 Apertura"] },
    { anio: 2012, torneos: ["Anual", "Apertura", "Clausura", "Liga Nacional C"] },
    { anio: 2011, torneos: ["Anual", "Apertura", "Clausura"] },
    { anio: 1990, torneos: ["Apertura"] },
    { anio: 1989, torneos: ["Apertura"] },
    { anio: 1988, torneos: ["Apertura"] },
    { anio: 1987, torneos: ["Anual", "Apertura", "Clausura"] },
    { anio: 1986, torneos: ["Torneo Federativo"] },
    { anio: 1983, torneos: ["Primera B, Apertura", "Primera B, Clausura"] },
    { anio: 1974, torneos: ["Primera B, invicto"] },
  ],

  // Escuelita Naranja de minibásquet. "desde" y "hasta" son los años que se cumplen en la temporada:
  // los años de nacimiento se calculan solos, y desde diciembre se muestra la temporada siguiente.
  categorias: [
    { nombre: "Piojitos Mixto", hasta: 6, dias: "Lunes, miércoles y viernes", hora: "17:50 a 18:30" },
    { nombre: "Mosquitos", desde: 7, hasta: 8, dias: "Lunes, miércoles y viernes", hora: "18:30 a 19:30" },
    { nombre: "Preminis", desde: 9, hasta: 10, dias: "Lunes, miércoles y viernes", hora: "19:30 a 20:30" },
    { nombre: "Minis", desde: 11, hasta: 12, dias: "Martes, jueves y viernes", hora: "18:30 a 19:45" },
  ],

  // Femenino. "desde" y "hasta" son las edades; los años de nacimiento se calculan solos. "nota" es opcional y sale debajo de los días.
  femenino: [
    { nombre: "Piojitos Mixto", desde: 4, hasta: 6, mixto: true, dias: "Lunes, miércoles y viernes", hora: "17:50 a 18:30" },
    { nombre: "Preminis", desde: 6, hasta: 9, dias: "Lunes, miércoles y viernes", nota: "Horario de la primera semana", hora: "18:00 a 19:00" },
    { nombre: "Minis", desde: 10, hasta: 11, dias: "Lunes, miércoles y viernes", nota: "Horario de la primera semana", hora: "18:00 a 19:00" },
    { nombre: "U13", desde: 12, hasta: 13, dias: "Martes, jueves y viernes", hora: "18:30 a 19:30" },
    { nombre: "U15", desde: 14, hasta: 15, dias: "Martes, jueves y viernes", hora: "19:30 a 20:30" },
    { nombre: "U17", desde: 16, hasta: 17, dias: "Martes, jueves y viernes", hora: "20:30 a 21:30" },
  ],

  // Con jugadores cargados aparece la sección Plantel. Ejemplo:
  // { numero: 7, nombre: "Nombre Apellido", puesto: "Base" },
  plantel: [],

  // Contacto. Instagram y TikTok: solo el usuario, sin @ (vacío no se muestra). Facebook: la dirección completa de la página.
  instagram: "rivadaviabasquetoficial",
  tiktok: "rivadaviabasquet",
  facebook: "https://www.facebook.com/p/Rivadavia-B%C3%A1squet-100061365562170/",
};
