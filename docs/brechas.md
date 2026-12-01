---
nombre: Brechas conocidas
archivo: docs/brechas.md
nivel: gobernanza
fuente: exportación desde Figma del 2026-12-01
---

# Brechas conocidas del DS

Diferencias entre lo que pide la [Gobernanza v0.4](governance.md) y lo que tiene el DS, detectadas al exportar el archivo de Figma. Son **brechas conocidas**: el agente aplica el tratamiento indicado y las reporta agrupadas con referencia a este archivo, no como hallazgos nuevos.

Lo que debe corregirse se corrige **en Figma** (la fuente) y luego se vuelve a exportar. Ningún agente corrige el DS por su cuenta (Regla 2).

| ID | Tipo | Dónde | Qué hace el agente / el repo | Qué debe corregir el equipo | Peso |
| --- | --- | --- | --- | --- | --- |
| B-01 | Token sin definir | `color=secondary` en Button, Chip, Badge, Alert y más | El tema hereda el color `secondary` que trae HeroUI (valor heredado del componente, escalera paso 3) | Crear la escala `color/secondary/*` en Core y el rol en Semantic, o retirar `secondary` del catálogo | Alto |
| B-02 | Inconsistencia entre fuentes | Ficha de Radios | La ficha de Figma nombra `radius/small`, `radius/medium`, `radius/large` y "full (1000)". El repo usa los tokens reales: `radius/sm`, `md`, `lg` y `full` = 9999 | Corregir el texto de la ficha en Figma | Medio |
| B-03 | Inconsistencia entre fuentes | Ficha de Movimiento | La ficha menciona `motion/duration/medium` y una "curva standard" que no existen. El repo usa `motion/duration/base` y no define curvas | Corregir el ejemplo o crear los tokens de easing | Medio |
| B-04 | Inconsistencia entre fuentes | Fichas de Espaciado | La ficha dice `space/0 a space/64`; la escala real llega a `space/16` (64 px). El repo usa la escala real | Corregir el texto en Figma | Medio |
| B-05 | Token sin definir | Tipografía y Layout | Las fichas citan `line-height/*` y `layout/*`, que no existen como variables. La altura de línea va en los estilos `type/*`; el layout no tiene tokens | Crear los tokens o quitarlos de las fichas | Medio |
| B-06 | Nomenclatura inconsistente | Tab (`Color=primaty`), Spinner (`laberColor`), Tabs (`Color` vs `color`) | El código usa los nombres correctos de HeroUI | Corregir los nombres de las propiedades en Figma | Medio |
| B-07 | Componente ausente | Carousel | HeroUI no lo trae y el DS no lo define en código: `src/components/Carousel.tsx` solo muestra un marcador PENDIENTE | Definir el componente en código o retirarlo del catálogo | Alto |
| B-08 | Componente ausente | Modal / Dialog, Dropdown / Menu, Textarea, Navbar | No existen en el catálogo. Los anti-patrones mencionan "un diálogo" | Agregar al menos Modal/Dialog al catálogo de Figma | Alto |
| B-09 | Variante ausente | Input, Select y Number Input solo tienen `size=sm\|lg` en Figma | El código no acepta `md` y usa `sm` por defecto | Confirmar si `md` debe existir y agregarlo en Figma | Bajo |
| B-10 | Contenido faltante | Bienvenida | El nombre del producto sigue como `[Nombre del producto]` y la versión como `[0.1.0]` | Completar ambos en Figma | Medio |
| B-11 | Inconsistencia entre fuentes | Ficha de Button | La ficha describe variantes "primary, secondary, ghost y danger", pero en Figma `primary` y `danger` son **colores** y `variant` es `solid · bordered · light · flat · faded · shadow · ghost` | Alinear el texto de la ficha con las propiedades del componente | Medio |
| B-12 | Estados no documentados | Button y otros interactivos | Los estados (hover, focus, disabled, loading) están documentados en las fichas, pero no como propiedad `state` en las variantes de Figma. El código usa los estados que trae HeroUI | Opcional: modelar los estados como variante | Bajo |
| B-13 | Inconsistencia entre fuentes | Página Color | La Introducción dice "se exporta a foundations.md · Color y tokens.md"; la ficha dice `foundations/color.md`. El repo usa `docs/foundations/color.md` | Unificar el destino en Figma | Bajo |
| B-14 | Ficha incompleta | Slots "Vista previa" / "Swatches" de casi todas las páginas | Siguen con el texto "Coloca aquí la documentación visual necesaria" | Completar o retirar los slots vacíos | Bajo |
| B-15 | Colecciones sin migrar | Variables `Primitives` y `Tokens` (heredadas de HeroUI) | El repo solo exporta `Core` y `Semantic` | Reconectar los componentes y retirar las colecciones heredadas | Medio |
