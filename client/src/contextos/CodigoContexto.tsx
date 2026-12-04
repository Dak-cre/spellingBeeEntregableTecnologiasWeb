import { createContext, useState, type ReactNode } from 'react';
import { KeyRound } from 'lucide-react';
import { Dialogo } from '../components/ui/Dialogo';
import { CodigoCopiable } from '../components/admin/CodigoCopiable';
import { Boton } from '../components/ui/Boton';

/** Muestra el código de un juez recién creado o regenerado (se guarda cifrado: sólo se ve esta vez) */
export const CodigoCtx = createContext<(codigo: string, titulo: string) => void>(() => {});

export function ProveedorCodigo({ children }: { children: ReactNode }) {
  const [dato, setDato] = useState<{ codigo: string; titulo: string } | null>(null);
  const cerrar = () => setDato(null);
  return (
    <CodigoCtx.Provider value={(codigo, titulo) => setDato({ codigo, titulo })}>
      {children}
      {dato && (
        <Dialogo titulo={dato.titulo} icono={<KeyRound size={26} />} alCerrar={cerrar}
          descripcion="Anótalo o cópialo y entrégalo al juez. Por seguridad se guarda cifrado y no se volverá a mostrar.">
          <div className="codigo-grande"><CodigoCopiable codigo={dato.codigo} /></div>
          <div className="dialogo-acciones"><Boton onClick={cerrar}>Listo, ya lo anoté</Boton></div>
        </Dialogo>
      )}
    </CodigoCtx.Provider>
  );
}
