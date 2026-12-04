import { CircleAlert, CircleHelp } from 'lucide-react';
import { Dialogo } from './Dialogo';
import { Boton } from './Boton';

interface Props {
  titulo: string; mensaje?: string; textoAceptar?: string; peligro?: boolean; cargando?: boolean;
  alAceptar: () => void; alCancelar: () => void;
}

/** Diálogo de confirmación para acciones importantes */
export function Confirmar({ titulo, mensaje, textoAceptar = 'Confirmar', peligro, cargando, alAceptar, alCancelar }: Props) {
  return (
    <Dialogo titulo={titulo} descripcion={mensaje} peligro={peligro} alCerrar={alCancelar}
      icono={peligro ? <CircleAlert size={26} /> : <CircleHelp size={26} />}>
      <div className="fila fin dialogo-acciones">
        <Boton variante="fantasma" onClick={alCancelar} disabled={cargando}>Cancelar</Boton>
        <Boton variante={peligro ? 'peligro' : 'primario'} onClick={alAceptar} cargando={cargando} autoFocus>{textoAceptar}</Boton>
      </div>
    </Dialogo>
  );
}
