import { useContext } from 'react';
import { NotificacionesCtx } from '../contextos/NotificacionesContexto';

export const useNotificaciones = () => useContext(NotificacionesCtx);
