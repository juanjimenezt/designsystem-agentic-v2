import { Kbd as HeroUIKbd, type KbdProps as HeroUIKbdProps } from "@heroui/react";

/**
 * Kbd del DS. Ficha: docs/components/kbd.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type KbdProps = Omit<HeroUIKbdProps, "className" | "classNames" | "style"> & {

};

export function Kbd(props: KbdProps) {
  return <HeroUIKbd {...props} />;
}
