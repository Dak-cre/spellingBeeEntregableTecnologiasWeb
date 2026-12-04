import { Menu, X } from 'lucide-react';
import { useDesplegable } from '../../hooks/useDesplegable';
import { ElementoMenu } from './ElementoMenu';
import type { ItemMenu } from './tiposMenu';

export interface GrupoMenu { titulo: string; items: ItemMenu[] }

/** Menú de hamburguesa para pantallas angostas */
export function MenuMovil({ grupos }: { grupos: GrupoMenu[] }) {
  const menu = useDesplegable();
  return (
    <div className="menu-movil" ref={menu.ref}>
      <button className="nav-boton" onClick={menu.alternar} aria-label="Menú">{menu.abierto ? <X size={22} /> : <Menu size={22} />}</button>
      {menu.abierto && (
        <div className="menu-movil-panel">
          {grupos.map((g) => (
            <div key={g.titulo}>
              <span className="menu-grupo">{g.titulo}</span>
              {g.items.map((it) => <ElementoMenu key={it.texto} item={it} alElegir={menu.cerrar} />)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
