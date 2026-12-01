import { NumberInput as HeroUINumberInput, type NumberInputProps as HeroUINumberInputProps } from "@heroui/react";

/**
 * NumberInput del DS. Ficha: docs/components/number-input.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type NumberInputProps = Omit<HeroUINumberInputProps, "className" | "classNames" | "style" | "variant" | "color" | "size" | "radius"> & {
  variant?: "flat" | "faded" | "bordered" | "underlined";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function NumberInput(props: NumberInputProps) {
  return <HeroUINumberInput {...{ size: "sm", ...props }} />;
}
