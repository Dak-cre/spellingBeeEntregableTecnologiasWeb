import { School, User } from 'lucide-react';
import type { Participante } from '@shared/tipos';
import { Campo } from '../ui/Campo';

interface Props { errores: Record<string, string>; inicial?: Partial<Participante> }

/** Los tres campos obligatorios del participante (RF-01) */
export function CamposParticipante({ errores, inicial = {} }: Props) {
  return (
    <>
      <Campo name="nombre" etiqueta="Nombre(s) *" icono={<User size={18} />} defaultValue={inicial.nombre} error={errores.nombre} placeholder="Emiliano" autoFocus />
      <Campo name="apellido" etiqueta="Apellidos *" icono={<User size={18} />} defaultValue={inicial.apellido} error={errores.apellido} placeholder="Torres Medina" />
      <Campo name="escuela" etiqueta="Escuela de procedencia *" icono={<School size={18} />} defaultValue={inicial.escuela} error={errores.escuela} placeholder="Nombre completo de la escuela" />
    </>
  );
}
