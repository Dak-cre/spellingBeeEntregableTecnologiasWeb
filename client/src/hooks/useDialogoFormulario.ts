// Formulario dentro de un diálogo: confirma antes de guardar (opcional), muestra errores por campo
// y, si el servidor sólo advierte (p. ej. límite superado), pregunta y reenvía con forzar=true.
import { useState, type FormEvent } from 'react';
import { useAccion } from './useAccion';

type Fase = { datos: FormData; fase: 'confirmar' | 'aviso' | 'enviando'; aviso?: string };

export function useDialogoFormulario(accion?: string, confirmarAntes = false) {
  const [abierto, setAbierto] = useState(false);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [paso, setPaso] = useState<Fase | null>(null);
  const a = useAccion({
    accion,
    alExito: () => { setAbierto(false); setPaso(null); },
    alFallo: (r) => (r.requiereConfirmacion ? setPaso((p) => p && { ...p, fase: 'aviso', aviso: r.mensaje }) : (setPaso(null), setErrores(r.errores ?? { general: r.mensaje }))),
  });
  const enviar = (datos: FormData) => { setPaso({ datos, fase: 'enviando' }); a.fetcher.submit(datos, { method: 'post', action: accion }); };
  const alEnviar = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const datos = new FormData(ev.currentTarget);
    if (confirmarAntes) setPaso({ datos, fase: 'confirmar' }); else enviar(datos);
  };
  const confirmar = () => { if (!paso) return; if (paso.fase === 'aviso') paso.datos.set('forzar', 'true'); enviar(paso.datos); };
  return {
    abierto, errores, enviando: a.enviando, paso, alEnviar, confirmar, cancelar: () => setPaso(null),
    abrir: () => { setErrores({}); setPaso(null); setAbierto(true); }, cerrar: () => setAbierto(false),
  };
}
