import { Bell } from 'lucide-react';
import { useDesplegable } from '../../hooks/useDesplegable';
import { useNotificaciones } from '../../hooks/useNotificaciones';

/** Campana con las notificaciones del administrador */
export function Campana() {
  const menu = useDesplegable();
  const { notificaciones, sinLeer, marcarLeidas } = useNotificaciones();
  const abrir = () => { menu.alternar(); if (!menu.abierto) marcarLeidas(); };
  return (
    <div className="desplegable" ref={menu.ref}>
      <button className="nav-boton campana" onClick={abrir} aria-label="Notificaciones"><Bell size={19} />{sinLeer > 0 && <span className="campana-numero">{sinLeer}</span>}</button>
      {menu.abierto && (
        <div className="desplegable-panel derecha notificaciones">
          <div className="menu-cabecera"><strong>Notificaciones</strong></div>
          {!notificaciones.length && <p className="tenue chico vacio">Sin notificaciones.</p>}
          {notificaciones.slice(0, 8).map((n) => (
            <div key={n.id} className={`notificacion ${n.tipo} ${n.leida ? '' : 'nueva'}`}>
              <strong>{n.titulo}</strong><span>{n.texto}</span><small>{new Date(n.fecha).toLocaleTimeString('es-MX')}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
