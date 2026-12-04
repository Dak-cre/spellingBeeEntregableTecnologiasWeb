import { RefreshCw, Trash2, UserCheck, UserX } from 'lucide-react';
import type { Juez } from '@shared/tipos';
import { BotonAccion } from '../dialogos/BotonAccion';
import { DialogoJuez } from './DialogoJuez';

/** Editar · ausente/reactivar · nuevo código · eliminar (sin `conAusente` no muestra ausente) */
export function AccionesJuez({ juez: j, conAusente = true }: { juez: Juez; conAusente?: boolean }) {
  return (
    <>
      <DialogoJuez juez={j} />
      {conAusente && <BotonAccion intent="alternar" valores={{ id: j.id, tipo: 'juez' }} texto={j.activo ? 'Ausente' : 'Reactivar'} icono={j.activo ? <UserX size={14} /> : <UserCheck size={14} />}
        variante={j.activo ? 'contorno' : 'exito'} tamano="sm" titulo={j.activo ? `¿Marcar a ${j.nombre} como ausente?` : `¿Reactivar a ${j.nombre}?`}
        mensaje={j.activo ? 'Dejará de contar en los turnos siguientes; si el turno actual espera su voto, quedará sin su calificación.' : 'Volverá a calificar desde el siguiente turno.'} textoAceptar="Confirmar" />}
      <BotonAccion intent="regenerar" valores={{ id: j.id, tipo: 'juez' }} texto="Nuevo código" icono={<RefreshCw size={15} />} variante="fantasma" tamano="sm"
        titulo="¿Generar un código nuevo?" mensaje="El código anterior dejará de funcionar." textoAceptar="Generar" />
      <BotonAccion intent="eliminar" valores={{ id: j.id, tipo: 'juez' }} texto="Eliminar" icono={<Trash2 size={15} />} variante="fantasma" tamano="sm"
        titulo={`¿Eliminar a ${j.nombre}?`} mensaje="Ya no podrá entrar ni calificar. No se puede deshacer." textoAceptar="Eliminar" peligro />
    </>
  );
}
