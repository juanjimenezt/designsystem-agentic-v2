// Contenido del repo que muestra el sitio: se lee en tiempo de build desde los mismos archivos de docs/.
import catalog from "../../catalog/components.json";

export const FIGMA_FILE = "https://www.figma.com/design/u2WqrRjBdNMN9jYRlr7Cee/DS-Agentico-test---v3";
export const REPO = "https://github.com/juanjimenezt/designsystem-agentic-v2";

// Página de Figma de cada sección (id de la página → enlace directo).
const FIGMA_PAGES: Record<string, string> = {
  Bienvenida: "0:1", Gobernanza: "6485:2", Theme: "5:1194", Tokens: "6408:292", Brand: "19:6214", Color: "6408:293",
  Typography: "6408:294", Spacing: "6408:295", Radius: "6408:296", Elevation: "6408:297", Motion: "6408:298",
  "Layout & Grid": "6408:299", Iconography: "6408:300", Button: "3:14", Link: "3:36", Input: "3:34",
  "Number Input": "3606:776", Select: "1364:174", Checkbox: "636:299", Radio: "3:23", Switch: "3:33",
  Avatar: "489:17650", Badge: "696:52331", Chip: "3:24", Spinner: "2411:8712", Divider: "2584:48", Kbd: "519:25377",
  Alert: "3125:210", Toast: "3592:214", Tabs: "1356:1128", Accordion: "992:4194", Card: "3333:1640",
  Carousel: "3568:423", "Avatar Group": "2545:33395", ButtonGroup: "22:6236", "Checkbox Group": "673:6159",
  "Input OTP": "3369:214", Calendar: "4208:222", Progress: "1573:1538", Slider: "1118:8", Tooltip: "740:18259",
  Code: "3:31", User: "691:4394", Table: "515:15", "Anti-patrones": "6493:64034",
};
export const figmaLink = (page?: string) =>
  page && FIGMA_PAGES[page] ? `${FIGMA_FILE}?node-id=${FIGMA_PAGES[page].replace(":", "-")}` : FIGMA_FILE;

const raw = import.meta.glob(["/docs/**/*.md", "/README.md", "/AGENTS.md", "/CHANGELOG.md"], {
  query: "?raw", import: "default", eager: true,
}) as Record<string, string>;
export const assets = import.meta.glob("/docs/assets/*.png", { query: "?url", import: "default", eager: true }) as Record<string, string>;

export type Doc = { path: string; title: string; meta: Record<string, string>; body: string; figmaPage?: string };

const parse = (path: string, text: string): Doc => {
  const meta: Record<string, string> = {};
  let body = text;
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    body = text.slice(fm[0].length);
    for (const line of fm[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  const title = body.match(/^#\s+(.+)$/m)?.[1] ?? path;
  const figmaPage = meta.fuente?.match(/página "(.+)"/)?.[1];
  return { path, title, meta, body, figmaPage };
};

export const docs: Record<string, Doc> = Object.fromEntries(
  Object.entries(raw).map(([p, t]) => [p.slice(1), parse(p.slice(1), t)]),
);

export const components = catalog.components;

export type NavItem = { label: string; path: string };
export type NavGroup = { title: string; items: NavItem[] };

const foundationOrder = ["tema", "tokens", "marca", "color", "tipografia", "espaciado", "radios", "elevacion", "movimiento", "layout", "iconografia"];

export const nav: NavGroup[] = [
  { title: "Empieza aquí", items: [
    { label: "Inicio", path: "README.md" },
    { label: "Para agentes de IA", path: "AGENTS.md" },
    { label: "Overview", path: "docs/overview.md" },
    { label: "Gobernanza v0.4", path: "docs/governance.md" },
    { label: "Anti-patrones", path: "docs/anti-patterns.md" },
    { label: "Brechas conocidas", path: "docs/brechas.md" },
  ] },
  { title: "Foundations", items: [
    { label: "Tokens (JSON)", path: "tokens" },
    ...foundationOrder.map((s) => ({ label: docs[`docs/foundations/${s}.md`]?.title ?? s, path: `docs/foundations/${s}.md` })),
  ] },
  ...(["Átomos", "Moléculas", "Organismos"] as const).map((level) => ({
    title: level,
    items: components.filter((c) => c.level === level).map((c) => ({ label: c.name, path: c.doc })),
  })),
  { title: "Más", items: [
    { label: "Demo", path: "demo" },
    { label: "Changelog", path: "CHANGELOG.md" },
  ] },
];
