// Ayudantes para dejar constancia de lo que pasa en el concurso.
// No escriben en la base de datos: agregan registros al estado y el servidor
// los guarda después (server/src/estado/guardarEstado.ts).
import type { Estado, Notificacion, Registro } from '../tipos';

/** Agrega un renglón a la bitácora */
export function registrar(e: Estado, mensaje: string, nivel: Registro['nivel'] = 'info'): Estado {
  const r: Registro = { id: crypto.randomUUID(), fecha: new Date().toISOString(), nivel, mensaje };
  return { ...e, bitacora: [r, ...e.bitacora] };
}

/** Avisa al administrador (aparece en la campana de notificaciones) */
export function notificar(e: Estado, titulo: string, texto: string, tipo: Notificacion['tipo'] = 'alerta'): Estado {
  const n: Notificacion = { id: crypto.randomUUID(), fecha: new Date().toISOString(), tipo, titulo, texto, leida: false };
  return { ...e, notificaciones: [n, ...e.notificaciones] };
}
