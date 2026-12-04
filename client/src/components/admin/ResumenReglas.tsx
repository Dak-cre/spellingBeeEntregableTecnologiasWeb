import { Tarjeta } from '../ui/Tarjeta';

/** Vista previa de las reglas según lo capturado en el formulario */
export function ResumenReglas({ jueces, maximo }: { jueces: number; maximo: number | null }) {
  const fuera = maximo ? Math.floor(maximo / 3) : null;
  const filas = [
    ['Puntaje máximo por turno', `${3 * jueces} puntos (3 × ${jueces} jueces)`],
    ['Participantes', maximo ? `Hasta ${maximo}` : 'Sin límite'],
    ['Eliminados por ronda', fuera !== null ? `${fuera} (⌊${maximo} ÷ 3⌋) con el cupo lleno` : '⌊inscritos ÷ 3⌋'],
    ['Pasan a la final', fuera !== null ? `${maximo! - 2 * fuera} participantes` : 'Inscritos − 2 × eliminados'],
    ['Muerte súbita', 'Sólo en rondas 1 y 2 si hay empate en el corte'],
    ['Ronda final', '1.º, 2.º y 3.er lugar por puntaje'],
  ];
  return (
    <Tarjeta titulo="Así quedará el concurso" className="resumen-reglas">
      <dl>{filas.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </Tarjeta>
  );
}
