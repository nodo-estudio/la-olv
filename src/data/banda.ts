import type { StaticImageData } from "next/image";
import brian from "../../public/fotos/brian.jpg";
import daniela from "../../public/fotos/daniela.jpg";
import franco from "../../public/fotos/franco.jpg";
import gaston from "../../public/fotos/gaston.jpg";
import mauricio from "../../public/fotos/mauricio.jpg";

export const banda = {
  nombre: "La Olvidada",
  origen: "Comodoro Rivadavia, Chubut",
  desde: "2024",
  bio: [
    "La Olvidada nace en Comodoro Rivadavia, Chubut, de la búsqueda de un sonido moderno para el folklore argentino.",
    "Mezclamos lo tradicional con arreglos actuales: el bandoneón y la flauta traversa dialogan con la guitarra eléctrica, la guitarra criolla y la percusión, en zambas, chacareras, cuecas, escondidos y gatos.",
  ],
  ritmos: ["Zamba", "Chacarera", "Cueca", "Escondido", "Gato"],
};

export type Integrante = {
  nombre: string;
  instrumento: string;
  foto?: StaticImageData;
};

// Si a alguien le falta la foto, se muestra "Foto próximamente".
// Para agregar una: guardala en public/fotos, importala arriba y sumala acá.
export const integrantes: Integrante[] = [
  { nombre: "Daniela Astete", instrumento: "Flauta traversa", foto: daniela },
  { nombre: "Brian Ferrin", instrumento: "Guitarra eléctrica y voz", foto: brian },
  { nombre: "Franco Medina", instrumento: "Percusión", foto: franco },
  { nombre: "Mauricio Godoy", instrumento: "Guitarra", foto: mauricio },
  { nombre: "Gastón Lell", instrumento: "Bandoneón", foto: gaston },
];

export type Show = {
  fecha: string;
  evento: string;
  lugar: string;
  detalle?: string;
};

// Presentaciones destacadas. Mientras la lista esté vacía,
// la sección muestra un mensaje de "agenda en preparación".
export const shows: Show[] = [];

export const contacto = {
  email: "laolvidadafolklore@gmail.com",
  // Clave de Web3Forms: con ella el formulario envía directo al email.
  // Vacía = el formulario abre el correo de quien escribe.
  web3formsKey: "",
  instagram: {
    usuario: "@laolvidada.folk",
    url: "https://www.instagram.com/laolvidada.folk",
  },
};
