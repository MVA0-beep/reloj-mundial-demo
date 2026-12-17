# Observatorio nocturno

## Direction contract

THESIS: Consultar tres ciudades en un observatorio nocturno, con lectura digital inmediata y esferas analógicas precisas.

OWN-WORLD: Fondo azul noche #050d20, texto #f5f7ff, acentos oro #f5c65b, divisores azul pizarra. Tipografía Geist existente y cifras tabulares.

STORY: El usuario compara horas y fechas y alterna entre 12 y 24 horas; las zonas IANA gestionan el horario de verano.

FIRST VIEWPORT: Cabecera ilustrada, título y subtítulo; indicador en vivo y selector. Tres columnas en escritorio, tarjetas apiladas con esferas compactas a la derecha en móvil.

FORM: seed: none (pinned). El usuario eligió «observatorio nocturno» y pidió implementar los mockups.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Implementation
- Escritorio: columnas con divisores, relojes analógicos grandes, etiquetas UTC inferiores.
- Móvil hasta 760 px: tarjetas de una columna, borde completo y radio de 16 px; controles de al menos 44 px incluyendo contenedor.
- Hora y fecha reales, estado de carga estable, aviso sin JavaScript, botones con aria-pressed y foco visible. No anuncios cada segundo a lectores de pantalla.
- Iconos y esferas SVG; ilustración decorativa en WebP.

## Asset provenance
public/observatory.webp: ilustración generada con image_gen para este proyecto el 17 de diciembre de 2026. Original: exec-50aca5c1-25b8-4f93-bd5e-10340fb79794.png. Convertida con sharp a WebP de 1600 px, calidad 85. Referencia estética: mockup Observatorio nocturno aprobado en esta conversación.

## Validation
Revisión visual a 1440, 390 y 320 px. Selector 12/24 probado en navegador, actualización por segundo y fecha distinta de Seúl verificadas. Coordenadas SVG redondeadas a tres decimales para evitar divergencias de hidratación entre Node y navegador. ESLint, TypeScript y exportación estática verificados.
