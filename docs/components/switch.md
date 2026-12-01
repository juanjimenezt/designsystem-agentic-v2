---
nombre: Interruptor
archivo: docs/components/switch.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Switch"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Interruptor

> Define el interruptor para activar o desactivar una opción con efecto inmediato. Su etiqueta describe el estado activo, no la acción. No lo uses para confirmar envíos de formularios: para eso se usa un Button.

## Propósito
Interruptor de activación inmediata de una opción.

## Usar
- Activar o desactivar

## No usar
- Enviar formularios

## Propiedades y variantes
- size · color · isSelected · isDisabled

## Estados
- Default · Hover · Selected · Focus · Disabled

## Tokens
- action/primary · border/strong

## Anatomía
Pista, pulgar y etiqueta que describe el efecto del ajuste.

## Comportamiento
Estados off, on, disabled y focus. Cambia un ajuste de forma inmediata.

## Accesibilidad
Rol switch con aria-checked. Espacio o Enter alternan. La etiqueta describe el ajuste, no el estado.

## Ejemplo de uso
Activar notificaciones por correo, con etiqueta 'Recibir notificaciones'.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir tamaño y color
- No puede: usar para enviar datos
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Switch`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Label` | Text | — |
| `thumbIcon` | Instance Swap | — |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `md` · `lg` |
| `isDisabled` | Variante | `true` · `false` |
| `isSelected` | Variante | `false` · `true` |
| `icon` | Variante | `false` · `true` |
| `showLabel` | Variante | `false` · `true` |

## Código

Componente: [`src/components/Switch.tsx`](../../src/components/Switch.tsx), basado en HeroUI `Switch`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Switch } from "@ds/components";
```
