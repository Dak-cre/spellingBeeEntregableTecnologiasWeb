import { BookPlus } from 'lucide-react';
import { OPCIONES_NIVEL, type Dificultad } from '@shared/tipos';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { AreaTexto } from '../ui/AreaTexto';
import { Segmentado } from '../ui/Segmentado';

/** Agregar varias palabras de golpe a un nivel */
export function DialogoPalabras({ nivel }: { nivel: Dificultad }) {
  return (
    <DialogoFormulario boton={{ texto: 'Agregar palabras', icono: <BookPlus size={18} /> }} intent="agregar" ocultos={{ tipo: 'palabras' }} icono={<BookPlus size={26} />}
      titulo="Agregar palabras" descripcion="Pega una lista: una por renglón o separadas por comas." textoGuardar="Agregar al banco">
      {(e) => (
        <>
          <AreaTexto name="textos" etiqueta="Palabras *" rows={6} placeholder={'apple\nbeautiful, rhythm'} error={e.textos} ayuda="Sólo letras, sin acentos ni números." autoFocus />
          <Segmentado name="dificultad" etiqueta="Dificultad" opciones={OPCIONES_NIVEL} inicial={nivel} error={e.dificultad} />
        </>
      )}
    </DialogoFormulario>
  );
}
