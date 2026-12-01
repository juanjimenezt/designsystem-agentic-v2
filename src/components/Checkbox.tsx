import { Checkbox as HeroUICheckbox, type CheckboxProps as HeroUICheckboxProps } from "@heroui/react";

/**
 * Checkbox del DS. Ficha: docs/components/checkbox.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type CheckboxProps = Omit<HeroUICheckboxProps, "className" | "classNames" | "style" | "color" | "size" | "radius"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function Checkbox(props: CheckboxProps) {
  return <HeroUICheckbox {...props} />;
}
