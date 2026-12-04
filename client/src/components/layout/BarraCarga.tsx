import { useFetchers, useNavigation } from 'react-router-dom';

/** Barra de progreso superior mientras se cargan o envían datos */
export function BarraCarga() {
  const nav = useNavigation();
  const fetchers = useFetchers();
  const activo = nav.state !== 'idle' || fetchers.some((f) => f.state !== 'idle');
  return <div className={`barra-carga ${activo ? 'activa' : ''}`} aria-hidden />;
}
