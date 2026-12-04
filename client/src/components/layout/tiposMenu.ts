import type { LucideIcon } from 'lucide-react';

export interface ItemMenu {
  texto: string;
  descripcion?: string;
  icono?: LucideIcon;
  a?: string;            // ruta interna
  externo?: boolean;     // abrir en otra ventana (p. ej. proyección)
  alClic?: () => void;   // acción en lugar de ruta
  peligro?: boolean;
}
