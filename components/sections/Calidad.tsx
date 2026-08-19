import Image from 'next/image'
import { acreditaciones, testimonios } from '@/lib/site'

export default function Calidad() {
  return (
    <section className="section" id="calidad">
      <div className="shell">
        <div className="section__head">
          <div>
            <p className="eyebrow">Calidad</p>
            <h2 className="h-section">Evaluados por terceros, todos los años.</h2>
          </div>
          <p className="lede">
            Participamos en programas de evaluación externa de calidad nacionales e
            internacionales. Los controles no los hacemos solo nosotros.
          </p>
        </div>

        <ul className="sellos">
          {acreditaciones.map((a) => (
            <li className="sello" key={a.src}>
              <Image src={a.src} alt={a.alt} width={140} height={62} />
            </li>
          ))}
        </ul>
      </div>

      <div className="shell" style={{ marginTop: 'clamp(4rem, 8vw, 6.5rem)' }}>
        <p className="eyebrow">Lo que dicen nuestros pacientes</p>
        <ul className="testimonios">
          {testimonios.map((t) => (
            <li key={t.autor}>
              <figure className="testimonio">
                <blockquote>«{t.cita}»</blockquote>
                <figcaption>
                  <b>{t.autor}</b>
                  {t.ocupacion}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
