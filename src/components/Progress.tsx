import { Progress as HeroUIProgress, type ProgressProps as HeroUIProgressProps } from "@heroui/react";

/**
 * Progress del DS. Ficha: docs/components/progress.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type ProgressProps = Omit<HeroUIProgressProps, "className" | "classNames" | "style" | "color" | "size" | "radius"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function Progress(props: ProgressProps) {
  return <HeroUIProgress {...props} />;
}
