---
nombre: Calendario
archivo: docs/components/calendar.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Calendar"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Calendario

> Define el selector de fechas en vista mensual, para un día único o un rango. Permite navegar entre meses y marcar fechas no disponibles. Debe operarse completamente con teclado, con flechas y Page Up o Page Down, y cada día tiene una etiqueta completa.

## Propósito
Selector de fechas en vista mensual, de día único o rango.

## Usar
- Elegir una fecha

## No usar
- Introducir fechas escritas a mano

## Propiedades y variantes
- visibleMonths · isRange · isDisabled · minValue · maxValue

## Estados
- Default · Hoy · Seleccionado · Rango · Disabled

## Tokens
- action/primary · surface/muted

## Anatomía
Encabezado con navegación de mes, cuadrícula de días y selección de fecha o rango.

## Comportamiento
Selección simple o de rango; días no disponibles con estado disabled.

## Accesibilidad
Rol grid con aria-selected y aria-label completo por día. Flechas mueven el foco, Page Up y Page Down cambian de mes, Enter selecciona.

## Ejemplo de uso
Selector de fecha de inicio para un reporte.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir modo día o rango
- No puede: cambiar el formato de fecha
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Calendar`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `type` | Variante | `day` · `year` |

### `calendar-day`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `state` | Variante | `hover` · `selected` · `default` · `disabled` · `hidden` |
| `color` | Variante | `foreground` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `showShadow` | Variante | `false` · `true` |

### `calendar-date`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `showMonthAndYearPickers` | Variante | `false` · `true` |
| `open` | Variante | `false` · `true` |

## Código

Componente: [`src/components/Calendar.tsx`](../../src/components/Calendar.tsx), basado en HeroUI `Calendar`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Calendar } from "@ds/components";
```
