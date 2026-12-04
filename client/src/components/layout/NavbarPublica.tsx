import { Link, NavLink } from 'react-router-dom';
import { Scale, ShieldCheck } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { MenuDesplegable } from './MenuDesplegable';
import { MenuMovil } from './MenuMovil';
import { menuConcursos } from './menus';
import { useIrASeccion } from '../../hooks/useIrASeccion';

export function NavbarPublica() {
  const concursos = menuConcursos(useIrASeccion());
  const acceso = [
    { texto: 'Acceso para jueces', icono: Scale, a: '/jueces' },
    { texto: 'Administradores', icono: ShieldCheck, a: '/login' },
  ];
  return (
    <header className="navbar">
      <Logo />
      <nav className="navbar-links">
        <NavLink to="/" end className="nav-boton">Inicio</NavLink>
        <MenuDesplegable etiqueta="Concursos" items={concursos} />
        <NavLink to="/jueces" className="nav-boton">Acceso para jueces</NavLink>
      </nav>
      <div className="fila centrado">
        <Link to="/login" className="btn btn-primario btn-sm ocultar-movil">Iniciar sesión</Link>
        <MenuMovil grupos={[{ titulo: 'Concursos', items: concursos }, { titulo: 'Acceso', items: acceso }]} />
      </div>
    </header>
  );
}
