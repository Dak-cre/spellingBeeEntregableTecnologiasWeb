// Pantallas del administrador (cada loader y action exige sesión de admin)
import type { RouteObject } from 'react-router-dom';
import { ErrorAdmin } from '../pages/admin/ErrorAdmin';
import { Panel } from '../pages/admin/Panel';
import { ConcursoForm } from '../pages/admin/ConcursoForm';
import { ConcursoDetalle } from '../pages/admin/ConcursoDetalle';
import { Participantes } from '../pages/admin/Participantes';
import { Jueces } from '../pages/admin/Jueces';
import { Palabras } from '../pages/admin/Palabras';
import { Control } from '../pages/admin/Control';
import { Resultados } from '../pages/admin/Resultados';
import { Ganadores } from '../pages/admin/Ganadores';
import { Administradores } from '../pages/admin/Administradores';
import { panelLoader } from '../loaders/panelLoader';
import { concursoFormLoader } from '../loaders/concursoFormLoader';
import { concursoDetalleLoader } from '../loaders/concursoDetalleLoader';
import { participantesLoader } from '../loaders/participantesLoader';
import { juecesLoader } from '../loaders/juecesLoader';
import { palabrasLoader } from '../loaders/palabrasLoader';
import { controlLoader } from '../loaders/controlLoader';
import { resultadosLoader } from '../loaders/resultadosLoader';
import { ganadoresLoader } from '../loaders/ganadoresLoader';
import { administradoresLoader } from '../loaders/administradoresLoader';
import { panelAction } from '../actions/panelAction';
import { saveConcursoAction } from '../actions/saveConcursoAction';
import { concursoDetalleAction } from '../actions/concursoDetalleAction';
import { participantesAction } from '../actions/participantesAction';
import { juecesAction } from '../actions/juecesAction';
import { palabrasAction } from '../actions/palabrasAction';
import { controlAction } from '../actions/controlAction';
import { ganadoresAction } from '../actions/ganadoresAction';
import { administradoresAction } from '../actions/administradoresAction';

/** Si falla una pantalla (p. ej. no hay concurso en curso) el error se muestra dentro del layout */
const conError = (r: RouteObject): RouteObject => ({ ...r, ErrorBoundary: ErrorAdmin });

export const rutasAdmin: RouteObject[] = [
  { index: true, Component: Panel, loader: panelLoader, action: panelAction },
  { path: 'concursos/nuevo', Component: ConcursoForm, loader: concursoFormLoader, action: saveConcursoAction },
  { path: 'concursos/:id', Component: ConcursoDetalle, loader: concursoDetalleLoader, action: concursoDetalleAction },
  { path: 'concursos/:id/editar', Component: ConcursoForm, loader: concursoFormLoader, action: saveConcursoAction },
  { path: 'participantes', Component: Participantes, loader: participantesLoader, action: participantesAction },
  { path: 'jueces', Component: Jueces, loader: juecesLoader, action: juecesAction },
  { path: 'palabras', Component: Palabras, loader: palabrasLoader, action: palabrasAction },
  { path: 'control', Component: Control, loader: controlLoader, action: controlAction },
  { path: 'resultados', Component: Resultados, loader: resultadosLoader },
  { path: 'ganadores', Component: Ganadores, loader: ganadoresLoader, action: ganadoresAction },
  { path: 'administradores', Component: Administradores, loader: administradoresLoader, action: administradoresAction },
].map(conError);
