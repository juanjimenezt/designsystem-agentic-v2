import { Switch as HeroUISwitch, type SwitchProps as HeroUISwitchProps } from "@heroui/react";

/**
 * Switch del DS. Ficha: docs/components/switch.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type SwitchProps = Omit<HeroUISwitchProps, "className" | "classNames" | "style" | "color" | "size"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Switch(props: SwitchProps) {
  return <HeroUISwitch {...props} />;
}
