import { contacto, enlacesExternos, horarios } from '@/lib/site'

const acciones = [
  {
    titulo: 'Portal de pacientes',
    desc: 'Consultá y descargá tus resultados en línea.',
    href: enlacesExternos.portalPacientes,
    externo: true,
  },
  {
    titulo: 'Preparación de la muestra',
    desc: 'Ayuno, recolección y todo lo que hay que saber antes de venir.',
    href: '#contacto',
    externo: false,
  },
  {
    titulo: 'Obras sociales y prepagas',
    desc: 'Consultá tu cobertura antes de sacar turno.',
    href: '#contacto',
    externo: false,
  },
  {
    titulo: 'Consultas por WhatsApp',
    desc: 'Respondemos dudas en el horario de atención.',
    href: contacto.whatsappHref,
    externo: true,
  },
]

export default function Pacientes() {
  return (
    <section className="section section--tint" id="pacientes">
      <div className="shell">
        <div className="section__head">
          <div>
            <p className="eyebrow">Pacientes</p>
            <h2 className="h-section">Todo lo que necesitás antes de venir.</h2>
          </div>
          <p className="lede">
            Estamos en {contacto.direccion}, {contacto.localidad}. No hace falta
            turno para análisis de rutina; para estudios especializados
            escribinos o llamanos.
          </p>
        </div>

        <div className="pacientes__grid">
          <div>
            <ul className="horarios">
              {horarios.map((h) => (
                <li className="horario" key={h.titulo}>
                  <p className="horario__titulo">{h.titulo}</p>
                  <ul className="horario__franjas">
                    {h.franjas.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div className="acciones">
            {acciones.map((a) => (
              <a
                className="accion"
                key={a.titulo}
                href={a.href}
                {...(a.externo
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <span>
                  <span className="accion__titulo">{a.titulo}</span>
                  <span className="accion__desc" style={{ display: 'block' }}>
                    {a.desc}
                  </span>
                </span>
                <svg
                  className="accion__flecha"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
