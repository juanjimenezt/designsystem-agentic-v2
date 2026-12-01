# DS Agéntico · capa de lectura para IA

Design system **DS Agéntico (test v3)** exportado desde Figma para que un agente de IA pueda prototipar con él sin inventar decisiones de diseño.

- **Fuente única:** el archivo de Figma [DS Agéntico test v3](https://www.figma.com/design/u2WqrRjBdNMN9jYRlr7Cee/DS-Agentico-test---v3). Este repo se genera en una sola dirección desde Figma: no se edita a mano.
- **Base de código:** React + [HeroUI v2](https://www.heroui.com) + Tailwind CSS v4.
- **Sitio de documentación:** https://juanjimenezt.github.io/designsystem-agentic-v2/ (se publica solo con cada push a `main`).
- **Estado:** en construcción por fases (ver CHANGELOG.md).

## Para agentes de IA

Lee [AGENTS.md](AGENTS.md). Las reglas que el agente respeta siempre están en [docs/governance.md](docs/governance.md) (Gobernanza v0.4 del chapter) y las brechas ya conocidas del DS en [docs/brechas.md](docs/brechas.md).

## Estructura

| Carpeta | Qué contiene |
| --- | --- |
| `docs/` | Lineamientos en Markdown: foundations y fichas de componentes. Empieza por [docs/README.md](docs/README.md). |
| `tokens/` | `tokens.json` (formato W3C, Core + Semantic light/dark) y `tokens.css` generado. |
| `catalog/` | `components.json`: catálogo de componentes con sus propiedades de Figma. |
| `src/components/` | Un componente React por ficha, limitado a los valores del catálogo. |
| `src/theme/` | Tema de HeroUI construido desde los tokens. |
| `src/demo/` | Página de ejemplo hecha solo con componentes del DS. |
| `src/site/` | Sitio de documentación para GitHub Pages: lee `docs/`, `tokens/` y `catalog/` y muestra ejemplos vivos. |

## Demo

Página de ejemplo en `src/demo/`, hecha solo con componentes y tokens del DS (datos de ejemplo).

| Light | Dark |
| --- | --- |
| ![Demo en modo claro](docs/assets/demo-light.png) | ![Demo en modo oscuro](docs/assets/demo-dark.png) |

## Uso

```bash
npm install
npm run dev        # sitio de documentación en http://localhost:5173 (la demo está en #/demo)
npm run build      # tokens + typecheck + build
npm run check:tokens  # verifica que no haya colores literales en src/
```
