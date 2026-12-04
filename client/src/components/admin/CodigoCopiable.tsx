import { Copy, KeyRound } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { formatoCodigo } from '@/utils/formato';

/** Código de acceso con botón para copiarlo */
export function CodigoCopiable({ codigo }: { codigo: string }) {
  const avisar = useToast();
  const copiar = () => navigator.clipboard?.writeText(codigo).then(() => avisar(`Código ${codigo} copiado`, 'exito')).catch(() => avisar('No se pudo copiar', 'error'));
  return (
    <button className="codigo-chip" onClick={copiar} title="Copiar código">
      {/* <KeyRound size={14} /> {codigo} <Copy size={13} /> */}
      <KeyRound size={14} /> {formatoCodigo(codigo)} <Copy size={13} />
    </button>
  );
}
