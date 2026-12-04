import { MapPin } from 'lucide-react';
import type { Concurso } from '@shared/tipos';
import { Campo } from '../ui/Campo';
import { AreaTexto } from '../ui/AreaTexto';

/** Fecha, hora, sede y descripción (sede y descripción se ven en la página pública) */
export function CamposExtraConcurso({ c, e }: { c: Concurso | null; e: Record<string, string> }) {
  return (
    <>
      <div className="fila">
        <Campo name="fecha" etiqueta="Fecha *" type="date" defaultValue={c?.fecha} error={e.fecha} />
        <Campo name="hora" etiqueta="Hora (opcional)" type="time" defaultValue={c?.hora} />
      </div>
      <Campo name="sede" etiqueta="Sede (opcional)" icono={<MapPin size={18} />} defaultValue={c?.sede} error={e.sede} placeholder="Auditorio principal" />
      <AreaTexto name="descripcion" etiqueta="Descripción (opcional)" defaultValue={c?.descripcion} error={e.descripcion} rows={2} />
    </>
  );
}
