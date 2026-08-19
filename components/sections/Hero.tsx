import Image from 'next/image'
import { acreditaciones, destacados, heroBanner, site } from '@/lib/site'

const anios = new Date().getFullYear() - site.fundacion

export default function Hero() {
  return (
    <>
      <section className="hero-banner" id="inicio">
        <div className="hero-banner__media">
          <Image
            src={heroBanner.imagen}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-banner__img"
          />
          <div className="hero-banner__scrim" aria-hidden="true" />
        </div>
        <div className="hero-banner__content shell">
          <h1 className="hero-banner__title">{heroBanner.titulo}</h1>
          <a className="btn btn--outline-light btn--pill" href="#divisiones">
            {heroBanner.cta}
          </a>
        </div>
      </section>

      <section className="hero">
        <div className="shell hero__inner">
          <p className="hero__tagline">
            Más de <b>{anios} años</b> acercando la innovación científica al diagnóstico y
            cuidado de la salud.
          </p>

          <ul className="hero__sellos" aria-label="Estándares de calidad">
            {acreditaciones.map((a) => (
              <li key={a.src}>
                <Image src={a.src} alt={a.alt} width={110} height={48} />
              </li>
            ))}
          </ul>

          <ul className="destacados">
            {destacados.map((d, i) => (
              <li
                className={`destacado ${i === 0 ? 'destacado--principal' : ''}`}
                key={d.titulo}
              >
                {d.imagen && (
                  <Image
                    src={d.imagen}
                    alt=""
                    fill
                    sizes={
                      i === 0
                        ? '(min-width: 1240px) 660px, 90vw'
                        : '(min-width: 1240px) 440px, 90vw'
                    }
                    className="destacado__img"
                  />
                )}
                <div className="destacado__scrim" aria-hidden="true" />
                <div className="destacado__content">
                  <h3 className="destacado__titulo">{d.titulo.toUpperCase()}</h3>
                  <p className="destacado__bajada">{d.bajada}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
