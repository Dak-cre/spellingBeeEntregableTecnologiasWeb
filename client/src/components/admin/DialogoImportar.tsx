import { Import } from 'lucide-react';
import { OPCIONES_NIVEL } from '@shared/tipos';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { Segmentado } from '../ui/Segmentado';

interface Props { otros: { id: string; nombre: string; total: number }[] }

/** Reutilizar palabras de otros concursos (se copian al concurso elegido) */
export function DialogoImportar({ otros }: Props) {
  const niveles = [{ valor: 'todos', texto: 'Todos' }, ...OPCIONES_NIVEL];
  return (
    <DialogoFormulario boton={{ texto: 'Importar de otro concurso', variante: 'contorno', icono: <Import size={18} />, disabled: !otros.length }} intent="importar"
      icono={<Import size={26} />} titulo="Importar palabras" descripcion="Las palabras repetidas se omiten." textoGuardar="Importar"
      confirmacion={{ titulo: '¿Importar estas palabras?', mensaje: 'Se copiarán al banco de este concurso.', textoAceptar: 'Importar' }}>
      {(e) => (
        <>
          <label className={`campo ${e.origen ? 'campo-error' : ''}`}>
            <span className="campo-etiqueta">Concurso de origen</span>
            <span className="campo-control"><select name="origen" defaultValue={otros[0]?.id}>{otros.map((o) => <option key={o.id} value={o.id}>{o.nombre} ({o.total} palabras)</option>)}</select></span>
          </label>
          <Segmentado name="nivel" etiqueta="Nivel" opciones={niveles} inicial="todos" />
        </>
      )}
    </DialogoFormulario>
  );
}
