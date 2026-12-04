import { Pencil, X } from 'lucide-react';
import type { Palabra } from '@shared/tipos';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { BotonAccion } from '../dialogos/BotonAccion';
import { Campo } from '../ui/Campo';

export function ChipPalabra({ palabra: w }: { palabra: Palabra }) {
  if (w.usada) return <span className="chip chip-usada" title="Ya se usó en un turno">{w.texto}</span>;
  return (
    <span className="chip chip-palabra">
      {w.texto}
      <DialogoFormulario boton={{ texto: '', icono: <Pencil size={12} />, variante: 'fantasma', tamano: 'sm', className: 'chip-boton', title: 'Editar' }}
        intent="editar" ocultos={{ id: w.id }} titulo="Editar palabra" textoGuardar="Guardar">
        {(e) => <Campo name="texto" etiqueta="Palabra" defaultValue={w.texto} error={e.texto} autoFocus />}
      </DialogoFormulario>
      <BotonAccion intent="eliminar" valores={{ id: w.id }} texto="" icono={<X size={13} />} variante="fantasma" tamano="sm"
        titulo={`¿Quitar "${w.texto}" del banco?`} textoAceptar="Quitar" peligro />
    </span>
  );
}
