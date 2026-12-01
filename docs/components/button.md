---
nombre: Botón
archivo: docs/components/button.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Button"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Botón

> Define la acción principal o secundaria de una pantalla con variantes primary, secondary, ghost y danger, en tamaños sm, md y lg. Cubre sus estados default, hover, pressed, focus, disabled y loading. Úsalo para cualquier acción que el usuario dispara de forma explícita; para navegar, usa Link.

## Propósito
Botón de acción con variantes, tamaños y estados.

## Usar
- Una acción primaria por vista

## No usar
- Botones para navegar sin enlace

## Propiedades y variantes
- variant (solid · bordered · light · flat · ghost) · color · size (sm · md · lg) · isIconOnly · isDisabled

## Estados
- Default · Hover · Focus · Pressed · Disabled

## Tokens
- action/primary · action/danger · radius/md

## Anatomía
Contenedor, etiqueta, icono opcional de inicio o final, y estado de carga con spinner.

## Comportamiento
Variantes primary, secondary, ghost y danger; tamaños sm, md y lg. Estados default, hover, pressed, focus, disabled y loading.

## Accesibilidad
Rol button nativo. Activa con Enter y Espacio. Foco visible con focus/ring. Si es solo icono, requiere aria-label con la acción. Estado loading se anuncia con aria-busy.

## Ejemplo de uso
Acción principal de un formulario: variante primary, tamaño md, etiqueta 'Guardar cambios'.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir variante, color y tamaño
- No puede: crear variantes fuera del catálogo
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Button`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `children` | Text | — |
| `startContent` | Boolean | — |
| `isLoading` | Boolean | — |
| `endContent` | Boolean | — |
| `startContentIcon` | Instance Swap | — |
| `endContentIcon` | Instance Swap | — |
| `isIconOnlyIcon` | Instance Swap | — |
| `variant` | Variante | `solid` · `bordered` · `light` · `flat` · `faded` · `shadow` · `ghost` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `isIconOnly` | Variante | `true` · `false` |

## Código

Componente: [`src/components/Button.tsx`](../../src/components/Button.tsx), basado en HeroUI `Button`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Button } from "@ds/components";
```
