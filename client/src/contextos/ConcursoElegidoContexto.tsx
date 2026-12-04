import { createContext, type ReactNode } from 'react';

/**
 * Concurso con el que trabaja la pantalla (Participantes, Jueces, Palabras o Información del concurso).
 * Todos los formularios y botones de acción dentro de él envían "concursoId" automáticamente.
 */
export const ConcursoElegidoCtx = createContext('');

export function ConConcurso({ id, children }: { id: string; children: ReactNode }) {
  return <ConcursoElegidoCtx.Provider value={id}>{children}</ConcursoElegidoCtx.Provider>;
}
