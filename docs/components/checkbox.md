---
nombre: Casilla de verificación
archivo: docs/components/checkbox.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Checkbox"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Casilla de verificación

> Define la casilla para seleccionar una o varias opciones independientes, con estados unchecked, checked, indeterminate, disabled e invalid. Su etiqueta forma parte del área clicable. Cuando varias casillas responden a una misma pregunta, agrúpalas con Checkbox Group.

## Propósito
Casilla para seleccionar una o varias opciones independientes.

## Usar
- Selección múltiple

## No usar
- Opciones excluyentes (usa Radio)

## Propiedades y variantes
- size · color · isSelected · isIndeterminate · isDisabled

## Estados
- Default · Hover · Selected · Focus · Disabled

## Tokens
- action/primary · border/strong · text/on-action

## Anatomía
Casilla, etiqueta y texto de ayuda opcional.

## Comportamiento
Estados unchecked, checked, indeterminate, disabled e invalid. Usa Checkbox Group para varias opciones.

## Accesibilidad
Input type checkbox con label asociada. Espacio alterna el estado. Indeterminate se fija con la propiedad indeterminate y se anuncia.

## Ejemplo de uso
Aceptar términos: casilla obligatoria con enlace en la etiqueta.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir estado y tamaño
- No puede: cambiar el trazo del check
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Checkbox`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `state` | Variante | `default` · `hover` · `selected` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `isDisabled` | Variante | `off` · `on` |
| `lineThrough` | Variante | `off` · `on` |

## Código

Componente: [`src/components/Checkbox.tsx`](../../src/components/Checkbox.tsx), basado en HeroUI `Checkbox`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Checkbox } from "@ds/components";
```
