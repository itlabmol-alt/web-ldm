import Image from 'next/image'
import Reveal from '../Reveal'
import { equipo, normas, site } from '@/lib/site'

export default function Nosotros() {
  return (
    <section className="section section--navy" id="nosotros">
      <div className="shell nosotros__grid">
        <div className="nosotros__texto">
          <p className="eyebrow">Quiénes somos</p>
          <h2 className="h-section">
            Fundado en {site.fundacion} por investigadores de la UNLP.
          </h2>

          <div style={{ marginTop: '1.75rem' }}>
            <p>
              El Laboratorio de Diagnóstico Molecular nació de un grupo de
              profesionales de la Universidad Nacional de La Plata dedicados a la
              investigación en genética molecular.
            </p>
            <p>
              Se creó con el objetivo de brindar un servicio de diagnóstico que
              pusiera a disposición de la comunidad médica tecnología que, hasta ese
              momento, estaba reservada al ámbito de la investigación científica.
            </p>
            <p>
              Trabajamos con un sistema integrado de gestión basado en normas
              internacionales, con mejora continua, capacitación permanente, gestión
              ambiental responsable y seguridad de la información como pilares.
            </p>
          </div>

          <ul className="normas" aria-label="Normas del sistema de gestión">
            {normas.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>

        <div className="equipo">
          {equipo.map((p, i) => (
            <Reveal as="article" key={p.nombre} className="persona" delay={i * 110}>
              <Image
                src={p.foto}
                alt={p.nombre}
                width={62}
                height={62}
                className="persona__foto"
              />
              <div>
                <p className="persona__nombre">{p.nombre}</p>
                <p className="persona__rol">{p.rol}</p>
                <ul className="persona__credenciales">
                  {p.credenciales.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
