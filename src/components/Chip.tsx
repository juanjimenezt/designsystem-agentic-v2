import { Chip as HeroUIChip, type ChipProps as HeroUIChipProps } from "@heroui/react";

/**
 * Chip del DS. Ficha: docs/components/chip.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type ChipProps = Omit<HeroUIChipProps, "className" | "classNames" | "style" | "variant" | "color" | "size" | "radius"> & {
  variant?: "solid" | "bordered" | "light" | "flat" | "faded" | "shadow" | "dot";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function Chip(props: ChipProps) {
  return <HeroUIChip {...props} />;
}
