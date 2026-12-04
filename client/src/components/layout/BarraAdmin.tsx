import { NavLink, useLocation } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Insignia } from '../ui/Insignia';
import { MenuDesplegable } from './MenuDesplegable';
import { MenuUsuario } from './MenuUsuario';
import { MenuMovil } from './MenuMovil';
import { Campana } from './Campana';
import { EXTRAS_ADMIN, GRUPOS_ADMIN, MENU_CONCURSO_ADMIN, MENU_VIVO_ADMIN } from './menus';

/** Barra del administrador: Inicio · Concurso ▾ · Palabras · En vivo ▾ (en celular, menú ☰) */
export function BarraAdmin({ ronda }: { ronda: number }) {
  const ruta = useLocation().pathname, en = (items: { a?: string }[]) => items.some((i) => i.a === ruta);
  return (
    <header className="navbar">
      <Logo a="/admin" />
      <nav className="navbar-links">
        <NavLink to="/admin" end className="nav-boton">Inicio</NavLink>
        <MenuDesplegable etiqueta="Concurso" items={MENU_CONCURSO_ADMIN} activo={en(MENU_CONCURSO_ADMIN)} />
        <NavLink to="/admin/palabras" className="nav-boton">Palabras</NavLink>
        <MenuDesplegable etiqueta="En vivo" items={MENU_VIVO_ADMIN} activo={en(MENU_VIVO_ADMIN)} />
      </nav>
      <div className="fila centrado">
        {ronda > 0 && <Insignia tono="verde" pulso>Ronda {ronda} de 3</Insignia>}
        <Campana />
        <MenuUsuario extras={EXTRAS_ADMIN} />
        <MenuMovil grupos={GRUPOS_ADMIN} />
      </div>
    </header>
  );
}
