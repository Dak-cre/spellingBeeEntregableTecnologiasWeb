import type { DatosControl } from '@shared/vistas';
import { useListaRonda } from '../../hooks/useListaRonda';
import { Tarjeta } from '../ui/Tarjeta';
import { Selector } from '../ui/Selector';
import { BuscadorLocal } from '../comun/BuscadorLocal';
import { FilaRonda } from './FilaRonda';

/** Participantes de la ronda: por orden de pase, por puntuación o eliminados; con búsqueda y acciones */
export function ListaRonda({ d }: { d: DatosControl }) {
  const l = useListaRonda(d.filas);
  const fuera = d.filas.filter((f) => !f.participante.activo).length;
  const opciones = [{ valor: 'orden', texto: 'Orden de pase' }, { valor: 'puntaje', texto: 'Puntuación' }, { valor: 'eliminados', texto: `Eliminados (${fuera})` }];
  return (
    <Tarjeta titulo={<Selector opciones={opciones} valor={l.filtro} alCambiar={l.setFiltro} />} acciones={<BuscadorLocal valor={l.busqueda} alCambiar={l.setBusqueda} />}>
      <div className="tabla-envoltura">
        <table className="tabla">
          <thead><tr><th>#</th><th>Participante</th><th>Palabra</th><th>Turno</th><th className="num">Puntos</th><th>Estado</th><th className="num">Acciones</th></tr></thead>
          <tbody>{l.lista.map((f) => <FilaRonda key={f.participante.id} f={f} ronda={d.vivo.ronda} porOrden={l.filtro === 'orden'} actual={d.actual?.participante.id} />)}</tbody>
        </table>
        {!l.lista.length && <p className="vacio">No hay participantes en esta vista.</p>}
      </div>
    </Tarjeta>
  );
}
