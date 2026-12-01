---
nombre: Marca
archivo: docs/foundations/marca.md
nivel: fundamento
version: 1.0.0
estado: borrador
fuente: Figma · página "Brand"
referencia: CHAPCX-258 · Estándar y gobernanza de DS
---

# Marca

> Presenta el logotipo e isotipo del sistema adaptados a la paleta de PPM, en versión clara y oscura. Sirve como referencia de identidad para portadas y encabezados. Usa siempre las versiones oficiales, respeta sus áreas de protección y no las recolorees fuera de la paleta aprobada.

## Propósito
Logotipos e isotipos de HeroUI adaptados a la paleta de PPM, en versión clara y oscura.

## Usar
- Versión clara en fondos claros y oscura en fondos oscuros

## No usar
- Estirar, recolorear o recortar el logo

## Propiedades y variantes
- Logo claro · logo oscuro · isotipo

## Tokens
- brand/500 · neutral/900

## Anatomía
Escala brand de 50 a 900 y su uso como color de acción y de énfasis.

## Comportamiento
brand/50 se usa como fondo de páginas y secciones; brand/500 y superiores para acciones y texto de énfasis.

## Accesibilidad
Nunca transmitas estado solo con color de marca; acompaña con texto o icono.

## Ejemplo de uso
Un fondo de sección usa color/brand/50 y el botón primario usa action/primary.

## Contenido y responsive
- Contenido: textos breves y específicos, en español, sin términos genéricos.
- Responsive: en móvil ocupa el ancho completo y conserva el orden de lectura.

## Límites para la IA
- Puede: elegir la variante según el fondo
- No puede: crear variantes de marca nuevas
- Nunca: inventar módulos, valores o tokens fuera del catálogo; usar hex o px sueltos cuando existe un token.

## Antes de editar
Usa los archivos del componente; no reconstruyas el logo.
