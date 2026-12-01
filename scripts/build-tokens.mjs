// Genera tokens/tokens.css a partir de tokens/tokens.json (exportado desde Figma).
// Uso: npm run tokens
import { readFileSync, writeFileSync } from "node:fs";

const tokens = JSON.parse(readFileSync(new URL("../tokens/tokens.json", import.meta.url), "utf8"));

const get = (path) => path.split(".").reduce((o, k) => o?.[k], tokens);
const resolve = (value) => {
  const m = typeof value === "string" && value.match(/^\{(.+)\}$/);
  return m ? resolve(get(m[1]).$value) : value;
};
const cssName = (parts) => "--ds-" + parts.join("-");

const leaves = (node, path = [], out = []) => {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith("$")) continue;
    if (v && typeof v === "object" && "$value" in v) out.push([[...path, k], v]);
    else if (v && typeof v === "object") leaves(v, [...path, k], out);
  }
  return out;
};

const lines = (entries, strip = 0) =>
  entries.map(([p, t]) => `  ${cssName(p.slice(strip))}: ${resolve(t.$value)};`).join("\n");

const core = leaves(tokens.core);
const light = leaves(tokens.semantic.light);
const dark = leaves(tokens.semantic.dark);
const type = Object.entries(tokens.type).map(
  ([k, t]) =>
    `  --ds-type-${k}: ${t.$value.fontWeight} ${t.$value.fontSize}/${t.$value.lineHeight} "${t.$value.fontFamily}", system-ui, sans-serif;`,
);
const elevation = Object.entries(tokens.elevation).map(([k, t]) => `  --ds-elevation-${k}: ${t.$value};`);

const css = `/* Generado por scripts/build-tokens.mjs desde tokens/tokens.json. No editar a mano. */

/* Core: primitivos. Los componentes no los usan directo (Regla 4). */
:root {
${lines(core)}
${type.join("\n")}
${elevation.join("\n")}
}

/* Semantic · modo light */
:root,
.light {
${lines(light)}
}

/* Semantic · modo dark */
.dark {
${lines(dark)}
}
`;

writeFileSync(new URL("../tokens/tokens.css", import.meta.url), css);
console.log(`tokens.css: ${core.length} core, ${light.length} semánticos (light/dark)`);
