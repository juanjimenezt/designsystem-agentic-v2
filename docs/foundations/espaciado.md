---
nombre: Espaciado
archivo: docs/foundations/espaciado.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Spacing"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Espaciado

> Establece la escala de espacios en base 4 para márgenes, paddings y separaciones entre elementos. Todo espacio entre componentes debe salir de esta escala para mantener un ritmo visual consistente. Consulta esta página antes de definir cualquier distancia en un diseño.

## Propósito
Escala de espacios en base 4 para márgenes, paddings y separaciones entre elementos.

## Usar
- Usar space/* para padding y gap

## No usar
- Valores arbitrarios como 13px o 22px

## Propiedades y variantes
- space/0 a space/16 · base 4

## Tokens
- space/0 a space/16

## Anatomía
Escala de espacios space/* usada para padding, gap y márgenes entre bloques.

## Comportamiento
Usa múltiplos de la escala; no mezcles espacios arbitrarios dentro de un mismo grupo.

## Accesibilidad
El espaciado no debe ser el único medio para separar grupos relacionados; apóyate en títulos.

## Ejemplo de uso
Padding interno de tarjeta: space/6; gap entre campos de un formulario: space/3.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: sugerir el token más cercano
- No puede: añadir pasos nuevos a la escala
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Usa solo valores de la escala.
