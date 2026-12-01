---
nombre: Tema
archivo: docs/foundations/tema.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Theme"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Tema

> Define cómo cambian los colores del sistema entre el modo claro y el oscuro. Cada modo asigna valores distintos a los mismos tokens semánticos, de modo que los componentes no necesitan saber en qué tema se muestran. Úsala para validar contraste y comportamiento en ambos temas antes de aprobar cualquier cambio visual.

## Propósito
Cómo se aplican los modos claro y oscuro a los tokens semánticos del sistema.

## Usar
- Usar semánticos para cualquier color de interfaz

## No usar
- Aplicar colores primitivos directamente

## Propiedades y variantes
- Modo claro · modo oscuro · Core y Semantic

## Tokens
- surface/* · text/* · action/*

## Anatomía
Fondo de página, superficie y texto sobre tema claro u oscuro; cada modo es un conjunto de tokens semánticos.

## Comportamiento
Los modos light y dark cambian solo valores de color de la colección Semantic; el resto de tokens no varía entre modos.

## Accesibilidad
Verifica contraste mínimo 4.5:1 para texto normal en ambos modos antes de publicar un tema.

## Ejemplo de uso
Un fondo de página usa surface/background en light y dark, nunca un valor hexadecimal directo.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: explicar el modo activo
- No puede: crear modos nuevos sin aprobación
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Todo cambio de modo se hace en Semantic, no en Core.
