import { Replace } from 'lucide-react';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { CampoLista } from '../ui/CampoLista';

interface Props { opciones: { id: string; texto: string }[]; actual: string }

/** Cambia la palabra del turno: una elegida de la lista o una al azar del mismo nivel */
export function DialogoCambiarPalabra({ opciones, actual }: Props) {
  const lista = [{ valor: '', texto: 'Una al azar del mismo nivel' }, ...opciones.map((o) => ({ valor: o.id, texto: o.texto }))];
  return (
    <DialogoFormulario boton={{ texto: 'Cambiar palabra', variante: 'contorno', tamano: 'sm', icono: <Replace size={15} /> }} intent="cambiarPalabra"
      icono={<Replace size={26} />} titulo="Cambiar palabra" descripcion={`Palabra actual: "${actual}". Las calificaciones de este turno se borran y los jueces vuelven a calificar.`}
      textoGuardar="Cambiar palabra" confirmacion={{ titulo: '¿Cambiar la palabra?', mensaje: 'Se mostrará la nueva palabra en todas las pantallas.', textoAceptar: 'Sí, cambiar' }}>
      {(e) => <CampoLista name="palabraId" etiqueta={`Nueva palabra (${opciones.length} libres)`} opciones={lista} error={e.palabraId ?? e.general} />}
    </DialogoFormulario>
  );
}
