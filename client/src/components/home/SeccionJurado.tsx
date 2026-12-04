import { Scale } from 'lucide-react';

const iniciales = (n: string) => n.replace(/^(Mtra?|Prof|Dra?)\.\s*/, '').split(' ').slice(0, 2).map((x) => x[0]).join('');

/** Jurado del concurso en curso, visible para cualquiera en la página principal */
export function SeccionJurado({ jueces }: { jueces: { nombre: string; semblanza: string }[] }) {
  if (!jueces.length) return null;
  return (
    <section className="seccion" id="jurado">
      <h3 className="seccion-titulo">Nuestro jurado</h3>
      <div className="rejilla-auto">
        {jueces.map((j) => (
          <article key={j.nombre} className="tarjeta tarjeta-jurado">
            <span className="avatar grande">{iniciales(j.nombre)}</span>
            <div>
              <h4>{j.nombre}</h4>
              <span className="insignia insignia-morado"><Scale size={12} /> Juez</span>
              <p className="tenue">{j.semblanza || 'Semblanza próximamente.'}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
