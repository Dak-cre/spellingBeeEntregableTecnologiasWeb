import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { useDesplegable } from '../../hooks/useDesplegable';
import { ElementoMenu } from './ElementoMenu';
import type { ItemMenu } from './tiposMenu';

interface Props { etiqueta: ReactNode; items: ItemMenu[]; derecha?: boolean; activo?: boolean; cabecera?: ReactNode }

/** Botón de la barra de navegación que abre un panel con opciones */
export function MenuDesplegable({ etiqueta, items, derecha, activo, cabecera }: Props) {
  const menu = useDesplegable();
  return (
    <div className="desplegable" ref={menu.ref}>
      <button className={`nav-boton ${activo || menu.abierto ? 'activo' : ''}`} onClick={menu.alternar} aria-expanded={menu.abierto}>
        {etiqueta} <ChevronDown size={15} className={`flecha ${menu.abierto ? 'girada' : ''}`} />
      </button>
      {menu.abierto && (
        <div className={`desplegable-panel ${derecha ? 'derecha' : ''}`} role="menu">
          {cabecera}
          {items.map((it) => <ElementoMenu key={it.texto} item={it} alElegir={menu.cerrar} />)}
        </div>
      )}
    </div>
  );
}
