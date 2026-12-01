---
nombre: Enlace
archivo: docs/components/link.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Link"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Enlace

> Define el enlace de texto para navegar o abrir un recurso, con estados default, hover, visited y focus. Un enlace externo debe indicar que abre otra pestaña. Úsalo cuando la acción lleva a otro lugar; para disparar una acción dentro de la página, usa Button.

## Propósito
Enlace de texto para navegar o abrir recursos.

## Usar
- Navegar a otra página

## No usar
- Acciones sin navegación (usa Button)

## Propiedades y variantes
- color · underline · isExternal · showAnchorIcon

## Estados
- Default · Hover · Focus · Visited

## Tokens
- action/primary · focus/ring

## Anatomía
Texto con subrayado o color de acción, e icono externo opcional.

## Comportamiento
Estados default, hover, visited y focus; el enlace externo indica que abre otra pestaña.

## Accesibilidad
Elemento a con href. Activa con Enter. El texto describe el destino; si abre en otra pestaña, indícalo en el texto o con aria-label.

## Ejemplo de uso
Enlace 'Ver términos y condiciones' dentro de un párrafo.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir color y subrayado
- No puede: usar para acciones
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Link`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `showAnchorIcon` | Boolean | — |
| `children` | Text | — |
| `color` | Variante | `foreground` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `md` · `sm` · `lg` |
| `isBlock` | Variante | `false` · `true` |
| `isUnderline` | Variante | `false` · `true` |

## Código

Componente: [`src/components/Link.tsx`](../../src/components/Link.tsx), basado en HeroUI `Link`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Link } from "@ds/components";
```
