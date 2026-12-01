---
nombre: Tecla
archivo: docs/components/kbd.md
nivel: átomo
version: 1.0.0
estado: borrador
fuente: Figma · página "Kbd"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Tecla

> Define la representación visual de una tecla o combinación de teclas, en tipografía monoespaciada dentro de un contenedor pequeño. Se usa para mostrar atajos de teclado junto a la acción que disparan. El atajo siempre debe tener también un control visible equivalente.

## Propósito
Representación visual de una tecla de teclado.

## Usar
- Atajos de teclado

## No usar
- Texto decorativo

## Propiedades y variantes
- keys

## Estados
- Default

## Tokens
- surface/muted · border/default · text/primary

## Anatomía
Tecla o combinación de teclas en un contenedor pequeño con tipografía monoespaciada.

## Comportamiento
Muestra atajos de teclado; combina varias teclas con separador.

## Accesibilidad
Texto legible por lectores de pantalla. El atajo debe existir también en un control visible.

## Ejemplo de uso
Atajo 'Ctrl + K' junto al buscador global.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir teclas
- No puede: usar como botón
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Kbd`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `children` | Text | — |
| `keys` | Variante | `capslock` · `command` · `ctrl` · `delete` · `down` · `end` · `enter` · `escape` · `help` · `home` · `left` · `option` · `pagedown` · `pageup` · `right` · `shift` · `space` · `tab` · `up` |

## Código

Componente: [`src/components/Kbd.tsx`](../../src/components/Kbd.tsx), basado en HeroUI `Kbd`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Kbd } from "@ds/components";
```
