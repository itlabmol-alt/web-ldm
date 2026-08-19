import Brand from '../Brand'
import { contacto, divisiones, enlacesExternos, site } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <Brand />
            <p className="footer__desc">{site.descripcion}</p>
          </div>

          <div className="footer__col">
            <h4>Divisiones</h4>
            <ul>
              {divisiones.map((d) => (
                <li key={d.id}>
                  <a href="#divisiones">{d.nombre}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Contacto</h4>
            <ul>
              <li>
                <span>
                  {contacto.direccion}, {contacto.localidad}
                </span>
              </li>
              <li>
                <a href={contacto.telefonoHref}>{contacto.telefono}</a>
              </li>
              <li>
                <a href={contacto.emailHref}>{contacto.email}</a>
              </li>
              <li>
                <a
                  href={enlacesExternos.portalPacientes}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Portal de pacientes
                </a>
              </li>
              <li>
                <a
                  href={enlacesExternos.oncologia}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Oncología de precisión
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {site.fundacion}–{new Date().getFullYear()} {site.nombreCompleto}. Todos
            los derechos reservados.
          </p>
          <p>La Plata, Buenos Aires, Argentina</p>
        </div>
      </div>
    </footer>
  )
}
