---
nombre: Divisor
archivo: docs/components/divider.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Divider"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Divisor

> Define la línea separadora horizontal o vertical que ordena bloques de contenido, con espacio definido por la escala de espaciado. Es decorativa y no reemplaza encabezados. Opcionalmente puede incluir una etiqueta centrada que nombre la sección que separa.

## Propósito
Línea separadora horizontal o vertical entre bloques.

## Usar
- Separar secciones

## No usar
- Separar cada elemento de una lista

## Propiedades y variantes
- orientation (horizontal · vertical)

## Estados
- Default

## Tokens
- border/default

## Anatomía
Línea horizontal o vertical con espacio definido por la escala space.

## Comportamiento
Orientación horizontal y vertical; opción de etiqueta centrada.

## Accesibilidad
Separador con role separator cuando aporta estructura; decorativo con aria-hidden. No se enfoca.

## Ejemplo de uso
Separador con etiqueta 'Datos de contacto' entre bloques de un formulario.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir orientación
- No puede: cambiar el grosor fuera de la escala
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Divider`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `orientation` | Variante | `horizontal` · `vertical` |

## Código

Componente: [`src/components/Divider.tsx`](../../src/components/Divider.tsx), basado en HeroUI `Divider`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Divider } from "@ds/components";
```
