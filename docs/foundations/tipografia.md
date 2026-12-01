---
nombre: Tipografía
archivo: docs/foundations/tipografia.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Typography"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Tipografía

> Define la familia Inter y su escala de tamaños, pesos y alturas de línea según el rol de cada texto: títulos, cuerpo, etiquetas y descripciones. Los estilos se aplican por nombre y no con valores sueltos. Úsala para decidir la jerarquía tipográfica de cualquier pantalla.

## Propósito
Familia Inter con escala de tamaños, pesos y alturas de línea por rol de uso.

## Usar
- Usar type/* según el rol del texto

## No usar
- Otra familia distinta a Inter
- Tamaños fuera de la escala

## Propiedades y variantes
- Inter · type/display a type/caption · pesos 400, 500, 600

## Tokens
- font-size/* · line-height/*

## Anatomía
Familia Inter, escala de estilos type/display, h1 a h3, body, label, caption y tamaños de la colección font-size.

## Comportamiento
Los estilos se aplican por nombre; no combines estilos con tamaños sueltos.

## Accesibilidad
Mantén una línea de lectura entre 45 y 75 caracteres y altura de línea de al menos 1.5 en cuerpo.

## Ejemplo de uso
Título de sección: h2; descripción de apoyo: body; etiqueta de campo: label.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir el estilo por rol
- No puede: crear estilos sin aprobación
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Ajusta la jerarquía por rol; no crees tamaños nuevos.
