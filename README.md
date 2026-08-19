# LabMolecular — sitio web

Rediseño de [labmolecular.com.ar](https://labmolecular.com.ar) en Next.js (App Router)
+ TypeScript. Por ahora está hecha la **home**.

## Correr el proyecto

Hace falta **Node.js 18.18 o superior** (no estaba instalado en la máquina donde se
armó esto). Se instala desde [nodejs.org](https://nodejs.org) o con:

```powershell
winget install OpenJS.NodeJS.LTS
```

Después, en la carpeta del proyecto:

```powershell
npm install
npm run dev
```

Y abrir http://localhost:3000.

Para publicar: `npm run build` y desplegar en Vercel, Netlify o Cloudflare Pages.
No hay base de datos ni backend, así que el hosting es gratis en cualquiera de los tres.

## Cómo está armado

```
app/
  layout.tsx      metadata, SEO, datos estructurados y carga de fuentes
  page.tsx        composición de la home
  globals.css     sistema de diseño completo (tokens + estilos por sección)
  fonts/          Newsreader, IBM Plex Sans e IBM Plex Mono autoalojadas
components/
  Brand.tsx       isotipo + logotipo
  Header.tsx      navegación fija, con menú móvil
  Helix.tsx       doble hélice animada del hero
  Reveal.tsx      aparición al hacer scroll
  sections/       una sección de la home por archivo
lib/
  site.ts         TODO el contenido: textos, horarios, divisiones, contacto
public/
  brand/          logo original de la marca
  acreditaciones/ sellos de calidad
  equipo/         fotos de dirección
```

### Editar contenido

Casi todo lo editable vive en [`lib/site.ts`](lib/site.ts): dirección, teléfono,
horarios, divisiones y sus prestaciones, credenciales del equipo, testimonios.
Cambiar un horario o sumar una prestación no requiere tocar ningún componente.

### Sistema de diseño

Los tokens están arriba de [`app/globals.css`](app/globals.css):

| Token      | Valor     | Uso                                          |
| ---------- | --------- | -------------------------------------------- |
| `--navy`   | `#003e66` | Color exacto del isotipo. Títulos y primario. |
| `--teal`   | `#4299a5` | Acento del sitio actual. Etiquetas y detalles. |
| `--paper`  | `#fcfcfb` | Fondo, blanco apenas cálido.                  |
| `--ink`    | `#16191b` | Texto principal.                              |

Tipografía: **Newsreader** para titulares (voz de publicación científica),
**IBM Plex Sans** para el cuerpo y **IBM Plex Mono** para etiquetas, códigos de
división y horarios.

Las fuentes son subsets `latin` en woff2 y van autoalojadas en `app/fonts/`, así el
build no depende de Google Fonts y no hay salto de tipografía al cargar.

## Pendiente

- Páginas internas: cada división, Pacientes, Contacto, Derivaciones.
- Formulario de contacto y de solicitud de turno (hoy son enlaces a teléfono y WhatsApp).
- Fotos reales del laboratorio: hoy el hero es una composición tipográfica porque no
  había material fotográfico propio.
- Los códigos de división (`GEN`, `ONC`, `BQC`, `MIC`, `HID`) son una propuesta;
  solo `HID` es el que ya usa el laboratorio. Se cambian en `lib/site.ts`.
- Redirecciones desde las URLs de WordPress a las nuevas, para no perder posicionamiento.
