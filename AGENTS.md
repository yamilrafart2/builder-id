# Reglas del proyecto

## Tecnología

- Usa únicamente estándares web nativos: HTML semántico, CSS moderno y JavaScript (ES Modules cuando sea necesario).
- No uses `npm`, `yarn`, `pnpm`, `npx`, empaquetadores ni pasos de compilación.
- Carga dependencias externas y tipografías exclusivamente mediante CDN confiables (como Google Fonts, jsDelivr o esm.sh).
- Mantén una arquitectura CSS limpia y de baja especificidad, asegurando diseño adaptable a móvil, navegación por teclado (`:focus-visible`) y respeto por `prefers-reduced-motion`.

## Diseño

- Al crear, modificar o revisar interfaces, consulta y aplica la skill `design-system` (`.agents/skills/design-system/SKILL.md`), basada en los tokens de `.agents/DESIGN.MD`.
- Evita la apariencia genérica de plantillas generadas por IA: descarta cuadrículas de tarjetas idénticas con sombras difusas, degradados decorativos, palabras sueltas resaltadas en titulares, etiquetas innecesarias sobre cada encabezado, flechas `→` en botones y animaciones de entrada repetitivas.
- Cada borde, sombra, etiqueta o animación debe cumplir una función clara en la jerarquía o en la respuesta a una acción de la persona.

## Copy y comunicación

- Escribe siempre en español natural, claro y cercano, tanto en la interfaz como en la documentación y tus respuestas.
- Usa voz activa y verbos concretos centrados en lo que logra la persona usuaria, manteniendo el mismo vocabulario en todo el flujo.
- Evita el tono corporativo, las frases grandilocuentes y el texto de relleno.
- Evita muletillas típicas de IA: abuso de guiones o rayas para encadenar incisos, fórmulas antitéticas del tipo "No es X, es Y", disculpas artificiales en mensajes de error o listas decorativas separadas por puntos medios.
