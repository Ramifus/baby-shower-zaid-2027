// src/lib/evento.ts
// Los datos del evento que se repiten en varias secciones. Viven acá y solo
// acá: se cambian una vez y cambian en toda la invitación.

// La inicial del sello viene dibujada en sobre.webp: si cambia el nombre,
// hay que cambiar también esa imagen.
export const bebe = "Zaid";

export const mama = "Eliana Marzana";
export const papa = "Israel Guzman";

// Cuándo es. El día de la semana no se escribe: sale solo de la fecha, así
// nunca queda un "miércoles" que en realidad cae jueves. La hora va de 0 a 23.
export const fecha = { anio: 2027, mes: 1, dia: 10, hora: 16, minuto: 0 };

// Dónde es. La dirección corta de renglón donde corta esta lista.
export const recepcion = {
  direccion: ["RADIAL 17 1/2 8vo ANILLO", "FRENTE AL ICF CANAAN"],
  mapa: "https://maps.app.goo.gl/tu6eAvJp8EHJinXa9",
};

// Mesa de regalos: la tienda para quien quiera llevar un regalo físico. El
// nombre corta de renglón donde corta esta lista.
export const tiendaRegalos = {
  nombre: ["Accesorios para bebés", "y niños NL&CK"],
  mapa: "https://maps.app.goo.gl/XZuh4k2tpsHhcoJk8",
};

// Regalo por QR. Los datos van tal cual los muestra el banco al escanearlo: si
// cambia el QR (public/imagenes/qr-regalo.png), se cambian también acá.
export const pagoQr = [
  { dato: "Pagar a", valor: "Marzana Ramirez Eliana Pamela" },
  { dato: "Cuenta destino", valor: "2500758905" },
  { dato: "Concepto", valor: "BABY SHOWER ZAID" },
];

// "5 de agosto", sacado de la fecha de arriba
export const fechaEnPalabras = new Intl.DateTimeFormat("es", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
}).format(Date.UTC(fecha.anio, fecha.mes - 1, fecha.dia));

// Confirmaciones por WhatsApp: con el código de país (591) y sin el signo +.
// El mensaje ya sale escrito, con el nombre del bebé y la fecha de arriba.
export const confirmacion = {
  whatsapp: "59172906590",
  mensaje: `Me complace confirmar mi asistencia al baby shower de ${bebe} que se realizará el día ${fechaEnPalabras}. Estaré sin falta, ¡muchas gracias!`,
};
