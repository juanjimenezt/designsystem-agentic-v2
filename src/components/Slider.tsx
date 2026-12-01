import { Slider as HeroUISlider, type SliderProps as HeroUISliderProps } from "@heroui/react";

/**
 * Slider del DS. Ficha: docs/components/slider.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type SliderProps = Omit<HeroUISliderProps, "className" | "classNames" | "style" | "color" | "size"> & {
  color?: "foreground" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Slider(props: SliderProps) {
  return <HeroUISlider {...props} />;
}
