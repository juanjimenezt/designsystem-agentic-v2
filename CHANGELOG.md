# Changelog

## 0.2.0 · 2026-12-01 · Sitio en GitHub Pages

- Sitio de documentación (`src/site/`): muestra todos los Markdown del repo, vistas visuales de color, espaciado, radios, tipografía, elevación y movimiento desde los tokens, un ejemplo vivo de cada componente, la demo y enlaces a cada página del archivo de Figma.
- Workflow `.github/workflows/pages.yml`: verifica tokens, compila y publica en GitHub Pages con cada push a `main`.

## 0.1.2 · 2026-12-01 · Fase 3

- Tema dark: la escala de cada color se invierte (50 ↔ 900) para que encabezados de tabla, alertas y barras de progreso tengan contraste en modo oscuro.
- Capturas de la demo en light y dark en `docs/assets/`.
- Verificado: `npm run build` y `npm run check:tokens` sin errores.

## 0.1.1 · 2026-12-01 · Fase 2

- Gobernanza v0.4 del chapter en `docs/governance.md`.
- `AGENTS.md` con el orden de lectura y las reglas para escribir código; `CLAUDE.md` apunta a él.
- `docs/overview.md`, `docs/anti-patterns.md` y `docs/brechas.md` (15 brechas detectadas al exportar).

## 0.1.0 · 2026-12-01 · Fase 1

- Fichas de 11 foundations y 31 componentes exportadas desde Figma (`docs/`).
- Tokens Core y Semantic (light/dark) en `tokens/tokens.json` y `tokens/tokens.css`.
- Catálogo de componentes en `catalog/components.json`.
- 31 componentes React sobre HeroUI v2, limitados a los valores del catálogo de Figma. Carousel queda PENDIENTE.
- Tema de HeroUI y utilidades de Tailwind construidos desde los tokens.
