---
nombre: Radios
archivo: docs/foundations/radios.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Radius"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Radios

> Define la escala de esquinas redondeadas para controles, tarjetas, chips y contenedores. Cada tamaño de contenedor tiene su radio de referencia para que las formas sean coherentes en todo el sistema. Úsala para elegir el radio correcto sin inventar valores.

## Propósito
Escala de esquinas redondeadas para controles, tarjetas y contenedores.

## Usar
- radius/md para controles
- radius/lg para tarjetas

## No usar
- Esquinas con valores fuera de la escala

## Propiedades y variantes
- none · sm · md · lg · xl · full

## Tokens
- radius/none a radius/full

## Anatomía
Escala radius/* desde 0 hasta full (9999) para esquinas de controles, tarjetas y chips.

## Comportamiento
El radio se elige por tamaño de contenedor: controles pequeños con radius/sm o radius/md, tarjetas con radius/lg.

## Accesibilidad
Los radios no comunican estado; no uses radios distintos para diferenciar errores o éxito.

## Ejemplo de uso
Chip con radius/full; tarjeta de contenido con radius/lg.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir el radio por tipo de elemento
- No puede: cambiar radios de componentes existentes
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Los radios de componentes se mantienen; no cambies valores.
