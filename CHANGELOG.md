# Changelog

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
