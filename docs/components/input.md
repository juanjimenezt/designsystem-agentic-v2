---
nombre: Campo
archivo: docs/components/input.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Input"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Campo

> Define el campo de texto con etiqueta visible, descripción de ayuda y mensaje de validación. Admite estados default, hover, focus, filled, disabled, invalid y readOnly. Úsalo para capturar texto libre; si la respuesta pertenece a un conjunto cerrado, prefiere Select o Radio.

## Propósito
Campo de texto con etiqueta, descripción y validación.

## Usar
- Captura de texto corto

## No usar
- Textos largos (usa un área de texto)

## Propiedades y variantes
- variant (flat · bordered · faded · underlined) · size · label · isRequired · isInvalid · errorMessage

## Estados
- Default · Focus · Error · Disabled

## Tokens
- border/default · focus/ring · action/danger · surface/default

## Anatomía
Etiqueta, contenedor, valor, texto de ayuda y mensaje de error.

## Comportamiento
Estados default, hover, focus, filled, disabled, invalid y readOnly. Prefijo o sufijo opcional.

## Accesibilidad
Etiqueta asociada con label for. Error con aria-invalid y aria-describedby apuntando al mensaje. Tab para moverse; no uses placeholder como etiqueta.

## Ejemplo de uso
Campo 'Correo electrónico' con texto de ayuda y estado invalid al enviar.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir variante y estado
- No puede: cambiar colores de focus
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Input`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `isRequired` | Boolean | — |
| `descriptionText` | Text | — |
| `withDescription` | Boolean | — |
| `startContent` | Boolean | — |
| `endContent` | Boolean | — |
| `contentText` | Text | — |
| `labelText` | Text | — |
| `placeholderText` | Text | — |
| `hasContent` | Boolean | — |
| `hasPlaceholder` | Boolean | — |
| `labelPlacement` | Variante | `inside` · `outside` · `outside-left` |
| `hovered` | Variante | `off` · `on` |
| `variant` | Variante | `flat` · `faded` · `bordered` · `underlined` |
| `color` | Variante | `default` · `primary` · `success` · `warning` · `danger` |
| `size` | Variante | `sm` · `lg` |
| `radius` | Variante | `none` · `md` · `full` |
| `selected` | Variante | `off` · `on` |

## Código

Componente: [`src/components/Input.tsx`](../../src/components/Input.tsx), basado en HeroUI `Input`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Input } from "@ds/components";
```
