---
nombre: Grupo de casillas
archivo: docs/components/checkbox-group.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Checkbox Group"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Grupo de casillas

> Define un conjunto de casillas bajo una misma etiqueta de grupo, con validación compartida y mensaje de error a nivel de grupo. Va dentro de un fieldset con legend para que los lectores de pantalla anuncien la pregunta. Úsalo cuando varias casillas responden a una misma pregunta.

## Propósito
Conjunto de casillas con etiqueta de grupo y validación común.

## Usar
- Varias opciones relacionadas

## No usar
- Un solo elemento seleccionable

## Propiedades y variantes
- orientation (vertical · horizontal) · isRequired · errorMessage

## Estados
- Default · Error · Disabled

## Tokens
- text/primary · action/danger

## Anatomía
Leyenda, lista de casillas y texto de ayuda o error compartido.

## Comportamiento
Selección múltiple con validación a nivel de grupo; estados iguales a Checkbox.

## Accesibilidad
Fieldset con legend. Error del grupo referenciado con aria-describedby en cada casilla. Tab recorre las casillas.

## Ejemplo de uso
Intereses del usuario con al menos una opción requerida.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir orientación
- No puede: quitar la etiqueta del grupo
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Checkbox Group`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `hasError` | Boolean | — |
| `hasLabel` | Boolean | — |
| `hasDescription` | Boolean | — |
| `color` | Variante | `default` |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `isDisabled` | Variante | `off` · `on` |
| `lineThrough` | Variante | `off` · `on` |
| `orientation` | Variante | `vertical` · `horizontal` |

## Código

Componente: [`src/components/CheckboxGroup.tsx`](../../src/components/CheckboxGroup.tsx), basado en HeroUI `CheckboxGroup`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { CheckboxGroup } from "@ds/components";
```
