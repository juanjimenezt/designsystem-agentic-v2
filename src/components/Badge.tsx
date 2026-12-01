import { Badge as HeroUIBadge, type BadgeProps as HeroUIBadgeProps } from "@heroui/react";

/**
 * Badge del DS. Ficha: docs/components/badge.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type BadgeProps = Omit<HeroUIBadgeProps, "className" | "classNames" | "style" | "variant" | "color" | "size"> & {
  variant?: "solid" | "flat" | "faded" | "shadow";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Badge(props: BadgeProps) {
  return <HeroUIBadge {...props} />;
}
