import { Tabs as HeroUITabs, type TabsProps as HeroUITabsProps, Tab } from "@heroui/react";

/**
 * Tabs del DS. Ficha: docs/components/tabs.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type TabsProps = Omit<HeroUITabsProps, "className" | "classNames" | "style" | "variant" | "color" | "size" | "radius"> & {
  variant?: "solid" | "underlined" | "bordered" | "light";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function Tabs(props: TabsProps) {
  return <HeroUITabs {...props} />;
}

/** Piezas del mismo componente, sin cambios. */
export { Tab };
