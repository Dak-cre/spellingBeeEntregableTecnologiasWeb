import { Outlet } from 'react-router-dom';
import { NavbarPublica } from './NavbarPublica';
import { BarraCarga } from './BarraCarga';
import { Pie } from './Pie';

export function LayoutPublico() {
  return (
    <div className="pagina">
      <BarraCarga />
      <NavbarPublica />
      <main className="contenido"><Outlet /></main>
      <Pie />
    </div>
  );
}
