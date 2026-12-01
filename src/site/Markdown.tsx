import { useMemo, type MouseEvent } from "react";
import { marked } from "marked";
import { assets, docs, REPO } from "./content";

// Resuelve un enlace relativo de un .md contra la ruta del documento actual.
const resolvePath = (from: string, href: string) => {
  const parts = from.split("/").slice(0, -1);
  for (const seg of href.split("/")) {
    if (seg === "..") parts.pop();
    else if (seg !== ".") parts.push(seg);
  }
  return parts.join("/");
};

export function Markdown({ path, body }: { path: string; body: string }) {
  const html = useMemo(() => {
    const renderer = new marked.Renderer();
    const link = renderer.link.bind(renderer);
    renderer.link = (token) => {
      const href = token.href ?? "";
      if (!/^(https?:|#|mailto:)/.test(href)) {
        const [file, hash] = href.split("#");
        const target = resolvePath(path, file);
        if (docs[target]) token.href = `#/${target}${hash ? "::" + hash : ""}`;
        else token.href = `${REPO}/blob/main/${target}`;
      }
      return link(token);
    };
    const image = renderer.image.bind(renderer);
    renderer.image = (token) => {
      const target = "/" + resolvePath(path, token.href ?? "");
      if (assets[target]) token.href = assets[target];
      return image(token);
    };
    return marked.parse(body, { renderer, async: false }) as string;
  }, [path, body]);

  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a && /^https?:/.test(a.getAttribute("href") ?? "")) a.setAttribute("target", "_blank");
  };

  return <article className="ds-prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
