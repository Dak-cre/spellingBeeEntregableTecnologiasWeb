// API del concurso en vivo (administrador) y del juez
import type { DatosControl, DatosJuez, DatosProyeccion, DatosResultados } from '@shared/vistas';
import { enviar, obtener } from './cliente';

export const control = () => obtener<DatosControl>('/admin/control');
export const ganadores = () => obtener<DatosProyeccion & { concursoId: string }>('/admin/ganadores');
export const resultados = () => obtener<DatosResultados>('/admin/resultados');

/** Acciones: iniciar-ronda, siguiente, cerrar-ronda, contador, muerte-subita, eliminar, pasar, cambiar-palabra, vista, revelar, reiniciar */
export type AccionVivo = 'iniciar-ronda' | 'siguiente' | 'cerrar-ronda' | 'contador' | 'muerte-subita' | 'eliminar' | 'pasar' | 'cambiar-palabra' | 'vista' | 'revelar' | 'reiniciar';
export const accionVivo = (accion: AccionVivo, datos: Record<string, unknown> = {}) => enviar(`/admin/vivo/${accion}`, datos);

// ----- Juez -----
export const panelJuez = () => obtener<DatosJuez>('/juez/panel');
export const calificar = (turnoId: string, puntaje: number) => enviar('/juez/calificar', { turnoId, puntaje });
