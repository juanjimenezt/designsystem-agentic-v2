---
nombre: Carrusel
archivo: docs/components/carousel.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Carousel"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Carrusel

> Define una lista horizontal de elementos que se desplazan por páginas o diapositivas, con controles anterior y siguiente e indicadores de posición. El autoplay está desactivado por defecto. Úsalo para contenido comparable; si el usuario necesita ver todo, es mejor una lista o una cuadrícula.

## Propósito
Lista horizontal de elementos que se desplazan por páginas.

## Usar
- Galerías o promociones

## No usar
- Contenido crítico que deba verse sin desplazar

## Propiedades y variantes
- slidesPerView · loop · showControls

## Estados
- Default · Hover · Focus

## Tokens
- surface/default · action/primary

## Anatomía
Viewport, diapositivas, controles anterior y siguiente, e indicadores de posición.

## Comportamiento
Desplazamiento por botones, indicadores o arrastre; autoplay desactivado por defecto.

## Accesibilidad
Región con aria-roledescription carousel. Controles anterior y siguiente con aria-label. Autoplay con pausa visible. Diapositiva activa con aria-current.

## Ejemplo de uso
Carrusel de beneficios de la tarjeta con cinco diapositivas.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir número de slides visibles
- No puede: ocultar controles de navegación
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Carousel`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `showThumbnails` | Boolean | — |
| `showActions` | Boolean | — |
| `showIndicator` | Boolean | — |
| `showClose` | Boolean | — |
| `type` | Variante | `in-place` · `modal` · `miniatures` |

### `carousel-thumbnail`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `radius` | Variante | `full` · `large` · `medium` · `none` · `small` |
| `isActive` | Variante | `false` · `true` |

## Código

**PENDIENTE.** HeroUI no tiene un componente `Carrusel` y el DS no define uno en código. [`src/components/Carousel.tsx`](../../src/components/Carousel.tsx) solo muestra un marcador visible PENDIENTE (Regla 5 de la gobernanza). No se debe construir a mano sin aprobación del equipo del DS.
