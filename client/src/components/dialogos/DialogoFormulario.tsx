import { useContext, type ComponentProps, type ReactNode } from 'react';
import { ConcursoElegidoCtx } from '../../contextos/ConcursoElegidoContexto';
import { useDialogoFormulario } from '../../hooks/useDialogoFormulario';
import { Boton } from '../ui/Boton';
import { Dialogo } from '../ui/Dialogo';
import { CuerpoFormulario, type Confirmacion } from './CuerpoFormulario';

interface Props {
  boton: ComponentProps<typeof Boton> & { texto: ReactNode };
  titulo: string; descripcion?: string; icono?: ReactNode; intent: string; ocultos?: Record<string, string | undefined>;
  textoGuardar?: string; accion?: string; confirmacion?: Confirmacion; children: (errores: Record<string, string>) => ReactNode;
}

/** Botón que abre un diálogo de cristal con un formulario (con confirmación opcional antes de guardar) */
export function DialogoFormulario({ boton: { texto, ...boton }, titulo, descripcion, icono, intent, ocultos, textoGuardar = 'Guardar', accion, confirmacion, children }: Props) {
  const d = useDialogoFormulario(accion, !!confirmacion);
  const concursoId = useContext(ConcursoElegidoCtx) || undefined; // se manda con el formulario
  return (
    <>
      <Boton {...boton} onClick={d.abrir}>{texto}</Boton>
      {d.abierto && (
        <Dialogo titulo={titulo} descripcion={descripcion} icono={icono} alCerrar={d.cerrar}>
          <CuerpoFormulario d={d} ocultos={{ intent, concursoId, ...ocultos }} textoGuardar={textoGuardar} confirmacion={confirmacion}>{children}</CuerpoFormulario>
        </Dialogo>
      )}
    </>
  );
}
