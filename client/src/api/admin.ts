// API del administrador: sesión, panel, concursos, participantes, jueces, palabras y cuentas
import type { Admin, Concurso, Juez, Notificacion, Palabra, Participante, Sesion, Vivo, Dificultad } from '@shared/tipos';
import type { NuevoParticipante } from '@shared/esquemas/participante';
import type { NuevoJuez } from '@shared/esquemas/juez';
import type { NuevoAdmin } from '@shared/esquemas/auth';
import { actualizar, borrar, enviar, obtener } from './cliente';

// ----- Sesión y panel -----
export const sesion = () => obtener<{ sesion: Sesion; ronda: number; notificaciones: Notificacion[] }>('/admin/sesion');
export const marcarLeidas = () => enviar('/admin/notificaciones/leidas');
export interface Resumen { concursos: Concurso[]; vivo: Vivo | null; totales: { participantes: number; activos: number; jueces: number; palabras: number } }
export const resumen = () => obtener<Resumen>('/admin/resumen');

// ----- Concursos -----
export const obtenerConcurso = (id: string) => obtener<Concurso>(`/admin/concursos/${id}`);
export const guardarConcurso = (d: Record<string, string>, id?: string) => (id ? actualizar(`/admin/concursos/${id}`, d) : enviar('/admin/concursos', d));
export const activarConcurso = (id: string) => enviar(`/admin/concursos/${id}/activar`);
export const finalizarConcurso = (id: string) => enviar(`/admin/concursos/${id}/finalizar`);
export const eliminarConcurso = (id: string) => borrar(`/admin/concursos/${id}`);
export const detenerConcurso = (id: string) => enviar(`/admin/concursos/${id}/detener`);
export interface DetalleConcurso { concurso: Concurso; participantes: Participante[]; jueces: Juez[]; ronda: number; palabras: Record<Dificultad, { total: number; libres: number }> }
export const detalleConcurso = (id: string) => obtener<DetalleConcurso>(`/admin/concursos/${id}/detalle`);

// ----- Concurso elegido en Participantes / Jueces / Palabras -----
export interface ConcursoCorto { id: string; nombre: string; estado: string }
interface ConSelector { concurso: ConcursoCorto; concursos: ConcursoCorto[] }
const conConcurso = (concurso?: string) => (concurso ? `concurso=${concurso}` : '');

// ----- Participantes -----
export interface ListaParticipantes extends ConSelector { lista: Participante[]; limite: number | null; enCurso: boolean; totales: { total: number; activos: number; escuelas: number } }
export const listarParticipantes = (q = '', concurso?: string) => obtener<ListaParticipantes>(`/admin/participantes?q=${encodeURIComponent(q)}&${conConcurso(concurso)}`);
export const registrarParticipante = (d: NuevoParticipante, forzar: boolean, concursoId?: string) => enviar('/admin/participantes', { ...d, forzar, concursoId });
export const editarParticipante = (id: string, d: NuevoParticipante) => actualizar(`/admin/participantes/${id}`, d);
export const eliminarParticipante = (id: string) => borrar(`/admin/participantes/${id}`);

// ----- Jueces (el código sólo llega al crear o regenerar) -----
export const listarJueces = (concurso?: string) => obtener<ConSelector & { lista: Juez[]; limite: number }>(`/admin/jueces?${conConcurso(concurso)}`);
export const registrarJuez = (d: NuevoJuez, forzar: boolean, concursoId?: string) => enviar('/admin/jueces', { ...d, forzar, concursoId });
export const editarJuez = (id: string, d: NuevoJuez) => actualizar(`/admin/jueces/${id}`, d);
export const alternarJuez = (id: string) => enviar(`/admin/jueces/${id}/alternar`);
export const regenerarCodigo = (id: string) => enviar(`/admin/jueces/${id}/codigo`);
// export const eliminarJuez = (id: string) => borrar(`/admin/jueces/${id}`);
export const eliminarJuez = (id: string, forzar = false) => borrar(`/admin/jueces/${id}${forzar ? '?forzar=true' : ''}`);

// ----- Palabras -----
export interface BancoPalabras extends ConSelector { palabras: Palabra[]; libres: Record<Dificultad, number>; activos: number; otros: { id: string; nombre: string; total: number }[] }
export const listarPalabras = (nivel: Dificultad, concurso?: string) => obtener<BancoPalabras>(`/admin/palabras?nivel=${nivel}&${conConcurso(concurso)}`);
export const agregarPalabras = (textos: string[], dificultad: Dificultad, concursoId?: string) => enviar('/admin/palabras', { textos: textos.join(' '), dificultad, concursoId });
export const importarPalabras = (origen: string, nivel: string, concursoId?: string) => enviar('/admin/palabras/importar', { origen, nivel, concursoId });
export const editarPalabra = (id: string, texto: string) => actualizar(`/admin/palabras/${id}`, { texto });
export const eliminarPalabra = (id: string) => borrar(`/admin/palabras/${id}`);

// ----- Cuentas de administrador -----
export const listarAdministradores = () => obtener<{ lista: Admin[]; miId: string }>('/admin/administradores');
export const crearAdministrador = (d: NuevoAdmin) => enviar('/admin/administradores', d);
export const eliminarAdministrador = (id: string) => borrar(`/admin/administradores/${id}`);
export const cambiarPassword = (d: { actual: string; password: string; confirmar: string }) => enviar('/admin/password', d);
