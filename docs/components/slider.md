---
nombre: Control deslizante
archivo: docs/components/slider.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Slider"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Control deslizante

> Define el control para elegir un valor dentro de un rango, con paso configurable y valor visible. Puede ser simple o doble para seleccionar un intervalo. Debe responder a flechas y su valor actual se anuncia; si el valor exacto es importante, ofrece también un campo numérico.

## Propósito
Control para elegir un valor dentro de un rango.

## Usar
- Rangos continuos

## No usar
- Valores exactos (usa campo numérico)

## Propiedades y variantes
- step · minValue · maxValue · size · color

## Estados
- Default · Hover · Dragging · Disabled

## Tokens
- action/primary · surface/muted

## Anatomía
Pista, controlador, marcas opcionales y valor visible.

## Comportamiento
Rango simple o doble; paso configurable; estados default, hover, dragging y disabled.

## Accesibilidad
Rol slider con aria-valuemin, aria-valuemax y aria-valuenow. Flechas cambian el valor, Home y End van a los extremos. Campo numérico asociado si el valor exacto importa.

## Ejemplo de uso
Rango de monto para filtrar movimientos.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir rango y paso
- No puede: mostrar valores fuera del rango
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Slider`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `type` | Variante | `default` · `disabled` |
| `color` | Variante | `primary` · `secondary` · `success` · `warning` · `danger` · `foreground` |

### `slider-composition`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `showMarks` | Boolean | — |
| `showTooltip` | Boolean | — |
| `showHeader` | Boolean | — |
| `showSteps` | Boolean | — |
| `showThumb` | Boolean | — |
| `thumbs` | Variante | `single` · `range` |
| `size` | Variante | `sm` · `md` · `lg` |

## Código

Componente: [`src/components/Slider.tsx`](../../src/components/Slider.tsx), basado en HeroUI `Slider`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Slider } from "@ds/components";
```
