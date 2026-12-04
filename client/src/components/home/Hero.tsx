import { Abeja } from '../ui/Abeja';
import { Boton } from '../ui/Boton';
import { useIrASeccion } from '../../hooks/useIrASeccion';

/** Portada: "Ver concursos" baja a Próximos concursos (desde ahí se entra al registro) */
export function Hero() {
  const irA = useIrASeccion();
  return (
    <section className="hero">
      <div>
        <h1>¡Las palabras tienen el poder!</h1>
        <h2 className="texto-oro">Demuestra tu talento.</h2>
        <p className="tenue">Participa en el concurso de deletreo en inglés, enfrenta tres rondas de dificultad creciente y conquista el podio.</p>
        <div className="fila">
          <Boton tamano="lg" onClick={() => irA('proximos-concursos')}>Ver concursos</Boton>
        </div>
      </div>
      <Abeja tamano={360} className="hero-abeja flotar" />
    </section>
  );
}
