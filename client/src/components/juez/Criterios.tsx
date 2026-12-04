import { CRITERIOS_RUBRICA } from '@shared/tipos';

const texto = CRITERIOS_RUBRICA.join(', ').toLowerCase().replace(/, ([^,]+)$/, ' y $1');

/** Lo que el juez debe considerar (texto corrido, no botones) */
export function Criterios() {
  return <p className="criterios-texto">Considera: {texto}.</p>;
}
