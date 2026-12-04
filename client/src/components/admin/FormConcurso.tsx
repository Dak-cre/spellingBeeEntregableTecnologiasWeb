import { Form, useActionData, useNavigation } from 'react-router-dom';
import type { Concurso, Respuesta } from '@shared/tipos';
import type { useFormConcurso } from '../../hooks/useFormConcurso';
import { Campo } from '../ui/Campo';
import { Contador } from '../ui/Contador';
import { Boton } from '../ui/Boton';
import { Tarjeta } from '../ui/Tarjeta';
import { CampoLimite } from './CampoLimite';
import { CamposExtraConcurso } from './CamposExtraConcurso';

/** Configuración del concurso: se envía a saveConcursoAction */
export function FormConcurso({ c, f }: { c: Concurso | null; f: ReturnType<typeof useFormConcurso> }) {
  const r = useActionData() as Respuesta | undefined, enviando = useNavigation().state === 'submitting';
  const e = (r && !r.ok && r.errores) || {};
  return (
    <Tarjeta titulo="Datos del concurso">
      <Form method="post" className="pila" noValidate>
        <Campo name="nombre" etiqueta="Nombre del concurso *" defaultValue={c?.nombre} error={e.nombre} placeholder="Spelling Bee 2027" autoFocus />
        <CamposExtraConcurso c={c} e={e} />
        <Contador etiqueta="Número de jueces" name="numJueces" valor={f.jueces} min={3} max={7} alCambiar={f.setJueces} error={e.numJueces} ayuda="Entre 3 y 7 jueces" />
        <CampoLimite modo={f.modo} alModo={f.setModo} limite={f.limite} alLimite={f.setLimite} error={e.limiteParticipantes} />
        {r && !r.ok && !r.errores && <div className="error-caja">{r.mensaje}</div>}
        <Boton type="submit" tamano="lg" cargando={enviando}>{c ? 'Guardar cambios' : 'Crear concurso'}</Boton>
      </Form>
    </Tarjeta>
  );
}
