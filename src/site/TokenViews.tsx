// Vistas visuales de foundations generadas desde tokens/tokens.json.
import tokens from "../../tokens/tokens.json";

type Tree = Record<string, any>;
const t = tokens as Tree;
const leaves = (node: Tree, path: string[] = []): [string[], Tree][] =>
  Object.entries(node).flatMap(([k, v]) =>
    k.startsWith("$") ? [] : v && typeof v === "object" && "$value" in v ? [[[...path, k], v] as [string[], Tree]] : leaves(v, [...path, k]),
  );
const cssVar = (path: string[]) => `var(--ds-${path.join("-")})`;

function Swatch({ name, value, varName }: { name: string; value: string; varName: string }) {
  return (
    <div className="flex items-center gap-ds-3">
      <span className="h-ds-10 w-ds-10 shrink-0 rounded-ds-md border border-ds-border-default" style={{ background: varName }} />
      <span className="flex flex-col">
        <code className="type-caption text-ds-text-primary">{name}</code>
        <span className="type-caption text-ds-text-muted">{value}</span>
      </span>
    </div>
  );
}

export function ColorView() {
  const families = Object.keys(t.core.color).filter((k) => !["white", "black"].includes(k) && !k.startsWith("$"));
  return (
    <section className="flex flex-col gap-ds-6">
      <h2 className="type-h2">Semánticos</h2>
      <p className="type-body-sm text-ds-text-secondary">Los componentes solo usan estos. Cada uno apunta a un primitivo de Core, distinto en light y dark.</p>
      <div className="grid gap-ds-3 sm:grid-cols-2 lg:grid-cols-3">
        {leaves(t.semantic.light).map(([p, tok]) => (
          <Swatch key={p.join("/")} name={p.join("/")} value={`light ${tok.$value} · dark ${leaves(t.semantic.dark).find(([d]) => d.join() === p.join())?.[1].$value}`} varName={cssVar(p)} />
        ))}
      </div>
      <h2 className="type-h2">Core · primitivos</h2>
      {families.map((f) => (
        <div key={f} className="flex flex-col gap-ds-2">
          <h3 className="type-label text-ds-text-secondary">color/{f}</h3>
          <div className="grid grid-cols-5 gap-ds-2 sm:grid-cols-10">
            {Object.entries(t.core.color[f]).map(([step, tok]: [string, any]) => (
              <div key={step} className="flex flex-col gap-ds-1">
                <span className="h-ds-12 rounded-ds-md border border-ds-border-default" style={{ background: cssVar(["color", f, step]) }} />
                <span className="type-caption text-ds-text-primary">{step}</span>
                <span className="type-caption text-ds-text-muted">{tok.$value}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function SpacingView() {
  return (
    <section className="flex flex-col gap-ds-3">
      {Object.entries(t.core.space).map(([k, tok]: [string, any]) => (
        <div key={k} className="flex items-center gap-ds-4">
          <code className="type-caption w-ds-16">space/{k}</code>
          <span className="h-ds-4 rounded-ds-sm bg-ds-action-primary" style={{ width: cssVar(["space", k]) }} />
          <span className="type-caption text-ds-text-muted">{tok.$value}</span>
        </div>
      ))}
    </section>
  );
}

export function RadiusView() {
  return (
    <section className="flex flex-wrap gap-ds-6">
      {Object.entries(t.core.radius).map(([k, tok]: [string, any]) => (
        <div key={k} className="flex flex-col items-center gap-ds-2">
          <span className="h-ds-16 w-ds-16 border-2 border-ds-border-strong bg-ds-surface-muted" style={{ borderRadius: cssVar(["radius", k]) }} />
          <code className="type-caption">radius/{k}</code>
          <span className="type-caption text-ds-text-muted">{tok.$value}</span>
        </div>
      ))}
    </section>
  );
}

export function TypeView() {
  return (
    <section className="flex flex-col gap-ds-4">
      {Object.entries(t.type).map(([k, tok]: [string, any]) => (
        <div key={k} className="flex flex-col gap-ds-1 border-b border-ds-border-default pb-ds-3">
          <span className={`type-${k}`}>El agente compone con el catálogo del DS</span>
          <code className="type-caption text-ds-text-muted">
            type/{k} · {tok.$value.fontSize}/{tok.$value.lineHeight} · {tok.$value.fontWeight}
          </code>
        </div>
      ))}
    </section>
  );
}

export function ElevationView() {
  return (
    <section className="flex flex-wrap gap-ds-8">
      {Object.keys(t.elevation).map((k) => (
        <div key={k} className="flex h-ds-16 w-40 items-center justify-center rounded-ds-lg bg-ds-surface-default" style={{ boxShadow: `var(--ds-elevation-${k})` }}>
          <code className="type-caption">elevation/{k}</code>
        </div>
      ))}
    </section>
  );
}

export function MotionView() {
  return (
    <section className="flex flex-col gap-ds-2">
      {Object.entries(t.core.motion.duration).map(([k, tok]: [string, any]) => (
        <div key={k} className="flex items-center gap-ds-4">
          <code className="type-caption w-40">motion/duration/{k}</code>
          <span className="type-caption text-ds-text-muted">{tok.$value}</span>
        </div>
      ))}
    </section>
  );
}

export const FOUNDATION_VIEWS: Record<string, () => JSX.Element> = {
  "docs/foundations/color.md": ColorView,
  "docs/foundations/tema.md": ColorView,
  "docs/foundations/espaciado.md": SpacingView,
  "docs/foundations/radios.md": RadiusView,
  "docs/foundations/tipografia.md": TypeView,
  "docs/foundations/elevacion.md": ElevationView,
  "docs/foundations/movimiento.md": MotionView,
};

export function TokensJson() {
  return (
    <pre className="ds-code">
      <code>{JSON.stringify(tokens, null, 2)}</code>
    </pre>
  );
}
