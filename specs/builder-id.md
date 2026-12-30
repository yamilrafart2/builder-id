# Especificación: Página web Builder ID

## Objetivo

Construir una página web personal de una sola vista en español que presente a Yamil Arturo Rafart como builder mediante una credencial principal (`Builder ID`), acompañada de sus proyectos, su stack tecnológico, sus habilidades de trabajo y su formación.

## Alcance técnico y visual

- **Estándares web nativos:** implementar únicamente con HTML semántico (`index.html`), CSS moderno (`styles.css`) y JavaScript nativo (`app.js`), sin gestores de paquetes ni pasos de compilación.
- **Sistema de diseño:** aplicar los tokens y criterios de **Grid System** documentados en `.agents/DESIGN.MD` y `.agents/skills/design-system/SKILL.md` (lienzo estructural `#F4F4F5`, módulos `#FFFFFF`, tinta `#09090B`, filetes de retícula `#E4E4E7`, acento técnico `#0F62FE`, esquinas ortogonales `0px` y tipografías `Inter` y `JetBrains Mono` vía Google Fonts).
- **Accesibilidad y distribución:** garantizar navegación por teclado con `:focus-visible` visible en todos los controles interactivos, atributos ARIA para estados dinámicos, sincronización del filtro activo en la URL (`?tech=`), metadatos sociales con favicon SVG propio, hoja de impresión `@media print` en formato A4 y respeto por `prefers-reduced-motion`.

## Estructura y disposición espacial

- **Escritorio (ancho mayor o igual a `900px`):** diseño de dos columnas asimétricas.
  - **Columna izquierda (`position: sticky`):** contiene la tarjeta física de la credencial `Builder ID`, fija en pantalla mientras se recorre el resto de la página.
  - **Columna derecha (flujo desplazable):** agrupa en orden vertical las secciones **Proyectos**, **Tecnologías y habilidades** y **Formación e idiomas**.
- **Móvil y tablet (ancho menor a `900px`):** una sola columna apilada verticalmente, abriendo con la credencial `Builder ID` seguida por **Proyectos**, **Tecnologías y habilidades** y **Formación e idiomas**.

## Credencial Builder ID (columna izquierda)

La tarjeta de credencial muestra únicamente los datos esenciales de identidad y contacto directo:

- **Builder ID:** `BLD-0043` (identificador ficticio mostrado con `JetBrains Mono`)
- **Foto:** `./assets/avatar.webp` con respaldo `./assets/avatar.jpeg`
  - **Respaldo automático:** si la imagen no existe en el proyecto o falla al cargar, ocultar `<picture>` y `<img>` y mostrar un monograma técnico ortogonal con las iniciales `YR`.
- **Nombre:** Yamil Arturo Rafart
- **Rol principal:** Software Developer
- **Carrera:** Estudiante avanzado de Ingeniería en Sistemas de Información (UTN Facultad Regional Santa Fe)
- **Ubicación:** Santa Fe, Argentina
- **Experiencia:** 1 año construyendo
- **Acciones de contacto en la credencial:**
  - **GitHub:** enlace externo a https://github.com/yamilrafart2/ (abre en pestaña nueva con `target="_blank"` y `rel="noopener noreferrer"`).
  - **LinkedIn:** enlace externo a https://www.linkedin.com/in/yamilrafart/ (abre en pestaña nueva con `target="_blank"` y `rel="noopener noreferrer"`).
  - **Correo (`yamilrafart@hotmail.com`):** mostrar la dirección legible con enlace `mailto:` discreto y un botón principal **"Copiar correo"**. Al pulsarlo, copiar el correo al portapapeles, cambiar temporalmente el texto del botón a **"Correo copiado"** durante 2 segundos y anunciarlo en una región `aria-live="polite"` dedicada.

## Secciones de contenido (columna derecha)

### 1. Proyectos

