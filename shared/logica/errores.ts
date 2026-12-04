// Error de una regla del concurso (p. ej. "Primero cierra la ronda").
// El servidor lo responde como 400 con el mensaje; si pide confirmación,
// la pantalla pregunta "¿Deseas continuar?" y reenvía con forzar=true.
export class ErrorRegla extends Error {
  errores?: Record<string, string>;
  requiereConfirmacion: boolean;
  constructor(mensaje: string, opciones: { errores?: Record<string, string>; requiereConfirmacion?: boolean } = {}) {
    super(mensaje);
    this.errores = opciones.errores;
    this.requiereConfirmacion = opciones.requiereConfirmacion ?? false;
  }
}
