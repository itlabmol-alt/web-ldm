import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { contacto, site } from '@/lib/site'
import './globals.css'

/**
 * Fuentes autoalojadas (subset latin, woff2 variable).
 *
 * Van locales y no vía next/font/google para que el build no dependa de la red
 * y para no cargar un archivo por peso.
 *
 * - Newsreader → titulares. Serif de texto: le da voz de publicación científica.
 * - IBM Plex Sans → cuerpo. Diseñada para una empresa de tecnología y ciencia.
 * - IBM Plex Mono → etiquetas, códigos de división y horarios.
 */
const serif = localFont({
  src: './fonts/newsreader-latin.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-serif',
})

const sans = localFont({
  src: './fonts/ibm-plex-sans-latin.woff2',
  weight: '100 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-sans-brand',
})

const mono = localFont({
  src: './fonts/ibm-plex-mono-latin.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  variable: '--font-mono-brand',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'LabMolecular — Laboratorio de Diagnóstico Molecular en La Plata',
    template: '%s | LabMolecular',
  },
  description: site.descripcion,
  keywords: [
    'laboratorio La Plata',
    'diagnóstico molecular',
    'análisis clínicos',
    'estudios genómicos',
    'NIPT',
    'paternidad ADN',
    'oncología de precisión',
    'microbiología',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: site.url,
    siteName: site.nombre,
    title: 'LabMolecular — Laboratorio de Diagnóstico Molecular',
    description: site.descripcion,
  },
  icons: {
    icon: '/brand/favicon-32.png',
    apple: '/brand/icono-180.png',
  },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = {
  themeColor: '#003e66',
}

/** Datos estructurados: ayudan a que Google muestre dirección, teléfono y horarios. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: site.nombre,
  alternateName: site.nombreCompleto,
  description: site.descripcion,
  url: site.url,
  telephone: contacto.telefono,
  email: contacto.email,
  foundingDate: String(site.fundacion),
  address: {
    '@type': 'PostalAddress',
    streetAddress: contacto.direccion,
    addressLocality: 'La Plata',
    addressRegion: 'Buenos Aires',
    postalCode: '1900',
    addressCountry: 'AR',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:30',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '07:30',
      closes: '12:30',
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es-AR"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <a className="sr-only" href="#contenido">
          Saltar al contenido
        </a>
        <div className="page-bg" aria-hidden="true" />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  )
}
