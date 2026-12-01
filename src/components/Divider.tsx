import { Divider as HeroUIDivider, type DividerProps as HeroUIDividerProps } from "@heroui/react";

/**
 * Divider del DS. Ficha: docs/components/divider.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type DividerProps = Omit<HeroUIDividerProps, "className" | "classNames" | "style" | "orientation"> & {
  orientation?: "horizontal" | "vertical";
};

export function Divider(props: DividerProps) {
  return <HeroUIDivider {...props} />;
}
