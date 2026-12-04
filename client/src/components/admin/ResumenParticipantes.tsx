import { School, UserCheck, UserMinus, Users } from 'lucide-react';
import { TarjetaEstadistica } from './TarjetaEstadistica';

interface Totales { total: number; activos: number; escuelas: number }

/** Totales rápidos arriba de la tabla de participantes */
export function ResumenParticipantes({ totales: t }: { totales: Totales }) {
  return (
    <div className="rejilla-4">
      <TarjetaEstadistica icono={<Users />} valor={t.total} texto="Inscritos" />
      <TarjetaEstadistica icono={<UserCheck />} valor={t.activos} texto="Activos" />
      <TarjetaEstadistica icono={<UserMinus />} valor={t.total - t.activos} texto="Eliminados" />
      <TarjetaEstadistica icono={<School />} valor={t.escuelas} texto="Escuelas" />
    </div>
  );
}
