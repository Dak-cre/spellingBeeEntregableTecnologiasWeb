import { NavLink, useSearchParams } from 'react-router-dom';

interface Pestana { valor: string; texto: string; extra?: string | number }

/** Cambia un parámetro y conserva los demás (p. ej. ?concurso=) */
const conValor = (b: URLSearchParams, param: string, valor: string) => {
  const n = new URLSearchParams(b);
  if (valor) n.set(param, valor); else n.delete(param);
  return n.toString();
};

/** Pestañas que cambian un parámetro de la URL (el loader vuelve a cargar los datos) */
export function Pestanas({ param, opciones, inicial = '' }: { param: string; opciones: Pestana[]; inicial?: string }) {
  const [busqueda] = useSearchParams();
  const actual = busqueda.get(param) ?? inicial;
  return (
    <nav className="pestanas-url">
      {opciones.map((o) => (
        <NavLink key={o.valor} to={`?${conValor(busqueda, param, o.valor)}`} className={actual === o.valor ? 'activa' : ''} replace>
          {o.texto}{o.extra !== undefined && <span className="pestana-extra">{o.extra}</span>}
        </NavLink>
      ))}
    </nav>
  );
}
