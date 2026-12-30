---
name: design-system
description: >-
  Especificación del sistema de diseño Grid System del proyecto (tokens de color,
  tipografía grotesca y monoespaciada, escala de espaciado base 8pt, retícula
  visible y criterios de composición modular). Úsala siempre que debas crear,
  estilizar o modificar interfaces web, vistas HTML o estilos CSS en este repositorio.
---

# Sistema de Diseño: Grid System

Esta skill traduce los tokens definidos en [DESIGN.MD](../../DESIGN.MD) en reglas prácticas de implementación con HTML y CSS nativos. Si [DESIGN.MD](../../DESIGN.MD) cambia, toma siempre sus valores como fuente principal.

## Concepto visual

La interfaz aplica el sistema **Grid System**, inspirado en el Estilo Tipográfico Internacional (diseño suizo) y las fichas técnicas de ingeniería: fondo arquitectónico neutro (`#F4F4F5`), módulos de datos blancos (`#FFFFFF`), tinta oscura de máximo contraste (`#09090B`), divisiones estructurales precisas (`#E4E4E7` y `#09090B`) y un único acento azul técnico (`#0F62FE`).

Rasgos distintivos del estilo:
- **Retícula visible y ortogonal**: las secciones y datos se organizan en módulos alineados sobre ejes verticales y horizontales claros, delimitados por filetes continuos de `1px` y cabeceras estructurales de `2px`, con esquinas rectas (`0px`).
- **Ausencia de ornamento superficial**: sin sombras difusas ni sombras desplazadas decorativas, sin degradados y sin bordes redondeados blandos. La jerarquía proviene de la proporción espacial, el peso tipográfico y el contraste de superficie.
- **Precisión técnica**: alineación estricta de etiquetas, valores y controles, con números tabulares (`font-variant-numeric: tabular-nums`) en códigos e indicadores.

## Carga de fuentes por CDN

Incluye las familias `Inter` y `JetBrains Mono` desde Google Fonts en el `<head>` del documento HTML (sin gestores de paquetes):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

## Tokens base en CSS

Declara estas variables en `:root` como punto de partida:

```css
:root {
  /* Paleta Grid System */
  --color-primary: #0F62FE;
  --color-secondary: #F4F4F5;
  --color-surface: #FFFFFF;
  --color-neutral: #E4E4E7;
  --color-text: #09090B;
  --color-success: #15803D;
  --color-warning: #B45309;
  --color-danger: #B91C1C;

  /* Familias tipográficas */
  --font-display: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-body: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  /* Escala tipográfica (12 / 14 / 16 / 20 / 24 / 32 px) */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-md: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5rem;
  --text-2xl: 2rem;

  /* Radios ortogonales */
  --radius-sm: 0px;
  --radius-md: 0px;

  /* Escala de espaciado base 4/8pt (4 / 8 / 12 / 16 / 24 / 32 / 48 px) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
}
```

## Uso de color y tipografía

- **Lienzo vs. celdas**: usa `--color-secondary` (`#F4F4F5`) como plano base de la página, `--color-surface` (`#FFFFFF`) para bloques activos de información y `--color-neutral` (`#E4E4E7`) para líneas de retícula internas, dejando `--color-text` (`#09090B`) para marcos primarios y texto principal.
- **Acento (`#0F62FE`)**: resérvalo exclusivamente para acciones principales, filtros seleccionados e indicadores de foco. Cumple contraste WCAG AA (`5.0:1`) tanto sobre blanco como con texto blanco encima.
- **Roles tipográficos**:
  - `h1` y encabezados (`Inter`, pesos `600` y `700`, `letter-spacing: -0.02em`): estructura directa y alta legibilidad.
  - `body-md` (`1rem`, `Inter`, peso `400`): líneas de hasta 70 caracteres e interlineado `1.6` para lectura técnica fluida.
  - `mono` (`0.75rem` a `0.875rem`, `JetBrains Mono`): reservado para identificadores (`BLD-0043`), direcciones de correo, etiquetas del stack tecnológico, estados y contadores.

## Proceso y criterios de composición

1. **Planifica la retícula antes de maquetar**: define columnas, celdas de metadatos y ejes de alineación para que los bloques compartan bordes y proporciones coherentes en vez de flotar como tarjetas aisladas.
2. **Estructura con sentido**: cada línea divisoria separa unidades reales de información. Evita cajas anidadas innecesarias.
3. **Evita tics de diseño generado por IA**:
   - Nada de mosaicos de tarjetas redondeadas con sombras difusas ni degradados decorativos.
   - Evita resaltar palabras sueltas en color dentro de titulares.
   - Evita colocar etiquetas innecesarias sobre cada encabezado o añadir flechas `→` en enlaces y botones.
   - Evita cadenas decorativas unidas con puntos medios (`A · B · C`).
4. **Movimiento con propósito**: usa transiciones discretas de color o borde para confirmar acciones directas de la persona y respeta `@media (prefers-reduced-motion: reduce)`.
5. **Calidad base de CSS y accesibilidad**:
   - Mantén baja la especificidad de los selectores CSS.
   - Asegura adaptación limpia a móvil, foco por teclado nítido (`2px solid var(--color-primary)` con `outline-offset: 2px`) y versión limpia de impresión (`@media print`).

## Escritura de interfaz

- Escribe en español natural, directo y en voz activa, usando mayúscula solo al inicio de la frase (salvo siglas reales o códigos técnicos como `BLD-0043`, `API`, `SQL`).
- Nombra controles y acciones desde la perspectiva de quien usa la interfaz ("Copiar correo", "Limpiar filtro", "Imprimir ficha").
