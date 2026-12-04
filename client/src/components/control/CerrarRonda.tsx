import { Flag } from 'lucide-react';
import type { DatosControl } from '@shared/vistas';
import { Tarjeta } from '../ui/Tarjeta';
import { BotonAccion } from '../dialogos/BotonAccion';

export function CerrarRonda({ d }: { d: DatosControl }) {
  const final = d.vivo.ronda === 3;
  const texto = final ? 'Se definirán el 1.º, 2.º y 3.er lugar por puntaje (en la final no hay muerte súbita).'
    : `Seguirán ${d.objetivo} participantes; salen los de menor puntaje (${d.eliminadosPorRonda} por ronda, menos los ya eliminados).`;
  return (
    <Tarjeta titulo={`Ronda ${d.vivo.ronda}: todos ya participaron`} className="tarjeta-paso">
      <p className="tenue">{texto}{!final && ' Si hay empate en el corte, recibirás el aviso de candidatos a muerte súbita.'}</p>
      <BotonAccion intent="cerrarRonda" texto={`Cerrar ronda ${d.vivo.ronda}`} icono={<Flag size={18} />} tamano="lg"
        titulo={`¿Cerrar la ronda ${d.vivo.ronda}?`} mensaje={texto} textoAceptar="Cerrar ronda" />
    </Tarjeta>
  );
}
