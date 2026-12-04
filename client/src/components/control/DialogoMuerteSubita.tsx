import { Zap } from 'lucide-react';
import type { DatosControl } from '@shared/vistas';
import { nombreCompleto } from '@shared/logica/calculos';
import { useDialogoFormulario } from '../../hooks/useDialogoFormulario';
import { Dialogo } from '../ui/Dialogo';
import { Campo } from '../ui/Campo';
import { CuerpoFormulario } from '../dialogos/CuerpoFormulario';

/** "Candidatos a muerte súbita, ¿desea iniciar?" con el tiempo por turno */
export function DialogoMuerteSubita({ d, alCerrar }: { d: DatosControl; alCerrar: () => void }) {
  const f = useDialogoFormulario();
  const nombres = (d.empate ?? []).map((x) => nombreCompleto(x.participante)).join(', ');
  return (
    <Dialogo titulo="Candidatos a muerte súbita" descripcion={`${nombres}. ¿Deseas iniciar la muerte súbita?`} icono={<Zap size={26} />} peligro alCerrar={alCerrar}>
      <CuerpoFormulario d={{ ...f, cerrar: alCerrar }} ocultos={{ intent: 'muerteSubita' }} textoGuardar="Sí, iniciar muerte súbita">
        {(e) => <Campo name="segundos" etiqueta="Segundos por turno" type="number" min={5} max={600} defaultValue={d.vivo.segundos} error={e.segundos} autoFocus />}
      </CuerpoFormulario>
    </Dialogo>
  );
}
