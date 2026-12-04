import { useState } from 'react';
import { useFetcher } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useSesion } from '../../hooks/useSesion';
import { Confirmar } from '../ui/Confirmar';
import { MenuDesplegable } from './MenuDesplegable';
import type { ItemMenu } from './tiposMenu';

const iniciales = (n: string) => n.replace(/^(Mtra?|Prof|Dra?)\.\s*/, '').split(' ').slice(0, 2).map((x) => x[0]).join('').toUpperCase();

/** Avatar con el nombre de la sesión; cerrar sesión pide confirmación */
export function MenuUsuario({ extras = [] }: { extras?: ItemMenu[] }) {
  const sesion = useSesion();
  const [confirmar, setConfirmar] = useState(false);
  const fetcher = useFetcher();
  if (!sesion) return null;
  const salir: ItemMenu = { texto: 'Cerrar sesión', icono: LogOut, peligro: true, alClic: () => setConfirmar(true) };
  const cabecera = <div className="menu-cabecera"><strong>{sesion.nombre}</strong><small>{sesion.rol === 'admin' ? 'Administrador' : 'Juez'}</small></div>;
  const etiqueta = <><span className="avatar-mini">{iniciales(sesion.nombre)}</span><span className="ocultar-movil">{sesion.nombre}</span></>;
  return (
    <>
      <MenuDesplegable etiqueta={etiqueta} items={[...extras, salir]} cabecera={cabecera} derecha />
      {confirmar && <Confirmar titulo="¿Cerrar sesión?" mensaje="Tendrás que volver a entrar para seguir." textoAceptar="Cerrar sesión" peligro
        cargando={fetcher.state !== 'idle'} alCancelar={() => setConfirmar(false)}
        alAceptar={() => fetcher.submit(null, { method: 'post', action: '/logout' })} />}
    </>
  );
}
