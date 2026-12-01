import { Tooltip as HeroUITooltip, type TooltipProps as HeroUITooltipProps } from "@heroui/react";

/**
 * Tooltip del DS. Ficha: docs/components/tooltip.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type TooltipProps = Omit<HeroUITooltipProps, "className" | "classNames" | "style" | "color" | "size" | "radius"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function Tooltip(props: TooltipProps) {
  return <HeroUITooltip {...props} />;
}
