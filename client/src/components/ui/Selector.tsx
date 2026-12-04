interface Opcion { valor: string; texto: string }

/** Selector de pestañas controlado (sin formulario) */
export function Selector({ opciones, valor, alCambiar }: { opciones: Opcion[]; valor: string; alCambiar: (v: string) => void }) {
  return (
    <div className="segmentado" role="tablist">
      {opciones.map((o) => (
        <button key={o.valor} type="button" role="tab" aria-selected={o.valor === valor} className={o.valor === valor ? 'activo' : ''} onClick={() => alCambiar(o.valor)}>
          {o.texto}
        </button>
      ))}
    </div>
  );
}
