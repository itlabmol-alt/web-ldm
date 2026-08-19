/**
 * Contenido del sitio.
 *
 * Todo el texto vive acá: para cambiar una dirección, un horario o la descripción
 * de una división no hace falta tocar ningún componente.
 */

export const site = {
  nombre: 'LabMolecular',
  nombreCompleto: 'Laboratorio de Diagnóstico Molecular',
  fundacion: 1994,
  descripcion:
    'Servicios de análisis clínicos y diagnóstico molecular a la comunidad médica e instituciones de salud. Biología molecular, genómica médica, microbiología, identificación humana y oncología de precisión.',
  url: 'https://labmolecular.com.ar',
} as const

export const contacto = {
  direccion: 'Avenida 66 N° 427',
  localidad: 'La Plata, Buenos Aires',
  codigoPostal: 'CP 1900',
  pais: 'Argentina',
  telefono: '(0221) 422-2122',
  telefonoHref: 'tel:+542214222122',
  whatsappHref: 'https://wa.me/5492213167567',
  email: 'contacto@labmolecular.com.ar',
  emailHref: 'mailto:contacto@labmolecular.com.ar',
  mapsHref: 'https://maps.google.com/?q=Avenida+66+427,+La+Plata,+Buenos+Aires',
} as const

export const enlacesExternos = {
  portalPacientes: 'https://labmolecular.app',
  oncologia: 'https://oncotest.com.ar',
  facebook: 'https://www.facebook.com/labmolecular',
  twitter: 'https://twitter.com/labmolecular',
} as const

/** Barra de horarios en el header superior. */
export const horariosBarra = [
  {
    titulo: 'Horarios de Apertura',
    franjas: ['Lu – Vi: 7:30 a 18hs.', 'Sáb: 7:30 a 12:30hs.'],
  },
  {
    titulo: 'Horarios de Extracción',
    franjas: ['Lu – Vi: 07:30 a 15:30hs.', 'Sáb: 07:30 a 10:00hs.'],
  },
  {
    titulo: 'Consultas Telefónicas y Retiros',
    franjas: ['(0221) 422-2122', 'Lu-Vi: 10:30 a 18hs | Sáb: 10:30 a 12:30hs'],
  },
] as const

/**
 * Menú principal de la navbar flotante.
 *
 * Cuatro secciones, cada una va a ser una ruta propia (no un ancla dentro
 * de esta misma home), así que por ahora quedan sin destino hasta que se
 * construyan.
 */
export const navPrincipal = [
  { label: 'Medicina de Precisión', href: '#' },
  { label: 'Industria', href: '#' },
  { label: 'Laboratorio', href: '#' },
  { label: 'Paternidad', href: '#' },
] as const

/**
 * Banner principal (hero) de portada.
 *
 * `imagen` es un placeholder de las fotos ya existentes en el sitio —
 * reemplazar por una foto propia de equipamiento de biología molecular
 * (termociclador, secuenciador, etc.) apenas esté disponible.
 */
export const heroBanner = {
  titulo: 'A la vanguardia tecnológica de todo el continente',
  cta: 'Conocé nuestra tecnología',
  imagen: '/destacados/biopsia-liquida.jpg',
} as const

/** Prestaciones destacadas en el hero, con imagen ilustrativa. */
export const destacados = [
  {
    titulo: 'Biopsia líquida',
    bajada:
      'Identifique mutaciones relevantes para el diagnóstico, seguimiento y tratamiento personalizado del cáncer mediante una simple muestra de sangre.',
    imagen: '/destacados/biopsia-liquida.jpg',
  },
  {
    titulo: 'Cáncer hereditario',
    bajada:
      'Con una muestra de sangre o saliva, evalúe el riesgo hereditario de más de 29 tipos de cáncer mediante tecnología genómica avanzada.',
    imagen: '/destacados/cancer-hereditario.jpg',
  },
  {
    titulo: 'Paternity',
    bajada:
      'Confirmá o descartá vínculos biológicos con resultados confiables, en el laboratorio o desde la privacidad de tu hogar.',
    imagen: '/destacados/paternity.jpg',
  },
] as const

export const horarios = [
  {
    titulo: 'Atención al público',
    franjas: ['Lunes a viernes · 7:30 a 18:00', 'Sábados · 7:30 a 12:30'],
  },
  {
    titulo: 'Extracciones',
    franjas: ['Lunes a viernes · 7:30 a 15:30', 'Sábados · 7:30 a 10:00'],
  },
  {
    titulo: 'Consultas y retiro de resultados',
    franjas: ['Lunes a viernes · 10:30 a 18:00', 'Sábados · 10:30 a 12:30'],
  },
] as const

export type Division = {
  id: string
  /** Código corto de la división, en la jerga interna del laboratorio. */
  codigo: string
  nombre: string
  bajada: string
  prestaciones: readonly string[]
}

