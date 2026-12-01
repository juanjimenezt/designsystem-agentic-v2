---
nombre: Tarjeta
archivo: docs/components/card.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Card"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Tarjeta

> Define el contenedor de contenido con superficie, encabezado, cuerpo y acciones opcionales, que agrupa información relacionada. Puede ser de borde, elevada o clicable. Si toda la tarjeta es clicable, un único enlace o botón la representa para el teclado.

## Propósito
Contenedor de contenido con encabezado, cuerpo y acciones.

## Usar
- Agrupar información de un mismo tema

## No usar
- Tarjetas anidadas

## Propiedades y variantes
- shadow (sm · md · lg) · radius · isPressable · isHoverable

## Estados
- Default · Hover · Pressed

## Tokens
- surface/default · elevation/sm · radius/lg

## Anatomía
Contenedor con superficie, encabezado, contenido y pie de acciones opcionales.

## Comportamiento
Variantes de borde, elevada y clicable; padding con space/6 por defecto.

## Accesibilidad
Si la tarjeta es clicable, un solo enlace o botón cubre el área y tiene el nombre de la tarjeta. El encabezado usa h2 o h3 según la jerarquía.

## Ejemplo de uso
Tarjeta de producto con imagen, título, descripción y botón 'Ver detalle'.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir elevación y radio
- No puede: anidar tarjetas
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Card`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `radius` | Variante | `none` · `sm` · `md` · `lg` |
| `shadow` | Variante | `sm` · `md` · `lg` |

### `card-variant`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `type` | Variante | `default` · `With Divider` · `With Footer` · `With Abs Image Header` · `With Abs Image Header Footer` · `Cover Img` · `Center Img` · `Primary Action` · `Center Img With Header` |

### `card-footer`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `blur` | Variante | `false` · `true` |
| `type` | Variante | `link` · `title + desc` · `title + cta` |

### `card-bg`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `fill` | Variante | `solid` · `cover` |

## Código

Componente: [`src/components/Card.tsx`](../../src/components/Card.tsx), basado en HeroUI `Card`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Card } from "@ds/components";
```
