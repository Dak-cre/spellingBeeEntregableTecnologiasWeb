import { NavLink } from 'react-router-dom';
import type { ItemMenu } from './tiposMenu';

/** Opción de un menú desplegable: ruta, ventana nueva o acción */
export function ElementoMenu({ item, alElegir }: { item: ItemMenu; alElegir: () => void }) {
  const { icono: Icono, texto, descripcion } = item;
  const contenido = (
    <>
      {Icono && <span className="menu-icono"><Icono size={17} /></span>}
      <span className="menu-texto"><strong>{texto}</strong>{descripcion && <small>{descripcion}</small>}</span>
    </>
  );
  const clase = `menu-item ${item.peligro ? 'peligro' : ''}`;
  if (item.a && item.externo) return <a className={clase} href={`#${item.a}`} target="_blank" rel="noreferrer" onClick={alElegir}>{contenido}</a>;
  if (item.a) return <NavLink className={clase} to={item.a} end onClick={alElegir}>{contenido}</NavLink>;
  return <button className={clase} onClick={() => { item.alClic?.(); alElegir(); }}>{contenido}</button>;
}
