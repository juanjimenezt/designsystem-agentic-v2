---
nombre: Alerta
archivo: docs/components/alert.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Alert"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Alerta

> Define el mensaje de estado en línea que informa sobre éxito, advertencia, error o información, con icono, título, descripción y acción opcional. Aparece dentro del flujo de la página y se anuncia a lectores de pantalla cuando surge por una acción. No uses solo color para indicar la severidad.

## Propósito
Mensaje de estado que informa sobre éxito, advertencia, error o información.

## Usar
- Feedback persistente dentro de la vista

## No usar
- Mensajes temporales (usa Toast)

## Propiedades y variantes
- color (default · primary · success · warning · danger) · variant (solid · bordered · flat)

## Estados
- Visible · Descartable

## Tokens
- feedback/*-surface · feedback/*-text

## Anatomía
Icono de severidad, título, descripción y acción opcional.

## Comportamiento
Variantes info, success, warning y danger. Puede cerrarse o persistir.

## Accesibilidad
Rol alert para avisos urgentes o status para informativos. El cierre es un botón con aria-label Cerrar. No dependas solo del color.

## Ejemplo de uso
Aviso de saldo insuficiente con variante warning y acción 'Recargar'.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir color según el tipo de mensaje
- No puede: crear colores nuevos
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Alert`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |

### `alert-composition`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `description` | Text | — |
| `showClose` | Boolean | — |
| `showIcon` | Boolean | — |
| `icon` | Instance Swap | — |
| `title` | Text | — |
| `showTitle` | Boolean | — |
| `showDescription` | Boolean | — |
| `showActions` | Boolean | — |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |

## Código

Componente: [`src/components/Alert.tsx`](../../src/components/Alert.tsx), basado en HeroUI `Alert`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Alert } from "@ds/components";
```
