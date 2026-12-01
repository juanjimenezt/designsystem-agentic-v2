---
nombre: Insignia
archivo: docs/components/badge.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Badge"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Insignia

> Define la etiqueta numérica o de estado que se asocia a otro elemento, como un contador de notificaciones o un indicador de punto. Usa variantes por color semántico y siempre acompaña el color con texto. Úsalo para comunicar cantidad o estado breve, no para acciones.

## Propósito
Etiqueta numérica o de estado asociada a otro elemento.

## Usar
- Conteos de notificaciones

## No usar
- Texto largo dentro del badge

## Propiedades y variantes
- content · color · variant (solid · flat · faded) · placement

## Estados
- Default · Oculto

## Tokens
- action/danger · text/on-action

## Anatomía
Contenedor pequeño con número o texto corto y color semántico.

## Comportamiento
Variantes por color (brand, success, warning, danger, neutral) y forma (punto o numérico).

## Accesibilidad
Texto corto legible. Si el contador es importante, anúncialo con aria-live polite cuando cambie.

## Ejemplo de uso
Contador de notificaciones no leídas con variante danger.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir color y posición
- No puede: escribir texto largo
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Badge`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `content` | Text | — |
| `variant` | Variante | `solid` · `flat` · `faded` · `shadow` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `md` · `lg` |
| `showOutline` | Variante | `on` · `off` |

## Código

Componente: [`src/components/Badge.tsx`](../../src/components/Badge.tsx), basado en HeroUI `Badge`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Badge } from "@ds/components";
```
