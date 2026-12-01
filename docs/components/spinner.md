---
nombre: Cargador
archivo: docs/components/spinner.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Spinner"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Cargador

> Define el indicador de carga circular para esperas cortas en las que no se conoce el avance. Tiene tamaños sm, md y lg y se usa dentro de un botón o de un área concreta. Debe anunciar Cargando a los lectores de pantalla y respetar la preferencia de movimiento reducido.

## Propósito
Indicador de carga sin avance medible.

## Usar
- Esperas breves

## No usar
- Procesos largos sin feedback

## Propiedades y variantes
- size · color · label

## Estados
- Default · Cargando

## Tokens
- action/primary

## Anatomía
Indicador circular animado con etiqueta opcional.

## Comportamiento
Tamaños sm, md y lg. Se usa cuando la espera es corta y el avance no se conoce.

## Accesibilidad
Rol status con aria-label Cargando. Con prefers-reduced-motion usa un indicador estático con el mismo texto.

## Ejemplo de uso
Spinner dentro de un botón mientras se envía un formulario.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir tamaño y color
- No puede: usar como progreso
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Spinner`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `label` | Text | — |
| `ShowLabel` | Boolean | — |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `md` · `lg` |
| `theme` | Variante | `dark` · `default` |
| `laberColor` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |

## Código

Componente: [`src/components/Spinner.tsx`](../../src/components/Spinner.tsx), basado en HeroUI `Spinner`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Spinner } from "@ds/components";
```
