import { Avatar as HeroUIAvatar, type AvatarProps as HeroUIAvatarProps } from "@heroui/react";

/**
 * Avatar del DS. Ficha: docs/components/avatar.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type AvatarProps = Omit<HeroUIAvatarProps, "className" | "classNames" | "style" | "color" | "size" | "radius"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
};

export function Avatar(props: AvatarProps) {
  return <HeroUIAvatar {...props} />;
}
