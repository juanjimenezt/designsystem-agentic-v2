import { Card as HeroUICard, type CardProps as HeroUICardProps, CardHeader, CardBody, CardFooter } from "@heroui/react";

/**
 * Card del DS. Ficha: docs/components/card.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type CardProps = Omit<HeroUICardProps, "className" | "classNames" | "style" | "shadow" | "radius"> & {
  shadow?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg";
};

export function Card(props: CardProps) {
  return <HeroUICard {...props} />;
}

/** Piezas del mismo componente, sin cambios. */
export { CardHeader, CardBody, CardFooter };
