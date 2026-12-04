// Escucha los avisos del servidor (GET /api/eventos, Server-Sent Events).
// El aviso sólo dice "algo cambió"; la pantalla vuelve a pedir sus datos.
export function escucharCambios(alCambiar: () => void) {
  let espera: ReturnType<typeof setTimeout> | undefined;
  const fuente = new EventSource('/api/eventos'); // se reconecta solo si se cae
  fuente.addEventListener('cambio', () => {
    clearTimeout(espera);
    espera = setTimeout(alCambiar, 120); // agrupa varios avisos seguidos en una sola recarga
  });
  return () => fuente.close();
}
