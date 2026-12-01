import { Code as HeroUICode, type CodeProps as HeroUICodeProps } from "@heroui/react";

/**
 * Code del DS. Ficha: docs/components/code.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type CodeProps = Omit<HeroUICodeProps, "className" | "classNames" | "style" | "color" | "size" | "radius"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function Code(props: CodeProps) {
  return <HeroUICode {...props} />;
}
