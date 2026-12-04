import { useRevelado } from '../../hooks/useRevelado';
import { LUGAR } from '../../utils/formato';

interface Props { lugar: number; nombre: string; escuela: string; revelado: boolean; sonido: boolean; alClic?: () => void }

/** Sobre 3D (oro / plata / bronce): se sacude, se abre y sube la tarjeta con el ganador */
export function Sobre({ lugar, nombre, escuela, revelado, sonido, alClic }: Props) {
  const { fase, ref } = useRevelado(revelado, lugar, nombre, escuela, sonido);
  const abierto = fase === 'abierto';
  return (
    <div className={`sobre-escenario orden-${lugar}`}>
      <div ref={ref} onClick={fase === 'cerrado' ? alClic : undefined}
        className={`sobre pos-${lugar} ${abierto ? 'abierto' : ''} ${fase === 'agitando' ? 'agitando' : ''} ${alClic && !revelado ? 'clicable' : ''}`}>
        <div className="sobre-cuerpo">
          <div className="sobre-fondo" />
          <div className="sobre-tarjeta">
            <span className="sobre-tarjeta-lugar">{LUGAR[lugar]}</span>
            <h3>{abierto ? nombre : ''}</h3>
            <small>{abierto ? escuela : ''}</small>
            <span className="sobre-barra" />
          </div>
          <div className="sobre-frente"><span className="bolsa-izq" /><span className="bolsa-der" /><span className="bolsa-abajo" /></div>
          <div className="sobre-solapa" />
          <div className="sobre-sello"><strong>{lugar}°</strong><small>Lugar</small></div>
          <div className="sobre-brillo" />
        </div>
      </div>
    </div>
  );
}
