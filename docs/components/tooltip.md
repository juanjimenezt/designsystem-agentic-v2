---
nombre: Tooltip
archivo: docs/components/tooltip.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Tooltip"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Tooltip

> Define el texto breve que aparece al pasar el cursor o enfocar un elemento, para explicar un ícono o un término. Se oculta con Escape y se posiciona automáticamente según el espacio disponible. Nunca contiene información esencial ni acciones; esa información debe estar siempre visible.

## Propósito
Texto breve que aparece al pasar el cursor o enfocar un elemento.

## Usar
- Aclarar iconos

## No usar
- Información obligatoria

## Propiedades y variantes
- placement · delay · color

## Estados
- Oculto · Visible

## Tokens
- surface/default · text/primary

## Anatomía
Disparador, globo de texto breve y flecha de posición.

## Comportamiento
Aparece con hover y foco; se oculta con Escape; posición automática según espacio.

## Accesibilidad
Se muestra con foco y hover, se oculta con Escape. Vinculado con aria-describedby. No contiene contenido interactivo.

## Ejemplo de uso
Explicación breve sobre un ícono de información.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir posición y retraso
- No puede: poner información obligatoria
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Tooltip`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `color` | Variante | `primary` · `secondary` · `success` · `warning` · `danger` · `default` |

### `tooltip-composition`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `content` | Text | — |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |

### `tooltip-arrowPosition`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `showArrow` | Boolean | — |
| `arrowPosition` | Variante | `topStart` · `topCenter` · `topEnd` · `rightStart` · `rightCenter` · `rightEnd` · `leftStart` · `leftCenter` · `leftEnd` · `bottomStart` · `bottomCenter` · `bottomEnd` |

## Código

Componente: [`src/components/Tooltip.tsx`](../../src/components/Tooltip.tsx), basado en HeroUI `Tooltip`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Tooltip } from "@ds/components";
```
