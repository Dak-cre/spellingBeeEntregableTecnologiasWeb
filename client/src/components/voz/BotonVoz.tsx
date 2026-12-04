import { Volume2 } from 'lucide-react';

/** Botón pequeño para escuchar otra vez el nombre o la palabra */
export function BotonVoz({ texto, alClic }: { texto: string; alClic: () => void }) {
  return (
    <button type="button" className="boton-voz" onClick={alClic} title={texto}>
      <Volume2 size={16} /> {texto}
    </button>
  );
}
