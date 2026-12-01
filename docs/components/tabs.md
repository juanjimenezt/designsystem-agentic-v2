---
nombre: Pestañas
archivo: docs/components/tabs.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Tabs"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Pestañas

> Define las pestañas que permiten alternar vistas relacionadas dentro de una misma página, con un panel de contenido por cada pestaña. Admite orientación horizontal y vertical. Debe navegarse con flechas, Home y End, y solo se usa para vistas del mismo nivel.

## Propósito
Pestañas para alternar vistas dentro de una misma página.

## Usar
- Secciones paralelas

## No usar
- Navegación entre páginas

## Propiedades y variantes
- variant (underlined · bordered · light · solid) · color · size · isVertical

## Estados
- Default · Hover · Selected · Focus · Disabled

## Tokens
- action/primary · border/default

## Anatomía
Lista de pestañas, indicador activo y panel de contenido asociado.

## Comportamiento
Orientación horizontal y vertical; estados default, selected, hover, focus y disabled.

## Accesibilidad
Roles tablist, tab y tabpanel con aria-selected y aria-controls. Flechas cambian de pestaña, Home y End van al inicio y al final, Tab entra al panel.

## Ejemplo de uso
Pestañas 'Resumen' y 'Movimientos' en el detalle de una cuenta.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir variante y orientación
- No puede: crear más de 6 pestañas
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Tabs`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Tab 2` | Boolean | — |
| `Tab 3` | Boolean | — |
| `Tab 4` | Boolean | — |
| `variant` | Variante | `solid` · `underlined` · `bordered` · `light` |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `isDisabled` | Variante | `off` · `on` |

### `Tab`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `isSelected` | Variante | `off` · `on` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `size` | Variante | `md` · `sm` · `lg` |
| `variant` | Variante | `default` · `underlined` |
| `Color` | Variante | `default` · `primaty` · `secondary` · `success` · `warning` · `danger` |

## Código

Componente: [`src/components/Tabs.tsx`](../../src/components/Tabs.tsx), basado en HeroUI `Tabs`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Tabs } from "@ds/components";
```
