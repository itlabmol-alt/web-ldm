import Reveal from '../Reveal'
import { divisiones } from '@/lib/site'

export default function Divisiones() {
  return (
    <section className="section" id="divisiones">
      <div className="shell">
        <div className="section__head">
          <div>
            <p className="eyebrow">Estructura y servicios</p>
            <h2 className="h-section">
              Cinco divisiones, un solo estándar de calidad.
            </h2>
          </div>
          <p className="lede">
            Cada área trabaja con metodología propia y control de calidad externo,
            pero comparte trazabilidad, sistema de gestión e informes.
          </p>
        </div>

        <ul className="divisiones">
          {divisiones.map((d, i) => (
            <Reveal as="li" key={d.id} className="division" delay={i * 70}>
              <p className="division__tag">{d.codigo}</p>

              <div>
                <h3 className="division__nombre">{d.nombre}</h3>
                <p className="division__bajada">{d.bajada}</p>
              </div>

              <ul className="division__prestaciones">
                {d.prestaciones.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
