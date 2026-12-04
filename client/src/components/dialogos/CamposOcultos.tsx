/** Inputs ocultos para mandar datos fijos en el formulario (intent, id…) */
export function CamposOcultos({ valores }: { valores: Record<string, string | undefined> }) {
  return (
    <>
      {Object.entries(valores).map(([k, v]) => v !== undefined && <input key={k} type="hidden" name={k} value={v} />)}
    </>
  );
}
