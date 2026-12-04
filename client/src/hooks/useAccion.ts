// Envía un formulario a la action de la ruta (useFetcher) y avisa el resultado
import { useContext, useEffect, useRef } from 'react';
import { useFetcher } from 'react-router-dom';
import type { Respuesta } from '@shared/tipos';
import { useToast } from './useToast';
import { CodigoCtx } from '../contextos/CodigoContexto';
import { ConcursoElegidoCtx } from '../contextos/ConcursoElegidoContexto';

interface Opciones { alExito?: (r: Extract<Respuesta, { ok: true }>) => void; alFallo?: (r: Extract<Respuesta, { ok: false }>) => void; accion?: string }

export function useAccion({ alExito, alFallo, accion }: Opciones = {}) {
  const fetcher = useFetcher<Respuesta>();
  const avisar = useToast();
  const mostrarCodigo = useContext(CodigoCtx);
  const concursoId = useContext(ConcursoElegidoCtx); // concurso de la pantalla (si lo hay)
  const visto = useRef<Respuesta | undefined>(undefined);

  useEffect(() => {
    const d = fetcher.data;
    if (fetcher.state !== 'idle' || !d || d === visto.current) return;
    visto.current = d;
    if (d.ok) { avisar(d.mensaje, 'exito'); if (d.codigo) mostrarCodigo(d.codigo, d.mensaje); alExito?.(d); return; }
    if (!d.errores && !d.requiereConfirmacion) avisar(d.mensaje, 'error');
    alFallo?.(d);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher.state, fetcher.data]);

  const enviar = (valores: Record<string, string>) => fetcher.submit(concursoId ? { concursoId, ...valores } : valores, { method: 'post', action: accion });
  return { fetcher, enviar, enviando: fetcher.state !== 'idle' };
}
