// Marca como leídas las notificaciones de la campana
import { marcarLeidas } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const markNotificacionesAction: Accion = () => marcarLeidas();
