---
nombre: Selector
archivo: docs/components/select.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Select"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Selector

> Define la lista desplegable que permite elegir una opción de un conjunto cuando hay más de cuatro o cinco alternativas. Admite selección simple o múltiple, búsqueda en listas largas y estados invalid y disabled. Debe poder navegarse completamente con teclado.

## Propósito
Lista desplegable para elegir una opción de un conjunto.

## Usar
- Más de 5 opciones

## No usar
- Solo 2 opciones (usa Radio)

## Propiedades y variantes
- variant · selectionMode (single · multiple) · size · label

## Estados
- Default · Open · Focus · Error · Disabled

## Tokens
- border/default · surface/default · action/primary

## Anatomía
Etiqueta, disparador, panel de opciones y opción seleccionada con icono de verificación.

## Comportamiento
Selección simple y múltiple; estados abierto, cerrado, disabled e invalid. Búsqueda opcional en listas largas.

## Accesibilidad
Patrón combobox o listbox. Abre con Enter o flecha abajo; navega con flechas, confirma con Enter y cierra con Escape. Anuncia la opción activa con aria-activedescendant.

## Ejemplo de uso
Selector de país con búsqueda en la parte superior del panel.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir modo de selección
- No puede: cambiar la lista de opciones
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Select`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `isOpen` | Boolean | — |
| `isRequired` | Boolean | — |
| `hasLabel` | Boolean | — |
| `hasContent` | Boolean | — |
| `hasPlaceholder` | Boolean | — |
| `variant` | Variante | `flat` · `faded` · `bordered` · `underlined` |
| `color` | Variante | `default` · `primary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `lg` |
| `radius` | Variante | `none` · `md` · `lg` |
| `labelPlacement` | Variante | `inside` · `outside` · `outside-left` |
| `hovered` | Variante | `off` · `on` |
| `selected` | Variante | `off` · `on` |

### `Options`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `hover` | Variante | `on` · `off` |
| `isSelected` | Variante | `off` · `on` |

### `arrow`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `SelectorIcon` | Variante | `down` · `up` |

## Código

Componente: [`src/components/Select.tsx`](../../src/components/Select.tsx), basado en HeroUI `Select`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Select } from "@ds/components";
```
