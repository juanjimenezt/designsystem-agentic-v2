---
nombre: Código
archivo: docs/components/code.md
nivel: molécula
version: 1.0.0
estado: borrador
fuente: Figma · página "Code"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Código

> Define el bloque de código con resaltado de sintaxis, etiqueta de lenguaje y botón de copiar. Usa tipografía monoespaciada y mantiene contraste suficiente para leerlo. Úsalo para fragmentos de configuración o de implementación que el usuario necesita copiar sin errores.

## Propósito
Bloque de código con resaltado y botón de copiar.

## Usar
- Ejemplos técnicos

## No usar
- Texto normal dentro de código

## Propiedades y variantes
- language · hideCopyButton

## Estados
- Default · Copiado

## Tokens
- surface/muted · text/primary

## Anatomía
Bloque de código con etiqueta de lenguaje, botón de copiar y numeración opcional.

## Comportamiento
Tipografía monoespaciada; resaltado de sintaxis y desplazamiento horizontal interno.

## Accesibilidad
Bloque pre con code y lenguaje declarado. Botón de copiar con aria-label y confirmación anunciada con aria-live.

## Ejemplo de uso
Fragmento de configuración en JSON con botón de copiar.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir lenguaje
- No puede: ocultar la etiqueta de idioma
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Code`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `children` | Text | — |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `size` | Variante | `md` · `sm` · `lg` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` · `full` |

## Código

Componente: [`src/components/Code.tsx`](../../src/components/Code.tsx), basado en HeroUI `Code`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Code } from "@ds/components";
```
