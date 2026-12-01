import { Spinner as HeroUISpinner, type SpinnerProps as HeroUISpinnerProps } from "@heroui/react";

/**
 * Spinner del DS. Ficha: docs/components/spinner.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type SpinnerProps = Omit<HeroUISpinnerProps, "className" | "classNames" | "style" | "color" | "size"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Spinner(props: SpinnerProps) {
  return <HeroUISpinner {...{ label: "Cargando", ...props }} />;
}
