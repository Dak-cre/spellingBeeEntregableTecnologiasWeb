import { Trophy, UserPlus } from 'lucide-react';
import type { ConcursoAbierto } from '../../api/publico';
import { useRegistro } from '../../hooks/useRegistro';
import { CamposParticipante } from '../comun/CamposParticipante';
import { RegistroExitoso } from './RegistroExitoso';
import { CampoLista } from '../ui/CampoLista';
import { Boton } from '../ui/Boton';

/** Registro público: elige el concurso, valida en la action y muestra la confirmación */
export function FormRegistro({ concursos, elegido }: { concursos: ConcursoAbierto[]; elegido: string }) {
  const r = useRegistro();
  if (r.exito) return <RegistroExitoso mensaje={r.exito} alOtro={r.otro} />;
  const opciones = concursos.map((c) => ({ valor: c.id, texto: `${c.nombre}${c.limite ? ` · ${Math.max(0, c.limite - c.inscritos)} lugares` : ''}` }));
  return (
    <r.fetcher.Form method="post" className="pila" noValidate>
      <CampoLista name="concursoId" etiqueta="Concurso *" icono={<Trophy size={18} />} opciones={opciones} defaultValue={elegido || concursos[0]?.id} error={r.errores.concursoId} />
      <CamposParticipante errores={r.errores} />
      {r.errores.general && <div className="error-caja">{r.errores.general}</div>}
      <Boton type="submit" ancho icono={<UserPlus size={17} />} cargando={r.enviando}>Registrarme</Boton>
    </r.fetcher.Form>
  );
}
