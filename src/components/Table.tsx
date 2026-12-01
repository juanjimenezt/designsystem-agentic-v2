import { Table as HeroUITable, type TableProps as HeroUITableProps, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";

/**
 * Table del DS. Ficha: docs/components/table.md
 *
 * Solo acepta los valores del catálogo de Figma (Regla 5) y no acepta
 * className, classNames ni style para no sobrescribir el componente (Regla 6).
 */
export type TableProps = Omit<HeroUITableProps, "className" | "classNames" | "style" | "color" | "radius" | "shadow"> & {
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  radius?: "none" | "sm" | "md" | "lg";
  shadow?: "none" | "sm" | "md" | "lg";
};

export function Table(props: TableProps) {
  return <HeroUITable {...props} />;
}

/** Piezas del mismo componente, sin cambios. */
export { TableHeader, TableColumn, TableBody, TableRow, TableCell };
