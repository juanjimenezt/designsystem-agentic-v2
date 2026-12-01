---
nombre: Layout y rejilla
archivo: docs/foundations/layout.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Layout & Grid"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Layout y rejilla

> Define los anchos de contenido, el número de columnas y los breakpoints para adaptar las pantallas de escritorio, tableta y móvil. El contenido debe reflujar sin scroll horizontal. Consulta esta página al construir cualquier vista o al decidir cómo se apila un formulario.

## Propósito
Anchos de contenido, columnas y breakpoints para adaptar pantallas de escritorio y móvil.

## Usar
- Usar el breakpoint más cercano al ancho

## No usar
- Anchos fijos fuera de la rejilla

## Propiedades y variantes
- Breakpoints · columnas · márgenes de 16 px en móvil

## Tokens
- layout/* · space/4 · space/6

## Anatomía
Columnas, márgenes, gutters y anchos máximos para páginas y vistas.

## Comportamiento
Usa 12 columnas en escritorio, 8 en tableta y 4 en móvil; el contenido se centra con ancho máximo definido.

## Accesibilidad
El contenido debe reflujar sin scroll horizontal y mantener orden lógico al apilarse.

## Ejemplo de uso
Un formulario de dos columnas en escritorio se apila en una sola columna en móvil.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: proponer el layout según breakpoint
- No puede: cambiar márgenes globales
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Respeta los márgenes de 16 px en móvil.
