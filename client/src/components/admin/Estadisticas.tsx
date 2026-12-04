import { BookOpen, Flag, Scale, Users } from 'lucide-react';
import { TarjetaEstadistica } from './TarjetaEstadistica';

interface Props { totales: { participantes: number; activos: number; jueces: number; palabras: number }; ronda: number }

export function Estadisticas({ totales: t, ronda }: Props) {
  return (
    <div className="rejilla-4">
      <TarjetaEstadistica icono={<Users />} valor={`${t.activos}/${t.participantes}`} texto="Participantes activos" />
      <TarjetaEstadistica icono={<Scale />} valor={t.jueces} texto="Jueces activos" />
      <TarjetaEstadistica icono={<BookOpen />} valor={t.palabras} texto="Palabras disponibles" />
      <TarjetaEstadistica icono={<Flag />} valor={ronda ? `${ronda} / 3` : 'Sin iniciar'} texto="Ronda actual" />
    </div>
  );
}
