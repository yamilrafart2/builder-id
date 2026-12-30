# Builder ID (BLD-0043)

Ficha técnica personal de **Yamil Arturo Rafart**, desarrollada únicamente con estándares web nativos (HTML semántico, CSS moderno y JavaScript) sin dependencias de ejecución, gestores de paquetes ni pasos de compilación.

**Sitio en línea:** [yamilrafart2.github.io/builder-id](https://yamilrafart2.github.io/builder-id/)

![Vista previa de Builder ID BLD-0043](./assets/og-card.png)

## Qué incluye

- **Credencial Builder ID:** presenta identidad, formación académica, ubicación y canales de contacto directo (copia de correo al portapapeles con confirmación accesible, enlace `mailto:` y perfiles en GitHub y LinkedIn).
- **Selector de modo claro y oscuro:** permite alternar en cualquier momento entre tema claro y tema oscuro desde la credencial, detectando automáticamente la preferencia del sistema (`prefers-color-scheme`) en la primera visita y guardando la elección en `localStorage` sin destellos al recargar.
- **Filtro interactivo del stack (`?tech=`):** permite seleccionar cualquier tecnología desde el stack o desde el pie de un proyecto para resaltar coincidencias reales, relacionar categorías generales como `SQL` con motores relacionales específicos y compartir la URL filtrada. Soporta navegación con el historial del navegador y limpieza rápida con la tecla `Escape`.
- **Impresión directa en una hoja A4 (`@media print`):** adapta automáticamente la maquetación a formato horizontal de ficha técnica, oculta botones exclusivos de pantalla y muestra las direcciones web completas en texto legible.
- **Accesibilidad y rendimiento:** incluye enlace para saltar al contenido principal, indicadores `:focus-visible` de alto contraste, región `aria-live` dedicada, respeto por `prefers-reduced-motion`, retrato en formato WebP con respaldo JPEG y metadatos Open Graph junto con JSON-LD (`ProfilePage` y `Person`).

## Sistema de diseño: Grid System

La interfaz sigue una retícula ortogonal inspirada en el diseño suizo y las hojas de especificaciones de ingeniería:

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--color-secondary` | `#F4F4F5` | Lienzo base y cabeceras de matriz |
| `--color-surface` | `#FFFFFF` | Módulos activos de información |
| `--color-text` | `#09090B` | Tinta principal y marcos estructurales |
| `--color-neutral` | `#E4E4E7` | Filetes divisorios internos de `1px` |
| `--color-primary` | `#0F62FE` | Acción primaria, filtros activos e indicador de foco |
| `--font-body` | `Inter` | Titulares y lectura general |
| `--font-mono` | `JetBrains Mono` | Códigos, etiquetas técnicas, URLs y controles |

Las reglas completas de composición y tokens se encuentran en [`.agents/DESIGN.MD`](./.agents/DESIGN.MD) y [`.agents/skills/design-system/SKILL.md`](./.agents/skills/design-system/SKILL.md).

## Estructura del repositorio

```text
.
├── index.html          # Documento semántico, metadatos Open Graph y JSON-LD
├── styles.css          # Tokens Grid System, retícula adaptable y hoja A4 (@media print)
├── app.js              # Tema claro/oscuro, respaldo de avatar, copia de correo, impresión y filtro ?tech=
├── assets/
│   ├── avatar.webp     # Foto optimizada para pantallas de alta densidad (320x320)
│   ├── avatar.jpeg     # Respaldo JPEG progresivo
│   ├── favicon.svg     # Monograma ortogonal YR
│   └── og-card.png     # Tarjeta de vista previa social (1200x630)
├── AGENTS.md           # Reglas técnicas, visuales y de redacción del proyecto
├── specs/
│   └── builder-id.md   # Especificación funcional de la página
└── .agents/            # Definición del sistema de diseño y skill asociada
```

## Uso local

Al estar construido con archivos estáticos puros, no requiere instalación previa. Para probar todas las funciones del navegador en contexto local (incluyendo la API del portapapeles y la sincronización de parámetros `?tech=` en la URL), levanta cualquier servidor HTTP estático desde la raíz del proyecto:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000` en el navegador.

## Autor

**Yamil Arturo Rafart**
- GitHub: [github.com/yamilrafart2](https://github.com/yamilrafart2/)
- LinkedIn: [linkedin.com/in/yamilrafart](https://www.linkedin.com/in/yamilrafart/)
- Portafolio: [yamilrafart.vercel.app](https://yamilrafart.vercel.app/)