export const divisiones: readonly Division[] = [
  {
    id: 'genomica',
    codigo: 'GEN',
    nombre: 'Genómica',
    bajada: 'Análisis genómicos de diferentes niveles.',
    prestaciones: [
      'Estudio prenatal no invasivo (NIPT)',
      'Nutrigenómica',
      'Farmacogenómica',
      'Genómica médica',
    ],
  },
  {
    id: 'oncologia',
    codigo: 'ONC',
    nombre: 'Oncología de precisión',
    bajada:
      'Estudios genómicos y clínicos para la evaluación de tumores y su tratamiento.',
    prestaciones: [
      'Estudios genómicos para cáncer hereditario',
      'Biopsia líquida en medicina de precisión',
      'Marcadores tumorales',
    ],
  },
  {
    id: 'bioquimica',
    codigo: 'BQC',
    nombre: 'Bioquímica clínica',
    bajada: 'Análisis clínicos con resultados trazables y control de calidad externo.',
    prestaciones: [
      'Hematología',
      'Hemostasia',
      'Química clínica',
      'Endocrinología',
      'Serología',
    ],
  },
  {
    id: 'microbiologia',
    codigo: 'MIC',
    nombre: 'Microbiología',
    bajada:
      'Estudio de microorganismos en muestras de origen humano, animal y ambiental.',
    prestaciones: [
      'Cultivo e identificación de gérmenes comunes',
      'Micosis superficiales y profundas',
      'Identificación de parásitos',
      'Análisis bacteriológicos y fisicoquímicos de aguas',
      'Detección y tipificación de virus por PCR y qPCR',
      'Chlamydias, Mycoplasmas y Ureaplasmas por qPCR',
    ],
  },
  {
    id: 'hid',
    codigo: 'HID',
    nombre: 'Identificación humana',
    bajada: 'Estudios de ADN para identificación humana y vínculos biológicos.',
    prestaciones: [
      'Estudios de ADN para paternidad',
      'Hermandad y media hermandad',
      'Vínculos complejos',
    ],
  },
]

export const equipo = [
  {
    nombre: 'Dr. Carlos Golijow',
    rol: 'Director',
    foto: '/equipo/carlos-golijow.jpeg',
    credenciales: [
      'Licenciado en Biología, Facultad de Ciencias Naturales, UNLP (1989)',
      'Doctor en Ciencias Naturales, Facultad de Ciencias Naturales, UNLP (1996)',
      'Microbiólogo Clínico e Industrial, Facultad de Ciencias Veterinarias, UNLP (2004)',
    ],
  },
  {
    nombre: 'Dra. Silvana Amichetti',
    rol: 'Codirectora',
    foto: '/equipo/silvana-amichetti.jpeg',
    credenciales: [
      'Bioquímica, Facultad de Farmacia y Bioquímica, UBA',
      'Líder de la División Bioquímica Clínica',
      'Coordinadora del grupo de preparación de Plasma Rico en Plaquetas (PRP)',
    ],
  },
] as const

export const normas = ['ISO 9001', 'ISO 15189', 'ISO 14001', 'ISO 27001'] as const

export const acreditaciones = [
  { src: '/acreditaciones/iso-9001.png', alt: 'Certificación de calidad ISO 9001' },
  { src: '/acreditaciones/acreditado.png', alt: 'Laboratorio acreditado — garantía de calidad' },
  { src: '/acreditaciones/cap.png', alt: 'Control de calidad College of American Pathologists' },
  { src: '/acreditaciones/lgc.png', alt: 'LGC Standards' },
  { src: '/acreditaciones/peec.png', alt: 'Programa de Evaluación Externa de Calidad (PEEC)' },
  { src: '/acreditaciones/bacteriologia.png', alt: 'Programa de control de calidad en bacteriología' },
  { src: '/acreditaciones/fba.png', alt: 'Fundación Bioquímica Argentina' },
  { src: '/acreditaciones/sagf.png', alt: 'Sociedad Argentina de Genética Forense' },
] as const

export const testimonios = [
  {
    cita: 'Estoy totalmente conforme. La atención es muy cálida y el lugar es muy agradable y limpio.',
    autor: 'Valentina Rojas',
    ocupacion: 'Publicitaria',
  },
  {
    cita: 'Encuentro todo el servicio de muy buena calidad. No los cambio por nada. El trato que nos da a la familia es excelente.',
    autor: 'Pilar Rodríguez',
    ocupacion: 'Docente',
  },
  {
    cita: 'Son excelentes, desde el trato hasta la atención y el despeje de dudas. Eficientes, educados, confiables. Un 10.',
    autor: 'Bruno Castillo',
    ocupacion: 'Abogado',
  },
] as const
