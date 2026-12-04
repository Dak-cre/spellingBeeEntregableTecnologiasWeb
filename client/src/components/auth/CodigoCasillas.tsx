import { Fragment } from 'react';
import type { useCodigoCasillas } from '../../hooks/useCodigoCasillas';

type Codigo = ReturnType<typeof useCodigoCasillas>;

/** 8 casillas: x x x x - x x x x (el código completo va en un input oculto) */
export function CodigoCasillas({ codigo, error }: { codigo: Codigo; error?: string }) {
  return (
    <div className="codigo">
      <input type="hidden" name="codigo" value={codigo.codigo} />
      <div className={`codigo-casillas ${error ? 'con-error' : ''}`} onPaste={codigo.pegar}>
        {codigo.letras.map((letra, i) => (
          <Fragment key={i}>
            {i === 4 && <span className="codigo-guion">-</span>}
            <input value={letra} maxLength={2} placeholder="x" aria-label={`Carácter ${i + 1}`} autoFocus={i === 0}
              ref={(el) => { codigo.refs.current[i] = el; }} onChange={(e) => codigo.escribir(i, e.target.value)} onKeyDown={codigo.teclaAbajo(i)} />
          </Fragment>
        ))}
      </div>
      {error && <span className="campo-mensaje">{error}</span>}
    </div>
  );
}
