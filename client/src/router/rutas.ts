// =====================================================================
//  Mapa de pantallas (React Router, modo data). Cada ruta tiene:
//    loader → lee los datos antes de mostrar la pantalla (src/loaders)
//    action → recibe los <Form> / fetcher de la pantalla (src/actions)
//  HashRouter (#/ruta): funciona sin configurar nada en el servidor.
// =====================================================================
import type { RouteObject } from 'react-router-dom';
import { rutasPublicas } from './rutasPublicas';
import { rutasAdmin } from './rutasAdmin';
import { LayoutAdmin } from '../components/layout/LayoutAdmin';
import { Registro } from '../pages/publico/Registro';
import { Proyeccion } from '../pages/publico/Proyeccion';
import { PaginaError } from '../pages/publico/PaginaError';
import { PanelJuez } from '../pages/juez/PanelJuez';
import { registerLoader } from '../loaders/registerLoader';
import { proyeccionLoader } from '../loaders/proyeccionLoader';
import { adminLoader } from '../loaders/adminLoader';
import { juezPanelLoader } from '../loaders/juezPanelLoader';
import { registerAction } from '../actions/registerAction';
import { logoutAction } from '../actions/logoutAction';
import { adminAction } from '../actions/adminAction';
import { juezAction } from '../actions/juezAction';

const noEncontrada = () => { throw new Response('Página no encontrada', { status: 404 }); };

export const rutas: RouteObject[] = [{
  ErrorBoundary: PaginaError,
  children: [
    rutasPublicas,
    { path: 'registro', Component: Registro, loader: registerLoader, action: registerAction },
    { path: 'proyeccion', Component: Proyeccion, loader: proyeccionLoader },
    { path: 'logout', action: logoutAction },
    { path: 'admin', id: 'admin', Component: LayoutAdmin, loader: adminLoader, action: adminAction, children: rutasAdmin },
    { path: 'juez', Component: PanelJuez, loader: juezPanelLoader, action: juezAction },
    { path: '*', loader: noEncontrada },
  ],
}];