Reglas obligatorias de visualización para todos los proyectos:
- **Sin fechas:** ningún proyecto debe mostrar fechas, años ni marcos de tiempo.
- **Rol propio:** cada tarjeta de proyecto muestra de forma destacada el rol desempeñado en ese trabajo.
- **Enlace opcional:**
  - Cuando el proyecto tiene URL pública, mostrar un enlace clicable claro dentro de la tarjeta (por ejemplo **"Visitar sitio"**) que abra en una pestaña nueva.
  - Cuando el proyecto carece de URL pública, omitir cualquier enlace clicable y mostrar en su lugar una etiqueta informativa sobria: **`Sistema interno`**.

#### Túnel Subfluvial Raúl Uranga

- **Rol:** Pasante Desarrollador Full Stack
- **Descripción:** Desarrollo y mantenimiento de sistemas internos de gestión del ente interprovincial. Construyo servicios y APIs REST en Java con Spring Boot integrados con bases de datos relacionales y desarrollo interfaces web modulares con Angular y TypeScript, participando en pruebas, documentación técnica y seguimiento con metodologías ágiles.
- **Enlace:** _(sin URL pública: mostrar etiqueta `Sistema interno`)_
- **Tecnologías:** `Java`, `Spring Boot`, `Spring Data JPA`, `Hibernate`, `SQL Server`, `Node.js`, `Gradle`, `Angular`, `Angular Material`, `TypeScript`, `HTML5`, `CSS3`, `GitLab`

#### Portafolio Personal

- **Rol:** Desarrollador Frontend
- **Descripción:** Sitio web personal desarrollado desde cero con estándares web para presentar mi perfil, habilidades técnicas y proyectos detallados, con diseño adaptable a móvil y formulario de contacto funcional.
- **Enlace:** https://yamilrafart.vercel.app/
- **Tecnologías:** `HTML5`, `CSS3`, `JavaScript`, `Git`, `GitHub`

### 2. Tecnologías y habilidades

#### Stack tecnológico interactivo

Las etiquetas del stack utilizan exactamente los mismos nombres que las etiquetas de los proyectos para permitir el cruce directo:

- **Backend y lenguajes:** `Java`, `Spring Boot`, `Spring Data JPA`, `Hibernate`, `Node.js`, `SQL`, `C++`
- **Frontend:** `Angular`, `Angular Material`, `TypeScript`, `JavaScript`, `HTML5`, `CSS3`
- **Bases de datos y herramientas:** `PostgreSQL`, `SQL Server`, `MySQL`, `Git`, `GitHub`, `GitLab`, `Gradle`

**Comportamiento interactivo de selección y resaltado:**
- Cada tecnología se renderiza como un botón de filtro (`aria-pressed="false"` por defecto). También se puede activar pulsando la etiqueta de una tecnología dentro de un proyecto.
- Al seleccionar una tecnología:
  1. Su etiqueta pasa a estado activo (`aria-pressed="true"`, acento `#0F62FE`), se sincroniza en la URL (`?tech=`) y aparece una acción visible **"Limpiar filtro"** junto con el conteo de coincidencias (pulsar de nuevo la misma tecnología también desactiva el filtro).
  2. Las tarjetas de los proyectos que incluyen esa tecnología se destacan visualmente junto con su etiqueta coincidente, mientras que los proyectos que carecen de ella quedan atenuados sin desaparecer del diseño.
  3. Si la tecnología seleccionada forma parte de la base académica o de práctica general y no figura en los dos proyectos listados (por ejemplo `C++` o `PostgreSQL`), mostrar una nota contextual breve en la cabecera de Proyectos indicando que se aplica en formación universitaria y práctica técnica.

#### Habilidades de trabajo

- Resolución de problemas
- Comunicación clara
- Trabajo en equipo
- Relevamiento de requerimientos y documentación técnica
- Metodologías ágiles (Scrum y Kanban)

### 3. Formación e idiomas

- **Carrera de grado:** Ingeniería en Sistemas de Información en UTN Facultad Regional Santa Fe (estudiante avanzado)
- **Formación complementaria:**
  - Especialización Backend con Java y Spring Framework (Oracle ONE y Alura)
  - Full Stack JavaScript Developer (IBM y Coursera)
- **Idiomas:** Español nativo, Inglés intermedio
