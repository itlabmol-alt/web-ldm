import { contacto } from '@/lib/site'

const MAPA_SRC =
  'https://www.google.com/maps?q=Avenida%2066%20427%2C%20La%20Plata%2C%20Buenos%20Aires&output=embed'

export default function Contacto() {
  return (
    <section className="section section--navy" id="contacto">
      <div className="shell contacto__grid">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2 className="h-section">Estamos en el centro de La Plata.</h2>

          <ul className="datos">
            <li className="dato">
              <span className="dato__label">Dirección</span>
              <a
                className="dato__valor"
                href={contacto.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contacto.direccion} — {contacto.codigoPostal}, {contacto.localidad}
              </a>
            </li>
            <li className="dato">
              <span className="dato__label">Teléfono</span>
              <a className="dato__valor" href={contacto.telefonoHref}>
                {contacto.telefono}
              </a>
            </li>
            <li className="dato">
              <span className="dato__label">Email</span>
              <a className="dato__valor" href={contacto.emailHref}>
                {contacto.email}
              </a>
            </li>
            <li className="dato">
              <span className="dato__label">Atención al público</span>
              <span className="dato__valor">
                Lunes a viernes 7:30–18:00 · Sábados 7:30–12:30
              </span>
            </li>
          </ul>

          <div className="contacto__cta">
            <a
              className="btn btn--light"
              href={contacto.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir por WhatsApp
            </a>
            <a className="btn btn--outline-light" href={contacto.telefonoHref}>
              Llamar al laboratorio
            </a>
          </div>
        </div>

        <div className="mapa">
          <iframe
            src={MAPA_SRC}
            title={`Mapa: ${contacto.direccion}, ${contacto.localidad}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
