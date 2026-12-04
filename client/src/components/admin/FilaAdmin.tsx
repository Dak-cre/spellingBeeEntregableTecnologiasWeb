import { Trash2 } from 'lucide-react';
import type { Admin } from '@shared/tipos';
import { BotonAccion } from '../dialogos/BotonAccion';
import { Insignia } from '../ui/Insignia';
import { AccionesFila } from '../ui/AccionesFila';

/** Renglón de la tabla de administradores (no puedes borrar tu propia cuenta) */
export function FilaAdmin({ admin: a, esYo }: { admin: Admin; esYo: boolean }) {
  return (
    <tr>
      <td><strong>{a.nombre}</strong> {esYo && <Insignia tono="oro">Tú</Insignia>}</td>
      <td>{a.usuario}</td>
      <td className="tenue">{a.creado}</td>
      <td className="acciones"><AccionesFila>
        {!esYo && <BotonAccion intent="eliminar" valores={{ id: a.id }} texto="Eliminar" icono={<Trash2 size={14} />} variante="fantasma" tamano="sm"
          titulo={`¿Eliminar la cuenta "${a.usuario}"?`} mensaje="Ya no podrá entrar al panel. No se puede deshacer." textoAceptar="Sí, eliminar" peligro />}
      </AccionesFila></td>
    </tr>
  );
}
