import { useContext } from 'react';
import { SesionCtx } from '../contextos/SesionContexto';

export const useSesion = () => useContext(SesionCtx);
