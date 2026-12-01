---
nombre: Acordeón
archivo: docs/components/accordion.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Accordion"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Acordeón

> Define una lista de secciones que se expanden y colapsan para mostrar contenido bajo demanda, como preguntas frecuentes o detalles secundarios. Puede tener una o varias secciones abiertas a la vez. El encabezado es un botón con estado expandido que se anuncia a lectores de pantalla.

## Propósito
Lista de secciones que se expanden y colapsan para mostrar contenido bajo demanda.

## Usar
- Agrupar contenido secundario
- Una sección abierta por defecto

## No usar
- Navegación principal

## Propiedades y variantes
- variant · selectionMode (single / multiple) · isDisabled

## Estados
- Default · Hover · Expandido · Disabled

## Tokens
- surface/default · border/default · text/primary

## Anatomía
Encabezado de sección con icono de expansión y panel de contenido.

## Comportamiento
Modo de una o varias secciones abiertas; estados collapsed, expanded, hover y focus.

## Accesibilidad
Encabezado button con aria-expanded y aria-controls. Enter o Espacio alternan. El contenido colapsado no recibe foco.

## Ejemplo de uso
Preguntas frecuentes agrupadas por tema.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir variante y modo de selección
- No puede: crear variantes fuera del catálogo
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Accordion`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Accordion Start` | Boolean | — |
| `Accordion 2` | Boolean | — |
| `Accordion 3` | Boolean | — |
| `Accordion 4` | Boolean | — |
| `Accordion 5` | Boolean | — |
| `Accordion Last` | Boolean | — |
| `style` | Variante | `default` · `shadow` · `bordered` · `splitted` |

### `AccordionItem`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Subtitle` | Boolean | — |
| `Subtitle Text` | Text | — |
| `Content Text` | Text | — |
| `Title Text` | Text | — |
| `StartContent` | Instance Swap | — |
| `ShowStartContent` | Boolean | — |
| `isExpanded` | Variante | `on` · `off` |
| `style` | Variante | `default` · `splitted` |
| `isLast` | Variante | `off` · `on` |
| `isCompact` | Variante | `off` · `on` |
| `isDisabled` | Variante | `off` · `on` |

## Código

Componente: [`src/components/Accordion.tsx`](../../src/components/Accordion.tsx), basado en HeroUI `Accordion`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Accordion } from "@ds/components";
```
