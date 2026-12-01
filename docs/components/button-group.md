---
nombre: Grupo de botones
archivo: docs/components/button-group.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "ButtonGroup"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Grupo de botones

> Define un conjunto de botones relacionados que comparten un mismo contexto, unidos en un solo bloque con estado activo. Puede ser de selección única o múltiple y horizontal o vertical. Cada botón indica su estado pressed para que el grupo sea comprensible sin depender del color.

## Propósito
Grupo de botones relacionados que comparten un mismo contexto.

## Usar
- Acciones sobre una misma selección

## No usar
- Más de 4 opciones

## Propiedades y variantes
- variant · size · color

## Estados
- Default · Hover · Focus · Disabled

## Tokens
- action/primary · border/default

## Anatomía
Conjunto de botones unidos con un solo borde y un estado activo.

## Comportamiento
Selección única o múltiple; orientación horizontal o vertical.

## Accesibilidad
Role group con aria-label. Cada botón usa aria-pressed si es selección. Flechas se usan solo en grupos de selección única.

## Ejemplo de uso
Selector de periodo 'Día', 'Semana', 'Mes'.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir variante y tamaño
- No puede: mezclar tamaños dentro del grupo
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Button Group`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Button 2` | Boolean | — |
| `Button 3` | Boolean | — |
| `Button 4` | Boolean | — |
| `Button 5` | Boolean | — |
| `variant` | Variante | `solid` · `bordered` · `light` · `flat` · `faded` · `shadow` · `ghost` |
| `color` | Variante | `default` |
| `size` | Variante | `sm` · `lg` · `md` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |

## Código

Componente: [`src/components/ButtonGroup.tsx`](../../src/components/ButtonGroup.tsx), basado en HeroUI `ButtonGroup`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { ButtonGroup } from "@ds/components";
```
