// Contenido de la web. Todo lo que está acá es de ejemplo:
// reemplazalo por la info real de la banda.

export const banda = {
  nombre: "La OLV",
  bajada: "Folklore argentino de raíz, con pulso de hoy",
  origen: "Argentina",
  bio: [
    "La OLV nace de rondas de guitarreada y peñas, con la idea de llevar el folklore argentino a escenarios nuevos sin perder la raíz.",
    "Zambas, chacareras, chamamés y carnavalitos conviven con arreglos actuales, voces en armonía y una percusión que invita a bailar.",
  ],
  integrantes: [
    { nombre: "Integrante 1", rol: "Voz y guitarra" },
    { nombre: "Integrante 2", rol: "Bombo legüero" },
    { nombre: "Integrante 3", rol: "Charango y vientos" },
    { nombre: "Integrante 4", rol: "Violín y coros" },
  ],
  datos: [
    { valor: "10", etiqueta: "años de camino" },
    { valor: "+150", etiqueta: "presentaciones" },
    { valor: "2", etiqueta: "discos editados" },
  ],
  ritmos: ["Zamba", "Chacarera", "Chamamé", "Carnavalito", "Gato", "Huayno"],
};

export type Show = {
  fecha: string;
  anio: string;
  evento: string;
  lugar: string;
  detalle: string;
};

export const shows: Show[] = [
  {
    fecha: "Enero",
    anio: "2026",
    evento: "Festival Nacional de Folklore",
    lugar: "Plaza Próspero Molina · Córdoba",
    detalle: "Show central ante miles de personas en la noche de cierre.",
  },
  {
    fecha: "Febrero",
    anio: "2026",
    evento: "Serenata de Carnaval",
    lugar: "Plaza principal · Salta",
    detalle: "Una noche de copleros, bagualas y carnavalitos.",
  },
  {
    fecha: "Agosto",
    anio: "2025",
    evento: "Ciclo Peñas Urbanas",
    lugar: "Centro Cultural · Buenos Aires",
    detalle: "Presentación del segundo disco, con entradas agotadas.",
  },
  {
    fecha: "Mayo",
    anio: "2025",
    evento: "Fiesta del Chamamé",
    lugar: "Anfiteatro · Corrientes",
    detalle: "Banda invitada en la grilla principal del festival.",
  },
];

export const contacto = {
  email: "contacto@laolv.com.ar",
  telefono: "+54 9 11 0000-0000",
  whatsapp: "5491100000000",
  redes: [
    { nombre: "Instagram", url: "https://instagram.com/" },
    { nombre: "YouTube", url: "https://youtube.com/" },
    { nombre: "Spotify", url: "https://open.spotify.com/" },
  ],
};
