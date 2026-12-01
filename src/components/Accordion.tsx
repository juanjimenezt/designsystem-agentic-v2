import { Accordion as HeroUIAccordion, type AccordionProps as HeroUIAccordionProps, AccordionItem } from "@heroui/react";

/**
 * Accordion del DS. Ficha: docs/components/accordion.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type AccordionProps = Omit<HeroUIAccordionProps, "className" | "classNames" | "style" | "variant"> & {
  variant?: "light" | "shadow" | "bordered" | "splitted";
};

export function Accordion(props: AccordionProps) {
  return <HeroUIAccordion {...props} />;
}

/** Piezas del mismo componente, sin cambios. */
export { AccordionItem };
