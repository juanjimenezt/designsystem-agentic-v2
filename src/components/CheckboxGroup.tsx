import { CheckboxGroup as HeroUICheckboxGroup, type CheckboxGroupProps as HeroUICheckboxGroupProps } from "@heroui/react";

/**
 * CheckboxGroup del DS. Ficha: docs/components/checkbox-group.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type CheckboxGroupProps = Omit<HeroUICheckboxGroupProps, "className" | "classNames" | "style" | "color" | "size" | "radius" | "orientation"> & {
  color?: "default";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
  orientation?: "vertical" | "horizontal";
};

export function CheckboxGroup(props: CheckboxGroupProps) {
  return <HeroUICheckboxGroup {...props} />;
}
