import { useRef } from 'react';
import { Form, useSubmit } from 'react-router-dom';
import { Search } from 'lucide-react';

/** Búsqueda en la URL (?q=): el loader filtra y la tabla se actualiza al escribir */
export function Buscador({ valor, placeholder = 'Buscar…' }: { valor: string; placeholder?: string }) {
  const enviar = useSubmit();
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  return (
    <Form method="get" role="search" className="buscador">
      <Search size={16} />
      <input name="q" type="search" defaultValue={valor} placeholder={placeholder} aria-label="Buscar"
        onChange={(e) => { const f = e.currentTarget.form; clearTimeout(espera.current); espera.current = setTimeout(() => enviar(f, { replace: true }), 300); }} />
    </Form>
  );
}
