import { Link as HeroUILink, type LinkProps as HeroUILinkProps } from "@heroui/react";

/**
 * Link del DS. Ficha: docs/components/link.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type LinkProps = Omit<HeroUILinkProps, "className" | "classNames" | "style" | "color" | "size"> & {
  color?: "foreground" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Link(props: LinkProps) {
  return <HeroUILink {...props} />;
}
