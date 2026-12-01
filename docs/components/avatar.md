---
nombre: Avatar
archivo: docs/components/avatar.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Avatar"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Avatar

> Define la representación visual de una persona o entidad mediante imagen, iniciales o icono de respaldo. Tiene tamaños xs a xl y forma circular o cuadrada. Cada avatar con imagen necesita texto alternativo; con iniciales, el nombre debe ser legible como texto.

## Propósito
Imagen o iniciales que representan a una persona o entidad.

## Usar
- Iniciales si no hay foto

## No usar
- Logos de marca como avatar de usuario

## Propiedades y variantes
- size (sm · md · lg) · radius (full · md) · isBordered

## Estados
- Default · Imagen · Iniciales

## Tokens
- surface/muted · text/primary

## Anatomía
Imagen, iniciales o icono de respaldo, y anillo de estado opcional.

## Comportamiento
Tamaños xs a xl; formas circular o cuadrada. Estados de imagen cargada y de respaldo.

## Accesibilidad
Imagen con alt descriptivo. Si son iniciales, el texto es legible por lectores de pantalla. Decorativo: aria-hidden.

## Ejemplo de uso
Avatar con iniciales en la cabecera de la cuenta.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir tamaño y forma
- No puede: usar colores fuera de la paleta
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Avatar`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Avatar Icon` | Boolean | — |
| `Avatar Text` | Boolean | — |
| `Text` | Text | — |
| `Avatar Image` | Boolean | — |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `danger` · `warning` |

### `Image`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `isBordered` | Variante | `on` · `off` |

## Código

Componente: [`src/components/Avatar.tsx`](../../src/components/Avatar.tsx), basado en HeroUI `Avatar`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Avatar } from "@ds/components";
```
