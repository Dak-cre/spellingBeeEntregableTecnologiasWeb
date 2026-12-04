import { TriangleAlert } from 'lucide-react';
import { NOMBRE_NIVEL, type Dificultad } from '@shared/tipos';

/** Advierte (sin bloquear) si faltan palabras o si el banco no está balanceado */
export function AvisosBanco({ libres, activos }: { libres: Record<Dificultad, number>; activos: number }) {
  const niveles = Object.keys(libres) as Dificultad[];
  const faltan = niveles.filter((d) => libres[d] < activos);
  const balanceado = new Set(Object.values(libres)).size === 1;
  if (!faltan.length && balanceado) return <div className="aviso-banco ok">El banco está balanceado y alcanza para los {activos} participantes activos.</div>;
  return (
    <div className="aviso-banco">
      <TriangleAlert size={20} />
      <div>
        {faltan.length > 0 && <p>Faltan palabras para {activos} participantes en: {faltan.map((d) => `${NOMBRE_NIVEL[d]} (${libres[d]})`).join(', ')}. Si se acaban, se reutilizarán.</p>}
        {!balanceado && <p>El banco no está balanceado: {niveles.map((d) => `${libres[d]} ${NOMBRE_NIVEL[d].toLowerCase()}`).join(' · ')}. Se recomienda la misma cantidad por nivel.</p>}
      </div>
    </div>
  );
}
