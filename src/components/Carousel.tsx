/**
 * Carousel · PENDIENTE. Ficha: docs/components/carousel.md
 *
 * El catálogo de Figma tiene Carousel, pero HeroUI no trae un componente equivalente
 * y el DS aún no define uno en código. Por la Regla 5 de la gobernanza no se construye
 * a mano: se muestra un marcador visible hasta que el equipo del DS lo apruebe.
 */
export function Carousel({ label = "Carrusel" }: { label?: string }) {
  return (
    <div
      role="note"
      className="rounded-ds-lg border-2 border-dashed border-ds-border-strong bg-ds-surface-muted p-ds-6 text-ds-text-secondary"
    >
      <strong className="text-ds-text-primary">PENDIENTE · {label}</strong>
      <p>El DS no tiene este componente en código. Ver docs/components/carousel.md.</p>
    </div>
  );
}
