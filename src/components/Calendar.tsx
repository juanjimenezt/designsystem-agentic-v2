import { Calendar as HeroUICalendar, type CalendarProps as HeroUICalendarProps } from "@heroui/react";

/**
 * Calendar del DS. Ficha: docs/components/calendar.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type CalendarProps = Omit<HeroUICalendarProps, "className" | "classNames" | "style" | "color"> & {
  color?: "foreground" | "primary" | "secondary" | "success" | "warning" | "danger";
};

export function Calendar(props: CalendarProps) {
  return <HeroUICalendar {...props} />;
}
