---
nombre: Overview
archivo: docs/overview.md
nivel: contexto
fuente: Figma · página "Bienvenida"
---

# Overview

Design system optimizado para prototipar con agentes de IA. Antes de diseñar, lee la ficha del componente que vas a usar y las de Foundations.

| Campo | Valor |
| --- | --- |
| Producto | `[Nombre del producto]` · **por definir en Figma** (ver [brechas.md](brechas.md), B-10) |
| Versión del DS | `[0.1.0]` · por confirmar en Figma |
| Responsable del DS | Juan Jimenez |
| Tipo de producto | Transaccional |
| Última modificación en Figma | 17/11/2026 |
| Exportado a este repo | 01/12/2026 |
| Base de componentes | HeroUI v2, adaptado a la paleta de PPM |
| Tipografía | Inter |

## Regla para agentes de IA

Antes de proponer cambios, lee las fichas de Foundations y la del componente que vas a usar. Los límites de cada ficha son obligatorios. Las reglas generales están en [governance.md](governance.md) (Gobernanza v0.4 del chapter).

## Mapa del archivo de Figma

| Sección | Páginas |
| --- | --- |
| Inicio | Bienvenida · Gobernanza (copia de referencia) · Theme |
| 01 · Foundations | Tokens · Brand · Color · Typography · Spacing · Radius · Elevation · Motion · Layout & Grid · Iconography |
| 02 · Átomos | Button · Link · Input · Number Input · Select · Checkbox · Radio · Switch · Avatar · Badge · Chip · Spinner · Divider · Kbd |
| 03 · Moléculas | Alert · Toast · Tabs · Accordion · Card · Carousel · Avatar Group · ButtonGroup · Checkbox Group · Input OTP · Calendar · Progress · Slider · Tooltip · Code · User |
| 04 · Organismos | Table |
| Misc | Anti-patrones · Figma Components · Icons |

Cada página de Figma tiene una **Introducción** (qué contiene, a qué archivo se exporta y qué revisar antes de editar) y una **Ficha contextual** en Markdown. Este repo es la exportación de esas fichas.

## Principios con consecuencia

| Principio | Consecuencia |
| --- | --- |
| Accesibilidad antes que estética | Si una solución no cumple WCAG 2.2 AA, no se publica aunque se vea bien: el cambio se rechaza en revisión. |
| Intención antes que valor | Los componentes expresan un rol semántico, no un color: cambiar el tema no obliga a tocar componentes. |
| Propuesta, no ejecución | El agente propone y una persona aprueba: ningún cambio estructural se aplica sin aprobación explícita. |
| Trazabilidad por token | Cada valor visual se rastrea a un token: un cambio de marca se hace en Core sin reescribir componentes. |
