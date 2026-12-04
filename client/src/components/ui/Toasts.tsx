import { useCallback, useState, type ReactNode } from 'react';
import { ToastCtx, type TipoAviso } from '../../hooks/useToast';

interface Aviso { id: number; texto: string; tipo: TipoAviso }

export function ProveedorToasts({ children }: { children: ReactNode }) {
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const avisar = useCallback((texto: string, tipo: TipoAviso = 'info') => {
    const id = Date.now() + Math.random();
    setAvisos((a) => [...a, { id, texto, tipo }]);
    setTimeout(() => setAvisos((a) => a.filter((x) => x.id !== id)), 3500);
  }, []);

  return (
    <ToastCtx.Provider value={avisar}>
      {children}
      <div className="toasts">
        {avisos.map((a) => <div key={a.id} className={`toast toast-${a.tipo}`}>{a.texto}</div>)}
      </div>
    </ToastCtx.Provider>
  );
}
