---
nombre: Código de un solo uso
archivo: docs/components/input-otp.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Input OTP"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Código de un solo uso

> Define el campo de código de un solo uso dividido en casillas, con longitud configurable de 4 a 8 caracteres. Admite pegado del código completo y autocompletado desde el mensaje de texto. El error aparece como texto visible debajo de las casillas, no solo como color.

## Propósito
Campo de código de un solo uso dividido en casillas.

## Usar
- Verificación de código

## No usar
- Contraseñas

## Propiedades y variantes
- length · type (numeric · alphanumeric) · isInvalid

## Estados
- Default · Focus · Completo · Error

## Tokens
- border/default · focus/ring · action/danger

## Anatomía
Serie de casillas de un carácter, separador opcional y mensaje de estado.

## Comportamiento
Longitud configurable de 4 a 8 dígitos; pegado del código completo en el primer campo.

## Accesibilidad
Un campo por dígito con autocomplete one-time-code. Flechas y Backspace se mueven entre casillas. Longitud anunciada en el label.

## Ejemplo de uso
Código de verificación de seis dígitos enviado por correo.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir longitud y tipo
- No puede: pedir contraseñas
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Input OTP`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `5th` | Boolean | — |
| `6th` | Boolean | — |
| `7th` | Boolean | — |
| `8th` | Boolean | — |
| `Description` | Boolean | — |
| `variant` | Variante | `flat` · `faded` · `bordered` · `underlined` |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |

### `input-otp-field`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Instance` | Instance Swap | — |
| `state` | Variante | `default` · `selected` · `filled` |
| `variant` | Variante | `flat` · `faded` · `bordered` · `underlined` |
| `size` | Variante | `sm` · `md` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |

## Código

Componente: [`src/components/InputOtp.tsx`](../../src/components/InputOtp.tsx), basado en HeroUI `InputOtp`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { InputOtp } from "@ds/components";
```
