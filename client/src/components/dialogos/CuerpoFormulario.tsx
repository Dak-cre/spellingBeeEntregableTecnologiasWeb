import type { ReactNode } from 'react';
import type { useDialogoFormulario } from '../../hooks/useDialogoFormulario';
import { Boton } from '../ui/Boton';
import { Confirmar } from '../ui/Confirmar';
import { CamposOcultos } from './CamposOcultos';

export interface Confirmacion { titulo: string; mensaje?: string; textoAceptar?: string }
interface Props {
  d: ReturnType<typeof useDialogoFormulario>; ocultos: Record<string, string | undefined>; textoGuardar: string;
  confirmacion?: Confirmacion; children: (errores: Record<string, string>) => ReactNode;
}

/** Formulario que se envía a la action de la ruta; pide confirmación o advierte cuando hace falta */
export function CuerpoFormulario({ d, ocultos, textoGuardar, confirmacion, children }: Props) {
  const aviso = d.paso?.fase === 'aviso';
  return (
    <form method="post" className="pila" noValidate onSubmit={d.alEnviar}>
      <CamposOcultos valores={ocultos} />
      {children(d.errores)}
      {d.errores.general && <div className="error-caja">{d.errores.general}</div>}
      <div className="fila fin dialogo-acciones">
        <Boton type="button" variante="fantasma" onClick={d.cerrar} disabled={d.enviando}>Cancelar</Boton>
        <Boton type="submit" cargando={d.enviando}>{d.enviando ? 'Guardando…' : textoGuardar}</Boton>
      </div>
      {(aviso || d.paso?.fase === 'confirmar') && <Confirmar titulo={aviso ? 'Advertencia' : confirmacion?.titulo ?? '¿Guardar cambios?'} mensaje={aviso ? d.paso?.aviso : confirmacion?.mensaje}
        textoAceptar={aviso ? 'Sí, continuar' : confirmacion?.textoAceptar ?? 'Guardar'} peligro={aviso} alAceptar={d.confirmar} alCancelar={d.cancelar} />}
    </form>
  );
}
