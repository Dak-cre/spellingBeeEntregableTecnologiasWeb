import { KeyRound, Scale, UserCheck, UserX } from 'lucide-react';
import type { Juez } from '@shared/tipos';
import { TarjetaEstadistica } from './TarjetaEstadistica';

export function ResumenJueces({ lista, limite }: { lista: Juez[]; limite: number }) {
  const activos = lista.filter((j) => j.activo).length;
  return (
    <div className="rejilla-4">
      <TarjetaEstadistica icono={<Scale />} valor={`${lista.length}/${limite}`} texto="Registrados" />
      <TarjetaEstadistica icono={<UserCheck />} valor={activos} texto="Activos" />
      <TarjetaEstadistica icono={<UserX />} valor={lista.length - activos} texto="Ausentes" />
      <TarjetaEstadistica icono={<KeyRound />} valor={3 * activos} texto="Puntos máximos por turno" />
    </div>
  );
}
