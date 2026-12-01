// Tema de HeroUI construido desde tokens/tokens.json.
// Se carga como plugin de Tailwind en src/styles.css (@plugin "./theme/hero.ts").
import { heroui } from "@heroui/react";
import tokens from "../../tokens/tokens.json";

type Tree = Record<string, any>;
const get = (path: string): any => path.split(".").reduce((o: Tree, k) => o?.[k], tokens as Tree);
const resolve = (v: any): any => {
  const m = typeof v === "string" && v.match(/^\{(.+)\}$/);
  return m ? resolve(get(m[1]).$value) : v;
};
// En dark la escala se invierte (50 ↔ 900), como hace HeroUI con sus paletas oscuras.
const scale = (family: string, mode: "light" | "dark" = "light") => {
  const entries = Object.entries(get(`core.color.${family}`)).filter(([k]) => !k.startsWith("$")) as [string, any][];
  const values = entries.map(([, t]) => t.$value);
  if (mode === "dark") values.reverse();
  return Object.fromEntries(entries.map(([k], i) => [k, values[i]]));
};
const sem = (mode: "light" | "dark", path: string) => resolve(get(`semantic.${mode}.${path}`).$value);
const px = (path: string) => resolve(get(path).$value);

const colors = (mode: "light" | "dark") => ({
  background: sem(mode, "surface.background"),
  foreground: sem(mode, "text.primary"),
  divider: sem(mode, "border.default"),
  focus: sem(mode, "focus.ring"),
  content1: sem(mode, "surface.default"),
  content2: sem(mode, "surface.muted"),
  default: { ...scale("neutral", mode), DEFAULT: scale("neutral", mode)["200"], foreground: sem(mode, "text.primary") },
  primary: { ...scale("brand", mode), DEFAULT: sem(mode, "action.primary"), foreground: sem(mode, "text.on-action") },
  danger: { ...scale("danger", mode), DEFAULT: sem(mode, "action.danger"), foreground: sem(mode, "text.on-action") },
  success: { ...scale("success", mode), DEFAULT: sem(mode, "action.success"), foreground: sem(mode, "text.on-action") },
  warning: { ...scale("warning", mode), DEFAULT: sem(mode, "action.warning"), foreground: sem(mode, "text.on-action") },
  // "secondary" existe en los componentes de Figma pero no tiene escala en Core:
  // se hereda el valor que trae HeroUI y queda registrado en docs/brechas.md (B-01).
});

export default heroui({
  layout: {
    radius: { small: px("core.radius.sm"), medium: px("core.radius.md"), large: px("core.radius.lg") },
    borderWidth: { small: px("core.border.1"), medium: px("core.border.1"), large: px("core.border.2") },
    disabledOpacity: String(get("core.opacity.disabled").$value),
    fontSize: { tiny: px("core.font-size.xs"), small: px("core.font-size.sm"), medium: px("core.font-size.md"), large: px("core.font-size.lg") },
  },
  themes: {
    light: { colors: colors("light") },
    dark: { colors: colors("dark") },
  },
});
