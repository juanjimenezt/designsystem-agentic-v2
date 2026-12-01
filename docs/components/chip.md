---
nombre: Chip
archivo: docs/components/chip.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Chip"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Chip

> Define la etiqueta compacta para filtros, categorías o entradas que el usuario puede seleccionar o eliminar. Admite variantes de filtro, entrada y sugerencia, con estados default, selected, hover, focus y disabled. Su botón de eliminar siempre tiene una etiqueta accesible.

## Propósito
Etiqueta compacta para filtros, categorías o entradas.

## Usar
- Filtrar listas

## No usar
- Acciones principales

## Propiedades y variantes
- variant · color · size · onClose

## Estados
- Default · Hover · Selected · Disabled

## Tokens
- surface/muted · text/primary · action/primary

## Anatomía
Contenedor con etiqueta, icono opcional y botón de eliminar opcional.

## Comportamiento
Variantes de filtro, entrada y sugerencia; estados default, selected, hover, focus y disabled.

## Accesibilidad
Si es seleccionable, usa aria-pressed. El botón de eliminar tiene aria-label con el nombre del elemento. Espacio o Enter lo activan.

## Ejemplo de uso
Filtro 'Vigente' seleccionado dentro de una lista de filtros.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir variante y color
- No puede: usar como botón de acción
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Chip`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Children` | Text | — |
| `StartContent` | Boolean | — |
| `EndContent` | Boolean | — |
| `StartContentIcon` | Instance Swap | — |
| `EndContentIcon` | Instance Swap | — |
| `Avatar` | Boolean | — |
| `variant` | Variante | `solid` · `bordered` · `light` · `flat` · `faded` · `shadow` · `dot` |
| `size` | Variante | `sm` · `md` · `lg` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |

## Código

Componente: [`src/components/Chip.tsx`](../../src/components/Chip.tsx), basado en HeroUI `Chip`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Chip } from "@ds/components";
```
