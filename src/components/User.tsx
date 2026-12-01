import { User as HeroUIUser, type UserProps as HeroUIUserProps } from "@heroui/react";

/**
 * User del DS. Ficha: docs/components/user.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type UserProps = Omit<HeroUIUserProps, "className" | "classNames" | "style"> & {

};

export function User(props: UserProps) {
  return <HeroUIUser {...props} />;
}
