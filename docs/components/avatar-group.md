---
nombre: Grupo de avatares
archivo: docs/components/avatar-group.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Avatar Group"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Grupo de avatares

> Define un conjunto de avatares apilados que representa a varias personas en un mismo contexto, con un contador para los restantes. El contador abre la lista completa. El grupo debe tener una etiqueta que indique cuántas personas representa.

## Propósito
Conjunto de avatares apilados que muestra varios usuarios.

## Usar
- Listas de colaboradores

## No usar
- Más de 5 avatares visibles sin contador

## Propiedades y variantes
- max · size · isBordered

## Estados
- Default · Contador

## Tokens
- surface/muted · border/default

## Anatomía
Fila solapada de avatares con contador de restantes.

## Comportamiento
Límite visible configurable; el contador abre la lista completa.

## Accesibilidad
Lista con role list. Contador con aria-label que indica cuántas personas hay en total.

## Ejemplo de uso
Participantes de un evento con '+4' al final.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: ajustar el máximo visible
- No puede: ocultar el contador
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Avatar Group`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `maxCount` | Boolean | — |
| `Avatar n.2` | Boolean | — |
| `Avatar n.3` | Boolean | — |
| `Avatar n.4` | Boolean | — |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |
| `size` | Variante | `lg` · `sm` · `md` |
| `isGrid` | Variante | `off` · `on` |
| `color` | Variante | `primary` · `default` · `secondary` · `success` · `warning` · `danger` |

## Código

Componente: [`src/components/AvatarGroup.tsx`](../../src/components/AvatarGroup.tsx), basado en HeroUI `AvatarGroup`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { AvatarGroup } from "@ds/components";
```
