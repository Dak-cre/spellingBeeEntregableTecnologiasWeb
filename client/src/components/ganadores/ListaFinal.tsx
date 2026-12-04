import type { DatosProyeccion } from '@shared/vistas';
import { Tarjeta } from '../ui/Tarjeta';

/** Finalistas y eliminados por ronda (nombre y escuela) */
export function ListaFinal({ todos }: { todos: DatosProyeccion['todos'] }) {
  const grupos = [
    { titulo: 'Finalistas', lista: todos.filter((p) => p.activo) },
    ...[3, 2, 1].map((r) => ({ titulo: `Eliminados en la ronda ${r}`, lista: todos.filter((p) => !p.activo && p.ronda === r) })),
  ].filter((g) => g.lista.length);
  return (
    <Tarjeta titulo={`Todos los participantes (${todos.length})`} className="lista-final">
      {grupos.map((g) => (
        <div key={g.titulo}>
          <span className="etiqueta">{g.titulo} · {g.lista.length}</span>
          <div className="chips">{g.lista.map((p) => <span key={p.nombre} className={`chip ${g.titulo === 'Finalistas' ? 'chip-oro' : ''}`}>{p.nombre} <small className="tenue">· {p.escuela}</small></span>)}</div>
        </div>
      ))}
    </Tarjeta>
  );
}
