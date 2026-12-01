import { useEffect, useState } from "react";
import { Button, Chip, Link, Switch, ToastProvider } from "@ds/components";
import { App as Demo } from "../demo/App";
import { components, docs, figmaLink, FIGMA_FILE, nav, REPO } from "./content";
import { Markdown } from "./Markdown";
import { PREVIEWS } from "./Previews";
import { FOUNDATION_VIEWS, TokensJson } from "./TokenViews";

const current = () => decodeURIComponent(location.hash.replace(/^#\/?/, "").split("::")[0]) || "README.md";

export function Site() {
  const [path, setPath] = useState(current);
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => { setPath(current()); setMenu(false); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  if (path === "demo") {
    return (
      <div>
        <div className="flex items-center gap-ds-3 border-b border-ds-border-default bg-ds-surface-default px-ds-4 py-ds-2">
          <Link href="#/README.md" size="sm">← Volver a la documentación</Link>
        </div>
        <Demo />
      </div>
    );
  }

  const doc = docs[path];
  const comp = components.find((c) => c.doc === path);
  const Preview = comp && PREVIEWS[comp.slug];
  const View = FOUNDATION_VIEWS[path];
  const figmaPage = doc?.figmaPage ?? comp?.figmaPage;

  return (
    <div className={dark ? "dark" : "light"}>
      <ToastProvider />
      <div className="min-h-screen bg-ds-surface-background text-ds-text-primary">
        <header className="sticky top-0 z-20 flex h-ds-16 items-center gap-ds-3 border-b border-ds-border-default bg-ds-surface-default px-ds-4 py-ds-3">
          <span className="lg:hidden">
            <Button size="sm" variant="light" onPress={() => setMenu(!menu)} aria-expanded={menu} aria-label="Abrir menú">Menú</Button>
          </span>
          <a href="#/README.md" className="type-h3 whitespace-nowrap text-ds-text-primary no-underline">DS Agéntico</a>
          <span className="hidden sm:inline-flex"><Chip size="sm" variant="flat" color="primary">v0.1</Chip></span>
          <div className="ms-auto flex items-center gap-ds-3">
            <span className="hidden gap-ds-3 sm:flex">
              <Link href={FIGMA_FILE} isExternal showAnchorIcon size="sm">Figma</Link>
              <Link href={REPO} isExternal showAnchorIcon size="sm">GitHub</Link>
            </span>
            <Switch size="sm" isSelected={dark} onValueChange={setDark} aria-label="Modo oscuro">
              <span className="hidden sm:inline">Oscuro</span>
            </Switch>
          </div>
        </header>

        <div className="mx-auto flex max-w-7xl">
          <nav
            aria-label="Secciones"
            className={`${menu ? "block" : "hidden"} fixed inset-x-0 top-ds-16 bottom-0 z-10 overflow-y-auto bg-ds-surface-default p-ds-4 lg:sticky lg:top-ds-16 lg:block lg:h-[calc(100vh-4rem)] lg:w-64 lg:shrink-0 lg:border-e lg:border-ds-border-default`}
          >
            {nav.map((g) => (
              <div key={g.title} className="mb-ds-5">
                <h2 className="type-caption mb-ds-2 uppercase text-ds-text-muted">{g.title}</h2>
                <ul className="flex flex-col">
                  {g.items.map((it) => (
                    <li key={it.path}>
                      <a
                        href={`#/${it.path}`}
                        aria-current={it.path === path ? "page" : undefined}
                        className={`type-body-sm block rounded-ds-md px-ds-3 py-ds-1 no-underline ${it.path === path ? "bg-ds-surface-muted text-ds-text-primary" : "text-ds-text-secondary hover:bg-ds-surface-muted"}`}
                      >
                        {it.label}
                        {components.find((c) => c.doc === it.path)?.status === "PENDIENTE" ? " · PENDIENTE" : ""}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <main className="min-w-0 flex-1 px-ds-4 py-ds-8 sm:px-ds-10">
            <div className="mx-auto flex max-w-3xl flex-col gap-ds-6">
              {(doc || path === "tokens") && (
                <div className="flex flex-wrap items-center gap-ds-3">
                  {comp && <Chip size="sm" variant="flat">{comp.level}</Chip>}
                  {comp && <Chip size="sm" variant="flat" color={comp.status === "PENDIENTE" ? "warning" : "success"}>{comp.status}</Chip>}
                  <span className="ms-auto flex flex-wrap gap-ds-3">
                    <Link href={figmaLink(figmaPage)} isExternal showAnchorIcon size="sm">
                      {figmaPage ? `Abrir "${figmaPage}" en Figma` : "Abrir archivo en Figma"}
                    </Link>
                    <Link href={`${REPO}/blob/main/${path === "tokens" ? "tokens/tokens.json" : path}`} isExternal showAnchorIcon size="sm">Ver en GitHub</Link>
                  </span>
                </div>
              )}

              {Preview && (
                <section aria-label="Ejemplo vivo" className="flex flex-col gap-ds-3 rounded-ds-lg border border-ds-border-default bg-ds-surface-default p-ds-6">
                  <h2 className="type-label text-ds-text-muted">Ejemplo vivo · src/components</h2>
                  <Preview />
                </section>
              )}

              {path === "tokens" ? (
                <>
                  <h1 className="type-h1">Tokens</h1>
                  <p className="type-body text-ds-text-secondary">Contenido de <code>tokens/tokens.json</code>, exportado desde las colecciones Core y Semantic de Figma.</p>
                  <TokensJson />
                </>
              ) : doc ? (
                <>
                  {View && (
                    <section aria-label="Vista de tokens" className="flex flex-col gap-ds-4 rounded-ds-lg border border-ds-border-default bg-ds-surface-default p-ds-6">
                      <h2 className="type-label text-ds-text-muted">Vista desde tokens/tokens.json</h2>
                      <View />
                    </section>
                  )}
                  <Markdown path={doc.path} body={doc.body} />
                </>
              ) : (
                <p className="type-body">No encontré esa página. <Link href="#/README.md">Volver al inicio</Link></p>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
