---
nombre: Iconografía
archivo: docs/foundations/iconografia.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Iconography"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Iconografía

> Presenta la biblioteca de iconos en tamaños 16, 20, 24 y 32 px, con trazo y color heredados del texto primario. Los iconos acompañan al texto y, en controles solo icono, requieren una etiqueta accesible. Úsala para elegir el icono correcto y su tamaño dentro de cada componente.

## Propósito
Biblioteca de iconos en tamaños 16, 20, 24 y 32 px, con trazo de texto primario.

## Usar
- Tamaño 20 o 24 en controles

## No usar
- Mezclar estilos de trazo
- Iconos con color fijo

## Propiedades y variantes
- Tamaños 16 · 20 · 24 · 32 · trazo text/primary

## Tokens
- text/primary · size 16 a 32

## Anatomía
Set de iconos, tamaños de 16, 20 y 24 px, y color heredado del texto o del token de acción.

## Comportamiento
El icono acompaña al texto; en controles solo-icono debe existir etiqueta accesible.

## Accesibilidad
Todo icono informativo necesita nombre accesible; los decorativos se ocultan a lectores de pantalla.

## Ejemplo de uso
Icono de búsqueda de 20 px dentro de un campo, con color text/muted.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir icono por significado
- No puede: crear iconos fuera del catálogo
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Usa el icono del catálogo; no dibujes iconos nuevos sin revisión.
