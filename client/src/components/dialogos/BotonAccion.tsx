import type { ComponentProps, ReactNode } from 'react';
import { useAccionConfirmada } from '../../hooks/useAccionConfirmada';
import { Boton } from '../ui/Boton';
import { Confirmar } from '../ui/Confirmar';

interface Props extends Pick<ComponentProps<typeof Boton>, 'variante' | 'tamano' | 'ancho' | 'disabled'> {
  intent: string; valores?: Record<string, string>; texto: ReactNode; icono?: ReactNode; accion?: string;
  titulo?: string; mensaje?: string; textoAceptar?: string; peligro?: boolean; sinConfirmar?: boolean;
}

/** Botón que pide confirmación y envía la acción a la ruta */
export function BotonAccion({ intent, valores = {}, texto, icono, accion, titulo, mensaje, textoAceptar, peligro, sinConfirmar, ...boton }: Props) {
  const c = useAccionConfirmada({ intent, ...valores }, accion);
  return (
    <>
      <Boton {...boton} icono={icono} cargando={c.enviando && !c.abierto} onClick={sinConfirmar ? c.confirmar : c.abrir}>{texto}</Boton>
      {c.abierto && (
        <Confirmar
          // titulo={c.aviso ? 'Faltan calificaciones' : titulo ?? '¿Confirmas esta acción?'} 
          titulo={c.aviso ? 'Antes de continuar' : titulo ?? '¿Confirmas esta acción?'}
          mensaje={c.aviso ?? mensaje}
          textoAceptar={c.aviso ? 'Sí, continuar' : textoAceptar} peligro={peligro || !!c.aviso}
          cargando={c.enviando} alAceptar={c.confirmar} alCancelar={c.cerrar}
        />
      )}
    </>
  );
}
