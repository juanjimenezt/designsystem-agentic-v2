import { RadioGroup as HeroUIRadioGroup, type RadioGroupProps as HeroUIRadioGroupProps, Radio } from "@heroui/react";

/**
 * RadioGroup del DS. Ficha: docs/components/radio.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type RadioGroupProps = Omit<HeroUIRadioGroupProps, "className" | "classNames" | "style" | "color" | "size"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
};

export function RadioGroup(props: RadioGroupProps) {
  return <HeroUIRadioGroup {...props} />;
}

/** Piezas del mismo componente, sin cambios. */
export { Radio };
