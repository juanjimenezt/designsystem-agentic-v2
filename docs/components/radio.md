---
nombre: Radio
archivo: docs/components/radio.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Radio"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Radio

> Define las opciones excluyentes dentro de un grupo, donde solo una puede estar seleccionada. Siempre se agrupa en un fieldset con leyenda que explique la pregunta. Úsalo cuando hay entre dos y cinco opciones visibles; para más opciones, considera Select.

## Propósito
Opciones excluyentes dentro de un grupo.

## Usar
- Elegir una sola opción

## No usar
- Selección múltiple

## Propiedades y variantes
- color · size · orientation

## Estados
- Default · Hover · Selected · Focus · Disabled

## Tokens
- action/primary · border/strong

## Anatomía
Círculo, etiqueta y texto de ayuda; se agrupa en un conjunto con leyenda.

## Comportamiento
Solo una opción seleccionable por grupo. Estados unchecked, checked, disabled e invalid.

## Accesibilidad
Grupo en fieldset con legend. Flechas mueven y seleccionan dentro del grupo; Tab sale del grupo. Solo una opción recibe tabindex 0.

## Ejemplo de uso
Tipo de documento dentro de un fieldset con leyenda.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir orientación y tamaño
- No puede: permitir selección múltiple
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Radio`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `md` · `lg` |
| `isHovered` | Variante | `False` · `True` |
| `isSelected` | Variante | `False` · `True` |
| `isFocused` | Variante | `False` · `True` |
| `isInvalid` | Variante | `False` · `True` |
| `isDisabled` | Variante | `False` · `True` |

### `RadioGroup`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `size` | Variante | `md` |

### `RadioControl`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `label` | Text | — |
| `showLabel` | Boolean | — |
| `description` | Text | — |
| `showDescription` | Boolean | — |
| `size` | Variante | `md` · `sm` · `lg` |
| `isInvalid` | Variante | `False` · `True` |
| `isDisabled` | Variante | `True` · `False` |

## Código

Componente: [`src/components/Radio.tsx`](../../src/components/Radio.tsx), basado en HeroUI `Radio`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Radio } from "@ds/components";
```
