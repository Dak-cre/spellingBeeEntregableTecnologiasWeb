// API pública (sin sesión)
import type { Concurso } from '@shared/tipos';
import type { DatosProyeccion } from '@shared/vistas';
import type { FilaOrden } from '@shared/logica/ordenPase';
import type { NuevoParticipante } from '@shared/esquemas/participante';
import { enviar, obtener } from './cliente';

export interface DatosInicio { enCurso?: Concurso; proximos: Concurso[]; pasados: Concurso[]; jueces: { nombre: string; semblanza: string }[] }
export interface ConcursoAbierto { id: string; nombre: string; fecha: string; limite: number | null; inscritos: number }

export const inicio = () => obtener<DatosInicio>('/inicio');
export const listarConcursos = (estado = '') => obtener<Concurso[]>(`/concursos?estado=${estado}`);
export const obtenerConcurso = (id: string) => obtener<Concurso & { orden: FilaOrden[] }>(`/concursos/${id}`);
export const concursosAbiertos = () => obtener<ConcursoAbierto[]>('/registro');
export const inscribir = (d: NuevoParticipante & { concursoId: string }) => enviar('/registro', d);
export const proyeccion = () => obtener<DatosProyeccion | null>('/proyeccion');
