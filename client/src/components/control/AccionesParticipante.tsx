import { ChevronsRight, UserX } from 'lucide-react';
import type { Participante } from '@shared/tipos';
import { nombreCompleto } from '@shared/logica/calculos';
import { BotonAccion } from '../dialogos/BotonAccion';

/** Pasar directo a la siguiente ronda o eliminar de la ronda (ambos sólo piden confirmación) */
export function AccionesParticipante({ p, ronda }: { p: Participante; ronda: number }) {
  if (!p.activo || ronda === 0) return null;
  const nombre = nombreCompleto(p);
  return (
    <>
      {ronda < 3 && p.pase !== ronda && <BotonAccion intent="pasar" valores={{ id: p.id }} texto="Pasar" icono={<ChevronsRight size={14} />} variante="contorno" tamano="sm"
        titulo={`¿Pasar a ${nombre} a la ronda ${ronda + 1}?`} mensaje="No entrará al corte de esta ronda aunque tenga menos puntos." textoAceptar="Pasar" />}
      <BotonAccion intent="eliminar" valores={{ id: p.id }} texto="Eliminar" icono={<UserX size={14} />} variante="fantasma" tamano="sm"
        titulo={`¿Estás seguro de eliminar a ${nombre}?`} mensaje={`Quedará eliminado de la ronda ${ronda}. Esta acción no se puede deshacer.`} textoAceptar="Sí, eliminar" />
    </>
  );
}
