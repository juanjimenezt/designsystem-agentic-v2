---
nombre: Notificación
archivo: docs/components/toast.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Toast"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Notificación

> Define la notificación temporal que confirma una acción o informa un error sin interrumpir el flujo. Aparece en una esquina y desaparece tras unos segundos. No debe contener acciones críticas ni información que el usuario necesite conservar; para eso usa Alert.

## Propósito
Notificación temporal de confirmación o error.

## Usar
- Confirmar acciones

## No usar
- Errores que requieren atención (usa Alert)

## Propiedades y variantes
- color · title · description · timeout

## Estados
- Visible · Descartado

## Tokens
- feedback/*-surface · feedback/*-text

## Anatomía
Mensaje breve, icono de severidad, acción opcional y botón de cierre.

## Comportamiento
Aparece en una esquina y desaparece tras unos segundos; no contiene acciones críticas.

## Accesibilidad
Rol status con aria-live polite. Persiste si contiene acción pendiente. El botón de cierre se alcanza con Tab.

## Ejemplo de uso
Confirmación 'Cambios guardados' tras editar un perfil.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir color y duración
- No puede: ocultar errores críticos
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Toast`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |

### `toast-composition`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `description` | Text | — |
| `showAction` | Boolean | — |
| `showIcon` | Boolean | — |
| `title` | Text | — |
| `showTitle` | Boolean | — |
| `showDescription` | Boolean | — |
| `showClose` | Boolean | — |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |

### `toast-icon`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Icon` | Instance Swap | — |
| `color` | Variante | `Default` · `primary` · `secondary` · `success` · `warning` · `danger` |

## Código

Componente: [`src/components/Toast.tsx`](../../src/components/Toast.tsx), basado en HeroUI `Toast`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Toast } from "@ds/components";
```
