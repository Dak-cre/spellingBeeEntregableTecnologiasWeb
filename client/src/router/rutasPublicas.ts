// Páginas públicas con barra de navegación y pie
import type { RouteObject } from 'react-router-dom';
import { LayoutPublico } from '../components/layout/LayoutPublico';
import { Inicio } from '../pages/publico/Inicio';
import { Concursos } from '../pages/publico/Concursos';
import { DetalleConcurso } from '../pages/publico/DetalleConcurso';
import { LoginAdmin } from '../pages/publico/LoginAdmin';
import { LoginJuez } from '../pages/publico/LoginJuez';
import { inicioLoader } from '../loaders/inicioLoader';
import { concursosLoader } from '../loaders/concursosLoader';
import { concursoLoader } from '../loaders/concursoLoader';
import { loginAdminAction } from '../actions/loginAdminAction';
import { loginJuezAction } from '../actions/loginJuezAction';

export const rutasPublicas: RouteObject = {
  Component: LayoutPublico,
  children: [
    { index: true, Component: Inicio, loader: inicioLoader },
    { path: 'concursos', Component: Concursos, loader: concursosLoader },
    { path: 'concursos/:id', Component: DetalleConcurso, loader: concursoLoader },
    { path: 'login', Component: LoginAdmin, action: loginAdminAction },
    { path: 'jueces', Component: LoginJuez, action: loginJuezAction },
  ],
};
