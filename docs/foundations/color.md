---
nombre: Color
archivo: docs/foundations/color.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Color"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Color

> Describe la paleta en dos capas: primitivos con los valores en bruto y semánticos que expresan la intención de cada color, como texto, superficie, acción o estado. Los componentes solo consumen tokens semánticos. Esta página es la referencia para elegir colores y verificar pares de contraste.

## Propósito
La paleta en dos capas: primitivos con los valores en bruto y semánticos con la intención de uso. Los componentes solo usan semánticos, y cada par de texto y fondo aprobado cumple contraste AA.

## Usar
- Semánticos para colores de interfaz

## No usar
- Primitivos directos en componentes

## Propiedades y variantes
- brand · neutral · danger · success · warning · semánticos light y dark

## Tokens
- Core/color/* · Semantic/*

## Anatomía
Paleta Core (marca, neutros, feedback) y su mapa semántico (surface, text, border, action, feedback, focus).

## Comportamiento
Los componentes usan siempre tokens semánticos; los valores Core solo se referencian desde el mapa semántico.

## Accesibilidad
Pares texto y fondo con contraste mínimo 4.5:1; focus/ring con contraste 3:1 frente al fondo.

## Ejemplo de uso
Texto secundario sobre tarjeta: text/secondary sobre surface/default.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: consultar qué semántico usar
- No puede: crear primitivos sin aprobación
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Todo color nuevo entra primero como primitivo.
