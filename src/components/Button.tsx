import { Button as HeroUIButton, type ButtonProps as HeroUIButtonProps } from "@heroui/react";

/**
 * Button del DS. Ficha: docs/components/button.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type ButtonProps = Omit<HeroUIButtonProps, "className" | "classNames" | "style" | "variant" | "color" | "size" | "radius"> & {
  variant?: "solid" | "bordered" | "light" | "flat" | "faded" | "shadow" | "ghost";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function Button(props: ButtonProps) {
  return <HeroUIButton {...props} />;
}
