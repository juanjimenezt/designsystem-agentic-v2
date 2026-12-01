import { ButtonGroup as HeroUIButtonGroup, type ButtonGroupProps as HeroUIButtonGroupProps } from "@heroui/react";

/**
 * ButtonGroup del DS. Ficha: docs/components/button-group.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type ButtonGroupProps = Omit<HeroUIButtonGroupProps, "className" | "classNames" | "style" | "variant" | "color" | "size" | "radius"> & {
  variant?: "solid" | "bordered" | "light" | "flat" | "faded" | "shadow" | "ghost";
  color?: "default";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function ButtonGroup(props: ButtonGroupProps) {
  return <HeroUIButtonGroup {...props} />;
}
