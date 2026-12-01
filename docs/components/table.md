---
nombre: Tabla
archivo: docs/components/table.md
nivel: organismo
version: 1.0.0
estado: borrador
fuente: Figma · página "Table"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Tabla

> Define la tabla de datos con encabezados, filas, orden por columna, selección y paginación. Admite estados vacío, cargando y error. Es el componente de referencia para mostrar y comparar datos; las columnas se marcan como encabezados y el orden se anuncia con aria-sort.

## Propósito
Tabla de datos con encabezados, orden y selección.

## Usar
- Datos comparables

## No usar
- Maquetación de página

## Propiedades y variantes
- selectionMode · sortable · striped · isHeaderSticky

## Estados
- Default · Hover · Selected · Ordenado

## Tokens
- surface/default · border/default · surface/muted

## Anatomía
Encabezado, filas, celdas, orden por columna, selección y paginación.

## Comportamiento
Filas seleccionables, columnas ordenables, estados vacío, cargando y error.

## Accesibilidad
Tabla con caption o aria-label. Encabezados th con scope. Orden con aria-sort. Selección con checkbox por fila y casilla global. Scroll horizontal con foco visible.

## Ejemplo de uso
Tabla de transacciones con orden por fecha y paginación de 20 filas.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir selección y orden
- No puede: mostrar datos sin encabezado
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Catálogo en Figma

### `Table`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `ShowHeader` | Boolean | — |
| `Row 1…10` | Boolean | — |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `radius` | Variante | `none` · `sm` · `md` · `lg` |
| `shadow` | Variante | `sm` · `md` · `lg` · `none` |
| `isWrapped` | Variante | `on` · `off` |
| `sortableMode` | Variante | `off` · `ascending` · `descending` |
| `isSelectable` | Variante | `off` · `on` |
| `isEmpty` | Variante | `off` · `on` |

### `TableRow`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `R_Column Start…End` | Boolean | — |
| `SelectionMode` | Boolean | — |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `isSelected` | Variante | `off` · `on` |
| `isStriped` | Variante | `off` · `on` |
| `selectable` | Variante | `on` · `off` |
| `isDisabled` | Variante | `off` · `on` |

### `TableHeader`

| Propiedad | Tipo | Valores |
| --- | --- | --- |
| `Header Text` | Instance Swap | — |
| `H_Column Start…End` | Boolean | — |
| `color` | Variante | `default` · `primary` · `secondary` · `success` · `warning` · `danger` |
| `isSelected` | Variante | `off` · `on` |
| `allSelected` | Variante | `off` · `on` |

## Código

Componente: [`src/components/Table.tsx`](../../src/components/Table.tsx), basado en HeroUI `Table`. Solo acepta los valores del catálogo de Figma y no acepta `className` ni `style` (Regla 6 de la gobernanza).

```tsx
import { Table } from "@ds/components";
```
