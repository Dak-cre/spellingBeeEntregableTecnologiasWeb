import { Send } from 'lucide-react';
import type { DatosJuez } from '@shared/vistas';
import { useCalificar } from '../../hooks/useCalificar';
import { Confirmar } from '../ui/Confirmar';
import { Boton } from '../ui/Boton';
import { BarraProgreso } from '../ui/BarraProgreso';
import { TurnoJuez } from './TurnoJuez';
import { MiVoto } from './MiVoto';
import { Estrellas } from './Estrellas';
import { Criterios } from './Criterios';

/** Turno (participante | palabra) → cuadro de calificación: 3 estrellas, criterios y enviar */
export function SeccionCalificar({ d }: { d: DatosJuez }) {
  const a = d.actual!, yaVoto = d.miVoto !== undefined;
  const c = useCalificar(a.turno.id);
  return (
    <div className="pila">
      <TurnoJuez clave={a.turno.id} participante={a.participante} palabra={a.palabra} desempate={a.turno.desempate} contadorFin={d.vivo.contadorFin} />
      <BarraProgreso valor={d.votaron} total={d.total} texto={`${d.votaron} de ${d.total} jueces han calificado`} />
      <div className="tarjeta calificar">
        <h3>Calificación</h3>
        <Estrellas valor={yaVoto ? d.miVoto! : c.valor} alCambiar={c.setValor} bloqueado={yaVoto} />
        <Criterios />
        {yaVoto ? <MiVoto puntaje={d.miVoto} /> : <Boton ancho tamano="lg" icono={<Send size={18} />} onClick={c.pedir}>Enviar calificación</Boton>}
      </div>
      {c.confirmando && <Confirmar titulo={`¿Enviar ${c.valor} de 3 estrellas?`} mensaje={`Para ${a.participante.nombre}, palabra "${a.palabra}". No podrás cambiarla después.`}
        textoAceptar="Enviar calificación" cargando={c.enviando} alAceptar={c.enviar} alCancelar={c.cancelar} />}
    </div>
  );
}
