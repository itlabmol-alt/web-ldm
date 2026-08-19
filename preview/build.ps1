# Genera preview/index.html: toma template.html e incrusta fuentes e imágenes
# como data URI, porque la vista previa publicada no puede pedir recursos externos.

$raiz = Split-Path -Parent $PSScriptRoot
$html = Get-Content "$PSScriptRoot\template.html" -Raw -Encoding UTF8

function Get-DataUri($ruta, $mime) {
  $bytes = [System.IO.File]::ReadAllBytes($ruta)
  return "data:$mime;base64," + [System.Convert]::ToBase64String($bytes)
}

function Get-Base64($ruta) {
  return [System.Convert]::ToBase64String([System.IO.File]::ReadAllBytes($ruta))
}

$html = $html.Replace('__NEWSREADER__', (Get-Base64 "$raiz\app\fonts\newsreader-latin.woff2"))
$html = $html.Replace('__PLEXSANS__',   (Get-Base64 "$raiz\app\fonts\ibm-plex-sans-latin.woff2"))
$html = $html.Replace('__PLEXMONO__',   (Get-Base64 "$raiz\app\fonts\ibm-plex-mono-latin.woff2"))

$html = $html.Replace('__LOGO__',    (Get-DataUri "$raiz\public\brand\logo-ldm-original.png" 'image/png'))
$html = $html.Replace('__CARLOS__',  (Get-DataUri "$raiz\public\equipo\carlos-golijow.jpeg" 'image/jpeg'))
$html = $html.Replace('__SILVANA__', (Get-DataUri "$raiz\public\equipo\silvana-amichetti.jpeg" 'image/jpeg'))

# Los ocho sellos de calidad, en el mismo orden que lib/site.ts
$sellos = @(
  @{ archivo = 'iso-9001.png';      alt = 'Certificación de calidad ISO 9001' },
  @{ archivo = 'acreditado.png';    alt = 'Laboratorio acreditado — garantía de calidad' },
  @{ archivo = 'cap.png';           alt = 'Control de calidad College of American Pathologists' },
  @{ archivo = 'lgc.png';           alt = 'LGC Standards' },
  @{ archivo = 'peec.png';          alt = 'Programa de Evaluación Externa de Calidad (PEEC)' },
  @{ archivo = 'bacteriologia.png'; alt = 'Programa de control de calidad en bacteriología' },
  @{ archivo = 'fba.png';           alt = 'Fundación Bioquímica Argentina' },
  @{ archivo = 'sagf.png';          alt = 'Sociedad Argentina de Genética Forense' }
)

$marcado = ($sellos | ForEach-Object {
  $uri = Get-DataUri "$raiz\public\acreditaciones\$($_.archivo)" 'image/png'
  "<li class=""sello""><img src=""$uri"" alt=""$($_.alt)"" width=""140"" height=""62""></li>"
}) -join "`n        "

$html = $html.Replace('__SELLOS__', "`n        $marcado`n      ")

$salida = "$PSScriptRoot\index.html"
[System.IO.File]::WriteAllText($salida, $html, (New-Object System.Text.UTF8Encoding($false)))

$restantes = [regex]::Matches($html, '__[A-Z]+__')
if ($restantes.Count -gt 0) {
  Write-Error "Quedaron marcadores sin reemplazar: $(($restantes | ForEach-Object { $_.Value } | Select-Object -Unique) -join ', ')"
  exit 1
}

"OK -> $salida ({0:N0} KB)" -f ((Get-Item $salida).Length / 1KB)
