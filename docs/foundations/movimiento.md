---
nombre: Movimiento
archivo: docs/foundations/movimiento.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Motion"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Movimiento

> Define las duraciones y curvas de animación para transiciones de interfaz, en tres velocidades según la interacción. Las animaciones deben respetar la preferencia de movimiento reducido del usuario. Úsala para decidir cuánto debe durar y cómo debe moverse un cambio de estado.

## Propósito
Duraciones y curvas para transiciones de interfaz, en tres velocidades.

## Usar
- fast para hover
- base para apertura

## No usar
- Duraciones mayores a slow

## Propiedades y variantes
- motion/duration fast · base · slow

## Tokens
- motion/duration/*

## Anatomía
Duraciones y curvas de easing (motion/*) para transiciones y animaciones.

## Comportamiento
Duraciones cortas para respuesta a interacción (100 a 200 ms) y más largas solo para cambios de contenido.

## Accesibilidad
Respeta prefers-reduced-motion: reemplaza desplazamientos por cambios de opacidad o elimina la animación.

## Ejemplo de uso
Un acordeón abre con motion/duration/base.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir la duración por acción
- No puede: crear curvas nuevas
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Transiciones cortas; no animes sin función.
