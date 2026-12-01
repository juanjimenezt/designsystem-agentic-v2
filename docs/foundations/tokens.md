---
nombre: Tokens
archivo: docs/foundations/tokens.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Tokens"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Tokens

> Muestra la capa de variables que conecta los valores primitivos con los semánticos y con los componentes. Es la fuente única de decisiones visuales del sistema: cualquier color, espacio, radio o tipografía debe salir de aquí. Consulta esta página para saber qué token usar antes de escribir un valor a mano.

## Propósito
Capa de variables que conecta primitivos, semánticos y componentes. Es la fuente única de valores del sistema.

## Usar
- Referenciar variables, nunca valores fijos

## No usar
- Hardcodear hex, px o fuentes en componentes

## Propiedades y variantes
- Core (valores) · Semantic (intención por modo)

## Tokens
- Core/* · Semantic/*

## Anatomía
Tabla de tokens de espaciado, radio, tipografía y movimiento que los demás componentes consumen.

## Comportamiento
Los tokens se referencian por nombre; cambiar un valor en Core se propaga a todo el archivo.

## Accesibilidad
Los tamaños de texto deben conservar el escalado del navegador; no fijar tamaños en píxeles para texto.

## Ejemplo de uso
Para separar tarjetas usa space/4 o space/6 según la densidad, no un número libre.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: consultar qué variable usar
- No puede: renombrar variables existentes
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Crea primero el primitivo y después el semántico.
