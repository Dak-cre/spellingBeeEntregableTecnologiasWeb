import { Logo } from '../ui/Logo';
import { Insignia } from '../ui/Insignia';
import { MenuUsuario } from '../layout/MenuUsuario';
import { BarraCarga } from '../layout/BarraCarga';

export function BarraJuez({ ronda }: { ronda: number }) {
  return (
    <header className="navbar">
      <BarraCarga />
      <Logo a="/juez" />
      <div className="fila centrado">
        {ronda > 0 && <Insignia tono="verde" pulso>Ronda {ronda} de 3</Insignia>}
        <MenuUsuario />
      </div>
    </header>
  );
}
