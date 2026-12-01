---
nombre: Elevación
archivo: docs/foundations/elevacion.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Elevation"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Elevación

> Establece tres niveles de sombra para indicar profundidad entre superficies y elementos superpuestos, como menús, popovers y notificaciones. Las tarjetas en reposo usan borde y no sombra. Consulta esta página para decidir qué nivel corresponde a cada elemento flotante.

## Propósito
Sombras en tres niveles para indicar profundidad entre superficies y superposiciones.

## Usar
- sm para tarjetas
- md para menús
- lg para modales

## No usar
- Sombras personalizadas

## Propiedades y variantes
- elevation/sm · md · lg

## Tokens
- elevation/sm · md · lg

## Anatomía
Niveles de sombra y capa de superficie para jerarquizar elementos flotantes.

## Comportamiento
Solo los elementos superpuestos (menús, popovers, toasts) usan sombra; las tarjetas en reposo usan borde.

## Accesibilidad
La sombra no reemplaza al borde en controles; asegura contraste del borde en modo oscuro.

## Ejemplo de uso
Menú desplegable con nivel de elevación alto y borde border/default.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir el nivel de elevación
- No puede: crear sombras nuevas
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Usa elevación solo para superposiciones, no como decoración.
