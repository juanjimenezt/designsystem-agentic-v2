import { Select as HeroUISelect, type SelectProps as HeroUISelectProps, SelectItem, SelectSection } from "@heroui/react";

/**
 * Select del DS. Ficha: docs/components/select.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type SelectProps = Omit<HeroUISelectProps, "className" | "classNames" | "style" | "variant" | "color" | "size" | "radius" | "labelPlacement"> & {
  variant?: "flat" | "faded" | "bordered" | "underlined";
  color?: "default" | "primary" | "success" | "warning" | "danger";
  size?: "sm" | "lg";
  radius?: "none" | "md" | "lg";
  labelPlacement?: "inside" | "outside" | "outside-left";
};

export function Select(props: SelectProps) {
  return <HeroUISelect {...{ size: "sm", ...props }} />;
}

/** Piezas del mismo componente, sin cambios. */
export { SelectItem, SelectSection };
