import { Input as HeroUIInput, type InputProps as HeroUIInputProps } from "@heroui/react";

/**
 * Input del DS. Ficha: docs/components/input.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type InputProps = Omit<HeroUIInputProps, "className" | "classNames" | "style" | "variant" | "color" | "size" | "radius" | "labelPlacement"> & {
  variant?: "flat" | "faded" | "bordered" | "underlined";
  color?: "default" | "primary" | "success" | "warning" | "danger";
  size?: "sm" | "lg";
  radius?: "none" | "md" | "full";
  labelPlacement?: "inside" | "outside" | "outside-left";
};

export function Input(props: InputProps) {
  return <HeroUIInput {...{ size: "sm", ...props }} />;
}
