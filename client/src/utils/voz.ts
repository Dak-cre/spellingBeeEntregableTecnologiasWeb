// =====================================================================
//  Voz del anunciador con la síntesis de voz del navegador.
//  El nombre se lee en español y la palabra en inglés (más despacio).
// =====================================================================
const disponible = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function decir(texto: string, idioma: string, velocidad: number) {
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = idioma;
  u.rate = velocidad;
  const voces = speechSynthesis.getVoices();
  const voz = voces.find((v) => v.lang === idioma) ?? voces.find((v) => v.lang.startsWith(idioma.slice(0, 2)));
  if (voz) u.voice = voz;
  speechSynthesis.speak(u);
}

/** Sólo el nombre del participante */
export function decirNombre(nombre: string) {
  if (!disponible() || !nombre) return;
  speechSynthesis.cancel();
  decir(`Turno de ${nombre}.`, 'es-MX', 1);
}

/** Sólo la palabra (dos veces, despacio) */
export function decirPalabra(palabra: string) {
  if (!disponible() || !palabra) return;
  speechSynthesis.cancel();
  decir(`Your word is: ${palabra}.`, 'en-US', 0.8);
  decir(palabra, 'en-US', 0.7);
}

/** Nombre y palabra seguidos (al abrir cada turno) */
export function anunciarTurno(nombre: string, palabra: string) {
  if (!disponible() || !nombre) return;
  decirNombre(nombre);
  decir(`Your word is: ${palabra}.`, 'en-US', 0.8);
  decir(palabra, 'en-US', 0.7);
}

/** Ganador de un lugar al abrir su sobre */
export function anunciarGanador(lugar: number, nombre: string, escuela: string) {
  if (!disponible()) return;
  decir(`${['', 'Primer', 'Segundo', 'Tercer'][lugar]} lugar: ${nombre}, de ${escuela}.`, 'es-MX', 0.95);
}
