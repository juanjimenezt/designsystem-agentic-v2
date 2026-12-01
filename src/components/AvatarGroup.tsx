import { AvatarGroup as HeroUIAvatarGroup, type AvatarGroupProps as HeroUIAvatarGroupProps } from "@heroui/react";

/**
 * AvatarGroup del DS. Ficha: docs/components/avatar-group.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type AvatarGroupProps = Omit<HeroUIAvatarGroupProps, "className" | "classNames" | "style" | "color" | "size" | "radius"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function AvatarGroup(props: AvatarGroupProps) {
  return <HeroUIAvatarGroup {...props} />;
}
