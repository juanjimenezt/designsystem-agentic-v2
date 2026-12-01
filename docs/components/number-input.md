---
nombre: Campo numérico
archivo: docs/components/number-input.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Number Input"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Campo numérico

> Define el campo numérico con botones de incremento y decremento, mínimo, máximo y paso configurables. Se usa para cantidades y valores con rango. Activa el teclado numérico en móvil y mantiene una etiqueta accesible en cada control de ajuste.

## Propósito
Campo numérico con incremento, decremento y rango de valores.

## Usar
- Cantidades

## No usar
- Datos no numéricos

## Propiedades y variantes
- variant · minValue · maxValue · step · hideStepper

## Estados
- Default · Focus · Error · Disabled

## Tokens
- border/default · focus/ring · action/danger

## Anatomía
Etiqueta, campo numérico y controles de incremento y decremento.

## Comportamiento
Pasos configurables, mínimo y máximo, formato según locale. Estados iguales a Input.

## Accesibilidad
Rol spinbutton con aria-valuemin, aria-valuemax y aria-valuenow. Flechas arriba y abajo cambian el valor. Botones con aria-label Aumentar y Disminuir.

## Ejemplo de uso
Cantidad de puntos a canjear con mínimo 1 y paso 100.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir rango y paso
- No puede: aceptar texto
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `NumberInput`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `label` | Boolean | — |
| `helperText` | Boolean | — |
| `placeholder` | Boolean | — |
| `content` | Boolean | — |
| `startContent` | Boolean | — |
| `endContent` | Boolean | — |
| `isError` | Boolean | — |
| `description` | Boolean | — |
| `isRequired` | Boolean | — |
| `steps` | Variante | `vertical` · `horizontal` |
| `variant` | Variante | `flat` · `faded` · `bordered` · `underlined` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `hovered` | Variante | `on` · `off` |

### `Steps`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `variant` | Variante | `arrows` · `signs` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |

### `Arrow`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `function` | Variante | `Up` · `Down` |
| `variant` | Variante | `arrows` · `signs` |
| `hover` | Variante | `off` · `on` |
| `disabled` | Variante | `on` · `off` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `mode` | Variante | `vertical` · `horizontal` |

## Código

Componente: [`src/components/NumberInput.tsx`](../../src/components/NumberInput.tsx), basado en HeroUI `NumberInput`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { NumberInput } from "@ds/components";
```
