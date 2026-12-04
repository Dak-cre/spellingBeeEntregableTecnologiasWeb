import { useNavigate } from 'react-router-dom';

/** Va a la página principal y baja a una sección (#concursos-pasados, etc.) */
export function useIrASeccion() {
  const navegar = useNavigate();
  return (id: string) => {
    navegar('/');
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };
}
