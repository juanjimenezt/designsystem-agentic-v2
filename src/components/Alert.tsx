import { Alert as HeroUIAlert, type AlertProps as HeroUIAlertProps } from "@heroui/react";

/**
 * Alert del DS. Ficha: docs/components/alert.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type AlertProps = Omit<HeroUIAlertProps, "className" | "classNames" | "style" | "color" | "radius" | "variant"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  radius?: "none" | "sm" | "md" | "lg" | "full";
  variant?: "solid" | "bordered" | "flat";
};

export function Alert(props: AlertProps) {
  return <HeroUIAlert {...props} />;
}
