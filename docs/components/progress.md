---
nombre: Progreso
archivo: docs/components/progress.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Progress"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Progreso

> Define el indicador de avance de una tarea, en forma lineal o circular, con valor conocido o indeterminado. Úsalo cuando el usuario debe esperar un proceso que tarda más de unos segundos. Cuando el avance se mide, muestra el porcentaje en texto además de la barra.

## Propósito
Indicador de avance de una tarea, lineal o circular.

## Usar
- Procesos con avance medible

## No usar
- Esperas sin avance (usa Spinner)

## Propiedades y variantes
- size · color · value · isIndeterminate · label

## Estados
- Default · En progreso · Completo

## Tokens
- action/primary · surface/muted

## Anatomía
Barra o círculo con valor y etiqueta opcional de porcentaje.

## Comportamiento
Determinado con valor conocido e indeterminado cuando el avance no se mide; variantes por color.

## Accesibilidad
Rol progressbar con aria-valuemin, aria-valuemax y aria-valuenow. Indeterminado sin valor. Etiqueta visible con el avance.

## Ejemplo de uso
Avance de carga de documentos del 60 por ciento.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir valor y color
- No puede: mostrar progreso falso
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Progress`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Label` | Boolean | — |
| `Value Label` | Boolean | — |
| `showLabel` | Boolean | — |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `isDisabled` | Variante | `off` · `on` |
| `isStriped` | Variante | `off` · `on` |

## Código

Componente: [`src/components/Progress.tsx`](../../src/components/Progress.tsx), basado en HeroUI `Progress`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Progress } from "@ds/components";
```
